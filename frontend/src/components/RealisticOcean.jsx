import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { getDeviceTier, supportsWebGL } from '../lib/deviceTier'

const SKY_VERTEX = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vDir = normalize(worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

const SKY_FRAGMENT = /* glsl */ `
  uniform vec3 uSkyTop;
  uniform vec3 uSkyMid;
  uniform vec3 uSkyHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  varying vec3 vDir;

  void main() {
    vec3 dir = normalize(vDir);
    float h = clamp(dir.y, 0.0, 1.0);

    vec3 col = mix(uSkyHorizon, uSkyMid, smoothstep(0.0, 0.28, h));
    col = mix(col, uSkyTop, smoothstep(0.22, 0.85, h));

    float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
    col += uSunColor * pow(sunAmt, 14.0) * 0.35;
    col += vec3(1.0, 0.99, 0.94) * pow(sunAmt, 240.0) * 0.95;

    gl_FragColor = vec4(col, 1.0);
  }
`

const OCEAN_VERTEX = /* glsl */ `
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;
  varying float vFoamBias;

  vec3 gerstnerWave(vec4 wave, vec3 p, float atten, inout vec3 tangent, inout vec3 binormal) {
    float steepness = wave.z * atten;
    float wavelength = wave.w;
    float k = 6.2831853 / wavelength;
    float c = sqrt(9.8 / k);
    vec2 d = normalize(wave.xy);
    float f = k * (dot(d, p.xz) - c * uTime);
    float a = steepness / k;

    tangent += vec3(
      -d.x * d.x * (steepness * sin(f)),
      d.x * (steepness * cos(f)),
      -d.x * d.y * (steepness * sin(f))
    );
    binormal += vec3(
      -d.x * d.y * (steepness * sin(f)),
      d.y * (steepness * cos(f)),
      -d.y * d.y * (steepness * sin(f))
    );

    return vec3(
      d.x * (a * cos(f)),
      a * sin(f),
      d.y * (a * cos(f))
    );
  }

  void main() {
    vec3 gridPoint = position;
    vec3 tangent = vec3(1.0, 0.0, 0.0);
    vec3 binormal = vec3(0.0, 0.0, 1.0);

    // Redam tinggi ombak di kejauhan agar cakrawala tetap bersih tanpa aliasing
    float dist = length(gridPoint.xz - vec2(0.0, -10.0));
    float atten = 1.0 - smoothstep(55.0, 175.0, dist);

    vec3 p = gridPoint;
    p += gerstnerWave(vec4(0.85, 0.52, 0.19, 26.0), gridPoint, atten, tangent, binormal);
    p += gerstnerWave(vec4(0.32, 0.94, 0.14, 15.5), gridPoint, atten, tangent, binormal);
    p += gerstnerWave(vec4(-0.55, 0.83, 0.11, 10.2), gridPoint, atten, tangent, binormal);
#ifndef LOW_END_GPU
    p += gerstnerWave(vec4(0.75, -0.45, 0.08, 6.4), gridPoint, atten, tangent, binormal);
#endif

    vec3 normal = normalize(cross(binormal, tangent));
    vec4 worldPos = modelMatrix * vec4(p, 1.0);

    vWorldPos = worldPos.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vElevation = p.y;
    vFoamBias = clamp(1.0 - normal.y, 0.0, 1.0);

    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`

const OCEAN_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorShallow;
  uniform vec3 uColorSSS;
  uniform vec3 uSkyTop;
  uniform vec3 uSkyHorizon;

  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;
  varying float vFoamBias;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2D(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
#ifdef LOW_END_GPU
    v += a * noise2D(p);
    p = rot * p * 2.05;
    v += (a * 0.5) * noise2D(p);
#else
    for (int i = 0; i < 2; i++) {
      v += a * noise2D(p);
      p = rot * p * 2.05;
      a *= 0.5;
    }
#endif
    return v;
  }

  vec3 skyReflection(vec3 dir, vec3 sunDir) {
    float h = clamp(dir.y, 0.0, 1.0);
    vec3 sky = mix(uSkyHorizon, uSkyTop, pow(h, 0.55));
    float sunGlow = max(dot(dir, sunDir), 0.0);
    sky += uSunColor * pow(sunGlow, 16.0) * 0.35;
    return sky;
  }

  void main() {
    vec3 toCam = cameraPosition - vWorldPos;
    float dist = length(toCam);
    vec3 V = toCam / max(dist, 0.0001);
    vec3 L = normalize(uSunDir);

    // Riak permukaan mikro bergerak dua arah (fade di kejauhan agar bebas moire & ringkas di FXC D3D11)
    float detailFade = 1.0 - smoothstep(20.0, 130.0, dist);
    vec2 uv = vWorldPos.xz;
    float r1 = fbm(uv * 0.42 + vec2(uTime * 0.24, uTime * 0.16));
    float r2 = fbm(uv * 0.85 - vec2(uTime * 0.19, -uTime * 0.27));
    float rippleH = (r1 - 0.5) * 0.22 + (r2 - 0.5) * 0.14;

    vec3 microN = normalize(vec3((r1 - 0.5) * 0.85, 1.0, (r2 - 0.5) * 0.85));
    vec3 N = normalize(vNormal + vec3(microN.x, 0.0, microN.z) * 0.45 * detailFade);

    // 1. Gradasi warna laut biru toska siang hari (dalam -> tengah -> puncak dangkal cerah)
    float hFactor = smoothstep(-1.1, 1.35, vElevation + rippleH);
    vec3 waterBody = mix(uColorDeep, uColorMid, smoothstep(0.0, 0.55, hFactor));
    waterBody = mix(waterBody, uColorShallow, smoothstep(0.45, 1.0, hFactor));

    // 2. Subsurface scattering (cahaya matahari menembus puncak gelombang toska)
    float sssWave = smoothstep(0.1, 1.25, vElevation);
    float sssAngle = pow(max(dot(V, normalize(-L + N * 0.5)), 0.0), 3.0);
    float facing = 0.35 + 0.65 * sssAngle;
    waterBody += uColorSSS * sssWave * facing * 0.42;

    // 3. Refleksi langit dengan Schlick Fresnel
    float fresnel = clamp(0.03 + 0.97 * pow(1.0 - max(dot(N, V), 0.0), 4.2), 0.0, 1.0);
    vec3 R = reflect(-V, N);
    vec3 reflColor = skyReflection(R, L);
    vec3 color = mix(waterBody, reflColor, fresnel * 0.72);

    // 4. Kilau matahari siang di permukaan riak (Sun path specular)
    vec3 H = normalize(L + V);
    float ndh = max(dot(N, H), 0.0);
    float specBroad = pow(ndh, 42.0) * 0.38;
    float specSharp = pow(ndh, 280.0) * 1.9;
    color += uSunColor * (specBroad + specSharp);

    // 5. Buih laut organik di puncak dan lereng ombak
    float foamPattern = fbm(uv * 1.15 + vec2(uTime * 0.15, uTime * 0.22));
    float crestMask = smoothstep(0.55, 1.35, vElevation + vFoamBias * 1.8);
    float foam = smoothstep(0.42, 0.72, foamPattern * 0.65 + crestMask * 0.65) * crestMask * detailFade;
    color = mix(color, vec3(0.95, 0.99, 1.0), clamp(foam * 0.75, 0.0, 0.8));

    // 6. Kabut cakrawala menyatu mulus dengan warna langit
    float fogFactor = smoothstep(48.0, 168.0, dist);
    color = mix(color, uSkyHorizon, fogFactor);

    gl_FragColor = vec4(color, 1.0);
  }
`

export default function RealisticOcean({ className = '' }) {
  const containerRef = useRef(null)
  const [fallback, setFallback] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const tier = getDeviceTier()
    if (!supportsWebGL()) {
      setFallback(true)
      return
    }

    let renderer
    let scene
    let camera
    let oceanGeo
    let oceanMat
    let skyGeo
    let skyMat
    let rafId = null
    let initTimer = null
    let scrollSettleTimer = null
    let isVisible = true
    let isTabVisible = !document.hidden
    let disposed = false
    let observer = null
    let resizeObs = null
    let onVisChange = null
    let onPointerMove = null
    let onScrollTrack = null

    const targetPointer = { x: 0, y: 0 }
    const smoothPointer = { x: 0, y: 0 }

    const startEngine = async () => {
      if (disposed || !container) return
      try {
        scene = new THREE.Scene()

        const width = container.clientWidth || window.innerWidth
        const height = container.clientHeight || 600
        camera = new THREE.PerspectiveCamera(46, width / height, 0.5, 450)
        camera.position.set(0, 7.2, 26)
        camera.lookAt(0, 1.5, -24)

        renderer = new THREE.WebGLRenderer({
          antialias: false,
          powerPreference: tier.lowEnd ? 'default' : 'high-performance',
          alpha: false
        })
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, tier.maxDpr))
        renderer.setSize(width, height)
        renderer.toneMapping = THREE.ACESFilmicToneMapping
        renderer.toneMappingExposure = 1.06
        renderer.domElement.style.width = '100%'
        renderer.domElement.style.height = '100%'
        renderer.domElement.style.display = 'block'
        container.appendChild(renderer.domElement)

        // Palet Biru Toska Cerah Siang Hari
        const sunDir = new THREE.Vector3(-0.32, 0.42, -0.85).normalize()
        const skyTop = new THREE.Color('#0c5482')
        const skyMid = new THREE.Color('#2794c4')
        const skyHorizon = new THREE.Color('#8ee0ee')
        const sunColor = new THREE.Color('#fff5dc')
        const shaderPrefix = tier.lowEnd ? '#define LOW_END_GPU 1\n' : ''

        skyGeo = new THREE.SphereGeometry(280, 16, 12)
        skyMat = new THREE.ShaderMaterial({
          vertexShader: SKY_VERTEX,
          fragmentShader: SKY_FRAGMENT,
          uniforms: {
            uSkyTop: { value: skyTop },
            uSkyMid: { value: skyMid },
            uSkyHorizon: { value: skyHorizon },
            uSunDir: { value: sunDir },
            uSunColor: { value: sunColor }
          },
          side: THREE.BackSide,
          depthWrite: false
        })
        scene.add(new THREE.Mesh(skyGeo, skyMat))

        const segs = tier.oceanSegments
        oceanGeo = new THREE.PlaneGeometry(340, 240, segs, segs)
        oceanGeo.rotateX(-Math.PI / 2)
        oceanGeo.translate(0, 0, -68)

        oceanMat = new THREE.ShaderMaterial({
          vertexShader: shaderPrefix + OCEAN_VERTEX,
          fragmentShader: shaderPrefix + OCEAN_FRAGMENT,
          uniforms: {
            uTime: { value: 0 },
            uSunDir: { value: sunDir },
            uSunColor: { value: sunColor },
            uColorDeep: { value: new THREE.Color('#054a66') },
            uColorMid: { value: new THREE.Color('#0a869e') },
            uColorShallow: { value: new THREE.Color('#19bcc4') },
            uColorSSS: { value: new THREE.Color('#5ef2e4') },
            uSkyTop: { value: skyTop },
            uSkyHorizon: { value: skyHorizon }
          }
        })

        const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat)
        scene.add(oceanMesh)

        // Kompilasi shader non-blocking (KHR_parallel_shader_compile) bila tersedia di driver GPU
        if (typeof renderer.compileAsync === 'function') {
          await renderer.compileAsync(scene, camera)
        }
        if (disposed) return

        const clock = new THREE.Clock()

        function renderFrame(elapsed) {
          if (disposed || !renderer) return
          oceanMat.uniforms.uTime.value = elapsed

          smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.045
          smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.045

          camera.position.x = smoothPointer.x * 2.8
          camera.position.y = 7.2 + smoothPointer.y * 1.1
          camera.lookAt(smoothPointer.x * 1.4, 1.4 + smoothPointer.y * 0.4, -26)

          renderer.render(scene, camera)
        }

        const onResize = () => {
          if (!container || !renderer || !camera) return
          const w = container.clientWidth || window.innerWidth
          const h = container.clientHeight || 600
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          renderer.setSize(w, h)
          if (tier.reducedMotion) renderFrame(1.8)
        }
        resizeObs = new ResizeObserver(onResize)
        resizeObs.observe(container)

        if (tier.reducedMotion) {
          renderFrame(1.8)
          setReady(true)
          return
        }

        const minFrameMs = 1000 / (tier.targetFps || 60)
        let lastRenderTime = 0

        const tick = (now) => {
          if (disposed) return
          if (isVisible && isTabVisible) {
            if (!lastRenderTime || now - lastRenderTime >= minFrameMs - 2) {
              lastRenderTime = now
              renderFrame(clock.getElapsedTime())
            }
            rafId = requestAnimationFrame(tick)
          } else {
            rafId = null
          }
        }
        renderFrame(0)
        setReady(true)
        rafId = requestAnimationFrame(tick)

        const resumeLoop = () => {
          if (!disposed && isVisible && isTabVisible && rafId === null) {
            clock.getDelta()
            lastRenderTime = 0
            rafId = requestAnimationFrame(tick)
          }
        }

        observer = new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting
            if (isVisible) resumeLoop()
          },
          { rootMargin: '40px 0px' }
        )
        observer.observe(container)

        onVisChange = () => {
          isTabVisible = !document.hidden
          if (isTabVisible) resumeLoop()
        }
        document.addEventListener('visibilitychange', onVisChange)

        onPointerMove = (e) => {
          if (e.pointerType === 'touch') return
          const rect = container.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          targetPointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
          targetPointer.y = (0.5 - (e.clientY - rect.top) / rect.height) * 2
        }
        if (!tier.isMobile) {
          window.addEventListener('pointermove', onPointerMove, { passive: true })
        }
      } catch (err) {
        console.warn('[RealisticOcean] WebGL fallback aktif:', err)
        if (!disposed) setFallback(true)
      }
    }

    // Tunda inisialisasi context WebGL agar tidak memblokir thread saat user aktif menggulir halaman
    let started = false
    const launchOnceSettled = () => {
      if (started || disposed) return
      started = true
      if (onScrollTrack) {
        window.removeEventListener('scroll', onScrollTrack)
        onScrollTrack = null
      }
      startEngine()
    }

    onScrollTrack = () => {
      if (scrollSettleTimer) clearTimeout(scrollSettleTimer)
      scrollSettleTimer = setTimeout(launchOnceSettled, 130)
    }
    window.addEventListener('scroll', onScrollTrack, { passive: true })
    initTimer = setTimeout(() => {
      // Mulai segera jika tidak ada event scroll aktif dalam 130ms
      onScrollTrack?.()
    }, 60)

    return () => {
      disposed = true
      if (initTimer) clearTimeout(initTimer)
      if (scrollSettleTimer) clearTimeout(scrollSettleTimer)
      if (rafId !== null) cancelAnimationFrame(rafId)
      if (onScrollTrack) window.removeEventListener('scroll', onScrollTrack)
      observer?.disconnect()
      resizeObs?.disconnect()
      if (onVisChange) document.removeEventListener('visibilitychange', onVisChange)
      if (onPointerMove) window.removeEventListener('pointermove', onPointerMove)
      oceanGeo?.dispose()
      oceanMat?.dispose()
      skyGeo?.dispose()
      skyMat?.dispose()
      renderer?.dispose()
      if (renderer?.domElement?.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={'absolute inset-0 overflow-hidden bg-gradient-to-b from-[#0c5482] via-[#0a869e] to-[#054a66] ' + className}
    >
      {!fallback && (
        <div
          ref={containerRef}
          className={'absolute inset-0 transition-opacity duration-500 ease-out ' + (ready ? 'opacity-100' : 'opacity-0')}
        />
      )}
    </div>
  )
}

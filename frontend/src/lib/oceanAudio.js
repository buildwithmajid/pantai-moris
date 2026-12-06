/**
 * Mesin audio ombak pesisir otomatis (0 KB file audio eksternal, Web Audio API).
 * - Memutar deru ombak pantai realistis otomatis di situs utama (gulungan ombak dalam + desis buih),
 *   otomatis aktif langsung jika browser mengizinkan atau tepat pada interaksi/sentuhan pertama.
 * - Memutar suara debur ombak pecah & surut (~1.25 detik) tersinkron dengan transisi gelombang antarhalaman.
 */
class CoastalAudioEngine {
  constructor() {
    this.ctx = null
    this.noiseBuffer = null
    this.ambientMaster = null
    this.ambientStarted = false
    this.unlockBound = false
    this.targetAmbientGain = 0.22
  }

  ensureContext() {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (!this.noiseBuffer && this.ctx) {
      const sampleRate = this.ctx.sampleRate
      const length = sampleRate * 5
      const buffer = this.ctx.createBuffer(1, length, sampleRate)
      const data = buffer.getChannelData(0)

      // Pink-brown spectral noise natural menyerupai debur air laut
      let b0 = 0
      let b1 = 0
      let b2 = 0
      let b3 = 0
      let b4 = 0
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1
        b0 = 0.99886 * b0 + white * 0.0555179
        b1 = 0.99332 * b1 + white * 0.0750759
        b2 = 0.96900 * b2 + white * 0.1538520
        b3 = 0.86650 * b3 + white * 0.3104856
        b4 = 0.55000 * b4 + white * 0.5329522
        data[i] = (b0 + b1 + b2 + b3 + b4 + white * 0.1848) * 0.075
      }
      this.noiseBuffer = buffer
    }
    return this.ctx
  }

  initAmbientGraph(ctx) {
    if (this.ambientMaster || !this.noiseBuffer) return

    const master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    // Jalur 1: Gulungan massa air laut dalam (roll LFO ~10 detik per ombak)
    const bodyNoise = ctx.createBufferSource()
    bodyNoise.buffer = this.noiseBuffer
    bodyNoise.loop = true

    const bodyFilter = ctx.createBiquadFilter()
    bodyFilter.type = 'lowpass'
    bodyFilter.frequency.value = 380
    bodyFilter.Q.value = 0.65

    const bodyGain = ctx.createGain()
    bodyGain.gain.value = 0.45

    // Jalur 2: Desis buih halus saat puncak gelombang menyapu pasir
    const foamNoise = ctx.createBufferSource()
    foamNoise.buffer = this.noiseBuffer
    foamNoise.loop = true
    foamNoise.playbackRate.value = 1.07

    const foamFilter = ctx.createBiquadFilter()
    foamFilter.type = 'bandpass'
    foamFilter.frequency.value = 1450
    foamFilter.Q.value = 0.55

    const foamGain = ctx.createGain()
    foamGain.gain.value = 0.08

    const swellLfo = ctx.createOscillator()
    swellLfo.type = 'sine'
    swellLfo.frequency.value = 0.1

    const bodyAmpMod = ctx.createGain()
    bodyAmpMod.gain.value = 0.25

    const bodyFreqMod = ctx.createGain()
    bodyFreqMod.gain.value = 260

    const foamAmpMod = ctx.createGain()
    foamAmpMod.gain.value = 0.07

    const foamFreqMod = ctx.createGain()
    foamFreqMod.gain.value = 650

    swellLfo.connect(bodyAmpMod)
    bodyAmpMod.connect(bodyGain.gain)
    swellLfo.connect(bodyFreqMod)
    bodyFreqMod.connect(bodyFilter.frequency)

    swellLfo.connect(foamAmpMod)
    foamAmpMod.connect(foamGain.gain)
    swellLfo.connect(foamFreqMod)
    foamFreqMod.connect(foamFilter.frequency)

    bodyNoise.connect(bodyFilter)
    bodyFilter.connect(bodyGain)
    bodyGain.connect(master)

    foamNoise.connect(foamFilter)
    foamFilter.connect(foamGain)
    foamGain.connect(master)

    bodyNoise.start()
    foamNoise.start()
    swellLfo.start()

    this.ambientMaster = master
  }

  async tryResumeAndFadeIn() {
    if (typeof window === 'undefined') return false
    try {
      const ctx = this.ensureContext()
      if (!ctx) return false
      this.initAmbientGraph(ctx)

      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
      if (ctx.state === 'running' && this.ambientMaster) {
        const now = ctx.currentTime
        this.ambientMaster.gain.setTargetAtTime(this.targetAmbientGain, now, 0.7)
        this.ambientStarted = true
        return true
      }
    } catch {
      // Abaikan sebelum interaksi pengguna selesai
    }
    return false
  }

  /**
   * Mengaktifkan audio laut utama otomatis tanpa tombol opsi.
   */
  startAutoAmbient() {
    if (typeof window === 'undefined') return () => {}

    this.tryResumeAndFadeIn()

    const onVisibility = () => {
      if (!this.ctx || !this.ambientMaster) return
      const now = this.ctx.currentTime
      if (document.hidden) {
        this.ambientMaster.gain.setTargetAtTime(0.0001, now, 0.25)
      } else if (this.ambientStarted && this.ctx.state === 'running') {
        this.ambientMaster.gain.setTargetAtTime(this.targetAmbientGain, now, 0.5)
      }
    }

    const events = ['pointerdown', 'touchstart', 'keydown', 'click']
    const unlock = async () => {
      const ok = await this.tryResumeAndFadeIn()
      if (ok) {
        events.forEach((ev) => window.removeEventListener(ev, unlock, true))
        this.unlockBound = false
      }
    }

    if (!this.unlockBound) {
      this.unlockBound = true
      events.forEach((ev) => window.addEventListener(ev, unlock, { capture: true, passive: true }))
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, unlock, true))
      document.removeEventListener('visibilitychange', onVisibility)
      this.unlockBound = false
    }
  }

  /**
   * Memutar suara gulungan ombak pecah & surut (~1.25 detik) tersinkron dengan animasi transisi halaman.
   */
  async playWaveWash() {
    if (typeof window === 'undefined') return

    try {
      const ctx = this.ensureContext()
      if (!ctx || !this.noiseBuffer) return
      if (ctx.state === 'suspended') {
        await ctx.resume()
      }
      if (ctx.state !== 'running') return

      const now = ctx.currentTime

      // 1. Tubuh gelombang ombak naik & menggulung (swell body 1.5 detik selaras ombak WebGL)
      const bodySrc = ctx.createBufferSource()
      bodySrc.buffer = this.noiseBuffer
      bodySrc.loop = true

      const bodyFilter = ctx.createBiquadFilter()
      bodyFilter.type = 'lowpass'
      bodyFilter.Q.value = 0.8
      bodyFilter.frequency.setValueAtTime(150, now)
      bodyFilter.frequency.exponentialRampToValueAtTime(1250, now + 0.56)
      bodyFilter.frequency.exponentialRampToValueAtTime(210, now + 1.48)

      const bodyGain = ctx.createGain()
      bodyGain.gain.setValueAtTime(0.0001, now)
      bodyGain.gain.linearRampToValueAtTime(0.28, now + 0.44)
      bodyGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.5)

      bodySrc.connect(bodyFilter)
      bodyFilter.connect(bodyGain)
      bodyGain.connect(ctx.destination)

      // 2. Percikan & desis buih puncak gelombang saat pecah lalu surut lembut
      const foamSrc = ctx.createBufferSource()
      foamSrc.buffer = this.noiseBuffer
      foamSrc.loop = true
      foamSrc.playbackRate.value = 1.15

      const foamFilter = ctx.createBiquadFilter()
      foamFilter.type = 'bandpass'
      foamFilter.Q.value = 0.62
      foamFilter.frequency.setValueAtTime(850, now + 0.16)
      foamFilter.frequency.exponentialRampToValueAtTime(2850, now + 0.62)
      foamFilter.frequency.exponentialRampToValueAtTime(950, now + 1.45)

      const foamGain = ctx.createGain()
      foamGain.gain.setValueAtTime(0.0001, now)
      foamGain.gain.linearRampToValueAtTime(0.0001, now + 0.16)
      foamGain.gain.linearRampToValueAtTime(0.15, now + 0.54)
      foamGain.gain.exponentialRampToValueAtTime(0.0005, now + 1.48)

      foamSrc.connect(foamFilter)
      foamFilter.connect(foamGain)
      foamGain.connect(ctx.destination)

      bodySrc.start(now)
      bodySrc.stop(now + 1.54)
      foamSrc.start(now)
      foamSrc.stop(now + 1.54)
    } catch {
      // Abaikan bila konteks audio ditangguhkan oleh browser
    }
  }
}

export const oceanAudio = new CoastalAudioEngine()

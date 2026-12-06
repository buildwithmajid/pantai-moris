import { useEffect, useState } from 'react'
import { IconWaves } from './Icons'

const WEATHER_URL =
  'https://api.open-meteo.com/v1/forecast?latitude=-6.9064&longitude=110.0364&current=temperature_2m,weather_code,wind_speed_10m,is_day&timezone=Asia%2FJakarta'
const MARINE_URL =
  'https://marine-api.open-meteo.com/v1/marine?latitude=-6.9064&longitude=110.0364&current=wave_height,wave_period&timezone=Asia%2FJakarta'

function describeWmoCode(code) {
  if (code === 0) return 'Cerah'
  if (code === 1 || code === 2) return 'Cerah Berawan'
  if (code === 3) return 'Berawan'
  if (code === 45 || code === 48) return 'Berkabut'
  if (code >= 51 && code <= 57) return 'Gerimis'
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'Hujan'
  if (code >= 95) return 'Hujan Petir'
  return 'Cerah Berawan'
}

export default function LiveCoastWeather() {
  const [data, setData] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 7000)

    Promise.all([
      fetch(WEATHER_URL, { signal: controller.signal }).then((r) => (r.ok ? r.json() : null)),
      fetch(MARINE_URL, { signal: controller.signal }).then((r) => (r.ok ? r.json() : null))
    ])
      .then(([weather, marine]) => {
        const cur = weather?.current
        if (!cur || typeof cur.temperature_2m !== 'number') return
        setData({
          temp: Math.round(cur.temperature_2m),
          condition: describeWmoCode(cur.weather_code),
          wind: typeof cur.wind_speed_10m === 'number' ? Math.round(cur.wind_speed_10m) : null,
          wave:
            typeof marine?.current?.wave_height === 'number'
              ? marine.current.wave_height.toFixed(1)
              : null
        })
      })
      .catch(() => {
        // Fallback aman saat offline
      })
      .finally(() => clearTimeout(timeout))

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return (
    <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-y-1.5 gap-x-3.5 px-4 py-2.5 rounded-2xl sm:rounded-full bg-[#071f36]/88 md:bg-[#071f36]/75 md:backdrop-blur-md border border-cyan-300/25 text-xs text-white/95 shadow-[0_12px_30px_-10px_rgba(3,18,34,0.65)]">
      <span className="inline-flex items-center gap-2 font-medium text-white whitespace-nowrap">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <IconWaves className="w-3.5 h-3.5 text-cyan-300" />
        Kondisi Pesisir Gempolsewu
      </span>

      {data ? (
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
          <span className="tabular-nums font-semibold whitespace-nowrap">{data.temp}°C · {data.condition}</span>
          {data.wind !== null && (
            <>
              <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
              <span className="hidden sm:inline tabular-nums whitespace-nowrap text-white/80">Angin {data.wind} km/j</span>
            </>
          )}
          {data.wave !== null && (
            <>
              <span className="text-white/30" aria-hidden="true">|</span>
              <span className="tabular-nums text-cyan-200 font-semibold whitespace-nowrap">Ombak {data.wave} m</span>
            </>
          )}
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
          <span className="whitespace-nowrap text-cyan-100/90">Buka setiap hari 06.00 – 18.00 WIB</span>
        </div>
      )}
    </div>
  )
}

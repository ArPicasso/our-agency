'use client'

import { motion } from 'framer-motion'

// Equirectangular projection helpers
// x = (lon + 180) / 360 * 100   (% of container width)
// y = (90 - lat) / 180 * 100    (% of container height)

const toX = (lon: number) => ((lon + 180) / 360) * 100
const toY = (lat: number) => ((90 - lat) / 180) * 100

// ── EXACT COORDINATES — edit here ────────────────────────────────────────────
const pins = [
  { label: 'Германия', labelEn: 'Germany', flag: '🇩🇪', lat: 51.1657, lon: 10.4515, delay: 0 },
  { label: 'Россия', labelEn: 'Russia', flag: '🇷🇺', lat: 61.524, lon: 105.3188, delay: 0.15 },
  { label: 'Грузия', labelEn: 'Georgia', flag: '🇬🇪', lat: 42.3154, lon: 43.3569, delay: 0.3 },
  { label: 'Узбекистан', labelEn: 'Uzbekistan', flag: '🇺🇿', lat: 41.3775, lon: 64.5853, delay: 0.45 },
]

// SVG continent paths — equirectangular, viewBox="0 0 1000 500"
// x = (lon + 180) / 360 * 1000
// y = (90 - lat) / 180 * 500
const CONTINENTS = [
  // North America
  { id: 'na', d: 'M58,95 L155,48 L250,58 L315,92 L330,145 L305,220 L260,270 L200,285 L150,262 L105,228 L72,182 Z' },
  // South America
  { id: 'sa', d: 'M165,272 L280,262 L318,315 L310,400 L285,468 L240,490 L200,478 L175,445 L158,380 L152,312 Z' },
  // Europe
  { id: 'eu', d: 'M448,155 L455,82 L522,74 L565,90 L562,132 L548,162 L508,180 L470,178 Z' },
  // Africa
  { id: 'af', d: 'M448,192 L575,185 L608,232 L612,330 L588,428 L542,462 L495,460 L462,418 L445,335 L442,252 Z' },
  // Asia — single large polygon
  { id: 'as', d: 'M565,82 L720,48 L915,75 L978,138 L948,218 L860,268 L730,282 L618,255 L572,186 Z' },
  // Australia
  { id: 'au', d: 'M730,312 L892,298 L932,356 L924,428 L858,455 L775,452 L732,418 Z' },
]

export function WorldMap({ lang = 'ru' }: { lang?: 'ru' | 'en' }) {
  return (
    <div className="relative w-full" style={{ aspectRatio: '2 / 1' }}>
      {/* SVG base map */}
      <svg
        viewBox="0 0 1000 500"
        className="absolute inset-0 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Lat/lon grid */}
        {[-60, -30, 0, 30, 60].map((lat) => (
          <line
            key={`lat${lat}`}
            x1="0"
            y1={toY(lat) * 5}
            x2="1000"
            y2={toY(lat) * 5}
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}
        {[-150, -120, -90, -60, -30, 0, 30, 60, 90, 120, 150].map((lon) => (
          <line
            key={`lon${lon}`}
            x1={toX(lon) * 10}
            y1="0"
            x2={toX(lon) * 10}
            y2="500"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="1"
          />
        ))}

        {/* Continents */}
        {CONTINENTS.map((c) => (
          <path
            key={c.id}
            d={c.d}
            fill="rgba(255,255,255,0.07)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
        ))}

        {/* Connection lines between pins */}
        {pins.map((from, i) => {
          if (i === pins.length - 1) return null
          const to = pins[i + 1]
          const x1 = toX(from.lon) * 10
          const y1 = toY(from.lat) * 5
          const x2 = toX(to.lon) * 10
          const y2 = toY(to.lat) * 5
          const mx = (x1 + x2) / 2
          const my = Math.min(y1, y2) - 40
          return (
            <motion.path
              key={`line-${i}`}
              d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`}
              stroke="rgba(0,229,255,0.25)"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.2, duration: 1.4, ease: 'easeInOut' }}
            />
          )
        })}
      </svg>

      {/* Pin overlays — positioned using exact lat/lon percentages */}
      {pins.map((pin) => {
        const left = toX(pin.lon)
        const top = toY(pin.lat)
        return (
          <motion.div
            key={pin.label}
            initial={{ opacity: 0, scale: 0, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: pin.delay + 0.4, duration: 0.45, type: 'spring', stiffness: 200 }}
            className="absolute group"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              transform: 'translate(-50%, -100%)',
            }}
          >
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-surface border border-border-strong rounded-lg px-2.5 py-1 text-[11px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10 shadow-xl">
              <span className="mr-1">{pin.flag}</span>
              {lang === 'ru' ? pin.label : pin.labelEn}
            </div>

            {/* Pin body */}
            <div className="flex flex-col items-center relative">
              <div className="w-7 h-7 rounded-full bg-accent/15 border-2 border-accent flex items-center justify-center text-sm shadow-[0_0_10px_rgba(0,229,255,0.5)]">
                {pin.flag}
              </div>
              <div className="w-px h-2.5 bg-accent" />
              {/* Pulse */}
              <span
                className="absolute top-0 left-0 w-7 h-7 rounded-full bg-accent/20 animate-ping"
                style={{ animationDuration: '2.5s', animationDelay: `${pin.delay}s` }}
              />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

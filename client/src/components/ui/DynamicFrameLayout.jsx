import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function DynamicFrameLayout({ frames, className, hoverSize = 6, gapSize = 4 }) {
  const [hovered, setHovered] = useState(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const getRowSizes = () => {
    if (hovered === null) return "4fr 4fr 4fr"
    const { row } = hovered
    const nonHoveredSize = (12 - hoverSize) / 2
    return [0, 1, 2].map((r) => (r === row ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  const getColSizes = () => {
    if (hovered === null) return "4fr 4fr 4fr"
    const { col } = hovered
    const nonHoveredSize = (12 - hoverSize) / 2
    return [0, 1, 2].map((c) => (c === col ? `${hoverSize}fr` : `${nonHoveredSize}fr`)).join(" ")
  }

  if (isMobile) {
    return (
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 scrollbar-none">
        {frames.map((frame) => (
          <Link
            key={frame.id}
            to={frame.link}
            className="snap-center shrink-0 w-[75vw] max-w-[300px] relative overflow-hidden rounded-xl bg-dark group aspect-[4/5]"
          >
            <img
              src={frame.img}
              alt={frame.title}
              className="absolute inset-0 w-full h-full object-cover brightness-[0.6]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <h3 className="font-display text-lg font-semibold text-white">{frame.title}</h3>
              {frame.subtitle && (
                <p className="text-[11px] text-white/50 leading-relaxed mt-1 font-light">{frame.subtitle}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    )
  }

  return (
    <div
      className={`relative w-full ${className}`}
      style={{
        display: "grid",
        gridTemplateRows: getRowSizes(),
        gridTemplateColumns: getColSizes(),
        gap: `${gapSize}px`,
        transition: "grid-template-rows 0.5s ease, grid-template-columns 0.5s ease",
        aspectRatio: "1 / 1",
      }}
    >
      {frames.map((frame, index) => {
        const row = Math.floor(index / 3)
        const col = index % 3
        const isHovered = hovered?.row === row && hovered?.col === col

        return (
          <Link
            key={frame.id}
            to={frame.link}
            className="relative overflow-hidden rounded-xl bg-dark group cursor-pointer"
            style={{
              transition: "transform 0.4s ease",
            }}
            onMouseEnter={() => setHovered({ row, col })}
            onMouseLeave={() => setHovered(null)}
          >
            <img
              src={frame.img}
              alt={frame.title}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out"
              style={{
                filter: isHovered ? 'brightness(1)' : 'brightness(0.6)',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <h3 className="font-display text-lg sm:text-xl font-semibold text-white transition-colors">
                {frame.title}
              </h3>
              {frame.subtitle && (
                <p className="text-[11px] text-white/50 leading-relaxed mt-1 font-light max-w-xs">
                  {frame.subtitle}
                </p>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}

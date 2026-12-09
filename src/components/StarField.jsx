import { useMemo } from 'react'

export default function StarField({ count = 70, className = '', tint = 'white' }) {
  const stars = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const size = 1 + Math.random() * 2.2
      return {
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size,
        delay: Math.random() * 6,
        duration: 3 + Math.random() * 4,
        opacity: 0.25 + Math.random() * 0.75,
      }
    })
  }, [count])

  const color = tint === 'gold' ? '#F2D9A6' : '#FFF7F1'

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`} aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            backgroundColor: color,
            opacity: s.opacity,
            boxShadow: `0 0 ${s.size * 4}px ${color}`,
            animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
          }}
        />
      ))}
    </div>
  )
}

export default function SunflowerSVG({ className = '', size = 180, style }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * (360 / 16))
  const innerPetals = Array.from({ length: 16 }, (_, i) => i * (360 / 16) + 11.25)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={className}
      style={style}
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient id="petalG" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFE38A" />
          <stop offset="60%" stopColor="#F3C74F" />
          <stop offset="100%" stopColor="#D89A1E" />
        </radialGradient>
        <radialGradient id="petalG2" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFD86A" />
          <stop offset="100%" stopColor="#D08A12" />
        </radialGradient>
        <radialGradient id="centerG" cx="35%" cy="35%" r="75%">
          <stop offset="0%" stopColor="#7A4A2A" />
          <stop offset="45%" stopColor="#5A331B" />
          <stop offset="100%" stopColor="#2F1A10" />
        </radialGradient>
        <radialGradient id="centerRing" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8C5A34" />
          <stop offset="100%" stopColor="#4A2A16" />
        </radialGradient>
        <filter id="softGlow" x="-10%" y="-10%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="translate(100 100)">
        {/* Outer glow */}
        <circle r="72" fill="#F6C85C" opacity="0.08" />
        {/* Back petals */}
        {innerPetals.map((angle) => (
          <ellipse
            key={`b-${angle}`}
            cx="0"
            cy="-58"
            rx="13"
            ry="34"
            fill="url(#petalG2)"
            transform={`rotate(${angle})`}
            opacity="0.95"
          />
        ))}
        {/* Front petals */}
        {petals.map((angle) => (
          <g key={`f-${angle}`} transform={`rotate(${angle})`}>
            <ellipse cx="0" cy="-58" rx="14" ry="36" fill="url(#petalG)" />
            <ellipse cx="0" cy="-62" rx="5" ry="18" fill="#FFF1A8" opacity="0.25" />
          </g>
        ))}
        {/* Center */}
        <circle r="34" fill="url(#centerG)" />
        <circle r="30" fill="none" stroke="#A06A3A" strokeWidth="1.5" opacity="0.5" />
        <circle r="24" fill="none" stroke="#C98B55" strokeWidth="0.8" opacity="0.35" />
        {/* Seed pattern */}
        {Array.from({ length: 90 }, (_, i) => {
          const a = i * 137.5 * (Math.PI / 180)
          const r = 2.2 * Math.sqrt(i)
          if (r > 26) return null
          const x = Math.cos(a) * r
          const y = Math.sin(a) * r
          return <circle key={i} cx={x} cy={y} r={1.1} fill="#D8A46A" opacity={0.25 + (i % 5) * 0.06} />
        })}
        <circle r="10" fill="url(#centerRing)" opacity="0.35" />
        {/* Highlight */}
        <ellipse cx="-10" cy="-10" rx="10" ry="7" fill="#F7DCA0" opacity="0.07" />
      </g>
    </svg>
  )
}

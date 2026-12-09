export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', light = true }) {
  const alignClass = align === 'left' ? 'text-left items-start' : 'text-center items-center'
  return (
    <div className={`flex flex-col ${alignClass} gap-3 mb-10 md:mb-14`}>
      {eyebrow && (
        <span className="font-body text-[13px] md:text-sm tracking-[0.28em] uppercase text-gold/85">
          {eyebrow}
        </span>
      )}
      <h2 className={`font-display text-3xl sm:text-4xl md:text-5xl leading-tight ${light ? 'text-cream' : 'text-night'} text-balance`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`font-body text-lg md:text-xl max-w-2xl leading-relaxed ${light ? 'text-cream/75' : 'text-night/70'} text-pretty`}>
          {subtitle}
        </p>
      )}
      <span className="mt-2 h-px w-16 bg-gradient-to-r from-transparent via-gold/80 to-transparent" />
    </div>
  )
}

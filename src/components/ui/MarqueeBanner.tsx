'use client'

/**
 * Infinite horizontal ticker. Uses the `animate-marquee` keyframes
 * already defined in globals.css (translateX(0) -> translateX(-50%))
 * which were in the stylesheet but never actually used anywhere on the
 * site -- this is the first thing that wires them up. The content is
 * duplicated once so the `-50%` loop point lines up seamlessly with no
 * visible seam or jump; `aria-hidden` on the duplicate keeps a screen
 * reader from announcing the phrase twice.
 */
export function MarqueeBanner({
  items,
  className = '',
}: {
  items: string[]
  className?: string
}) {
  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 text-sm md:text-base font-bold tracking-[0.2em] uppercase text-transparent bg-clip-text bg-gradient-to-r from-ab-gold via-ab-teal to-ab-purple">
            {item}
          </span>
          <span className="w-2 h-2 rounded-full bg-ab-gold/40" aria-hidden="true" />
        </span>
      ))}
    </div>
  )

  return (
    <div
      className={`relative overflow-hidden border-y border-ab-white/10 bg-ab-black-soft py-4 ${className}`}
      aria-label={items.join(', ')}
    >
      <div className="flex w-max motion-safe:animate-marquee motion-reduce:animate-none" aria-hidden="true">
        {content}
        {content}
      </div>
    </div>
  )
}

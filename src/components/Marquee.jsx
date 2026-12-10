const tickerText =
  'BRAND IDENTITY ✸ GRAPHIC DESIGN ✸ VISUAL DIRECTION ✸ DUBAI CREATIVE ✸ PACKAGING & PRINT ✸ '

export default function Marquee() {
  return (
    <div className="marquee-wrapper w-full bg-[#B8FF01] border-y-2 border-[#111111] py-3.5 sm:py-4 overflow-hidden select-none">
      <div className="animate-marquee">
        <span className="font-display text-2xl sm:text-3xl md:text-4xl text-[#111111] tracking-wide whitespace-nowrap pr-4">
          {tickerText.repeat(4)}
        </span>
        <span className="font-display text-2xl sm:text-3xl md:text-4xl text-[#111111] tracking-wide whitespace-nowrap pr-4" aria-hidden="true">
          {tickerText.repeat(4)}
        </span>
      </div>
    </div>
  )
}

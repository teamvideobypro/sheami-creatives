import { ArrowRight, Download } from 'lucide-react'
import { TextAnimate } from './magicui/TextAnimate'

export default function CtaBanner() {
  return (
    <section id="contact" className="bg-[#4F46E5] pt-16 sm:pt-24 overflow-hidden relative">
      {/* Decorative Orbital Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
      >
        <div className="w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full border border-white/60" />
        <div className="absolute w-[280px] h-[280px] sm:w-[400px] sm:h-[400px] rounded-full border border-dashed border-white/60" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 pb-16 sm:pb-20">
        {/* Coral Smiley Starburst Sticker */}
        <div className="inline-flex justify-center mb-6 animate-float-1" style={{ '--rot': '-6deg' }}>
          <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[3px_3px_0px_#111111]">
              <path
                d="M50 3 L59 13 L72 7 L75 20 L89 19 L87 32 L98 38 L91 49 L98 61 L87 67 L89 80 L75 79 L72 92 L59 86 L50 97 L41 86 L28 92 L25 79 L11 80 L13 67 L2 61 L9 49 L2 38 L13 32 L11 19 L25 20 L28 7 L41 13 Z"
                fill="#FF5733"
                stroke="#111111"
                strokeWidth="2.5"
              />
              <circle cx="38" cy="44" r="3.5" fill="#111111" />
              <circle cx="62" cy="44" r="3.5" fill="#111111" />
              <path
                d="M37 58 Q50 70 63 58"
                stroke="#111111"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        <h2 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[0.95] mb-5">
          <span className="block">
            <TextAnimate by="character" once>
              OPEN TO NEW
            </TextAnimate>
          </span>
          <span className="block text-[#B8FF01]">
            <TextAnimate by="character" once delay={180}>
              OPPORTUNITIES.
            </TextAnimate>
          </span>
        </h2>

        <p className="reveal-up max-w-xl mx-auto text-base sm:text-lg text-white/90 font-medium mb-8">
          I&apos;m currently looking for a graphic design opportunity in Dubai — ready to bring bold visual craft to your team.
        </p>

        <div className="reveal-up flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=amilasathik2004@gmail.com&su=Design%20Opportunity%20%2F%20Project%20Inquiry"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 bg-[#B8FF01] text-[#111111] font-bold text-base sm:text-lg px-8 py-4 rounded-full border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
          >
            Start a Conversation
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>

          <a
            href="/Amila_Farveen_Resume.pdf"
            download="Amila_Farveen_Resume.pdf"
            className="group inline-flex items-center gap-2.5 bg-white text-[#111111] font-bold text-base sm:text-lg px-8 py-4 rounded-full border-2 border-[#111111] shadow-[5px_5px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#111111] transition-all"
          >
            Download Resume
            <Download className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Edge-to-Edge Giant Typographic Strip */}
      <div className="w-full overflow-hidden select-none pt-4 pb-2">
        <div className="animate-marquee">
          <span className="font-display text-[5.5rem] sm:text-[8rem] md:text-[10.5rem] leading-[0.85] text-[#C7D2FE]/35 tracking-tight whitespace-nowrap">
            ✸ AMILA &nbsp; ✸ AMILA &nbsp; ✸ AMILA &nbsp; ✸ AMILA &nbsp;
          </span>
          <span
            className="font-display text-[5.5rem] sm:text-[8rem] md:text-[10.5rem] leading-[0.85] text-[#C7D2FE]/35 tracking-tight whitespace-nowrap"
            aria-hidden="true"
          >
            ✸ AMILA &nbsp; ✸ AMILA &nbsp; ✸ AMILA &nbsp; ✸ AMILA &nbsp;
          </span>
        </div>
      </div>
    </section>
  )
}

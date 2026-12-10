import { ArrowRight, Sparkles } from 'lucide-react'
import { TypingAnimation } from './magicui/TypingAnimation'

function ScallopBadge({ bg, text, label, className = '', style = {} }) {
  return (
    <div
      style={style}
      className={`group cursor-pointer select-none transition-transform duration-300 hover:scale-112 ${className}`}
    >
      <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-[3px_3px_0px_#111111]">
          <path
            d="M60 4 L70 14 L84 8 L88 22 L103 21 L101 35 L115 40 L108 53 L118 64 L107 74 L112 88 L98 92 L97 106 L83 104 L77 117 L64 110 L53 119 L43 108 L29 113 L25 99 L11 98 L13 84 L1 77 L9 64 L1 52 L12 43 L8 29 L22 25 L23 11 L37 14 L44 2 L56 10 Z"
            fill={bg}
            stroke="#111111"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className="absolute font-display text-xs sm:text-sm tracking-wider text-center leading-none"
          style={{ color: text }}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative bg-arch-grid text-white pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Floating Stickers - Desktop */}
        <div className="hidden lg:block">
          {/* Top-left Pink Scalloped Starburst */}
          <ScallopBadge
            bg="#FF6B9D"
            text="#111111"
            label="BRANDING"
            className="absolute -top-4 left-6 animate-float-1"
            style={{ '--rot': '-10deg' }}
          />

          {/* Top-right Tilted Lime Pill */}
          <div
            style={{ '--rot': '8deg' }}
            className="absolute top-2 right-12 animate-float-2 cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <span className="inline-flex items-center gap-1.5 bg-[#B8FF01] text-[#111111] font-display text-base tracking-wider px-5 py-2 rounded-full border-2 border-[#111111] shadow-[3px_3px_0px_#111111]">
              <Sparkles className="w-4 h-4" /> DUBAI BASED
            </span>
          </div>

          {/* Mid-left Coral Circle */}
          <div
            style={{ '--rot': '-6deg' }}
            className="absolute top-52 -left-2 animate-float-3 cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <div className="w-20 h-20 rounded-full bg-[#FF5733] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center">
              <span className="font-display text-sm tracking-wider text-[#111111]">VISUALS</span>
            </div>
          </div>

          {/* Mid-right White Scalloped Badge */}
          <ScallopBadge
            bg="#FFFFFF"
            text="#111111"
            label="CREATIVE"
            className="absolute top-44 right-2 animate-float-4"
            style={{ '--rot': '12deg' }}
          />

          {/* Bottom-right Sky Blue Circle */}
          <div
            style={{ '--rot': '-8deg' }}
            className="absolute bottom-14 right-20 animate-float-5 cursor-pointer transition-transform duration-300 hover:scale-110"
          >
            <div className="w-24 h-24 rounded-full bg-[#67E8F9] border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-center px-2">
              <span className="font-display text-sm tracking-wider text-[#111111] leading-tight">
                UI &amp; PRINT
              </span>
            </div>
          </div>
        </div>

        {/* Center Content */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/30 text-white text-xs sm:text-sm font-semibold tracking-wider uppercase px-4 py-1.5 rounded-full mb-7">
            <span className="w-2 h-2 rounded-full bg-[#B8FF01] animate-pulse" />
            DUBAI, UAE • GRAPHIC DESIGNER
          </div>

          {/* Main 3-line Stacked Condensed Headline with Magic UI TypingAnimation */}
          <h1 className="font-display text-[3.4rem] sm:text-[5.2rem] md:text-[6.8rem] lg:text-[7.5rem] tracking-tight text-white uppercase leading-[0.93] mb-7">
            <span className="block">
              <TypingAnimation duration={35} delay={100}>
                I DESIGN VISUAL
              </TypingAnimation>
            </span>
            <span className="block">
              <TypingAnimation duration={35} delay={650}>
                IDENTITIES THAT
              </TypingAnimation>
            </span>
            <span className="block">
              <TypingAnimation duration={35} delay={1200}>
                MAKE{' '}
              </TypingAnimation>
              <span className="text-[#B8FF01]">
                <TypingAnimation duration={35} delay={1400}>
                  BRANDS MATTER.
                </TypingAnimation>
              </span>
            </span>
          </h1>

          {/* Sub-headline */}
          <p className="max-w-2xl text-base sm:text-lg md:text-xl text-white/85 font-medium leading-relaxed mb-9 px-2">
            Hi, I&apos;m <span className="text-white font-bold">Amila Farveen</span> — a Graphic Designer based in Dubai, crafting bold brand identities, packaging, and visual storytelling.
          </p>

          {/* Dual Pill CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-[#B8FF01] text-[#111111] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111111] transition-all"
            >
              View Selected Work
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="group inline-flex items-center gap-2 bg-white text-[#111111] font-bold text-sm sm:text-base px-7 py-3.5 rounded-full border-2 border-[#111111] shadow-[4px_4px_0px_#111111] hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111111] transition-all"
            >
              About Amila
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Bottom Bar: Hand-drawn dashed arrow (left) & Social Pill Bar (right) */}
        <div className="mt-14 sm:mt-16 flex items-end justify-between">
          {/* Hand-drawn white dashed arrow pointing up-right */}
          <div className="hidden sm:flex items-center gap-2 opacity-85" aria-hidden="true">
            <svg width="96" height="54" viewBox="0 0 96 54" fill="none">
              <path
                d="M6 48C22 44 46 36 74 12"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="6 6"
              />
              <path
                d="M62 10L76 10L74 24"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* Mobile sticker strip */}
          <div className="flex lg:hidden flex-wrap gap-2 justify-center w-full sm:w-auto">
            <span className="bg-[#FF6B9D] text-[#111111] font-display text-xs px-3 py-1 rounded-full border-[1.5px] border-[#111111]">
              BRANDING
            </span>
            <span className="bg-[#B8FF01] text-[#111111] font-display text-xs px-3 py-1 rounded-full border-[1.5px] border-[#111111]">
              DUBAI BASED
            </span>
            <span className="bg-[#67E8F9] text-[#111111] font-display text-xs px-3 py-1 rounded-full border-[1.5px] border-[#111111]">
              UI &amp; PRINT
            </span>
          </div>

          {/* Bottom-right social icon pill bar */}
          <div className="hidden sm:flex items-center gap-1.5 bg-white border-[1.5px] border-[#111111] rounded-full px-3 py-1.5 shadow-[3px_3px_0px_#111111]">
            <a
              href="https://www.behance.net/amilasathik"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Behance"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#B8FF01] transition-colors font-extrabold text-xs tracking-tighter"
            >
              Bē
            </a>
            <a
              href="https://www.linkedin.com/in/s-amila-farveen-2b7160281/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-8 h-8 rounded-full flex items-center justify-center text-[#111111] hover:bg-[#67E8F9] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

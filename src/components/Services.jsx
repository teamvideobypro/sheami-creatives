import { TextAnimate } from './magicui/TextAnimate'

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    desc: 'Logos, color systems, typography, and cohesive visual guidelines built to stand out in competitive markets.',
    bg: '#B8FF01',
    text: '#111111',
    strip: '#111111',
    stripText: '#B8FF01',
    badgeBg: '#FFFFFF',
  },
  {
    num: '02',
    title: 'Visual & Social Design',
    desc: 'Scroll-stopping campaign graphics, social templates, and digital storytelling tailored for modern audiences.',
    bg: '#FF6B9D',
    text: '#111111',
    strip: '#111111',
    stripText: '#FF6B9D',
    badgeBg: '#FDE047',
  },
  {
    num: '03',
    title: 'Print & Packaging',
    desc: 'Tactile unboxing experiences, labels, posters, and print collateral with sharp attention to material detail.',
    bg: '#FFFFFF',
    text: '#111111',
    strip: '#111111',
    stripText: '#FFFFFF',
    badgeBg: '#67E8F9',
  },
  {
    num: '04',
    title: 'Editorial & Layout',
    desc: 'Lookbooks, magazines, pitch decks, and multi-page publications with balanced Swiss-inspired grid systems.',
    bg: '#C7D2FE',
    text: '#111111',
    strip: '#111111',
    stripText: '#C7D2FE',
    badgeBg: '#B8FF01',
  },
  {
    num: '05',
    title: 'Art Direction',
    desc: 'Creative direction for shoots, moodboards, and visual campaigns that give every brand a distinct voice.',
    bg: '#FF5733',
    text: '#111111',
    strip: '#111111',
    stripText: '#FF5733',
    badgeBg: '#FFFFFF',
  },
  {
    num: '06',
    title: 'Digital & Web Assets',
    desc: 'UI graphics, custom iconography, hero visuals, and launch kits ready for high-converting websites.',
    bg: '#FDE047',
    text: '#111111',
    strip: '#111111',
    stripText: '#FDE047',
    badgeBg: '#FF6B9D',
  },
]

function GearBadge({ bg }) {
  return (
    <div className="w-11 h-11 animate-spin-slow shrink-0" aria-hidden="true">
      <svg viewBox="0 0 48 48" className="w-full h-full">
        <path
          d="M24 2 L28 8 L35 5 L36 12 L43 13 L40 20 L46 24 L40 28 L43 35 L36 36 L35 43 L28 40 L24 46 L20 40 L13 43 L12 36 L5 35 L8 28 L2 24 L8 20 L5 13 L12 12 L13 5 L20 8 Z"
          fill={bg}
          stroke="#111111"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="24" r="5" fill="#111111" />
      </svg>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className="bg-[#4F46E5] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="reveal-up text-center mb-12 sm:mb-16">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#B8FF01] mb-2">
            CAPABILITIES
          </span>
          <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-white">
            <TextAnimate by="character" once>
              WHAT I DO
            </TextAnimate>
          </h2>
        </div>

        {/* 3-Column / 2-Row Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((srv, idx) => (
            <div
              key={srv.num}
              style={{ backgroundColor: srv.bg, transitionDelay: `${idx * 60}ms` }}
              className="reveal-up group rounded-3xl border-2 border-[#111111] shadow-[5px_5px_0px_#111111] overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="font-display text-3xl text-[#111111]/40 leading-none">
                    {srv.num}
                  </span>
                  <GearBadge bg={srv.badgeBg} />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl text-[#111111] mb-3">
                  {srv.title}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#111111]/80 leading-relaxed">
                  {srv.desc}
                </p>
              </div>

              {/* Contrasting Color Bottom Strip */}
              <div
                style={{ backgroundColor: srv.strip, color: srv.stripText }}
                className="px-6 py-3 flex items-center justify-between text-xs font-extrabold tracking-widest uppercase border-t-2 border-[#111111]"
              >
                <span>DUBAI STUDIO</span>
                <span>✦</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

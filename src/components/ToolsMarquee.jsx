import { TextAnimate } from './magicui/TextAnimate'

const tools = [
  {
    name: 'Adobe Photoshop',
    badgeBg: '#001E36',
    badgeText: '#31A8FF',
    short: 'Ps',
  },
  {
    name: 'Adobe Illustrator',
    badgeBg: '#330000',
    badgeText: '#FF9A00',
    short: 'Ai',
  },
  {
    name: 'Adobe Creative Suite',
    badgeBg: '#FA0F00',
    badgeText: '#FFFFFF',
    short: 'Cc',
  },
  {
    name: 'Figma',
    badgeBg: '#111111',
    badgeText: '#FFFFFF',
    short: 'Fg',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#F24E1E" />
        <path d="M12 2h3.5a3.25 3.25 0 0 1 0 6.5H12V2Z" fill="#FF7262" />
        <path d="M12 8.5h3.5a3.25 3.25 0 1 1 0 6.5H12V8.5Z" fill="#1ABCFE" />
        <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 0 1 0-6.5Z" fill="#A259FF" />
        <path d="M8.5 15H12v3.25a3.25 3.25 0 1 1-3.5-3.25Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    name: 'Framer',
    badgeBg: '#111111',
    badgeText: '#FFFFFF',
    short: 'Fr',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="currentColor">
        <path d="M4 2h16v6.5h-8L4 2Zm0 6.5h8l8 6.5H4V8.5ZM4 15h8v7l-8-7Z" />
      </svg>
    ),
  },
  {
    name: 'Canva',
    badgeBg: '#00C4CC',
    badgeText: '#FFFFFF',
    short: 'Cv',
  },
  {
    name: 'CapCut',
    badgeBg: '#111111',
    badgeText: '#FFFFFF',
    short: 'Cp',
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7l16 10M20 7L4 17" />
        <rect x="3" y="5" width="18" height="14" rx="3" />
      </svg>
    ),
  },
]

function ToolLogoCard({ tool }) {
  return (
    <div
      className="group flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-[#111111] shadow-[4px_4px_0px_#111111] bg-white hover:-translate-y-1 transition-transform duration-300 shrink-0"
      title={tool.name}
      aria-label={tool.name}
    >
      <div
        className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center font-display text-2xl sm:text-3xl tracking-tight"
        style={{ backgroundColor: tool.badgeBg, color: tool.badgeText }}
      >
        {tool.icon ? tool.icon : tool.short}
      </div>
    </div>
  )
}

export default function ToolsMarquee() {
  return (
    <section className="bg-[#F4F5F7] py-14 sm:py-20 border-b border-[#111111]/10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10 text-center">
        <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#4F46E5] mb-2">
          TOOLS &amp; EXPERTISE
        </span>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#111111] leading-[0.95]">
          <TextAnimate by="character" once>
            MY DESIGN STACK
          </TextAnimate>
        </h2>
      </div>

      {/* Magic UI Style Infinite Logo Marquee with Edge Fade Masks */}
      <div className="relative marquee-wrapper w-full overflow-hidden py-3">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#F4F5F7] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#F4F5F7] to-transparent z-10"
        />

        <div className="animate-marquee flex items-center gap-6 sm:gap-8">
          {[...tools, ...tools, ...tools].map((tool, idx) => (
            <ToolLogoCard key={`${tool.name}-${idx}`} tool={tool} />
          ))}
        </div>
      </div>
    </section>
  )
}

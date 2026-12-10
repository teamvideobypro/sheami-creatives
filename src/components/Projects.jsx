import { ArrowUpRight } from 'lucide-react'
import { TextAnimate } from './magicui/TextAnimate'

const featuredList = [
  {
    id: '01',
    title: 'FRESHMENU',
    subtitle: 'Brand Identity & Packaging',
    bg: '#B8FF01',
    route: '/work/freshmenu',
    image: '/projects/freshmenu/img_01.jpg',
    spanFull: false,
  },
  {
    id: '02',
    title: 'TEST 2 BUILD',
    subtitle: 'Industrial Brand Identity',
    bg: '#4F46E5',
    route: '/work/test-2-build',
    image: '/projects/test2build/img_06.jpg',
    spanFull: false,
  },
  {
    id: '03',
    title: 'CREATIVE PRACTICES',
    subtitle: 'Visual Explorations & Print Lab',
    bg: '#FF6B9D',
    route: '/work/creative-practices',
    image: '/projects/creative-practices/img_01.jpg',
    spanFull: true,
  },
]

export default function Projects({ onNavigate }) {
  return (
    <section id="work" className="bg-[#F4F5F7] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="reveal-up flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#4F46E5] mb-2">
              PORTFOLIO
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl text-[#111111] leading-[0.95]">
              <TextAnimate by="character" once>
                SELECTED PROJECTS
              </TextAnimate>
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-3 max-w-sm">
            <p className="text-sm sm:text-base text-[#111111]/75 font-medium md:text-right">
              Curated brand identities, industrial systems, and visual explorations crafted with precision.
            </p>
            <span className="inline-flex items-center self-start md:self-end bg-white border-[1.5px] border-[#111111] text-[#111111] text-xs font-extrabold tracking-wider uppercase px-3.5 py-1.5 rounded-full shadow-[2px_2px_0px_#111111]">
              DUBAI &amp; GLOBAL
            </span>
          </div>
        </div>

        {/* 2+1 Asymmetric Neo-Brutalist Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
          {featuredList.map((project, idx) => (
            <article
              key={project.id}
              onClick={() => onNavigate(project.route)}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`reveal-up group cursor-pointer rounded-3xl border-2 border-[#111111] bg-white overflow-hidden shadow-[5px_5px_0px_#111111] hover:-translate-y-1.5 hover:shadow-[8px_8px_0px_#111111] transition-all duration-300 ${
                project.spanFull ? 'md:col-span-2' : ''
              }`}
            >
              {/* Colored Frame */}
              <div
                className="p-4 sm:p-5 relative border-b-2 border-[#111111]"
                style={{ backgroundColor: project.bg }}
              >
                {/* Top-right black circular arrow icon */}
                <div className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center border border-white/20 transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="w-5 h-5" />
                </div>

                {/* Curated Visual */}
                <div
                  className={`w-full overflow-hidden rounded-2xl border-2 border-[#111111] bg-[#111111] ${
                    project.spanFull ? 'h-64 sm:h-80' : 'h-56 sm:h-64'
                  }`}
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.subtitle}`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Bold Bottom Title Bar */}
              <div className="px-5 py-4 bg-white flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-xl sm:text-2xl text-[#111111]/40">
                    {project.id}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#111111] tracking-wide">
                    {project.title}
                  </h3>
                </div>
                <span className="text-xs sm:text-sm font-semibold text-[#111111]/70">
                  {project.subtitle}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

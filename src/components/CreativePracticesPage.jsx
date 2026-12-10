import { useState } from 'react'
import { ArrowLeft, ArrowRight, Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'

export default function CreativePracticesPage({ project, onNavigate }) {
  const [lightboxImg, setLightboxImg] = useState(null)

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111111] pt-28 pb-20">
      {/* Floating Back Pill */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 bg-white text-[#111111] text-xs sm:text-sm font-bold px-4 py-2 rounded-full border-[1.5px] border-[#111111] shadow-[3px_3px_0px_#111111] hover:bg-[#B8FF01] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Selected Work
        </button>
      </div>

      {/* Crisp Header + Short 2-Line Intro */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 mb-12">
        <span className="inline-block bg-[#FF6B9D] text-[#111111] text-xs font-extrabold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full border-[1.5px] border-[#111111] mb-5">
          {project.category}
        </span>

        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-[#111111] leading-[0.92] mb-4">
          {project.title}
        </h1>

        <p className="max-w-xl text-base sm:text-lg font-medium text-[#111111]/80 leading-relaxed">
          {project.summary}
        </p>
      </header>

      {/* Curated Visual Showcase / Lightbox Grid */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.galleryImages.map((img, i) => (
            <figure
              key={i}
              onClick={() => setLightboxImg(img)}
              className="group relative cursor-zoom-in rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[5px_5px_0px_#111111] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="overflow-hidden border-b-2 border-[#111111] bg-[#111111] h-80 sm:h-96">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-5 py-3.5 flex items-center justify-between gap-3">
                <span className="text-xs sm:text-sm font-bold text-[#111111]/85">
                  {img.caption}
                </span>
                <Maximize2 className="w-4 h-4 text-[#111111]/50 group-hover:text-[#4F46E5] shrink-0" />
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Up Next Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onNavigate(project.nextProject.route)}
          className="w-full group bg-[#4F46E5] text-white rounded-2xl border-2 border-[#111111] p-6 sm:p-8 shadow-[5px_5px_0px_#111111] flex items-center justify-between hover:-translate-y-0.5 transition-all cursor-pointer text-left"
        >
          <div>
            <span className="text-xs font-extrabold tracking-widest uppercase text-[#B8FF01] block mb-1">
              UP NEXT
            </span>
            <span className="font-display text-3xl sm:text-4xl">
              {project.nextProject.title}
            </span>
          </div>
          <span className="w-12 h-12 rounded-full bg-[#B8FF01] text-[#111111] border-2 border-[#111111] flex items-center justify-center transition-transform group-hover:translate-x-1">
            <ArrowRight className="w-5 h-5" />
          </span>
        </button>
      </section>

      <Lightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />
    </div>
  )
}

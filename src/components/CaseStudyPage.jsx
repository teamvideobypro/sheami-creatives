import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, Maximize2 } from 'lucide-react'
import Lightbox from './Lightbox'

export default function CaseStudyPage({ project, onNavigate }) {
  const [lightboxImg, setLightboxImg] = useState(null)

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111111] pt-28 pb-20 animate-fade-in">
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

      {/* 1. Editorial Case Study Hero */}
      <header className="max-w-5xl mx-auto px-4 sm:px-6 mb-14">
        <span
          className="inline-block text-xs font-extrabold tracking-[0.18em] uppercase px-3.5 py-1.5 rounded-full border-[1.5px] border-[#111111] mb-5"
          style={{ backgroundColor: project.cardBg, color: project.cardBg === '#4F46E5' ? '#FFFFFF' : '#111111' }}
        >
          {project.category}
        </span>

        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl text-[#111111] leading-[0.92] mb-5">
          {project.title}
        </h1>

        <p className="max-w-2xl text-base sm:text-xl font-medium text-[#111111]/80 leading-relaxed mb-8">
          {project.summary}
        </p>

        {/* 4-Column Metadata Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-5 border-y border-[#111111] mb-10">
          <div>
            <div className="text-[11px] font-extrabold tracking-widest uppercase text-[#111111]/50 mb-1">
              Role
            </div>
            <div className="text-sm font-bold">{project.meta.role}</div>
          </div>
          <div>
            <div className="text-[11px] font-extrabold tracking-widest uppercase text-[#111111]/50 mb-1">
              Scope
            </div>
            <div className="text-sm font-bold">{project.meta.scope}</div>
          </div>
          <div>
            <div className="text-[11px] font-extrabold tracking-widest uppercase text-[#111111]/50 mb-1">
              Location
            </div>
            <div className="text-sm font-bold">{project.meta.location}</div>
          </div>
          <div>
            <div className="text-[11px] font-extrabold tracking-widest uppercase text-[#111111]/50 mb-1">
              Year
            </div>
            <div className="text-sm font-bold">{project.meta.year}</div>
          </div>
        </div>

        {/* Full-Bleed Curated Hero Mockup */}
        <div
          onClick={() => setLightboxImg({ src: project.heroImage, caption: `${project.title} — Hero Identity` })}
          className="group relative rounded-2xl border-2 border-[#111111] overflow-hidden bg-[#111111] shadow-[6px_6px_0px_#111111] cursor-zoom-in"
        >
          <img
            src={project.heroImage}
            alt={`${project.title} Hero Mockup`}
            className="w-full max-h-[540px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute bottom-4 right-4 bg-white/95 text-[#111111] text-xs font-bold px-3 py-1.5 rounded-full border border-[#111111] inline-flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-3.5 h-3.5" /> Enlarge
          </span>
        </div>
      </header>

      {/* 2. The Challenge & Brand Brief */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <div className="md:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl text-[#111111] leading-none">
              01 / THE BRIEF &amp; CHALLENGE
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-base sm:text-lg font-medium text-[#111111]/85 leading-relaxed">
              {project.challenge}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Strategic Approach & Concept Direction (3 Pillars) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {project.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="bg-white rounded-2xl border-2 border-[#111111] p-6 shadow-[4px_4px_0px_#111111]"
            >
              <span className="font-display text-2xl text-[#4F46E5] block mb-2">
                {pillar.num}
              </span>
              <h3 className="font-display text-xl text-[#111111] mb-2">
                {pillar.title}
              </h3>
              <p className="text-sm font-medium text-[#111111]/75 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Visual Identity & Typography System (Curated 2-Image Split) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <h2 className="font-display text-3xl sm:text-4xl text-[#111111] mb-6">
          02 / VISUAL SYSTEM
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.systemImages.map((img, i) => (
            <figure
              key={i}
              onClick={() => setLightboxImg(img)}
              className="group cursor-zoom-in rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]"
            >
              <div className="overflow-hidden border-b-2 border-[#111111] h-64 sm:h-72 bg-[#111111]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#111111]/80">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 5. Real-World Brand Applications (Curated 2-Image Showcase) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-16">
        <h2 className="font-display text-3xl sm:text-4xl text-[#111111] mb-6">
          03 / BRAND IN ACTION
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {project.applicationImages.map((img, i) => (
            <figure
              key={i}
              onClick={() => setLightboxImg(img)}
              className="group cursor-zoom-in rounded-2xl border-2 border-[#111111] bg-white overflow-hidden shadow-[4px_4px_0px_#111111]"
            >
              <div className="overflow-hidden border-b-2 border-[#111111] h-64 sm:h-72 bg-[#111111]">
                <img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <figcaption className="px-4 py-3 text-xs sm:text-sm font-semibold text-[#111111]/80">
                {img.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 6. Impact & Next Project Navigation */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="bg-[#B8FF01] rounded-2xl border-2 border-[#111111] p-6 sm:p-8 shadow-[5px_5px_0px_#111111]">
          <h3 className="font-display text-2xl sm:text-3xl text-[#111111] mb-4">
            KEY OUTCOME
          </h3>
          <ul className="space-y-2.5">
            {project.impact.map((item, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm sm:text-base font-bold text-[#111111]">
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Next Project Banner */}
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

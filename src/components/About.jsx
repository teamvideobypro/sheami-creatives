import { ArrowRight } from 'lucide-react'
import { TextAnimate } from './magicui/TextAnimate'

export default function About() {
  return (
    <section id="about" className="bg-[#F4F5F7] py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Arch Portrait Frame */}
          <div className="reveal-up lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 md:w-96">
              {/* Bold Red/Coral Graphic Accent Behind Top-Left Arch */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 w-full h-full bg-[#FF5733] rounded-t-[999px] border-2 border-[#111111]"
              />

              {/* Arch Portrait Frame */}
              <div className="relative w-full aspect-[4/5] rounded-t-[999px] border-2 border-[#111111] overflow-hidden bg-[#FDE047] shadow-[6px_6px_0px_#111111]">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85"
                  alt="Amila Farveen — Graphic Designer in Dubai"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              {/* Floating Pill Tag */}
              <div className="absolute -bottom-4 right-4 bg-[#B8FF01] text-[#111111] font-display text-sm sm:text-base tracking-wider px-4 py-1.5 rounded-full border-2 border-[#111111] shadow-[3px_3px_0px_#111111] -rotate-3">
                DUBAI, UAE ✦
              </div>
            </div>
          </div>

          {/* Right Column: Bio & CTA */}
          <div className="reveal-up lg:col-span-7">
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] uppercase text-[#4F46E5] mb-3">
              ABOUT ME
            </span>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#111111] leading-[0.98] mb-6">
              <TextAnimate by="character" once>
                A DESIGNER SHAPING VISUAL STORIES IN DUBAI
              </TextAnimate>
            </h2>

            <div className="space-y-4 text-base sm:text-lg text-[#111111]/80 font-medium leading-relaxed mb-8">
              <p>
                I&apos;m <strong className="text-[#111111] font-bold">Amila Farveen</strong>, an aspiring Graphic Designer currently based in Dubai. I love turning raw ideas into expressive brand identities, bold typography, and tactile print &amp; packaging systems that people immediately connect with.
              </p>
              <p>
                Whether it&apos;s a fresh startup launch, an editorial lookbook, or a social campaign, I combine Neo-Brutalist energy with clean, intentional craft so every brand feels unmistakable.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=amilasathik2004@gmail.com&su=Resume%20%2F%20Opportunity%20Inquiry"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-[#111111] text-white font-bold text-sm sm:text-base px-7 py-3.5 rounded-full border-2 border-[#111111] shadow-[4px_4px_0px_#4F46E5] hover:bg-[#4F46E5] hover:-translate-y-0.5 transition-all"
              >
                Download Resume / Say Hi
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

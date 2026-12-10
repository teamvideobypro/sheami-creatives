import { useEffect, useRef, useState } from 'react'
import { Crown, Heart, MousePointerClick, TrendingUp, Zap } from 'lucide-react'

const badges = [
  {
    bg: '#FF6B9D',
    shape: 'rounded-2xl',
    rotate: '-6deg',
    icon: MousePointerClick,
    label: 'Interactive',
  },
  {
    bg: '#B8FF01',
    shape: 'rounded-2xl',
    rotate: '4deg',
    icon: Heart,
    label: 'Crafted',
  },
  {
    bg: '#FF5733',
    shape: 'rounded-full',
    rotate: '-4deg',
    icon: TrendingUp,
    label: 'Growth',
  },
  {
    bg: '#67E8F9',
    shape: 'rounded-2xl',
    rotate: '7deg',
    icon: Crown,
    label: 'Iconic',
  },
  {
    bg: '#FDE047',
    shape: 'rounded-full',
    rotate: '-5deg',
    icon: Zap,
    label: 'Bold',
  },
]

const statementWords = ['I', 'turn', 'ideas', 'into', 'identities', 'people', 'remember.']

export default function Statement() {
  const sectionRef = useRef(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return
      const rect = sectionRef.current.getBoundingClientRect()
      const vh = window.innerHeight || 800
      const raw = (vh * 0.85 - rect.top) / (vh * 0.55)
      setProgress(Math.max(0, Math.min(1, raw)))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={sectionRef} className="bg-[#F4F5F7] pt-6 pb-20 sm:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#111111] leading-[1.12] tracking-tight flex flex-wrap justify-center gap-x-3 gap-y-2">
          {statementWords.map((word, idx) => {
            const threshold = idx / statementWords.length
            const active = progress >= threshold
            if (word === 'identities') {
              return (
                <span
                  key={idx}
                  className={`inline-block bg-[#B8FF01] px-3 py-0.5 rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111] -rotate-1 transition-all duration-300 ${
                    active ? 'opacity-100 scale-100' : 'opacity-25 scale-95'
                  }`}
                >
                  {word}
                </span>
              )
            }
            return (
              <span
                key={idx}
                className={`transition-opacity duration-300 ${
                  active ? 'opacity-100' : 'opacity-20'
                }`}
              >
                {word}
              </span>
            )
          })}
        </h2>

        {/* 5 Tactile Neo-Brutalist Icon Badges */}
        <div className="reveal-up mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {badges.map((badge) => {
            const Icon = badge.icon
            return (
              <div
                key={badge.label}
                style={{ backgroundColor: badge.bg, transform: `rotate(${badge.rotate})` }}
                className={`w-14 h-14 sm:w-16 sm:h-16 ${badge.shape} border-2 border-[#111111] shadow-[3px_3px_0px_#111111] flex items-center justify-center text-[#111111] cursor-pointer transition-transform duration-300 hover:scale-115 hover:rotate-0`}
                title={badge.label}
              >
                <Icon className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.2]" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

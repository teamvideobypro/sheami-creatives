import { useEffect, useRef, useState } from 'react'

export function TextAnimate({
  children,
  className = '',
  by = 'character',
  once = true,
  delay = 0,
}) {
  const text = typeof children === 'string' ? children : ''
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.unobserve(el)
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once])

  const segments = by === 'word' ? text.split(' ') : text.split('')

  return (
    <span ref={ref} className={`inline-block ${className}`} aria-label={text}>
      {segments.map((char, idx) => {
        const isSpace = char === ' '
        return (
          <span
            key={idx}
            aria-hidden="true"
            style={{
              transitionDelay: `${delay + idx * 18}ms`,
            }}
            className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              visible
                ? 'opacity-100 translate-y-0 blur-0'
                : 'opacity-0 translate-y-4 blur-[6px]'
            }`}
          >
            {isSpace ? '\u00A0' : char}
            {by === 'word' && idx < segments.length - 1 ? '\u00A0' : ''}
          </span>
        )
      })}
    </span>
  )
}

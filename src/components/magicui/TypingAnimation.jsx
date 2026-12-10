import { useEffect, useState } from 'react'

export function TypingAnimation({
  children,
  className = '',
  duration = 32,
  delay = 200,
}) {
  const text = typeof children === 'string' ? children : ''
  const [displayedText, setDisplayedText] = useState('')
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const startTimer = setTimeout(() => setStarted(true), delay)
    return () => clearTimeout(startTimer)
  }, [delay])

  useEffect(() => {
    if (!started) return
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.substring(0, i + 1))
        i += 1
      } else {
        clearInterval(interval)
      }
    }, duration)

    return () => clearInterval(interval)
  }, [started, text, duration])

  return (
    <span className={className}>
      {displayedText}
      <span className="inline-block w-[2px] h-[1em] bg-[#B8FF01] ml-0.5 align-middle animate-pulse" />
    </span>
  )
}

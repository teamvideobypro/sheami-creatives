import { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Lightbox({ image, onClose }) {
  useEffect(() => {
    if (!image) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#111111]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close lightbox"
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-[#B8FF01] text-[#111111] border-2 border-[#111111] flex items-center justify-center shadow-[3px_3px_0px_#111111] hover:scale-105 transition-transform"
      >
        <X className="w-5 h-5" />
      </button>

      <div
        className="max-w-5xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.caption || 'Enlarged project visual'}
          className="max-h-[82vh] w-auto max-w-full rounded-2xl border-2 border-white/20 object-contain shadow-2xl"
        />
        {image.caption && (
          <p className="text-sm sm:text-base font-medium text-white/90 text-center bg-[#111111] px-4 py-2 rounded-full border border-white/20">
            {image.caption}
          </p>
        )}
      </div>
    </div>
  )
}

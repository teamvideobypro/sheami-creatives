import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onNavigate }) {
  const [open, setOpen] = useState(false)

  const handleLink = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
      setOpen(false)
    }
  }

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto w-full max-w-3xl bg-white/95 backdrop-blur-md border-[1.5px] border-[#111111] rounded-full px-3 py-2 shadow-[0_6px_20px_rgba(17,17,17,0.12)] flex items-center justify-between gap-4"
      >
        {/* Brand Mark + Name */}
        <a
          href="#top"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-2.5 pl-1.5 group"
        >
          <span className="w-7 h-7 rounded-full bg-[#4F46E5] border-[1.5px] border-[#111111] flex items-center justify-center text-[#B8FF01] font-display text-sm leading-none transition-transform duration-300 group-hover:rotate-12">
            A
          </span>
          <span className="font-display text-lg tracking-wide text-[#111111] leading-none">
            AMILA FARVEEN
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLink(e, link.href)}
              className="text-sm font-semibold text-[#111111]/80 hover:text-[#4F46E5] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=amilasathik2004@gmail.com&su=Design%20Opportunity"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center bg-[#111111] text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#4F46E5] transition-colors"
          >
            Let&apos;s Talk
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full border-[1.5px] border-[#111111] flex items-center justify-center text-[#111111] bg-[#F4F5F7]"
            aria-label="Toggle menu"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="pointer-events-auto md:hidden absolute top-16 left-4 right-4 bg-white border-[1.5px] border-[#111111] rounded-3xl p-4 shadow-[4px_4px_0px_#111111] flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-bold text-[#111111] px-3 py-2 rounded-xl hover:bg-[#F4F5F7]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="mailto:hello@amilaparvi.com"
            onClick={() => setOpen(false)}
            className="text-center bg-[#111111] text-white font-semibold py-2.5 rounded-full"
          >
            Let&apos;s Talk
          </a>
        </div>
      )}
    </header>
  )
}

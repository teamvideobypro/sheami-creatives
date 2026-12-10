export default function Footer() {
  return (
    <footer className="bg-[#F4F5F7] text-[#111111] border-t-2 border-[#111111] pt-14 pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#111111]/15">
          {/* Col 1: Brand & Email */}
          <div>
            <div className="font-display text-3xl tracking-wide text-[#111111] mb-3">
              AMILA FARVEEN
            </div>
            <p className="text-sm font-medium text-[#111111]/75 leading-relaxed mb-4">
              Aspiring Graphic Designer based in Dubai, UAE.
            </p>
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=amilasathik2004@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm font-bold text-[#4F46E5] hover:underline"
            >
              amilasathik2004@gmail.com
            </a>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#111111]/50 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <a href="#work" className="hover:text-[#4F46E5] transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#4F46E5] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#4F46E5] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#4F46E5] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Selected Work */}
          <div>
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#111111]/50 mb-4">
              Selected Work
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              {['Vorden', 'Noctra', 'Aurel', 'Montra', 'Arden', 'Lumen'].map((item) => (
                <li key={item}>
                  <a href="#work" className="hover:text-[#4F46E5] transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Socials */}
          <div>
            <h3 className="text-xs font-extrabold tracking-[0.18em] uppercase text-[#111111]/50 mb-4">
              Socials
            </h3>
            <ul className="space-y-2.5 text-sm font-semibold">
              <li>
                <a
                  href="https://www.behance.net/amilasathik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#4F46E5] transition-colors"
                >
                  <span className="font-extrabold text-xs">Bē</span>
                  Behance
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/s-amila-farveen-2b7160281/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#4F46E5] transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-[#111111]/60">
          <p>© 2026 Amila Farveen. All rights reserved.</p>
          <p>Based in Dubai, UAE</p>
        </div>
      </div>
    </footer>
  )
}

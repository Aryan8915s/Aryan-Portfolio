import { useEffect, useState } from 'react'
import { navLinks, profile } from '../data'
import { CloseIcon, DownloadIcon, MenuIcon } from './Icons'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-ink-950/85 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-6">
        <a
          href="#home"
          className="font-mono text-sm font-semibold text-zinc-100"
          aria-label="Aryan Kumar Barnwal — back to top"
        >
          aryan<span className="text-accent">@</span>dev
          <span className="text-zinc-500">:~$</span>
          <span
            className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent"
            aria-hidden="true"
          />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 font-mono text-sm text-zinc-400 transition hover:bg-ink-800 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href={profile.resume}
            download="Aryan_Kumar_Barnwal_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-line bg-ink-800 px-3.5 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-accent/60 hover:text-accent"
          >
            <DownloadIcon className="h-3.5 w-3.5" />
            resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-md border border-line bg-ink-800 p-2 text-zinc-300 transition hover:text-accent md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-ink-950/95 px-5 py-4 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 font-mono text-sm text-zinc-300 transition hover:bg-ink-800 hover:text-accent"
              >
                {link.label}
              </a>
            ))}
            <a
              href={profile.resume}
              download="Aryan_Kumar_Barnwal_Resume.pdf"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3.5 py-2.5 font-mono text-sm font-medium text-accent"
            >
              <DownloadIcon className="h-4 w-4" />
              download resume
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

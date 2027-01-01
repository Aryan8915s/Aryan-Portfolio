import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-6">
        <p className="text-center font-mono text-xs text-zinc-500 sm:text-left">
          © {new Date().getFullYear()} 
          <span className='font-black'> {profile.profileName}</span>
          <span className="mx-2 text-zinc-700">·</span>
          Built with React, Vite &amp; Tailwind CSS
        </p>
        <a
          href="#home"
          className="font-mono text-xs text-zinc-500 transition hover:text-accent"
        >
          <span className="text-accent">$</span> cd ~
        </a>
      </div>
    </footer>
  )
}

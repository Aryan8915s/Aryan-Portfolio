import { profile } from '../data'
import Terminal from './Terminal'
import {
  ArrowUpRight,
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons'

const stats = [
  { value: '4+', label: 'projects built' },
  { value: '1', label: 'live app deployed' },
  { value: '2027', label: "B.Tech CSE batch" },
  { value: 'Pathankot', label: 'Punjab, India' },
]

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedInIcon },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: MailIcon },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-48 left-1/2 -z-10 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
          <div className="reveal">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/5 px-3.5 py-1.5 font-mono text-xs text-accent">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Open to frontend internships
            </span>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-50 sm:text-5xl lg:text-[3.45rem] lg:leading-[1.06]">
              Hi, I&apos;m <span className="text-gradient">Aryan</span> Kumar Barnwal.
            </h1>

            <p className="mt-4 font-mono text-sm text-zinc-400 sm:text-[15px]">
              <span className="text-accent">Frontend Developer</span>
              <span className="mx-2 text-zinc-600">·</span>
              {profile.batch}
              <span className="mx-2 text-zinc-600">·</span>
              {profile.location}
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-zinc-400 sm:text-base">
              I turn ideas into responsive, user-friendly web apps with{' '}
              <span className="text-zinc-200">React</span>,{' '}
              <span className="text-zinc-200">JavaScript</span> and{' '}
              <span className="text-zinc-200">Tailwind CSS</span>. My latest project is a
              live role-based Employee Management System — and I&apos;m looking for a web /
              frontend internship where I can build and ship real features.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-emerald-300 active:scale-[0.98]"
              >
                View my work
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={profile.resume}
                download="Aryan_Kumar_Barnwal_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-ink-800 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-accent/50 hover:text-accent active:scale-[0.98]"
              >
                <DownloadIcon className="h-4 w-4" />
                Download resume
              </a>

              <div className="ml-1 flex items-center gap-1.5">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    aria-label={label}
                    className="rounded-lg border border-transparent p-2.5 text-zinc-400 transition hover:border-line hover:bg-ink-800 hover:text-accent"
                  >
                    <Icon className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="reveal" style={{ transitionDelay: '120ms' }}>
            <Terminal />
          </div>
        </div>

        <dl className="reveal mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-zinc-100 sm:text-[26px]">
                {stat.value}
              </dd>
              <dd className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

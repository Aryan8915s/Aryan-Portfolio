import { useState } from 'react'
import { ems, otherProjects, profile } from '../data'
import SectionHeading from './SectionHeading'
import {
  ArrowUpRight,
  CheckIcon,
  ExternalLink,
  FolderIcon,
  GitHubIcon,
  StreamlitIcon,
} from './Icons'

export default function Projects() {
  const [active, setActive] = useState(0)
  const shot = ems.shots[active]

  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="01"
          command="ls ./projects"
          title="Things I've built"
          description="A live full-stack-style React app plus smaller projects that sharpened my fundamentals. Every link goes to real code or a working deployment."
        />

        {/* Flagship project */}
        <article className="reveal mt-10 overflow-hidden rounded-2xl border border-line bg-ink-900/70 shadow-xl shadow-black/30">
          <div className="grid lg:grid-cols-2">
            {/* Details */}
            <div className="order-1 p-6 sm:p-8 lg:p-9">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[11px] font-medium text-accent">
                  <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>
                  Live
                </span>
                <span className="font-mono text-xs text-zinc-500">{ems.year}</span>
                <span className="ml-auto font-mono text-[11px] uppercase tracking-wider text-zinc-600">
                  featured
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-50 sm:text-2xl">
                {ems.title}
              </h3>
              <p className="mt-1 font-mono text-[13px] text-accent-2">{ems.subtitle}</p>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">{ems.description}</p>

              <ul className="mt-5 space-y-2.5 text-sm text-zinc-300">
                {ems.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <CheckIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-2">
                {ems.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-ink-850 px-2 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-5 font-mono text-[11px] leading-relaxed text-zinc-500">
                Demo login:{' '}
                <span className="text-zinc-300">{ems.demo}</span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={ems.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-emerald-300 active:scale-[0.98]"
                >
                  Live demo
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={ems.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-ink-800 px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-accent/50 hover:text-accent active:scale-[0.98]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  Source code
                </a>
              </div>

              <p className="mt-3 text-[11px] text-zinc-500">
                Hosted on a free tier — the demo can take ~30 seconds to wake up.
              </p>
            </div>

            {/* Screenshot gallery */}
            <div className="order-2 flex flex-col justify-center border-t border-line bg-ink-950/70 p-4 sm:p-6 lg:border-t-0 lg:border-l">
              <div className="overflow-hidden rounded-xl border border-line bg-ink-900">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-4/3 w-full object-cover object-top"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {ems.shots.map((item, index) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show ${item.label} screenshot`}
                    aria-pressed={active === index}
                    className={`group overflow-hidden rounded-lg border transition ${
                      active === index
                        ? 'border-accent ring-2 ring-accent/30'
                        : 'border-line opacity-70 hover:border-zinc-500 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="aspect-4/3 w-full object-cover object-top"
                    />
                    <span className="sr-only">{item.label}</span>
                  </button>
                ))}
              </div>

              <p className="mt-3 text-center font-mono text-[11px] text-zinc-500">
                {shot.label}
              </p>
            </div>
          </div>
        </article>

        {/* Other projects */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {otherProjects.map((project, index) => (
            <article
              key={project.title}
              className="reveal flex flex-col rounded-2xl border border-line bg-ink-900/60 p-6 transition duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-ink-900"
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="flex items-center justify-between">
                <FolderIcon className="h-6 w-6 text-accent" />
                {project.note ? (
                  <span className="rounded-md border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    {project.note}
                  </span>
                ) : (
                  <a
                    href={project.links[0].href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="rounded-md p-1.5 text-zinc-500 transition hover:bg-ink-800 hover:text-accent"
                  >
                    {project.links[0].icon === 'streamlit' ?(
                      <StreamlitIcon className='h-4 w-4'/>
                    ) :(
                      <ArrowUpRight className="h-4 w-4" />
                    )}
                  </a>
                )}
              </div>

              <h3 className="mt-4 text-base font-semibold text-zinc-100">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-ink-850 px-2 py-1 font-mono text-[11px] text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.links.length > 0 && (
                <div className="mt-5 flex items-center gap-4 border-t border-line-soft pt-4">
                  {project.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-300 transition hover:text-accent"
                    >
                      {link.icon === 'streamlit' ? (
                        <StreamlitIcon className='h-3.5 w-3.5 text-[#FF4B4B]'/>
                      ) : (
                        <GitHubIcon className="h-3.5 w-3.5" />
                      )}
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        <p className="reveal mt-8 text-center font-mono text-xs text-zinc-500">
          More experiments and practice repos on{' '}
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="text-zinc-300 underline decoration-line underline-offset-4 transition hover:text-accent"
          >
            github.com/Aryan8915s
          </a>
        </p>
      </div>
    </section>
  )
}

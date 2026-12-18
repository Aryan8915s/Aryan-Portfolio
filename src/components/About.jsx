import { profile } from '../data'
import SectionHeading from './SectionHeading'

const learning = ['Advanced React patterns', 'TypeScript', 'REST APIs & backend basics']

export default function About() {
  return (
    <section id="about" className="relative border-t border-line-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading index="03" command="./about.sh" title="A little about me" />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="reveal space-y-4 text-[15px] leading-relaxed text-zinc-400">
            <p>
              I&apos;m a third-year <span className="text-zinc-200">B.Tech Computer Science</span>{' '}
              student at Sri Sai College of Engineering and Technology, Pathankot (2023 – 2027).
              I enjoy turning ideas into clean, responsive interfaces — and I learn best by
              building real things and shipping them.
            </p>
            <p>
              My latest project is a role-based{' '}
              <span className="text-zinc-200">Employee Management System</span> with separate
              admin and employee dashboards, live at{' '}
              <a
                href={profile.emsLive}
                target="_blank"
                rel="noreferrer"
                className="text-accent underline decoration-accent/30 underline-offset-4 transition hover:decoration-accent"
              >
                ems-0dda.onrender.com
              </a>
              . Alongside that, I&apos;ve built a notes app and an image gallery with React and
              Tailwind CSS, and explored AI tooling with LangChain and Ollama.
            </p>
            <p>
              Right now I&apos;m looking for a{' '}
              <span className="text-zinc-200">web / frontend internship</span> where I can
              contribute to real projects, learn from experienced engineers, and grow as a React
              developer.
            </p>

            <div className="pt-3">
              <p className="font-mono text-xs text-zinc-500">
                <span className="text-accent">$</span> currently_learning
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {learning.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-line bg-ink-850 px-3 py-1.5 text-[13px] text-zinc-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="reveal space-y-5" style={{ transitionDelay: '100ms' }}>
            <div className="rounded-2xl border border-line bg-ink-900/60 p-6">
              <p className="font-mono text-xs text-accent">// education</p>
              <h3 className="mt-3 text-base font-semibold text-zinc-100">
                B.Tech in Computer Science &amp; Engineering
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                Sri Sai College of Engineering and Technology, Pathankot
              </p>
              <p className="mt-3 font-mono text-xs text-zinc-500">2023 — 2027</p>
            </div>

            <div className="rounded-2xl border border-line bg-ink-900/60 p-6">
              <p className="font-mono text-xs text-accent">// looking for</p>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Frontend / Web Developer Internship
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  Remote or on-site
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  3 – 6 months
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

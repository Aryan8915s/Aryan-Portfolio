import { skillGroups } from '../data'
import SectionHeading from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-line-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="02"
          command="cat skills.json"
          title="Skills & tools"
          description="The technologies I use to design, build and ship frontend projects — plus the Python and AI tools I've explored alongside them."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="reveal relative overflow-hidden rounded-2xl border border-line bg-ink-900/60 p-6"
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <div
                className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${group.accent} opacity-70`}
                aria-hidden="true"
              />

              <div className="flex items-center gap-2.5">
                <span className="font-mono text-xs text-zinc-600">0{index + 1}</span>
                <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-zinc-100">
                  {group.title}
                </h3>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg border border-line bg-ink-850 px-3 py-1.5 text-[13px] text-zinc-300 transition hover:border-accent/40 hover:text-accent"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

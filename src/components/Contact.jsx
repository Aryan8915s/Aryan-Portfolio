import { useState } from 'react'
import { profile } from '../data'
import SectionHeading from './SectionHeading'
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
} from './Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section id="contact" className="relative border-t border-line-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <SectionHeading
          index="04"
          command="./contact --now"
          title="Let's work together"
          description="I'm currently looking for frontend / web development internships. If you have an opening, a project idea, or just want to connect — my inbox is open."
        />

        <div className="reveal relative mt-10 overflow-hidden rounded-3xl border border-line bg-ink-900/70 p-8 sm:p-12">
          <div
            className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[520px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[90px]"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-xs text-accent">$ echo &quot;let&apos;s talk&quot;</p>
              <p className="mt-3 max-w-md text-lg font-semibold leading-snug text-zinc-100 sm:text-xl">
                Have an internship, a project, or a question? Send a message — I usually reply
                within a day.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
              <a
                href={`mailto:${profile.email}?subject=Frontend%20internship%20opportunity`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-ink-950 transition hover:bg-emerald-300 active:scale-[0.98]"
              >
                <MailIcon className="h-4 w-4" />
                Email me
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-ink-800 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-accent/50 hover:text-accent active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <CheckIcon className="h-4 w-4 text-accent" />
                    Copied!
                  </>
                ) : (
                  <>
                    <CopyIcon className="h-4 w-4" />
                    Copy email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative mt-8 grid gap-3 border-t border-line-soft pt-6 text-sm sm:grid-cols-3">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-2.5 font-mono text-[13px] text-zinc-400 transition hover:text-accent"
            >
              <MailIcon className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-accent" />
              <span className="truncate">{profile.email}</span>
            </a>
            <a
              href={profile.phoneHref}
              className="group flex items-center gap-2.5 font-mono text-[13px] text-zinc-400 transition hover:text-accent"
            >
              <PhoneIcon className="h-4 w-4 shrink-0 text-zinc-500 transition group-hover:text-accent" />
              <span>{profile.phone}</span>
            </a>
            <div className="flex items-center gap-2 sm:justify-end">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="rounded-lg border border-line bg-ink-850 p-2 text-zinc-400 transition hover:border-accent/50 hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg border border-line bg-ink-850 p-2 text-zinc-400 transition hover:border-accent/50 hover:text-accent"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

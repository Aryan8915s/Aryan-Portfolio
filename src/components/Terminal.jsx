const lines = [
  {
    cmd: 'whoami',
    out: (
      <>
        <span className="font-semibold text-zinc-100">Aryan Kumar Barnwal</span>
        <span className="block text-zinc-400">Frontend Developer · B.Tech CSE 2027</span>
      </>
    ),
  },
  {
    cmd: 'cat stack.txt',
    out: <span className="text-zinc-300">React · JavaScript · Tailwind CSS · Vite</span>,
  },
  {
    cmd: 'ls projects/',
    out: (
      <span className="text-zinc-300">
        <span className="text-accent-2">ems/</span> ai-chatbot/ notes-app/ react-gallery/
        </span>
    ),
  },
  {
    cmd: 'cat status.txt',
    out: (
      <span className="text-zinc-300">
        <span className="text-accent">●</span> open to frontend / web internships
      </span>
    ),
  },
]

export default function Terminal() {
  let lineIndex = 0

  return (
    <div
      className="relative rounded-2xl border border-line bg-ink-900/80 shadow-2xl shadow-black/50 backdrop-blur"
      aria-label="Terminal-style introduction"
    >
      {/* soft glow behind the window */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-emerald-500/10 via-transparent to-cyan-500/10 blur-2xl"
        aria-hidden="true"
      />

      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-2 font-mono text-xs text-zinc-500">aryan@dev: ~</span>
        <span className="ml-auto rounded border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
          bash
        </span>
      </div>

      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm">
        {lines.map((line) => {
          const cmdDelay = 0.2 + lineIndex++ * 0.3
          const outDelay = 0.2 + lineIndex++ * 0.3
          return (
            <div key={line.cmd}>
              <div className="term-line" style={{ animationDelay: `${cmdDelay}s` }}>
                <span className="select-none text-zinc-500">$ </span>
                <span className="text-accent-2">{line.cmd}</span>
              </div>
              <div className="term-line pl-3" style={{ animationDelay: `${outDelay}s` }}>
                {line.out}
              </div>
            </div>
          )
        })}

        <div
          className="term-line flex items-center gap-2 pt-1"
          style={{ animationDelay: `${0.2 + lineIndex * 0.3}s` }}
        >
          <span className="select-none text-zinc-500">$</span>
          <span
            className="cursor-blink inline-block h-4 w-2.5 bg-accent"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  )
}

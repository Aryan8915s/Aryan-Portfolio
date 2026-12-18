export default function SectionHeading({ index, command, title, description }) {
  return (
    <div className="reveal max-w-2xl">
      <p className="font-mono text-xs text-accent">
        <span className="text-zinc-600">{index}</span> · {command}
      </p>
      <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{description}</p>
      )}
    </div>
  )
}

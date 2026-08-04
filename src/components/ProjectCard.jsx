function ProjectCard({ title, description, stack, tag, highlights }) {
  return (
    <article className="group rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-6 shadow-[0_24px_80px_rgba(2,10,23,0.18)] transition duration-300 hover:-translate-y-1 hover:border-amber-200/25">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-amber-200/20 bg-amber-300/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-amber-100">
          {tag}
        </span>
        <span className="text-xs uppercase tracking-[0.22em] text-slate-500">
          Portfolio Case
        </span>
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-white">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-slate-300">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-slate-950/35 px-3 py-2 text-xs text-slate-300"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="mt-6 space-y-3 border-t border-white/8 pt-5">
        {highlights.map((point) => (
          <p key={point} className="text-sm leading-7 text-slate-400">
            {point}
          </p>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;

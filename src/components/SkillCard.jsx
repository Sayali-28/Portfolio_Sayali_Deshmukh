function SkillCard({ title, skills }) {
  return (
    <article className="rounded-[28px] border border-white/10 bg-slate-950/35 p-6 shadow-[0_24px_80px_rgba(2,6,23,0.16)] backdrop-blur">
      <h3 className="text-xl font-semibold text-white">{title}</h3>

      <div className="mt-5 flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  );
}

export default SkillCard;

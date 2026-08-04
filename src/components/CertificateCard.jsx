function CertificateCard({ title, issuer }) {
  return (
    <div className="rounded-[24px] border border-white/10 bg-slate-950/35 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.16)] transition hover:-translate-y-1 hover:border-sky-200/25">
      <p className="text-sm uppercase tracking-[0.3em] text-sky-200">
        Certification
      </p>
      <h4 className="mt-4 text-lg font-semibold text-white">{title}</h4>
      <p className="mt-3 text-sm leading-7 text-slate-300">{issuer}</p>
    </div>
  );
}

export default CertificateCard;

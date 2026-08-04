import { profile, socialLinks } from "../data/portfolioData";

function Footer() {
  return (
    <footer className="px-4 pb-10 pt-6 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 rounded-[28px] border border-white/10 bg-slate-950/45 px-6 py-6 text-sm text-slate-300 backdrop-blur xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="font-semibold text-white">{profile.name}</p>
          <p className="mt-2 max-w-2xl leading-7 text-slate-400">
            Built to present one profile across AI/ML, Python development, and
            full stack engineering opportunities.
          </p>
        </div>

        
      </div>
    </footer>
  );
}

export default Footer;

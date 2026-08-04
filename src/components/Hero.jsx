import { FiArrowRight, FiDownload, FiMapPin, FiPhone } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import sayaliPhoto from "../assets/sayali-photo.png";
import { focusAreas, profile,socialLinks } from "../data/portfolioData";

function Hero() {
  const focusSummary = "AI/ML • Data Science • React • Python • IoT";

  return (
    <section
      id="home"
      className="relative overflow-hidden px-4 pb-18 pt-10 sm:px-6 lg:px-10 lg:pb-24 lg:pt-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:items-center">
        <div className="relative z-10">
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>

          <p className="mt-5 max-w-3xl text-xl font-semibold text-sky-200 sm:text-2xl">
            {profile.title}
          </p>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg">
            {profile.summary}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Explore Projects
              <FiArrowRight />
            </a>
            <a
  href="/resume.pdf"
  target="_blank"
  rel="noreferrer"
  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white"
>
  Download Resume
  <FiDownload />
</a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <div className="inline-flex items-center gap-2 text-sm text-slate-300">
              <FiMapPin className="text-amber-200" />
              {profile.location}
            </div>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-sky-100"
            >
              <HiOutlineMail className="text-sky-200" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-amber-100"
            >
              <FiPhone className="text-amber-200" />
              {profile.phone}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-5 text-sm text-slate-300">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-sky-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="w-full max-w-md text-center lg:text-left">
            <div className="mx-auto w-fit rounded-[30px] border border-white/10 bg-white/[0.04] p-3 shadow-[0_28px_80px_rgba(6,12,24,0.42)] backdrop-blur-xl">
              <img
                src={sayaliPhoto}
                alt="Portrait of Sayali Deshmukh"
                className="block h-[18rem] w-[15rem] rounded-[24px] object-cover sm:h-[21rem] sm:w-[17rem]"
              />
            </div>

            <div className="mx-auto mt-6 max-w-sm border-t border-white/10 pt-5 lg:mx-0">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-amber-100">
                Profile Snapshot
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Building practical work across internships, research, and full stack development with a strong base in machine learning and Python.
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-400">{focusSummary}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

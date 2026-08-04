import { FiDownload, FiExternalLink, FiMapPin, FiPhone } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";
import Hero from "../components/Hero";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import CertificateCard from "../components/CertificateCard";
import ContactForm from "../components/ContactForm";
import SectionHeading from "../components/SectionHeading";
import {
  certifications,
  education,
  experience,
  languages,
  profile,
  projects,
  recognitions,
  socialLinks,
  skillGroups,
} from "../data/portfolioData";

function Home() {
  return (
    <div>
      <Hero />

      <main className="px-4 pb-18 sm:px-6 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl space-y-24">
          <section
            id="experience"
            className="grid gap-10 lg:grid-cols-[1fr_0.86fr]"
          >
            <div className="space-y-8">
              <SectionHeading
                eyebrow="Experience"
                title="Research and applied engineering experience already in motion."
                description="The strongest part of your profile is that your work is not purely academic. It already spans international research, model experimentation, and real implementation details."
              />

              <div className="space-y-5">
                {experience.map((item) => (
                  <article
                    key={item.role}
                    className="rounded-[30px] border border-white/10 bg-white/[0.05] p-7"
                  >
                    <p className="text-sm uppercase tracking-[0.24em] text-amber-100">
                      {item.period}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-slate-300">{item.organization}</p>

                    <div className="mt-6 space-y-3">
                      {item.points.map((point) => (
                        <p key={point} className="text-sm leading-7 text-slate-400">
                          {point}
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <article className="rounded-[30px] border border-white/10 bg-slate-950/40 p-7">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-200">
                  Education
                </p>
                <div className="mt-6 space-y-4">
                  {education.map((item) => (
                    <div
                      key={item.degree}
                      className="rounded-[24px] border border-white/8 bg-white/[0.04] p-5"
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <h3 className="text-lg font-semibold text-white">
                          {item.degree}
                        </h3>
                        <span className="text-sm text-slate-400">{item.period}</span>
                      </div>
                      <p className="mt-2 text-sm text-slate-300">
                        {item.institution}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {item.highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-[30px] border border-white/10 bg-slate-950/40 p-7">
                <p className="text-sm uppercase tracking-[0.3em] text-sky-200">
                  Languages
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {languages.map((language) => (
                    <span
                      key={language}
                      className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300"
                    >
                      {language}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          </section>

          <section id="projects" className="space-y-10">
            <SectionHeading
              eyebrow="Projects"
              title="A project collection that shows both breadth and specialization."
              description="The mix below intentionally spans data products, backend systems, MERN applications, and applied machine learning so the portfolio feels aligned with your resume strategy."
            />

            <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.title} {...project} />
              ))}
            </div>
          </section>

          <section id="skills" className="space-y-10">
  <SectionHeading eyebrow="Skills" />

  <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
    {skillGroups.map((group) => (
      <SkillCard key={group.title} {...group} />
    ))}
  </div>
</section>
          

          <section className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-[32px] border border-white/10 bg-white/[0.05] p-7">
              <SectionHeading
                eyebrow="Recognition"
                title="Signals that reinforce the technical story."
                description="Beyond coursework and projects, these achievements help show leadership, consistency, and practical impact."
              />

              <div className="mt-8 space-y-3">
                {recognitions.map((item) => (
                  <p key={item} className="text-sm leading-7 text-slate-300">
                    {item}
                  </p>
                ))}
              </div>
            </article>

            <article className="rounded-[32px] border border-white/10 bg-white/[0.05] p-7">
              <SectionHeading
                eyebrow="Certifications"
                title="Continuous learning across communication, systems, and AI."
                description="These certifications support both the technical and professional sides of your profile."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {certifications.map((item) => (
                  <CertificateCard key={item.title} {...item} />
                ))}
              </div>
            </article>
          </section>

          <section
            id="contact"
            className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]"
          >
            <div className="rounded-[36px] border border-white/10 bg-[linear-gradient(160deg,rgba(245,158,11,0.12),rgba(15,23,42,0.9))] p-8 shadow-[0_30px_120px_rgba(8,15,40,0.35)] sm:p-10">
              <SectionHeading
                eyebrow="Contact"
                title="Ready for internships, projects, and serious technical growth."
                description="This section gives recruiters and collaborators a direct path to reach you, explore your profiles, and download the right resume version."
              />

              <div className="mt-8 grid gap-4">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Location
                  </p>
                  <p className="mt-3 inline-flex items-center gap-2 text-white">
                    <FiMapPin className="text-amber-200" />
                    {profile.location}
                  </p>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-3 inline-flex items-center gap-2 text-white transition hover:text-sky-100"
                  >
                    <HiOutlineMail className="text-sky-200" />
                    {profile.email}
                  </a>
                </div>

                <div className="rounded-[24px] border border-white/10 bg-white/[0.05] p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
                    Phone
                  </p>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="mt-3 inline-flex items-center gap-2 text-white transition hover:text-amber-100"
                  >
                    <FiPhone className="text-amber-200" />
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-between rounded-[22px] border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-slate-200 transition hover:border-sky-200/25 hover:text-sky-100"
                  >
                    <span>{link.label}</span>
                    <FiExternalLink />
                  </a>
                ))}
              </div>
            </div>

            <ContactForm />
          </section>
        </div>
      </main>
    </div>
  );
}

export default Home;

import SectionHeading from "../components/SectionHeading";

function About() {
  return (
    <section className="relative px-4 pb-20 pt-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="About"
          title="Designing intelligent systems with clean software architecture."
          description="I build polished end-to-end experiences that combine AI, IoT, and full stack development with strong fundamentals in data structures, algorithms, and software design."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-[0_30px_120px_rgba(8,15,40,0.45)]">
            <h2 className="text-2xl font-semibold text-white">Professional profile</h2>
            <p className="mt-5 text-slate-300 leading-8">
              I&apos;m a Computer Engineering student focused on AI/ML, IoT research, and modern web development. I enjoy building software that is both visually compelling and technically sound, with a special interest in predictive analytics and sensor-driven systems.
            </p>
            <p className="mt-5 text-slate-300 leading-8">
              My development workflow emphasizes clean component design, responsive front-end interfaces, and scalable backend integration. I also bring experience in research internships, cross-disciplinary collaboration, and academic projects that bridge theory with practical solutions.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-white">Key strengths</h3>
              <ul className="mt-5 space-y-3 text-slate-300">
                <li>Full stack web applications with React and Tailwind</li>
                <li>AI/ML modeling using Python and PyTorch</li>
                <li>IoT and smart sensing solutions for intelligent systems</li>
                <li>Data analytics, SQL, and empirical performance tuning</li>
              </ul>
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/5 p-6">
              <h3 className="text-xl font-semibold text-white">My approach</h3>
              <p className="mt-5 text-slate-300 leading-8">
                I focus on thoughtful architecture, reusable UI components, and polished user experiences. Every project I take aims to balance visual clarity, practical functionality, and strong engineering discipline.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { skillGroups } from "../data/portfolioData";

function Skills() {
  return (
    <section className="relative px-4 pb-20 pt-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Skills"
          title="Technical strengths across development, analytics, and machine learning."
          description="A curated view of the skills that support my projects, research, and software engineering approach."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <SkillCard key={group.title} {...group} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

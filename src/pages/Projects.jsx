import SectionHeading from "../components/SectionHeading";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/portfolioData";

function Projects() {
  return (
    <section className="relative px-4 pb-20 pt-12 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Projects"
          title="Selected work spanning research, smart systems, and full stack development."
          description="A showcase of projects that emphasize practical innovation, strong technical execution, and clean user experiences."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

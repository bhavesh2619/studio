import { projects } from '@/lib/data';
import { ProjectCard } from '@/components/project-card';

export function ProjectsSection() {
  return (
    <section id="projects" className="container py-12 md:py-16">
      <div className="mx-auto flex max-w-5xl flex-col items-center">
        <h2 className="text-center font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
          My Projects
        </h2>
        <p className="mt-4 max-w-2xl text-center text-muted-foreground">
          Here are some of the projects I&apos;m proud of. Each one represents a
          unique challenge and a learning opportunity.
        </p>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

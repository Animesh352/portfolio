import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { featuredProjects, otherProjects } from '../data/projectsData';

const TechList = ({ items }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Tools used">
    {items.map((t) => (
      <li key={t} className="px-2 py-0.5 rounded bg-accent text-xs font-mono text-foreground/80">
        {t}
      </li>
    ))}
  </ul>
);

const FeaturedCard = ({ project }) => (
  <article className="rounded-xl border bg-card p-6 sm:p-8 flex flex-col gap-5">
    <div className="flex items-start justify-between gap-4">
      <h3 className="text-xl sm:text-2xl font-semibold">{project.title}</h3>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        aria-label={`${project.title} on GitHub`}
      >
        <Github className="h-4 w-4" />
        Code
      </a>
    </div>
    <p className="text-muted-foreground leading-relaxed">{project.summary}</p>
    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {project.results.map((r) => (
        <div key={r.label} className="rounded-lg bg-accent/60 p-4">
          <dt className="sr-only">{r.label}</dt>
          <dd>
            <span className="block text-2xl font-bold text-foreground">{r.value}</span>
            <span className="block text-sm text-muted-foreground mt-1">{r.label}</span>
          </dd>
        </div>
      ))}
    </dl>
    <ul className="space-y-1.5 text-sm text-muted-foreground list-disc pl-5">
      {project.notes.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
    <TechList items={project.tech} />
  </article>
);

const SmallCard = ({ project }) => (
  <a
    href={project.github}
    target="_blank"
    rel="noopener noreferrer"
    className="group rounded-xl border bg-card p-5 flex flex-col gap-3 hover:border-primary/60 transition-colors"
  >
    <div className="flex items-start justify-between gap-3">
      <h3 className="font-semibold">{project.title}</h3>
      <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0" />
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed flex-grow">{project.summary}</p>
    <TechList items={project.tech} />
  </a>
);

const Projects = () => (
  <section id="projects" className="section-padding">
    <div className="max-w-6xl mx-auto">
      <h2 className="section-title">Projects</h2>
      <p className="section-lead">
        Each one links to the code and a README with the data, method and results, including what did not work.
      </p>
      <div className="grid grid-cols-1 gap-6">
        {featuredProjects.map((p) => (
          <FeaturedCard key={p.id} project={p} />
        ))}
      </div>

      <h3 className="text-lg font-semibold mt-14 mb-5">More projects</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {otherProjects.map((p) => (
          <SmallCard key={p.id} project={p} />
        ))}
      </div>
    </div>
  </section>
);

export default Projects;

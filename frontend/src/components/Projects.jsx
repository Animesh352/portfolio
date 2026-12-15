import React, { useState } from 'react';
import { Github, Bug, Activity, Sparkles, Zap, Bot, TrendingUp, Dna, Brain } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { projects, categories } from '../data/projectsData';

const icons = { bug: Bug, activity: Activity, sparkles: Sparkles, zap: Zap, bot: Bot, trending: TrendingUp, dna: Dna, brain: Brain };

const MiniChart = ({ chart }) => (
  <figure className="relative w-full">
    <figcaption className="text-xs font-medium uppercase tracking-wide text-white/80 mb-3">{chart.title}</figcaption>
    <div className="space-y-3">
      {chart.bars.map((b) => (
        <div key={b.label} className="grid grid-cols-[7.5rem_1fr_2.75rem] items-center gap-3 text-sm">
          <span className="text-white/90 truncate">{b.label}</span>
          <div className="relative h-3 rounded-full bg-white/20">
            <div className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: `${b.value * 100}%` }} />
            {b.ci && (
              <div
                className="absolute top-1/2 h-0.5 -translate-y-1/2 bg-white/90 before:absolute before:-top-1 before:left-0 before:h-2.5 before:w-0.5 before:bg-white/90 after:absolute after:-top-1 after:right-0 after:h-2.5 after:w-0.5 after:bg-white/90"
                style={{ left: `${b.ci[0] * 100}%`, width: `${(b.ci[1] - b.ci[0]) * 100}%`, mixBlendMode: 'difference' }}
                aria-hidden="true"
              />
            )}
          </div>
          <span className="font-mono font-semibold text-right">{b.display}</span>
        </div>
      ))}
    </div>
  </figure>
);

const ProjectCard = ({ project }) => {
  const Icon = icons[project.icon] || Sparkles;
  return (
    <Card className="group overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300">
      <div className="relative isolate min-h-[11rem] overflow-hidden p-6 text-white flex flex-col justify-between">
        <span className={`card-tint absolute inset-0 -z-10 bg-gradient-to-br ${project.accent}`} aria-hidden="true" />
        <Icon
          className="absolute -right-6 -bottom-6 h-40 w-40 opacity-15 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
          aria-hidden="true"
        />
        {project.chart ? (
          <MiniChart chart={project.chart} />
        ) : (
          <>
            <Icon className="h-8 w-8" aria-hidden="true" />
            <div className="relative">
              <p className="text-3xl font-bold tracking-tight">{project.metric.value}</p>
              <p className="text-sm text-white/85 mt-1 max-w-sm">{project.metric.label}</p>
            </div>
          </>
        )}
      </div>

      <CardHeader>
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200">
              {tag}
            </Badge>
          ))}
        </div>
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
      </CardHeader>

      <CardContent className="flex flex-col gap-5 flex-grow">
        <div>
          <h4 className="text-sm font-semibold mb-2">Technologies</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span key={t} className="px-2 py-1 rounded bg-accent text-xs font-mono">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="flex-grow">
          <h4 className="text-sm font-semibold mb-2">Key highlights</h4>
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <Button
          className="gh-btn w-full relative isolate overflow-hidden bg-transparent hover:bg-transparent text-foreground font-semibold border border-border shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          asChild
        >
          <a href={project.github} target="_blank" rel="noopener noreferrer">
            <span className={`gh-fill absolute inset-0 -z-10 bg-gradient-to-br ${project.accent}`} aria-hidden="true" />
            <Github className="mr-2 h-4 w-4" />
            View on GitHub
          </a>
        </Button>
      </CardContent>
    </Card>
  );
};

const Projects = () => {
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter((p) => p.category.includes(active));

  return (
    <section id="projects" className="section-padding bg-accent/30">
      <div className="max-w-6xl mx-auto">
        <p className="eyebrow text-center">Selected work</p>
        <h2 className="section-title text-center">Featured Projects</h2>

        <div className="flex flex-wrap justify-center gap-3 mb-12" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <Button
              key={c}
              variant={active === c ? 'default' : 'outline'}
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={active === c ? 'bg-blue-600 hover:bg-blue-700 text-white' : ''}
            >
              {c}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {shown.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

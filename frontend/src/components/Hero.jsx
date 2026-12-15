import React from 'react';
import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { links } from '../data/links';

const Hero = () => (
  <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 px-6">
    <div className="bg-grid absolute inset-0 -z-10" aria-hidden="true" />
    <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl -z-10" aria-hidden="true" />
    <div className="absolute top-40 -left-24 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl -z-10" aria-hidden="true" />
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
      <div className="order-2 md:order-1">
        <p className="eyebrow mb-4">Data Scientist · ML Engineer · AI Engineer</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">Animesh Giri</h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          I build machine learning and AI systems end to end: data pipelines, models, APIs and the monitoring
          that keeps them working. My projects cover LLM fine-tuning and agents, MLOps, forecasting and
          anomaly detection.
        </p>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          I'm a Data Scientist at PLANET.TECH. Before that, I was a Research Assistant at Brigham and
          Women's Hospital.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
          {['LLM fine-tuning', 'Agents and MCP', 'MLOps', 'Forecasting', 'Anomaly detection'].map((c) => (
            <li key={c} className="text-xs font-mono px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary">
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground flex items-center gap-1.5">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Boston, MA
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#projects">See projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#contact">Get in touch</a>
          </Button>
        </div>

        <div className="mt-6 flex items-center gap-1">
          <Button variant="ghost" size="icon" asChild>
            <a href={links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-5 w-5" />
            </a>
          </Button>
          <Button variant="ghost" size="icon" asChild>
            <a href={`mailto:${links.email}`} aria-label="Email">
              <Mail className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>

      <div className="order-1 md:order-2 flex justify-center">
        <div className="relative">
          <div className="rounded-full p-1 bg-gradient-to-br from-sky-500 via-violet-500 to-fuchsia-500 shadow-xl shadow-violet-500/20">
          <img
            src={`${process.env.PUBLIC_URL}/profile.jpg`}
            alt="Animesh Giri"
            width="288"
            height="288"
            fetchpriority="high"
            className="w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-full object-cover border-4 border-background"
          />
          </div>
          <p className="hero-badge">
            <span className="hero-badge-dot" aria-hidden="true" />
            Data Scientist at PLANET.TECH
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

import React from 'react';
import { Github, Linkedin, Mail, FileText, MapPin } from 'lucide-react';
import { Button } from './ui/button';
import { links } from '../data/links';

const Hero = () => (
  <section id="top" className="pt-28 pb-16 sm:pt-36 sm:pb-24 px-6">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 md:gap-16 items-center">
      <div className="order-2 md:order-1">
        <p className="text-sm font-mono text-primary mb-4">Data Scientist · ML Engineer</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">Animesh Giri</h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl">
          I build and evaluate machine learning systems, from clinical signal processing and wearables to
          fine-tuned language models and tools for coding agents. I care about clean evaluation: held-out data,
          fair baselines and numbers I can defend.
        </p>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          Currently a Data Scientist at PLANET.TECH. Before that, research at Brigham and Women's Hospital.
        </p>
        <p className="mt-4 text-sm text-muted-foreground flex items-center gap-1.5">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          Boston, MA
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href="#projects">See projects</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={links.resume} target="_blank" rel="noopener noreferrer">
              <FileText className="mr-2 h-4 w-4" />
              Resume
            </a>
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
        <img
          src={`${process.env.PUBLIC_URL}/profile.jpg`}
          alt="Animesh Giri"
          width="288"
          height="288"
          fetchpriority="high"
          className="w-40 h-40 sm:w-56 sm:h-56 lg:w-72 lg:h-72 rounded-full object-cover border shadow-sm"
        />
      </div>
    </div>
  </section>
);

export default Hero;

import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { links } from '../data/links';

const items = [
  { id: 'email', icon: Mail, label: links.email, href: `mailto:${links.email}` },
  { id: 'linkedin', icon: Linkedin, label: 'linkedin.com/in/animesh-giri', href: links.linkedin, external: true },
  { id: 'github', icon: Github, label: 'github.com/Animesh352', href: links.github, external: true },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-accent/30">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="section-title">Contact</h2>
      <p className="text-lg text-muted-foreground mb-10">
        I'm looking for data scientist, ML engineer and AI engineer roles. Email is the best way to reach me.
      </p>
      <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-4">
        {items.map(({ id, icon: Icon, label, href, external }) => (
          <li key={id}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center gap-2 rounded-lg border bg-card px-4 py-3 hover:border-primary/60 transition-colors"
            >
              <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;

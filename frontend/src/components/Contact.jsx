import React from 'react';
import { Mail, Linkedin, Github } from 'lucide-react';
import { links } from '../data/links';

const items = [
  { id: 'email', icon: Mail, label: links.email, href: `mailto:${links.email}` },
  { id: 'linkedin', icon: Linkedin, label: 'linkedin.com/in/animesh-giri', href: links.linkedin, external: true },
  { id: 'github', icon: Github, label: 'github.com/Animesh352', href: links.github, external: true },
];

const Contact = () => (
  <section id="contact" className="section-padding bg-gradient-to-br from-blue-600 to-violet-700 text-white">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="section-title">Let's talk!</h2>
      <p className="text-lg text-white/85 mb-10">
        Hiring for a data scientist, ML engineer or AI engineer role? I'd love to hear about it! I'm happiest implementing next-gen tech, from multi-agent LLM workflows and fine-tuned models to production ML, and turning it into working systems. Email is the best way to reach me.
      </p>
      <ul className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-4">
        {items.map(({ id, icon: Icon, label, href, external }) => (
          <li key={id}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/25 px-4 py-3 hover:bg-white/20 transition-colors"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Contact;

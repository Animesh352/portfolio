import React from 'react';

const Footer = () => (
  <footer className="border-t">
    <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-muted-foreground flex flex-col sm:flex-row justify-between gap-2">
      <p>© {new Date().getFullYear()} Animesh Giri</p>
      <p>
        Source on{' '}
        <a
          href="https://github.com/Animesh352/portfolio"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground"
        >
          GitHub
        </a>
      </p>
    </div>
  </footer>
);

export default Footer;

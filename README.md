# portfolio

Source for my personal portfolio site: a single-page React app with sections for about, skills, projects, experience and contact.

Built from this repo and deployed to GitHub Pages: https://animesh352.github.io/portfolio/

My main site is [animeshgiri.com](https://animeshgiri.com).

## Stack

- React 19 (Create React App with CRACO)
- Tailwind CSS and shadcn/ui components
- Lucide icons
- GitHub Pages via the `gh-pages` package

## Project structure

```text
frontend/
├── public/                 static files and profile photo
└── src/
    ├── components/         Header, Hero, About, Skills, Projects, Experience, Contact, Footer
    ├── components/ui/      shadcn/ui primitives
    ├── contexts/           light and dark theme
    └── data/projectsData.js  project cards shown on the site
```

Project cards are driven by `frontend/src/data/projectsData.js`, so adding or editing a project does not touch the components.

## Run locally

```bash
cd frontend
yarn install
yarn start
```

The site runs at http://localhost:3000.

## Deploy

```bash
cd frontend
yarn deploy
```

This builds the site and publishes `build/` to the `gh-pages` branch. See `frontend/DEPLOYMENT.md` for first-time setup.

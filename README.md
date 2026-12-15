# portfolio

Source for my personal site, [animeshgiri.com](https://animeshgiri.com): a single-page React app with projects, experience, skills and contact sections.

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
    ├── components/         Header, Hero, Projects, Experience, Skills, Contact, Footer
    ├── components/ui/      shadcn/ui primitives
    ├── contexts/           light and dark theme
    └── data/               project cards (projectsData.js) and contact links (links.js)
```

Project cards come from `frontend/src/data/projectsData.js`, so adding or editing a project does not touch the components. The numbers on each card should match that project's README.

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

This builds the site (without source maps) and publishes `build/` to the `gh-pages` branch, which serves animeshgiri.com through `public/CNAME`. See `frontend/DEPLOYMENT.md` for first-time setup.

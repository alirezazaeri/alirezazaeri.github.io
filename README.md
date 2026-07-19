# Alireza Zaeri — Portfolio

A responsive personal portfolio presenting selected artificial intelligence, machine learning, computer vision, data science, Android and software engineering work.

**Live site:** [alirezazaeri.github.io](https://alirezazaeri.github.io)

## Technology

React, Vite, TypeScript, Tailwind CSS, Motion for React, Lucide icons and a lightweight custom Canvas particle network.

## Local development

Requires Node.js 24 and pnpm.

```bash
pnpm install
pnpm dev
```

Run the production checks and preview:

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

## Deployment

Pushes to `main` run the GitHub Actions Pages workflow. It validates, builds and deploys the `dist` artifact to the root user site.

## Structure

- `src/components` — reusable interface and motion components
- `src/sections` — single-page portfolio sections
- `src/data` — typed portfolio content and links
- `src/hooks` — section navigation state
- `src/assets` — published project and application imagery
- `public` — metadata, favicon, social preview, robots and sitemap

## Accessibility and performance

The site uses semantic landmarks, keyboard-visible focus, a skip link, descriptive image alternatives and reduced-motion support. The Canvas background is pointer-transparent, viewport-aware, frame-capped and paused when the page is hidden. Project imagery is lazy-loaded below the fold.

## Content ownership

Portfolio content and project images belong to Alireza Zaeri and originate from the linked public repositories. Scientific figures are presented without changing their values or findings. Third-party technologies and trademarks belong to their respective owners.

# Min Thant Maung — Developer Portfolio

A responsive personal portfolio showcasing my work as a full-stack developer, selected projects, technical skills, professional experience, and contact information.

Built with React, TypeScript, Vite, and Tailwind CSS; deployed as a static frontend on Vercel.

## Tech stack

- **Frontend:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS v4, shadcn/ui components built on Base UI
- **Navigation:** React Router
- **Icons:** Lucide React and React Icons
- **Other libraries:** React Hook Form, Zod, Sonner (installed dependencies; not necessarily used on every page)
- **Hosting:** Vercel

## Requirements

- Node.js and npm (use a Node.js version supported by Vite 8; Node.js 20.19+ or 22.12+)
- Git (if cloning the repository)

## Installation

```bash
git clone https://github.com/MinThantMaung/Porfolio-latest.git
cd Porfolio-latest
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Run TypeScript project build checks and produce the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint on the project |

Before deploying, run:

```bash
npm run lint
npm run build
npm run preview
```

## Project architecture

```text
public/
  favicon.svg          # Site icon
  images/              # Public images referenced by URL
src/
  assets/              # Bundled source assets
  components/ui/       # Reusable UI components
  constants/           # Portfolio text, navigation, project and technology data
  features/            # Page sections: Hero, About, SelectedWork,
                       # TechStack, Experience, Contact
  lib/                 # Shared helpers
  pages/               # Home, header, footer, navigation, layout
  type/                # TypeScript domain types
  index.css            # Global styles and theme
  main.tsx             # Application entry point
  router.tsx           # React Router configuration
vite.config.ts         # Vite plugins and @ path alias
```

The application uses `createBrowserRouter` with a root layout and an index (`/`) home page. The home page is composed of portfolio sections. Project information lives in `src/constants/projects.ts`, and the project cards are rendered by `src/features/SelectedWork.tsx`.

## Contact behavior

The Contact section uses a `mailto:` URL with a prefilled subject. Selecting **Send me an email** opens the visitor's configured mail application; the website does **not** submit or send messages itself.

**Brevo is not connected to this portfolio's contact functionality.** There is no contact-form backend or email-sending API in the current implementation. Email delivery depends on the visitor's email client.

The portfolio also links to GitHub, LinkedIn, and a Google Drive resume.

## Deployment (Vercel)

This is a Vite frontend and can be deployed as a static site.

1. Import this repository into Vercel.
2. Select the **Vite** framework preset.
3. Use `npm run build` as the build command.
4. Use `dist` as the output directory.
5. Deploy and verify the generated HTTPS URL.

The application currently defines only the root page. If additional client-side routes are added later, configure a Vercel SPA rewrite so refreshes on nested routes serve `index.html`.

No Brevo key or backend email environment variables are needed for the current portfolio contact links.

## Live demo and project links

The featured Recipe Discovery Platform's demo URL is set in `src/constants/projects.ts`. At the time of this documentation update, the source code uses `http://everyday-flavours.vercel.app/`. **Do not change the URL to HTTPS until the destination is tested successfully over HTTPS.**

When verified, update its `demoUrl` to:

```ts
demoUrl: "https://everyday-flavours.vercel.app/",
```

The project also links to its source repository: https://github.com/MinThantMaung/Food-recipe.

## Assets and maintenance

- Hero background: `public/images/hero-bg.png`
- Featured project screenshot: `public/images/recipe-project.png`
- Before deleting unused starter assets, confirm they are not imported or referenced anywhere in the source or styles.
- After removing assets or changing project links, run `npm run build` and visually check the deployment.

## License

This repository is a personal portfolio. No separate license has been declared.

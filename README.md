<div align="center">

<img src="public/favicon.svg" width="64" alt="Min Thant Maung portfolio mark" />

# Min Thant Maung

**Software Engineer · Frontend & Full-Stack Development**

From Myanmar to Japan — building thoughtful interfaces and reliable web applications.

[![Portfolio](https://img.shields.io/badge/Explore_my_portfolio-059669?style=for-the-badge&logo=vercel&logoColor=white)](https://minthantmaung.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/min-thant-maung-2620411b3/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/MinThantMaung)

[English / 日本語](https://minthantmaung.vercel.app/) · [Selected work](https://minthantmaung.vercel.app/projects) · [Technical stack](https://minthantmaung.vercel.app/stack)

<a href="https://minthantmaung.vercel.app/"><img src="public/og-image.png" width="820" alt="Portfolio social preview" /></a>

</div>

---

## 01 / The person behind the code

I'm a software engineer based in Miyazaki, Japan, with a background in Android development and web engineering. My work has evolved from mobile applications to full-stack web products and technical coordination on enterprise systems.

I built this portfolio as a living record of that journey — not simply a résumé, but a place to share what I build, how I work, and what I'm learning next.

> My focus: clean interfaces, maintainable architecture, and software that solves practical problems.

| Currently building with | Currently exploring |
| --- | --- |
| React · TypeScript · Node.js · Express · PostgreSQL | Vitest · Docker · AWS · System Design |

## 02 / Selected work

### Everyday Flavours — Recipe Discovery Platform

**Personal full-stack project · 2026 · In progress**

<a href="https://everyday-flavours.vercel.app/"><img src="public/images/recipe-project.webp" width="720" alt="Everyday Flavours application preview" /></a>

A recipe discovery platform with authentication, advanced search and filters, saved recipes, and user reviews.

- JWT authentication with refresh tokens and Google OAuth.
- Recipe browsing, filtering, sorting and cursor-based pagination.
- Redis caching and AWS S3 / CloudFront image delivery.

**Stack:** React · TypeScript · Express · Prisma · PostgreSQL · Redis · AWS

[Live application](https://everyday-flavours.vercel.app/) · [Frontend](https://github.com/MinThantMaung/Food-recipe) · [Backend](https://github.com/MinThantMaung/Food-Recipe-api)

### Budget Management System

**Enterprise internal application · 2026 · In progress**

An internal application supporting department budget planning, financial imports, approvals and reporting.

My contributions include technical design, frontend architecture, reusable components, role-based workflows, code reviews and developer guidance.

**Stack:** React · TypeScript · Node.js · PostgreSQL · Prisma · TanStack Query · Zustand

*Internal project — source code and confidential implementation details are not publicly available.*

### Myanmar Postal Code

**Postal code lookup and API platform · 2024**

A searchable postal code directory with bilingual data presentation, region-based filtering, paginated tables and API documentation.

**Stack:** Next.js · React · TypeScript · Tailwind CSS · TanStack Table · TanStack Query

[Live application](https://postalcode-myanmar.vercel.app/) · [Project repository](https://github.com/nainglinthant111/Postal-Code-Myanmar-org/)

## 03 / The portfolio itself

The website takes a minimalist, typography-first approach, with a restrained dark visual identity and an emphasis on readable content.

| Feature | Implementation |
| --- | --- |
| Multilingual experience | English and Japanese using i18next and react-i18next |
| Language preference | Browser detection and localStorage persistence |
| Navigation | React Router with shared layout and dedicated project and stack pages |
| Responsive UI | Tailwind CSS 4, reusable shadcn/ui components and mobile navigation |
| Content architecture | Typed project, profile, navigation and technology constants |
| Testing | Vitest, React Testing Library and navigation/smoke test files |
| Hosting | Static Vite build deployed on Vercel |

### Technologies

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)
![i18next](https://img.shields.io/badge/i18next-26A69A?logo=i18next&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-729B1B?logo=vitest&logoColor=white)

## 04 / Engineering architecture

```mermaid
flowchart TD
    A[React entry point] --> B[React Router]
    B --> C[Shared root layout]
    C --> D[Home]
    C --> E[Projects]
    C --> F[Stack]
    G[Typed content constants] --> D
    G --> E
    G --> F
    H[English and Japanese translations] --> I[i18next]
    I --> C
```

```text
src/
├── assets/       # Bundled assets
├── components/   # Shared UI and language controls
├── constants/    # Projects, profile, navigation and stack
├── features/     # Projects and stack views
├── i18n/         # Language configuration and translations
├── lib/          # Shared helpers
├── pages/        # Homepage, layout and navigation
├── test/         # Navigation and smoke tests
├── type/         # TypeScript types
├── index.css     # Global styles
├── main.tsx      # Application entry point
└── router.tsx    # Route definitions
public/
├── favicon.svg
├── og-image.png
└── images/       # WebP visual assets
```

## 05 / Running locally

<details>
<summary><strong>Developer setup and available commands</strong></summary>

Use Node.js 20.19+ or 22.12+ (a supported LTS release is recommended) and npm.

```bash
git clone https://github.com/MinThantMaung/Porfolio-latest.git
cd Porfolio-latest
npm ci
npm run dev
```

Repository access is required to clone this project. Open the local URL printed by Vite.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | TypeScript checks and production bundle |
| `npm run preview` | Local production preview |
| `npm run lint` | ESLint |
| `npm run test` | Vitest interactive mode |
| `npm run test:run` | Run tests once |

Before deployment:

```bash
npm run lint
npm run test:run
npm run build
npm run preview
```

For Vercel, select the Vite preset, use `npm run build`, and set the output directory to `dist`. Ensure direct visits to `/projects` and `/stack` resolve to the SPA entry point. Verify production routes after deploying.

The contact link uses the visitor's email application via `mailto:`. No contact-form backend or Brevo API key is required.

</details>

## 06 / What's next

- [ ] Continue refining responsive layouts and accessibility.
- [ ] Expand automated tests and improve navigation coverage.
- [ ] Document selected projects with deeper engineering case studies.
- [ ] Keep professional experience and project information up to date.

## 07 / Connect

<div align="center">

<img src="public/mtm.gif" width="180" alt="Min Thant Maung signature" />

**Min Thant Maung**

Miyazaki, Japan

[Portfolio](https://minthantmaung.vercel.app/) · [GitHub](https://github.com/MinThantMaung) · [LinkedIn](https://www.linkedin.com/in/min-thant-maung-2620411b3/)

<sub>A living portfolio. Always learning, always building.</sub>

</div>

---

This repository is a personal portfolio. No separate license has been declared.

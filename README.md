# Personal Portfolio Website — Sainath S (PES1PG25CA184)

WAF-II Experiential Learning, Unit 4, Project 1. Built with the Next.js App Router, TypeScript and CSS Modules.

## Run locally

```bash
npm install
npm run dev        # open http://localhost:3000
npm run build      # production build check
```

## Routes

| URL        | File                    | Content                                            |
|------------|-------------------------|----------------------------------------------------|
| `/`        | `app/page.tsx`          | Hero, skills cards, featured projects, contact     |
| `/about`   | `app/about/page.tsx`    | Profile card, introduction, education              |
| `/skills`  | `app/skills/page.tsx`   | All skills as reusable `SkillCard` components      |
| `/contact` | `app/contact/page.tsx`  | Contact form with required-field validation        |

## Core concepts used

1. **File-based routing.** Each folder inside `app/` that contains a `page.tsx` becomes a URL (`app/about/page.tsx` → `/about`). No router configuration is needed, and every page can be opened directly.
2. **Reusable components.** `Navbar` is written once and placed in `app/layout.tsx`, so it appears on every page. `SkillCard` is used on both the Home page and the Skills page, so all skills look the same. `ContactForm` is shared by Home and Contact.
3. **CSS Modules.** Each page and component has its own `*.module.css` file. Class names are scoped locally, so `.title` on one page cannot clash with `.title` on another. Media queries make the layout responsive on mobile.

`ContactForm.tsx` is the only Client Component (`'use client'`), because it needs state and event handlers to show required-field feedback. Messages are not stored. When the fields are valid, a mailto link opens the user's email app.

## Deploy

1. Create a GitHub repository named `PES1PG25CA184-SainathS` and push this folder.
2. On vercel.com, choose **Add New → Project**, import the repository and click **Deploy**. No environment variables are needed.
3. Open the production URL and test every route, the navigation, the mobile view and an empty contact submission.

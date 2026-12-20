# Aryan Kumar Barnwal — Portfolio

Personal developer portfolio — a single-page React site with a subtle terminal-inspired dark theme.

**Live:** https://aryanbarnwal.vercel.app/  
**Stack:** React 19 · Vite 8 · Tailwind CSS 4

## Sections

- **Hero** — intro, availability status, resume download, social links, terminal-style summary
- **Projects** — flagship Employee Management System with a 3-screenshot gallery, plus Notes App, React Gallery and an AI Chatbot
- **Skills** — frontend, tools & workflow, Python & AI
- **About** — short bio, education and what I'm looking for
- **Contact** — email, copy-email button, phone, GitHub and LinkedIn

## Features

- Responsive mobile-first layout with a mobile nav menu
- Scroll-reveal animations (respects `prefers-reduced-motion`)
- Accessible semantic markup, skip link and focus styles
- Terminal-style hero with staggered line animation
- Open Graph / Twitter meta tags for clean link previews
- Resume served from `/resume.pdf`
- Small JS bundle (React + Tailwind only, no extra UI libraries)

## Run locally

```bash
npm install
npm run dev       # start dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
npm run lint      # eslint
```

## Deploy to Vercel

1. Create a new repository on GitHub (e.g. `portfolio`) — **don't** initialise it with a README.
2. Push this project:

   ```bash
   git remote add origin https://github.com/Aryan8915s/portfolio.git
   git push -u origin main
   ```

3. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import the repo.
4. Framework preset: **Vite** · Build command: `npm run build` · Output directory: `dist`.
5. Deploy — you get `https://<project-name>.vercel.app`.

The live site is deployed at `https://aryanbarnwal.vercel.app/`, and the `og:image` / `twitter:image` / `og:url` tags in `index.html` already point to that domain. If you ever change the project name, update those absolute URLs to match.

## Project structure

```
portfolio/
├─ public/
│  ├─ favicon.svg
│  ├─ resume.pdf
│  └─ projects/            # EMS screenshots
├─ src/
│  ├─ components/          # Header, Hero, Terminal, Projects, Skills, About, Contact, Footer, Icons
│  ├─ data.js              # all profile, project and skill content (edit here)
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
└─ index.html              # meta tags, fonts, title
```

All text content lives in `src/data.js` — update that file to change project descriptions, links or skills.

## Contact

- GitHub: [Aryan8915s](https://github.com/Aryan8915s)
- LinkedIn: [aryan-kumar-barnwal-09336a3b6](https://www.linkedin.com/in/aryan-kumar-barnwal-09336a3b6/)
- Email: erbarnwal.work@gmail.com

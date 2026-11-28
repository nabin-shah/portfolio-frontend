# Portfolio Frontend

The website for my personal portfolio: projects, experience, a photography gallery, a contact form, and a private admin dashboard.

**🌐 Live site: [shahji.tech](https://shahji.tech)**, built by me and self-hosted on my own Linux home server.

Built with **React 19 · Vite 8 · React Router · Framer Motion**, backed by a Spring Boot REST API in the separate repository [`portfolio-backend`](https://github.com/nabin-shah/portfolio-backend).

![Home page](docs/screenshots/home-light.jpg)

## Screenshots

| Projects | Photography |
|---|---|
| ![Projects page](docs/screenshots/projects.jpg) | ![Photography gallery](docs/screenshots/photography.jpg) |
| **Contact** | **Dark theme** |
| ![Contact page](docs/screenshots/contact.jpg) | ![Home page in dark theme](docs/screenshots/home-dark.jpg) |

## Features

**Public site**
- **Home**: hero introduction, tech stack ticker, featured projects, experience timeline, technical skills and certificates
- **Projects**: every project with its tech stack, GitHub and live demo links, plus a filter by technology; projects with a live URL get an embedded live preview
- **Photography**: gallery of photos uploaded through the admin dashboard, with a full-size viewer
- **Contact**: validated form that sends messages to the backend (the sender receives a confirmation email)
- **Light and dark themes**: light by default; the toggle in the navbar switches theme and remembers the choice
- **Accessible and responsive**: skip-to-content link, keyboard-friendly dialogs, `prefers-reduced-motion` support, and layouts that adapt from desktop to phone

**Admin dashboard** (`/admin`, JWT login)
- Read, reply to and delete contact messages
- Upload photos with title and camera settings (with progress bar), and delete them

**Resilience**
- If the API is unreachable or has no projects, the projects section falls back to built-in project data, so the page is never empty
- The gallery shows a clear error message instead of an empty page when photos can't load

## Tech stack

| Area | Technology |
|---|---|
| UI | React 19, React Router 7, plain CSS (per-component stylesheets, design tokens) |
| Animation and icons | Framer Motion, Lucide |
| Tooling | Vite 8, Oxlint, Node's built-in test runner |
| Production | Multi-stage Docker build → Nginx serving static files and reverse-proxying the API |

## Getting started

**Prerequisites:** Node.js 20.19+ (or 22.12+), and for live data the [backend](https://github.com/nabin-shah/portfolio-backend) running on `localhost:8080`.

```bash
npm install
npm run dev          # http://localhost:5173
```

The dev server proxies `/api` and `/uploads` to `http://localhost:8080` (see `vite.config.js`), so the frontend calls relative URLs and needs no CORS setup. The public pages still work without the backend, using the fallback project data.

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with Oxlint |
| `node --test tests/api.test.js` | API contract tests (no server needed) |

## How it talks to the backend

All HTTP calls live in one module, [`src/services/api.js`](src/services/api.js).

| Function | Request |
|---|---|
| `getProjects()` | `GET /api/projects`, mapping the backend's `description` to bullet points and `liveUrl` to the demo link |
| `getPhotos()` | `GET /api/photos` |
| `sendContactMessage()` | `POST /api/contact` |
| `publicLogin()` | `POST /api/auth/login`, storing the JWT in `localStorage` |
| `getAdminMessages()`, `deleteAdminMessage()`, `replyToAdminMessage()` | `/api/admin/messages/...` with `Authorization: Bearer <token>` |
| `uploadPhoto()`, `deletePhoto()` | `/api/admin/photos/...` (upload uses `XMLHttpRequest` for progress events) |

The tests in [`tests/api.test.js`](tests/api.test.js) lock these contracts against the Spring controllers: field names, status codes, JWT headers and multipart uploads.

## Deployment

The [`Dockerfile`](Dockerfile) builds the app with Node and serves `dist/` from Nginx on port 80. [`nginx.conf`](nginx.conf) does the routing:

- `/` serves the app, with a fallback to `index.html` so client-side routes like `/projects` work on refresh
- `/api/` and `/uploads/` are forwarded to the backend container (`portfolio_backend:8080`)
- uploads up to 100 MB are accepted for photos

The full stack (database, API and this frontend) is started from the backend repository with Docker Compose. The two repositories must sit side by side:

```
parent-folder/
├── portfolio-backend/     ← docker compose up -d --build
└── portfolio-frontend/
```

The [`.dockerignore`](.dockerignore) keeps the host's `node_modules` out of the image, so building on Linux works even when the project was copied from Windows or macOS.

## Project structure

```
src/
├── components/        Navbar, Footer, LiveDemoPreview
├── features/
│   ├── home/          Hero, tech ticker, featured projects, experience, skills, certificates
│   ├── projects/      Projects page and cards
│   ├── photography/   Gallery and photo viewer
│   ├── contact/       Contact page and form
│   └── admin/         Login, dashboard, messages and photo management
├── services/api.js    Every backend call in one place
├── useTheme.js        Light/dark theme with a saved preference
├── App.jsx            Routes and layout
└── main.jsx           Entry point
```

## License

This is a personal project. You're welcome to read it and learn from it; please ask before reusing substantial parts, and the photos and portrait are not for reuse.

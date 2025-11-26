## My Portfolio – Full-Stack Developer

This is a personal portfolio website built with:

- `Next.js` (App Router)
- `TypeScript`
- `Tailwind CSS` (v4)
- `Ant Design` (layout, cards, timeline, buttons)

It highlights frontend, backend, and AWS infrastructure skills.

## Getting Started

Install dependencies (already done if you ran the scaffold):

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

## Main Page Structure

The primary content lives in `app/page.tsx` and includes:

- **Hero/About**: Name, role, short summary, quick skills overview.
- **Featured Projects**: Two example projects (SaaS dashboard, API platform) you can replace with real work.
- **Experience Snapshot**: Cards for frontend and backend focus.
- **Skills**: Split into Frontend, Backend, and Infrastructure with tags.
- **Contact**: Call-to-action with an email button.

You can safely customize copy, skills, and projects directly in `app/page.tsx`.

## Styling & UI

- Global Tailwind styles live in `app/globals.css`.
- Ant Design is configured in `app/layout.tsx` using `ConfigProvider` with a dark theme and emerald primary color.

If you change the color palette or typography, do it centrally in `app/layout.tsx`.

## Build & Production

To create a production build:

```bash
npm run build
npm start
```

This runs a production server on `http://localhost:3000`.

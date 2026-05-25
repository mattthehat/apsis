# Apsis

A database-driven CMS built on [Astro](https://astro.build) with SSR, MySQL, and a block-based page composition system.

## Stack

- **Astro** — SSR framework
- **MySQL** — via `atlas-mysql`
- **Hono** — middleware layer
- **SCSS** — global styles with BEM

## Getting started

```sh
npm install
```

Copy `.env.example` to `.env` and fill in your database credentials:

```env
DB_HOST=
DB_USER=
DB_PASS=
DB_NAME=
DB_PORT=3306
```

```sh
npm run dev
```

## Project structure

```
src/
├── components/
│   ├── blocks/       # Page blocks (Hero, etc.)
│   └── layout/       # Layout components (MainNav, etc.)
├── layouts/          # Page layouts
├── lib/
│   ├── config.ts     # App config
│   ├── db.ts         # MySQL ORM instance
│   └── router.ts     # Route + block resolution
├── middleware.ts      # Resolves route from DB on each request
├── pages/
│   ├── [...url].astro # Catch-all route renderer
│   └── 404.astro
└── scss/             # Global SCSS (BEM)
```

## How routing works

Routes and their blocks are stored in MySQL. On each request, `middleware.ts` resolves the current path to a route record and attaches it to `Astro.locals`. The catch-all page then renders the route's blocks in order using a switch statement.

## Adding a block

1. Create `src/components/blocks/MyBlock.astro`
2. Add a `case` for it in `src/pages/[...url].astro`

Blocks receive `html: string | null` as a prop. Blocks that own their HTML render it internally; blocks that don't can render it after their own markup via `<Fragment set:html={html} />`.

Client-side blocks wrap a framework component (React, etc.) inside the Astro wrapper — only blocks that are actually rendered on a page ship their JS to the client.

## Commands

| Command           | Action                       |
| :---------------- | :--------------------------- |
| `npm run dev`     | Start dev server at `localhost:4321` |
| `npm run build`   | Build for production         |
| `npm run preview` | Preview the production build |

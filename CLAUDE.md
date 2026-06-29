# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `npm run dev` — start the dev server (http://localhost:3000)
- `npm run build` — production build
- `npm run start` — run the production build
- There is no lint script, no test runner, and no test files configured yet.

## Architecture

This is a freshly scaffolded Next.js App Router project (TypeScript + Tailwind CSS v4), created with `create-next-app` and not yet substantially modified:

- `app/page.tsx` — home page
- `app/layout.tsx` — root layout (fonts, global `<html>`/`<body>`)
- `app/globals.css` — Tailwind entry point and global styles
- No routing beyond the root page, no data layer, no API routes, and no external services are wired up yet.

## How to work with me

- I'm a non-developer learning to build, so explain what you're doing in plain language.
- Always propose a short plan before making any non-trivial change, and wait for me to approve it.
- Keep changes small and easy to review.
- Point out anything risky before doing it.

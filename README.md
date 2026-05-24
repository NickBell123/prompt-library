# Prompt Library

A clean, local-first prompt management tool built with Next.js 16.

## Features (Current)

- Add, search, and favorite prompts
- Tags and categories
- Dark mode support
- Data persists locally (survives page refresh)

## Tech Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- shadcn/ui components

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Architecture

This project follows clean architecture principles:

- All storage logic lives in `lib/storage.ts`
- Types are defined in `lib/types.ts`
- The app is designed to be easily extendable (future API, auth, AI features)

See `AGENTS.md` for development guidelines.

## Future Plans

- Edit & delete prompts
- Better organization (folders, advanced filtering)
- AI prompt improvement
- Export / Import
- Potential cloud sync (optional)

## License

Personal project.
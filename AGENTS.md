# Prompt Library - Agent Guidelines

## Project Overview
This is a personal prompt management tool built with Next.js 16. The goal is to create a clean, powerful, local-first prompt library with the flexibility to later add API/cloud features or even commercialize it.

**Core principles:**
- Clean, modular architecture from day one
- Local-first (data must persist without any backend)
- Easy to extend (storage, AI features, auth, etc.)
- High code quality suitable for potential future sale

## Architecture Rules

### Storage Layer
- **All** localStorage logic must live in `lib/storage.ts`
- Never call `localStorage` directly from components
- Create abstraction functions: `loadPrompts()`, `savePrompts()`
- Include a storage version for future migrations

### Component Structure
- Keep business logic out of UI components when possible
- Use clear separation between data, storage, and presentation
- Types should live in `lib/types.ts`

### Dark Mode
- Use Tailwind dark mode classes
- Theme preference must persist
- Add a visible toggle in the UI

## Coding Standards
- Use TypeScript strictly
- Prefer small, focused components
- Add comments only when the code is not self-explanatory
- Keep the app fast and lightweight

## Future Considerations
- Design storage and state so it can later be replaced with an API
- Avoid tight coupling to localStorage
- Keep the UI clean and professional

## Current Focus
We are currently implementing:
1. Local persistence via `lib/storage.ts`
2. Dark mode with theme toggle

Do not add editing, deleting, or AI features until persistence and dark mode are complete and working.
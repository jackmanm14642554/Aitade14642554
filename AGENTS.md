# AGENTS.md

This is a Netlify-hosted TanStack Start app that provides a friendly AI chat experience. The first screen is the chat interface, with a small header, an empty-state prompt, streamed assistant responses, and a fixed composer at the bottom.

## Architecture

- `src/routes/index.tsx` contains the main React chat UI, message rendering, and send/stop controls.
- `src/routes/api.chat.ts` defines the `/api/chat` server route. It streams responses through TanStack AI and uses Netlify AI Gateway-compatible provider environment variables.
- `src/lib/ai-hook.ts` wraps `useChat` with a server-sent-events connection to `/api/chat`.
- `src/styles.css` imports Tailwind CSS and the markdown/highlight styles used by streamed message content.
- `vite.config.ts` configures TanStack Start, React, Tailwind, path aliases, and the Netlify plugin.
- `netlify.toml` configures the Netlify build output and local dev proxy settings.

## AI Behavior

The assistant is prompted as a warm, conversational AI friend. It should be natural and supportive, ask follow-up questions when useful, and avoid pretending to be a real person with private experiences.

Provider selection happens server-side in this order when environment variables are present: Anthropic, OpenAI, Gemini, then local Ollama fallback. Use only Netlify AI Gateway-supported model IDs when changing provider defaults.

## Coding Conventions

- Use TypeScript and React function components.
- Keep route files in `src/routes` following TanStack Router file-based routing.
- Prefer the `@/` alias for imports from `src`.
- Use Tailwind utilities for styling and keep component state local unless shared state is truly needed.
- Do not put secrets or provider keys in client-side code.

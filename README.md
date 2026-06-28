# Chat With My Friend

A friendly AI chat app built for Netlify. It gives users a simple conversation screen where they can send messages, stop streaming responses, and receive warm, casual replies from an AI assistant.

## Key Technologies

- TanStack Start and TanStack Router
- React 19
- TanStack AI with server-sent-events streaming
- Netlify AI Gateway-compatible provider configuration
- Tailwind CSS 4
- Vite

## Local Development

Install dependencies and run the Netlify development server:

```bash
npm install
/opt/buildhome/node-deps/node_modules/.bin/netlify dev --port 8889
```

The app exposes the chat API at `/api/chat` and the browser UI at the local Netlify dev URL.

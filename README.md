# AI Portfolio (Next.js + Vercel)

A minimal personal portfolio built with the Next.js App Router and a simple AI assistant.
The assistant answers questions about you and your projects using your own prompt.

## Quickstart

```bash
npm install
npm run dev
```

Create a `.env.local` file in the project root with your API key:

```bash
OPENAI_API_KEY=sk-...yourkey...
```

## Deploy to Vercel

1. Create a new Vercel project and import this repository.
2. Add an Environment Variable in Vercel:
   - Key: `OPENAI_API_KEY`
   - Value: your API key
   - Environment: Production (and Preview if you want)
3. Deploy.

## Customize

- Edit `app/page.jsx` to update your name, about copy, and projects.
- The AI route is at `app/api/chat/route.js`. You can change the system prompt there.

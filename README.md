# next-proj

A practice project for the Next.js App Router: a chat-style start page and two ways of fetching data. The app is in `nextproj/`.

## What is in it

| Route | What it does |
|---|---|
| `/` | Input box that posts a prompt to `/conversations` and opens the new conversation |
| `/conversations` | Route handler that saves the conversation and its first message |
| `/conversations/[conversationId]` | Server component listing the messages; its Send button is not wired up |
| `/usercard` | Fetches a user in a client component with `useEffect` |
| `/usercard2` | Fetches the same user in a server component, with a `loading.tsx` state |

There is no AI reply; only the user's message is stored.

**Incomplete:** the two conversation routes import a database client from `src/prisma/db`, which is not in this repository, so they will not run as committed.

The user card pages call an external course practice API that may not stay available.

## Stack

Next.js 16, React 19, TypeScript, Tailwind CSS 4, axios, Bun.

## Run

```sh
cd nextproj
bun install
bun run dev
```

Open http://localhost:3000.

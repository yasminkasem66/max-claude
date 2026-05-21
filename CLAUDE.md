# CLAUDE.md

we are building the app described in @SPEC.MD read that file for general architectural tasks or to double check  the exact database structure, tech stack or application architecture.

keep your replies extremely concise and focus on conveying the key information. No unnecessary fluff. no long code snippets.

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository. 

## Critical: Read Next.js docs before writing code

This is Next.js 16 — APIs, conventions, and behaviors differ significantly from what you know. Before writing any Next.js code, read the relevant guide in `node_modules/next/dist/docs/`. Heed deprecation notices.

Key breaking changes from older Next.js:
- `params` in pages and layouts are now `Promise<{ ... }>` and must be `await`ed
- `next build` no longer runs the linter automatically — use `bun run lint` explicitly
- Turbopack is the default bundler (use `--webpack` flag to opt out)
- Route Handlers use `RouteContext<'/path/[param]'>` for typed params (generated during `next dev`/`next build`/`next typegen`)
- After mutations in Server Actions, use `refresh()` from `next/cache` (not `router.refresh()`) to refresh the current page
- Route Handlers (`route.ts`) cannot coexist at the same segment as a page (`page.tsx`)

## Commands

```bash
bun dev          # start dev server (Turbopack, http://localhost:3000)
bun run build    # production build
bun start        # start production server
bun run lint     # run ESLint
```

## Architecture

This is a note-taking app with rich-text editing, auth, and public sharing. Stack: Next.js App Router, Bun runtime, TypeScript, TailwindCSS v4, better-auth, TipTap 3.x, SQLite (Bun's native client), Zod v4.

Import alias: `@/*` → `./src/*`

### Planned file layout (from SPEC.MD)

```
src/
  app/
    (auth)/login/        # login page
    (auth)/register/     # register page
    api/
      notes/route.ts           # GET list, POST create
      notes/[id]/route.ts      # GET, PUT, DELETE single note
      notes/[id]/share/route.ts # POST toggle sharing
      public-notes/[slug]/route.ts # GET public note
    dashboard/page.tsx   # authenticated notes list
    notes/[id]/page.tsx  # note editor
    p/[slug]/page.tsx    # public read-only note
    layout.tsx           # root layout with header
  lib/
    db.ts       # Bun SQLite singleton + query/get/run helpers
    notes.ts    # Note type + repository functions (all scoped by user_id)
    auth.ts     # better-auth config + getCurrentUser()/getSession() helpers
  components/
    NoteEditor.tsx       # TipTap client component ('use client')
    NoteList.tsx
    ShareToggle.tsx
    DeleteNoteButton.tsx
    PublicNoteViewer.tsx # EditorContent with editable: false
```

### Data layer

- SQLite file at `data/app.db` (or `app.db`)
- better-auth owns: `user`, `session`, `account`, `verification` tables
- App owns: `notes` table — `id`, `user_id`, `title`, `content_json` (stringified TipTap JSON), `is_public`, `public_slug` (nanoid, 16+ chars), `created_at`, `updated_at`
- All note queries must filter `WHERE user_id = ?` to prevent cross-user access

### Auth

better-auth is integrated as middleware + server helpers. All `/api/notes` endpoints (except `/api/public-notes/:slug`) must verify auth and return 401 if unauthenticated. Dashboard and note editor pages check auth server-side.

### TipTap

The editor (`NoteEditor.tsx`) is always a Client Component (`'use client'`). Content is stored as `JSON.stringify(editor.getJSON())` in the DB and parsed with `JSON.parse` on load. For read-only display, use `EditorContent` with `editable: false` — never use `dangerouslySetInnerHTML` with TipTap output.

Extensions: `StarterKit` (headings H1–H3, bold, italic, bullet list, horizontal rule), `Code` (inline), `CodeBlock`.

### Server vs Client Components

- Pages and layouts are Server Components by default — fetch DB data directly, no fetch()
- Mark only interactive leaves as `'use client'` (editor, buttons with state, share toggle)
- Pass Server Components as `children` props into Client Components when nesting is needed
- Server Functions (`'use server'`) for mutations — always re-verify auth inside every Server Function

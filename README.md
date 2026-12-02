# বিজ্ঞান দর্পণ · Biggan Darpan

Biggan Darpan publishes AI-translated science news in Bangla. It collects international RSS coverage, groups related reports, and links each translation to the original source. The project uses Next.js, Node.js, MongoDB, and Gemini.

[Visit the reader](https://biggandorpon.vercel.app) · [API health](https://biggandorpon-api.onrender.com/health) · [MCP endpoint](https://biggandorpon-api.onrender.com/mcp)

## Local development

Use Node.js 24.x or 22.12+ on 22.x, pnpm, a MongoDB instance, and a Gemini API key.

1. Copy `apps/server/.env.example` to `apps/server/.env`. Set `MONGODB_URI`, `GEMINI_API_KEY`, and `API_SECRET`.
2. Copy `apps/web/.env.example` to `apps/web/.env.local`. Use the same `API_SECRET` and set `SITE_URL=http://localhost:3000`.
3. Run from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The reader runs on [port 3000](http://localhost:3000), and the API runs on [port 4000](http://localhost:4000). Run `pnpm pipeline:run` to collect an initial batch and `pnpm typecheck` to check the workspace.

## Deployment

- **Render** deploys the API from `main` using [render.yaml](render.yaml).
- **Vercel** serves the reader from `apps/web`. Deploy from the linked repository root with `vercel deploy --prod --scope al-maksud-labs`.

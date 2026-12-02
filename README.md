# বিজ্ঞান দর্পণ · AI News Monorepo

বিজ্ঞান দর্পণ collects science RSS coverage, filters out other topics, groups reports about the same event with Gemini, and translates a complete source article into Bangla for each selected story. The Next.js reader shows an AI translation disclosure above the text and links to the translated original. MCP clients use the same service at `/mcp`.

The reader uses shadcn/ui components with a monochrome editorial layout, square corners, and thin borders. The supplied Purno font is the default, including regular, bold, and italic faces. Inter, Newsreader, Playfair Display, and JetBrains Mono are self-hosted alternatives with Noto Serif Bengali for Bengali glyphs. Noto Serif Bengali and Hind Siliguri are also available. The settings dialog controls font (including Bornomala Vintage), article text size, page width, alignment (center by default), first-line indentation, line spacing, paragraph spacing, and nine theme modes. Preferences persist in the current browser. Press D to cycle theme modes; the shortcut is ignored while editing or choosing text. The first story is featured, followed by smaller cards. On mobile, grid mode shows two cards per row with the image above the text; list mode keeps one horizontal card per row. Readers can switch the remaining cards between grid and list views; their selection persists in the browser. The narrow vertical সর্বশেষ column remains on the left on desktop. A short science-news description sits beside the view controls. Dates inherit the selected Bengali font. Each page contains up to nine stories, with previous/next navigation when needed.

Article bodies preserve source heading levels, quote paragraphs and attribution, ordered and nested lists, inline emphasis and links, images and captions, tables, code, and dividers as validated content blocks. Fact boxes use a separate background. Advertisement and video widgets are removed before translation. React renders each block semantically. The AI translates the text segments while the source structure remains fixed. The translation prompt uses short, clear Bangla sentences, familiar vocabulary, and faithful scientific terminology. Previously saved plain-text translations remain readable and are upgraded to the formatted version when selected again by the pipeline. Inline links have no underline and become darker on hover or keyboard focus. A reading progress indicator shows the article scroll percentage. Article images change from grayscale to full color on hover.

Cover images use the publisher's HTTPS URLs. MongoDB stores up to six URLs with alt text and image credits, without uploading image files. The scraper reads Open Graph, article structured data, and article figures from the translated original. Cards show the first image and the reader includes a multi-image selector. Browser images load directly from the source with lazy loading, grayscale styling, and a fallback message if unavailable. Publisher image permissions and hotlink availability still apply. Existing articles without image metadata remain readable.

## Run locally

Use Node.js 22.12+ in the 22 line or Node.js 24, pnpm, a Gemini API key, and MongoDB. The root `packageManager` field pins pnpm. Run the commands from the repository root in PowerShell. Enable Corepack if you need a pnpm shim. The Docker command starts a local MongoDB instance.

```powershell
corepack enable pnpm
docker run -d --name ai-news-mongo -p 127.0.0.1:27017:27017 -v ai-news-mongo:/data/db mongo:8
if (!(Test-Path apps/server/.env)) { Copy-Item apps/server/.env.example apps/server/.env }
if (!(Test-Path apps/web/.env.local)) { Copy-Item apps/web/.env.example apps/web/.env.local }
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
pnpm.cmd install --frozen-lockfile
```

Set `GEMINI_API_KEY` and paste the generated value into `API_SECRET` in `apps/server/.env`. Copy the same `API_SECRET` into `apps/web/.env.local` for the landing page run button. Set `MONGODB_URI` if using a different MongoDB instance. Then run:

```powershell
pnpm.cmd dev
```

At startup the API adds any missing default RSS feeds to MongoDB. You can also register the default feeds independently with `pnpm.cmd seed`.

The only approved publishers are ScienceAlert, Live Science, BBC Science Focus, Popular Science, Quanta Magazine, and Phys.org. Science Focus links to its official RSS feed on feeds.purplemanager.com. Startup seeds these six feeds and disables existing feeds outside that exact list. Publisher pages, article links, redirects, and MCP source additions also use the approved list.

Open **নতুন খবর** in the navigation, then use **AI দিয়ে খবর আনুন** in the modal. The home page starts directly with the news cards beneath the navigation. Every browser visit also posts a freshness check: if no successful collection started within the previous 24 hours, the backend starts a background trending run. The successful-run check happens inside the same MongoDB lease used by manual and scheduled runs, so simultaneous visitors cannot launch duplicate jobs. Recent successful runs suppress automatic AI requests; failed runs retain the normal cooldown. An active refresh shows progress and refreshes the current page as stories are saved. No automatic six-publisher fallback is selected without the reader choosing that option. The browser starts a background run and polls its progress. Reloading the page restores the latest run from MongoDB. Complete articles are saved individually and become readable as the run progresses. A run selects at most four events covered by at least two approved publishers within the last 24 hours. When no new event qualifies, the UI explains that result.

Default limits are a 10-minute run deadline, a 5-minute pause after each run, and a 7-second interval between Gemini requests. Configure `PIPELINE_MAX_SECONDS`, `PIPELINE_COOLDOWN_SECONDS`, and `AI_REQUEST_INTERVAL_MS` on the backend. Rate-limit errors use backoff, provider retry hints, and the shared run deadline. `PIPELINE_TOP_LIMIT` is capped at four. Requests and article translations execute sequentially. A timed-out or failed run retains already saved articles and its progress.

If the trending run prepares fewer than four stories, the page reports the count in Bangla and offers **৬ পোর্টালের সর্বশেষ ৬টি পোস্ট নিন**. This explicit option selects the newest science feed post from each approved publisher, regardless of age or multi-outlet coverage. It retains science classification, skips grouping, and translates each selected original in full. The six-post run uses the same pacing and deadline. It can start once immediately after an incomplete terminal trending run, then the ordinary cooldown applies. Missing feeds and failed full translations are reported by publisher. Existing translations of the same original URL are reused. Separate source articles about the same event can each have their own translation.

For each event the pipeline extracts an original article body, translates every paragraph in consecutive chunks, and records the translated source separately from the other coverage links. Extraction failures, restricted articles, and incomplete AI responses fail that story. The pipeline can try another approved source covering the event. Every reader page includes the AI translation disclosure and a link to the translated original. The feed displays full translations with at least two approved sources.

If an Atlas SRV lookup fails with `querySrv ECONNREFUSED`, open **Connect → Drivers** in Atlas, turn off **SRV Connection String**, and set `MONGODB_URI` to the standard `mongodb://` URI. Use the same database credentials and database name. [MongoDB Atlas connection troubleshooting](https://www.mongodb.com/docs/atlas/troubleshoot-connection/#connection-refused-using-srv-connection-string)

The reader runs at [localhost:3000](http://localhost:3000) and the API at [localhost:4000](http://localhost:4000). In a second terminal, run the initial import and check MCP:

```powershell
pnpm.cmd pipeline:run
pnpm.cmd --filter @ai-news/server mcp:check http://localhost:4000
```

On macOS or Linux, use `cp` for the example files and `pnpm` in place of `pnpm.cmd`.

The local `pipeline:run` command reads `API_SECRET` and `PORT` from `apps/server/.env` and calls the running server. Restart `pnpm dev` after changing its environment settings.

## API and MCP

| Endpoint | Purpose |
| --- | --- |
| `GET /health` | Service and MongoDB connection health |
| `GET /api/v1/news?category=science&limit=12&page=1` | Ranked science news previews. All query parameters are optional. |
| `GET /api/v1/news/:id` | Bangla translation, translated source, and coverage links |
| `POST /api/v1/pipeline/refresh` | Start a background run only when no successful collection started within the last 24 hours. Requires `x-api-secret`. |
| `POST /api/v1/pipeline/run` | Run the pipeline and return insertion, update, and failure counts. Requires `x-api-secret`. |
| `POST /api/v1/pipeline/jobs` | Start a background run and return its ID with HTTP 202. Requires `x-api-secret`. |
| `GET /api/v1/pipeline/jobs` | Latest run and its progress. Requires `x-api-secret`. |
| `GET /api/v1/pipeline/jobs/:id` | Progress, saved article IDs, and final result. Requires `x-api-secret`. |
| `POST /mcp` | Stateless MCP Streamable HTTP with JSON responses |

Connect an MCP client to `http://localhost:4000/mcp`. The tools are `get_trending_news` (optional `category`, `limit`), `trigger_news_pipeline` (no arguments), and `add_news_source` (`name`, `url`). Configure the client's `x-api-secret` request header for the last two tools. For browser-origin requests, add the client origin to `CORS_ORIGINS` on the server.

The default schedule is 7 a.m. Asia/Dhaka and uses the same 24-hour freshness guard. The pipeline ranks eligible events by distinct publisher domains, with publication time as the tiebreaker. It reconciles recent records and keeps source URLs unique in MongoDB. A database lease coordinates cron, REST, MCP, and landing page triggers across server instances. The Next.js `/api/pipeline` proxy keeps `API_SECRET` on the web server. Public visitors can request a run subject to the shared cooldown.

## Deploy

**Render.** Import the Git repository as a Blueprint using `render.yaml` in the repository root. Supply `MONGODB_URI`, `GEMINI_API_KEY`, and the intended reader origin as `CORS_ORIGINS` without a trailing slash. Render generates `API_SECRET`. The API registers the default feeds at startup. Use the Render service URL with the same pipeline and MCP commands to verify the deployment. [Render Blueprints](https://render.com/docs/blueprint-spec)

The Blueprint uses the Free plan. Render suspends idle Free services after 15 minutes. A visit wakes the API and can start the guarded daily refresh; it does not make translated news instantly available. An in-process daily cron cannot run while the service is asleep. Use an always-on paid instance when reliable scheduled collection is required. The reader allows 90 seconds for the API to wake up, within a 120-second Vercel function limit. [Render Free limitations](https://render.com/docs/free)

**Vercel.** Import the same Git repository as a Next.js project. Set **Root Directory** to `apps/web`, enable **Include source files outside of the Root Directory**, and select Node.js 22.x or 24.x. Set `ENABLE_EXPERIMENTAL_COREPACK=1` so Vercel uses the pinned pnpm version. Keep the default install command and set the build command to `cd ../.. && pnpm exec turbo run build --filter=@ai-news/web`. Set `NEWS_API_URL` to the Render service's HTTPS origin and `API_SECRET` to the same value configured on Render. Deploy. Add the final Vercel origin to `CORS_ORIGINS` on Render if it differs from the value supplied at setup. The backend completes each run independently of Vercel's short start/status requests. [Vercel monorepos](https://vercel.com/docs/monorepos) · [Corepack on Vercel](https://vercel.com/docs/builds/configure-a-build#corepack)

## Production deployments

The private repository is `AbdullahAlMaksud/biggandorpon`. Push changes to `main` to deploy the Render service `biggandorpon-server`. The Vercel project is `al-maksud-labs/biggandorpon`; its GitHub repository permission is pending. Until connected, deploy the reader from the repository root with `vercel.cmd deploy --prod --yes --scope al-maksud-labs`.

- Reader: https://biggandorpon.vercel.app
- API: https://biggandorpon-api.onrender.com
- MCP: https://biggandorpon-api.onrender.com/mcp

Production environment variables are configured in the hosting dashboards. Keep local `.env` files out of Git. If a build fails, inspect its deployment logs before pushing another change.

## Reader branding, scrolling and SEO

The `public/brand` assets contain an outlined Bengali ব logo, a wordmark, favicons, and a 1200×630 social preview. The lettering uses Noto Serif Bengali under the included SIL Open Font License. The slim square navigation links to the latest articles, sources, and collection modal. Lenis smooths wheel scrolling, honors reduced-motion preferences, and preserves native touch scrolling.

Set `SITE_URL` to the reader's public origin when using a custom domain. The default is `https://biggandorpon.vercel.app`. Pages expose canonical URLs, Bengali Open Graph/Twitter cards, and website/collection/article/breadcrumb JSON-LD, article modification dates, and meaningful article-specific descriptions. `/sitemap.xml` lists available articles and refreshes hourly. `/robots.txt` excludes API routes; preview deployments are marked noindex. Search Console verification and sitemap submission require the domain owner's account.

## Verify the build

```powershell
pnpm.cmd typecheck
pnpm.cmd build
```

The reader fetches news at runtime. Supplied fonts are bundled through `next/font/local`. Next.js downloads the optional Hind Siliguri and Noto Serif Bengali fonts during the build and self-hosts them with the application. [Next.js fonts](https://nextjs.org/docs/app/getting-started/fonts)

Generated headlines contain 10–20 words, preferably 10–12, and lead with the main finding in direct, neutral Bangla. Structured AI output is validated against this limit before saving. The navigation uses subtle borders without a divider beside the logo. Scrollbars have black square thumbs in Chromium; Firefox uses its native shape with the same colors. The favicon and PNG tab icon use Next.js App Router metadata file conventions, including a versioned icon URL to refresh stale browser caches.

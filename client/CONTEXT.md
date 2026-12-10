# Pineapple — Client Context

## Project Overview
- **Application Name:** Pineapple
- **Concept:** A fun, meme-inspired student learning community web app with two core experiences: **Pendings** (the graveyard of unanswered questions and postponed topics) and **Learn** (picking up your sword to conquer knowledge gaps).
- **Workspace Scope:** Frontend work lives in `client/`. Do not modify `server/` unless explicitly requested.

## Tech Stack (`client/`)
- **Framework:** React `^19.3.1`
- **Build Tool:** Vite `^8.4.0` (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`tailwindcss` + `@tailwindcss/vite`), configured in `vite.config.js` and imported in `src/index.css`
- **Linting:** `oxlint` (`npm run lint`)
- **Fonts:** `Bricolage Grotesque` (display), `Space Grotesk` (sans), `JetBrains Mono` (mono) loaded in `index.html`

## Current Implementation State
The homepage (`/`), Learn Domains page (`/learn`), Domain Papers page (`/learn/:slug`), Paper Modules page (`/learn/:slug/:paperSlug`), and Module Topics Library page (`/learn/:slug/:paperSlug/:moduleSlug`) are implemented with no extra navbars, stats, search bars, or auth:
1. **Pineapple Heading** (`src/components/PineappleHeader.jsx`) — centered top title with an inline pineapple mascot mark (clickable to return home from inner pages).
2. **Pendings Block** (`src/components/PortalCard.jsx` + `src/components/CemeteryArtwork.jsx`) — dark midnight cemetery scene (`#121629` card, `#0b0e1a` sky, moonlit tombstones with student-meme epitaphs like `R.I.P. SLEEP`, `R.I.P. RECURSION`, `404 ANSWER`, floating `?` ghosts, `"Where unanswered questions rest."`). Clicking navigates to `/pendings`.
3. **Pendings Hub Page (`/pendings`)** (`src/components/PendingsPage.jsx`, `src/components/CoffinsArtwork.jsx`, `src/components/PineappleCoffinArtwork.jsx`) — two medium-big (`variant="medium"`) cards: **See Pendings** (coffins illustration, navigates to `/pendings/see`) and **Add Pendings** (Pineapple-plume Knight giving up & entering a coffin).
4. **See Pendings & Add Pendings Flows (`/pendings/see/...` & `/pendings/add/...`)** — both reuse `LearnDomainsPage`, `PapersPage` (`modulesKey="pendingModules"`), and `ModulesPage` (`modulesKey="pendingModules"`, showing `Module 1`–`Module 3` + `Paper Exam` for `Paper 1`, `Module 4`–`Module 7` for `Paper 2`, `Module 8`–`Module 12` for `Paper 3`, and `Module 13`–`Module 14` for `Paper 4`) backed by MongoDB:
   - `/pendings/see/:domainSlug/:paperSlug/:moduleSlug` renders `ModulePendingsPage` (`src/components/ModulePendingsPage.jsx`) fetching from `GET /api/v1/pendings` (`paperId`, `moduleId`, `sort`) and displaying one scrollable date-headed card per buried pending document in the Pineapple theme. Clicking any pending line queries `GET /api/v1/topics/lookup` (`lookupPendingTopic` in `src/api/topics.js`): matched topics deep-link to `/learn/:domainSlug/:paperSlug/:moduleSlug?topic=<topicId>` (auto-expanded, scrolled, and highlighted in `TopicLibraryPage`), while unmatched topics open `PendingAnswerModal` (`src/components/PendingAnswerModal.jsx`) with live MDN / Wikipedia / Stack Overflow results.
   - `/pendings/add/:domainSlug/:paperSlug/:moduleSlug` renders `AddPendingPage` (`src/components/AddPendingPage.jsx`) saving one batch document per submission into the `pendings` collection via `POST /api/v1/pendings` (`domainId`, `paperId`, `moduleId`, `reviewDate`, `items`).
4. **Learn Block** (`src/components/PortalCard.jsx` + `src/components/WarriorArtwork.jsx`) — bold amber/comic-poster knight scene (`#ffb703` card, `#fff7db` sunburst sky, knight with pineapple-leaf plume standing on stacked textbooks raising a broadsword, `"Pick up your sword. Learn something."`). Clicking navigates to `/learn`.
4. **Learn Domains Page (`/learn`)** (`src/components/LearnDomainsPage.jsx`, `src/components/DomainCard.jsx`, `src/api/domains.js`) — fetches active domains from `GET /api/v1/domains` (proxied via `vite.config.js` to `http://localhost:5000` in dev) and renders data-driven `DomainCard` items (`PortalCard` with `variant="poster"`, `aspect-[4/3]`, `w-[190px] sm:w-[210px]`) using `name`, `slug`, `description`, `tags`, and `color` directly from MongoDB. Clicking a domain navigates to `/learn/:slug`.
5. **Papers Page (`/learn/:slug`)** (`src/components/PapersPage.jsx`, `src/components/PaperCard.jsx`) — fetches `GET /api/v1/domains/:slug` and renders clickable `PaperCard` items (`Paper 1`–`Paper 4` for `mern`). Clicking a paper navigates to `/learn/:slug/:paperSlug`.
6. **Modules Page (`/learn/:slug/:paperSlug`)** (`src/components/ModulesPage.jsx`, `src/components/ModuleCard.jsx`) — renders the selected paper's embedded modules from MongoDB (`JS` and `JS Advanced` for `Paper 1`; `MongoDB`, `Node.js & Express`, `React`, and `React Advanced` for `Paper 2`; `Paper 3` currently empty; `DSA` for `Paper 4`). Clicking a module navigates to `/learn/:slug/:paperSlug/:moduleSlug`.
7. **Module Topics Library Page (`/learn/:slug/:paperSlug/:moduleSlug`)** (`src/components/TopicLibraryPage.jsx`, `src/api/topics.js`) — uses the same warm Pineapple neo-brutalist theme (`#f6f1e7` dot-grid canvas, `PineappleHeader`, `#161513` thick borders/offset shadows, `#ffb703` & `#fffbeb` cards) backed by the `topics` MongoDB collection (`GET /api/v1/topics/:domainSlug/:paperSlug/:moduleSlug`), displaying the module heading, Resources (`roadmap.sh`, etc.), YouTube videos, and collapsible `▶` Commonly Asked Questions (`js`: 37, `js-advanced`: 27, `mongodb`: 22, `nodejs-and-express`: 39, `react`: 17, `react-advanced`: 14, `dsa`: 34).

Navigation across `/`, `/learn`, `/learn/:slug`, `/learn/:slug/:paperSlug`, and `/learn/:slug/:paperSlug/:moduleSlug` is handled in `src/App.jsx` via `window.history.pushState` and `popstate`.

## Key Files
- `client/index.html` — Page title (`Pineapple`), `/pineapple-favicon.svg` favicon (matching the header mascot), Google Fonts
- `client/vite.config.js` — Vite React + Tailwind CSS v4 plugins
- `client/src/index.css` — Tailwind v4 import, theme font tokens, and custom keyframe animations (`float-spirit`, `drift-mist`, `hero-bob`, `cape-flutter`, `ray-pulse`) with `prefers-reduced-motion` support
- `client/src/App.jsx` — Lightweight URL routing (`/`, `/learn`), homepage layout, and status toast
- `client/src/components/PineappleHeader.jsx` — Centered `Pineapple` heading
- `client/src/components/PortalCard.jsx` — Reusable clickable block component
- `client/src/components/CemeteryArtwork.jsx` — Custom SVG graveyard illustration
- `client/src/components/PendingsPage.jsx` — Pendings hub (`/pendings`) with See Pendings & Add Pendings cards
- `client/src/components/CoffinsArtwork.jsx` — Custom SVG coffins illustration for See Pendings
- `client/src/components/PineappleCoffinArtwork.jsx` — Custom SVG of the Pineapple-plume Knight giving up (dropped sword/shield, white flag) and entering a coffin for Add Pendings
- `client/src/components/ModulePendingsPage.jsx` — Module pendings view (`/pendings/see/:domainSlug/:paperSlug/:moduleSlug`) displaying clickable pending lines per date card without checkboxes
- `client/src/components/PendingAnswerModal.jsx` — Large Pineapple-themed popup showing fetched web answers/references (MDN, Wikipedia, Stack Overflow) for non-Learn pending lines
- `client/src/components/AddPendingPage.jsx` — Add pendings view (`/pendings/add/:domainSlug/:paperSlug/:moduleSlug`) with review date & line parser
- `client/src/components/WarriorArtwork.jsx` — Custom SVG knight/warrior illustration
- `client/src/components/LearnDomainsPage.jsx` — Domains view (`/learn`) backed by `/api/v1/domains`
- `client/src/components/DomainCard.jsx` — Data-driven domain card & dynamic SVG artwork rendered from MongoDB domain fields (`name`, `slug`, `description`, `tags`, `color`)
- `client/src/components/PapersPage.jsx` — Domain papers view (`/learn/:slug`) backed by `/api/v1/domains/:slug`
- `client/src/components/PaperCard.jsx` — Clickable paper card matching the compact landscape `PortalCard` shape
- `client/src/components/ModulesPage.jsx` — Paper modules view (`/learn/:slug/:paperSlug`)
- `client/src/components/ModuleCard.jsx` — Clickable module card displaying a paper's modules from MongoDB
- `client/src/components/TopicLibraryPage.jsx` — Warm Pineapple-themed module library page (`/learn/:slug/:paperSlug/:moduleSlug`)
- `client/src/api/domains.js` — Fetch helpers for `/api/v1/domains` and `/api/v1/domains/:slug`
- `client/src/api/topics.js` — Fetch helpers for `/api/v1/topics/:domainSlug/:paperSlug/:moduleSlug` and `/api/v1/topics/lookup`
- `client/src/api/pendings.js` — Create & fetch helpers for `/api/v1/pendings` (`paperId`, `moduleId`, `reviewDate`)

## Where to Start Next
1. **More Domains & Domain Detail Route:** Add more entries (like Cybersecurity) to `DOMAINS` in `LearnDomainsPage.jsx` and build the `/learn/mern` topics/quests page.
2. **Pendings Page:** Build the `/pendings` graveyard/tombstone feed of unanswered student questions.
3. **Router Upgrade (optional):** Swap the lightweight `pushState` helper in `App.jsx` for `react-router-dom` if nested routes grow.
4. **Backend Integration:** Connect to `server/` APIs once routes and UI flows are ready.

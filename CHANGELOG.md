# CHANGELOG

## 4.6.39 (2026-12-09)

- Upgraded dependencies versions

## 4.6.38 (2026-11-18)

- Upgraded dependencies versions

## 4.6.37 (2026-11-16)

- Upgraded dependencies versions

## 4.6.36 (2026-10-29)

- Upgraded dependencies versions
- Upgraded config actions on github workflows

## 4.6.35 (2026-10-22)

- Upgraded dependencies versions

## 4.6.34 (2026-09-12)

- Upgraded dependencies versions

## 4.6.33 (2026-08-07)

- Fix crash website after press vote button on dialog showcase detail

## 4.6.32 (2026-08-06)

- Upgraded dependencies versions

## 4.6.31 (2026-06-25)

- Upgraded dependencies versions
- Refactor source code packages blog
- Removed unused source code calendar infinity scroll
- Removed unused config agent AI and skills
- Configured packages calendar, forest, google-analytics and seo as git submodules

## 4.6.30 (2026-06-07)

- Upgraded dependencies versions
- Configured security basic auth for dev domain
- Configured packages qr-generator and scheduler as git submodules
- Refactor source code packages i18n

## 4.6.29 (2026-05-17)

- Upgraded dependencies versions
- Config packages ui as git submodules

## 4.6.28 (2026-05-15)

- Upgraded dependencies versions
- Fix warnings ineffective dynamic import in build output

## 4.6.27 (2026-05-05)

- Upgraded dependencies versions
- Update config GitHub Actions with Node.js 24

## 4.6.26 (2026-04-18)

### docs 4.6.26

- Added comprehensive skill documentation and references for shadcn and react-router-framework-mode in `.agents/skills/`, `.claude/skills/`, and `.github/`
- Added new assets and images for skill documentation

### chore

- Updated `bun.lock`, `package.json`, and `skills-lock.json` for new dependencies
- Minor updates to UI component files and config in `packages/ui`

### Upgraded dependencies

- Upgraded dependencies versions

## 4.6.25 (2026-04-08)

### docs 4.6.25

- Updated vault blog content guides in `app/vault/*.md` for authoring rules, frontmatter requirements, and publishing checklist
- Updated development workflow guide with `ui:shadcn:refresh`, `ui:shadcn:refresh:dry-run`, and `ui:sync-exports` usage

### chore 4.6.25

- Hardened `packages/ui/scripts/shadcn-refresh.mjs` with deterministic script-relative paths and explicit subprocess working directory

- Improved dry-run messaging to clearly indicate simulated dependency cleanup behavior

- Enforced post-refresh validation to fail real runs when `next-themes` remains declared

- Added dependency policy automation script `scripts/deps-policy-enforce.mjs` with check/fix commands

- Enforced policy after `ui:shadcn:refresh` to normalize shared deps to `catalog:` and remove caret ranges

- Updated `deps:audit:strict` to report and fail on caret ranges (`^`)

- Added dependency governance scripts: `deps:audit`, `deps:audit:strict`, `deps:upgrade`, `deps:upgrade:apply`, `deps:validate`

- Added `UPGRADE.md` runbook for Bun workspace package upgrades

- Added `packages/ui` automation scripts: `ui:add`, `ui:sync-exports`

- Added `packages/ui/.component-metadata.json` for component sync tracking

- Updated `CONTRIBUTING.md` with dependency and UI component maintenance workflow

### Upgraded dependencies 4.6.25

- Upgraded dependencies versions

## 4.6.24 (2026-03-29)

### build 4.6.24

- Upgraded Vite from `npm:rolldown-vite@latest` to official `vite@8.0.3` (Rolldown 1.0.0-rc.12)
- Removed `vite-tsconfig-paths` plugin — replaced by native `resolve.tsconfigPaths: true` (Vite 8 standard)
- Removed Babel pipeline: `vite-plugin-babel@1.5.1`, `@babel/preset-react@7.28.5`, `@babel/preset-typescript@7.28.5`, `babel-plugin-react-compiler@1.0.0` — Vite 8's native Oxc transform handles React 19 JSX without Babel
- Extracted MDX plugin options into typed `mdxOptions` constant for improved maintainability — `@mdx-js/rollup` confirmed compatible under Rolldown
- Upgraded `@tailwindcss/vite` 4.2.0 → 4.2.2, `@cloudflare/vite-plugin` 1.25.2 → 1.30.2
- Upgraded `@vitest/coverage-istanbul` 4.0.18 → 4.1.2, `vitest` 4.0.18 → 4.1.2

### features 4.6.24

- Enhanced blog middleware: `all-blog-middleware.ts`, `slug-blog-middleware.ts` for MDX route handling
- Updated blog route types and MDX module path resolution
- Enhanced header navigation with improved user actions and profile menus
- Improved brand logo component and guest menu content

### docs 4.6.24

- Added comprehensive architecture and workflow documentation in vault
- Blog engine features, calendar scheduling, forest ecosystem documentation
- Database schema and Drizzle ORM setup guide
- Cloudflare Workers backend setup guide
- SEO optimization, i18n multilingual support, QR generator implementation guides
- Package documentation for UI system, utils, and scheduler

### chore 4.6.24

- Upgraded dependency versions across the board
- Added `.nvmrc` for Node version management

## 4.6.23 (2026-02-21)

- Implemented packages blog
- Upgraded dependency versions
- Installed [Core Skill Documentation](https://github.com/remix-run/agent-skills)

## 4.6.22 (2026-02-01)

- Implemented vitest v4
- Config bun installer linker hoisted
- Upgraded dependency versions

## 4.6.21 (2026-01-26)

- Implemented packages shadcn/ui to Bun workspaces

## 4.6.20 (2026-01-19)

- Implemented Bun workspaces support for monorepo structure
- Implemented packages seo, scheduler, i18n to Bun workspaces
- Refactored source code workers support API by Hono.js framework
- Optimize loading showcase chart by lazy loading

## 4.6.19 (2026-01-11)

- Implemented management showcases by users
- Implemented internalization for management showcase features

## 4.6.18 (2025-12-26)

- Create scripts for automation generate i18n json files
- Config github actions for generate i18n static types
- Change config lint-staged
- Change logic load data from database
- Enhance logic loading showcases data
- Implemented logic loading translations data on server side
- Implemented logic generate meta tags for SEO optimization
- Upgraded dependency versions

## 4.6.17 (2025-12-09)

- Implemented built-in qr-generator page
- Upgraded dependency versions
- Update landing page item showcases qr-generator
- Config react-router unstable to v8

## 4.6.16 (2025-11-29)

- Implemented built-in forest countdown pages
- Upgraded dependency versions
- Update landing page function return showcases built-in features

## 4.6.15 (2025-11-18)

- Implemented built-in blog pages
- Upgraded dependency versions

## 4.6.14 (2025-10-26)

- Upgraded Hono.js to version 4.10.3
- Refactored source code in app/lib/auth
- Renamed source code in app/lib/auth to app/lib/authentication
- Refactored hooks and types used in authentication
- Implemented Vitest v3.2 for authentication utility functions

## 4.6.13 (2025-10-24)

- Initialized environment configuration file
- Rolled back integration from rolldown-vite to vite
- Upgraded dependency versions
- Removed the cloudflare vitest pool workers package
- Removed worker-configuration.d.ts file
- Removed the "use client"; tag
- Refactored source code in app/lib/i18n
- Refactored hooks and types used in i18n
- Upgraded TailwindCSS to version 4.16
- Implemented Vitest v3.2 for i18n utility functions

## 4.6.12 (2025-10-18)

- Upgraded Bun to v1.3.0
- Upgraded Node.js v24.10.0
- Upgraded dependency versions
- Remove unused code
- React Compiler integration

## 4.6.11 (2025-10-13)

- Upgraded dependency versions
- Updated the context of CoC
- Upgraded deployment workflows
- Implemented built-in demo pages for the chart and calendar
- Enhanced implementation to use hooks instead of page context
- Refactor Import Order
- Remove unused code

## 4.6.10 (2025-10-08)

- Upgraded Bun to v1.2.23
- Upgraded Node.js v24.9.0
- Upgraded dependency versions

## 4.6.9 (2025-09-21)

- Upgraded Bun to v1.2.21
- Upgraded dependency versions
- Remove source code workers api and tests
- Apply middleware of React Router v7.9.1

## 4.6.9 (2025-09-14)

- Upgraded Node.js v24.8.0
- Upgraded Bun to v1.2.21
- Upgraded dependency versions
- Enhance content documents guide

## 4.6.8 (2025-09-05)

- Upgraded dependency versions
- Enhance code snippets
- Implemented a vertically infinite-scrolling calendar that supports navigation by exact date or by sequence.

## 4.6.7 (2025-08-26)

- Upgraded dependency versions
- Enhance authentication and authorization features
- Enhance internationalization and localization features
- Enhance theme features
- Refactor source code
- Implement about page and demo tag

## 4.6.6 (2025-08-17)

- Upgraded dependency versions
- Enhance authentication and authorization features
- Enhance internationalization and localization features

## 4.6.5 (2025-08-10)

- Implemented authentication and authorization features
- Enhance internationalization and localization features

## 4.6.4 (2025-08-03)

- Upgraded Node.js LTS to v22.18.0
- Upgraded Bun to v1.2.19
- Upgraded dependency versions
- Implemented internationalization and localization features

## 4.6.3 (2025-07-26)

- Implemented GitHub Copilot instructions
- Enhanced documentation
- Enhanced landing page
- Upgraded dependency versions

## 4.6.2 (2025-07-14)

- Upgraded dependency versions

## 4.6.1 (2025-07-08)

- Upgraded dependency versions
- Configured security documentation

## 4.6.0 (2025-06-29)

- Wrote documentation for new License: AGPL-3.0
- Upgraded dependency versions

## 4.5.2 (2025-06-22)

- Configured GitHub Actions
- Implemented project documentation

## 4.5.1 (2025-06-21)

- Configured GitHub Actions

## 4.4.0 (2025-05-28)

- Configured Hono.js for Cloudflare Workers API
- Configured Vitest for unit and integration testing
- Added code snippets for new routing patterns in React Router v7
- Updated project dependencies
- Upgraded Node.js LTS to v22.16.0

## 4.3.0 (May 2025)

- Implemented theme switching via mode switcher
- Implemented theme switching via mode toggle
- Configured file-based routing
- Upgraded project dependencies

## 4.2.0 (April 2025)

- Implemented `@cloudflare/vite-plugin`
- Configured Cloudflare and Wrangler settings
- Configured Vite build minification
- Added `robots.txt` for SEO
- Upgraded project dependencies

## 4.1.0 (March 2025)

- Integrated shadcn/ui
- Set up demo pages
- Upgraded project dependencies

## 4.0.0

- **BREAKING CHANGE**: Migrated to React Router v7
- Adopted Cloudflare D1-based project structure
- Removed shadcn/ui

## 3.9.0 (2025-01-24)

- Upgraded project dependencies

## 3.7.0

- Upgraded Node.js LTS to v22.13.0

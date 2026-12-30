# Bhaskar A Gowda — Personal Portfolio

Personal portfolio website for **Bhaskar A Gowda**, built as a static React application deployed on Vercel (`https://bhaskar-a-gowda-portfolio.vercel.app/`).

## Architecture

- **Frontend (`frontend/`):** React 19, CRACO 7 (`react-scripts` 5), Tailwind CSS 3, Framer Motion 12, Lenis smooth scroll, Lucide icons, and Radix UI primitives.
- **Data layer:** Centralised verified content in `frontend/src/data/portfolioData.js` (re-exported via `frontend/src/mock/mock.js`).
- **Contact workflow:** Client-side validated `mailto:` draft generator (`frontend/src/lib/contactMailto.js`) with copy-to-clipboard fallback and zero browser-storage persistence.
- **Privacy & security:** Zero third-party analytics, session recording, cookies, or exposed private contact details; HTTP security headers configured in `frontend/vercel.json`.

## Local Development

All application code lives inside `frontend/`:

```bash
cd frontend
yarn install
yarn start
```

## Verification & Production Build

```bash
cd frontend
CI=true yarn test --watchAll=false
yarn build
```

Production assets are emitted to `frontend/build`.

<!--
  Copilot instructions for working in the STEPTUPT static site repository.
  Purpose: give AI coding agents the minimal, practical context to be productive.
-->

# STEPTUPT — AI Agent Guidelines

- **Project type:** Small static website (HTML/CSS/vanilla JS) with Netlify Functions for form handling.
- **Top-level entry:** `index.html` is the public shell and demonstrates conventions used across pages.

## Key files & structure (quick reference)
- `index.html` — canonical page, strict CSP meta, form that posts to `/.netlify/functions/submit`.
- `assets/js/script.js` — site-wide behavior (navigation toggle, smooth scroll, footer year, form guard). Prefer changes here for global UI behavior.
- `assets/js/forms.js` — intentionally reserved for form enhancements (currently empty). Use this file to implement progressive enhancements for the contact form.
- `netlify/functions/submit.js` — server-side handler for form submissions (Netlify Functions). Implement `exports.handler` / `export async function handler(event)` here.
- `assets/css/styles.css` and `assets/fonts/*` — style and font tokens; site uses `preload` for fonts and strict CSP rules.

## Important constraints and patterns to follow
- **Content Security Policy (CSP):** `index.html` sets a strict CSP that forbids inline scripts/styles. Do NOT add inline `<script>` or `style` attributes. Place JS under `assets/js/` and CSS under `assets/css/` and reference them via `<link>` / `<script src=... defer>`.
- **Defer scripts:** Existing scripts are loaded with `defer`. Keep this pattern to avoid render-blocking and because logic assumes DOM-ready state.
- **No external network by default:** CSP and `connect-src 'self'` imply external APIs require CSP changes. If you add third-party endpoints, update CSP intentionally and document the reason.
- **Form endpoint:** Contact form `action="/.netlify/functions/submit"` expects a Netlify function that accepts POST bodies. Keep names and endpoint exact unless you update the form and Netlify config together.

## Typical edits and where to make them
- UI/UX tweaks (nav, scroll, small JS): edit `assets/js/script.js` or `assets/css/styles.css`.
- Form behaviors (AJAX submit, enhanced validation): implement in `assets/js/forms.js` and keep `action` as a progressive fallback.
- Server logic for forms (validation, email, storing leads): implement in `netlify/functions/submit.js`. Handler signature example (Node 14+):

```js
// example handler shape (adapt as needed)
export async function handler(event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405 };
  const payload = JSON.parse(event.body || '{}');
  // validate and process payload
  return { statusCode: 200, body: JSON.stringify({ ok: true }) };
}
```

## Local development & testing notes
- There is no build script present in repo. This is a static site — use a static server or Netlify CLI to test serverless function locally.
- Recommended local dev: install Netlify CLI and run the dev server so functions run locally:

```powershell
npm install -g netlify-cli; netlify dev
```

## Examples & explicit code cues for agents
- When adding JS behavior, follow existing helpers in `assets/js/script.js`: small `$` / `$$` query helpers and IIFE wiring patterns. Match style and avoid adding globals.
- When adding form enhancements, keep progressive enhancement: ensure HTML `form[action]` still works if JS is disabled.
- When modifying the CSP in `index.html`, add a short comment explaining why, which domains were added, and update any dependent code that calls those domains.

## What this repo does NOT contain / assumptions to verify
- No `package.json` or build pipeline in repo root — assume minimal toolchain. Ask before adding build tooling.
- No existing README or contributor guidelines — prefer small, backward-compatible changes and document them in PR descriptions.

## PR guidance for agents
- Keep changes small and focused. Add tests only when a test harness exists. Update `index.html` CSP only with explicit reasoning. Reference changed files in the PR body.

If anything in these instructions is unclear or you want me to include more examples (e.g., a sample Netlify function implementation or a sample `forms.js` AJAX submit), say which area to expand.

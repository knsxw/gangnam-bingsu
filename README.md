# Gangnam BingSu

A responsive, cinematic restaurant website for Gangnam BingSu in Bang Bo, Samut Prakan. It combines two background films with scroll-driven motion, a dessert feature, filterable food favorites, and direct call and Google Maps links.

**Published site:** https://gangnam-bingsu-cinematic.knsxw.chatgpt.site (currently private; ChatGPT sign-in required).

## Quick start

Use Node.js 18.17 or later and npm. No runtime packages, API keys, or environment file are required.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173. Refresh the browser after editing files; the development server does not provide hot reload. To use another port:

```sh
PORT=3000 npm run dev
```

The server binds to your local machine only and supports video byte-range requests.

## Commands

| Command                | Purpose                                                  |
| ---------------------- | -------------------------------------------------------- |
| `npm run dev`          | Serve editable files from `src/`.                        |
| `npm run build`        | Replace `dist/` with a deployable copy of `src/`.        |
| `npm run preview`      | Serve `dist/` after a build.                             |
| `npm run check`        | Check JavaScript syntax.                                 |
| `npm run format`       | Format source, scripts, and documentation with Prettier. |
| `npm run format:check` | Verify formatting without changing files.                |

`npm install` is needed for formatting. Serving, building, and syntax checks use Node's standard library.

## Project structure

```text
src/
  index.html          Page content, navigation, food categories, contact links
  style.css           Layout, responsive styles, animation, reduced-motion rules
  app.js              Video controls, menu tabs, scroll effects
  assets/
    hero.mp4          User-provided herotable.mp4
    savory.mp4        User-provided savory2.mp4
    hero.jpg          Hero video fallback poster
    savory.jpg        Savory video fallback poster
    bingsu.jpg        AI-generated dessert reference image
scripts/
  build.mjs           Static build; copies src to dist
  serve.mjs           Local static server with video range support
.openai/hosting.json   Existing Sites project identity and dist deployment path
```

`dist/` is generated and ignored by Git. Edit `src/`, then rebuild. The repository preserves the original website commits; the project-organization commit moves the editable files into `src/`.

## Page and interactions

- **Hero:** muted, looping meal-and-dessert video, title, and navigation.
- **Introduction:** short brand introduction with entering text reveals.
- **Savory section:** second film with an independent play/pause control.
- **Bingsu section:** still image with gentle scroll parallax.
- **Favorites:** All, Savory, and Sweet tabs; keyboard navigation supports arrow keys, Home, and End.
- **Visit:** location, telephone, and directions. Mobile visitors get a persistent action bar.

Video playback follows visibility. Films pause offscreen, and manually paused videos remain paused when they re-enter view. Browsers that block autoplay retain the poster and play control. Scroll position drives the hero movement, title fade, savory frame reveal, dessert parallax, and page-progress bar. IntersectionObserver handles entering text reveals. Scroll updates run through requestAnimationFrame without intercepting normal scrolling.

Visitors with `prefers-reduced-motion` enabled receive static presentation and no automatic video playback; they can still choose to play a film. Content remains readable without JavaScript, while filtering and custom playback controls require it.

## Editing content

Update text and food entries in `src/index.html`. Each favorites entry uses `data-category="savory"` or `data-category="sweet"`; tab buttons use corresponding `data-filter` values. Keep heading order, meaningful image descriptions, and accessible control names intact.

The current favorites are an introduction, not a complete ordering menu. No online booking, ordering, payment, or backend is implemented. Current prices and hours are deliberately omitted until confirmed. Before making the website public, verify the phone number, location, dish descriptions, availability, and business-approved copy.

## Replacing images and videos

Replace files in `src/assets/` using the existing names, or update their references in `src/index.html`. Keep posters available so each video has a useful first frame before loading. Use web-compatible MP4 encoding (H.264 is a practical choice), keep files compact, and check playback on both desktop and mobile. The hero uses cover cropping; inspect the food placement at narrow widths when changing it.

The two films were supplied by the project owner. The three JPG images are generated interpretations of supplied restaurant photographs, not documentary photos. Review food accuracy and asset usage permissions before public commercial publication. No third-party font or animation CDN is required. This repository does not grant rights to the restaurant branding or media.

## Validation

```sh
npm run check
npm run format:check
npm run build
npm run preview
```

Before publishing, check:

- Both films load, loop, and respond to play/pause.
- Scroll reveals and image motion work without clipping text.
- All menu categories and keyboard navigation work.
- Call and Maps links point to the intended restaurant.
- Small mobile and desktop widths have no horizontal overflow.
- Reduced-motion settings disable automatic motion.

Syntax and formatting checks are not browser tests. There is no automated end-to-end test suite in this first version.

## Deployment

This is a static website: publish the **contents of `dist/`** to a static host after `npm run build`. No server runtime or database is needed in production; `scripts/serve.mjs` is only a local development utility.

For the existing Sites deployment, `.openai/hosting.json` retains the exact project ID and `static.directory: "dist"`. Use the Sites publishing workflow to obtain a fresh short-lived source credential, push the current commit to the configured source repository, package the build from that same commit, then save and deploy it. Keep the existing private audience unless explicitly changing sharing. Never commit credentials, tokens, or authentication headers. The hosting manifest alone does not publish a site.

## Git workflow

```sh
git status
git switch -c feature/your-change
# Edit src/, validate, and build.
git add src scripts README.md package.json package-lock.json
git commit -m "Describe the change"
```

The original Sites Git endpoint is retained as `origin`; pushing to it requires a fresh Sites credential. Ordinary local commits do not deploy the website. For GitHub or another host, add a separate remote without overwriting the Sites remote:

```sh
git remote add github <your-repository-url>
git push -u github main
```

No GitHub repository has been created for this project. Media is currently small enough to remain in ordinary Git; consider dedicated asset hosting or Git LFS if future videos substantially increase repository size.

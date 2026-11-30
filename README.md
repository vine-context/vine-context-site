# Vine Context info site

The site at [vine-context.deverall.nz](https://vine-context.deverall.nz/): what
[Vine Context](https://github.com/vine-context/vine-context) is, an interactive replay of an example
story, how it syncs peer to peer, and how to start.

A Vite + React static build on [@squonkstack/ui](https://www.npmjs.com/package/@squonkstack/ui) with a vine-green theme (`src/theme.tsx`), in
light and dark.

```bash
npm ci
```

```bash
npm run dev
```

`npm run build` typechecks and writes `dist/`. Pushing to `main` builds it and deploys it to GitHub
Pages (`.github/workflows/pages.yml`), served at the custom domain vine-context.deverall.nz.

## @squonkstack/ui

The design system is the public npm package
[@squonkstack/ui](https://www.npmjs.com/package/@squonkstack/ui), so the build needs no private
registry. The lockfile must resolve it from registry.npmjs.org.

## The replay

The data in `src/replay/data.ts` is the example story from `src/demo/scenario.ts` in the main repo,
made by that repo's `scripts/site-replay.ts`. Run it again if the story changes.

## Pictures

The hero picture has a light and a dark version that share a composition, so the page can crossfade
between them when the theme changes.

1. `/usr/bin/python3 scripts/generate-images.py <masters-dir>` makes the masters with an OpenAI image
   model: the light one first, then the dark one as an edit of it. The key is read from the macOS
   Keychain (service `openai-api-key`).
2. `node scripts/optimise-images.mjs <masters-dir>` writes the avif and webp files in `public/art/`.
3. `node scripts/draw-og.mjs <masters-dir>` writes `public/og.png`, the link-preview picture.
4. Raise `VITE_ART` in `vite.config.ts` so browsers fetch the new files.

Keep the masters outside the repo.

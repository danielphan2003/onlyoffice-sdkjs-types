# ONLYOFFICE SDKJS TypeScript Plugin Template (Vite)

This template gives you a minimal, type-safe setup for building ONLYOFFICE SDKJS plugins in TypeScript using Vite.

## Prerequisites

- pnpm
- ONLYOFFICE Docs or Desktop Editors for loading the plugin

## Install

```sh#L1-2
pnpm install
```

## Development

```sh#L1-2
pnpm dev
```

This runs a build in watch mode and keeps `dist/` updated with `sdkjs-plugins` folder for hot reload.
For browser-based dev (no `dist/`), use `pnpm serve` and load the URL shown in the console.

## Build

```sh#L1-2
pnpm build
```

Build output goes to `dist/` and follows this structure:

```
dist/
├── resources/
├── index.js
├── config.json
├── index.html
```

`dist/index.html` is copied from `public/index.html` and loads the IIFE bundle (`index.js`).
During dev server usage (`pnpm serve`), the root `index.html` loads `/src/main.ts` directly.

## Files

- `src/main.ts` — plugin source (TypeScript)
- `index.html` — plugin entry point (loads `/src/main.ts` in dev)
- `public/config.json` — plugin metadata (copied to `dist/`)
- `public/resources/` — icons and assets (copied to `dist/`)

## Type definitions

Update `tsconfig.json`:

```tsconfig.json#L1-6
{
  "compilerOptions": {
    "types": ["@types/onlyoffice-sdkjs"]
  }
}
```

## Notes

- The runtime exposes `window.Asc` with `Asc.plugin` and `Asc.scope`.
- Use `Asc.plugin.executeMethod` for editor API calls.
- Use `Asc.plugin.callCommand` to run Document Builder scripts.
- Vite dev server must allow CORS; the provided `vite.config.ts` handles this.

## Packaging

For desktop editors, `vite` automatically builds and links to `sdkjs-plugins` folder as described in the ONLYOFFICE documentation.


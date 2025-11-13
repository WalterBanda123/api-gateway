# Node App (now TypeScript)

This project has been converted to TypeScript. It contains a minimal HTTP server in `src/index.ts` so you can build and test the TypeScript setup quickly.

Quick start
1. Install dev dependencies (TypeScript and helpers):

	npm install --save-dev typescript ts-node-dev @types/node

2. Install regular dependencies (if you add any):

	npm install

3. During development run (auto-restarts on change):

	npm run dev

4. Build and run production bundle:

	npm run build
	npm start

Files of interest
- `tsconfig.json` — TypeScript compiler options
- `src/index.ts` — minimal HTTP server entrypoint
- `dist/` — compiled output (generated after `npm run build`)

Notes
- The dev flow uses `ts-node-dev` for fast restarts and transpile-only mode. For production, build to `dist/` and run `node dist/index.js`.


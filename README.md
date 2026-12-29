# Free Tier Check

am I on free tier right now

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c341fdb4-34e5-43c6-9cad-4955ea47acef).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Deploy to Cloudflare Workers

Authenticate with Wrangler, then run the deployment script:

```sh
npx wrangler login
npm run deploy
```

The Worker uses `src/server.ts` as its entry point and serves the TanStack Start application through the Cloudflare Vite plugin.

# Bindu

A minimal React landing page with a full-screen Vimeo background, built with Vite.

## Development

Use Node.js 22.12 or newer (or 20.19 or newer), then run `npm install` and `npm run dev`. Run `npm run build` to create the production build and `npm run lint` to check the source.

## Deploy to Vercel

Import the repository into Vercel. The Vite framework preset uses `npm run build` and publishes the `dist` directory; no environment variables are required.

The Vimeo video must allow embedding on the deployed domain. Visitors who prefer reduced motion see a static background instead of the video.
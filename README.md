# MoziDasi

A website that shows the text you type in large letters and keeps the screen from turning off while it is shown.

[日本語](README.ja.md)

## Use

1. Type the text and press **Show**.
2. Leave the page open and in front. Press **Back** to edit the text.

The screen is kept on with the [Screen Wake Lock API](https://developer.mozilla.org/docs/Web/API/Screen_Wake_Lock_API). It needs HTTPS (or `localhost`) and only works while the page is visible. Power saving mode can refuse it; the page then says so.

## Setup

Requires Node.js 22 and pnpm.

```sh
git clone https://github.com/Aotumuri/MoziDasi.git
cd MoziDasi
pnpm install
pnpm dev
```

## Run again

```sh
pnpm dev
```

## Commands

| Command        | What it does                  |
| -------------- | ----------------------------- |
| `pnpm dev`     | Start the development server  |
| `pnpm build`   | Type check and build `dist/`  |
| `pnpm preview` | Serve the built site          |
| `pnpm lint`    | Run ESLint and Prettier check |

## Deploy

Set **Settings > Pages > Source** to **GitHub Actions** once. Every push to `main` then publishes the site to <https://aotumuri.github.io/MoziDasi/>.

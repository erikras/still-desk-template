# My desk

What my [TRMNL](https://trmnl.com) shows, written in React with [Still](https://github.com/erikras/still-react) and kept up to date by [Still Cloud](https://stillcloud.dev).

![The full-screen layout: the date, the temperature and its next 24 hours, and today's events](screen.png)

## Put it on your display

1. **Use this template** (the green button) to make your own copy.
2. Set your city in [`src/place.ts`](src/place.ts).
3. Sign in at [stillcloud.dev](https://stillcloud.dev/app) and choose your copy.
4. Connect your TRMNL there, and any services you want to show.

After that, push to your default branch and the change is on your display at the next refresh. If a push breaks something, your display keeps the last good version and Still Cloud shows you the error.

## See it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```sh
npm install
npm run dev
```

The preview opens in your browser and repaints when you save. It shows sample events. To see your own, create a preview key under Connections in Still Cloud and put it in a file called `.env`:

```sh
STILL_PREVIEW_KEY=your-key
```

`npm run check` checks the types and renders every layout once.

## What is where

| File | What it is |
| --- | --- |
| `src/Dashboard.tsx` | The whole screen, 800 x 480 |
| `src/HalfHorizontal.tsx` | The top or bottom half |
| `src/HalfVertical.tsx` | The left or right half |
| `src/Quadrant.tsx` | A quarter |
| `src/Agenda.tsx`, `src/data.ts`, `src/place.ts` | What they share |

TRMNL uses the smaller layouts when you show several plugins on one screen. Delete the ones you don't want.

Next: [the hooks for your own data](https://stillcloud.dev/docs), and [the components and charts](https://github.com/erikras/still-react#readme).

## License

MIT

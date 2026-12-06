# KHONGORZUL — The Universe Is Yours
EXO-inspired cinematic birthday site. React + Vite + TypeScript + Framer Motion.

## Run
```
npm install
npm run dev      # local preview
npm run build    # production build in /dist
```

## Replace her photograph
Put the hero photo at `public/photos/khongorzul.jpg` and the story photo at `public/photos/pic1.jpg` (portrait, ~1600px tall, under 500 KB). Until then a neutral placeholder shows. No generated faces are used anywhere.

## Birthday music
The supplied `public/music/EXO_Happy_Birthday.mp3` plays when the letter is opened. The music player is not shown on the page.

## Edit memories and text
All text lives in `src/data.ts`. The memories section contains text only.

## Deploy to GitHub Pages
The build uses relative paths (`base: "./"`). Either upload `dist/` to a `gh-pages` branch, or add a Pages workflow that runs `npm ci && npm run build` and publishes `dist`.

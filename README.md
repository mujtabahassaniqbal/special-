# A Little World Made Just for Zahra

A romantic, interactive website made as a gift. It reads like a storybook: twelve chapters, each with its own look and something to tap, open or discover.

It is designed for phones first and also works on tablets and desktops.

## What each chapter shows

| # | Chapter | What she sees | What she can do |
|---|---|---|---|
| 1 | **The invitation** | Her name in large handwriting above an envelope surrounded by flowers | Tap "Open Your Little World" to open the envelope, start the music and turn to the next page |
| 2 | **First, I'm sorry** | A heartfelt apology on folded cream paper | Read it, and watch the signature being written at the end |
| 3 | **My heart** | A glowing heart that grows while five messages appear over it | Scroll to reveal each message |
| 4 | **Thirty reasons** | Thirty small coloured notes, numbered 1 to 30 | Tap a note to turn it over, or unfold them all. Opening all thirty unlocks a hidden 31st |
| 5 | **Our universe** | A timeline of five moments in our story, marked with stars | Tap a moment to unfold a memory |
| 6 | **Our names in the stars** | A night sky where stars join up to write "Mujtaba ♡ Zahra" | Watch it, then replay it |
| 7 | **If you were here** | A teddy bear holding a heart | Ask for a hug, a forehead kiss or a talk. The bear reacts differently to each |
| 8 | **My promises** | Six promise cards with flowers that stack as the page scrolls | Scroll through the promises |
| 9 | **Open when** | Twelve sealed envelopes for different moods and moments | Open any envelope. Each has its own letter and its own animation |
| 10 | **Your garden** | An empty meadow | Tap to grow flowers. The tenth brings butterflies and a message |
| 11 | **Our forever** | A moonlit garden and a little house whose windows light up, with dreams for the future | Scroll through the dreams |
| 12 | **One last letter** | A glowing envelope on a deep burgundy background | Tap it to open the final letter, which ends with a full signature |

## What runs through the whole site

- **Opening screen:** a heart draws itself while the page loads.
- **Navigation:** dots down the right-hand side jump to any chapter. Phones also have a bottom bar with previous, next and a full chapter list.
- **Page turns:** jumping to a distant chapter turns a sheet of paper across the screen.
- **Music:** one song plays on a loop. It starts only after the first tap on "Open Your Little World", and can be paused, muted or moved to another point.
- **Atmosphere:** drifting petals, hearts, stars and soft lights, plus small hearts wherever an empty part of the page is tapped.
- **Accessibility:** it can be used with a keyboard, and movement is reduced for anyone who has asked their device for less motion.
- **Privacy:** search engines are asked not to list the site. This does not lock it, so anyone with the link can open it.

There are no photographs. The flowers, envelopes, teddy bear and house are all drawn in code.

## Run it on a computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually `http://localhost:5173`.

To check the final version before publishing:

```bash
npm run build
npm run preview
```

## Change the content

| To change | Edit |
|---|---|
| Letters, messages, reasons, promises, dates and memories | `src/data/content.js` |
| Chapter names in the navigation | `src/data/chapters.js` |
| The song | Replace the file in `src/assets/music`, keeping only one, then update `music.title` in `src/data/content.js` |
| Names drawn in the stars | `stars.names` in `src/data/content.js`. New letters must also be drawn in `src/lib/constellation.js` |
| Colours, fonts and text sizes | The top of `src/index.css` |

The dates and memories in "Our universe" are gentle stand-ins. Replace them under `universe` in `src/data/content.js`.

## Design

| Font | Used for |
|---|---|
| Playfair Display | Headings and large quotes |
| Lora | Letters and paragraphs |
| DM Sans | Buttons, labels and navigation |
| Great Vibes | Names, greetings and signatures |

The palette is blush pink, soft and dusty rose, lavender, warm cream, deep burgundy and champagne gold.

## Built with

React, Vite, Tailwind CSS, Framer Motion and Lucide icons. There is no database or server.

```
src/
  components/
    sections/   one file per chapter
    art/        envelope, flowers, teddy bear, night garden
    effects/    drifting petals, hearts and stars
    layout/     navigation, page turns, opening screen, music player
    ui/         love notes, signature, pop-up letters, text reveals
  context/      which chapter is open, and the music
  data/         all the words
  hooks/        hearts that appear on tap
  lib/          bursts, envelope animations, star letters
  assets/music/ the song
```

## Publish it on Vercel

Import this repository in Vercel as a new project and press **Deploy**. Vercel detects Vite, so no settings need changing. Once connected, every push to `main` updates the live site.

## Music

The song belongs to its copyright holders and is included for personal use only. Replace it with music you have permission to share before using this project publicly.

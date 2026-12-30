# Tanisha Pathan — music portfolio starter

A responsive dark portfolio built with plain HTML, CSS and JavaScript. No build tools or dependencies are required.

## Run it

1. Extract this ZIP.
2. Open the folder in VS Code.
3. Use the Live Server extension and open `index.html`.

## Neue Montreal OTF font files

Put your licensed OTF files in `assets/fonts/` with these exact names:

- `NeueMontreal-Regular.otf`
- `NeueMontreal-Medium.otf`

The `@font-face` rules are already enabled in `styles.css`. If your OTF filenames differ, edit the two `url(...)` values near the top of that file. OTF files work in modern browsers, although WOFF2 is generally more efficient for websites.

## Image and video naming

All media uses simple numeric filenames. `00.jpg` is always the homepage thumbnail for that project. Gallery files start at `01` and continue in display order. Keep the file extensions shown below.

### Homepage thumbnails

Add one thumbnail to each project folder:

- `assets/outstation/00.jpg`
- `assets/a-z-album-covers/00.jpg`
- `assets/bristol-forwards/00.jpg`
- `assets/photography/00.jpg`
- `assets/lyric-videos/00.jpg`
- `assets/type-explorations/00.jpg`

Use landscape crops around 1600 × 1000 px for a consistent homepage grid.

### You Are Now Heading Outstation — album rollout

Folder: `assets/outstation/`

Add eight images:

- `01.jpg`
- `02.jpg`
- `03.jpg`
- `04.jpg`
- `05.jpg`
- `06.jpg`
- `07.jpg`
- `08.jpg`

These appear in one vertical column, at the same width while retaining each image's original proportions.

### 26 Album Cover Series

Folder: `assets/a-z-album-covers/`

Add square images named `01.jpg` through `26.jpg`. They appear vertically, all square and the same width. Recommended export: 1600 × 1600 px.

### Bristol Forwards Music Festival redesign

Folder: `assets/bristol-forwards/`

Add images named `01.jpg` through `07.jpg`. They appear in one vertical column at the same width, retaining different heights.

### Photography

Folder: `assets/photography/`

Add `01.jpg` through `08.jpg`. The page uses a two-column grid with equal spacing and equal-size 4:5 image crops. Add more images by increasing the image count in `app.js`.

### Lyric videos / visualizers

Folder: `assets/lyric-videos/`

Add four MP4 files:

- `01.mp4` — 16:9
- `02.mp4` — 1:1
- `03.mp4` — 16:9
- `04.mp4` — 1:1

The videos appear in a two-column grid and retain their specified aspect ratios. H.264 MP4 is recommended.

### Typographic explorations

Folder: `assets/type-explorations/`

Add `01.jpg` through `08.jpg`. The page uses a two-column grid with equal spacing and equal-size 4:5 image crops. Add more images by increasing the image count in `app.js`.

### About page

Add your image at `assets/about/01.jpg`. Edit the placeholder about text inside the `renderAbout()` function in `app.js`.

## Phone number and email

At the top of `app.js`, edit the `CONTACT` object:

- `phoneDisplay`: visible phone number
- `phoneHref`: phone number for the tap-to-call link, including country code
- `email`: your email address

Only phone and email are displayed in the sidebar.

## Edit project information

The `projects` array near the top of `app.js` contains project titles, sidebar labels, categories, briefs, thumbnail paths, gallery layouts and media paths.

## What's included

The ZIP contains the site code and empty project folders, not your artwork, videos or font files. Add your media using the exact numeric filenames above. Missing images fall back to a neutral placeholder while you build the site.

# Alberto Plazzi – academic website

Static site in the style of the Hugo "Academic" theme (plain HTML + one CSS file, no build step) served by GitHub Pages at https://ajplazzi.github.io.

| Page | File |
|---|---|
| Home (news, research themes) | `index.html` |
| Publications (newest first) | `publications.html` |
| Working papers | `working-papers.html` |
| Teaching | `teaching.html` |
| CV | `cv.html` |
| Colors and layout | `assets/style.css` |

To add a publication or working paper, copy an existing `<article class="pub">` block in the right file and edit it (the home page repeats the three most recent ones). Contact details and the top menu are repeated at the top and bottom of each page.

When you change `assets/style.css`, bump the `?v=` number in the `<link rel="stylesheet">` of every page so browsers load the new version.

To use your own photo, add it as `assets/photo.jpg` and change the `<img src=...>` inside `<div class="avatar">` in `index.html`.

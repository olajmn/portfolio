# effects

Scroll and pointer behaviour. Each file runs when `src/main.js` imports it, and none of them import another file.

- `anchorScroll.js` — a nav link scrolls to its section, with the section's label at the same height for every section.
- `typewriter.js` — the Projects and Education headings type themselves in when they enter the view.
- `frameSpotlight.js` — the highlight that follows the mouse on `[data-spotlight]`, measured from `[data-spotlight-origin]` inside it if there is one: the line above each project card's footer.

The principle's word for this folder is not settled. It is held by `src/` and holds the three files above.

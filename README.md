# Portfolio

Personal developer portfolio — built with plain HTML, CSS, and vanilla JavaScript (no framework, no build step).

**Live site:** https://olajmn.github.io/portfolio/

## Highlights

- Custom canvas particle system (pseudo-3D projection, physics-based movement, no library) — revealed in dark mode
- Dark/light mode toggle
- Scroll-driven effects (typewriter headings, a line drawing that draws itself)

## Tech

- Vanilla JavaScript (ES modules)
- CSS (no preprocessor)
- No frameworks, no bundler — runs directly in the browser

## Structure

```
index.html              Page markup (home, projects, education, footer)
assets/images/          Images
src/
  main.js               Entry point — imports and initializes everything below
  components/
    navbar/             Navbar markup, glass lens (lens.js), dark/light mode toggle
    particles/          Canvas particle animation (has its own README)
    projectCards/       Project grid and hover, carousel.js, demoPassword.js/.css
  effects/
    anchorScroll.js     Smooth scroll to sections
    typewriter.js       Projects and Education titles type themselves in
    frameSpotlight.js   Frame highlight for the project cards (mouse and touch)
    drawIn.js           The wf-workflow rotunda draws itself on view
  styles/               Base, layout, and night-mode styles
```

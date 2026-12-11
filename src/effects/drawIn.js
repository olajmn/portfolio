// Draws the lines of each svg[data-draw-in] each time it comes into view. The drawing itself is in projectCards.css.

// Contents
// 1. Draw in
//    - DRAW_THRESHOLD
//    - addDrawIn()


// 1. Draw in

const DRAW_THRESHOLD = 0.4;   // share of the drawing in view before it starts

// Hides the lines until the drawing is in view, and again once it is wholly out
// of view, so it is drawn anew each time it comes back. With reduced motion, or
// without this script, the drawing stands finished
function addDrawIn(drawing) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    drawing.classList.add('draw-pending');

    new IntersectionObserver(function(entries) {
        const entry = entries[entries.length - 1];
        if (entry.isIntersecting && entry.intersectionRatio >= DRAW_THRESHOLD) {
            drawing.classList.replace('draw-pending', 'is-drawing');
        } else if (!entry.isIntersecting) {
            drawing.classList.replace('is-drawing', 'draw-pending');
        }
    }, { threshold: [0, DRAW_THRESHOLD] }).observe(drawing);
}

document.querySelectorAll('svg[data-draw-in]').forEach(addDrawIn);

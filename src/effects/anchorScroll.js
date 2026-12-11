// Scrolls each in-page link to its section, so every section's label lands at the same height.

// Contents
// 1. Click
//    - LABEL_TOP
//    - BOTTOM_SNAP

// 1. Click

// Where a section's label (its h2) lands, in px from the top of the window, under the navbar
const LABEL_TOP = 100;

// Closer than this to the bottom of the page, the scroll goes all the way down,
// so a section near the end leaves no last few pixels to scroll
const BOTTOM_SNAP = 48;

document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    // A section without a label, such as Home, scrolls to its own top
    const label = target.querySelector('h2');
    let top = label
        ? label.getBoundingClientRect().top + window.scrollY - LABEL_TOP
        : target.getBoundingClientRect().top + window.scrollY;
    const bottom = document.documentElement.scrollHeight - window.innerHeight;
    if (bottom - top < BOTTOM_SNAP) top = bottom;
    window.scrollTo({ top: top, behavior: 'smooth' });
});

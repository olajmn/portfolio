// Scrolls each in-page link to its section, so every section's label lands at the same height.

// Contents
// 1. Click
//    - LABEL_TOP

// 1. Click

// Where a section's label (its h2) lands, in px from the top of the window, under the navbar
const LABEL_TOP = 100;

document.addEventListener('click', function(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    // A section without a label, such as Home, scrolls to its own top
    const label = target.querySelector('h2');
    const top = label
        ? label.getBoundingClientRect().top + window.scrollY - LABEL_TOP
        : target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top, behavior: 'smooth' });
});

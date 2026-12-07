// Places the highlight that follows the mouse on any [data-spotlight] element.

// Contents
// 1. Helpers
//    - setSpot()
// 2. Mouse
// 3. Touch tap
//    - TAP_GLOW

// 1. Helpers

// The position is measured from [data-spotlight-origin] inside the target, if
// there is one, so a light drawn on that part lines up with the mouse
function setSpot(target, x, y) {
    const origin = target.querySelector('[data-spotlight-origin]') || target;
    const rect = origin.getBoundingClientRect();
    target.style.setProperty('--spot-x', (x - rect.left) + 'px');
    target.style.setProperty('--spot-y', (y - rect.top) + 'px');
}


// 2. Mouse

document.addEventListener('pointermove', function(e) {
    if (e.pointerType !== 'mouse') return;
    const target = e.target.closest('[data-spotlight]');
    if (target) setSpot(target, e.clientX, e.clientY);
}, { passive: true });


// 3. Touch tap
// Touch screens have no hover, so a tap places the light and adds .spot-active.

const TAP_GLOW = 1500;  // ms a tap lights up a target before it fades

document.addEventListener('pointerdown', function(e) {
    if (e.pointerType === 'mouse') return;
    const target = e.target.closest('[data-spotlight]');
    if (!target) return;

    setSpot(target, e.clientX, e.clientY);
    target.classList.add('spot-active');
    clearTimeout(target.spotTimer);
    target.spotTimer = setTimeout(function() { target.classList.remove('spot-active'); }, TAP_GLOW);
}, { passive: true });

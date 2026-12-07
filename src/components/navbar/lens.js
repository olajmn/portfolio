// The glass lens on the navbar: an SVG filter that bends the backdrop near the edges.

// Contents
// 1. Settings
//    - LENS_SHIFT
//    - LENS_BAND
// 2. Filter
//    - initLens()
// 3. Map
//    - drawLensMap()

// 1. Settings

const LENS_SHIFT = 24;    // the largest shift at the edge, in px
const LENS_BAND = 0.8;    // how far in from the edge the bend reaches, as a share of the end radius


// 2. Filter

// Adds the filter #navbar-lens, used by nav.has-lens in navbar.css, and
// redraws its map whenever the navbar changes size. Chromium only.
export function initLens(nav) {
    // Only Chromium draws an SVG filter in backdrop-filter, and only it has userAgentData
    if (!('userAgentData' in navigator)) return;
    nav.classList.add('has-lens');

    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'navbar-lens');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = `
        <filter id="navbar-lens" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feImage x="0" y="0" preserveAspectRatio="none" result="map"/>
            <feDisplacementMap in="SourceGraphic" in2="map" scale="${LENS_SHIFT * 2}" xChannelSelector="R" yChannelSelector="G"/>
        </filter>`;
    nav.before(svg);

    const filter = svg.querySelector('filter');
    const map = svg.querySelector('feImage');

    new ResizeObserver(function() {
        const w = nav.offsetWidth, h = nav.offsetHeight;
        if (!w || !h) return;
        for (const el of [filter, map]) {
            el.setAttribute('x', 0);
            el.setAttribute('y', 0);
            el.setAttribute('width', w);
            el.setAttribute('height', h);
        }
        map.setAttribute('href', drawLensMap(w, h));
    }).observe(nav);
}


// 3. Map

// A displacement map for a pill of w × h: red is the sideways shift, green the
// vertical one, 128 is none. Each pixel points inward, strongest at the edge.
function drawLensMap(w, h) {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(w, h);
    const r = h / 2;
    const band = r * LENS_BAND;

    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const px = x + 0.5, py = y + 0.5;
            const dx = px - Math.min(Math.max(px, r), w - r);
            const dy = py - r;
            const dist = Math.hypot(dx, dy);
            const fromEdge = r - dist;
            const t = dist > 0 && fromEdge > 0 ? Math.max(0, 1 - fromEdge / band) : 0;
            const strength = t * t;
            const i = (y * w + x) * 4;
            image.data[i]     = 128 - (dx / (dist || 1)) * strength * 127;
            image.data[i + 1] = 128 - (dy / (dist || 1)) * strength * 127;
            image.data[i + 2] = 128;
            image.data[i + 3] = 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL();
}

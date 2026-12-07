// The glass lens on the navbar: an SVG filter that bends the backdrop near the edges.

// Contents
// 1. Settings
//    - LENS_SHIFT
//    - LENS_BAND
//    - LENS_RIM
// 2. Filter
//    - initLens()
// 3. Map
//    - drawLensMap()

// 1. Settings

const LENS_SHIFT = 24;    // the largest shift at the edge, in px; also how far past the bar the lens reads
const LENS_BAND = 0.8;    // how far in from the edge the bend reaches, as a share of the end radius
const LENS_RIM = 0.3;     // the outer share of the band, which reads outward; the rest reads inward


// 2. Filter

// Adds the filter #navbar-lens, used by nav.has-lens::before in navbar.css, and
// redraws its map whenever the navbar changes size. Chromium only.
// The ::before layer reaches LENS_SHIFT past the bar on every side (--lens-reach),
// so the edge can show what lies just outside the bar.
export function initLens(nav) {
    // Only Chromium draws an SVG filter in backdrop-filter, and only it has userAgentData
    if (!('userAgentData' in navigator)) return;
    nav.classList.add('has-lens');
    nav.style.setProperty('--lens-reach', LENS_SHIFT + 'px');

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
            el.setAttribute('width', w + 2 * LENS_SHIFT);
            el.setAttribute('height', h + 2 * LENS_SHIFT);
        }
        map.setAttribute('href', drawLensMap(w, h, LENS_SHIFT));
    }).observe(nav);
}


// 3. Map

// A displacement map for a pill of w × h, with a margin of `reach` on every side:
// red is the sideways shift, green the vertical one, 128 is none. In the band
// near the edge, the rim points outward and the rest inward, turning smoothly
// from one to the other; the margin is not shown.
function drawLensMap(w, h, reach) {
    const mapW = w + 2 * reach, mapH = h + 2 * reach;
    const canvas = document.createElement('canvas');
    canvas.width = mapW;
    canvas.height = mapH;
    const ctx = canvas.getContext('2d');
    const image = ctx.createImageData(mapW, mapH);
    const r = h / 2;
    const band = r * LENS_BAND;

    for (let y = 0; y < mapH; y++) {
        for (let x = 0; x < mapW; x++) {
            const px = x + 0.5 - reach, py = y + 0.5 - reach;
            const dx = px - Math.min(Math.max(px, r), w - r);
            const dy = py - r;
            const dist = Math.hypot(dx, dy);
            const fromEdge = r - dist;
            const u = fromEdge / band;    // 0 at the edge, 1 where the bend ends
            let strength = 0;             // positive points outward, negative inward
            if (dist > 0 && fromEdge > 0 && u < 1) {
                strength = u < LENS_RIM
                    ? 1 - 2 * u / LENS_RIM
                    : -Math.pow((1 - u) / (1 - LENS_RIM), 2);
            }
            const i = (y * mapW + x) * 4;
            image.data[i]     = 128 + (dx / (dist || 1)) * strength * 127;
            image.data[i + 1] = 128 + (dy / (dist || 1)) * strength * 127;
            image.data[i + 2] = 128;
            image.data[i + 3] = 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL();
}

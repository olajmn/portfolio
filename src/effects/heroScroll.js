// Shrinks and slides the home portrait up, with the text under it, as the page scrolls.

// Contents
// 1. Scroll
//    - homeSection
//    - updateScroll()

// 1. Scroll

const homeSection = document.getElementById('home');

if (homeSection) {
    const homeImage = homeSection.querySelector('.home-image');
    const homeText  = homeSection.querySelector('.home-text');
    const scrollRange = 340;

    function updateScroll() {
        const progress   = Math.min(window.scrollY / scrollRange, 1);
        const scale      = 1 - 0.5 * progress;
        const translateY = -(progress * 120);

        homeImage.style.transform = `translateY(${translateY}px) scale(${scale})`;

        // Follows the portrait's bottom edge up as it shrinks, at full size
        const shrink = homeImage.offsetHeight * (1 - scale);
        homeText.style.transform = `translateY(${translateY - shrink}px)`;
    }

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
}

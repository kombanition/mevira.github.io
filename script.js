document.addEventListener('DOMContentLoaded', () => {
    const heroTrack = document.getElementById('hero-track');
    const heroFade = document.getElementById('hero-fade');
    const heroTitle = document.getElementById('hero-heading');
    const fadeOutElements = document.querySelectorAll('.hero-subtitle, .hero-actions, .scroll-down-btn, .video-toggle');

    if (heroTrack && heroFade && heroTitle) {
    const updateFade = () => {
        const scrollableDistance = heroTrack.offsetHeight - window.innerHeight;
        if (scrollableDistance <= 0) return;

        const progress = Math.min(Math.max(window.scrollY / scrollableDistance, 0), 1);

        heroFade.style.opacity = progress;

        const r = Math.round(255 - (255 - 18) * progress);
        const g = Math.round(255 - (255 - 21) * progress);
        const b = Math.round(255 - (255 - 23) * progress);
        heroTitle.style.color = `rgb(${r}, ${g}, ${b})`;

        const subOpacity = Math.max(1 - progress * 1.8, 0);
        fadeOutElements.forEach((el) => {
        el.style.opacity = subOpacity;
        });
    };

    window.addEventListener('scroll', () => {
        window.requestAnimationFrame(updateFade);
    }, { passive: true });

    updateFade();
    }
    const banner = document.getElementById('cookie-banner');
    if (banner && !localStorage.getItem('mevira_cookie_consent')) {
    banner.hidden = false;
    }

    const closeBanner = (choice) => {
    localStorage.setItem('mevira_cookie_consent', choice);
    if (banner) banner.hidden = true;
    };

    document.getElementById('cookie-necessary')?.addEventListener('click', () => closeBanner('necessary'));
    document.getElementById('cookie-accept')?.addEventListener('click', () => closeBanner('all'));

    const heroVideo = document.getElementById('hero-video');
    const videoToggle = document.getElementById('video-toggle');

    if (heroVideo && videoToggle) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        heroVideo.pause();
        videoToggle.textContent = 'Video abspielen';
        videoToggle.setAttribute('aria-pressed', 'true');
    }

    videoToggle.addEventListener('click', () => {
        if (heroVideo.paused) {
        heroVideo.play();
        videoToggle.textContent = 'Video pausieren';
        videoToggle.setAttribute('aria-pressed', 'false');
        videoToggle.setAttribute('aria-label', 'Hintergrundvideo pausieren');
        } else {
        heroVideo.pause();
        videoToggle.textContent = 'Video abspielen';
        videoToggle.setAttribute('aria-pressed', 'true');
        videoToggle.setAttribute('aria-label', 'Hintergrundvideo abspielen');
        }
    });
    }
});
/* Motion layer of the guest guide (guide.html), taken from the DI Center handbook.
   guide.js loads it after the page is rendered from the database, because it
   needs the sections in the DOM. Adds the loader, header behaviour, scroll
   reveals and parallax. All visual states live in guide.css under the .lx-* classes. */
(() => {
    const root = document.documentElement;
    const body = document.body;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // --- Loader ---------------------------------------------------------------
    const loader = document.querySelector('.lx-loader');
    const finishLoading = () => {
        if (body.classList.contains('lx-ready')) return;
        body.classList.add('lx-ready');
        if (loader) {
            loader.classList.add('lx-done');
            setTimeout(() => loader.remove(), 1200);
        }
    };
    if (!loader || reduceMotion) {
        finishLoading();
    } else {
        // Full intro once per visit; a short one when moving between the two pages.
        const seen = sessionStorage.getItem('lx_intro_seen');
        sessionStorage.setItem('lx_intro_seen', '1');
        const minimum = new Promise(resolve => setTimeout(resolve, seen ? 350 : 1500));
        const fonts = document.fonts ? document.fonts.ready : Promise.resolve();
        Promise.all([minimum, fonts]).then(finishLoading);
        setTimeout(finishLoading, 3200);
    }

    // --- Header, progress bar and parallax (one rAF-throttled scroll loop) ----
    const header = document.querySelector('.main-header');
    const heroVisual = document.querySelector('.hero-visual');
    const expImage = document.querySelector('.exp-image img');
    const allowParallax = !reduceMotion && window.matchMedia('(min-width: 901px)').matches;
    let lastY = window.scrollY;
    let ticking = false;

    const onFrame = () => {
        ticking = false;
        const y = window.scrollY;
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--lx-progress', max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);

        if (header) {
            header.classList.toggle('lx-scrolled', y > 40);
            if (Math.abs(y - lastY) > 6) {
                header.classList.toggle('lx-nav-hidden', y > lastY && y > 480);
            }
        }
        lastY = y;

        if (allowParallax) {
            if (heroVisual && y < window.innerHeight) {
                heroVisual.style.transform = `translate3d(0, ${(y * 0.09).toFixed(1)}px, 0)`;
            }
            if (expImage) {
                const rect = expImage.parentElement.getBoundingClientRect();
                if (rect.bottom > 0 && rect.top < window.innerHeight) {
                    const offset = (rect.top + rect.height / 2 - window.innerHeight / 2) * -0.07;
                    expImage.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0) scale(1.14)`;
                }
            }
        }
    };
    const requestFrame = () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(onFrame);
        }
    };
    window.addEventListener('scroll', requestFrame, { passive: true });
    window.addEventListener('resize', requestFrame);
    onFrame();

    // --- Active navigation link -------------------------------------------------
    const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
    if (navLinks.length && 'IntersectionObserver' in window) {
        const byId = new Map(navLinks.map(a => [a.getAttribute('href').slice(1), a]));
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navLinks.forEach(a => a.classList.remove('active'));
                byId.get(entry.target.id).classList.add('active');
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        byId.forEach((_, id) => {
            const section = document.getElementById(id);
            if (section) spy.observe(section);
        });
    }

    // --- Scroll reveals -----------------------------------------------------------
    const FADE = [
        '.section-header', '.grid-layout > .card', '.location-grid > .card', '.dining-card',
        '.delivery-wrapper', '.exp-content > *', '.calendar-card', '.rules-card',
        '.host-card-new', '.luxury-feedback-card', '.property-wrapper', '.partners-grid',
        '.footer-inner > *'
    ].join(',');
    const CURTAIN = '.bento-card, .exp-image';

    if (!reduceMotion && 'IntersectionObserver' in window) {
        const prepare = (selector, className) => {
            const items = [...document.querySelectorAll(selector)];
            items.forEach(el => {
                // Stagger siblings that reveal together.
                const siblings = [...el.parentElement.children].filter(s => items.includes(s));
                const index = Math.min(siblings.indexOf(el), 5);
                el.style.setProperty('--lx-d', `${(index * 0.11).toFixed(2)}s`);
                el.classList.add(className);
            });
            return items;
        };
        const targets = [...prepare(FADE, 'lx-r'), ...prepare(CURTAIN, 'lx-c')];

        const reveal = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = entry.target;
                reveal.unobserve(el);
                el.classList.add('lx-in', 'lx-seen');
                // Hand the element back to its own hover transitions once it has settled.
                const delay = parseFloat(el.style.getPropertyValue('--lx-d')) || 0;
                setTimeout(() => {
                    el.classList.remove('lx-r', 'lx-c', 'lx-in');
                    el.style.removeProperty('--lx-d');
                }, (delay + 2.3) * 1000);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
        targets.forEach(el => reveal.observe(el));
    } else {
        document.querySelectorAll('.section-header').forEach(el => el.classList.add('lx-seen'));
    }

    // --- Close the open modal with Escape ------------------------------------------
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || typeof window.toggleModal !== 'function') return;
        const open = document.querySelector('.modal-blur:not(.hidden-new)');
        if (open) window.toggleModal(open.id);
    });
})();

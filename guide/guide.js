/**
 * Дигитален наръчник за гости — guide.html?g=<slug>
 *
 * Съдържанието идва от guides.content (виж supabase/guides.sql), а изгледът е
 * този на наръчника на ДИ Център. Текстовете на домакина са {bg, en}; при смяна
 * на езика се сменят само текстовете ([data-tk] / [data-ui]), без да се рисува
 * страницата наново — така анимациите и вградените обяви от Airbnb остават.
 */
(() => {
    const SUPABASE_URL = 'https://upjwsqfrblxzhyuxeumj.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_xVxRb3L5aI-61IaZgh2LSA_dnmpjREB';
    const CALENDAR_URL = SUPABASE_URL + '/functions/v1/guide-calendar';

    const UI = {
        bg: {
            'menu-availability': 'Заетост', 'menu-rules': 'Правила', 'menu-host': 'Домакин', 'menu-homes': 'Домове',
            'click-to-zoom': 'Отвори на цял екран', 'safe-zoom-in': 'Кликни върху снимката за мащабиране', 'safe-zoom-out': 'Кликни за умаляване',
            'click-full': 'Кликни върху снимката за цял екран', 'video-h4': 'Видео Урок',
            'wifi-label-name': 'Име на мрежата:', 'wifi-label-pass': 'Парола:', 'wifi-btn': 'Копирай паролата',
            'copy-btn': 'Копирай', 'copied': 'Копирано! ✅',
            'view-gallery': 'Виж галерия', 'dining-link': 'Виж локация', 'explore-more': 'Разгледай повече',
            'wiki-info': 'Информация от Wikipedia', 'read-on-wiki': 'Прочети в Wikipedia', 'view-on-maps': 'Виж в Google Maps',
            'about-place': 'За мястото', 'working-hours': 'Работно време',
            'recommendation': 'НАШАТА ПРЕПОРЪКА', 'verified-guest': 'Проверен гост', 'review-by': 'Отзив от:',
            'calendar-res': 'Заето', 'calendar-today': 'Днес', 'calendar-loader': 'Зареждане на календар...',
            'calendar-error': 'Календарът не може да бъде зареден в момента. Моля, проверете заетостта в Airbnb.',
            'contact-btn-call': 'Обаждане',
            'rating-label': 'Оценете своя престой', 'reviews-label-name': 'Вашето име', 'reviews-label-text': 'Коментар',
            'reviews-label-imp': 'Препоръки (по желание)', 'reviews-placeholder-name': 'Вашето име...',
            'reviews-placeholder-text': 'Споделете вашите впечатления...', 'reviews-placeholder-imp': 'Какво бихме могли да подобрим?',
            'reviews-btn': 'ИЗПРАТИ ОТЗИВ', 'reviews-sending': 'ИЗПРАЩАНЕ...', 'reviews-thanks-h3': 'Благодарим ви!',
            'reviews-thanks-p': 'Вашият отзив помага на нас и на бъдещите ни гости.',
            'reviews-need-name': 'Моля, въведете вашето име.', 'reviews-need-text': 'Моля, споделете малко повече за вашия престой.',
            'reviews-error': 'Възникна грешка при изпращането. Моля, свържете се директно с домакина.',
            'open-handbook': 'Отвори наръчника', 'view-airbnb': 'Прегледайте в Airbnb', 'partners-h4': 'Нашите партньори',
            'tip-bank': 'Банкова Сметка',
            'promo-title': 'Искате такъв наръчник за вашия имот?',
            'promo-text': 'NFC стойки и дигитален наръчник за гости от NFC Bulgaria',
            'promo-cta': 'Свържете се',
            'draft': 'Наръчникът още не е публикуван. Виждате го, защото сте влезли като редактор.',
            'draft-edit': 'Към редактора',
            'months': ['Януари', 'Февруари', 'Март', 'Април', 'Май', 'Юни', 'Юли', 'Август', 'Септември', 'Октомври', 'Ноември', 'Декември'],
            'days': ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд']
        },
        en: {
            'menu-availability': 'Availability', 'menu-rules': 'House rules', 'menu-host': 'Host', 'menu-homes': 'Our homes',
            'click-to-zoom': 'Open full screen', 'safe-zoom-in': 'Click on the image to zoom', 'safe-zoom-out': 'Click to zoom out',
            'click-full': 'Click on the image for full screen', 'video-h4': 'Video Tutorial',
            'wifi-label-name': 'Network Name:', 'wifi-label-pass': 'Password:', 'wifi-btn': 'Copy Password',
            'copy-btn': 'Copy', 'copied': 'Copied! ✅',
            'view-gallery': 'View Gallery', 'dining-link': 'View Location', 'explore-more': 'Explore more',
            'wiki-info': 'Wikipedia Information', 'read-on-wiki': 'Read on Wikipedia', 'view-on-maps': 'View on Google Maps',
            'about-place': 'About the place', 'working-hours': 'Working Hours',
            'recommendation': 'OUR RECOMMENDATION', 'verified-guest': 'Verified Guest', 'review-by': 'Review by:',
            'calendar-res': 'Reserved', 'calendar-today': 'Today', 'calendar-loader': 'Loading calendar...',
            'calendar-error': 'The calendar cannot be loaded right now. Please check availability on Airbnb.',
            'contact-btn-call': 'Call',
            'rating-label': 'Rate your stay', 'reviews-label-name': 'Your name', 'reviews-label-text': 'Comment',
            'reviews-label-imp': 'Suggestions (optional)', 'reviews-placeholder-name': 'Your name...',
            'reviews-placeholder-text': 'Share your impressions...', 'reviews-placeholder-imp': 'What could we do better?',
            'reviews-btn': 'SUBMIT REVIEW', 'reviews-sending': 'SENDING...', 'reviews-thanks-h3': 'Thank You!',
            'reviews-thanks-p': 'Your review helps us and our future guests.',
            'reviews-need-name': 'Please enter your name.', 'reviews-need-text': 'Please share a bit more about your stay.',
            'reviews-error': 'Error sending review. Please contact the host directly.',
            'open-handbook': 'Open Handbook', 'view-airbnb': 'View on Airbnb', 'partners-h4': 'Our Partners',
            'tip-bank': 'Bank Account',
            'promo-title': 'Want a guide like this for your property?',
            'promo-text': 'NFC stands and digital guest guides by NFC Bulgaria',
            'promo-cta': 'Get in touch',
            'draft': 'This guide is not published yet. You can see it because you are signed in as an editor.',
            'draft-edit': 'Open editor',
            'months': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
            'days': ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
        }
    };

    let db = null;
    let guide = null;     // ред от get_guide
    let C = {};           // guide.content
    let lang = 'bg';
    let langs = ['bg'];
    let selectedRating = 0;
    let reservedRanges = null;
    let currentGallery = null;
    let galleryIndex = 0;

    // --- Помощни ------------------------------------------------------------------
    const $ = (id) => document.getElementById(id);

    function esc(s) {
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    // Само безопасни адреси: http(s), относителни пътища към сайта, tel/viber/mailto
    function safeUrl(u) {
        const s = String(u ?? '').trim();
        if (!s) return '';
        if (/^(https?:|tel:|mailto:|viber:)/i.test(s)) return s;
        if (/^[a-z0-9_\-./]+$/i.test(s) && !s.startsWith('//')) return s;
        return '';
    }

    function tr(v) {
        if (v == null) return '';
        if (typeof v === 'string') return v;
        const own = v[lang];
        if (typeof own === 'string' && own.trim()) return own;
        for (const l of ['bg', 'en']) if (typeof v[l] === 'string' && v[l].trim()) return v[l];
        return '';
    }

    function get(path) {
        return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), C);
    }

    function ui(key) {
        return (UI[lang] && UI[lang][key]) ?? UI.bg[key] ?? '';
    }

    // Текст на домакина, който се сменя с езика
    function T(path, tag = 'span', cls = '') {
        return `<${tag}${cls ? ` class="${cls}"` : ''} data-tk="${path}">${esc(tr(get(path)))}</${tag}>`;
    }

    // Фиксиран текст на интерфейса
    function U(key, tag = 'span', cls = '') {
        return `<${tag}${cls ? ` class="${cls}"` : ''} data-ui="${key}">${esc(ui(key))}</${tag}>`;
    }

    function on(section) {
        return !!(C[section] && C[section].on !== false);
    }

    function digits(s) {
        return String(s ?? '').replace(/[^\d]/g, '');
    }

    function multiline(text) {
        return String(text ?? '').split(/\n{2,}/).map(p => p.trim()).filter(Boolean)
            .map(p => `<p>${esc(p).replace(/\n/g, '<br>')}</p>`).join('');
    }

    function youtubeEmbed(u) {
        const s = String(u ?? '');
        const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
        if (!m) return '';
        const t = s.match(/[?&](?:t|start)=(\d+)/);
        return `https://www.youtube.com/embed/${m[1]}${t ? `?start=${t[1]}` : ''}`;
    }

    function icons() {
        if (window.lucide) window.lucide.createIcons();
    }

    // --- Зареждане ------------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', init);

    async function init() {
        const params = new URLSearchParams(location.search);
        const slug = (params.get('g') || '').trim().toLowerCase();
        if (!slug || !window.supabase) return showMissing();

        db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        const { data, error } = await db.rpc('get_guide', { p_slug: slug });
        if (error || !data) return showMissing();

        guide = data;
        C = data.content || {};
        langs = (Array.isArray(C.langs) && C.langs.length ? C.langs : ['bg']).filter(l => UI[l]);
        if (!langs.length) langs = ['bg'];

        let saved = null;
        try { saved = localStorage.getItem('guide_lang'); } catch (e) { /* без localStorage */ }
        const browser = (navigator.language || 'bg').slice(0, 2);
        lang = langs.includes(params.get('lang')) ? params.get('lang')
            : langs.includes(saved) ? saved
            : langs.includes(browser) ? browser
            : langs[0];

        render();
        applyLang();
        bindEvents();
        icons();
        if (on('calendar') && guide.has_calendar) loadCalendar();
        loadAirbnb();
        startMotion();
        if (!guide.is_published) showDraftBar();
    }

    function showMissing() {
        $('guide-main').innerHTML = '';
        document.querySelector('.main-header').classList.add('hidden-new');
        document.querySelector('.main-footer').classList.add('hidden-new');
        $('guide-missing').classList.remove('hidden-new');
        document.body.classList.add('lx-ready');
        document.querySelector('.lx-loader')?.remove();
    }

    function showDraftBar() {
        const bar = $('guide-draft-bar');
        bar.innerHTML = `${U('draft')} <a href="host.html?id=${esc(guide.id)}">${U('draft-edit')} →</a>`;
        bar.classList.remove('hidden-new');
    }

    function startMotion() {
        const s = document.createElement('script');
        s.src = 'guide/motion.js?v=1';
        document.body.appendChild(s);
    }

    // --- Рисуване -------------------------------------------------------------------
    function render() {
        const brand = C.brand || {};
        const mark = esc(brand.mark || '');
        const word = esc(brand.word || '');

        $('loader-mark').textContent = brand.mark || '';
        $('loader-word').textContent = brand.word || '';
        $('header-logo').innerHTML = `${mark}<span>${word}</span>`;
        $('footer-logo').innerHTML = `${mark}<span>${word}</span>`;

        // Навигация
        const nav = [];
        if (on('discovery')) nav.push(`<a href="#guide">${T('discovery.menu')}</a>`);
        if (on('calendar') && guide.has_calendar) nav.push(`<a href="#availability">${U('menu-availability')}</a>`);
        if (on('rules')) nav.push(`<a href="#rules">${U('menu-rules')}</a>`);
        if (on('host')) nav.push(`<a href="#contact">${U('menu-host')}</a>`);
        if (on('homes') && (C.homes.items || []).length) nav.push(`<a href="#homes">${U('menu-homes')}</a>`);
        $('main-nav').innerHTML = nav.join('');

        $('lang-switcher').innerHTML = langs.length > 1
            ? langs.map(l => `<button class="lang-btn" data-lang="${l}">${l.toUpperCase()}</button>`).join('')
            : '';

        $('guide-main').innerHTML = [
            renderHero(),
            renderMarquee(),
            renderEssentials(),
            renderDiscovery(),
            renderDining(),
            renderExtra(),
            renderCalendar(),
            renderRules(),
            renderHost(),
            renderReviews(),
            renderHomes()
        ].join('');

        renderFooter();
        renderModals();
    }

    function renderHero() {
        const brand = C.brand || {};
        const hero = C.hero || {};
        const ring = String(brand.ribbon || '').toUpperCase().replace(/\s*·\s*/g, ' • ').trim();
        const ringText = ring ? `${ring} • ${ring} •` : '';
        const img = safeUrl(hero.image);
        return `
        <section class="hero" id="home">
            <div class="container hero-card">
                <div class="hero-text">
                    ${brand.badge ? `<span class="hero-eyebrow">${esc(brand.badge)}</span>` : ''}
                    ${T('hero.title', 'h1')}
                    ${T('hero.tagline', 'p', 'hero-tagline')}
                    ${T('hero.lead', 'p', 'hero-lead')}
                    ${T('hero.guide', 'p', 'hero-guide-text')}
                </div>
                <div class="hero-visual">
                    <div class="hero-image">
                        ${img ? `<img src="${esc(img)}" alt="${esc(brand.mark || '')} ${esc(brand.word || '')}">` : ''}
                    </div>
                    <svg class="hero-seal" viewBox="0 0 120 120" aria-hidden="true">
                        <defs><path id="seal-arc" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/></defs>
                        <circle class="seal-bg" cx="60" cy="60" r="59"/>
                        <g class="seal-rot"><text class="seal-ring"><textPath href="#seal-arc" textLength="276">${esc(ringText)}</textPath></text></g>
                        <text class="seal-mark" x="60" y="70" text-anchor="middle">${esc(brand.mark || '')}</text>
                    </svg>
                </div>
            </div>
            <a class="hero-scroll" href="#essentials" aria-label="Scroll down"></a>
        </section>`;
    }

    function renderMarquee() {
        const ribbon = esc((C.brand || {}).ribbon || '');
        const group = () => `<div class="lx-marquee-group">${
            Array(3).fill(`${T('hero.tagline')}<i>✦</i>${ribbon ? `<span class="caps">${ribbon}</span><i>✦</i>` : ''}`).join('')
        }</div>`;
        return `<div class="lx-marquee" aria-hidden="true"><div class="lx-marquee-track">${group()}${group()}</div></div>`;
    }

    function renderEssentials() {
        const cards = [];
        if (on('safe')) {
            cards.push(`
                <div class="card premium safe-card">
                    <div class="card-icon gold"><i data-lucide="key"></i></div>
                    ${T('safe.title', 'h3')}
                    ${T('safe.text', 'p')}
                    ${tr(C.safe.image) ? `
                    <div class="safe-image-preview" data-open="safe-modal">
                        <img id="safe-preview-img" data-tk-src="safe.image" src="${esc(safeUrl(tr(C.safe.image)))}" alt="" class="safe-thumb">
                        <div class="zoom-overlay">
                            <i data-lucide="maximize"></i>
                            ${U('click-to-zoom')}
                        </div>
                    </div>` : ''}
                    ${tr(C.safe.notice) ? `
                    <div class="safe-notice">
                        <i data-lucide="info"></i>
                        ${T('safe.notice')}
                    </div>` : ''}
                </div>`);
        }
        if (on('wifi')) {
            cards.push(`
                <div class="card premium wifi-card">
                    <div class="card-icon blue"><i data-lucide="wifi"></i></div>
                    ${T('wifi.title', 'h3')}
                    <div class="info-group">
                        <div class="info-row">
                            ${U('wifi-label-name', 'span', 'label')}
                            <span id="wifi-name" class="wifi-detail">${esc(C.wifi.network || '')}</span>
                        </div>
                        <div class="info-row">
                            ${U('wifi-label-pass', 'span', 'label')}
                            <span id="wifi-pass" class="wifi-detail">${esc(C.wifi.password || '')}</span>
                        </div>
                    </div>
                    ${C.wifi.password ? `
                    <button class="btn btn-action w-full" data-copy-wifi>
                        <i data-lucide="copy"></i> ${U('wifi-btn')}
                    </button>` : ''}
                </div>`);
        }
        if (on('tv')) {
            cards.push(`
                <div class="card premium highlight">
                    <div class="card-icon blue"><i data-lucide="tv"></i></div>
                    ${T('tv.title', 'h3')}
                    ${T('tv.text', 'p')}
                    ${(C.tv.image || C.tv.video) ? `
                    <button class="btn btn-wa w-full" data-open="remote-modal">
                        <i data-lucide="help-circle"></i> ${T('tv.button')}
                    </button>` : ''}
                </div>`);
        }
        if (!cards.length) return '';
        return `
        <section class="essentials container" id="essentials">
            <div class="section-header">
                ${T('essentials.title', 'h2')}
                ${T('essentials.subtitle', 'p')}
            </div>
            <div class="grid-layout">${cards.join('')}</div>
        </section>`;
    }

    function bentoClass(i, n) {
        if (n === 1) return 'museum';
        if (i === 0) return 'panorama';
        if (n === 2) return 'bento-tall';
        const rest = n - 3;
        const rem = rest % 3;
        if (i === n - 1 && i >= 3 && rem === 1) return 'museum';
        if (i === n - 1 && i >= 3 && rem === 2) return 'bento-wide';
        return '';
    }

    function renderDiscovery() {
        if (!on('discovery')) return '';
        const items = C.discovery.items || [];
        if (!items.length) return '';
        return `
        <section class="discovery container" id="guide">
            <div class="section-header">
                ${T('discovery.title', 'h2')}
                ${T('discovery.subtitle', 'p')}
            </div>
            <div class="discovery-grid">
                ${items.map((it, i) => {
                    const maps = safeUrl(it.maps);
                    return `
                <div class="bento-card ${bentoClass(i, items.length)}">
                    ${safeUrl(it.image) ? `<img src="${esc(safeUrl(it.image))}" alt="${esc(tr(it.title))}" loading="lazy">` : ''}
                    <div class="bento-body" data-discovery="${i}">
                        ${it.distance ? `<span class="dist"><i data-lucide="map-pin"></i> ${esc(it.distance)}</span>` : ''}
                        ${T(`discovery.items.${i}.title`, 'h3')}
                        ${T(`discovery.items.${i}.text`, 'p')}
                        <div class="bento-hint"><i data-lucide="plus-circle"></i> ${U('explore-more')}</div>
                    </div>
                    ${maps ? `<a href="${esc(maps)}" target="_blank" rel="noopener" class="bento-map-btn" aria-label="Google Maps"><i data-lucide="map"></i></a>` : ''}
                </div>`;
                }).join('')}
            </div>
        </section>`;
    }

    function renderDining() {
        const dining = on('dining') && (C.dining.items || []).length;
        const delivery = on('delivery') && (C.delivery.items || []).length;
        if (!dining && !delivery) return '';
        return `
        <section class="dining container">
            ${dining ? `
            <div class="section-header">
                ${T('dining.title', 'h2')}
                ${T('dining.subtitle', 'p')}
            </div>
            <div class="dining-grid">
                ${C.dining.items.map((it, i) => {
                    const maps = safeUrl(it.maps);
                    const gallery = (it.gallery || []).filter(safeUrl);
                    const img = safeUrl(it.image);
                    return `
                <div class="dining-card${it.featured ? ' featured' : ''}"${gallery.length ? ` data-gallery="${i}"` : ''}>
                    ${img ? `<img src="${esc(img)}" alt="${esc(tr(it.title))}" class="dining-img${it.contain ? ' contain' : ''}" loading="lazy">` : ''}
                    <div class="dining-content">
                        ${it.featured ? U('recommendation', 'div', 'featured-badge') : ''}
                        ${T(`dining.items.${i}.title`, 'h4')}
                        ${T(`dining.items.${i}.text`, 'p')}
                        ${gallery.length ? `<div class="gallery-hint"><i data-lucide="image"></i> ${U('view-gallery')}</div>` : ''}
                        ${maps ? `<a href="${esc(maps)}" target="_blank" rel="noopener" class="text-link" data-stop>${U('dining-link')} <i data-lucide="arrow-right"></i></a>` : ''}
                        ${tr(it.distance) ? `<div class="dist" style="margin-top: 1rem; margin-bottom: 0;"><i data-lucide="map-pin"></i> ${T(`dining.items.${i}.distance`)}</div>` : ''}
                    </div>
                </div>`;
                }).join('')}
            </div>` : ''}
            ${delivery ? `
            <div class="delivery-services">
                <div class="section-header small">
                    ${T('delivery.title', 'h3')}
                    ${T('delivery.text', 'p')}
                </div>
                <div class="delivery-grid">
                    ${C.delivery.items.map(d => {
                        const href = safeUrl(d.url);
                        const logo = safeUrl(d.logo);
                        return `<a href="${esc(href || '#')}" target="_blank" rel="noopener" class="delivery-wrapper" aria-label="${esc(d.name || '')}">${
                            logo ? `<img src="${esc(logo)}" alt="${esc(d.name || '')}" loading="lazy">` : `<span class="delivery-name">${esc(d.name || '')}</span>`
                        }</a>`;
                    }).join('')}
                </div>
            </div>` : ''}
        </section>`;
    }

    function renderExtra() {
        if (!on('extra')) return '';
        const x = C.extra;
        const img = safeUrl(x.image);
        const href = safeUrl(x.url);
        const review = x.review || {};
        return `
        <section class="experience container">
            <div class="experience-card">
                <div class="exp-image">
                    ${img ? `<img src="${esc(img)}" alt="${esc(tr(x.title))}" loading="lazy">` : ''}
                    ${x.price ? `<div class="price-tag">${esc(x.price)}</div>` : ''}
                </div>
                <div class="exp-content">
                    ${x.badge ? `<div class="exp-badge">${esc(x.badge)}</div>` : ''}
                    ${T('extra.title', 'h2')}
                    ${T('extra.text', 'p')}
                    ${tr(x.info) ? `<div class="exp-meta"><span class="meta-item"><i data-lucide="users"></i> ${T('extra.info')}</span></div>` : ''}
                    ${href ? `
                    <div class="order-action">
                        <a href="${esc(href)}" target="_blank" rel="noopener" class="revolut-pay-btn exp-order-btn">
                            ${/revolut\.me/i.test(href) ? revolutIcon(20) : '<i data-lucide="shopping-bag" style="width:20px;height:20px;margin-right:10px;"></i>'}
                            ${T('extra.button')}
                        </a>
                    </div>` : ''}
                    ${tr(review.text) ? `
                    <div class="exp-testimonial">
                        <div class="testimonial-stars">${'<i data-lucide="star" fill="#fbbf24" color="#fbbf24"></i>'.repeat(5)}</div>
                        ${T('extra.review.text', 'p', 'testimonial-text')}
                        <div class="testimonial-author">
                            <div class="author-info">
                                ${U('review-by', 'span', 'author-label')}
                                <span class="author-name">${esc(review.author || '')}</span>
                            </div>
                            <span class="author-badge"><i data-lucide="check-circle"></i> ${U('verified-guest')}</span>
                        </div>
                    </div>` : ''}
                </div>
            </div>
        </section>`;
    }

    function revolutIcon(size) {
        return `<svg viewBox="0 0 24 24" fill="currentColor" style="width: ${size}px; height: ${size}px; margin-right: 10px; vertical-align: middle;"><path d="M14.34 3H5.16v18h3.36v-6.66h3.42l3.72 6.66h3.84L15.3 11.82c1.68-.66 2.76-1.92 2.76-4.26C18.06 4.68 16.56 3 14.34 3zm-0.54 6h-5.22v-3h5.22c.96 0 1.44.42 1.44 1.5s-.48 1.5-1.44 1.5z"/></svg>`;
    }

    function renderCalendar() {
        if (!on('calendar') || !guide.has_calendar) return '';
        return `
        <section class="availability container" id="availability">
            <div class="section-header">
                ${T('calendar.title', 'h2')}
                ${T('calendar.subtitle', 'p')}
            </div>
            <div id="calendar-wrapper" class="calendar-card">
                <div class="calendar-header-info">
                    <div class="legend">
                        <span class="legend-item"><span class="dot reserved"></span> ${U('calendar-res')}</span>
                        <span class="legend-item"><span class="dot today"></span> ${U('calendar-today')}</span>
                    </div>
                </div>
                <div id="calendar-grid" class="calendar-grid-container">
                    ${U('calendar-loader', 'div', 'calendar-loader')}
                </div>
            </div>
        </section>`;
    }

    function renderRules() {
        if (!on('rules')) return '';
        const groups = C.rules.groups || [];
        return `
        <section class="house-rules container" id="rules">
            <div class="section-header">
                ${T('rules.title', 'h2')}
                ${T('rules.subtitle', 'p')}
            </div>
            <div class="rules-grid">
                ${groups.map((g, gi) => `
                <div class="rules-card">
                    <div class="rules-category">
                        <i data-lucide="${esc(g.icon || 'check-circle-2')}"></i>
                        ${T(`rules.groups.${gi}.title`, 'h3')}
                    </div>
                    <ul class="rules-list">
                        ${(g.items || []).map((it, ii) => `
                        <li><i data-lucide="${esc(it.icon || 'check-circle-2')}"${it.danger ? ' class="danger"' : ''}></i> ${T(`rules.groups.${gi}.items.${ii}.text`)}</li>`).join('')}
                    </ul>
                    ${gi === groups.length - 1 && tr(C.rules.extra_text) ? `
                    <div class="extra-request">
                        ${T('rules.extra_label', 'strong')}
                        ${T('rules.extra_text', 'p')}
                    </div>` : ''}
                </div>`).join('')}
            </div>
        </section>`;
    }

    function renderHost() {
        if (!on('host')) return '';
        const h = C.host;
        const photo = safeUrl(h.photo);
        const btns = [];
        if (digits(h.phone)) btns.push(`<a href="tel:+${digits(h.phone)}" class="btn btn-call"><i data-lucide="phone"></i> ${U('contact-btn-call')}</a>`);
        if (digits(h.viber)) btns.push(`<a href="viber://chat?number=%2B${digits(h.viber)}" class="btn btn-viber"><i data-lucide="message-square"></i> Viber</a>`);
        if (digits(h.whatsapp)) btns.push(`<a href="https://wa.me/${digits(h.whatsapp)}" target="_blank" rel="noopener" class="btn btn-wa"><i data-lucide="message-circle"></i> WhatsApp</a>`);
        if (h.telegram) {
            const tg = String(h.telegram).trim();
            const href = /^[+\d\s()-]+$/.test(tg) ? `https://t.me/+${digits(tg)}` : `https://t.me/${encodeURIComponent(tg.replace(/^@/, ''))}`;
            btns.push(`<a href="${esc(href)}" target="_blank" rel="noopener" class="btn btn-telegram"><i data-lucide="send"></i> Telegram</a>`);
        }
        return `
        <section class="host-section container" id="contact">
            <div class="host-card-new">
                <div class="host-avatar-wrapper">
                    ${photo ? `<img src="${esc(photo)}" alt="${esc(h.name || '')}" class="host-avatar">` : `<div class="host-avatar host-avatar-initials">${esc((h.name || '?').trim().charAt(0))}</div>`}
                    ${tr(h.badge) ? T('host.badge', 'div', 'badge-superhost') : ''}
                </div>
                <div class="host-info">
                    <h2>${esc(h.name || '')}</h2>
                    ${T('host.meta', 'p', 'host-meta')}
                    ${T('host.help', 'p', 'host-help')}
                </div>
                ${tr(h.highlight_title) ? `
                <div class="host-highlights">
                    <div class="host-highlight">
                        <i data-lucide="award" style="color: var(--accent-gold);"></i>
                        <div class="highlight-info">
                            ${T('host.highlight_title', 'h4')}
                            ${T('host.highlight_text', 'p')}
                        </div>
                    </div>
                </div>` : ''}
                ${btns.length ? `<div class="actions-group">${btns.join('')}</div>` : ''}
            </div>
        </section>`;
    }

    function renderReviews() {
        if (!on('reviews')) return '';
        return `
        <section class="feedback container" id="reviews">
            <div class="luxury-feedback-card">
                <div class="feedback-header">
                    <div class="header-icon-wrapper"><i data-lucide="award" class="gold-icon"></i></div>
                    ${T('reviews.title', 'h2')}
                    ${T('reviews.subtitle', 'p', 'feedback-subtitle')}
                </div>
                <div class="feedback-box">
                    <div id="review-form-new" class="luxury-form">
                        <div class="rating-center">
                            <div class="star-rating-luxury">
                                ${[5, 4, 3, 2, 1].map(v => `<span class="star-gold" data-value="${v}" role="button" aria-label="${v}">★</span>`).join('')}
                            </div>
                            ${U('rating-label', 'div', 'rating-label')}
                        </div>
                        <div class="form-grid-luxury">
                            <div class="input-group-luxury">
                                <label for="guest-name">${U('reviews-label-name')}</label>
                                <input type="text" id="guest-name" class="luxury-input" maxlength="120" data-ui-ph="reviews-placeholder-name">
                            </div>
                            <div class="input-group-luxury">
                                <label for="guest-text">${U('reviews-label-text')}</label>
                                <textarea id="guest-text" class="luxury-input" maxlength="3000" data-ui-ph="reviews-placeholder-text"></textarea>
                            </div>
                            <div class="input-group-luxury full-width">
                                <label for="guest-improvement">${U('reviews-label-imp')}</label>
                                <textarea id="guest-improvement" class="luxury-input small" maxlength="3000" data-ui-ph="reviews-placeholder-imp"></textarea>
                            </div>
                        </div>
                        <button class="btn btn-luxury-submit" id="review-submit">
                            ${U('reviews-btn')}
                            <i data-lucide="sparkles" style="width: 18px; margin-left: 8px;"></i>
                        </button>
                    </div>
                    <div id="thank-you-new" class="hidden-new luxury-thanks">
                        <div class="success-signature"><i data-lucide="check-circle-2"></i></div>
                        ${U('reviews-thanks-h3', 'h3')}
                        ${U('reviews-thanks-p', 'p')}
                    </div>
                </div>
            </div>
        </section>`;
    }

    function renderHomes() {
        if (!on('homes')) return '';
        const items = C.homes.items || [];
        if (!items.length) return '';
        const hasAirbnb = items.some(it => digits(it.airbnb_id));
        return `
        <section class="other-property container" id="homes">
            <div class="section-header">
                ${T('homes.title', 'h2')}
                ${T('homes.subtitle', 'p')}
            </div>
            <div class="properties-grid">
                ${items.map((it, i) => {
                    const id = digits(it.airbnb_id);
                    const room = `https://bg.airbnb.com/rooms/${id}?guests=1&adults=1&s=66&source=embed_widget`;
                    const handbook = safeUrl(it.guide_url);
                    return `
                <div class="property-wrapper${it.current ? ' current' : ''}">
                    <div class="property-badge-header">
                        <div class="here-badge-inline">
                            <i data-lucide="map-pin"></i>
                            ${T(`homes.items.${i}.label`)}
                        </div>
                    </div>
                    ${id ? `
                    <div class="airbnb-embed-frame" data-id="${id}" data-view="home" data-hide-price="true" style="width: 450px; height: 300px; margin: auto;">
                        <a href="${room}">${esc(ui('view-airbnb'))}</a>
                        <a href="${room}" rel="nofollow">${esc(it.airbnb_text || '')}</a>
                    </div>` : ''}
                    ${handbook ? `
                    <div style="text-align: center; margin-top: 1.5rem; padding-bottom: 1.5rem;">
                        <a href="${esc(handbook)}" class="btn btn-action" style="padding: 1rem 2rem; display: inline-flex; align-items: center; gap: 0.5rem;">
                            <i data-lucide="book-open"></i> ${U('open-handbook')}
                        </a>
                    </div>` : ''}
                </div>`;
                }).join('')}
            </div>
        </section>
        ${hasAirbnb ? `
        <section class="partners container">
            ${U('partners-h4', 'h4', 'partners-title')}
            <div class="partners-grid">
                <div class="partner-item">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="width: 44px; height: 44px; fill: #FF5A5F;" aria-hidden="true">
                        <path d="M12.001 18.275c-1.353-1.697-2.148-3.184-2.413-4.457-.263-1.027-.16-1.848.291-2.465.477-.71 1.188-1.056 2.121-1.056s1.643.345 2.12 1.063c.446.61.558 1.432.286 2.465-.291 1.298-1.085 2.785-2.412 4.458zm9.601 1.14c-.185 1.246-1.034 2.28-2.2 2.783-2.253.98-4.483-.583-6.392-2.704 3.157-3.951 3.74-7.028 2.385-9.018-.795-1.14-1.933-1.695-3.394-1.695-2.944 0-4.563 2.49-3.927 5.382.37 1.565 1.352 3.343 2.917 5.332-.98 1.085-1.91 1.856-2.732 2.333-.636.344-1.245.558-1.828.609-2.679.399-4.778-2.2-3.825-4.88.132-.345.395-.98.845-1.961l.025-.053c1.464-3.178 3.242-6.79 5.285-10.795l.053-.132.58-1.116c.45-.822.635-1.19 1.351-1.643.346-.21.77-.315 1.246-.315.954 0 1.698.558 2.016 1.007.158.239.345.557.582.953l.558 1.089.08.159c2.041 4.004 3.821 7.608 5.279 10.794l.026.025.533 1.22.318.764c.243.613.294 1.222.213 1.858zm1.22-2.39c-.186-.583-.505-1.271-.9-2.094v-.03c-1.889-4.006-3.642-7.608-5.307-10.844l-.111-.163C15.317 1.461 14.468 0 12.001 0c-2.44 0-3.476 1.695-4.535 3.898l-.081.16c-1.669 3.236-3.421 6.843-5.303 10.847v.053l-.559 1.22c-.21.504-.317.768-.345.847C-.172 20.74 2.611 24 5.98 24c.027 0 .132 0 .265-.027h.372c1.75-.213 3.554-1.325 5.384-3.317 1.829 1.989 3.635 3.104 5.382 3.317h.372c.133.027.239.027.265.027 3.37.003 6.152-3.261 4.802-6.975z"/>
                    </svg>
                    <span>Airbnb</span>
                </div>
            </div>
        </section>` : ''}`;
    }

    function renderFooter() {
        const f = C.footer || {};
        const links = [];
        if (safeUrl(f.instagram)) links.push(`<a href="${esc(safeUrl(f.instagram))}" target="_blank" rel="noopener" aria-label="Instagram"><i data-lucide="instagram"></i></a>`);
        if (safeUrl(f.facebook)) links.push(`<a href="${esc(safeUrl(f.facebook))}" target="_blank" rel="noopener" aria-label="Facebook"><i data-lucide="facebook"></i></a>`);
        $('footer-socials').innerHTML = links.join('');
        $('footer-socials').classList.toggle('hidden-new', !links.length);
    }

    function renderModals() {
        // Бакшиш
        if (on('tip') && (safeUrl(C.tip.revolut) || C.tip.iban)) {
            const tip = C.tip;
            const iban = String(tip.iban || '').replace(/\s+/g, '');
            $('tip-links').innerHTML = `
                ${safeUrl(tip.revolut) ? `<a href="${esc(safeUrl(tip.revolut))}" target="_blank" rel="noopener" class="revolut-pay-btn">${revolutIcon(22)}<span>Revolut</span></a>` : ''}
                ${iban ? `
                <div class="modal-link-item bank" data-copy-iban="${esc(iban)}" role="button" tabindex="0">
                    <div class="bank-info">
                        ${U('tip-bank', 'span', 'link-label-extra')}
                        ${tip.holder ? `<div class="holder-name">${esc(tip.holder)}</div>` : ''}
                        <div class="iban-number">${esc(iban.replace(/(.{4})/g, '$1 ').trim())}</div>
                    </div>
                    <div class="copy-badge">
                        <i data-lucide="copy"></i>
                        <span id="copy-msg" data-ui="copy-btn">${esc(ui('copy-btn'))}</span>
                    </div>
                </div>` : ''}`;
            $('tip-btn').classList.remove('hidden-new');
        }

        // Телевизор
        if (on('tv')) {
            const img = safeUrl(C.tv.image);
            $('remote-image-block').classList.toggle('hidden-new', !img);
            if (img) {
                $('remote-img').src = img;
                $('remote-img-link').href = img;
            }
            const video = youtubeEmbed(C.tv.video);
            $('remote-video-block').classList.toggle('hidden-new', !video);
            if (video) {
                $('remote-video').innerHTML = `<iframe src="${esc(video)}" title="YouTube video player" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
            }
        }

        if (on('safe')) {
            $('safe-modal-notice').classList.toggle('hidden-new', !tr(C.safe.notice));
        }
    }

    // --- Език -------------------------------------------------------------------------
    function applyLang() {
        document.documentElement.lang = lang;
        document.querySelectorAll('[data-tk]').forEach(el => { el.textContent = tr(get(el.dataset.tk)); });
        document.querySelectorAll('[data-ui]').forEach(el => { el.textContent = ui(el.dataset.ui); });
        document.querySelectorAll('[data-ui-ph]').forEach(el => { el.placeholder = ui(el.dataset.uiPh); });
        document.querySelectorAll('[data-tk-src]').forEach(el => {
            const src = safeUrl(tr(get(el.dataset.tkSrc)));
            if (src && el.getAttribute('src') !== src) el.src = src;
        });
        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

        const seo = C.seo || {};
        document.title = tr(seo.title) || `${(C.brand || {}).mark || ''} ${(C.brand || {}).word || ''}`.trim() || document.title;
        const desc = document.querySelector('meta[name="description"]');
        if (desc && tr(seo.description)) desc.setAttribute('content', tr(seo.description));

        if (reservedRanges) renderMonths();
    }

    function setLanguage(l) {
        if (!langs.includes(l) || l === lang) return;
        lang = l;
        try { localStorage.setItem('guide_lang', l); } catch (e) { /* без localStorage */ }
        applyLang();
    }

    // --- Действия ---------------------------------------------------------------------
    function bindEvents() {
        document.addEventListener('click', (e) => {
            const t = e.target;
            if (t.closest('[data-stop]')) return;

            const langBtn = t.closest('[data-lang]');
            if (langBtn) return setLanguage(langBtn.dataset.lang);

            const close = t.closest('[data-close]');
            if (close) return toggleModal(close.dataset.close);

            const open = t.closest('[data-open]');
            if (open) return toggleModal(open.dataset.open);

            if (t.classList.contains('modal-blur')) return toggleModal(t.id);

            if (t.closest('[data-copy-wifi]')) return copyWifi();

            const iban = t.closest('[data-copy-iban]');
            if (iban) return copyIban(iban.dataset.copyIban);

            const disc = t.closest('[data-discovery]');
            if (disc) return openDiscovery(+disc.dataset.discovery);

            const gal = t.closest('[data-gallery]');
            if (gal) return openGallery(+gal.dataset.gallery);

            const step = t.closest('[data-gallery-step]');
            if (step) return changeGalleryImage(+step.dataset.galleryStep);

            if (t.closest('#safe-img-wrapper') || t.closest('#safe-zoom-hint')) return toggleSafeZoom();

            if (t.closest('#tip-btn')) return toggleModal('tip-modal');

            if (t.closest('#review-submit')) return submitReview();

            if (t.id === 'gallery-img' && t.src) window.open(t.src, '_blank', 'noopener');
        });

        const stars = document.querySelectorAll('.star-gold');
        const highlight = (val) => stars.forEach(s => s.classList.toggle('active', +s.dataset.value <= val));
        stars.forEach(star => {
            star.addEventListener('mouseover', () => highlight(+star.dataset.value));
            star.addEventListener('mouseout', () => highlight(selectedRating));
            star.addEventListener('click', () => { selectedRating = +star.dataset.value; highlight(selectedRating); });
        });

        document.addEventListener('keydown', (e) => {
            const iban = e.target.closest && e.target.closest('[data-copy-iban]');
            if (iban && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); copyIban(iban.dataset.copyIban); }
        });

        // motion.js затваря модалите с Escape през window.toggleModal
        window.toggleModal = toggleModal;
    }

    function toggleModal(id) {
        const modal = $(id);
        if (!modal) return;
        modal.classList.toggle('hidden-new');
        const closed = modal.classList.contains('hidden-new');
        document.body.style.overflow = closed ? '' : 'hidden';
        if (id === 'safe-modal' && closed) setSafeZoom(false);
        if (id === 'remote-modal' && closed) {
            // Спира видеото при затваряне
            const frame = modal.querySelector('iframe');
            if (frame) frame.src = frame.src;
        }
    }

    function setSafeZoom(zoomed) {
        const wrapper = $('safe-img-wrapper');
        if (!wrapper) return;
        wrapper.classList.toggle('zoom-active', zoomed);
        const text = $('safe-zoom-text');
        text.dataset.ui = zoomed ? 'safe-zoom-out' : 'safe-zoom-in';
        text.textContent = ui(text.dataset.ui);
    }

    function toggleSafeZoom() {
        setSafeZoom(!$('safe-img-wrapper').classList.contains('zoom-active'));
    }

    async function copyText(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (e) {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            ta.remove();
            return ok;
        }
    }

    async function copyWifi() {
        const el = $('wifi-pass');
        const value = C.wifi.password || '';
        if (!el || !value || !(await copyText(value))) return;
        el.textContent = ui('copied');
        el.style.color = '#fbbf24';
        setTimeout(() => { el.textContent = value; el.style.color = ''; }, 2000);
    }

    async function copyIban(iban) {
        if (!(await copyText(iban))) return;
        const msg = $('copy-msg');
        if (!msg) return;
        msg.textContent = ui('copied');
        msg.style.color = '#fff';
        setTimeout(() => { msg.textContent = ui('copy-btn'); msg.style.color = ''; }, 2000);
    }

    // --- Забележителности --------------------------------------------------------------
    async function openDiscovery(i) {
        const it = (C.discovery.items || [])[i];
        if (!it) return;
        toggleModal('discovery-modal');

        const loader = $('discovery-content-loader');
        const content = $('discovery-real-content');
        const desc = $('discovery-modal-description');
        loader.classList.remove('hidden-new');
        content.classList.add('hidden-new');

        $('discovery-modal-title').textContent = tr(it.title);
        $('discovery-modal-img').src = safeUrl(it.image);
        $('discovery-modal-img').alt = tr(it.title);

        const wikiTitle = tr(it.wiki);
        const wikiLang = (it.wiki && typeof it.wiki === 'object' && it.wiki[lang]) ? lang : 'bg';
        const wikiBtn = $('discovery-wiki-link');
        wikiBtn.classList.toggle('hidden-new', !wikiTitle);
        if (wikiTitle) wikiBtn.href = `https://${wikiLang}.wikipedia.org/wiki/${encodeURIComponent(wikiTitle)}`;
        const maps = safeUrl(it.maps);
        $('discovery-maps-link').classList.toggle('hidden-new', !maps);
        if (maps) $('discovery-maps-link').href = maps;

        const details = tr(it.details);
        const hours = tr(it.hours);
        let html = '';
        let fromWiki = false;
        if (details) {
            html = multiline(details);
        } else if (wikiTitle) {
            try {
                const res = await fetch(`https://${wikiLang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiTitle)}`);
                const data = await res.json();
                if (data.extract) {
                    html = multiline(data.extract);
                    fromWiki = true;
                }
            } catch (e) { /* остава краткото описание */ }
        }
        if (!html) html = multiline(tr(it.text));
        if (hours) {
            html += `<div class="working-hours"><h4>${esc(ui('working-hours'))}</h4>${
                hours.split('\n').filter(Boolean).map(line => `<p>${esc(line)}</p>`).join('')
            }</div>`;
        }
        $('discovery-wiki-tag').querySelector('span').textContent = ui(fromWiki ? 'wiki-info' : 'about-place');
        desc.innerHTML = html;

        loader.classList.add('hidden-new');
        content.classList.remove('hidden-new');
    }

    // --- Галерия -------------------------------------------------------------------------
    function openGallery(i) {
        const it = (C.dining.items || [])[i];
        if (!it) return;
        currentGallery = { title: it.title, images: (it.gallery || []).map(safeUrl).filter(Boolean) };
        if (!currentGallery.images.length) return;
        galleryIndex = 0;
        updateGallery();
        toggleModal('gallery-modal');
    }

    function updateGallery() {
        if (!currentGallery) return;
        $('gallery-img').src = currentGallery.images[galleryIndex];
        $('gallery-img').alt = tr(currentGallery.title);
        $('gallery-title').textContent = tr(currentGallery.title);
        $('gallery-current').textContent = galleryIndex + 1;
        $('gallery-total').textContent = currentGallery.images.length;
        document.querySelectorAll('.gallery-nav').forEach(n => { n.style.display = currentGallery.images.length > 1 ? 'flex' : 'none'; });
    }

    function changeGalleryImage(dir) {
        if (!currentGallery) return;
        const n = currentGallery.images.length;
        galleryIndex = (galleryIndex + dir + n) % n;
        updateGallery();
    }

    // --- Отзив ---------------------------------------------------------------------------
    async function submitReview() {
        const name = $('guest-name').value.trim();
        const text = $('guest-text').value.trim();
        const improvement = $('guest-improvement').value.trim();
        if (name.length < 2) return alert(ui('reviews-need-name'));
        if (text.length < 5) return alert(ui('reviews-need-text'));

        const btn = $('review-submit');
        const label = btn.querySelector('[data-ui]');
        btn.disabled = true;
        label.textContent = ui('reviews-sending');
        try {
            const { error } = await db.rpc('submit_guide_review', {
                p_slug: guide.slug,
                p_rating: selectedRating || null,
                p_name: name,
                p_comment: text,
                p_improvement: improvement || null,
                p_lang: lang
            });
            if (error) throw error;
            $('review-form-new').classList.add('hidden-new');
            $('thank-you-new').classList.remove('hidden-new');
        } catch (e) {
            console.error(e);
            alert(ui('reviews-error'));
        } finally {
            btn.disabled = false;
            label.textContent = ui('reviews-btn');
        }
    }

    // --- Календар -------------------------------------------------------------------------
    async function loadCalendar() {
        try {
            const res = await fetch(`${CALENDAR_URL}?g=${encodeURIComponent(guide.slug)}`, {
                headers: { apikey: SUPABASE_KEY }
            });
            if (!res.ok) throw new Error('calendar ' + res.status);
            const data = await res.json();
            if (!Array.isArray(data.ranges)) throw new Error('calendar: no ranges');
            reservedRanges = data.ranges.map(([s, e]) => ({ start: parseIsoDate(s), end: parseIsoDate(e) }));
            renderMonths();
        } catch (e) {
            // Никога не рисува изцяло свободен календар, когато датите не са известни.
            console.error(e);
            const grid = $('calendar-grid');
            if (grid) grid.innerHTML = `<div class="calendar-error" data-ui="calendar-error">${esc(ui('calendar-error'))}</div>`;
        }
    }

    function parseIsoDate(str) {
        const [y, m, d] = str.split('-').map(Number);
        return new Date(y, m - 1, d);
    }

    function renderMonths() {
        const grid = $('calendar-grid');
        if (!grid || !reservedRanges) return;
        const now = new Date();
        grid.innerHTML = '';
        for (let i = 0; i < 2; i++) {
            const first = new Date(now.getFullYear(), now.getMonth() + i, 1);
            grid.appendChild(monthEl(first.getMonth(), first.getFullYear()));
        }
    }

    function monthEl(month, year) {
        const wrapper = document.createElement('div');
        wrapper.className = 'calendar-month';
        const title = document.createElement('h4');
        title.className = 'month-title';
        title.textContent = `${ui('months')[month]} ${year}`;
        wrapper.appendChild(title);

        const grid = document.createElement('div');
        grid.className = 'days-grid';
        ui('days').forEach(name => {
            const d = document.createElement('div');
            d.className = 'day-name';
            d.textContent = name;
            grid.appendChild(d);
        });

        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const offset = firstDay === 0 ? 6 : firstDay - 1;
        for (let i = 0; i < offset; i++) {
            const empty = document.createElement('div');
            empty.className = 'day empty';
            grid.appendChild(empty);
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        for (let d = 1; d <= daysInMonth; d++) {
            const current = new Date(year, month, d);
            const el = document.createElement('div');
            el.className = 'day';
            el.textContent = d;
            const reserved = reservedRanges.some(r => current >= r.start && current < r.end);
            if (current.getTime() === today.getTime()) el.classList.add('today');
            el.classList.add(reserved ? 'reserved' : 'available');
            grid.appendChild(el);
        }
        wrapper.appendChild(grid);
        return wrapper;
    }

    // --- Airbnb -----------------------------------------------------------------------------
    function loadAirbnb() {
        if (!document.querySelector('.airbnb-embed-frame')) return;
        const s = document.createElement('script');
        s.async = true;
        s.src = 'https://bg.airbnb.com/embeddable/airbnb_jssdk';
        document.body.appendChild(s);
    }
})();

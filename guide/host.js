/**
 * Панел на домакина (host.html): редактор на наръчника, отзиви, линк/QR, акаунт.
 *
 * Формата се строи от SECTIONS — същата структура, която guide.js рисува
 * (guides.content). Текстовете са {bg, en}; редакторът показва езика от
 * лентата „Редактирате текстовете на“. Всичко се записва наведнъж през
 * save_guide (supabase/guides.sql).
 */
(() => {
    const SUPABASE_URL = 'https://upjwsqfrblxzhyuxeumj.supabase.co';
    const SUPABASE_KEY = 'sb_publishable_xVxRb3L5aI-61IaZgh2LSA_dnmpjREB';
    const SITE = 'https://nfcbulgaria.com';
    const ADMIN_EMAILS = ['office@nfcbulgaria.com', 'sjv_gold@abv.bg'];
    const LANG_NAMES = { bg: 'Български', en: 'English' };

    const RULE_ICONS = [
        ['check-circle-2', 'Отметка'], ['clock', 'Часовник'], ['log-in', 'Настаняване'], ['log-out', 'Напускане'],
        ['key', 'Ключ'], ['users', 'Гости'], ['baby', 'Деца'], ['dog', 'Домашни любимци'], ['ban', 'Забрана'],
        ['cigarette-off', 'Без пушене'], ['camera-off', 'Без снимане'], ['volume-x', 'Тишина'], ['moon', 'Нощ'],
        ['party-popper', 'Партита'], ['trash-2', 'Боклук'], ['rotate-ccw', 'Връщане'], ['sparkles', 'Чистота'],
        ['home', 'Дом'], ['car', 'Паркиране'], ['wifi', 'Wi-Fi'], ['thermometer', 'Отопление'], ['droplets', 'Вода'],
        ['shield-check', 'Сигурност'], ['info', 'Информация']
    ];

    const i18n = (bg = '', en = '') => ({ bg, en });

    // --- Описание на формата ------------------------------------------------------
    const SECTIONS = [
        {
            key: 'general', title: 'Общи', icon: '⚙️', desc: 'Име, лого и езици на страницата.',
            fields: [
                { type: 'title', label: 'Име на наръчника (вижда се само тук)', full: true },
                { path: 'brand.mark', type: 'text', label: 'Лого — главен текст', hint: 'Кратко, напр. „ДИ“' },
                { path: 'brand.word', type: 'text', label: 'Лого — малък текст', hint: 'напр. „Център“' },
                { path: 'brand.badge', type: 'text', label: 'Надпис над заглавието', hint: 'напр. PREMIUM STAY' },
                { path: 'brand.ribbon', type: 'text', label: 'Текст в лентата и печата', hint: 'напр. Premium Stay · Pleven' },
                { path: 'seo.title', type: 'i18n', label: 'Заглавие в таба на браузъра', full: true },
                { path: 'seo.description', type: 'i18n-area', label: 'Кратко описание (при споделяне на линка)', full: true },
                { type: 'langs', label: 'Езици на страницата', full: true }
            ]
        },
        {
            key: 'hero', title: 'Начало', icon: '🏠', desc: 'Първото, което гостът вижда.',
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'tagline', type: 'i18n', label: 'Подзаглавие' },
                { path: 'lead', type: 'i18n-area', label: 'Приветствие', full: true },
                { path: 'guide', type: 'i18n', label: 'Ред под приветствието', full: true },
                { path: 'image', type: 'image', label: 'Основна снимка', full: true }
            ]
        },
        {
            key: 'essentials', title: 'Блок „Удобства“', icon: '🧩', desc: 'Заглавие над сейфа, Wi-Fi и телевизора.',
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' }
            ]
        },
        {
            key: 'safe', title: 'Сейф за ключове', icon: '🔑', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'notice', type: 'i18n', label: 'Важна бележка' },
                { path: 'text', type: 'i18n-area', label: 'Описание', full: true },
                { path: 'image', type: 'i18n-image', label: 'Снимка с инструкции', hint: 'Може да е различна за всеки език', full: true }
            ]
        },
        {
            key: 'wifi', title: 'Wi-Fi', icon: '📶', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие', full: true },
                { path: 'network', type: 'text', label: 'Име на мрежата' },
                { path: 'password', type: 'text', label: 'Парола', hint: 'Гостът я копира с един бутон' }
            ]
        },
        {
            key: 'tv', title: 'Телевизор', icon: '📺', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'button', type: 'i18n', label: 'Текст на бутона' },
                { path: 'text', type: 'i18n-area', label: 'Описание', full: true },
                { path: 'image', type: 'image', label: 'Снимка (дистанционно, менюта)' },
                { path: 'video', type: 'url', label: 'Видео в YouTube (по желание)', hint: 'Линк към клипа; „&t=46“ го пуска от 46-ата секунда' }
            ]
        },
        {
            key: 'discovery', title: 'Забележителности', icon: '🗺️', toggle: true,
            fields: [
                { path: 'menu', type: 'i18n', label: 'Име в менюто', hint: 'напр. името на града' },
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие', full: true },
                {
                    path: 'items', type: 'list', label: 'Места', add: '+ Добави място', itemTitle: 'title',
                    create: () => ({ title: i18n(), text: i18n(), distance: '', image: '', maps: '', wiki: i18n(), details: i18n(), hours: i18n() }),
                    fields: [
                        { path: 'title', type: 'i18n', label: 'Име' },
                        { path: 'distance', type: 'text', label: 'Разстояние', hint: 'напр. 1.2 км' },
                        { path: 'text', type: 'i18n-area', label: 'Кратко описание', full: true },
                        { path: 'image', type: 'image', label: 'Снимка' },
                        { path: 'maps', type: 'url', label: 'Линк към Google Maps' },
                        { path: 'details', type: 'i18n-area', label: 'Подробно описание (в прозореца)', hint: 'Ако е празно, се взима текстът от Wikipedia', full: true, tall: true },
                        { path: 'hours', type: 'i18n-area', label: 'Работно време', hint: 'По един ред на период', full: true },
                        { path: 'wiki', type: 'i18n', label: 'Статия в Wikipedia', hint: 'Името от адреса, напр. Кайлъка', full: true }
                    ]
                }
            ]
        },
        {
            key: 'dining', title: 'Ресторанти', icon: '🍽️', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' },
                {
                    path: 'items', type: 'list', label: 'Ресторанти', add: '+ Добави ресторант', itemTitle: 'title',
                    create: () => ({ title: i18n(), text: i18n(), distance: i18n(), image: '', contain: false, gallery: [], maps: '', featured: false }),
                    fields: [
                        { path: 'title', type: 'i18n', label: 'Име' },
                        { path: 'distance', type: 'i18n', label: 'Разстояние', hint: 'напр. 0.4 км' },
                        { path: 'text', type: 'i18n-area', label: 'Описание', full: true },
                        { path: 'image', type: 'image', label: 'Снимка или лого' },
                        { path: 'maps', type: 'url', label: 'Линк към Google Maps' },
                        { path: 'contain', type: 'bool', label: 'Снимката е лого (показва се цяла, на светъл фон)' },
                        { path: 'featured', type: 'bool', label: 'Отбележи като „Нашата препоръка“' },
                        { path: 'gallery', type: 'gallery', label: 'Галерия (по желание)', full: true }
                    ]
                }
            ]
        },
        {
            key: 'delivery', title: 'Доставка на храна', icon: '🛵', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'text', type: 'i18n', label: 'Текст' },
                {
                    path: 'items', type: 'list', label: 'Платформи', add: '+ Добави платформа', itemTitle: 'name',
                    create: () => ({ name: '', url: '', logo: '' }),
                    fields: [
                        { path: 'name', type: 'text', label: 'Име' },
                        { path: 'url', type: 'url', label: 'Линк' },
                        { path: 'logo', type: 'image', label: 'Лого', full: true }
                    ]
                }
            ]
        },
        {
            key: 'extra', title: 'Допълнителна услуга', icon: '🥐', toggle: true, desc: 'Закуска, трансфер, късно напускане — с бутон за поръчка.',
            fields: [
                { path: 'badge', type: 'text', label: 'Малък надпис', hint: 'напр. AUTHENTIC EXPERIENCES' },
                { path: 'price', type: 'text', label: 'Цена', hint: 'напр. 11.99 €' },
                { path: 'title', type: 'i18n', label: 'Заглавие', full: true },
                { path: 'text', type: 'i18n-area', label: 'Описание', full: true },
                { path: 'info', type: 'i18n', label: 'Условия', hint: 'напр. Поръчката се прави на предния ден', full: true },
                { path: 'image', type: 'image', label: 'Снимка' },
                { path: 'button', type: 'i18n', label: 'Текст на бутона' },
                { path: 'url', type: 'url', label: 'Линк за поръчка или плащане', hint: 'Revolut, Viber, сайт…', full: true },
                { path: 'review.text', type: 'i18n-area', label: 'Отзив за услугата (по желание)', full: true },
                { path: 'review.author', type: 'text', label: 'Автор на отзива' }
            ]
        },
        {
            key: 'calendar', title: 'Календар на заетостта', icon: '📅', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' },
                { type: 'ical', label: 'Линк към календара в Airbnb (iCal)', full: true }
            ]
        },
        {
            key: 'rules', title: 'Правила на дома', icon: '📋', toggle: true,
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' },
                {
                    path: 'groups', type: 'list', label: 'Групи правила', add: '+ Добави група', itemTitle: 'title',
                    create: () => ({ icon: 'check-circle-2', title: i18n(), items: [] }),
                    fields: [
                        { path: 'title', type: 'i18n', label: 'Заглавие на групата' },
                        { path: 'icon', type: 'icon', label: 'Икона' },
                        {
                            path: 'items', type: 'list', label: 'Правила', add: '+ Добави правило', itemTitle: 'text', compact: true,
                            create: () => ({ icon: 'check-circle-2', danger: false, text: i18n() }),
                            fields: [
                                { path: 'text', type: 'i18n', label: 'Правило', full: true },
                                { path: 'icon', type: 'icon', label: 'Икона' },
                                { path: 'danger', type: 'bool', label: 'Червена икона (забрана)' }
                            ]
                        }
                    ]
                },
                { path: 'extra_label', type: 'i18n', label: 'Заглавие на бележката', hint: 'Под последната група' },
                { path: 'extra_text', type: 'i18n-area', label: 'Бележка', full: true }
            ]
        },
        {
            key: 'host', title: 'Домакин', icon: '👤', toggle: true,
            fields: [
                { path: 'name', type: 'text', label: 'Име' },
                { path: 'badge', type: 'i18n', label: 'Значка', hint: 'напр. Супердомакин' },
                { path: 'photo', type: 'image', label: 'Снимка', full: true },
                { path: 'meta', type: 'i18n', label: 'Ред под името', hint: 'напр. Настанява гости от 3 години' },
                { path: 'help', type: 'i18n-area', label: 'Послание към гостите', full: true },
                { path: 'highlight_title', type: 'i18n', label: 'Отличие — заглавие', hint: 'напр. Топ 5% от домовете' },
                { path: 'highlight_text', type: 'i18n-area', label: 'Отличие — текст' },
                { path: 'phone', type: 'tel', label: 'Телефон за обаждане' },
                { path: 'viber', type: 'tel', label: 'Viber' },
                { path: 'whatsapp', type: 'tel', label: 'WhatsApp' },
                { path: 'telegram', type: 'text', label: 'Telegram', hint: 'Телефон или потребителско име' }
            ]
        },
        {
            key: 'reviews', title: 'Форма за отзив', icon: '⭐', toggle: true, desc: 'Отзивите идват в таба „Отзиви“.',
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' }
            ]
        },
        {
            key: 'homes', title: 'Други имоти', icon: '🏘️', toggle: true, desc: 'Обявите ви в Airbnb, вградени в страницата.',
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'subtitle', type: 'i18n', label: 'Подзаглавие' },
                {
                    path: 'items', type: 'list', label: 'Имоти', add: '+ Добави имот', itemTitle: 'airbnb_text',
                    create: () => ({ current: false, label: i18n('Другото ни място:', 'Our other place:'), airbnb_id: '', airbnb_text: '', guide_url: '' }),
                    fields: [
                        { path: 'label', type: 'i18n', label: 'Надпис над обявата' },
                        { path: 'airbnb_id', type: 'text', label: 'Номер на обявата в Airbnb', hint: 'Числото след /rooms/ в линка' },
                        { path: 'airbnb_text', type: 'text', label: 'Кратко описание', hint: 'напр. Дом · Pleven · 2 спални', full: true },
                        { path: 'guide_url', type: 'url', label: 'Линк към наръчника на имота (по желание)', full: true },
                        { path: 'current', type: 'bool', label: 'Това е текущият имот' }
                    ]
                }
            ]
        },
        {
            key: 'tip', title: 'Бакшиш', icon: '💝', toggle: true, desc: 'Плаващият бутон TIP в долния ъгъл.',
            fields: [
                { path: 'title', type: 'i18n', label: 'Заглавие' },
                { path: 'text', type: 'i18n-area', label: 'Текст' },
                { path: 'revolut', type: 'url', label: 'Revolut линк', hint: 'напр. https://revolut.me/вашето-име' },
                { path: 'holder', type: 'text', label: 'Титуляр на сметката' },
                { path: 'iban', type: 'text', label: 'IBAN', full: true }
            ]
        },
        {
            key: 'footer', title: 'Социални мрежи', icon: '🔗',
            fields: [
                { path: 'instagram', type: 'url', label: 'Instagram' },
                { path: 'facebook', type: 'url', label: 'Facebook' }
            ]
        }
    ];

    // --- Състояние -----------------------------------------------------------------
    let db = null;
    let session = null;
    let isAdmin = false;
    let guides = [];
    let current = null;        // ред от get_guide_for_edit
    let draft = null;          // работно копие на content
    let draftTitle = '';
    let draftIcal = '';
    let dirty = false;
    let editLang = 'bg';
    let reviews = [];
    let pendingUploads = 0;
    const expanded = new WeakSet();

    const $ = (id) => document.getElementById(id);
    const clone = (o) => JSON.parse(JSON.stringify(o));

    function esc(s) {
        return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    function getAt(obj, path) {
        return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
    }

    function setAt(obj, path, value) {
        const keys = path.split('.');
        let o = obj;
        keys.slice(0, -1).forEach(k => {
            if (o[k] == null || typeof o[k] !== 'object') o[k] = {};
            o = o[k];
        });
        o[keys[keys.length - 1]] = value;
    }

    function toast(msg, isErr = false) {
        const t = $('toast');
        t.textContent = msg;
        t.classList.toggle('err', isErr);
        t.classList.add('show');
        clearTimeout(toast.timer);
        toast.timer = setTimeout(() => t.classList.remove('show'), isErr ? 5000 : 2600);
    }

    function showState(html) {
        $('stateBox').innerHTML = html;
        $('stateBox').classList.remove('hidden');
        $('app').classList.add('hidden');
    }

    function guideUrl(g, lang) {
        const base = location.origin.startsWith('http') && !/nfcbulgaria\.com$/.test(location.hostname) ? location.origin : SITE;
        return `${base}/guide.html?g=${encodeURIComponent(g.slug)}${lang ? `&lang=${lang}` : ''}`;
    }

    function publicUrl(g) {
        return `${SITE}/guide.html?g=${encodeURIComponent(g.slug)}`;
    }

    // --- Старт ---------------------------------------------------------------------
    document.addEventListener('DOMContentLoaded', init);

    async function init() {
        if (!window.supabase) return showState('<h1>Няма връзка</h1><p>Проверете интернет връзката и презаредете.</p>');
        db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
        const { data } = await db.auth.getSession();
        session = data.session;
        if (!session) {
            location.href = 'login.html';
            return;
        }
        isAdmin = ADMIN_EMAILS.includes((session.user.email || '').toLowerCase());
        $('adminBtn').classList.toggle('hidden', !isAdmin);
        $('currentEmail').textContent = session.user.email || '';

        bindStatic();

        const params = new URLSearchParams(location.search);
        const wanted = params.get('id');

        const { data: mine, error } = await db.rpc('get_my_guides');
        if (error) return showState(`<h1>Грешка</h1><p>${esc(error.message)}</p>`);
        guides = mine || [];

        if (wanted && !guides.some(g => g.id === wanted)) {
            // Админ отваря чужд наръчник
            guides.unshift({ id: wanted, slug: '', title: 'Наръчник' });
        }
        if (!guides.length) {
            return showState(`
                <h1>Все още нямате наръчник</h1>
                <p>Наръчникът за гости се създава от екипа на NFC Bulgaria. Свържете се с нас и ще го подготвим заедно с NFC стойките.</p>
                <div style="display:flex;gap:.6rem;flex-wrap:wrap;justify-content:center">
                  <a class="btn btn-primary" href="tel:+359876141826">📞 0876 141 826</a>
                  ${isAdmin ? '<a class="btn" href="admin.html">🛠 Админ панел</a>' : ''}
                  <a class="btn" href="dashboard.html">Към визитката</a>
                </div>`);
        }

        renderPicker();
        await openGuide(wanted || guides[0].id);
    }

    function renderPicker() {
        const picker = $('guidePicker');
        picker.innerHTML = guides.map(g => `<option value="${esc(g.id)}">${esc(g.title || g.slug)}</option>`).join('');
        picker.classList.toggle('hidden', guides.length < 2);
    }

    async function openGuide(id) {
        const { data, error } = await db.rpc('get_guide_for_edit', { p_id: id });
        if (error || !data) return showState(`<h1>Нямате достъп</h1><p>${esc(error ? error.message : 'Наръчникът не е намерен.')}</p>`);

        current = data;
        draft = clone(data.content || {});
        draftTitle = data.title || '';
        draftIcal = data.ical_url || '';
        setDirty(false);

        const listed = guides.find(g => g.id === id);
        if (listed) Object.assign(listed, { slug: data.slug, title: data.title });
        renderPicker();
        $('guidePicker').value = id;
        history.replaceState(null, '', `host.html?id=${encodeURIComponent(id)}`);

        $('stateBox').classList.add('hidden');
        $('app').classList.remove('hidden');
        $('viewBtn').classList.remove('hidden');
        $('viewBtn').href = guideUrl(current);

        renderHead();
        renderEditor();
        renderShare();
        await loadReviews();
        showTab(new URLSearchParams(location.hash.slice(1)).get('tab') || 'content');
    }

    function renderHead() {
        $('guideTitle').textContent = draftTitle || current.slug;
        const pill = $('statusPill');
        pill.textContent = current.is_published ? '● Публикуван' : '● Чернова';
        pill.className = `status-pill ${current.is_published ? 'live' : 'draft'}`;
        pill.title = current.is_published ? 'Гостите виждат страницата' : 'Страницата още не е публична — ще я публикуваме след одобрение';
    }

    // --- Табове ----------------------------------------------------------------------
    function showTab(name) {
        if (!['content', 'reviews', 'share', 'account'].includes(name)) name = 'content';
        document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
        ['content', 'reviews', 'share', 'account'].forEach(t => $(`tab-${t}`).classList.toggle('hidden', t !== name));
        if (name === 'reviews') markReviewsRead();
        if (name === 'share') renderQr();
    }

    // --- Редактор ----------------------------------------------------------------------
    function ensureShape() {
        if (!Array.isArray(draft.langs) || !draft.langs.length) draft.langs = ['bg', 'en'];
        SECTIONS.forEach(sec => {
            if (sec.key === 'general') {
                draft.brand = draft.brand || {};
                draft.seo = draft.seo || {};
                return;
            }
            if (!draft[sec.key] || typeof draft[sec.key] !== 'object') draft[sec.key] = sec.toggle ? { on: false } : {};
            sec.fields.forEach(f => {
                if (f.type === 'list' && !Array.isArray(draft[sec.key][f.path])) draft[sec.key][f.path] = [];
            });
        });
    }

    function renderEditor() {
        ensureShape();
        const langs = draft.langs.filter(l => LANG_NAMES[l]);
        if (!langs.includes(editLang)) editLang = langs[0] || 'bg';
        $('editLang').innerHTML = langs.map(l => `<button type="button" data-edit-lang="${l}" class="${l === editLang ? 'active' : ''}">${l.toUpperCase()}</button>`).join('');

        const nav = $('sideNav');
        const host = $('sections');
        nav.innerHTML = '';
        host.innerHTML = '';

        SECTIONS.forEach(sec => {
            const target = sec.key === 'general' ? draft : draft[sec.key];
            const enabled = !sec.toggle || target.on !== false;

            const link = document.createElement('a');
            link.href = `#sec-${sec.key}`;
            link.dataset.sec = sec.key;
            link.innerHTML = `<span>${sec.icon} ${esc(sec.title)}</span>${sec.toggle && !enabled ? '<span class="off">скрита</span>' : ''}`;
            nav.appendChild(link);

            const box = document.createElement('div');
            box.className = `sec${enabled ? '' : ' disabled'}`;
            box.id = `sec-${sec.key}`;
            box.innerHTML = `
                <div class="sec-head">
                    <div>
                        <h2>${sec.icon} ${esc(sec.title)}</h2>
                        ${sec.desc ? `<p>${esc(sec.desc)}</p>` : ''}
                    </div>
                    ${sec.toggle ? `<label class="switch"><input type="checkbox"${enabled ? ' checked' : ''}> Показвай</label>` : ''}
                </div>
                <div class="sec-body"></div>`;
            if (sec.toggle) {
                box.querySelector('.switch input').addEventListener('change', (e) => {
                    target.on = e.target.checked;
                    box.classList.toggle('disabled', !e.target.checked);
                    link.querySelector('.off')?.remove();
                    if (!e.target.checked) link.insertAdjacentHTML('beforeend', '<span class="off">скрита</span>');
                    setDirty(true);
                });
            }
            box.querySelector('.sec-body').appendChild(renderFields(sec.fields, target));
            host.appendChild(box);
        });
    }

    function renderFields(fields, obj) {
        const grid = document.createElement('div');
        grid.className = 'grid';
        fields.forEach(f => grid.appendChild(renderField(f, obj)));
        return grid;
    }

    function fieldShell(f, extraLabel = '') {
        const wrap = document.createElement('div');
        wrap.className = `field${f.full || f.type === 'list' || f.type === 'gallery' ? ' full' : ''}`;
        const id = 'f' + Math.random().toString(36).slice(2, 9);
        wrap.innerHTML = `<label for="${id}">${esc(f.label)}${extraLabel}</label>`;
        return { wrap, id };
    }

    function hint(wrap, text) {
        if (!text) return;
        const h = document.createElement('div');
        h.className = 'hint';
        h.textContent = text;
        wrap.appendChild(h);
    }

    function renderField(f, obj) {
        switch (f.type) {
            case 'text': case 'url': case 'tel': return textField(f, obj);
            case 'i18n': case 'i18n-area': return i18nField(f, obj);
            case 'image': return imageField(f, obj, false);
            case 'i18n-image': return imageField(f, obj, true);
            case 'gallery': return galleryField(f, obj);
            case 'bool': return boolField(f, obj);
            case 'icon': return iconField(f, obj);
            case 'list': return listField(f, obj);
            case 'title': return titleField(f);
            case 'langs': return langsField(f);
            case 'ical': return icalField(f);
        }
        return document.createElement('div');
    }

    function textField(f, obj) {
        const { wrap, id } = fieldShell(f);
        const input = document.createElement('input');
        input.type = f.type === 'url' ? 'url' : f.type === 'tel' ? 'tel' : 'text';
        input.id = id;
        input.value = getAt(obj, f.path) ?? '';
        if (f.type === 'url') input.placeholder = 'https://';
        input.addEventListener('input', () => {
            setAt(obj, f.path, input.value);
            setDirty(true);
            refreshListTitles();
        });
        wrap.appendChild(input);
        hint(wrap, f.hint);
        return wrap;
    }

    function i18nField(f, obj) {
        const { wrap, id } = fieldShell(f, ` <span class="lng">${editLang.toUpperCase()}</span>`);
        let val = getAt(obj, f.path);
        if (typeof val === 'string') val = { bg: val, en: '' };
        if (!val || typeof val !== 'object') val = { bg: '', en: '' };
        setAt(obj, f.path, val);

        const input = document.createElement(f.type === 'i18n-area' ? 'textarea' : 'input');
        if (input.tagName === 'INPUT') input.type = 'text';
        if (f.tall) input.classList.add('tall');
        input.id = id;
        input.value = val[editLang] ?? '';
        const other = Object.keys(LANG_NAMES).find(l => l !== editLang);
        const fb = document.createElement('div');
        fb.className = 'fallback';
        const updateFallback = () => {
            const show = draft.langs.includes(editLang) && editLang !== 'bg' && !input.value.trim() && (val.bg || '').trim();
            fb.textContent = show ? `Празно — гостите ще видят българския текст.` : '';
            fb.classList.toggle('hidden', !show);
        };
        input.addEventListener('input', () => {
            val[editLang] = input.value;
            setDirty(true);
            updateFallback();
            refreshListTitles();
        });
        if (other && (val[other] || '').trim()) input.placeholder = val[other];
        wrap.appendChild(input);
        hint(wrap, f.hint);
        wrap.appendChild(fb);
        updateFallback();
        return wrap;
    }

    function imageField(f, obj, perLang) {
        const { wrap } = fieldShell(f, perLang ? ` <span class="lng">${editLang.toUpperCase()}</span>` : '');
        const read = () => {
            const v = getAt(obj, f.path);
            if (!perLang) return typeof v === 'string' ? v : '';
            return v && typeof v === 'object' ? (v[editLang] || '') : (typeof v === 'string' ? v : '');
        };
        const write = (url) => {
            if (!perLang) return setAt(obj, f.path, url);
            let v = getAt(obj, f.path);
            if (!v || typeof v !== 'object') v = { bg: typeof v === 'string' ? v : '', en: typeof v === 'string' ? v : '' };
            v[editLang] = url;
            setAt(obj, f.path, v);
        };

        const row = document.createElement('div');
        row.className = 'img-field';
        row.innerHTML = `
            <div class="img-thumb"></div>
            <div>
                <div class="img-actions">
                    <button type="button" class="btn btn-sm" data-act="upload">⬆ Качи снимка</button>
                    <button type="button" class="btn btn-sm btn-danger" data-act="clear">Премахни</button>
                </div>
                <div class="img-progress hidden"></div>
            </div>`;
        const thumb = row.querySelector('.img-thumb');
        const progress = row.querySelector('.img-progress');
        const paint = () => {
            const url = read();
            thumb.innerHTML = url ? `<img src="${esc(url)}" alt="">` : 'няма';
            row.querySelector('[data-act=clear]').classList.toggle('hidden', !url);
        };
        row.querySelector('[data-act=upload]').addEventListener('click', () => {
            pickImage(async (file) => {
                progress.classList.remove('hidden');
                try {
                    const url = await uploadImage(file, (msg) => { progress.textContent = msg; });
                    write(url);
                    setDirty(true);
                    paint();
                    progress.textContent = 'Готово ✓';
                    setTimeout(() => progress.classList.add('hidden'), 1500);
                } catch (e) {
                    progress.classList.add('hidden');
                    toast(e.message || 'Снимката не се качи', true);
                }
            });
        });
        row.querySelector('[data-act=clear]').addEventListener('click', () => {
            write('');
            setDirty(true);
            paint();
        });
        paint();
        wrap.appendChild(row);
        hint(wrap, f.hint);
        return wrap;
    }

    function galleryField(f, obj) {
        const { wrap } = fieldShell(f);
        if (!Array.isArray(getAt(obj, f.path))) setAt(obj, f.path, []);
        const list = document.createElement('div');
        list.className = 'gallery-list';
        const paint = () => {
            const arr = getAt(obj, f.path);
            list.innerHTML = arr.map((u, i) => `<div class="gallery-item"><img src="${esc(u)}" alt=""><button type="button" data-rm="${i}" aria-label="Премахни">✕</button></div>`).join('')
                + '<button type="button" class="gallery-add" aria-label="Добави снимка">+</button>';
        };
        list.addEventListener('click', (e) => {
            const rm = e.target.closest('[data-rm]');
            if (rm) {
                getAt(obj, f.path).splice(+rm.dataset.rm, 1);
                setDirty(true);
                return paint();
            }
            if (e.target.closest('.gallery-add')) {
                pickImage(async (file) => {
                    toast('Качване…');
                    try {
                        getAt(obj, f.path).push(await uploadImage(file));
                        setDirty(true);
                        paint();
                        toast('Снимката е добавена ✓');
                    } catch (err) {
                        toast(err.message || 'Снимката не се качи', true);
                    }
                }, true);
            }
        });
        paint();
        wrap.appendChild(list);
        hint(wrap, f.hint);
        return wrap;
    }

    function boolField(f, obj) {
        const wrap = document.createElement('div');
        wrap.className = 'field';
        wrap.style.justifyContent = 'center';
        const label = document.createElement('label');
        label.className = 'check';
        label.innerHTML = `<input type="checkbox"${getAt(obj, f.path) ? ' checked' : ''}> ${esc(f.label)}`;
        label.querySelector('input').addEventListener('change', (e) => {
            setAt(obj, f.path, e.target.checked);
            setDirty(true);
        });
        wrap.appendChild(label);
        return wrap;
    }

    function iconField(f, obj) {
        const { wrap, id } = fieldShell(f);
        const sel = document.createElement('select');
        sel.id = id;
        const val = getAt(obj, f.path) || 'check-circle-2';
        const known = RULE_ICONS.some(([k]) => k === val);
        sel.innerHTML = (known ? '' : `<option value="${esc(val)}">${esc(val)}</option>`)
            + RULE_ICONS.map(([k, name]) => `<option value="${k}"${k === val ? ' selected' : ''}>${esc(name)}</option>`).join('');
        sel.addEventListener('change', () => { setAt(obj, f.path, sel.value); setDirty(true); });
        wrap.appendChild(sel);
        return wrap;
    }

    function itemTitle(f, item, i) {
        const v = getAt(item, f.itemTitle);
        const text = typeof v === 'string' ? v : (v && (v[editLang] || v.bg || v.en)) || '';
        return text.trim() || `${f.label} №${i + 1}`;
    }

    function listField(f, obj) {
        const wrap = document.createElement('div');
        wrap.className = 'field full';
        wrap.innerHTML = `<div class="${f.compact ? 'sub-list-title' : 'field-label'}">${esc(f.label)}</div>`;
        const list = document.createElement('div');
        list.className = 'list';
        const arr = () => getAt(obj, f.path);

        const paint = () => {
            list.innerHTML = '';
            arr().forEach((item, i) => {
                const box = document.createElement('div');
                box.className = `list-item${expanded.has(item) ? '' : ' collapsed'}`;
                box.innerHTML = `
                    <div class="list-item-head">
                        <span class="num">${i + 1}</span>
                        <span class="ttl" data-list-title></span>
                        <span class="tools">
                            <button type="button" class="icon-btn" data-mv="-1" title="Нагоре"${i === 0 ? ' disabled' : ''}>↑</button>
                            <button type="button" class="icon-btn" data-mv="1" title="Надолу"${i === arr().length - 1 ? ' disabled' : ''}>↓</button>
                            <button type="button" class="icon-btn del" data-del title="Изтрий">✕</button>
                        </span>
                    </div>
                    <div class="list-item-body"></div>`;
                const ttl = box.querySelector('[data-list-title]');
                ttl.textContent = itemTitle(f, item, i);
                ttl._refresh = () => { ttl.textContent = itemTitle(f, item, i); };
                box.querySelector('.list-item-body').appendChild(renderFields(f.fields, item));
                box.querySelector('.list-item-head').addEventListener('click', (e) => {
                    const mv = e.target.closest('[data-mv]');
                    if (mv) {
                        e.stopPropagation();
                        const j = i + +mv.dataset.mv;
                        const a = arr();
                        [a[i], a[j]] = [a[j], a[i]];
                        setDirty(true);
                        return paint();
                    }
                    if (e.target.closest('[data-del]')) {
                        e.stopPropagation();
                        if (!confirm(`Да изтрия „${itemTitle(f, item, i)}“?`)) return;
                        arr().splice(i, 1);
                        setDirty(true);
                        return paint();
                    }
                    box.classList.toggle('collapsed');
                    if (box.classList.contains('collapsed')) expanded.delete(item); else expanded.add(item);
                });
                list.appendChild(box);
            });
            const add = document.createElement('button');
            add.type = 'button';
            add.className = 'btn btn-sm list-add';
            add.textContent = f.add;
            add.addEventListener('click', () => {
                const item = f.create();
                arr().push(item);
                expanded.add(item);
                setDirty(true);
                paint();
            });
            list.appendChild(add);
        };
        paint();
        wrap.appendChild(list);
        return wrap;
    }

    function refreshListTitles() {
        document.querySelectorAll('[data-list-title]').forEach(el => el._refresh && el._refresh());
    }

    function titleField(f) {
        const { wrap, id } = fieldShell(f);
        const input = document.createElement('input');
        input.type = 'text';
        input.id = id;
        input.maxLength = 200;
        input.value = draftTitle;
        input.addEventListener('input', () => { draftTitle = input.value; setDirty(true); });
        wrap.appendChild(input);
        return wrap;
    }

    function langsField(f) {
        const wrap = document.createElement('div');
        wrap.className = 'field full';
        wrap.innerHTML = `<div class="field-label">${esc(f.label)}</div>`;
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.gap = '1.25rem';
        Object.entries(LANG_NAMES).forEach(([code, name]) => {
            const label = document.createElement('label');
            label.className = 'check';
            label.innerHTML = `<input type="checkbox"${draft.langs.includes(code) ? ' checked' : ''}> ${name}`;
            label.querySelector('input').addEventListener('change', (e) => {
                const next = Object.keys(LANG_NAMES).filter(l => l === code ? e.target.checked : draft.langs.includes(l));
                if (!next.length) {
                    e.target.checked = true;
                    return toast('Трябва да остане поне един език', true);
                }
                draft.langs = next;
                setDirty(true);
                renderEditor();
            });
            row.appendChild(label);
        });
        wrap.appendChild(row);
        hint(wrap, 'С два езика гостът превключва BG / EN горе вдясно.');
        return wrap;
    }

    function icalField(f) {
        const { wrap, id } = fieldShell(f);
        const input = document.createElement('input');
        input.type = 'url';
        input.id = id;
        input.placeholder = 'https://www.airbnb.com/calendar/ical/….ics?s=…';
        input.value = draftIcal;
        input.addEventListener('input', () => { draftIcal = input.value.trim(); setDirty(true); });
        wrap.appendChild(input);
        hint(wrap, 'Airbnb → Календар → Наличност → Свързване на календари → Експортиране на календар. Линкът остава таен: гостите виждат само заетите дати. Без него календарът не се показва.');
        return wrap;
    }

    // --- Снимки ----------------------------------------------------------------------
    function pickImage(onFile, multiple = false) {
        const picker = $('filePicker');
        picker.value = '';
        picker.multiple = multiple;
        picker.onchange = () => Array.from(picker.files || []).forEach(onFile);
        picker.click();
    }

    async function loadImage(file) {
        if (window.createImageBitmap) {
            try { return await createImageBitmap(file, { imageOrientation: 'from-image' }); } catch (e) { /* надолу */ }
        }
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('Този формат снимка не се поддържа. Опитайте с JPG или PNG.'));
            img.src = URL.createObjectURL(file);
        });
    }

    // Смалява до 1920 px по дългата страна и кодира в WebP (JPEG за стар Safari)
    async function encodeImage(file) {
        if (file.type === 'image/svg+xml' || file.type === 'image/gif') {
            if (file.size > 8 * 1024 * 1024) throw new Error('Файлът е над 8 MB.');
            return { blob: file, ext: file.type === 'image/gif' ? 'gif' : 'svg' };
        }
        if (file.size > 40 * 1024 * 1024) throw new Error('Снимката е над 40 MB.');
        const src = await loadImage(file);
        const sw = src.naturalWidth || src.width;
        const sh = src.naturalHeight || src.height;
        const scale = Math.min(1, 1920 / Math.max(sw, sh));
        const tw = Math.max(1, Math.round(sw * scale));
        const th = Math.max(1, Math.round(sh * scale));
        let cur = src, cw = sw, ch = sh;
        while (cw / 2 > tw) {
            const c = document.createElement('canvas');
            c.width = Math.round(cw / 2); c.height = Math.round(ch / 2);
            const x = c.getContext('2d');
            x.imageSmoothingQuality = 'high';
            x.drawImage(cur, 0, 0, c.width, c.height);
            cur = c; cw = c.width; ch = c.height;
        }
        const out = document.createElement('canvas');
        out.width = tw; out.height = th;
        const ctx = out.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(cur, 0, 0, tw, th);
        if (src.close) src.close();
        let blob = await new Promise(r => out.toBlob(r, 'image/webp', 0.82));
        if (blob && blob.type === 'image/webp') return { blob, ext: 'webp' };
        // JPEG няма прозрачност — бял фон отдолу
        const flat = document.createElement('canvas');
        flat.width = tw; flat.height = th;
        const fx = flat.getContext('2d');
        fx.fillStyle = '#ffffff';
        fx.fillRect(0, 0, tw, th);
        fx.drawImage(out, 0, 0);
        blob = await new Promise(r => flat.toBlob(r, 'image/jpeg', 0.86));
        if (!blob) throw new Error('Снимката не можа да се обработи.');
        return { blob, ext: 'jpg' };
    }

    async function uploadImage(file, onStep = () => {}) {
        if (!file.type.startsWith('image/')) throw new Error('Изберете снимка.');
        pendingUploads++;
        try {
            onStep('Оптимизиране…');
            const { blob, ext } = await encodeImage(file);
            onStep('Качване…');
            const path = `${current.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
            const bucket = db.storage.from('guide-media');
            const { error } = await bucket.upload(path, blob, {
                contentType: blob.type || `image/${ext}`, cacheControl: '31536000', upsert: false
            });
            if (error) throw new Error('Качването не успя: ' + error.message);
            return bucket.getPublicUrl(path).data.publicUrl;
        } finally {
            pendingUploads--;
        }
    }

    // --- Запис ----------------------------------------------------------------------
    function setDirty(v) {
        dirty = v;
        $('saveBar').classList.toggle('show', v);
        $('saveMsg').innerHTML = '<strong>Незапазени промени</strong>';
    }

    async function save() {
        if (!dirty || !current) return;
        if (pendingUploads > 0) return toast('Изчакайте снимките да се качат', true);
        const btn = $('saveBtn');
        btn.disabled = true;
        btn.textContent = 'Записване…';
        try {
            const { data, error } = await db.rpc('save_guide', {
                p_id: current.id,
                p_title: draftTitle,
                p_content: draft,
                p_ical_url: draftIcal,
                p_expected_updated_at: current.updated_at
            });
            if (error) throw error;
            current.updated_at = data;
            current.content = clone(draft);
            current.title = draftTitle;
            current.ical_url = draftIcal;
            const listed = guides.find(g => g.id === current.id);
            if (listed) listed.title = draftTitle;
            renderPicker();
            $('guidePicker').value = current.id;
            renderHead();
            setDirty(false);
            toast(current.is_published ? 'Запазено ✓ Гостите вече виждат промените.' : 'Запазено ✓');
        } catch (e) {
            toast(e.message || 'Записът не успя', true);
        } finally {
            btn.disabled = false;
            btn.textContent = 'Запази';
        }
    }

    function discard() {
        if (!confirm('Да откажа всички незапазени промени?')) return;
        draft = clone(current.content || {});
        draftTitle = current.title || '';
        draftIcal = current.ical_url || '';
        renderEditor();
        setDirty(false);
    }

    // --- Отзиви ---------------------------------------------------------------------
    async function loadReviews() {
        const { data, error } = await db.rpc('get_guide_reviews', { p_id: current.id });
        reviews = error ? [] : (data || []);
        renderReviews();
    }

    function renderReviews() {
        const unread = reviews.filter(r => !r.is_read).length;
        const badge = $('reviewsCount');
        badge.textContent = unread;
        badge.classList.toggle('hidden', !unread);

        const rated = reviews.filter(r => r.rating);
        $('statCount').textContent = reviews.length;
        $('statAvg').textContent = rated.length ? (rated.reduce((s, r) => s + r.rating, 0) / rated.length).toFixed(2) + ' ★' : '—';
        const monthAgo = Date.now() - 30 * 86400000;
        $('statMonth').textContent = reviews.filter(r => new Date(r.created_at).getTime() > monthAgo).length;

        const list = $('reviewsList');
        if (!reviews.length) {
            list.innerHTML = '<div class="empty">Още няма отзиви. Те идват от формата „Вашето мнение е важно“ в наръчника.</div>';
            return;
        }
        const fmt = new Intl.DateTimeFormat('bg-BG', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        list.innerHTML = reviews.map(r => `
            <article class="review${r.is_read && !r._new ? '' : ' unread'}">
                <div class="review-head">
                    <span class="stars" title="${r.rating ? r.rating + ' от 5' : 'Без оценка'}">${r.rating ? '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating) : 'без оценка'}</span>
                    <span class="who">${esc(r.guest_name)}</span>
                    <span class="when">${esc(fmt.format(new Date(r.created_at)))}${r.lang ? ' · ' + esc(r.lang.toUpperCase()) : ''}</span>
                    ${r.is_read && !r._new ? '' : '<span class="new">НОВ</span>'}
                    <button type="button" class="btn btn-sm btn-danger del" data-del-review="${r.id}">Изтрий</button>
                </div>
                <p>${esc(r.comment)}</p>
                ${r.improvement ? `<div class="imp"><b>Какво да подобрим</b>${esc(r.improvement)}</div>` : ''}
            </article>`).join('');
    }

    async function markReviewsRead() {
        if (!current || !reviews.some(r => !r.is_read)) return;
        const { error } = await db.rpc('mark_guide_reviews_read', { p_id: current.id });
        if (error) return;
        // Значката „НОВ“ остава до следващото отваряне, за да се вижда кои са нови
        reviews.forEach(r => {
            if (!r.is_read) { r._new = true; r.is_read = true; }
        });
        $('reviewsCount').classList.add('hidden');
    }

    async function deleteReview(id) {
        if (!confirm('Да изтрия този отзив завинаги?')) return;
        const { error } = await db.rpc('delete_guide_review', { p_review_id: id });
        if (error) return toast(error.message, true);
        reviews = reviews.filter(r => r.id !== id);
        renderReviews();
        toast('Отзивът е изтрит');
    }

    // --- Линк и QR -------------------------------------------------------------------
    function renderShare() {
        $('shareUrl').value = publicUrl(current);
        $('openUrl').href = guideUrl(current);
        $('openUrlEn').href = guideUrl(current, 'en');
        $('qrBox').dataset.url = '';
    }

    function renderQr() {
        const box = $('qrBox');
        const url = publicUrl(current);
        if (box.dataset.url === url || !window.QRCode) return;
        box.innerHTML = '';
        new window.QRCode(box, { text: url, width: 600, height: 600, correctLevel: window.QRCode.CorrectLevel.M });
        box.dataset.url = url;
    }

    function downloadQr() {
        const canvas = $('qrBox').querySelector('canvas');
        if (!canvas) return;
        const a = document.createElement('a');
        a.href = canvas.toDataURL('image/png');
        a.download = `qr-${current.slug}.png`;
        a.click();
    }

    // --- Акаунт ---------------------------------------------------------------------
    function note(id, msg, ok) {
        const el = $(id);
        el.textContent = msg;
        el.className = `note ${ok ? 'ok' : 'err'}`;
    }

    async function changePassword(e) {
        e.preventDefault();
        const p1 = $('pw1').value;
        const p2 = $('pw2').value;
        if (p1.length < 8) return note('pwNote', 'Паролата трябва да е поне 8 знака.', false);
        if (p1 !== p2) return note('pwNote', 'Паролите не съвпадат.', false);
        const { error } = await db.auth.updateUser({ password: p1 });
        if (error) return note('pwNote', 'Паролата не е сменена: ' + error.message, false);
        $('pwForm').reset();
        note('pwNote', 'Паролата е сменена ✓', true);
    }

    async function changeEmail(e) {
        e.preventDefault();
        const email = $('newEmail').value.trim();
        const { error } = await db.auth.updateUser({ email }, { emailRedirectTo: `${SITE}/login.html` });
        if (error) return note('emailNote', 'Имейлът не е сменен: ' + error.message, false);
        $('emailForm').reset();
        note('emailNote', `Изпратихме писмо до ${email}. Имейлът се сменя, след като потвърдите от него.`, true);
    }

    // --- Събития ---------------------------------------------------------------------
    function bindStatic() {
        document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
            history.replaceState(null, '', `#tab=${t.dataset.tab}`);
            showTab(t.dataset.tab);
        }));
        $('editLang').addEventListener('click', (e) => {
            const b = e.target.closest('[data-edit-lang]');
            if (!b || b.dataset.editLang === editLang) return;
            editLang = b.dataset.editLang;
            const y = window.scrollY;
            renderEditor();
            window.scrollTo(0, y);
        });
        $('guidePicker').addEventListener('change', async (e) => {
            if (dirty && !confirm('Имате незапазени промени. Да ги откажа?')) {
                e.target.value = current.id;
                return;
            }
            await openGuide(e.target.value);
        });
        $('saveBtn').addEventListener('click', save);
        $('discardBtn').addEventListener('click', discard);
        $('reviewsList').addEventListener('click', (e) => {
            const b = e.target.closest('[data-del-review]');
            if (b) deleteReview(+b.dataset.delReview);
        });
        $('copyUrl').addEventListener('click', async () => {
            try { await navigator.clipboard.writeText($('shareUrl').value); toast('Линкът е копиран ✓'); }
            catch (err) { $('shareUrl').select(); }
        });
        $('qrDownload').addEventListener('click', downloadQr);
        $('pwForm').addEventListener('submit', changePassword);
        $('emailForm').addEventListener('submit', changeEmail);
        $('logoutBtn').addEventListener('click', async () => {
            if (dirty && !confirm('Имате незапазени промени. Да изляза без запис?')) return;
            dirty = false;
            await db.auth.signOut();
            location.href = 'login.html';
        });
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
                e.preventDefault();
                save();
            }
        });
        window.addEventListener('beforeunload', (e) => {
            if (!dirty) return;
            e.preventDefault();
            e.returnValue = '';
        });

        // Активна секция в лявото меню
        if ('IntersectionObserver' in window) {
            const spy = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    document.querySelectorAll('.side-nav a').forEach(a => a.classList.toggle('active', a.dataset.sec === entry.target.id.slice(4)));
                });
            }, { rootMargin: '-30% 0px -60% 0px' });
            new MutationObserver(() => document.querySelectorAll('.sec').forEach(s => spy.observe(s)))
                .observe($('sections'), { childList: true });
        }
    }
})();

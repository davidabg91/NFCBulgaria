/* =====================================================================
 * NFC Bulgaria — коледен режим
 * =====================================================================
 * Пуска се сам всяка година на 10 декември и спира след 7 януари
 * (7-и включително). Извън този период файлът не прави нищо.
 *
 * Какво добавя:
 *   • реалистичен сняг на няколко дълбочини (canvas, без библиотеки)
 *   • коледна шапка върху „NFC" в заглавието (на страниците без такова
 *     заглавие — малка шапка върху „NFC" в логото)
 *   • дискретен поздрав над заглавието на началната страница
 *   • бутонче долу вляво за спиране/пускане на снега (помни избора)
 *
 * Включване: <script src="xmas.js"></script> преди </body>.
 *
 * Преглед извън сезона:  добавете ?xmas=1 към адреса.
 * Принудително изключване: ?xmas=0
 * ===================================================================== */
(function () {
  'use strict';

  // --- период ---------------------------------------------------------
  var START_MONTH = 12, START_DAY = 10;   // от 10.12
  var END_MONTH   = 1,  END_DAY   = 7;    // до 07.01 включително

  function inSeason(d) {
    var m = d.getMonth() + 1, day = d.getDate();
    return (m === START_MONTH && day >= START_DAY) ||
           (m === END_MONTH && day <= END_DAY);
  }

  var forced = (/[?&]xmas=([01])(?:&|#|$)/.exec(location.search) || [])[1];
  if (forced === '0') return;
  var today = new Date();
  if (forced !== '1' && !inSeason(today)) return;
  if (window.__nfcXmas) return;
  window.__nfcXmas = true;

  var NEW_YEAR = today.getMonth() === 0;           // 1–7 януари
  var STORE = 'nfcXmasSnow';
  var reduceMotion = !!(window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Текстовете се превеждат тук, а не през i18n-data.js, за да не се
  // налага речникът да се пипа заради сезонна украса.
  var TXT = {
    bg: { greet: NEW_YEAR ? 'Честита Нова година' : 'Весели празници',
          off: 'Спри снега', on: 'Пусни снега' },
    en: { greet: NEW_YEAR ? 'Happy New Year' : 'Happy Holidays',
          off: 'Stop the snow', on: 'Let it snow' },
    ro: { greet: NEW_YEAR ? 'Un An Nou fericit' : 'Sărbători fericite',
          off: 'Oprește ninsoarea', on: 'Pornește ninsoarea' }
  };
  function tx(key) {
    var l = (window.I18N && window.I18N.lang) || 'bg';
    return (TXT[l] || TXT.bg)[key];
  }

  // --- стилове --------------------------------------------------------
  var css =
    '#xmas-snow{position:fixed;inset:0;width:100%;height:100%;z-index:900;' +
      'pointer-events:none;opacity:0;transition:opacity 1.4s ease}' +
    '#xmas-snow.is-on{opacity:1}' +

    '.xmas-hat-host{position:relative}' +
    '.xmas-hat{position:absolute;left:1.2em;top:-.52em;width:1.15em;height:auto;' +
      'overflow:visible;pointer-events:none;' +
      'transform-origin:45% 88%;' +
      'animation:xmas-hat-in 1s cubic-bezier(.22,1.35,.36,1) .35s both}' +
    '.xmas-hat--logo{left:.45em;top:-.31em;width:.95em;animation-delay:.2s}' +
    // .logo span е зелен (за „Bulgaria“) — думата NFC остава както е била
    '.logo span.xmas-hat-host{color:inherit;font-weight:inherit}' +
    '@keyframes xmas-hat-in{0%{opacity:0;transform:translateY(-.7em) rotate(-14deg)}' +
      '60%{opacity:1}100%{opacity:1;transform:none}}' +
    '.xmas-hat .xh-tip{transform-box:view-box;transform-origin:166px 84px;' +
      'animation:xmas-hat-sway 5.5s ease-in-out 1.6s infinite}' +
    '@keyframes xmas-hat-sway{0%,100%{transform:rotate(0)}50%{transform:rotate(3.2deg)}}' +

    // навалял сняг върху бутоните в героя
    '.xmas-capped{position:relative}' +
    '.xmas-cap{position:absolute;z-index:3;pointer-events:none;overflow:visible;' +
      'transition:transform .4s cubic-bezier(.175,.885,.32,1.275);' +
      'animation:xmas-cap-in 1.1s ease .5s both}' +
    // бутонът се повдига и уголемява при посочване — снегът върви с него
    '.xmas-capped a:hover+.xmas-cap,.xmas-capped button:hover+.xmas-cap{' +
      'transform:translateY(-5px) scale(1.05)}' +
    '@keyframes xmas-cap-in{from{opacity:0}to{opacity:1}}' +
    '.xmas-cap .xc-spark{transform-box:fill-box;transform-origin:center;opacity:0;' +
      'animation:xmas-glint 4.6s ease-in-out infinite}' +
    '@keyframes xmas-glint{0%,62%,100%{opacity:0;transform:scale(.3) rotate(0)}' +
      '76%{opacity:1;transform:scale(1) rotate(45deg)}}' +

    '.xmas-pill{display:inline-flex;align-items:center;gap:.55rem;' +
      'padding:.38rem .95rem .38rem .7rem;margin-bottom:1.5rem;border-radius:999px;' +
      'font-family:var(--font-mono,monospace);font-size:.72rem;font-weight:700;' +
      'letter-spacing:.16em;text-transform:uppercase;line-height:1.2;color:#eaf4ff;' +
      'background:linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.03));' +
      'border:1px solid rgba(255,255,255,.18);' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 8px 26px rgba(0,0,0,.22);' +
      '-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);' +
      'animation:xmas-fade .9s ease .15s both}' +
    '.xmas-pill svg{width:1.05rem;height:1.05rem;flex:none;color:#bfe9ff;' +
      'filter:drop-shadow(0 0 5px rgba(150,220,255,.75));' +
      'animation:xmas-spin 16s linear infinite}' +
    '@keyframes xmas-spin{to{transform:rotate(360deg)}}' +
    '@keyframes xmas-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}' +

    '.xmas-toggle{position:fixed;left:18px;bottom:18px;z-index:950;width:42px;height:42px;' +
      'display:grid;place-items:center;padding:0;border-radius:50%;cursor:pointer;' +
      'color:#dff3ff;background:rgba(15,23,42,.72);' +
      'border:1px solid rgba(255,255,255,.16);' +
      'box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 8px 24px rgba(0,0,0,.35);' +
      '-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);' +
      'transition:transform .25s ease,border-color .25s ease,color .25s ease,opacity .25s ease;' +
      'animation:xmas-fade .8s ease 1s both}' +
    '.xmas-toggle:hover{transform:scale(1.08);border-color:rgba(190,233,255,.55);color:#fff}' +
    '.xmas-toggle:focus-visible{outline:2px solid #bfe9ff;outline-offset:3px}' +
    '.xmas-toggle svg{width:20px;height:20px;transition:transform .5s ease}' +
    '.xmas-toggle:hover svg{transform:rotate(60deg)}' +
    '.xmas-toggle[aria-pressed="false"]{color:#7f8da3}' +
    '.xmas-toggle .xt-slash{opacity:0;transition:opacity .2s ease}' +
    '.xmas-toggle[aria-pressed="false"] .xt-slash{opacity:1}' +

    '@media (max-width:700px){.xmas-toggle{left:12px;bottom:12px;width:38px;height:38px}' +
      '.xmas-pill{font-size:.66rem}}' +
    '@media (prefers-reduced-motion:reduce){.xmas-hat,.xmas-hat .xh-tip,.xmas-pill,' +
      '.xmas-pill svg,.xmas-toggle,.xmas-cap{animation:none}' +
      '.xmas-cap .xc-spark{animation:none;opacity:.8}}' +
    '@media print{#xmas-snow,.xmas-hat,.xmas-pill,.xmas-toggle,.xmas-cap{display:none!important}}';

  var style = document.createElement('style');
  style.id = 'xmas-style';
  style.textContent = css;
  document.head.appendChild(style);

  // --- шапката --------------------------------------------------------
  var hatSeq = 0;
  function hatSVG() {
    var u = 'xh' + (++hatSeq) + '-';
    var BODY = 'M46,148 C43,98 76,38 128,29 C168,22 201,58 212,110 ' +
               'C198,90 181,80 166,84 C171,106 175,128 177,148 Q110,138 46,148 Z';
    return '' +
    '<svg class="xmas-hat" viewBox="0 0 240 200" aria-hidden="true" focusable="false" ' +
      'xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
      '<linearGradient id="' + u + 'red" x1="0.1" y1="0.05" x2="0.9" y2="0.95">' +
        '<stop offset="0" stop-color="#ff4a52"/><stop offset=".42" stop-color="#d81927"/>' +
        '<stop offset="1" stop-color="#7d0a15"/></linearGradient>' +
      '<radialGradient id="' + u + 'sheen" cx="92" cy="72" r="62" gradientUnits="userSpaceOnUse">' +
        '<stop offset="0" stop-color="#ffb0a6" stop-opacity=".7"/>' +
        '<stop offset="1" stop-color="#ff5a5a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="' + u + 'fur" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#f4f8fd"/>' +
        '<stop offset="1" stop-color="#c3cfe2"/></linearGradient>' +
      '<radialGradient id="' + u + 'pom" cx=".38" cy=".3" r=".8">' +
        '<stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#eef3fa"/>' +
        '<stop offset="1" stop-color="#b9c6dc"/></radialGradient>' +
      // пухкав ръб: шумът размества контура на бялата кожа
      '<filter id="' + u + 'fluff" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="200">' +
        '<feTurbulence type="fractalNoise" baseFrequency=".34" numOctaves="3" seed="7" result="n"/>' +
        '<feDisplacementMap in="SourceGraphic" in2="n" scale="15" ' +
          'xChannelSelector="R" yChannelSelector="G" result="d"/>' +
        '<feGaussianBlur in="d" stdDeviation=".5"/>' +
      '</filter>' +
      // фина кадифена текстура върху червеното
      '<filter id="' + u + 'velvet" x="0" y="0" width="100%" height="100%">' +
        '<feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="11" result="n"/>' +
        '<feColorMatrix in="n" type="matrix" ' +
          'values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 .62" result="g"/>' +
        '<feComposite in="g" in2="SourceGraphic" operator="in"/>' +
      '</filter>' +
      '<filter id="' + u + 'b3" x="-30%" y="-30%" width="160%" height="160%">' +
        '<feGaussianBlur stdDeviation="3.2"/></filter>' +
      '<filter id="' + u + 'b6" x="-40%" y="-60%" width="180%" height="220%">' +
        '<feGaussianBlur stdDeviation="6"/></filter>' +
      '<clipPath id="' + u + 'clip"><path d="' + BODY + '"/></clipPath>' +
    '</defs>' +

    // мека сянка върху буквата
    '<ellipse cx="111" cy="176" rx="80" ry="7" fill="#020617" opacity=".55" filter="url(#' + u + 'b6)"/>' +

    // червеното тяло
    '<path d="' + BODY + '" fill="url(#' + u + 'red)"/>' +
    '<g clip-path="url(#' + u + 'clip)">' +
      '<rect x="30" y="10" width="200" height="150" fill="url(#' + u + 'sheen)"/>' +
      // тъмна страна вдясно и долу
      '<path d="M150,30 C196,48 214,96 214,120 L182,150 C180,112 172,70 150,30 Z" ' +
        'fill="#5c0610" opacity=".42" filter="url(#' + u + 'b6)"/>' +
      // гънката, където върхът се прегъва
      '<path d="M168,86 C154,68 138,58 116,56" fill="none" stroke="#4a040c" ' +
        'stroke-width="9" stroke-linecap="round" opacity=".55" filter="url(#' + u + 'b3)"/>' +
      '<path d="M160,72 C146,58 132,52 116,50" fill="none" stroke="#ff8f88" ' +
        'stroke-width="3.5" stroke-linecap="round" opacity=".45" filter="url(#' + u + 'b3)"/>' +
      // мека гънка по тялото
      '<path d="M84,134 C82,104 92,74 112,56" fill="none" stroke="#5c0610" ' +
        'stroke-width="7" stroke-linecap="round" opacity=".28" filter="url(#' + u + 'b3)"/>' +
      // сянка под кожата
      '<path d="M40,150 Q110,137 182,150" fill="none" stroke="#3d040b" ' +
        'stroke-width="20" opacity=".5" filter="url(#' + u + 'b6)"/>' +
      '<rect x="30" y="10" width="200" height="150" fill="#000" filter="url(#' + u + 'velvet)" opacity=".5"/>' +
    '</g>' +
    // светъл кант по левия ръб
    '<path d="M49,132 C50,96 78,46 124,33" fill="none" stroke="#ffd0c8" stroke-width="2.2" ' +
      'stroke-linecap="round" opacity=".5" filter="url(#' + u + 'b3)"/>' +

    // помпонът (леко се поклаща заедно с върха)
    '<g class="xh-tip">' +
      '<circle cx="213" cy="124" r="20" fill="#020617" opacity=".28" filter="url(#' + u + 'b6)"/>' +
      '<g filter="url(#' + u + 'fluff)">' +
        '<circle cx="212" cy="118" r="19.5" fill="url(#' + u + 'pom)"/>' +
      '</g>' +
    '</g>' +

    // бялата кожена лента
    '<g filter="url(#' + u + 'fluff)">' +
      '<path d="M40,152 Q110,140 182,152" fill="none" stroke="url(#' + u + 'fur)" ' +
        'stroke-width="30" stroke-linecap="round"/>' +
    '</g>' +
    '<path d="M38,147 Q110,133 184,147" fill="none" stroke="#ffffff" stroke-width="7" ' +
      'stroke-linecap="round" opacity=".55" filter="url(#' + u + 'b3)"/>' +
    '</svg>';
  }

  // Шапката стои върху буквата F. Мястото се мери от самия текст (Range),
  // за да е вярно и при резервен шрифт, и при всеки размер на заглавието.
  var HAT_LETTER = 'F';
  var BAND_CX = 0.458;              // център на бялата лента спрямо ширината на шапката
  var hats = [];

  function addHat(host, textNode, opt) {
    host.classList.add('xmas-hat-host');
    host.insertAdjacentHTML('beforeend', hatSVG());
    var el = host.lastElementChild;
    if (opt.cls) el.classList.add(opt.cls);
    hats.push({ host: host, node: textNode, el: el, w: opt.w, at: opt.at, logo: !!opt.cls });
  }

  function positionHats() {
    for (var i = 0; i < hats.length; i++) {
      var h = hats[i];
      var idx = h.node.nodeValue.indexOf(HAT_LETTER);
      if (idx < 0 || !document.createRange) continue;
      var range = document.createRange();
      range.setStart(h.node, idx);
      range.setEnd(h.node, idx + 1);
      var lr = range.getBoundingClientRect();
      var hr = h.host.getBoundingClientRect();
      var fs = parseFloat(getComputedStyle(h.host).fontSize) || 16;
      if (!lr.width) continue;
      var cx = (lr.left - hr.left + lr.width * h.at) / fs;   // в em
      h.el.style.left = (cx - BAND_CX * h.w).toFixed(3) + 'em';
      // шапката стърчи над заглавието → поздравът се отдръпва според размера му
      if (pillEl && !h.logo) pillEl.style.marginBottom = Math.round(Math.max(22, fs * 0.58 + 6)) + 'px';
    }
  }

  function placeHats() {
    // 1) заглавие с „NFC" в героя
    var spans = document.querySelectorAll('h1 .gradient-text');
    for (var i = 0; i < spans.length; i++) {
      var first = spans[i].firstChild;
      if (first && first.nodeType === 3 &&
          spans[i].textContent.replace(/\s+/g, '') === 'NFC') {
        addHat(spans[i], first, { w: 1.15, at: 0.53 });
        return;
      }
    }
    // 2) иначе — малка шапка върху „NFC" в логото горе
    var logo = document.querySelector('nav .logo');
    if (!logo) return;
    for (var n = logo.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && /NFC/.test(n.nodeValue)) {
        var word = document.createElement('span');
        word.textContent = n.nodeValue.trim();
        logo.replaceChild(word, n);
        addHat(word, word.firstChild, { cls: 'xmas-hat--logo', w: 0.95, at: 0.53 });
        return;
      }
    }
  }

  // --- навалял сняг върху бутоните в героя ----------------------------
  // Бутоните са с overflow:hidden, затова снегът е отделен слой до тях.
  // Формата се смята според ширината на бутона, за да не се разтяга.
  var CAP_PAD = 8, CAP_ABOVE = 26, CAP_BELOW = 24, CAP_RADIUS = 12;
  var caps = [], capSeq = 0;

  function prng(seed) {             // малък генератор със семе → формата е постоянна
    return function () {
      seed = (seed + 0x6D2B79F5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function capSVG(w, h, seed) {
    var rnd = prng(seed);
    var u = 'xc' + (++capSeq) + '-';
    var W = w + CAP_PAD * 2, H = CAP_ABOVE + CAP_BELOW;
    var y0 = CAP_ABOVE + 0.5;                    // горният ръб на бутона
    var BL = CAP_PAD, BR = CAP_PAD + w;         // страните на бутона
    var L = BL - 2, R = BR + 2;                  // лек надвес встрани
    var S = R - L, i, x;

    // вълни и преспи по горната линия
    var waves = [];
    for (i = 0; i < 4; i++) {
      waves.push({ k: 6.283 / (16 + rnd() * 70), p: rnd() * 6.283, a: 0.5 + rnd() * 1.1 });
    }
    var mounds = [];
    var mN = Math.max(2, Math.round(w / 75));
    for (i = 0; i < mN; i++) {
      mounds.push({ x: L + S * ((i + 0.25 + rnd() * 0.5) / mN),
                    a: 2.4 + rnd() * 3.8, s: 12 + rnd() * 14 });
    }
    // свлечен сняг по предния ръб
    var drips = [];
    var dN = Math.max(3, Math.round(w / 24));
    for (i = 0; i < dN; i++) {
      drips.push({ x: L + 16 + (S - 32) * ((i + 0.1 + rnd() * 0.8) / dN),
                   d: 2.2 + rnd() * rnd() * 8.5, hw: 5 + rnd() * 7 });
    }

    // краищата са заоблени (четвърт кръг), а не изтънени на връх
    function round(dist, r) {
      if (dist >= r) return 1;
      if (dist <= 0) return 0;
      var q = 1 - dist / r;
      return Math.sqrt(1 - q * q);
    }
    // снегът следва заобления ъгъл на бутона и леко се спуска по него
    function drop(x) {
      var d = Math.min(x - BL, BR - x);
      if (d >= CAP_RADIUS) return 0;
      if (d <= 0) return 6.5;
      var q = CAP_RADIUS - d;
      return Math.min(6.5, CAP_RADIUS - Math.sqrt(CAP_RADIUS * CAP_RADIUS - q * q));
    }

    function topY(x) {
      var env = round(Math.min(x - L, R - x), 10);
      var hgt = 7.6;
      for (var j = 0; j < waves.length; j++) hgt += Math.sin(x * waves[j].k + waves[j].p) * waves[j].a;
      for (j = 0; j < mounds.length; j++) {
        var q = (x - mounds[j].x) / mounds[j].s;
        hgt += mounds[j].a * Math.exp(-q * q);
      }
      return y0 + drop(x) * 0.8 - env * Math.max(4.5, hgt);
    }
    function botY(x) {
      var env = round(Math.min(x - L, R - x), 7);
      var d = 1.7 + Math.sin(x * 0.21 + 1.7) * 0.5;
      for (var j = 0; j < drips.length; j++) {
        var q = (x - drips[j].x) / drips[j].hw;
        if (q > -1 && q < 1) d = Math.max(d, drips[j].d * Math.pow(1 - q * q, 0.62));
      }
      return y0 + drop(x) + env * d;
    }

    var top = [], bot = [], n = Math.ceil(S / 1.2);
    for (i = 0; i <= n; i++) {
      x = L + S * i / n;
      top.push(x.toFixed(2) + ',' + topY(x).toFixed(2));
      bot.push(x.toFixed(2) + ',' + botY(x).toFixed(2));
    }
    var shape = 'M' + top.join(' L') + ' L' + bot.reverse().join(' L') + ' Z';
    var topLine = 'M' + top.join(' L');
    var botLine = 'M' + bot.join(' L');

    // обем: мека сянка от дясната страна на всяка преспа
    var vol = '';
    for (i = 0; i < mounds.length; i++) {
      var m = mounds[i];
      vol += '<ellipse cx="' + (m.x + m.s * 0.62).toFixed(1) + '" cy="' + (y0 - 2).toFixed(1) +
             '" rx="' + (m.s * 0.42).toFixed(1) + '" ry="' + (m.a * 0.7 + 1.6).toFixed(1) +
             '" fill="#8ea8cf" opacity=".3" filter="url(#' + u + 'b2)"/>';
    }

    // искрици
    var sparks = '';
    var sN = Math.max(2, Math.round(w / 90));
    for (i = 0; i < sN; i++) {
      var sx = L + 14 + (S - 28) * ((i + rnd()) / sN);
      var sy = topY(sx) + 2.4 + rnd() * 2.2;
      var sr = 1.7 + rnd() * 1.3;
      sparks += '<path class="xc-spark" style="animation-delay:' + (rnd() * 4.6).toFixed(2) + 's" ' +
        'transform="translate(' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ')" fill="#fff" d="M0,' + (-sr).toFixed(2) +
        ' Q0,0 ' + sr.toFixed(2) + ',0 Q0,0 0,' + sr.toFixed(2) + ' Q0,0 ' + (-sr).toFixed(2) + ',0 Q0,0 0,' +
        (-sr).toFixed(2) + ' Z"/>';
    }

    return '<svg class="xmas-cap" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H +
      '" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">' +
      '<defs>' +
        '<linearGradient id="' + u + 'g" gradientUnits="userSpaceOnUse" x1="0" y1="' + (y0 - 15) +
          '" x2="0" y2="' + (y0 + 10) + '">' +
          '<stop offset="0" stop-color="#ffffff"/><stop offset=".56" stop-color="#fbfdff"/>' +
          '<stop offset=".76" stop-color="#e3ecf8"/><stop offset="1" stop-color="#b4c6e0"/>' +
        '</linearGradient>' +
        '<filter id="' + u + 'b0"><feGaussianBlur stdDeviation=".4"/></filter>' +
        '<filter id="' + u + 'b1" x="-50%" y="-200%" width="200%" height="500%">' +
          '<feGaussianBlur stdDeviation="1.3"/></filter>' +
        '<filter id="' + u + 'b2" x="-50%" y="-200%" width="200%" height="500%">' +
          '<feGaussianBlur stdDeviation="2.6"/></filter>' +
        // едва доловима зърнистост, за да не е „пластмасов"
        '<filter id="' + u + 'gr" x="0" y="0" width="100%" height="100%">' +
          '<feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="2" seed="' +
            (seed % 97) + '" result="n"/>' +
          '<feColorMatrix in="n" type="matrix" ' +
            'values="0 0 0 0 .42  0 0 0 0 .52  0 0 0 0 .7  0 0 0 -1.6 .78"/>' +
        '</filter>' +
        '<clipPath id="' + u + 'c"><path d="' + shape + '"/></clipPath>' +
      '</defs>' +
      // сянка върху бутона
      '<path d="' + shape + '" transform="translate(0 3)" fill="#020617" opacity=".5" ' +
        'filter="url(#' + u + 'b2)"/>' +
      '<path d="' + shape + '" fill="url(#' + u + 'g)" filter="url(#' + u + 'b0)"/>' +
      '<g clip-path="url(#' + u + 'c)">' +
        vol +
        '<rect x="0" y="0" width="' + W + '" height="' + H + '" filter="url(#' + u + 'gr)" opacity=".22"/>' +
        // синкава сянка по долния ръб и светлина по горния
        '<path d="' + botLine + '" fill="none" stroke="#6f8cba" stroke-width="5.5" opacity=".7" ' +
          'filter="url(#' + u + 'b1)"/>' +
        '<path d="' + topLine + '" fill="none" stroke="#fff" stroke-width="5" ' +
          'filter="url(#' + u + 'b1)"/>' +
      '</g>' +
      sparks +
      '</svg>';
  }

  function layoutCaps() {
    for (var i = 0; i < caps.length; i++) {
      var c = caps[i];
      var w = c.btn.offsetWidth, h = c.btn.offsetHeight;
      if (!w || !h) continue;
      if (w !== c.w || !c.el) {
        if (c.el) c.el.parentNode.removeChild(c.el);
        c.btn.insertAdjacentHTML('afterend', capSVG(w, h, c.seed));
        c.el = c.btn.nextElementSibling;
        c.w = w;
      }
      c.el.style.left = (c.btn.offsetLeft - CAP_PAD) + 'px';
      c.el.style.top = (c.btn.offsetTop - CAP_ABOVE) + 'px';
      // същият център на трансформация като на бутона
      c.el.style.transformOrigin = (CAP_PAD + w / 2) + 'px ' + (CAP_ABOVE + h / 2) + 'px';
    }
  }

  function placeCaps() {
    var box = document.querySelector('.hero-btns');
    if (!box) return;
    var btns = box.querySelectorAll('a, button');
    if (!btns.length) return;
    box.classList.add('xmas-capped');
    for (var i = 0; i < btns.length; i++) {
      caps.push({ btn: btns[i], el: null, w: 0, seed: 7919 * (i + 1) + 13 });
    }
    layoutCaps();
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { layoutCaps(); });
      ro.observe(box);
      for (i = 0; i < btns.length; i++) ro.observe(btns[i]);
    }
  }

  // --- поздрав над заглавието (само на началната страница) -----------
  var FLAKE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 2v20M3.34 7l17.32 10M3.34 17 20.66 7"/>' +
    '<path d="M9.5 3.8 12 6.2l2.5-2.4M9.5 20.2 12 17.8l2.5 2.4' +
    'M3.2 10.3l3.3-.9-.9-3.3M20.8 13.7l-3.3.9.9 3.3' +
    'M5.6 17.9l.9-3.3-3.3-.9M18.4 6.1l-.9 3.3 3.3.9"/></svg>';

  var pillText = null, pillEl = null;
  function placePill() {
    var h1 = document.querySelector('#home .hero-content h1');
    if (!h1) return;
    var pill = document.createElement('div');
    pill.className = 'xmas-pill';
    pill.setAttribute('data-i18n-skip', '');
    pill.innerHTML = FLAKE_ICON + '<span></span>';
    pillText = pill.lastChild;
    pillEl = pill;
    h1.parentNode.insertBefore(pill, h1);
  }

  // --- снегът ---------------------------------------------------------
  function makeDot(size, stops) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');
    var r = size / 2;
    var grad = g.createRadialGradient(r, r, 0, r, r, r);
    for (var i = 0; i < stops.length; i++) {
      grad.addColorStop(stops[i][0], 'rgba(255,255,255,' + stops[i][1] + ')');
    }
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return c;
  }

  function makeCrystal(size, variant) {
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');
    var r = size / 2, len = r * 0.82;
    g.translate(r, r);
    g.strokeStyle = '#fff';
    g.lineCap = 'round';
    g.shadowColor = 'rgba(190,230,255,.9)';
    g.shadowBlur = size * 0.07;
    for (var a = 0; a < 6; a++) {
      g.save();
      g.rotate(a * Math.PI / 3);
      g.lineWidth = size * 0.045;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -len); g.stroke();
      g.lineWidth = size * 0.036;
      var marks = variant ? [[0.42, 0.26], [0.68, 0.2]] : [[0.36, 0.2], [0.58, 0.3], [0.8, 0.16]];
      for (var k = 0; k < marks.length; k++) {
        var y = -len * marks[k][0], b = len * marks[k][1];
        g.beginPath();
        g.moveTo(-b * 0.87, y - b * 0.5); g.lineTo(0, y); g.lineTo(b * 0.87, y - b * 0.5);
        g.stroke();
      }
      g.restore();
    }
    return c;
  }

  function Snow() {
    var canvas = document.createElement('canvas');
    canvas.id = 'xmas-snow';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    var ctx = canvas.getContext('2d');

    var SPR = {
      crisp: makeDot(48, [[0, 1], [0.38, 0.92], [0.62, 0.28], [1, 0]]),
      soft:  makeDot(64, [[0, 0.95], [0.3, 0.6], [1, 0]]),
      bokeh: makeDot(96, [[0, 0.5], [0.55, 0.42], [0.8, 0.14], [1, 0]]),
      cry:   [makeCrystal(72, 0), makeCrystal(72, 1)]
    };

    var W = 0, H = 0, flakes = [], raf = 0, last = 0, t = 0;
    var running = false, lastScroll = window.pageYOffset || 0;
    var rand = Math.random;

    function make(kind) {
      var f = { kind: kind, x: rand() * W, y: rand() * H, ph: rand() * 6.283 };
      if (kind === 'dot') {
        var z = Math.pow(rand(), 1.7);              // повечето са далечни
        f.z = z;
        f.r = 0.9 + z * 2.6;
        f.vy = 20 + z * 62 + rand() * 12;
        f.a = 0.32 + z * 0.55;
        f.sa = 5 + z * 20;                          // амплитуда на люлеене
        f.sf = 0.45 + rand() * 0.8;
        f.wk = 0.35 + z * 0.9;                      // колко го носи вятърът
        f.par = z * 0.14;
        f.spr = z > 0.5 ? SPR.crisp : SPR.soft;
      } else if (kind === 'bokeh') {                // близки, извън фокус
        f.z = 1.4;
        f.r = 7 + rand() * 9;
        f.vy = 95 + rand() * 55;
        f.a = 0.1 + rand() * 0.12;
        f.sa = 22 + rand() * 20;
        f.sf = 0.3 + rand() * 0.4;
        f.wk = 1.7;
        f.par = 0.3;
        f.spr = SPR.bokeh;
      } else {                                      // кристалчета
        f.z = 0.9;
        f.r = 6 + rand() * 6;
        f.vy = 30 + rand() * 26;
        f.a = 0.5 + rand() * 0.35;
        f.sa = 16 + rand() * 18;
        f.sf = 0.4 + rand() * 0.5;
        f.wk = 1.1;
        f.par = 0.12;
        f.rot = rand() * 6.283;
        f.vr = (rand() - 0.5) * 0.9;
        f.spr = SPR.cry[rand() < 0.5 ? 0 : 1];
      }
      f.tw = 0.6 + rand() * 1.4;                    // честота на мъждукане
      return f;
    }

    function resize() {
      W = window.innerWidth; H = window.innerHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, W < 700 ? 1.5 : 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var small = W < 700;
      var dots = Math.round(W * H / (small ? 7000 : 10500));
      dots = Math.max(small ? 36 : 60, Math.min(small ? 70 : 150, dots));
      var want = { dot: dots, bokeh: small ? 3 : 7, cry: small ? 4 : 8 };
      var next = [];
      ['dot', 'cry', 'bokeh'].forEach(function (kind) {
        var have = flakes.filter(function (f) { return f.kind === kind; });
        for (var i = 0; i < want[kind]; i++) {
          var f = have[i] || make(kind);
          if (f.x > W) f.x = rand() * W;
          if (f.y > H) f.y = rand() * H;
          next.push(f);
        }
      });
      flakes = next;
    }

    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      t += dt;

      // вятър: бавни пориви, които се наслагват
      var wind = 15 * Math.sin(t * 0.11) + 9 * Math.sin(t * 0.31 + 1.3) +
                 5 * Math.sin(t * 0.83 + 4.1);

      // при скролиране близките снежинки се изместват повече → дълбочина
      var sc = window.pageYOffset || 0;
      var ds = sc - lastScroll;
      lastScroll = sc;
      if (ds > 400 || ds < -400) ds = 0;

      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.vy * dt - ds * f.par;
        f.x += wind * f.wk * dt;

        var m = f.r * 3 + f.sa;
        if (f.y > H + m) { f.y = -m; f.x = rand() * W; }
        else if (f.y < -m) { f.y = H + m; f.x = rand() * W; }
        if (f.x > W + m) f.x = -m; else if (f.x < -m) f.x = W + m;

        var x = f.x + Math.sin(t * f.sf + f.ph) * f.sa;
        var a = f.a * (0.82 + 0.18 * Math.sin(t * f.tw + f.ph));
        var s = f.r * 2.6;
        ctx.globalAlpha = a;
        if (f.kind === 'cry') {
          f.rot += f.vr * dt;
          var cs = Math.cos(f.rot), sn = Math.sin(f.rot);
          ctx.save();
          ctx.transform(cs, sn, -sn, cs, x, f.y);
          ctx.drawImage(f.spr, -f.r, -f.r, f.r * 2, f.r * 2);
          ctx.restore();
        } else {
          ctx.drawImage(f.spr, x - s / 2, f.y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    }

    function play() {
      if (running || document.hidden) return;
      running = true;
      last = performance.now();
      lastScroll = window.pageYOffset || 0;
      raf = requestAnimationFrame(frame);
    }
    function pause() {
      running = false;
      cancelAnimationFrame(raf);
    }

    var enabled = false, resizeTimer = 0;
    function onVis() { if (enabled) { document.hidden ? pause() : play(); } }
    function onResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        // на телефон адресната лента сменя височината при скрол — не пресмятаме наново
        if (window.innerWidth !== W || Math.abs(window.innerHeight - H) > 120) resize();
      }, 180);
    }
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);

    return {
      on: function () {
        enabled = true;
        if (!W) resize();
        canvas.classList.add('is-on');
        play();
      },
      off: function () {
        enabled = false;
        canvas.classList.remove('is-on');
        setTimeout(function () { if (!enabled) { pause(); ctx.clearRect(0, 0, W, H); } }, 1400);
      }
    };
  }

  // --- бутон за снега -------------------------------------------------
  var toggle = null, snow = null, snowOn = false;

  function setSnow(on, remember) {
    snowOn = on;
    if (on) { if (!snow) snow = Snow(); snow.on(); }
    else if (snow) snow.off();
    if (toggle) toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    refreshText();
    if (remember) { try { localStorage.setItem(STORE, on ? 'on' : 'off'); } catch (e) {} }
  }

  function placeToggle() {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'xmas-toggle';
    toggle.setAttribute('data-i18n-skip', '');
    toggle.innerHTML = FLAKE_ICON.replace('</svg>',
      '<path class="xt-slash" d="M4 4l16 16" stroke-width="2.2"/></svg>');
    toggle.addEventListener('click', function () { setSnow(!snowOn, true); });
    document.body.appendChild(toggle);
  }

  function refreshText() {
    if (pillText) pillText.textContent = tx('greet');
    if (toggle) {
      var label = tx(snowOn ? 'off' : 'on');
      toggle.title = label;
      toggle.setAttribute('aria-label', label);
    }
  }

  // --- старт ----------------------------------------------------------
  function init() {
    placeHats();
    placePill();
    placeCaps();
    placeToggle();
    relayout();

    var saved = null;
    try { saved = localStorage.getItem(STORE); } catch (e) {}
    // при „намалено движение" снегът не тръгва сам, но може да се пусне от бутона
    setSnow(saved ? saved === 'on' : !reduceMotion, false);
  }

  // шрифтовете и преводът сменят ширините → премерваме наново
  var relayoutTimer = 0;
  function relayout() { positionHats(); layoutCaps(); }
  function relayoutSoon() {
    clearTimeout(relayoutTimer);
    relayoutTimer = setTimeout(relayout, 120);
  }
  window.addEventListener('load', relayout);
  window.addEventListener('resize', relayoutSoon);
  document.addEventListener('i18n:change', relayoutSoon);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init);

  // i18n.js определя езика на DOMContentLoaded — тогава опресняваме текстовете
  document.addEventListener('DOMContentLoaded', refreshText);
  document.addEventListener('i18n:change', refreshText);
})();

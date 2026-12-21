/* رفيق المسنّ — منطق التطبيق الرئيسي (v3: القائمة، قسم المحاكاة، التثبيت APK) */
(function () {
  'use strict';

  var DISEASES = window.GERI_DISEASES || [];
  var CATS = window.GERI_CATEGORIES || [];
  var I18N = window.I18N || {};
  var icon = window.icon;

  var catMap = {};
  CATS.forEach(function (c) { catMap[c.id] = c; });
  var byId = {};
  DISEASES.forEach(function (d) { byId[d.id] = d; });
  (window.GERI_DISEASES_FR || []).forEach(function (f) {
    var base = byId[f.id];
    if (base && f && typeof f === 'object') base.fr = f;
  });

  var LS_FAVS = 'rafiq.favs.v1';
  var LS_FONT = 'rafiq.font.v1';
  var LS_LANG = 'rafiq.lang.v1';
  var FONT_STEPS = [100, 110, 120, 132];
  var VIEWS = ['viewHome', 'viewDetail', 'viewSim'];

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  var state = { q: '', cat: 'all', sex: 'all', favOnly: false, fontIdx: 0, lang: 'ar', simId: '', simPickCat: 'all' };
  var favs = {};
  var nativeApp = false;

  /* ---------- i18n ---------- */
  function t(key, vars) {
    var dict = I18N[state.lang] || I18N.ar || {};
    var s = dict[key] != null ? dict[key] : (I18N.ar && I18N.ar[key] != null ? I18N.ar[key] : key);
    if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  function loc(d) {
    var f = state.lang === 'fr' && d && d.fr;
    if (!f) return d;
    return {
      id: d.id, name: f.name, nameEn: d.nameEn, category: d.category, sex: d.sex,
      prevalence: f.prevalence, overview: f.overview, causes: f.causes, symptoms: f.symptoms,
      diagnosis: f.diagnosis, biomarkers: f.biomarkers, modern: f.modern, traditional: f.traditional,
      prevention: f.prevention, recommendations: f.recommendations, redFlags: f.redFlags
    };
  }
  function catName(c) { return (state.lang === 'fr' && c.nameFr) ? c.nameFr : c.name; }
  function catShort(c) { return (state.lang === 'fr' && c.shortFr) ? c.shortFr : c.short; }
  function sexLabel(sex) { return t('sex_' + sex); }
  function simList() {
    return DISEASES.filter(function (d) { return !!(window.GERI_SIM && window.GERI_SIM[d.id]); });
  }

  /* ---------- storage ---------- */
  function loadStorage() {
    try {
      var f = JSON.parse(localStorage.getItem(LS_FAVS) || '[]');
      if (Array.isArray(f)) f.forEach(function (id) { favs[id] = true; });
      var fi = parseInt(localStorage.getItem(LS_FONT), 10);
      if (!isNaN(fi) && fi >= 0 && fi < FONT_STEPS.length) state.fontIdx = fi;
      var lg = localStorage.getItem(LS_LANG);
      if (lg === 'fr' || lg === 'ar') state.lang = lg;
    } catch (e) { /* ignore */ }
  }
  function saveFavs() {
    try { localStorage.setItem(LS_FAVS, JSON.stringify(Object.keys(favs))); } catch (e) {}
  }
  function saveFont() {
    try { localStorage.setItem(LS_FONT, String(state.fontIdx)); } catch (e) {}
  }
  function saveLang() {
    try { localStorage.setItem(LS_LANG, state.lang); } catch (e) {}
  }

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function norm(s) {
    return String(s || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u064B-\u0652\u0640\u0670]/g, '')
      .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
      .replace(/\u0629/g, '\u0647')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0624/g, '\u0648')
      .replace(/\u0626/g, '\u064A')
      .replace(/[\u0660-\u0669]/g, function (d) { return String(d.charCodeAt(0) - 0x0660); })
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function hay(d) { return (state.lang === 'fr' && d._hayFr) ? d._hayFr : d._hayAr; }

  // search indexes (both languages)
  DISEASES.forEach(function (d) {
    d._hayAr = norm([d.name, d.nameEn, (d.keywords || []).join(' '), d.overview, (d.symptoms || []).join(' ')].join(' '));
    var f = d.fr;
    d._hayFr = f ? norm([f.name || '', d.nameEn, (f.keywords || []).join(' '), f.overview || '', (f.symptoms || []).join(' ')].join(' ')) : d._hayAr;
  });

  var SEX_ICON = { both: 'both', male: 'male', female: 'female' };

  var toastTimer = null;
  function toast(msg, actionLabel, actionFn) {
    var el = $('#toast');
    el.innerHTML = '<span>' + esc(msg) + '</span>';
    if (actionLabel && actionFn) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = actionLabel;
      b.addEventListener('click', function () { actionFn(); el.hidden = true; });
      el.appendChild(b);
    }
    el.hidden = false;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
      el.hidden = true;
    }, actionLabel ? 9000 : 2600);
  }

  /* ---------- views / nav ---------- */
  function showView(name) {
    VIEWS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.hidden = id !== name;
    });
  }

  function updateNav(hash) {
    var active = { home: false, sim: false, library: false, install: false, favs: false };
    var catActive = '';
    if (/^#\/sim(\/|$)/.test(hash)) active.sim = true;
    else if (/^#\/install\/?$/.test(hash)) active.install = true;
    else if (/^#\/favs\/?$/.test(hash)) { active.favs = true; active.library = true; }
    else if (/^#\/cat\//.test(hash)) {
      active.library = true;
      var mm = hash.match(/^#\/cat\/([A-Za-z0-9_-]+)/);
      if (mm && mm[1] !== 'all') catActive = 'cat-' + mm[1];
    } else if (/^#\/d\//.test(hash)) active.library = true;
    else active.home = true;

    $$('[data-nav]').forEach(function (el) {
      var k = el.getAttribute('data-nav');
      var on = false;
      if (k === 'home') on = active.home;
      else if (k === 'sim') on = active.sim;
      else if (k === 'install') on = active.install;
      else if (k === 'favs') on = active.favs;
      else if (k === 'library') on = active.library;
      else if (k.indexOf('cat-') === 0) on = (k === catActive);
      el.classList.toggle('is-active', on);
      if (on) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
  }

  function syncHashForFilters() {
    var want = state.favOnly ? '#/favs' : (state.cat !== 'all' ? '#/cat/' + state.cat : '#/');
    var h = location.hash;
    if (h !== want && (h === '' || h === '#/' || /^#\/(cat|favs)/.test(h))) {
      history.replaceState(null, '', want);
      updateNav(want);
    }
  }

  /* ---------- favorites ---------- */
  function updateFavUI() {
    var count = Object.keys(favs).length;
    var c1 = $('#favCount'); if (c1) c1.textContent = count;
    var c2 = $('#favCount2'); if (c2) c2.textContent = count;
    $$('[data-fav]').forEach(function (b) {
      var on = !!favs[b.getAttribute('data-fav')];
      b.classList.toggle('is-fav', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (b.classList.contains('fav-btn-lg')) {
        b.innerHTML = icon(on ? 'starFill' : 'star', 18) + '<span class="fav-label">' + esc(on ? t('inFav') : t('addFav')) + '</span>';
      } else {
        b.innerHTML = icon(on ? 'starFill' : 'star', parseInt(b.getAttribute('data-size'), 10) || 20);
      }
    });
  }
  function toggleFav(id) {
    if (favs[id]) { delete favs[id]; toast(t('toastFavRemoved')); }
    else { favs[id] = true; toast(t('toastFavAdded')); }
    saveFavs();
    updateFavUI();
    if (state.favOnly && !$('#viewHome').hidden) renderList();
  }

  /* ---------- home rendering ---------- */
  function renderStats() {
    var ul = $('#heroStats');
    if (!ul) return;
    ul.innerHTML =
      '<li><strong>' + DISEASES.length + '</strong><span>' + esc(t('statDiseases')) + '</span></li>' +
      '<li><strong>' + CATS.length + '</strong><span>' + esc(t('statCats')) + '</span></li>' +
      '<li><strong>9</strong><span>' + esc(t('statAxes')) + '</span></li>' +
      '<li><strong>100%</strong><span>' + esc(t('statOffline')) + '</span></li>';
  }

  function renderCategoryChips() {
    var wrap = $('#categoryChips');
    if (!wrap) return;
    var html = '<button type="button" class="chip cat-chip' + (state.cat === 'all' ? ' active' : '') + '" data-cat="all">' +
      icon('shield', 16) + '<span>' + esc(t('chipAll')) + '</span><span class="chip-count">' + DISEASES.length + '</span></button>';
    CATS.forEach(function (c) {
      var n = DISEASES.filter(function (d) { return d.category === c.id; }).length;
      html += '<button type="button" class="chip cat-chip' + (state.cat === c.id ? ' active' : '') + '" data-cat="' + c.id + '" style="--chip-color:' + c.color + '">' +
        icon(c.icon, 16) + '<span>' + esc(catShort(c)) + '</span><span class="chip-count">' + n + '</span></button>';
    });
    wrap.innerHTML = html;
  }

  function renderDrawerCats() {
    var wrap = $('#drawerCats');
    if (!wrap) return;
    wrap.innerHTML = CATS.map(function (c) {
      var n = DISEASES.filter(function (d) { return d.category === c.id; }).length;
      return '<a class="drawer-cat" href="#/cat/' + c.id + '" style="--c:' + c.color + '">' +
        '<span class="dc-ico" aria-hidden="true">' + icon(c.icon, 16) + '</span>' +
        '<span class="dc-name">' + esc(catShort(c)) + '</span>' +
        '<span class="dc-n">' + n + '</span></a>';
    }).join('');
  }

  function renderFooterCats() {
    var ul = $('#footerCats');
    if (!ul) return;
    ul.innerHTML = CATS.map(function (c) {
      return '<li><a href="#/cat/' + c.id + '">' + esc(catName(c)) + '</a></li>';
    }).join('');
  }

  function syncFilterUI() {
    var search = $('#searchInput');
    var clearBtn = $('#searchClear');
    if (search) search.value = state.q;
    if (clearBtn) clearBtn.hidden = !state.q;
    $$('.sex-chip').forEach(function (x) {
      var on = x.getAttribute('data-sex') === state.sex;
      x.classList.toggle('active', on);
      x.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var favFilter = $('#favFilter');
    if (favFilter) {
      favFilter.classList.toggle('active', state.favOnly);
      favFilter.setAttribute('aria-pressed', state.favOnly ? 'true' : 'false');
    }
    renderCategoryChips();
    renderList();
  }

  function cardHTML(d) {
    var L = loc(d);
    var c = catMap[d.category] || { name: '', icon: 'shield', color: '#475569' };
    var fav = !!favs[d.id];
    var hasSim = !!(window.GERI_SIM && window.GERI_SIM[d.id]);
    return '' +
      '<article class="card" style="--cat-color:' + c.color + '">' +
        '<div class="card-top">' +
          '<span class="cat-bubble" aria-hidden="true">' + icon(c.icon, 24) + '</span>' +
          '<div class="card-titles">' +
            '<h3><a href="#/d/' + d.id + '">' + esc(L.name) + '</a></h3>' +
            '<p class="card-en" dir="ltr">' + esc(d.nameEn) + '</p>' +
          '</div>' +
          '<button type="button" class="fav-btn' + (fav ? ' is-fav' : '') + '" data-fav="' + d.id + '" data-size="20" aria-pressed="' + (fav ? 'true' : 'false') + '" aria-label="' + esc(t('favAddAria', { name: L.name })) + '">' + icon(fav ? 'starFill' : 'star', 20) + '</button>' +
        '</div>' +
        '<div class="badges">' +
          '<span class="badge badge-cat">' + esc(catName(c)) + '</span>' +
          '<span class="badge badge-sex">' + icon(SEX_ICON[d.sex] || 'both', 13) + esc(sexLabel(d.sex)) + '</span>' +
        '</div>' +
        '<p class="card-overview">' + esc(L.overview) + '</p>' +
        '<div class="card-foot">' +
          '<span class="card-prev">' + icon('info', 14) + '<span>' + esc(L.prevalence) + '</span></span>' +
          '<div class="card-actions">' +
            (hasSim ? '<a class="card-sim" href="#/sim/' + d.id + '" aria-label="' + esc(t('cardSimAria', { name: L.name })) + '">' + icon('cube', 14) + '<span>3D</span></a>' : '') +
            '<a class="card-link" href="#/d/' + d.id + '">' + esc(t('detailsLink')) + ' ' + icon('arrowLeft', 15) + '</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function filtered() {
    var q = norm(state.q);
    return DISEASES.filter(function (d) {
      if (state.cat !== 'all' && d.category !== state.cat) return false;
      if (state.sex === 'male' && d.sex === 'female') return false;
      if (state.sex === 'female' && d.sex === 'male') return false;
      if (state.favOnly && !favs[d.id]) return false;
      if (q) {
        var h = hay(d);
        var ok = q.split(' ').every(function (w) { return h.indexOf(w) !== -1; });
        if (!ok) return false;
      }
      return true;
    });
  }

  function renderList() {
    var list = filtered();
    var grid = $('#diseaseGrid');
    var empty = $('#emptyState');
    if (!grid) return;
    grid.innerHTML = list.map(cardHTML).join('');
    grid.hidden = list.length === 0;
    empty.hidden = list.length !== 0;
    var info = $('#resultsInfo');
    if (list.length === 0) info.textContent = '';
    else if (list.length === DISEASES.length) info.textContent = t('resultsAll', { n: DISEASES.length });
    else info.textContent = t('resultsSome', { n: list.length, total: DISEASES.length });
  }

  /* ---------- 3D simulation: shared pieces ---------- */
  function vitalsHTML(cfg) {
    var lang = state.lang === 'fr' ? 'fr' : 'ar';
    return (cfg.vitals || []).map(function (v) {
      var label = lang === 'fr' ? v.fr : v.ar;
      var unit = lang === 'fr' ? (v.unitFr || '') : (v.unitAr || '');
      return '<div class="vital-card tone-' + (v.tone || 'teal') + '" data-kind="' + esc(v.kind) + '">' +
        '<div class="vital-top"><span class="vital-label">' + esc(label) + '</span>' +
        '<span class="vital-val"><strong>' + esc(v.v) + '</strong>' + (unit ? '<small>' + esc(unit) + '</small>' : '') + '</span></div>' +
        '<canvas class="vital-wave" width="280" height="48" aria-hidden="true"></canvas>' +
        '</div>';
    }).join('');
  }
  function stageInnerHTML(d) {
    var cfg = window.GERI_SIM && window.GERI_SIM[d.id];
    var hintKey = cfg && cfg.spots && cfg.spots.length ? 'simHintTap' : 'simHint';
    return '<canvas class="sim-canvas" role="img" aria-label="' + esc(t('simCanvasAria', { name: loc(d).name })) + '"></canvas>' +
      '<div class="sim-labels"></div>' +
      '<div class="sim-hint">' + icon('rotate', 14) + '<span>' + esc(t(hintKey)) + '</span></div>' +
      '<div class="sim-fallback" hidden><strong>' + esc(t('simFallbackTitle')) + '</strong><span>' + esc(t('simFallbackText')) + '</span></div>';
  }
  function simCaption(cfg) {
    return state.lang === 'fr' ? cfg.captionFr : cfg.captionAr;
  }

  /* ---------- detail rendering ---------- */
  function listSection(key, title, iconName, tone, items, extraNote) {
    var lis = (items || []).map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('');
    return '<section class="sec tone-' + tone + '" id="sec-' + key + '">' +
      '<h2><span class="sec-ico">' + icon(iconName, 20) + '</span>' + esc(title) + '</h2>' +
      '<ul class="sec-list">' + lis + '</ul>' +
      (extraNote ? '<p class="sec-note">' + icon('info', 15) + '<span>' + esc(extraNote) + '</span></p>' : '') +
      '</section>';
  }

  function bioSection(bios) {
    var rows = (bios || []).map(function (b) {
      return '<tr><th scope="row">' + esc(b.k) + '</th><td>' + esc(b.v) + '</td></tr>';
    }).join('');
    return '<section class="sec tone-violet" id="sec-biomarkers">' +
      '<h2><span class="sec-ico">' + icon('bio', 20) + '</span>' + esc(t('secBiomarkers')) + '</h2>' +
      '<div class="table-wrap"><table class="bio-table"><thead><tr><th scope="col">' + esc(t('bioTh1')) + '</th><th scope="col">' + esc(t('bioTh2')) + '</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="sec-note">' + icon('info', 15) + '<span>' + esc(t('bioNote')) + '</span></p>' +
      '</section>';
  }

  function simSection(d) {
    var cfg = window.GERI_SIM && window.GERI_SIM[d.id];
    if (!cfg) return '';
    var caption = simCaption(cfg);
    return '<section class="sec tone-cyan sim-sec" id="sec-sim">' +
      '<div class="sec-head">' +
        '<h2><span class="sec-ico">' + icon('cube', 20) + '</span>' + esc(t('secSim')) + '</h2>' +
        '<a class="sec-link" href="#/sim/' + d.id + '">' + icon('sparkles', 15) + '<span>' + esc(t('simExpand')) + '</span></a>' +
      '</div>' +
      (caption ? '<p class="sim-brief">' + esc(caption) + '</p>' : '') +
      '<div class="sim-grid">' +
        '<div class="sim-stage" id="simStage">' + stageInnerHTML(d) + '</div>' +
        '<div class="sim-side">' +
          '<div class="sim-vitals">' + vitalsHTML(cfg) + '</div>' +
          '<p class="sim-note">' + icon('info', 15) + '<span>' + esc(t('simNote')) + '</span></p>' +
        '</div>' +
      '</div>' +
    '</section>';
  }

  function relatedHTML(d) {
    var rel = DISEASES.filter(function (x) { return x.category === d.category && x.id !== d.id; }).slice(0, 4);
    if (!rel.length) return '';
    return '<section class="related" aria-label="' + esc(t('relatedAria')) + '">' +
      '<h2>' + esc(t('relatedTitle')) + '</h2>' +
      '<div class="grid related-grid">' + rel.map(function (x) {
        var c = catMap[x.category] || { color: '#475569', icon: 'shield' };
        var L = loc(x);
        return '<a class="mini-card" href="#/d/' + x.id + '" style="--cat-color:' + c.color + '">' +
          '<span class="cat-bubble sm" aria-hidden="true">' + icon(c.icon, 18) + '</span>' +
          '<span class="mini-titles"><strong>' + esc(L.name) + '</strong><small dir="ltr">' + esc(x.nameEn) + '</small></span>' +
          icon('arrowLeft', 16) + '</a>';
      }).join('') + '</div></section>';
  }

  function detailHTML(d) {
    var L = loc(d);
    var c = catMap[d.category] || { name: '', icon: 'shield', color: '#475569' };
    var fav = !!favs[d.id];
    var toc = [
      ['causes', t('tocCauses')], ['symptoms', t('tocSymptoms')], ['diagnosis', t('tocDiagnosis')], ['biomarkers', t('tocBiomarkers')],
      ['sim', t('tocSim')], ['modern', t('tocModern')], ['traditional', t('tocTraditional')], ['prevention', t('tocPrevention')],
      ['recommendations', t('tocRecommendations')], ['redflags', t('tocRedFlags')]
    ];

    return '' +
      '<header class="detail-hero" style="--cat-color:' + c.color + '">' +
        '<div class="detail-hero-top">' +
          '<span class="cat-bubble lg" aria-hidden="true">' + icon(c.icon, 32) + '</span>' +
          '<div class="detail-titles">' +
            '<div class="badges">' +
              '<span class="badge badge-cat">' + esc(catName(c)) + '</span>' +
              '<span class="badge badge-sex">' + icon(SEX_ICON[d.sex] || 'both', 13) + esc(sexLabel(d.sex)) + '</span>' +
            '</div>' +
            '<h1>' + esc(L.name) + '</h1>' +
            '<p class="detail-en" dir="ltr">' + esc(d.nameEn) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="detail-overview">' + esc(L.overview) + '</p>' +
        '<p class="detail-prev">' + icon('info', 16) + '<span><strong>' + esc(t('prevLabel')) + '</strong> ' + esc(L.prevalence) + '</span></p>' +
        '<div class="detail-actions">' +
          '<button type="button" class="btn-action fav-btn-lg' + (fav ? ' is-fav' : '') + '" data-fav="' + d.id + '" data-size="18" aria-pressed="' + (fav ? 'true' : 'false') + '">' + icon(fav ? 'starFill' : 'star', 18) + '<span class="fav-label">' + esc(fav ? t('inFav') : t('addFav')) + '</span></button>' +
          '<button type="button" class="btn-action" id="printBtn">' + icon('print', 18) + '<span>' + esc(t('print')) + '</span></button>' +
          '<button type="button" class="btn-action" id="shareBtn">' + icon('share', 18) + '<span>' + esc(t('share')) + '</span></button>' +
        '</div>' +
      '</header>' +

      '<nav class="toc" aria-label="' + esc(t('tocAria')) + '">' +
        toc.map(function (x) { return '<button type="button" class="toc-chip" data-scroll="sec-' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') +
      '</nav>' +

      '<div class="sections">' +
        listSection('causes', t('secCauses'), 'cause', 'slate', L.causes) +
        listSection('symptoms', t('secSymptoms'), 'symptom', 'amber', L.symptoms) +
        listSection('diagnosis', t('secDiagnosis'), 'diagnosis', 'blue', L.diagnosis) +
        bioSection(L.biomarkers) +
        simSection(d) +
        '<div class="two-col">' +
          listSection('modern', t('secModern'), 'modern', 'teal', L.modern) +
          listSection('traditional', t('secTraditional'), 'leaf', 'green', L.traditional, t('traditionalNote')) +
        '</div>' +
        '<div class="two-col">' +
          listSection('prevention', t('secPrevention'), 'prevention', 'emerald', L.prevention) +
          listSection('recommendations', t('secRecommendations'), 'advice', 'sky', L.recommendations) +
        '</div>' +
        listSection('redflags', t('secRedFlags'), 'warning', 'red', L.redFlags) +
      '</div>' +
      relatedHTML(d);
  }

  /* ---------- 3D simulation hub ---------- */
  function renderSimCatChips() {
    var wrap = $('#simCatChips');
    if (!wrap) return;
    var sims = simList();
    var html = '<button type="button" class="chip cat-chip' + (state.simPickCat === 'all' ? ' active' : '') + '" data-simcat="all">' +
      icon('shield', 16) + '<span>' + esc(t('chipAll')) + '</span><span class="chip-count">' + sims.length + '</span></button>';
    CATS.forEach(function (c) {
      var n = sims.filter(function (d) { return d.category === c.id; }).length;
      if (!n) return;
      html += '<button type="button" class="chip cat-chip' + (state.simPickCat === c.id ? ' active' : '') + '" data-simcat="' + c.id + '" style="--chip-color:' + c.color + '">' +
        icon(c.icon, 16) + '<span>' + esc(catShort(c)) + '</span><span class="chip-count">' + n + '</span></button>';
    });
    wrap.innerHTML = html;
  }

  function renderSimPick() {
    var grid = $('#simPickGrid');
    if (!grid) return;
    var sims = simList();
    var list = sims.filter(function (d) { return state.simPickCat === 'all' || d.category === state.simPickCat; });
    grid.innerHTML = list.map(function (d) {
      var c = catMap[d.category] || { color: '#475569', icon: 'shield' };
      var L = loc(d);
      var on = d.id === state.simId;
      return '<a class="sim-tile' + (on ? ' is-active' : '') + '" href="#/sim/' + d.id + '" style="--cat-color:' + c.color + '"' + (on ? ' aria-current="true"' : '') + '>' +
        '<span class="st-ico" aria-hidden="true">' + icon(c.icon, 20) + '</span>' +
        '<span class="st-name">' + esc(L.name) + '</span>' +
        '<span class="st-en" dir="ltr">' + esc(d.nameEn) + '</span>' +
        '<span class="st-3d" aria-hidden="true">' + icon('cube', 12) + '<span>3D</span></span>' +
        '</a>';
    }).join('');
    var cnt = $('#simPickCount');
    if (cnt) cnt.textContent = t('simPickCount', { n: list.length });
  }

  function simViewerHTML(d, cfg) {
    var L = loc(d);
    var c = catMap[d.category] || { name: '', icon: 'shield', color: '#475569' };
    var caption = simCaption(cfg);
    var sims = simList();
    var idx = -1;
    for (var i = 0; i < sims.length; i++) { if (sims[i].id === d.id) { idx = i; break; } }
    var prev = idx >= 0 ? sims[(idx - 1 + sims.length) % sims.length] : null;
    var next = idx >= 0 ? sims[(idx + 1) % sims.length] : null;

    return '<div class="sim-viewer" style="--cat-color:' + c.color + '">' +
      '<div class="sim-grid sim-viewer-grid">' +
        '<div class="sim-stage" id="simStage">' + stageInnerHTML(d) + '</div>' +
        '<div class="sim-side">' +
          '<div class="sv-head">' +
            '<span class="cat-bubble" aria-hidden="true">' + icon(c.icon, 22) + '</span>' +
            '<div class="sv-titles">' +
              '<div class="badges">' +
                '<span class="badge badge-cat">' + esc(catName(c)) + '</span>' +
                '<span class="badge badge-sex">' + icon(SEX_ICON[d.sex] || 'both', 13) + esc(sexLabel(d.sex)) + '</span>' +
                '<span class="badge badge-sim">' + icon('cube', 12) + '<span>3D</span></span>' +
              '</div>' +
              '<h2 class="sv-title">' + esc(L.name) + '</h2>' +
              '<p class="sv-en" dir="ltr">' + esc(d.nameEn) + '</p>' +
            '</div>' +
          '</div>' +
          (caption ? '<p class="sim-brief">' + esc(caption) + '</p>' : '') +
          '<div class="sim-vitals">' + vitalsHTML(cfg) + '</div>' +
          '<p class="sim-note">' + icon('info', 15) + '<span>' + esc(t('simNote')) + '</span></p>' +
          '<div class="sv-actions">' +
            '<a class="btn-sv primary" href="#/d/' + d.id + '">' + icon('info', 16) + '<span>' + esc(t('simOpenDisease')) + '</span></a>' +
            '<div class="sv-nav">' +
              (prev && prev.id !== d.id ? '<a class="btn-sv sv-prev" href="#/sim/' + prev.id + '" aria-label="' + esc(t('simPrev') + ': ' + loc(prev).name) + '"><span class="sv-arr arr-prev" aria-hidden="true">' + icon('arrowLeft', 15) + '</span><span>' + esc(t('simPrev')) + '</span></a>' : '') +
              (next && next.id !== d.id ? '<a class="btn-sv sv-next" href="#/sim/' + next.id + '" aria-label="' + esc(t('simNext') + ': ' + loc(next).name) + '"><span>' + esc(t('simNext')) + '</span><span class="sv-arr arr-next" aria-hidden="true">' + icon('arrowLeft', 15) + '</span></a>' : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function simEmptyHTML() {
    return '<div class="sim-empty">' +
      '<span class="se-ico" aria-hidden="true">' + icon('cube', 30) + '</span>' +
      '<p>' + esc(t('simHubPickHint')) + '</p>' +
      '</div>';
  }

  /* ---------- detail view ---------- */
  function destroySim() {
    if (window.RafiqSim && typeof window.RafiqSim.destroy === 'function') {
      try { window.RafiqSim.destroy(); } catch (e) { /* ignore */ }
    }
  }
  function mountSim(d) {
    var stage = document.querySelector('#viewDetail:not([hidden]) #simStage') ||
                document.querySelector('#viewSim:not([hidden]) #simStage') ||
                document.getElementById('simStage');
    if (!stage) return;
    var fb = stage.querySelector('.sim-fallback');
    if (!window.RafiqSim || typeof window.RafiqSim.mount !== 'function') {
      if (fb) fb.hidden = false;
      return;
    }
    try { window.RafiqSim.mount(stage, d, state.lang); }
    catch (e) { if (fb) fb.hidden = false; }
  }

  function showHome() {
    destroySim();
    var art = $('#detailArticle'); if (art) art.innerHTML = '';
    var hv = $('#simHubViewer'); if (hv) hv.innerHTML = '';
    showView('viewHome');
    document.title = t('docTitleHome');
    renderList();
  }

  function showDetail(d) {
    destroySim();
    var hv = $('#simHubViewer'); if (hv) hv.innerHTML = '';
    var art = $('#detailArticle');
    art.innerHTML = detailHTML(d);
    showView('viewDetail');
    document.title = t('docTitleDetail', { name: loc(d).name });

    var pb = $('#printBtn'); if (pb) pb.addEventListener('click', function () { window.print(); });
    var sb = $('#shareBtn'); if (sb) sb.addEventListener('click', function () { copyLink(); });

    $$('.toc-chip', art).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-scroll'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    updateFavUI();
    mountSim(d);
  }

  function showSim(id) {
    destroySim();
    var d = (id && byId[id] && window.GERI_SIM && window.GERI_SIM[id]) ? byId[id] : null;
    state.simId = d ? d.id : '';
    var art = $('#detailArticle'); if (art) art.innerHTML = '';
    var viewer = $('#simHubViewer');
    viewer.innerHTML = d ? simViewerHTML(d, window.GERI_SIM[d.id]) : simEmptyHTML();
    showView('viewSim');
    document.title = d ? t('docTitleSim', { name: loc(d).name }) : (t('simHubTitle') + ' | ' + t('brandName'));
    renderSimCatChips();
    renderSimPick();
    if (d) mountSim(d);
  }

  function copyLink() {
    var url = location.href;
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); toast(t('toastCopied')); } catch (e) { toast(t('toastCopyManual', { url: url })); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(t('toastCopied')); }, fallback);
    } else fallback();
  }

  /* ---------- routing ---------- */
  function route(opts) {
    var h = location.hash || '';
    var m;
    if ((!opts || !opts.keepScroll)) closeDrawer(true);
    if (!/^#\/install\/?$/.test(h) && !$('#installModal').hidden) closeInstall();

    if ((m = h.match(/^#\/d\/([A-Za-z0-9_-]+)/)) && byId[m[1]]) {
      showDetail(byId[m[1]]);
    } else if ((m = h.match(/^#\/sim(?:\/([A-Za-z0-9_-]+))?\/?$/))) {
      var sid = m[1] || '';
      if (sid && !(byId[sid] && window.GERI_SIM && window.GERI_SIM[sid])) {
        history.replaceState(null, '', '#/sim');
        sid = '';
      }
      showSim(sid);
    } else if (/^#\/favs\/?$/.test(h)) {
      state.favOnly = true; state.cat = 'all'; state.sex = 'all'; state.q = '';
      syncFilterUI();
      showHome();
    } else if ((m = h.match(/^#\/cat\/([A-Za-z0-9_-]+)\/?$/))) {
      var cid = m[1];
      if (cid !== 'all' && !catMap[cid]) { history.replaceState(null, '', '#/'); cid = 'all'; }
      state.cat = cid; state.favOnly = false; state.sex = 'all'; state.q = '';
      syncFilterUI();
      showHome();
    } else if (/^#\/install\/?$/.test(h)) {
      showHome();
      openInstall();
    } else {
      if (h && h !== '#/' && h !== '#' && h !== '#main') history.replaceState(null, '', '#/');
      showHome();
    }
    updateNav(location.hash);
    if (!opts || !opts.keepScroll) window.scrollTo(0, 0);
  }

  /* ---------- drawer (side menu) ---------- */
  var drawerLastFocus = null;
  function openDrawer() {
    var d = $('#sideMenu'), bd = $('#drawerBackdrop'), btn = $('#menuBtn');
    if (!d || d.classList.contains('open')) return;
    var ae = document.activeElement;
    drawerLastFocus = (ae && ae !== document.body && ae.offsetParent !== null) ? ae : null;
    if (bd) { bd.hidden = false; void bd.offsetWidth; bd.classList.add('show'); }
    d.classList.add('open');
    d.setAttribute('aria-hidden', 'false');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
    var cl = $('#menuClose');
    if (cl) cl.focus();
  }
  function closeDrawer(silent) {
    var d = $('#sideMenu'), bd = $('#drawerBackdrop'), btn = $('#menuBtn');
    if (!d || !d.classList.contains('open')) return;
    d.classList.remove('open');
    d.setAttribute('aria-hidden', 'true');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    if (bd) {
      bd.classList.remove('show');
      setTimeout(function () { if (!bd.classList.contains('show')) bd.hidden = true; }, 320);
    }
    document.body.classList.remove('menu-open');
    if (!silent) {
      if (drawerLastFocus && typeof drawerLastFocus.focus === 'function' && drawerLastFocus.offsetParent !== null) drawerLastFocus.focus();
      else if (btn) btn.focus();
    }
  }
  function trapDrawerFocus(e) {
    var d = $('#sideMenu');
    if (!d || !d.classList.contains('open') || e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled])', d).filter(function (el) { return el.offsetParent !== null && !el.hidden; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!d.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }

  /* ---------- install modal ---------- */
  var installLastFocus = null;
  function openInstall() {
    var m = $('#installModal');
    if (!m || !m.hidden) return;
    var ae = document.activeElement;
    installLastFocus = (ae && ae !== document.body && ae.offsetParent !== null) ? ae : null;
    m.hidden = false;
    void m.offsetWidth;
    m.classList.add('show');
    document.body.classList.add('modal-open');
    var c = $('#installClose');
    if (c) c.focus();
  }
  function closeInstall() {
    var m = $('#installModal');
    if (!m || m.hidden) return;
    m.classList.remove('show');
    document.body.classList.remove('modal-open');
    setTimeout(function () { if (!m.classList.contains('show')) m.hidden = true; }, 240);
    if (location.hash === '#/install') {
      history.replaceState(null, '', '#/');
      updateNav('#/');
    }
    if (installLastFocus && typeof installLastFocus.focus === 'function' && installLastFocus.offsetParent !== null) installLastFocus.focus();
    else {
      var btn = $('#installBtn');
      if (btn && !btn.hidden && btn.offsetParent !== null) btn.focus();
    }
    installLastFocus = null;
  }

  /* ---------- font size & language ---------- */
  function applyFont() {
    var pct = FONT_STEPS[state.fontIdx];
    document.documentElement.style.fontSize = (16 * pct / 100) + 'px';
    $$('.font-btn').forEach(function (b) {
      var isUp = b.getAttribute('data-font') === 'up';
      b.disabled = isUp ? state.fontIdx === FONT_STEPS.length - 1 : state.fontIdx === 0;
    });
  }

  function applyLang() {
    var dict = I18N[state.lang] || {};
    var html = document.documentElement;
    html.lang = state.lang === 'fr' ? 'fr' : 'ar';
    html.dir = dict.dir || (state.lang === 'fr' ? 'ltr' : 'rtl');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('.lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'fr') return;
    if (state.lang === lang) return;
    state.lang = lang;
    saveLang();
    var y = window.scrollY || 0;
    applyLang();
    renderStats();
    renderCategoryChips();
    renderDrawerCats();
    renderFooterCats();
    renderSimCatChips();
    route({ keepScroll: true });
    window.scrollTo(0, y);
  }

  /* ---------- install & PWA ---------- */
  function setupPWA() {
    var deferred = null;
    var pwaBtn = $('#pwaBtn');

    try {
      nativeApp = !!(window.RafiqNative && typeof window.RafiqNative.isApp === 'function' && window.RafiqNative.isApp());
    } catch (e) { nativeApp = false; }

    if (nativeApp) {
      var ib = $('#installBtn'); if (ib) ib.hidden = true;
      var inote = $('#installedNote'); if (inote) inote.hidden = false;
      var iopts = $('#installOpts'); if (iopts) iopts.hidden = true;
      var st = $('#stepsTitle'); if (st) st.hidden = true;
      var stps = $('#installSteps'); if (stps) stps.hidden = true;
      var dl = $('#drawerInstallLink'); if (dl) dl.hidden = true;
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = e;
      if (pwaBtn && !window.matchMedia('(display-mode: standalone)').matches) pwaBtn.hidden = false;
    });
    if (pwaBtn) pwaBtn.addEventListener('click', function () {
      if (!deferred) { toast(t('pwaManual')); return; }
      deferred.prompt();
      deferred.userChoice.then(function (choice) {
        if (choice && choice.outcome === 'accepted') { toast(t('toastInstalledPrompt')); closeInstall(); }
        deferred = null;
        pwaBtn.hidden = true;
      });
    });
    window.addEventListener('appinstalled', function () {
      if (pwaBtn) pwaBtn.hidden = true;
      toast(t('toastInstalled'));
    });

    function setOnline() {
      var pill = $('#offlinePill');
      if (pill) pill.hidden = navigator.onLine !== false;
    }
    window.addEventListener('online', setOnline);
    window.addEventListener('offline', setOnline);
    setOnline();

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener('statechange', function () {
            if (nw.state === 'installed' && navigator.serviceWorker.controller) {
              toast(t('toastUpdate'), t('reload'), function () { location.reload(); });
            }
          });
        });
      }).catch(function () { /* offline file mode */ });
    }
  }

  /* ---------- events ---------- */
  function bindEvents() {
    var search = $('#searchInput');
    var clearBtn = $('#searchClear');
    search.addEventListener('input', function () {
      state.q = search.value;
      clearBtn.hidden = !search.value;
      renderList();
    });
    clearBtn.addEventListener('click', function () {
      search.value = '';
      state.q = '';
      clearBtn.hidden = true;
      search.focus();
      renderList();
    });

    $('#categoryChips').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-cat]');
      if (!chip) return;
      state.cat = chip.getAttribute('data-cat');
      state.favOnly = false;
      var ff = $('#favFilter');
      if (ff) { ff.classList.remove('active'); ff.setAttribute('aria-pressed', 'false'); }
      renderCategoryChips();
      renderList();
      syncHashForFilters();
    });

    $$('.sex-chip').forEach(function (b) {
      b.addEventListener('click', function () {
        state.sex = b.getAttribute('data-sex');
        $$('.sex-chip').forEach(function (x) {
          var on = x === b;
          x.classList.toggle('active', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderList();
      });
    });

    var favFilter = $('#favFilter');
    favFilter.addEventListener('click', function () {
      state.favOnly = !state.favOnly;
      favFilter.classList.toggle('active', state.favOnly);
      favFilter.setAttribute('aria-pressed', state.favOnly ? 'true' : 'false');
      renderList();
      syncHashForFilters();
    });

    $('#resetFilters').addEventListener('click', function () {
      state.q = ''; state.cat = 'all'; state.sex = 'all'; state.favOnly = false;
      search.value = '';
      clearBtn.hidden = true;
      syncFilterUI();
      syncHashForFilters();
    });

    document.addEventListener('click', function (e) {
      var favBtn = e.target.closest('[data-fav]');
      if (favBtn) {
        toggleFav(favBtn.getAttribute('data-fav'));
        var lbl = favBtn.querySelector('.fav-label');
        if (lbl) lbl.textContent = favs[favBtn.getAttribute('data-fav')] ? t('inFav') : t('addFav');
      }
    });

    $$('.lang-btn').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    $('#backBtn').addEventListener('click', function () { location.hash = '#/'; });

    var skip = $('.skip-link');
    if (skip) skip.addEventListener('click', function (e) {
      e.preventDefault();
      var main = $('#main');
      if (main) { main.focus(); main.scrollIntoView(); }
    });

    $$('.font-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var dir = b.getAttribute('data-font');
        if (dir === 'up' && state.fontIdx < FONT_STEPS.length - 1) state.fontIdx++;
        else if (dir === 'down' && state.fontIdx > 0) state.fontIdx--;
        else return;
        applyFont(); saveFont();
        toast(t('toastFont', { pct: FONT_STEPS[state.fontIdx] }));
      });
    });

    /* drawer */
    $('#menuBtn').addEventListener('click', openDrawer);
    $('#menuClose').addEventListener('click', function () { closeDrawer(); });
    $('#drawerBackdrop').addEventListener('click', function () { closeDrawer(); });
    $$('#sideMenu a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function () {
        var href = a.getAttribute('href');
        closeDrawer(true);
        if (href === location.hash && href === '#/install') openInstall();
      });
    });

    /* install modal */
    $('#installBtn').addEventListener('click', openInstall);
    $('#installClose').addEventListener('click', closeInstall);
    $('#installModal').addEventListener('click', function (e) { if (e.target === this) closeInstall(); });

    /* sim hub picker */
    $('#simCatChips').addEventListener('click', function (e) {
      var chip = e.target.closest('[data-simcat]');
      if (!chip) return;
      state.simPickCat = chip.getAttribute('data-simcat');
      renderSimCatChips();
      renderSimPick();
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!$('#installModal').hidden) { closeInstall(); return; }
        if (window.RafiqSim && typeof window.RafiqSim.isOrganOpen === 'function' && window.RafiqSim.isOrganOpen()) {
          window.RafiqSim.closeOrgan();
          e.preventDefault();
          return;
        }
        if ($('#sideMenu').classList.contains('open')) { closeDrawer(); return; }
        if (!$('#viewDetail').hidden) { location.hash = '#/'; return; }
      }
      if (e.key === 'Tab') { trapDrawerFocus(e); return; }
      if (e.key === '/' && document.activeElement !== search && !$('#viewHome').hidden &&
          $('#installModal').hidden && !$('#sideMenu').classList.contains('open')) {
        e.preventDefault(); search.focus();
      }
    });
  }

  /* ---------- init ---------- */
  function init() {
    loadStorage();
    applyLang();
    applyFont();
    renderStats();
    renderCategoryChips();
    renderDrawerCats();
    renderFooterCats();
    renderSimCatChips();
    bindEvents();
    setupPWA();
    updateFavUI();
    window.addEventListener('hashchange', function () { route(); });
    route();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

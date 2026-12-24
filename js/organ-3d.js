/* رفيق المسنّ — مجسمات ثلاثية الأبعاد تفاعلية للأعضاء (عرض مقرّب عند النقر على نقطة المرض) */
(function () {
  'use strict';

  var THREE = null;
  var S = null;
  var seed = 20261221;
  var FOV = 32;

  function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
  function frac(x) { return x - Math.floor(x); }
  function gauss(x, mu, sig) { var d = (x - mu) / sig; return Math.exp(-0.5 * d * d); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function rgbaOf(hex, a) {
    var n = parseInt(String(hex).replace('#', ''), 16);
    if (isNaN(n)) return 'rgba(255,92,107,' + a + ')';
    return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  /* ====================== materials & geometry helpers ====================== */
  function mk(color, o) {
    o = o || {};
    var p = {
      color: color,
      roughness: o.rough != null ? o.rough : 0.45,
      metalness: o.metal != null ? o.metal : 0.02,
      emissive: (function () { var em = o.emissive === undefined ? color : (o.emissive || 0x000000); return em ? new THREE.Color(em).multiplyScalar(0.45).getHex() : 0x000000; })(),
      emissiveIntensity: o.ei != null ? o.ei : 0.05
    };
    var mat;
    if (o.physical) {
      p.clearcoat = o.clearcoat != null ? o.clearcoat : 0.5;
      p.clearcoatRoughness = o.ccr != null ? o.ccr : 0.35;
      mat = new THREE.MeshPhysicalMaterial(p);
    } else {
      mat = new THREE.MeshStandardMaterial(p);
    }
    if (o.bump) { mat.bumpMap = o.bump; mat.bumpScale = o.bumpScale != null ? o.bumpScale : 0.02; }
    if (o.opacity != null) { mat.transparent = true; mat.opacity = o.opacity; mat.depthWrite = o.depthWrite != null ? o.depthWrite : false; }
    if (o.side) mat.side = o.side;
    return mat;
  }

  function ell(mat, x, y, z, sx, sy, sz, rx, ry, rz) {
    var m = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 28), mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    return m;
  }

  function blob(mat, x, y, z, sx, sy, sz, amp, freq, rx, ry, rz) {
    var g = new THREE.SphereGeometry(1, 46, 32);
    var pos = g.attributes.position;
    var f = freq || 3.2, a = amp == null ? 0.04 : amp;
    for (var i = 0; i < pos.count; i++) {
      var px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i);
      var n = 1 + a * (Math.sin(px * f + 1.3) * Math.sin(py * f * 0.9 + pz * f * 0.6 + 0.7)
        + 0.55 * Math.sin(pz * f * 1.2 + px * f * 0.8 + 2.1) * Math.cos(py * f * 0.7 + 0.4));
      pos.setXYZ(i, px * n, py * n, pz * n);
    }
    g.computeVertexNormals();
    var m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    return m;
  }

  function curveOf(pts, closed) {
    return new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }), !!closed);
  }
  function tube(mat, pts, radius, radial, segs) {
    var curve = curveOf(pts, false);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, segs || Math.max(24, pts.length * 8), radius, radial || 12, false), mat);
  }
  function tubeAlong(mat, curve, radius, radial, segs) {
    return new THREE.Mesh(new THREE.TubeGeometry(curve, segs || 48, radius, radial || 12, false), mat);
  }
  function tor(mat, x, y, z, R, r, rx, ry, rz, arc, seg) {
    var m = new THREE.Mesh(new THREE.TorusGeometry(R, r, 12, seg || 48, arc || Math.PI * 2), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx || 0, ry || 0, rz || 0);
    return m;
  }
  function cap(mat, r, len, x, y, z, alongX) {
    var m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 8, 20), mat);
    m.position.set(x, y, z);
    if (alongX) m.rotation.z = Math.PI / 2;
    return m;
  }
  function slab(mat, w, h, d, r) {
    var sh = new THREE.Shape();
    var x = -w / 2, y = -h / 2, rr = Math.min(r, h / 2, w / 2);
    sh.moveTo(x + rr, y);
    sh.lineTo(x + w - rr, y); sh.quadraticCurveTo(x + w, y, x + w, y + rr);
    sh.lineTo(x + w, y + h - rr); sh.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    sh.lineTo(x + rr, y + h); sh.quadraticCurveTo(x, y + h, x, y + h - rr);
    sh.lineTo(x, y + rr); sh.quadraticCurveTo(x, y, x + rr, y);
    var g = new THREE.ExtrudeGeometry(sh, { depth: d - 0.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3, curveSegments: 8 });
    g.translate(0, 0, -(d - 0.1) / 2);
    return new THREE.Mesh(g, mat);
  }
  function boneCyl(r, h) {
    var rr = r * 0.62;
    var pts = [
      new THREE.Vector2(0.0001, -h / 2), new THREE.Vector2(rr, -h / 2), new THREE.Vector2(r * 0.93, -h * 0.36),
      new THREE.Vector2(r, -h * 0.16), new THREE.Vector2(r, h * 0.16), new THREE.Vector2(r * 0.93, h * 0.36),
      new THREE.Vector2(rr, h / 2), new THREE.Vector2(0.0001, h / 2)
    ];
    return new THREE.LatheGeometry(pts, 36);
  }
  function sphPt(r, lat, lon) {
    return [r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon)];
  }

  /* ====================== procedural textures ====================== */
  function dataTex(draw, w, h, repeat, srgb) {
    var c = document.createElement('canvas');
    c.width = w || 256; c.height = h || 256;
    draw(c.getContext('2d'), c.width, c.height);
    var t = new THREE.CanvasTexture(c);
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
    t.anisotropy = 4;
    return t;
  }
  function radialCanvasTex(stops, size) {
    size = size || 128;
    return dataTex(function (g, w, h) {
      var gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
      g.fillStyle = gr; g.fillRect(0, 0, w, h);
    }, size, size, false, true);
  }
  function ringSpriteTex() { return radialCanvasTex([[0, 'rgba(255,255,255,0)'], [0.34, 'rgba(255,255,255,0.10)'], [0.62, 'rgba(255,255,255,0.95)'], [0.78, 'rgba(255,255,255,0.28)'], [1, 'rgba(255,255,255,0)']]); }
  function dotSpriteTex() { return radialCanvasTex([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']], 64); }
  function floorGlowTex(hex) { return radialCanvasTex([[0, rgbaOf(hex, 0.5)], [0.4, rgbaOf(hex, 0.2)], [1, rgbaOf(hex, 0)]], 256); }
  function floorShadowTex() { return radialCanvasTex([[0, 'rgba(0,0,0,0.62)'], [0.55, 'rgba(0,0,0,0.3)'], [1, 'rgba(0,0,0,0)']], 256); }

  function gyriTex() {
    return dataTex(function (g, w, h) {
      g.fillStyle = '#8c8c8c'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 190; i++) {
        var x = rnd() * w, y = rnd() * h;
        g.strokeStyle = i % 3 === 0 ? 'rgba(215,215,215,.7)' : 'rgba(26,26,26,.8)';
        g.lineWidth = 4 + rnd() * 4; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x, y);
        g.bezierCurveTo(x + (rnd() - 0.5) * 90, y + (rnd() - 0.5) * 90, x + (rnd() - 0.5) * 110, y + (rnd() - 0.5) * 110, x + (rnd() - 0.5) * 80, y + (rnd() - 0.5) * 80);
        g.stroke();
      }
    }, 512, 512, true);
  }
  function vesselTex() {
    return dataTex(function (g, w, h) {
      g.fillStyle = '#969696'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 54; i++) {
        var x = rnd() * w, y = rnd() * h;
        g.strokeStyle = 'rgba(40,40,40,.75)';
        g.lineWidth = 2.5 + rnd() * 3; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x, y);
        g.bezierCurveTo(x + (rnd() - 0.5) * 120, y + (rnd() - 0.5) * 120, x + (rnd() - 0.5) * 140, y + (rnd() - 0.5) * 140, x + (rnd() - 0.5) * 120, y + (rnd() - 0.5) * 120);
        g.stroke();
      }
    }, 512, 512, true);
  }
  function poresTex() {
    return dataTex(function (g, w, h) {
      g.fillStyle = '#8e8e8e'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 620; i++) {
        var x = rnd() * w, y = rnd() * h, r = 1 + rnd() * 3.2;
        g.fillStyle = rnd() > 0.45 ? 'rgba(40,40,40,.55)' : 'rgba(225,225,225,.5)';
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    }, 256, 256, true);
  }
  function lobuleTex() {
    return dataTex(function (g, w, h) {
      g.fillStyle = '#909090'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 150; i++) {
        var x = rnd() * w, y = rnd() * h, r = 12 + rnd() * 22;
        var gr = g.createRadialGradient(x, y, r * 0.2, x, y, r);
        gr.addColorStop(0, 'rgba(215,215,215,.55)');
        gr.addColorStop(0.72, 'rgba(120,120,120,.25)');
        gr.addColorStop(1, 'rgba(30,30,30,.75)');
        g.fillStyle = gr;
        g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
      }
    }, 512, 512, true);
  }
  function fibersTex() {
    return dataTex(function (g, w, h) {
      g.fillStyle = '#828282'; g.fillRect(0, 0, w, h);
      for (var x = 0; x < w; x += 6) {
        var v = 128 + Math.round(52 * Math.sin(x * 0.09) + (rnd() - 0.5) * 44);
        g.fillStyle = 'rgb(' + v + ',' + v + ',' + v + ')';
        g.fillRect(x, 0, 3.4, h);
      }
    }, 512, 256, true);
  }
  function irisTex() {
    return dataTex(function (g, w, h) {
      var cx = w / 2, cy = h / 2, R = w / 2;
      var grd = g.createRadialGradient(cx, cy, R * 0.28, cx, cy, R);
      grd.addColorStop(0, '#8a5a26');
      grd.addColorStop(0.45, '#b07a36');
      grd.addColorStop(0.8, '#6d441c');
      grd.addColorStop(1, '#2a1a0c');
      g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
      for (var i = 0; i < 420; i++) {
        var a = rnd() * Math.PI * 2;
        var r0 = R * (0.26 + rnd() * 0.10), r1 = R * (0.62 + rnd() * 0.35);
        g.strokeStyle = rnd() > 0.5 ? 'rgba(255,214,150,.32)' : 'rgba(50,26,8,.38)';
        g.lineWidth = 1 + rnd() * 2.2;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        g.lineTo(cx + Math.cos(a + (rnd() - 0.5) * 0.1) * r1, cy + Math.sin(a + (rnd() - 0.5) * 0.1) * r1);
        g.stroke();
      }
      g.strokeStyle = 'rgba(255,226,170,.3)'; g.lineWidth = R * 0.05;
      g.beginPath(); g.arc(cx, cy, R * 0.47, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = 'rgba(18,10,4,.85)'; g.lineWidth = R * 0.075;
      g.beginPath(); g.arc(cx, cy, R * 0.965, 0, Math.PI * 2); g.stroke();
      g.fillStyle = '#050505'; g.beginPath(); g.arc(cx, cy, R * 0.3, 0, Math.PI * 2); g.fill();
    }, 512, 512, false, true);
  }

  /* ====================== DOM icons ====================== */
  var ICON_ROT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/></svg>';
  var ICON_RESET = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v3.4M12 17.8v3.4M2.8 12h3.4M17.8 12h3.4"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
  var ICON_BACK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>';
  var ICON_MOVE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 0 1 13.6-5.7"/><path d="M18 3v4h-4"/><path d="M20 12a8 8 0 0 1-13.6 5.7"/><path d="M6 21v-4h4"/></svg>';

  /* ====================== registry ====================== */
  var BUILDERS = {};
  BUILDERS.heart = buildHeart;
  BUILDERS.brain = buildBrain;
  BUILDERS.lungs = buildLungs;
  BUILDERS.stomach = buildStomach;
  BUILDERS.pancreas = buildPancreas;
  BUILDERS.kidneys = buildKidneys;
  BUILDERS.bladder = buildBladder;
  BUILDERS.prostate = buildProstate;
  BUILDERS.thyroid = buildThyroid;
  BUILDERS.intestines = buildIntestines;
  BUILDERS.vessels = buildVessels;
  BUILDERS.spine = buildSpine;
  BUILDERS.joints = buildJoints;
  BUILDERS.eyes = buildEyes;
  BUILDERS.ear = buildEar;
  BUILDERS.muscle = buildMuscle;
  BUILDERS.skin = buildSkin;
  BUILDERS.nerves = buildNerves;
  /* __REGISTER__ */

  /* ====================== viewer ====================== */
  function open(overlay, opts) {
    close();
    if (!overlay || !opts || !opts.THREE) return false;
    var builder = BUILDERS[opts.organ];
    if (!builder) return false;
    THREE = opts.THREE;
    seed = 20261221;

    var L = opts.labels || {};
    var reduced = !!opts.reduced;
    var prevFocus = document.activeElement;
    var accentHex = opts.accent || '#ff5c6b';

    overlay.hidden = false;
    overlay.classList.add('is-open');
    overlay.innerHTML =
      '<canvas class="organ-canvas" aria-hidden="true"></canvas>' +
      '<div class="organ-head">' +
        '<div class="organ-title">' +
          '<span class="organ-kicker"></span>' +
          '<strong class="organ-name"></strong>' +
          '<span class="organ-lesion"></span>' +
        '</div>' +
        '<div class="organ-tools">' +
          '<button type="button" class="organ-tool organ-auto" aria-pressed="false"></button>' +
          '<button type="button" class="organ-tool organ-reset"></button>' +
          '<button type="button" class="organ-tool organ-close"></button>' +
        '</div>' +
      '</div>' +
      '<div class="organ-hotspot-label"></div>' +
      '<div class="organ-bottom">' +
        '<span class="organ-hint">' + ICON_MOVE + '<span></span></span>' +
        '<button type="button" class="organ-back">' + ICON_BACK + '<span></span></button>' +
      '</div>' +
      '<div class="organ-fallback" hidden><strong></strong><span></span></div>';

    var elCanvas = overlay.querySelector('.organ-canvas');
    var elKicker = overlay.querySelector('.organ-kicker');
    var elName = overlay.querySelector('.organ-name');
    var elLesion = overlay.querySelector('.organ-lesion');
    var elHotLabel = overlay.querySelector('.organ-hotspot-label');
    var elHintBox = overlay.querySelector('.organ-hint');
    var elHint = elHintBox.querySelector('span');
    var elBack = overlay.querySelector('.organ-back');
    var elBackTxt = elBack.querySelector('span');
    var btnAuto = overlay.querySelector('.organ-auto');
    var btnReset = overlay.querySelector('.organ-reset');
    var btnClose = overlay.querySelector('.organ-close');
    var elFallback = overlay.querySelector('.organ-fallback');

    btnAuto.innerHTML = ICON_ROT;
    btnReset.innerHTML = ICON_RESET;
    btnClose.innerHTML = ICON_CLOSE;

    elKicker.textContent = L.badge || '3D';
    elName.textContent = L.organ || '';
    var lesion = L.lesion || L.organ || '';
    elLesion.textContent = lesion;
    if (!L.organ || lesion === L.organ) elLesion.hidden = true;
    elHotLabel.textContent = lesion;
    elHint.textContent = L.hint || '';
    elBackTxt.textContent = L.back || '';
    btnClose.setAttribute('aria-label', L.close || '');
    btnClose.title = L.close || '';
    btnAuto.setAttribute('aria-label', L.auto || '');
    btnAuto.title = L.auto || '';
    btnReset.setAttribute('aria-label', L.reset || '');
    btnReset.title = L.reset || '';
    elBack.setAttribute('aria-label', L.back || '');
    elFallback.querySelector('strong').textContent = L.fallbackTitle || '';
    elFallback.querySelector('span').textContent = L.fallbackText || '';

    var s = {
      overlay: overlay, opts: opts, prevFocus: prevFocus, ac: new AbortController(),
      hasGL: false, renderer: null, scene: null, camera: null, pivot: null, model: null, root: null,
      hs: null, hsRing: null, hsDot: null, hsLight: null, ringMat: null,
      raf: 0, running: false, ro: null, io: null,
      reduced: reduced, auto: !reduced, dirty: true,
      w: 1, h: 1, rotY: 0, rotX: 0, velY: 0, baseY: -0.38, tilt: 0.10,
      curDist: 4, distTarget: 4, fitD: 4, curInit: false,
      drag: null, ptrs: {}, pinch: null, t0: performance.now(), lastNow: 0, beatAcc: 0
    };
    S = s;

    function requestClose(e) {
      if (e) e.preventDefault();
      if (typeof opts.onClose === 'function') opts.onClose();
      else close();
    }
    function resetView() {
      s.rotY = s.baseY; s.rotX = s.tilt; s.velY = 0;
      s.distTarget = s.fitD; s.curDist = s.fitD; s.dirty = true;
    }
    btnClose.addEventListener('click', requestClose, { signal: s.ac.signal });
    elBack.addEventListener('click', requestClose, { signal: s.ac.signal });
    btnAuto.addEventListener('click', function () {
      if (S !== s) return;
      s.auto = !s.auto;
      btnAuto.setAttribute('aria-pressed', s.auto ? 'true' : 'false');
      s.dirty = true;
    }, { signal: s.ac.signal });
    btnReset.addEventListener('click', function () {
      if (S !== s) return;
      resetView();
    }, { signal: s.ac.signal });
    btnAuto.setAttribute('aria-pressed', s.auto ? 'true' : 'false');
    overlay.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = [btnAuto, btnReset, btnClose, elBack].filter(function (b) { return !b.hidden && b.offsetParent !== null; });
      if (!f.length) return;
      var idx = f.indexOf(document.activeElement);
      if (e.shiftKey && idx <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (idx === -1 || idx === f.length - 1)) { e.preventDefault(); f[0].focus(); }
    }, { signal: s.ac.signal });

    /* ---- WebGL scene ---- */
    try {
      var renderer = new THREE.WebGLRenderer({ canvas: elCanvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      s.renderer = renderer;

      var accentCol = new THREE.Color(accentHex);
      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60);
      s.scene = scene; s.camera = camera;

      scene.add(new THREE.HemisphereLight(0xeef1f2, 0x262422, 0.80));
      var keyL = new THREE.DirectionalLight(0xffffff, 2.1); keyL.position.set(2.4, 3.2, 4.0); scene.add(keyL);
      var rimL = new THREE.DirectionalLight(accentCol.getHex(), 0.9); rimL.position.set(-3.2, 1.6, -2.6); scene.add(rimL);
      var fillL = new THREE.DirectionalLight(0xfff2e0, 0.55); fillL.position.set(-2.2, -1.8, 2.6); scene.add(fillL);
      var backL = new THREE.DirectionalLight(0xdfe8ee, 0.6); backL.position.set(0.5, 0.6, -4.0); scene.add(backL);

      var model = builder(opts);
      s.model = model;
      var ext = model.extent || 1.0;
      var floorY = -(ext * 0.96);

      var root = new THREE.Group();
      scene.add(root);
      s.root = root;

      var shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5),
        new THREE.MeshBasicMaterial({ map: floorShadowTex(), transparent: true, opacity: 0.62, depthWrite: false }));
      shadow.rotation.x = -Math.PI / 2; shadow.position.y = floorY; root.add(shadow);
      var glow = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 3.3),
        new THREE.MeshBasicMaterial({ map: floorGlowTex(accentHex), transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.rotation.x = -Math.PI / 2; glow.position.y = floorY + 0.004; root.add(glow);
      s.ringMat = new THREE.MeshBasicMaterial({ color: accentCol.getHex(), transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      var ring1 = new THREE.Mesh(new THREE.RingGeometry(0.74, 0.752, 80), s.ringMat);
      ring1.rotation.x = -Math.PI / 2; ring1.position.y = floorY + 0.006; root.add(ring1);
      var ring2 = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.468, 64), s.ringMat.clone());
      ring2.material.opacity = 0.20; ring2.rotation.x = -Math.PI / 2; ring2.position.y = floorY + 0.006; root.add(ring2);

      var pivot = new THREE.Group();
      root.add(pivot);
      pivot.add(model.group);
      s.pivot = pivot;

      var hpt = model.hotspot || [0, 0, 0.6];
      var hs = new THREE.Group();
      hs.position.set(hpt[0], hpt[1], hpt[2]);
      pivot.add(hs);
      s.hs = hs;
      s.hsRing = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringSpriteTex(), color: 0xff5c6b, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
      s.hsRing.scale.set(0.42, 0.42, 1); s.hsRing.renderOrder = 30; hs.add(s.hsRing);
      s.hsDot = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotSpriteTex(), color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
      s.hsDot.scale.set(0.13, 0.13, 1); s.hsDot.renderOrder = 31; hs.add(s.hsDot);
      s.hsLight = new THREE.PointLight(0xff4d5e, 1.0, 1.5, 2);
      hs.add(s.hsLight);

      s.baseY = model.rotY != null ? model.rotY : -0.38;
      s.tilt = model.tilt != null ? model.tilt : 0.10;
      s.rotY = s.baseY; s.rotX = s.tilt;
      s.hasGL = true;
    } catch (err) {
      s.hasGL = false;
      try {
        if (s.scene) {
          s.scene.traverse(function (o) {
            if (o.geometry) { try { o.geometry.dispose(); } catch (e) {} }
            if (o.material) {
              var mats = Array.isArray(o.material) ? o.material : [o.material];
              mats.forEach(function (mt) { if (mt.map) { try { mt.map.dispose(); } catch (e) {} } try { mt.dispose(); } catch (e) {} });
            }
          });
        }
        if (s.renderer) {
          s.renderer.dispose();
          if (s.renderer.forceContextLoss) s.renderer.forceContextLoss();
        }
      } catch (e) {}
      s.renderer = null; s.scene = null; s.model = null;
    }

    if (!s.hasGL) {
      elCanvas.style.display = 'none';
      elFallback.hidden = false;
      elHintBox.style.display = 'none';
      btnAuto.hidden = true; btnReset.hidden = true;
      elHotLabel.style.display = 'none';
      try { btnClose.focus({ preventScroll: true }); } catch (e) {}
      return true;
    }

    var tanHalf = Math.tan(FOV * Math.PI / 360);
    var hitV = new THREE.Vector3();
    var m0 = s.model;

    function resize() {
      if (S !== s || !s.hasGL) return;
      var w = overlay.clientWidth, h = overlay.clientHeight;
      if (!w || !h) return;
      var first = !s.curInit;
      var prevFit = s.fitD;
      s.w = w; s.h = h;
      s.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      s.renderer.setSize(w, h, false);
      s.camera.aspect = w / h;
      s.camera.updateProjectionMatrix();
      var aspect = w / h;
      var ext2 = m0.extent || 1.0;
      var fd = Math.max(m0.dist || 0, (ext2 * 1.07) / tanHalf);
      if (aspect < 0.95) fd = Math.max(fd, (ext2 * 0.97) / (tanHalf * aspect));
      s.fitD = fd;
      if (first) { s.curInit = true; s.curDist = fd; s.distTarget = fd; }
      else { s.distTarget = clamp(s.distTarget * (fd / prevFit), fd * 0.62, fd * 1.55); s.curDist = clamp(s.curDist * (fd / prevFit), fd * 0.62, fd * 1.55); }
      s.dirty = true;
    }
    resize();
    if ('ResizeObserver' in window) {
      s.ro = new ResizeObserver(function () { resize(); });
      s.ro.observe(overlay);
    } else {
      window.addEventListener('resize', resize, { signal: s.ac.signal });
    }

    /* ---- pointer controls ---- */
    function ptrList() { return Object.keys(s.ptrs).map(function (k) { return s.ptrs[k]; }); }
    function pinchDist() {
      var a = ptrList();
      if (a.length < 2) return 0;
      return Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y);
    }
    function zoomClamp(d) { return clamp(d, s.fitD * 0.62, s.fitD * 1.55); }

    elCanvas.addEventListener('pointerdown', function (e) {
      if (S !== s) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      s.ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { elCanvas.setPointerCapture(e.pointerId); } catch (err) {}
      var n = ptrList().length;
      if (n === 1) {
        s.drag = { id: String(e.pointerId), x: e.clientX, y: e.clientY };
        s.velY = 0;
        elCanvas.classList.add('dragging');
      } else if (n === 2) {
        s.pinch = { d: pinchDist(), base: s.distTarget };
        s.drag = null;
        elCanvas.classList.remove('dragging');
      }
      s.dirty = true;
    }, { signal: s.ac.signal });

    elCanvas.addEventListener('pointermove', function (e) {
      if (S !== s) return;
      if (s.ptrs[e.pointerId]) { s.ptrs[e.pointerId].x = e.clientX; s.ptrs[e.pointerId].y = e.clientY; }
      if (s.pinch && ptrList().length >= 2) {
        var nd = pinchDist();
        if (nd > 0) s.distTarget = zoomClamp(s.pinch.base * (s.pinch.d / nd));
        s.dirty = true;
        return;
      }
      if (!s.drag || String(e.pointerId) !== s.drag.id) return;
      var dx = e.clientX - s.drag.x, dy = e.clientY - s.drag.y;
      s.drag.x = e.clientX; s.drag.y = e.clientY;
      s.rotY += dx * 0.0085;
      s.velY = dx * 0.0085 * 26;
      s.rotX = clamp(s.rotX + dy * 0.0055, -1.15, 1.15);
      s.dirty = true;
    }, { signal: s.ac.signal });

    function endPtr(e) {
      if (S !== s) return;
      delete s.ptrs[e.pointerId];
      if (s.pinch) {
        s.pinch = null;
        var keys = Object.keys(s.ptrs);
        if (keys.length === 1) {
          var p = s.ptrs[keys[0]];
          s.drag = { id: keys[0], x: p.x, y: p.y };
          elCanvas.classList.add('dragging');
        }
        s.dirty = true;
        return;
      }
      if (s.drag && String(e.pointerId) === s.drag.id) {
        s.drag = null;
        elCanvas.classList.remove('dragging');
      }
      s.dirty = true;
    }
    elCanvas.addEventListener('pointerup', endPtr, { signal: s.ac.signal });
    elCanvas.addEventListener('pointercancel', endPtr, { signal: s.ac.signal });
    elCanvas.addEventListener('wheel', function (e) {
      if (S !== s) return;
      e.preventDefault();
      s.distTarget = zoomClamp(s.distTarget * Math.exp((e.deltaY || 0) * 0.0011));
      s.dirty = true;
    }, { signal: s.ac.signal, passive: false });
    elCanvas.addEventListener('dblclick', function () { if (S === s) resetView(); }, { signal: s.ac.signal });

    /* ---- animation loop ---- */
    function step(nowMs) {
      var t = (nowMs - s.t0) / 1000;
      var dt = s.lastNow ? Math.min(0.05, (nowMs - s.lastNow) / 1000) : 0.016;
      s.lastNow = nowMs;
      var mm = s.model;
      var env, br;
      if (s.reduced) { env = 0.3; br = 0; }
      else {
        var bpm = opts.bpm || 76;
        if (opts.irregular) {
          s.beatAcc += dt;
          var iv = 0.44 + 0.15 * Math.sin(s.beatAcc * 9.7);
          if (s.beatAcc >= iv) s.beatAcc = 0;
          env = Math.exp(-s.beatAcc * 11);
          env = env * env + 0.35 * Math.exp(-Math.pow((s.beatAcc - 0.16) * 22, 2));
        } else {
          var ph = frac(t * bpm / 60);
          env = gauss(ph, 0.14, 0.07) + 0.55 * gauss(ph, 0.37, 0.085);
        }
        br = Math.sin(t * Math.PI * 2 * ((opts.breath || 16) / 60));
      }
      if (!s.drag && !s.pinch) {
        if (Math.abs(s.velY) > 0.0006) {
          s.rotY += s.velY * dt;
          s.velY *= Math.pow(0.05, dt);
          if (s.reduced) s.dirty = true;
        } else {
          s.velY = 0;
        }
        if (s.auto && !s.reduced) s.rotY += dt * 0.32;
      }
      s.pivot.rotation.set(s.rotX, s.rotY, 0);
      if (Math.abs(s.curDist - s.distTarget) > 0.0005) {
        s.curDist += (s.distTarget - s.curDist) * (1 - Math.exp(-dt * 9));
        if (s.reduced) s.dirty = true;
      } else {
        s.curDist = s.distTarget;
      }
      s.camera.position.set(0, 0.16, s.curDist);
      s.camera.lookAt(0, 0, 0);
      if (mm.update) mm.update(t, env, br, s.reduced, dt);

      var pz = s.reduced ? 0 : Math.sin(t * 3.6);
      var rs = 0.42 * (1 + 0.16 * pz);
      s.hsRing.scale.set(rs, rs, 1);
      s.hsRing.material.opacity = 0.75 + 0.25 * pz;
      var ds = 0.13 * (1 + 0.20 * pz);
      s.hsDot.scale.set(ds, ds, 1);
      s.hsLight.intensity = 1.0 + 0.6 * (s.reduced ? 0.3 : 0.5 + 0.5 * pz);
      if (s.ringMat && !s.reduced) s.ringMat.opacity = 0.24 + 0.08 * Math.sin(t * 1.6);

      s.renderer.render(s.scene, s.camera);

      hitV.copy(s.hs.position).applyMatrix4(s.pivot.matrixWorld).project(s.camera);
      if (hitV.z > 1 || hitV.z < -1) {
        elHotLabel.style.display = 'none';
      } else {
        var lx = clamp((hitV.x * 0.5 + 0.5) * s.w, 58, Math.max(58, s.w - 58));
        var ly = clamp((-hitV.y * 0.5 + 0.5) * s.h, 74, Math.max(74, s.h - 86));
        elHotLabel.style.display = '';
        elHotLabel.style.left = lx.toFixed(1) + 'px';
        elHotLabel.style.top = ly.toFixed(1) + 'px';
      }
    }
    function frame(now) {
      if (!s.running || S !== s) return;
      s.raf = requestAnimationFrame(frame);
      if (s.reduced && !s.dirty && !s.drag && !s.pinch && Math.abs(s.velY) < 0.0006 && Math.abs(s.curDist - s.distTarget) < 0.0005) return;
      s.dirty = false;
      step(now);
    }
    function start() {
      if (s.running || S !== s) return;
      s.running = true;
      s.lastNow = 0;
      s.raf = requestAnimationFrame(frame);
    }
    function stop() {
      s.running = false;
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
    if ('IntersectionObserver' in window) {
      s.io = new IntersectionObserver(function (ents) {
        if (S !== s) return;
        if (ents[0].isIntersecting && !document.hidden) start(); else stop();
      }, { threshold: 0.04 });
      s.io.observe(overlay);
    } else {
      start();
    }
    document.addEventListener('visibilitychange', function () {
      if (S !== s) return;
      if (document.hidden) stop();
      else {
        var r = overlay.getBoundingClientRect();
        if (r.bottom > 0 && r.top < (window.innerHeight || 800)) start();
      }
    }, { signal: s.ac.signal });

    step(performance.now());
    s.dirty = false;
    try { btnClose.focus({ preventScroll: true }); } catch (e) {}
    return true;
  }

  function close() {
    var s = S;
    if (!s) return;
    S = null;
    s.running = false;
    if (s.raf) { try { cancelAnimationFrame(s.raf); } catch (e) {} }
    try { s.ac.abort(); } catch (e) {}
    if (s.ro) { try { s.ro.disconnect(); } catch (e) {} }
    if (s.io) { try { s.io.disconnect(); } catch (e) {} }
    if (s.renderer) {
      try {
        if (s.scene) {
          s.scene.traverse(function (o) {
            if (o.geometry) { try { o.geometry.dispose(); } catch (e) {} }
            if (o.material) {
              var mats = Array.isArray(o.material) ? o.material : [o.material];
              mats.forEach(function (mt) {
                if (mt.map) { try { mt.map.dispose(); } catch (e) {} }
                if (mt.bumpMap && mt.bumpMap !== mt.map) { try { mt.bumpMap.dispose(); } catch (e) {} }
                try { mt.dispose(); } catch (e) {}
              });
            }
          });
        }
        s.renderer.dispose();
        if (s.renderer.forceContextLoss) s.renderer.forceContextLoss();
      } catch (e) {}
    }
    if (s.overlay) {
      s.overlay.innerHTML = '';
      s.overlay.hidden = true;
      s.overlay.classList.remove('is-open');
    }
    if (s.prevFocus && typeof s.prevFocus.focus === 'function') {
      try { s.prevFocus.focus({ preventScroll: true }); } catch (e) { try { s.prevFocus.focus(); } catch (e2) {} }
    }
  }

  /* ====================== models ====================== */

  function buildHeart() {
    var g = new THREE.Group();
    var vt = vesselTex();
    var mMyo = mk(0x9e2b30, { rough: 0.32, physical: true, clearcoat: 0.55, ccr: 0.4, emissive: 0xff2f52, ei: 0.1, bump: vt, bumpScale: 0.018 });
    var mDark = mk(0x7c2026, { rough: 0.34, physical: true, clearcoat: 0.45, ccr: 0.4, emissive: 0xff2f52, ei: 0.08 });
    var mAtria = mk(0xa9474d, { rough: 0.38, physical: true, clearcoat: 0.45, ccr: 0.4, emissive: 0xff5a70, ei: 0.1 });
    var mAorta = mk(0xc23a3e, { rough: 0.3, physical: true, clearcoat: 0.55, ccr: 0.3, emissive: 0xff8a96, ei: 0.06 });
    var mPulm = mk(0x3f6aa8, { rough: 0.3, physical: true, clearcoat: 0.55, ccr: 0.3, emissive: 0x3f6fd0, ei: 0.12 });
    var mVein = mk(0x4a6aa8, { rough: 0.32, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0x4a66c8, ei: 0.1 });
    var mCor = mk(0xcf3f42, { rough: 0.3, emissive: 0xffb020, ei: 0.35 });
    var mCor2 = mk(0xe2655a, { rough: 0.32, emissive: 0xffc040, ei: 0.3 });

    var h = new THREE.Group();
    // ventricles (apex down-left)
    h.add(blob(mMyo, -0.04, -0.10, 0.02, 0.46, 0.62, 0.44, 0.045, 3.2, 0, 0, 0.35));
    h.add(blob(mMyo, 0.10, -0.02, 0.16, 0.40, 0.52, 0.36, 0.05, 3.0, 0, 0, 0.22));
    h.add(blob(mDark, -0.02, -0.30, -0.02, 0.30, 0.42, 0.30, 0.04, 3.1, 0, 0, 0.4));
    // atria
    h.add(ell(mAtria, -0.34, 0.34, -0.06, 0.24, 0.20, 0.22));
    h.add(ell(mAtria, 0.30, 0.36, 0.02, 0.24, 0.20, 0.22));
    // aorta arching right-back
    h.add(tube(mAorta, [[0.02, 0.34, 0.0], [0.04, 0.58, -0.02], [0.10, 0.74, -0.10], [0.24, 0.78, -0.24], [0.34, 0.66, -0.34], [0.36, 0.42, -0.40]], 0.15, 18, 56));
    // pulmonary artery front + branch
    h.add(tube(mPulm, [[0.14, 0.30, 0.22], [0.10, 0.52, 0.18], [-0.02, 0.62, 0.06], [-0.16, 0.56, -0.02]], 0.125, 16, 40));
    h.add(tube(mPulm, [[-0.02, 0.62, 0.06], [0.10, 0.66, -0.04]], 0.085, 12, 16));
    // superior vena cava
    h.add(tube(mVein, [[0.30, 0.60, 0.02], [0.30, 0.40, 0.04]], 0.095, 14, 12));
    // coronary arteries
    h.add(tube(mCor, [[0.02, 0.32, 0.30], [0.0, 0.12, 0.40], [-0.03, -0.10, 0.42], [-0.06, -0.34, 0.34], [-0.08, -0.56, 0.22]], 0.045, 10, 40));
    h.add(tube(mCor2, [[0.0, 0.14, 0.40], [0.18, 0.06, 0.38], [0.32, -0.04, 0.28], [0.38, -0.20, 0.16]], 0.036, 8, 30));
    h.add(tube(mCor2, [[-0.03, -0.08, 0.42], [-0.22, -0.02, 0.34], [-0.36, -0.10, 0.20]], 0.032, 8, 24));
    h.add(tube(mCor, [[-0.02, 0.02, 0.42], [-0.16, -0.18, 0.36], [-0.24, -0.40, 0.22]], 0.028, 8, 22));
    h.rotation.z = -0.30; h.rotation.y = -0.15;
    g.add(h);

    return {
      group: g, extent: 0.98, dist: 3.7, hotspot: [-0.115, 0.015, 0.448], rotY: -0.40,
      update: function (t, env, br, reduced) {
        var sc = 1 + 0.055 * env;
        h.scale.set(sc, sc, sc);
        mMyo.emissiveIntensity = 0.10 + 0.5 * env;
        mDark.emissiveIntensity = 0.08 + 0.35 * env;
        mAtria.emissiveIntensity = 0.10 + 0.3 * env;
        mCor.emissiveIntensity = 0.25 + 0.35 * env;
      }
    };
  }

  function buildBrain() {
    var g = new THREE.Group();
    var gt = gyriTex();
    var mC = mk(0xd8a79c, { rough: 0.42, physical: true, clearcoat: 0.55, ccr: 0.35, emissive: 0xff8aa6, ei: 0.06, bump: gt, bumpScale: 0.06 });
    var mCb = mk(0xc4918a, { rough: 0.45, physical: true, clearcoat: 0.45, ccr: 0.4, emissive: 0xff7f96, ei: 0.05, bump: gt, bumpScale: 0.045 });
    var mStem = mk(0xd6b39c, { rough: 0.45, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffc0a8, ei: 0.05 });

    // hemispheres (front toward +z)
    g.add(ell(mC, -0.19, 0.12, 0.02, 0.40, 0.34, 0.58, 0, 0.10, 0.04));
    g.add(ell(mC, 0.19, 0.12, 0.02, 0.40, 0.34, 0.58, 0, -0.10, -0.04));
    // temporal lobes
    g.add(ell(mC, -0.26, -0.08, 0.16, 0.21, 0.19, 0.34, 0, 0.14, -0.12));
    g.add(ell(mC, 0.26, -0.08, 0.16, 0.21, 0.19, 0.34, 0, -0.14, 0.12));
    // cerebellum
    g.add(ell(mCb, -0.16, -0.17, -0.42, 0.24, 0.17, 0.23, 0.12, 0, 0));
    g.add(ell(mCb, 0.16, -0.17, -0.42, 0.24, 0.17, 0.23, 0.12, 0, 0));
    // pons + brainstem
    g.add(ell(mStem, 0, -0.22, -0.14, 0.14, 0.14, 0.15));
    g.add(tube(mStem, [[0, -0.22, -0.16], [0, -0.42, -0.20], [0, -0.64, -0.10]], 0.105, 16, 24));

    return {
      group: g, extent: 1.0, dist: 3.9, hotspot: [0.33, 0.30, 0.36], rotY: -0.42, tilt: 0.14,
      update: function (t, env, br, reduced) {
        var soft = reduced ? 0 : Math.sin(t * 1.8);
        mC.emissiveIntensity = 0.06 + 0.035 * soft;
        mCb.emissiveIntensity = 0.05 + 0.03 * soft;
      }
    };
  }

  function buildLungs() {
    var g = new THREE.Group();
    var pt = poresTex();
    var mL = mk(0xd9a29c, { rough: 0.4, physical: true, clearcoat: 0.5, ccr: 0.4, emissive: 0xff7a98, ei: 0.06, bump: pt, bumpScale: 0.02 });
    var mD = mk(0xc78d8a, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.4, emissive: 0xff6f8f, ei: 0.05, bump: pt, bumpScale: 0.02 });
    var mTr = mk(0xd8c6b6, { rough: 0.4, physical: true, clearcoat: 0.4, ccr: 0.35, emissive: 0xffe2d2, ei: 0.04 });
    var mRg = mk(0xeadccb, { rough: 0.38, physical: true, clearcoat: 0.45, ccr: 0.3, emissive: 0xfff0e2, ei: 0.05 });
    var mBr = mk(0xd9b49e, { rough: 0.42, emissive: 0xffd0b8, ei: 0.04 });

    var body = new THREE.Group();
    // right lung (x<0): upper / middle / lower lobes
    body.add(blob(mL, -0.40, 0.18, 0.0, 0.32, 0.40, 0.38, 0.035, 3.0, 0, 0, 0.06));
    body.add(blob(mL, -0.33, -0.12, 0.08, 0.27, 0.25, 0.30, 0.035, 3.1, 0, 0, 0.05));
    body.add(blob(mD, -0.44, -0.36, -0.02, 0.33, 0.36, 0.37, 0.04, 2.9, 0, 0, 0.04));
    // left lung (x>0): upper / lower (cardiac notch)
    body.add(blob(mL, 0.38, 0.18, 0.0, 0.29, 0.38, 0.35, 0.035, 3.0, 0, 0, -0.06));
    body.add(blob(mD, 0.43, -0.34, -0.02, 0.30, 0.37, 0.34, 0.04, 2.9, 0, 0, -0.08));
    // trachea + cartilage rings
    body.add(tube(mTr, [[0, 0.88, 0.0], [0, 0.62, 0.01], [0, 0.36, 0.02]], 0.082, 16, 24));
    for (var i = 0; i < 7; i++) {
      body.add(tor(mRg, 0, 0.82 - i * 0.072, 0.002 + i * 0.002, 0.085, 0.022, Math.PI / 2, 0, 0, Math.PI * 2, 28));
    }
    // carina + main bronchi + secondary branches
    body.add(tube(mBr, [[0, 0.37, 0.02], [-0.10, 0.31, 0.05], [-0.24, 0.24, 0.06]], 0.048, 12, 18));
    body.add(tube(mBr, [[0, 0.37, 0.02], [0.10, 0.31, 0.05], [0.23, 0.24, 0.06]], 0.048, 12, 18));
    body.add(tube(mBr, [[-0.22, 0.25, 0.06], [-0.34, 0.34, 0.10], [-0.40, 0.38, 0.12]], 0.03, 8, 12));
    body.add(tube(mBr, [[-0.24, 0.24, 0.06], [-0.36, 0.12, 0.12], [-0.42, 0.02, 0.16]], 0.03, 8, 12));
    body.add(tube(mBr, [[-0.24, 0.24, 0.06], [-0.38, -0.10, 0.12], [-0.44, -0.28, 0.14]], 0.03, 8, 14));
    body.add(tube(mBr, [[0.22, 0.25, 0.06], [0.32, 0.34, 0.10], [0.37, 0.38, 0.12]], 0.028, 8, 12));
    body.add(tube(mBr, [[0.23, 0.24, 0.06], [0.36, 0.08, 0.11], [0.42, -0.04, 0.14]], 0.03, 8, 12));
    body.add(tube(mBr, [[0.23, 0.24, 0.06], [0.36, -0.12, 0.10], [0.42, -0.30, 0.12]], 0.028, 8, 14));
    g.add(body);

    return {
      group: g, extent: 0.98, dist: 3.9, hotspot: [-0.40, -0.28, 0.40], rotY: -0.34, tilt: 0.06,
      update: function (t, env, br, reduced) {
        body.scale.set(1 + 0.028 * br, 1 + 0.01 * br, 1 + 0.05 * br);
        body.position.y = -0.12 * 0.01 * br;
        mD.emissiveIntensity = 0.05 + 0.10 * (0.5 + 0.5 * br);
        mL.emissiveIntensity = 0.06 + 0.08 * (0.5 + 0.5 * br);
      }
    };
  }

  function buildStomach() {
    var g = new THREE.Group();
    var gt = gyriTex();
    var mS = mk(0xd58a70, { rough: 0.36, physical: true, clearcoat: 0.55, ccr: 0.35, emissive: 0xff9748, ei: 0.08, bump: gt, bumpScale: 0.03 });
    var mD = mk(0xc27c66, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xff8a55, ei: 0.07 });
    var mE = mk(0xd2ad98, { rough: 0.4, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffb79c, ei: 0.06 });
    var mDuo = mk(0xcf9376, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xffa478, ei: 0.06 });

    var body = new THREE.Group();
    // esophagus
    body.add(tube(mE, [[-0.30, 0.80, 0.0], [-0.30, 0.60, 0.02], [-0.26, 0.44, 0.03]], 0.085, 16, 22));
    // fundus
    body.add(blob(mS, -0.30, 0.26, 0.0, 0.36, 0.32, 0.32, 0.04, 3.0));
    // body (J shape)
    body.add(blob(mS, -0.06, 0.04, 0.02, 0.44, 0.40, 0.36, 0.05, 3.4, 0, 0, 0.5));
    // antrum
    body.add(blob(mS, 0.22, -0.28, 0.02, 0.34, 0.26, 0.28, 0.04, 3.2, 0, 0, 0.6));
    // pylorus + duodenum
    body.add(tube(mD, [[0.36, -0.42, 0.02], [0.52, -0.36, 0.02], [0.62, -0.20, 0.03]], 0.085, 14, 18));
    body.add(tube(mDuo, [[0.62, -0.20, 0.03], [0.68, 0.02, 0.02], [0.60, 0.22, 0.0], [0.44, 0.30, -0.02]], 0.095, 14, 28));
    g.add(body);

    return {
      group: g, extent: 0.96, dist: 3.7, hotspot: [-0.14, 0.20, 0.36], rotY: -0.4, tilt: 0.08,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.7);
        body.scale.set(1 + 0.012 * w, 1 - 0.01 * w, 1 + 0.018 * w);
        mS.emissiveIntensity = 0.08 + 0.06 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mD.emissiveIntensity = 0.07 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildPancreas() {
    var g = new THREE.Group();
    var lt = lobuleTex();
    var mP = mk(0xd8b06a, { rough: 0.4, physical: true, clearcoat: 0.5, ccr: 0.4, emissive: 0xffcf3f, ei: 0.08, bump: lt, bumpScale: 0.045 });
    var mD = mk(0xcf9376, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xffa478, ei: 0.06 });
    var mDuct = mk(0xe6dcc4, { rough: 0.4, emissive: 0xfff0d0, ei: 0.08 });
    var mBile = mk(0x6f9a58, { rough: 0.35, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0x8fcf6f, ei: 0.1 });

    // head + uncinate process
    g.add(blob(mP, 0.40, -0.12, 0.0, 0.33, 0.30, 0.26, 0.05, 4.4));
    g.add(blob(mP, 0.34, -0.30, -0.04, 0.17, 0.17, 0.15, 0.05, 4.6));
    // neck, body, tail (lobulated chain)
    var chain = [
      [0.18, -0.02, 0.0, 0.21], [-0.02, 0.04, 0.0, 0.19], [-0.22, 0.11, 0.0, 0.165],
      [-0.42, 0.19, 0.0, 0.14], [-0.60, 0.28, 0.0, 0.115], [-0.75, 0.36, 0.0, 0.09]
    ];
    chain.forEach(function (c) {
      g.add(blob(mP, c[0], c[1], c[2], c[3], c[3] * 0.86, c[3] * 0.8, 0.06, 4.8));
    });
    // main pancreatic duct
    g.add(tube(mDuct, [[0.40, -0.10, 0.12], [0.18, -0.01, 0.12], [-0.02, 0.05, 0.10], [-0.22, 0.12, 0.09], [-0.42, 0.20, 0.08], [-0.60, 0.29, 0.06], [-0.74, 0.37, 0.05]], 0.036, 10, 48));
    // common bile duct
    g.add(tube(mBile, [[0.54, 0.66, 0.02], [0.52, 0.38, 0.04], [0.50, 0.12, 0.06], [0.48, -0.06, 0.08], [0.50, -0.24, 0.04]], 0.045, 12, 36));
    // duodenal C-loop
    g.add(tube(mD, [[0.60, -0.44, 0.0], [0.82, -0.22, 0.02], [0.86, 0.08, 0.02], [0.72, 0.32, 0.0], [0.52, 0.38, -0.02]], 0.095, 14, 30));
    g.rotation.z = 0.06;

    return {
      group: g, extent: 0.98, dist: 3.9, hotspot: [-0.02, 0.16, 0.20], rotY: 0.86, tilt: 0.10,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.5);
        mP.emissiveIntensity = 0.08 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mBile.emissiveIntensity = 0.1 + 0.08 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildKidneys() {
    var g = new THREE.Group();
    var pt = poresTex();
    var mK = mk(0x9c463c, { rough: 0.34, physical: true, clearcoat: 0.6, ccr: 0.32, emissive: 0xe85a42, ei: 0.09, bump: pt, bumpScale: 0.02 });
    var mAd = mk(0xd4b06a, { rough: 0.45, physical: true, clearcoat: 0.35, ccr: 0.4, emissive: 0xe2655a, ei: 0.06, bump: lobuleTex(), bumpScale: 0.04 });
    var mArt = mk(0xb83a3c, { rough: 0.32, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0xff5c5c, ei: 0.12 });
    var mVein = mk(0x44649f, { rough: 0.32, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0x4f70d0, ei: 0.12 });
    var mUre = mk(0xdcc6a6, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffe8c8, ei: 0.05 });

    // kidney bean geometry (hilum dent on +x)
    var geo = new THREE.SphereGeometry(1, 56, 40);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      var dent = Math.exp(-(y * y * 2.3 + z * z * 2.1));
      var nx = x > 0 ? x * (1 - 0.56 * dent) : x;
      var n = 1 + 0.018 * Math.sin(x * 5.1 + y * 4.3) * Math.sin(y * 4.9 + z * 3.7);
      pos.setXYZ(i, nx * n * 0.50, y * n * 0.72 * (1 - 0.07 * y * y), z * n * 0.44);
    }
    geo.computeVertexNormals();
    g.add(new THREE.Mesh(geo, mK));
    // adrenal gland cap
    g.add(ell(mAd, -0.04, 0.77, -0.03, 0.17, 0.10, 0.12, 0, 0, 0.12));
    // renal pelvis
    g.add(ell(mUre, 0.17, -0.14, 0.03, 0.13, 0.17, 0.11, 0, 0, -0.3));
    // renal artery
    g.add(tube(mArt, [[0.18, 0.12, 0.04], [0.42, 0.16, 0.08], [0.66, 0.22, 0.10], [0.88, 0.30, 0.08]], 0.058, 14, 26));
    g.add(tube(mArt, [[0.22, 0.12, 0.04], [0.34, 0.02, 0.05], [0.40, -0.06, 0.03]], 0.034, 10, 12));
    // renal vein
    g.add(tube(mVein, [[0.18, -0.06, 0.08], [0.42, -0.04, 0.14], [0.66, -0.08, 0.14], [0.88, -0.14, 0.10]], 0.072, 14, 26));
    // ureter
    g.add(tube(mUre, [[0.22, -0.18, 0.03], [0.34, -0.44, 0.10], [0.38, -0.72, 0.08], [0.30, -0.98, 0.03]], 0.05, 12, 30));
    g.scale.setScalar(1.02);

    return {
      group: g, extent: 0.95, dist: 3.8, hotspot: [-0.38, -0.18, 0.32], rotY: -0.52, tilt: 0.08,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.4);
        mK.emissiveIntensity = 0.09 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildBladder() {
    var g = new THREE.Group();
    var ft = fibersTex();
    var mB = mk(0xd9b56a, { rough: 0.3, physical: true, clearcoat: 0.65, ccr: 0.25, emissive: 0xffc04a, ei: 0.08, bump: ft, bumpScale: 0.03, opacity: 0.8 });
    var mFl = mk(0xe6c66a, { rough: 0.2, emissive: 0xffd84a, ei: 0.28, opacity: 0.6 });
    var mU = mk(0xe0d0b8, { rough: 0.42, physical: true, clearcoat: 0.4, ccr: 0.35, emissive: 0xffedd6, ei: 0.05 });
    var mUr = mk(0xd9a79e, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffc2b8, ei: 0.05 });
    var mPr = mk(0xb06c48, { rough: 0.45, physical: true, clearcoat: 0.35, ccr: 0.4, emissive: 0xe08a55, ei: 0.05 });

    var wall = new THREE.Group();
    wall.add(blob(mB, 0, 0.06, 0, 0.62, 0.56, 0.56, 0.03, 3.2));
    wall.add(ell(mB, 0, 0.30, 0, 0.42, 0.34, 0.42));
    wall.add(ell(mB, 0, -0.34, 0.0, 0.40, 0.26, 0.40));
    wall.traverse(function (o) { if (o.isMesh) o.renderOrder = 2; });
    g.add(wall);
    // urine inside
    var fluid = ell(mFl, 0, 0.02, 0, 0.50, 0.42, 0.45);
    fluid.renderOrder = 1;
    g.add(fluid);
    // ureters
    g.add(tube(mU, [[-0.24, 0.74, -0.22], [-0.20, 0.50, -0.12], [-0.12, 0.32, -0.04]], 0.045, 12, 20));
    g.add(tube(mU, [[0.24, 0.74, -0.22], [0.20, 0.50, -0.12], [0.12, 0.32, -0.04]], 0.045, 12, 20));
    // prostate + urethra
    g.add(ell(mPr, 0, -0.66, 0.04, 0.17, 0.13, 0.15));
    g.add(tube(mUr, [[0, -0.34, 0.02], [0, -0.56, 0.04], [0, -0.86, 0.06]], 0.06, 12, 18));

    return {
      group: g, extent: 0.95, dist: 3.7, hotspot: [0.10, 0.06, 0.57], rotY: -0.36, tilt: 0.10,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.6);
        mFl.emissiveIntensity = 0.28 + 0.1 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        wall.scale.setScalar(1 + 0.01 * (reduced ? 0 : w));
      }
    };
  }

  function buildProstate() {
    var g = new THREE.Group();
    var lt = lobuleTex();
    var mP = mk(0xb0704a, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.4, emissive: 0xff9a5a, ei: 0.07, bump: lt, bumpScale: 0.05 });
    var mS = mk(0xc8a274, { rough: 0.45, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xffc48a, ei: 0.05, bump: lt, bumpScale: 0.04 });
    var mU = mk(0xd9a79e, { rough: 0.36, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xffb8b8, ei: 0.07 });
    var mB = mk(0xdcc6a6, { rough: 0.4, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffe2c8, ei: 0.05 });

    var body = new THREE.Group();
    body.add(blob(mP, -0.21, 0.0, 0.0, 0.27, 0.31, 0.25, 0.05, 4.2));
    body.add(blob(mP, 0.21, 0.0, 0.0, 0.27, 0.31, 0.25, 0.05, 4.2));
    body.add(ell(mP, 0, 0.10, 0.10, 0.20, 0.20, 0.20));
    body.add(ell(mP, 0, -0.10, 0.06, 0.24, 0.22, 0.22));
    // median lobe
    body.add(ell(mP, 0, 0.20, 0.02, 0.16, 0.18, 0.18));
    g.add(body);
    // seminal vesicles (behind & above)
    g.add(tube(mS, [[-0.05, 0.46, -0.18], [-0.22, 0.40, -0.30], [-0.40, 0.26, -0.34], [-0.48, 0.10, -0.28]], 0.075, 12, 24));
    g.add(tube(mS, [[0.05, 0.46, -0.18], [0.22, 0.40, -0.30], [0.40, 0.26, -0.34], [0.48, 0.10, -0.28]], 0.075, 12, 24));
    // bladder neck funnel
    g.add(ell(mB, 0, 0.54, 0.04, 0.30, 0.16, 0.26, 0.2));
    // prostatic urethra
    g.add(tube(mU, [[0, 0.62, 0.08], [0, 0.34, 0.08], [0, 0.02, 0.10], [0, -0.30, 0.10], [0, -0.62, 0.12]], 0.068, 14, 30));

    return {
      group: g, extent: 0.92, dist: 3.6, hotspot: [0.16, 0.10, 0.27], rotY: -0.42, tilt: 0.10,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.5);
        mP.emissiveIntensity = 0.07 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildThyroid() {
    var g = new THREE.Group();
    var lt = lobuleTex();
    var mT = mk(0xb86068, { rough: 0.36, physical: true, clearcoat: 0.55, ccr: 0.35, emissive: 0xff6a7a, ei: 0.08, bump: lt, bumpScale: 0.045 });
    var mN = mk(0xd0858c, { rough: 0.32, physical: true, clearcoat: 0.65, ccr: 0.3, emissive: 0xff8090, ei: 0.14 });
    var mTr = mk(0xd4b2a2, { rough: 0.42, physical: true, clearcoat: 0.4, ccr: 0.35, emissive: 0xffd0c0, ei: 0.04 });
    var mRg = mk(0xc8a692, { rough: 0.44, physical: true, clearcoat: 0.35, ccr: 0.4, emissive: 0xffc8b0, ei: 0.04 });

    var body = new THREE.Group();
    // lobes
    body.add(blob(mT, -0.34, 0.0, 0.02, 0.24, 0.44, 0.24, 0.045, 4.2, 0, 0, 0.16));
    body.add(blob(mT, 0.34, 0.0, 0.02, 0.24, 0.44, 0.24, 0.045, 4.2, 0, 0, -0.16));
    // isthmus + pyramidal lobe
    body.add(ell(mT, 0, -0.16, 0.08, 0.24, 0.11, 0.15));
    body.add(ell(mT, 0.06, 0.16, 0.08, 0.055, 0.20, 0.06, 0, 0, -0.12));
    // nodule on left lobe
    body.add(ell(mN, -0.42, -0.18, 0.20, 0.105, 0.115, 0.09));
    g.add(body);
    // trachea + cartilage rings behind
    g.add(tube(mTr, [[0, 0.74, -0.16], [0, 0.30, -0.16], [0, -0.20, -0.16], [0, -0.70, -0.14]], 0.155, 20, 30));
    for (var i = 0; i < 8; i++) {
      var y = 0.62 - i * 0.165;
      g.add(tor(mRg, 0, y, -0.16, 0.162, 0.03, Math.PI / 2, 0, 0, Math.PI * 2, 28));
    }

    return {
      group: g, extent: 0.9, dist: 3.7, hotspot: [-0.42, -0.16, 0.30], rotY: -0.46, tilt: 0.08,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.5);
        mT.emissiveIntensity = 0.08 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mN.emissiveIntensity = 0.14 + 0.10 * (reduced ? 0.3 : 0.5 + 0.5 * Math.sin(t * 2.1));
      }
    };
  }

  function buildIntestines() {
    var g = new THREE.Group();
    var lt = lobuleTex();
    var mC = mk(0xc08a68, { rough: 0.42, physical: true, clearcoat: 0.42, ccr: 0.4, emissive: 0xff9a5a, ei: 0.06, bump: lt, bumpScale: 0.05 });
    var mS = mk(0xd9a48c, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.36, emissive: 0xffa888, ei: 0.07, bump: lt, bumpScale: 0.035 });
    var mAp = mk(0xcc9480, { rough: 0.4, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffa088, ei: 0.06 });

    // colon haustra trail (cecum -> ascending -> transverse -> descending -> sigmoid -> rectum)
    var colonPts = [
      [-0.50, -0.66, 0.00], [-0.66, -0.52, 0.02], [-0.70, -0.20, 0.04], [-0.68, 0.18, 0.04],
      [-0.60, 0.50, 0.02], [-0.44, 0.64, 0.06], [-0.12, 0.60, 0.16], [0.22, 0.64, 0.10],
      [0.54, 0.52, 0.02], [0.68, 0.20, 0.02], [0.66, -0.18, 0.04], [0.60, -0.50, 0.02],
      [0.42, -0.68, 0.06], [0.16, -0.70, 0.02], [0.02, -0.84, -0.02], [0.02, -1.00, -0.04]
    ];
    var cc = curveOf(colonPts, false);
    var geo = new THREE.SphereGeometry(1, 22, 16);
    var n = 46, prev = null;
    for (var i = 0; i <= n; i++) {
      var f = i / n;
      var p = cc.getPointAt(f);
      var r = 0.132 * (i % 2 ? 1.16 : 0.98);
      var m = new THREE.Mesh(geo, mC);
      m.position.copy(p);
      m.scale.set(r, r * 0.94, r * 0.94);
      m.rotation.y = f * 9.0;
      m.renderOrder = 1;
      g.add(m);
      prev = p;
    }
    // rectum
    g.add(tube(mC, [[0.02, -0.80, -0.02], [0.02, -0.94, -0.04], [0.02, -1.06, -0.04]], 0.125, 18, 14));
    // appendix
    g.add(tube(mAp, [[-0.48, -0.72, 0.0], [-0.42, -0.86, 0.02], [-0.34, -0.94, 0.04]], 0.045, 10, 12));
    // cecum cap
    g.add(ell(mC, -0.46, -0.70, 0.0, 0.15, 0.15, 0.14));

    // small intestine coils
    var smallPts = [
      [-0.38, 0.42, 0.14], [-0.10, 0.50, 0.26], [0.22, 0.46, 0.24], [0.42, 0.34, 0.18],
      [0.34, 0.20, 0.34], [0.06, 0.24, 0.40], [-0.24, 0.24, 0.36], [-0.42, 0.12, 0.28],
      [-0.32, -0.02, 0.40], [-0.02, -0.04, 0.46], [0.28, -0.04, 0.40], [0.40, -0.18, 0.30],
      [0.24, -0.30, 0.42], [-0.06, -0.30, 0.46], [-0.34, -0.30, 0.38], [-0.42, -0.44, 0.28],
      [-0.22, -0.52, 0.38], [0.06, -0.48, 0.42], [0.28, -0.52, 0.34], [0.18, -0.64, 0.26], [-0.04, -0.62, 0.30]
    ];
    var sc = curveOf(smallPts, false);
    g.add(tubeAlong(mS, sc, 0.098, 14, 220));

    return {
      group: g, extent: 1.0, dist: 4.1, hotspot: [0.66, -0.18, 0.22], rotY: -0.30, tilt: 0.10,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.9);
        mC.emissiveIntensity = 0.06 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mS.emissiveIntensity = 0.07 + 0.06 * (reduced ? 0.3 : 0.5 + 0.5 * Math.sin(t * 2.3 + 1.2));
      }
    };
  }

  function buildVessels() {
    var g = new THREE.Group();
    var mainPts = [[-1.04, 0.50, 0], [-0.66, 0.40, 0], [-0.28, 0.28, 0], [0.06, 0.14, 0], [0.32, 0.04, 0]];
    var aPts = [[0.32, 0.04, 0], [0.62, 0.10, 0.02], [0.86, 0.28, 0.02], [1.06, 0.44, 0]];
    var bPts = [[0.32, 0.04, 0], [0.60, -0.10, 0], [0.84, -0.26, 0], [1.04, -0.34, 0]];
    var cM = curveOf(mainPts, false), cA = curveOf(aPts, false), cB = curveOf(bPts, false);
    var tan = new THREE.Vector3(), q = new THREE.Quaternion(), Z = new THREE.Vector3(0, 0, 1);

    var mWall = mk(0xb84442, { rough: 0.3, physical: true, clearcoat: 0.7, ccr: 0.25, emissive: 0xff8a7a, ei: 0.05, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide });
    var mLumen = mk(0x8a2a2c, { rough: 0.35, emissive: 0xff3344, ei: 0.25 });
    var mPlaque = mk(0xd9b45a, { rough: 0.5, physical: true, clearcoat: 0.3, ccr: 0.5, emissive: 0xffc830, ei: 0.1, bump: poresTex(), bumpScale: 0.05 });
    var mRbc = mk(0xa82c2c, { rough: 0.32, physical: true, clearcoat: 0.6, ccr: 0.3, emissive: 0xff3030, ei: 0.2 });

    var tubes = new THREE.Group();
    var wallMain = tubeAlong(mWall, cM, 0.24, 22, 56);
    var wallA = tubeAlong(mWall, cA, 0.165, 18, 36);
    var wallB = tubeAlong(mWall, cB, 0.165, 18, 36);
    var junc = blob(mWall, 0.32, 0.04, 0, 0.24, 0.24, 0.24, 0.01, 2);
    [wallMain, wallA, wallB, junc].forEach(function (m) { m.renderOrder = 4; tubes.add(m); });
    g.add(tubes);
    // lumen
    g.add(tubeAlong(mLumen, cM, 0.15, 18, 56));
    g.add(tubeAlong(mLumen, cA, 0.095, 14, 36));
    g.add(tubeAlong(mLumen, cB, 0.095, 14, 36));
    // atherosclerotic plaques (narrowing the bifurcation)
    g.add(blob(mPlaque, 0.36, 0.115, 0.02, 0.16, 0.085, 0.14, 0.08, 5));
    g.add(blob(mPlaque, 0.20, 0.075, 0.0, 0.15, 0.075, 0.13, 0.08, 5.4));
    g.add(blob(mPlaque, 0.52, 0.15, 0.03, 0.13, 0.07, 0.11, 0.08, 5.2));
    g.add(blob(mPlaque, 0.56, -0.135, 0.02, 0.13, 0.075, 0.11, 0.08, 5.1));

    // red blood cells flowing through
    var rbcGeo = new THREE.TorusGeometry(0.052, 0.03, 8, 18);
    var rbcs = [];
    for (var i = 0; i < 36; i++) {
      var m = new THREE.Mesh(rbcGeo, mRbc);
      m.scale.set(1, 1, 0.62);
      var kind = i % 3;
      rbcs.push({ mesh: m, curve: kind === 0 ? cM : (kind === 1 ? cA : cB), off: rnd(), speed: kind === 0 ? 0.075 : 0.05, lat: (rnd() - 0.5) * 0.11 });
      g.add(m);
    }
    function placeRbc(r, tt) {
      var f = frac(r.off + tt * r.speed);
      r.curve.getPointAt(f, r.mesh.position);
      r.curve.getTangentAt(f, tan);
      q.setFromUnitVectors(Z, tan);
      r.mesh.quaternion.copy(q);
      r.mesh.position.x += r.lat * -tan.y;
      r.mesh.position.y += r.lat * tan.x;
    }
    rbcs.forEach(function (r) { placeRbc(r, 0); });

    return {
      group: g, extent: 1.12, dist: 4.0, hotspot: [0.22, 0.11, 0.19], rotY: -0.16, tilt: 0.05,
      update: function (t, env, br, reduced) {
        mLumen.emissiveIntensity = 0.22 + 0.35 * env;
        mRbc.emissiveIntensity = 0.16 + 0.25 * env;
        if (!reduced) rbcs.forEach(function (r) { placeRbc(r, t); });
      }
    };
  }

  function buildSpine() {
    var g = new THREE.Group();
    var mBone = mk(0xe6dcc4, { rough: 0.42, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xfff4e0, ei: 0.05, bump: poresTex(), bumpScale: 0.015 });
    var mDisc = mk(0xb9d2dc, { rough: 0.24, physical: true, clearcoat: 0.7, ccr: 0.2, emissive: 0x8fd8d4, ei: 0.12, opacity: 0.86 });
    var mBulge = mk(0xd9666e, { rough: 0.3, physical: true, clearcoat: 0.6, ccr: 0.25, emissive: 0xff5a78, ei: 0.25 });
    var mCord = mk(0xdcc09a, { rough: 0.4, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffe2b8, ei: 0.07 });
    var mNerve = mk(0xe0c070, { rough: 0.36, physical: true, clearcoat: 0.45, ccr: 0.3, emissive: 0xffc860, ei: 0.22 });

    var ys = [0.52, 0.25, -0.02, -0.29, -0.56];
    var bodyGeo = boneCyl(0.23, 0.20);
    ys.forEach(function (y, idx) {
      var b = new THREE.Mesh(bodyGeo, mBone);
      b.position.set(0, y, 0.14);
      b.scale.set(1, 1, 0.82);
      g.add(b);
      // pedicles + transverse + spinous
      [-1, 1].forEach(function (s) {
        g.add(tube(mBone, [[s * 0.15, y, -0.02], [s * 0.14, y, -0.14], [s * 0.13, y, -0.24]], 0.055, 12, 10));
        g.add(ell(mBone, s * 0.30, y, -0.12, 0.10, 0.055, 0.07, 0, s * 0.15, 0));
      });
      g.add(ell(mBone, 0, y - 0.06, -0.36, 0.055, 0.13, 0.16, -0.5, 0, 0));
      // intervertebral disc below each vertebra except the last
      if (idx < ys.length - 1) {
        var dy = (y + ys[idx + 1]) / 2;
        var d = new THREE.Mesh(boneCyl(0.235, 0.078), mDisc);
        d.position.set(0, dy, 0.14);
        d.scale.set(1, 1, 0.82);
        g.add(d);
      }
    });
    // herniated disc (between L2 and L3) bulging backwards into the canal
    var bulgeY = (ys[1] + ys[2]) / 2;
    g.add(blob(mBulge, 0.03, bulgeY, -0.085, 0.135, 0.08, 0.115, 0.06, 5.2));
    // spinal cord + cauda
    g.add(tube(mCord, [[0, 0.70, -0.13], [0, 0.30, -0.13], [0, -0.10, -0.13], [0, -0.50, -0.13], [0, -0.74, -0.11]], 0.058, 14, 40));
    // nerve roots
    [-0.68, -0.41, -0.155, 0.115, 0.385].forEach(function (ny) {
      [-1, 1].forEach(function (s) {
        g.add(tube(mNerve, [[s * 0.04, ny, -0.13], [s * 0.20, ny - 0.03, -0.12], [s * 0.34, ny - 0.10, -0.05], [s * 0.40, ny - 0.16, 0.06]], 0.028, 10, 18));
      });
    });

    return {
      group: g, extent: 0.86, dist: 3.6, hotspot: [-0.03, 0.115, -0.21], rotY: 2.52, tilt: 0.06,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 2.0);
        mBulge.emissiveIntensity = 0.25 + 0.16 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mDisc.emissiveIntensity = 0.12 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mNerve.emissiveIntensity = 0.22 + 0.14 * (reduced ? 0.2 : 0.5 + 0.5 * Math.sin(t * 2.4));
      }
    };
  }

  function buildJoints() {
    var g = new THREE.Group();
    var mBone = mk(0xe8dfc8, { rough: 0.42, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xfff4e0, ei: 0.05, bump: poresTex(), bumpScale: 0.015 });
    var mCart = mk(0xb9d6e2, { rough: 0.2, physical: true, clearcoat: 0.9, ccr: 0.15, emissive: 0x8fd0ff, ei: 0.14 });
    var mLig = mk(0xd4b894, { rough: 0.45, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xffe0b8, ei: 0.05 });

    // femur
    var fem = new THREE.Group();
    var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.175, 0.74, 32), mBone);
    shaft.position.set(0.04, 0.69, 0.0);
    shaft.rotation.z = -0.06;
    fem.add(shaft);
    fem.add(ell(mBone, -0.21, 0.24, 0.0, 0.24, 0.27, 0.30));
    fem.add(ell(mBone, 0.21, 0.24, 0.0, 0.24, 0.27, 0.30));
    fem.add(ell(mBone, 0, 0.30, 0.13, 0.25, 0.15, 0.17));
    // cartilage covering the condyles
    fem.add(ell(mCart, -0.21, 0.075, 0.0, 0.235, 0.115, 0.295));
    fem.add(ell(mCart, 0.21, 0.075, 0.0, 0.235, 0.115, 0.295));
    fem.add(ell(mCart, 0, 0.18, 0.20, 0.20, 0.11, 0.10));
    // patella + tendon
    fem.add(blob(mBone, 0, 0.22, 0.42, 0.16, 0.19, 0.08, 0.05, 4));
    fem.add(tube(mLig, [[0, 0.06, 0.42], [0, -0.14, 0.36], [0, -0.26, 0.30]], 0.05, 12, 16));
    g.add(fem);

    // tibia + fibula (lower group, subtle flex)
    var lower = new THREE.Group();
    var plateau = new THREE.Mesh(new THREE.CylinderGeometry(0.40, 0.34, 0.16, 36), mBone);
    plateau.position.set(0, -0.105, 0.0);
    plateau.scale.set(1, 1, 0.82);
    lower.add(plateau);
    var tshaft = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.17, 0.80, 28), mBone);
    tshaft.position.set(0.02, -0.60, 0.0);
    lower.add(tshaft);
    lower.add(ell(mBone, 0.0, -0.17, 0.24, 0.13, 0.15, 0.10));
    var fib = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.78, 20), mBone);
    fib.position.set(0.36, -0.56, -0.10);
    lower.add(fib);
    lower.add(ell(mBone, 0.36, -0.17, -0.10, 0.11, 0.12, 0.11));
    // tibial cartilage + menisci
    lower.add(ell(mCart, 0, -0.008, 0.0, 0.39, 0.05, 0.32));
    lower.add(tor(mCart, -0.22, 0.03, 0.0, 0.125, 0.045, Math.PI / 2, 0, 0, Math.PI * 2, 40));
    lower.add(tor(mCart, 0.22, 0.03, 0.0, 0.125, 0.045, Math.PI / 2, 0, 0, Math.PI * 2, 40));
    g.add(lower);
    // collateral ligaments
    [-1, 1].forEach(function (s) {
      g.add(tube(mLig, [[s * 0.31, 0.24, 0.08], [s * 0.33, 0.02, 0.10], [s * 0.30, -0.20, 0.08]], 0.034, 10, 18));
    });

    return {
      group: g, extent: 1.04, dist: 4.2, hotspot: [0.19, 0.05, 0.30], rotY: -0.42, tilt: 0.06,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.5);
        lower.rotation.x = 0.03 * w;
        mCart.emissiveIntensity = 0.14 + 0.08 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildEyes() {
    var g = new THREE.Group();
    var R = 0.62;
    var mV = vesselTex();
    var mScl = mk(0xeef0ee, { rough: 0.2, physical: true, clearcoat: 1, ccr: 0.08, emissive: 0xfff2f2, ei: 0.05, bump: mV, bumpScale: 0.006 });
    var mVein = mk(0xb85a60, { rough: 0.4, emissive: 0xff7a84, ei: 0.1 });
    var mIris = new THREE.MeshStandardMaterial({ map: irisTex(), roughness: 0.35, metalness: 0.0, emissive: 0x5a3a18, emissiveIntensity: 0.22 });
    var mPupil = new THREE.MeshStandardMaterial({ color: 0x060606, roughness: 0.25, metalness: 0.0 });
    var mCornea = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.05, transparent: true, opacity: 0.16, depthWrite: false });
    var mNerve = mk(0xdcc4a2, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffe4c4, ei: 0.06, bump: lobuleTex(), bumpScale: 0.02 });
    var mMus = mk(0xb86a62, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xff9a8c, ei: 0.07, bump: fibersTex(), bumpScale: 0.03 });

    var eye = new THREE.Group();
    eye.add(new THREE.Mesh(new THREE.SphereGeometry(R, 56, 40), mScl));

    // iris spherical cap (pole -> +Z), planar UVs
    var capGeo = new THREE.SphereGeometry(R * 1.004, 48, 16, 0, Math.PI * 2, 0, 0.40);
    var ip = capGeo.attributes.position;
    var uv = capGeo.attributes.uv;
    var rc = R * 1.004 * Math.sin(0.40);
    for (var i = 0; i < ip.count; i++) {
      uv.setXY(i, 0.5 + ip.getX(i) / (2 * rc), 0.5 + ip.getZ(i) / (2 * rc));
    }
    uv.needsUpdate = true;
    var iris = new THREE.Mesh(capGeo, mIris);
    iris.rotation.x = Math.PI / 2;
    eye.add(iris);
    var pupil = new THREE.Mesh(new THREE.SphereGeometry(R * 1.008, 24, 8, 0, Math.PI * 2, 0, 0.118), mPupil);
    pupil.rotation.x = Math.PI / 2;
    eye.add(pupil);
    var cornea = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06, 40, 16, 0, Math.PI * 2, 0, 0.42), mCornea);
    cornea.rotation.x = Math.PI / 2;
    cornea.renderOrder = 5;
    eye.add(cornea);
    // specular highlights
    var hlTex = radialCanvasTex([[0, 'rgba(255,255,255,0.95)'], [0.5, 'rgba(255,255,255,0.28)'], [1, 'rgba(255,255,255,0)']], 64);
    var hl1 = new THREE.Sprite(new THREE.SpriteMaterial({ map: hlTex, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
    hl1.position.set(0.17, 0.19, R * 1.075); hl1.scale.set(0.15, 0.15, 1); hl1.renderOrder = 8; eye.add(hl1);
    var hl2 = new THREE.Sprite(new THREE.SpriteMaterial({ map: hlTex, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
    hl2.position.set(-0.14, -0.10, R * 1.07); hl2.scale.set(0.07, 0.07, 1); hl2.renderOrder = 8; eye.add(hl2);

    // sclera veins
    var squiggles = [
      [[-0.10, 0.62], [-0.05, 0.70], [0.03, 0.76], [0.09, 0.86], [0.15, 0.93]],
      [[0.20, -0.56], [0.14, -0.66], [0.10, -0.76], [0.02, -0.82], [-0.04, -0.92]],
      [[-0.36, 0.48], [-0.30, 0.56], [-0.24, 0.64], [-0.15, 0.72]],
      [[0.46, -0.44], [0.40, -0.54], [0.34, -0.62], [0.26, -0.70]]
    ];
    squiggles.forEach(function (sq) {
      var pts = sq.map(function (q) { return sphPt(R * 1.006, q[0], q[1]); });
      eye.add(tube(mVein, pts, 0.011, 8, 20));
    });
    g.add(eye);

    // optic nerve + extraocular muscles
    g.add(tube(mNerve, [[0, -0.04, -R + 0.02], [0.05, -0.08, -0.80], [0.11, -0.15, -0.94], [0.18, -0.22, -1.04]], 0.11, 18, 26));
    g.add(tube(mMus, [[-0.05, 0.40, 0.06], [0.0, 0.52, -0.26], [0.06, 0.46, -0.62], [0.14, 0.28, -0.86]], 0.07, 14, 28));
    g.add(tube(mMus, [[-0.02, -0.44, 0.04], [0.02, -0.52, -0.28], [0.08, -0.42, -0.62], [0.14, -0.26, -0.84]], 0.07, 14, 28));

    return {
      group: g, extent: 1.06, dist: 3.9, hotspot: [0.03, 0.02, R * 1.05], rotY: -0.48, tilt: 0.06,
      update: function (t, env, br, reduced) {
        if (!reduced) {
          eye.rotation.y = 0.10 * Math.sin(t * 0.62);
          eye.rotation.x = 0.05 * Math.sin(t * 0.47 + 1);
        }
        mIris.emissiveIntensity = 0.22 + (reduced ? 0 : 0.05 * Math.sin(t * 1.3));
      }
    };
  }

  function buildEar() {
    var g = new THREE.Group();
    var mE = mk(0xd9b6a4, { rough: 0.32, physical: true, clearcoat: 0.65, ccr: 0.28, emissive: 0xffb89e, ei: 0.08, bump: poresTex(), bumpScale: 0.012 });
    var mAmp = mk(0xe2c6b2, { rough: 0.3, physical: true, clearcoat: 0.7, ccr: 0.25, emissive: 0xffc8b0, ei: 0.1 });
    var mCo = mk(0xdcc0aa, { rough: 0.34, physical: true, clearcoat: 0.6, ccr: 0.3, emissive: 0xffc0a0, ei: 0.09 });
    var mN = mk(0xdcc4a0, { rough: 0.42, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffe4c0, ei: 0.06, bump: fibersTex(), bumpScale: 0.025 });

    var body = new THREE.Group();
    // vestibule
    body.add(blob(mE, 0, 0, 0, 0.19, 0.17, 0.21, 0.03, 3.6));

    // semicircular canals: circle through vestibule, gap facing it
    var Rc = 0.40, arc = Math.PI * 1.55, delta = 0.225 * Math.PI;
    var canalGeo = new THREE.TorusGeometry(Rc, 0.06, 14, 56, arc);
    canalGeo.rotateZ(delta);
    function addCanal(ex, ez) {
      var exv = new THREE.Vector3(ex[0], ex[1], ex[2]).normalize();
      var ezv = new THREE.Vector3(ez[0], ez[1], ez[2]).normalize();
      var eyv = new THREE.Vector3().crossVectors(ezv, exv).normalize();
      ezv.crossVectors(exv, eyv).normalize();
      var m = new THREE.Mesh(canalGeo, mE);
      m.position.copy(exv).multiplyScalar(-Rc);
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(exv, eyv, ezv));
      body.add(m);
      var ca = Math.cos(delta), sa = Math.sin(delta);
      [1, -1].forEach(function (sg) {
        var p = exv.clone().multiplyScalar(-Rc * (1 - ca)).add(eyv.clone().multiplyScalar(sg * Rc * sa));
        var amp = blob(mAmp, p.x, p.y, p.z, 0.09, 0.09, 0.09, 0.04, 4);
        body.add(amp);
      });
    }
    // lateral (horizontal)
    addCanal([-0.45, 0, 0.89], [0, 1, 0]);
    // superior (anterior)
    addCanal([0, -0.985, 0.17], [0.98, 0.03, 0.20]);
    // posterior
    addCanal([-0.35, 0.55, 0.76], [0.90, 0.20, 0.39]);

    // cochlea spiral
    var cpts = [];
    for (var i = 0; i <= 64; i++) {
      var u = i / 64;
      var a = 2.28 - u * 2.7 * Math.PI * 2;
      var r = 0.30 - 0.27 * u;
      cpts.push([0.14 + r * Math.cos(a), -0.13 + r * Math.sin(a), 0.06 + 0.36 * u]);
    }
    var coch = tube(mCo, cpts, 0.085, 14, 140);
    body.add(coch);
    g.add(body);

    // vestibulocochlear nerve
    g.add(tube(mN, [[0, 0, -0.06], [-0.10, -0.10, -0.36], [-0.16, -0.22, -0.62], [-0.18, -0.30, -0.88]], 0.085, 16, 30));
    g.rotation.y = 0.0;

    return {
      group: g, extent: 0.92, dist: 3.7, hotspot: [0.10, 0.07, 0.22], rotY: -0.42, tilt: 0.10,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.7);
        mE.emissiveIntensity = 0.08 + 0.05 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mCo.emissiveIntensity = 0.09 + 0.06 * (reduced ? 0.3 : 0.5 + 0.5 * Math.sin(t * 1.7 + 0.8));
        mAmp.emissiveIntensity = 0.1 + 0.08 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildMuscle() {
    var g = new THREE.Group();
    var ft = fibersTex();
    var mBone = mk(0xe6dcc4, { rough: 0.42, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xfff4e0, ei: 0.05, bump: poresTex(), bumpScale: 0.015 });
    var mBelly = mk(0xa63a34, { rough: 0.34, physical: true, clearcoat: 0.55, ccr: 0.3, emissive: 0xff5a52, ei: 0.08, bump: ft, bumpScale: 0.055 });
    var mTend = mk(0xe6dcc4, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.35, emissive: 0xfff0d8, ei: 0.06, bump: ft, bumpScale: 0.04 });

    var arm = new THREE.Group();
    // fusiform muscle belly (lathe spindle, slightly flattened)
    var pts = [];
    for (var i = 0; i <= 16; i++) {
      var u = i / 16;
      var r = 0.065 + 0.255 * Math.pow(Math.sin(Math.PI * u), 0.8);
      pts.push(new THREE.Vector2(r, -0.56 + u * 1.10));
    }
    var belly = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), mBelly);
    belly.position.set(0, -0.02, 0);
    belly.scale.set(1, 1, 0.74);
    belly.rotation.z = -0.30;
    arm.add(belly);
    // tendons
    arm.add(tube(mTend, [[0.12, 0.36, 0], [0.16, 0.52, 0], [0.22, 0.68, 0]], 0.075, 14, 18));
    arm.add(tube(mTend, [[-0.12, -0.38, 0], [-0.17, -0.54, 0], [-0.23, -0.70, 0]], 0.075, 14, 18));
    g.add(arm);

    // bones (origin / insertion)
    g.add(tube(mBone, [[0.27, 1.04, 0], [0.24, 0.84, 0], [0.215, 0.56, 0]], 0.10, 18, 24));
    g.add(blob(mBone, 0.285, 1.0, 0, 0.16, 0.15, 0.16, 0.03, 4));
    g.add(ell(mBone, 0.225, 0.70, 0, 0.145, 0.12, 0.145));
    g.add(tube(mBone, [[-0.22, -0.62, 0], [-0.27, -0.80, 0], [-0.32, -0.98, 0]], 0.095, 18, 24));
    g.add(ell(mBone, -0.21, -0.62, 0, 0.135, 0.115, 0.135));
    g.add(blob(mBone, -0.33, -1.02, 0, 0.15, 0.13, 0.15, 0.03, 4));

    return {
      group: g, extent: 1.09, dist: 4.2, hotspot: [0.05, 0.02, 0.26], rotY: -0.36, tilt: 0.08,
      update: function (t, env, br, reduced) {
        var b = reduced ? 0 : Math.sin(t * 1.6);
        arm.scale.set(1 + 0.05 * b, 1 - 0.028 * b, 1 + 0.05 * b);
        mBelly.emissiveIntensity = 0.08 + 0.10 * (reduced ? 0.2 : 0.5 + 0.5 * b);
      }
    };
  }

  function buildSkin(opts) {
    var g = new THREE.Group();
    var mFat = mk(0xe2c87a, { rough: 0.5, physical: true, clearcoat: 0.3, ccr: 0.5, emissive: 0xffe09a, ei: 0.05, bump: lobuleTex(), bumpScale: 0.04 });
    var mDerm = mk(0xc98a78, { rough: 0.45, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xffa890, ei: 0.06, bump: poresTex(), bumpScale: 0.03 });
    var mEpi = mk(0xd9a888, { rough: 0.38, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0xffd0b0, ei: 0.06, bump: poresTex(), bumpScale: 0.012 });
    var mArt = mk(0xb83838, { rough: 0.34, emissive: 0xff4a4a, ei: 0.2 });
    var mVein = mk(0x4464a8, { rough: 0.34, emissive: 0x4a6ae0, ei: 0.2 });
    var mHair = mk(0x5a3a2a, { rough: 0.45, emissive: 0x6a4630, ei: 0.05 });
    var mGl = mk(0xd9b060, { rough: 0.35, physical: true, clearcoat: 0.6, ccr: 0.3, emissive: 0xe2655a, ei: 0.08 });

    // layered block: fat / dermis / epidermis
    var fat = slab(mFat, 1.9, 0.34, 0.9, 0.08); fat.position.set(0, -0.36, 0); g.add(fat);
    var derm = slab(mDerm, 1.9, 0.42, 0.9, 0.08); derm.position.set(0, -0.02, 0); g.add(derm);
    var epi = slab(mEpi, 1.9, 0.15, 0.9, 0.07); epi.position.set(0, 0.255, 0); g.add(epi);

    // vessels on the cut face
    var fz = 0.453;
    g.add(tube(mArt, [[-0.86, -0.30, fz], [-0.5, -0.20, fz], [-0.15, -0.24, fz], [0.15, -0.12, fz], [0.45, -0.16, fz], [0.86, -0.05, fz]], 0.022, 10, 40));
    g.add(tube(mArt, [[-0.15, -0.24, fz], [-0.08, 0.0, fz], [0.02, 0.14, fz]], 0.014, 8, 18));
    g.add(tube(mArt, [[0.45, -0.16, fz], [0.55, 0.02, fz], [0.60, 0.18, fz]], 0.014, 8, 18));
    g.add(tube(mArt, [[0.02, 0.14, fz], [-0.06, 0.24, fz], [0.0, 0.30, fz], [0.08, 0.22, fz], [0.10, 0.12, fz], [0.15, -0.11, fz]], 0.011, 8, 24));
    g.add(tube(mVein, [[-0.82, -0.05, fz], [-0.45, -0.02, fz], [-0.1, 0.02, fz], [0.25, 0.0, fz], [0.6, 0.06, fz], [0.86, -0.02, fz]], 0.026, 10, 40));
    g.add(tube(mVein, [[-0.1, 0.02, fz], [-0.18, 0.18, fz], [-0.12, 0.30, fz]], 0.014, 8, 16));
    g.add(tube(mVein, [[0.25, 0.0, fz], [0.32, 0.16, fz], [0.30, 0.27, fz]], 0.014, 8, 16));
    // sweat gland coil + duct
    var coil = [];
    for (var ci = 0; ci <= 26; ci++) {
      var ca = ci * 0.72, cr = 0.035 + ci * 0.0022;
      coil.push([-0.42 + Math.cos(ca) * cr, -0.22 + Math.sin(ca) * cr, fz]);
    }
    g.add(tube(mGl, coil, 0.016, 8, 60));
    g.add(tube(mGl, [[-0.42, -0.16, fz], [-0.44, 0.08, fz], [-0.45, 0.34, fz + 0.02]], 0.013, 8, 20));
    // hair follicles + shafts
    [[-0.66, 0.12], [-0.20, -0.18], [0.62, -0.12], [0.80, 0.16]].forEach(function (h, hi) {
      var hx = h[0], hz = h[1];
      g.add(tube(mHair, [[hx, -0.04, hz], [hx + 0.015, 0.22, hz], [hx + 0.03, 0.40, hz + 0.02], [hx + 0.07 + hi * 0.012, 0.62, hz + 0.06]], 0.019, 8, 22));
      g.add(blob(mHair, hx, -0.09, hz, 0.045, 0.055, 0.045, 0.05, 5));
      if (hi === 0) g.add(blob(mGl, hx + 0.075, 0.12, hz, 0.045, 0.07, 0.04, 0.05, 4));
    });

    var top = 0.385;
    var isShingles = !!(opts && opts.diseaseId === 'shingles');
    var mLes = mk(0xcc4040, { rough: 0.34, physical: true, clearcoat: 0.55, ccr: 0.3, emissive: 0xff4a4a, ei: 0.22, opacity: 0.94 });
    var mVes = new THREE.MeshPhysicalMaterial({ color: 0xfff1e0, roughness: 0.1, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0xffd8b0, emissiveIntensity: 0.14, transparent: true, opacity: 0.86 });
    var hotspot, lesionGrp = new THREE.Group();
    if (isShingles) {
      // herpes zoster: erythematous dermatomal band with grouped vesicles
      var band = blob(mLes, 0.12, top + 0.004, 0.03, 0.44, 0.05, 0.17, 0.05, 4.2, 0, 0.55, 0);
      lesionGrp.add(band);
      var dx = Math.cos(0.55), dz = -Math.sin(0.55);
      for (var vi = 0; vi < 14; vi++) {
        var tv = -0.36 + (vi / 13) * 0.74 + (rnd() - 0.5) * 0.03;
        var lat = (rnd() - 0.5) * 0.15;
        var vr = 0.036 + rnd() * 0.016;
        lesionGrp.add(ell(mVes, 0.12 + dx * tv - dz * lat, top + 0.035 + rnd() * 0.008, 0.03 + dz * tv + dx * lat, vr, vr * 0.9, vr));
      }
      hotspot = [0.06, top + 0.10, 0.07];
    } else {
      // pressure ulcer: erythema ring + necrotic crater
      var mNec = mk(0x7a1620, { rough: 0.4, physical: true, clearcoat: 0.4, ccr: 0.4, emissive: 0xc02030, ei: 0.1 });
      var mEsch = mk(0x2a0c10, { rough: 0.5, emissive: 0x3a1016, ei: 0.05 });
      var ring = tor(mLes, 0.05, top + 0.012, 0.04, 0.27, 0.075, Math.PI / 2, 0, 0, Math.PI * 2, 60);
      ring.scale.set(1, 1, 0.42);
      lesionGrp.add(ring);
      lesionGrp.add(blob(mNec, 0.05, top, 0.04, 0.205, 0.055, 0.175, 0.06, 4.4));
      lesionGrp.add(ell(mEsch, 0.05, top + 0.035, 0.04, 0.095, 0.035, 0.08));
      hotspot = [0.05, top + 0.10, 0.04];
    }
    g.add(lesionGrp);

    return {
      group: g, extent: 1.06, dist: 4.2, hotspot: hotspot, rotY: -0.38, tilt: 0.44,
      update: function (t, env, br, reduced) {
        var w = reduced ? 0 : Math.sin(t * 1.6);
        mLes.emissiveIntensity = 0.22 + 0.14 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mArt.emissiveIntensity = 0.2 + 0.1 * (reduced ? 0.3 : 0.5 + 0.5 * w);
        mVes.emissiveIntensity = 0.14 + 0.1 * (reduced ? 0.3 : 0.5 + 0.5 * w);
      }
    };
  }

  function buildNerves() {
    var g = new THREE.Group();
    var ft = fibersTex();
    var mAx = mk(0xe0c070, { rough: 0.4, physical: true, clearcoat: 0.45, ccr: 0.35, emissive: 0xffb8a0, ei: 0.08, bump: ft, bumpScale: 0.03 });
    var mDmg = mk(0xc9a05c, { rough: 0.42, physical: true, clearcoat: 0.5, ccr: 0.3, emissive: 0xff7040, ei: 0.22, bump: poresTex(), bumpScale: 0.04 });
    var mEpi = mk(0xe6cd8a, { rough: 0.3, physical: true, clearcoat: 0.5, ccr: 0.25, emissive: 0xffc0a8, ei: 0.03, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide });
    var mNode = mk(0xe6c97a, { rough: 0.38, emissive: 0xffd0b8, ei: 0.12 });
    var mVas = mk(0xb83a3c, { rough: 0.35, emissive: 0xff5050, ei: 0.15 });

    // axon strands through the whole nerve
    [[0.0, 0.03], [0.03, -0.012], [-0.02, -0.03], [-0.012, 0.022]].forEach(function (o) {
      g.add(tube(mAx, [[-0.96, o[0], o[1]], [-0.3, o[0], o[1]], [0.3, o[0], o[1]], [0.54, o[0] * 0.6, o[1] * 0.6]], 0.046, 10, 22));
    });

    // myelin segments (individual materials for travelling signal pulses)
    var centers = [-0.86, -0.46, -0.06, 0.34];
    var myeMats = [];
    centers.forEach(function (cx, idx) {
      if (idx === 2) {
        // damaged / demyelinated segment
        g.add(cap(mDmg, 0.078, 0.13, cx, 0, 0, true));
        for (var k = 0; k < 6; k++) {
          var a = k * 1.05;
          g.add(blob(mDmg, cx + (rnd() - 0.5) * 0.26, Math.cos(a) * 0.055, Math.sin(a) * 0.055, 0.07 + rnd() * 0.03, 0.05, 0.05, 0.08, 5));
        }
      } else {
        var m = mk(0xe6dcc4, { rough: 0.28, physical: true, clearcoat: 0.78, ccr: 0.18, emissive: 0xffe8c0, ei: 0.07 });
        myeMats.push({ mat: m, cx: cx });
        g.add(cap(m, 0.12, 0.15, cx, 0, 0, true));
      }
    });
    // nodes of Ranvier
    [-0.66, -0.26, 0.14].forEach(function (nx) {
      g.add(tube(mNode, [[nx - 0.03, 0, 0], [nx + 0.03, 0, 0]], 0.07, 12, 4));
    });

    // distal branching
    var ends = [[0.94, 0.28, 0.05], [0.98, 0.0, -0.07], [0.92, -0.28, 0.06]];
    ends.forEach(function (e) {
      var cv = curveOf([[0.5, 0, 0], [0.68, e[1] * 0.45, e[2] * 0.5], [e[0], e[1], e[2]]], false);
      g.add(tubeAlong(mAx, cv, 0.07, 12, 24));
      var s0 = cv.getPointAt(0.45), s1 = cv.getPointAt(0.78);
      g.add(tube(mNode, [s0.toArray(), s1.toArray()], 0.098, 14, 12));
    });

    // epineurium sheath
    var epi = tubeAlong(mEpi, curveOf([[-1.0, 0, 0], [-0.5, 0, 0], [0, 0, 0], [0.5, 0, 0]], false), 0.30, 24, 48);
    epi.renderOrder = 4;
    g.add(epi);
    // vasa nervorum
    g.add(tube(mVas, [[-0.98, 0.25, 0.03], [-0.6, 0.24, 0.09], [-0.1, 0.265, 0.05], [0.3, 0.24, 0.09], [0.5, 0.22, 0.05]], 0.022, 8, 30));
    g.add(tube(mVas, [[-0.6, 0.24, 0.09], [-0.46, 0.22, 0.20], [-0.3, 0.2, 0.26]], 0.014, 8, 12));
    g.add(tube(mVas, [[-0.1, 0.265, 0.05], [-0.02, 0.24, -0.12], [0.04, 0.2, -0.24]], 0.014, 8, 12));

    return {
      group: g, extent: 1.08, dist: 4.1, hotspot: [-0.12, 0.09, 0.12], rotY: -0.24, tilt: 0.08,
      update: function (t, env, br, reduced) {
        if (reduced) return;
        var ph = frac(t * 0.30);
        myeMats.forEach(function (o) {
          var cx = (o.cx + 1.0) / 1.56;
          var amp = o.cx > -0.06 ? 0.22 : 0.72;
          o.mat.emissiveIntensity = 0.07 + amp * gauss(ph, cx, 0.055);
        });
        mDmg.emissiveIntensity = 0.20 + 0.36 * gauss(ph, 0.60, 0.10) + 0.05 * Math.sin(t * 3.1);
        mVas.emissiveIntensity = 0.15 + 0.2 * env;
      }
    };
  }

  /* __MODELS__ */

  window.RafiqOrgan3D = {
    open: open,
    close: close,
    isOpen: function () { return !!S; },
    has: function (id) { return !!BUILDERS[id]; },
    ids: function () { return Object.keys(BUILDERS); },
    version: '2.0.0'
  };
})();

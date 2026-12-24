/* رفيق المسنّ — محاكاة ثلاثية الأبعاد: جسم إنسان + أعضاء متأثرة + مؤشرات حيوية */
import * as THREE from './vendor/three.module.min.js';

var activeInstance = null;

/* ====================== helpers ====================== */
function frac(x) { return x - Math.floor(x); }
function gauss(x, mu, sig) { var d = (x - mu) / sig; return Math.exp(-0.5 * d * d); }
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function hexA(hex, a) {
  var n = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}
var TONE = { red: '#ff6b7a', amber: '#fbbf24', teal: '#2dd4bf', cyan: '#38bdf8', violet: '#c4b5fd', blue: '#93c5fd', emerald: '#6ee7b7', slate: '#cbd5e1' };

/* ====================== 2D vitals (waveforms) ====================== */
function drawVital(job, t, reduced) {
  var ctx = job.ctx, v = job.v, W = job.W, H = job.H, col = job.color;
  ctx.clearRect(0, 0, W, H);
  ctx.save();
  if (v.kind === 'level') {
    var lv = Math.max(0.04, Math.min(1, v.level == null ? 0.5 : v.level));
    var x0 = 8, y0 = H / 2 - 11, hh = 22, ww = W - 16;
    roundRect(ctx, x0, y0, ww, hh, 11);
    ctx.fillStyle = 'rgba(148, 197, 188, 0.18)';
    ctx.fill();
    var fw = Math.max(22, ww * lv);
    var g = ctx.createLinearGradient(x0, 0, x0 + fw, 0);
    g.addColorStop(0, hexA(col, 0.5));
    g.addColorStop(1, col);
    ctx.save();
    ctx.shadowColor = col; ctx.shadowBlur = 14;
    roundRect(ctx, x0, y0, fw, hh, 11);
    ctx.fillStyle = g; ctx.fill();
    ctx.restore();
    var ph = reduced ? 0.42 : frac(t * 0.22);
    var sx = x0 + ph * fw;
    ctx.save();
    roundRect(ctx, x0, y0, fw, hh, 11); ctx.clip();
    var sh = ctx.createLinearGradient(sx - 46, 0, sx + 46, 0);
    sh.addColorStop(0, 'rgba(255,255,255,0)');
    sh.addColorStop(0.5, 'rgba(255,255,255,0.30)');
    sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(sx - 46, y0, 92, hh);
    ctx.restore();
    ctx.restore();
    return;
  }
  ctx.lineWidth = 3.2;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.strokeStyle = col;
  ctx.shadowColor = col;
  ctx.shadowBlur = 10;
  ctx.beginPath();
  var mid = H * 0.56, amp = H * 0.4;
  for (var x = 0; x <= W; x += 1.5) {
    var y;
    if (v.kind === 'ecg') {
      var bpm = v.bpm || 75;
      var tt = t - (W - x) * 0.0022;
      var p;
      if (v.irregular) {
        var iv = 0.44 + 0.15 * Math.sin(tt * 3.1) + 0.10 * Math.sin(tt * 7.7 + 1.2);
        p = frac(tt / iv);
      } else {
        p = frac(tt * bpm / 60);
      }
      var val = 0.10 * gauss(p, 0.13, 0.026) - 0.16 * gauss(p, 0.222, 0.010) + 1.0 * gauss(p, 0.248, 0.011)
        - 0.26 * gauss(p, 0.274, 0.012) + 0.26 * gauss(p, 0.43, 0.05);
      y = mid - val * amp;
    } else if (v.kind === 'breath') {
      var rate = v.bpm || 16;
      var phB = t * rate / 60 * Math.PI * 2 - (W - x) * 0.011;
      y = mid - amp * 0.8 * (Math.sin(phB) + 0.14 * Math.sin(2 * phB));
    } else if (v.kind === 'pulse') {
      var bp = v.bpm || 78;
      var q = t * bp / 60 * Math.PI * 2 - (W - x) * 0.013;
      y = mid - amp * 0.8 * (0.62 * Math.sin(q) + 0.30 * Math.sin(2 * q + 0.7) + 0.10 * Math.sin(3 * q + 1.2));
    } else {
      var fq = v.freq || 4;
      y = mid - amp * 0.6 * Math.sin((t - (W - x) * 0.003) * fq * Math.PI * 2);
    }
    if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function buildVitals(rootEl, cfg, reduced) {
  var cards = Array.prototype.slice.call(rootEl.querySelectorAll('.vital-card'));
  var jobs = [];
  cards.forEach(function (card, i) {
    var v = (cfg.vitals || [])[i];
    var cv = card.querySelector('.vital-wave');
    if (!v || !cv) return;
    var W = 560, H = 96;
    cv.width = W; cv.height = H;
    jobs.push({ ctx: cv.getContext('2d'), v: v, color: TONE[v.tone] || TONE.teal, W: W, H: H });
  });
  return {
    draw: function (t) {
      for (var i = 0; i < jobs.length; i++) drawVital(jobs[i], t, reduced);
    }
  };
}

/* ====================== organ builders ====================== */
function organMat(color, emissive, ei, rough) {
  return new THREE.MeshStandardMaterial({
    color: color, emissive: emissive, emissiveIntensity: ei == null ? 0.35 : ei,
    roughness: rough == null ? 0.45 : rough, metalness: 0.05
  });
}
function ell(mat, x, y, z, sx, sy, sz, rx, ry, rz) {
  var m = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 18), mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  if (rx || ry || rz) m.rotation.set(rx || 0, ry || 0, rz || 0);
  return m;
}
function tube(mat, pts, radius, radial) {
  var curve = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, 48, radius, radial || 8, false), mat);
}
function v3(x, y, z) { return new THREE.Vector3(x, y, z); }
function matRef(m, base) { return { m: m, base: base }; }

var ORGAN_BUILDERS = {
  heart: function () {
    var g = new THREE.Group();
    var anchor = v3(0.032, 0.578, 0.045);
    g.position.copy(anchor);
    var m = organMat(0xa3262e, 0x5a1014, 0.22, 0.42);
    g.add(ell(m, 0.004, -0.006, 0.004, 0.050, 0.056, 0.044, 0, 0, 0.32));
    g.add(ell(m, 0.020, 0.000, 0.012, 0.034, 0.044, 0.034, 0, 0, 0.30));
    g.add(ell(m, -0.026, 0.034, 0.000, 0.029, 0.028, 0.028));
    g.add(ell(m, 0.020, 0.040, -0.004, 0.027, 0.025, 0.027));
    g.add(ell(m, 0.024, -0.050, 0.010, 0.024, 0.032, 0.024, 0, 0, -0.30));
    var m2 = organMat(0xbd3a40, 0x64161a, 0.18, 0.40);
    g.add(tube(m2, [[-0.002, 0.042, 0.0], [-0.010, 0.070, -0.006], [0.004, 0.088, -0.016], [0.024, 0.078, -0.022]], 0.011, 8));
    return { id: 'heart', group: g, mats: [matRef(m, 0.22), matRef(m2, 0.18)], label: v3(0.028, 0.600, 0.075), rings: [v3(0.032, 0.586, 0.075)], accent: 0xff4d6d, pulse: 'heart' };
  },
  brain: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.895, 0.0);
    g.position.copy(anchor);
    var m = organMat(0xd8a89e, 0x5c3a34, 0.10, 0.55);
    var geo = new THREE.IcosahedronGeometry(0.066, 4);
    var pos = geo.attributes.position;
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      var n = 1 + 0.045 * Math.sin(x * 170 + z * 60) * Math.sin(y * 150 + 0.8) + 0.03 * Math.sin(z * 190 + y * 40);
      pos.setXYZ(i, x * n * 0.98, y * n * 0.84, z * n * 1.06);
    }
    geo.computeVertexNormals();
    var cerebrum = new THREE.Mesh(geo, m);
    cerebrum.position.set(0, 0.002, 0);
    g.add(cerebrum);
    var m2 = organMat(0xc4928a, 0x50302c, 0.08, 0.58);
    g.add(ell(m2, 0, -0.043, -0.040, 0.030, 0.022, 0.026));
    g.add(tube(m2, [[0, -0.03, -0.012], [0, -0.058, -0.012], [0, -0.082, -0.004]], 0.011, 8));
    return { id: 'brain', group: g, mats: [matRef(m, 0.10), matRef(m2, 0.08)], label: v3(0, 0.918, 0.06), rings: [v3(0, 0.905, 0.098)], accent: 0xd8a4ff, pulse: 'soft' };
  },
  lungs: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.585, 0.0);
    g.position.copy(anchor);
    var m = organMat(0xd9a19c, 0x5c2f2e, 0.10, 0.58);
    var m2 = organMat(0xd8c4b0, 0x4a3a30, 0.08, 0.55);
    [-1, 1].forEach(function (s) {
      g.add(ell(m, s * 0.074, 0.012, 0.004, 0.050, 0.068, 0.036, 0, 0, s * 0.08));
      g.add(ell(m, s * 0.082, -0.050, 0.000, 0.055, 0.060, 0.040, 0, 0, s * 0.10));
      g.add(tube(m2, [[0, 0.085, 0.0], [s * 0.02, 0.06, 0.0], [s * 0.05, 0.035, 0.0]], 0.010, 7));
    });
    g.add(tube(m2, [[0, 0.145, 0.0], [0, 0.10, 0.0], [0, 0.07, 0.0]], 0.014, 8));
    return { id: 'lungs', group: g, mats: [matRef(m, 0.10), matRef(m2, 0.08)], label: v3(0.052, 0.622, 0.07), rings: [v3(0, 0.592, 0.08)], accent: 0x5ad1ff, pulse: 'breath' };
  },
  stomach: function () {
    var g = new THREE.Group();
    var anchor = v3(0.045, 0.448, 0.03);
    g.position.copy(anchor);
    var m = organMat(0xd28a6f, 0x5c2e20, 0.10, 0.52);
    var m2 = organMat(0xd2ad96, 0x4a352a, 0.08, 0.52);
    g.add(ell(m, 0.002, 0.002, 0.0, 0.048, 0.055, 0.036, 0, 0, 0.35));
    g.add(ell(m, -0.024, 0.030, -0.004, 0.030, 0.028, 0.026));
    g.add(tube(m2, [[-0.022, 0.045, -0.002], [-0.032, 0.075, 0.0], [-0.032, 0.105, 0.008]], 0.012, 7));
    g.add(tube(m2, [[0.022, -0.032, 0.0], [0.000, -0.050, 0.006], [-0.030, -0.052, 0.008], [-0.048, -0.038, 0.004]], 0.011, 7));
    return { id: 'stomach', group: g, mats: [matRef(m, 0.10), matRef(m2, 0.08)], label: v3(0.062, 0.462, 0.075), rings: [v3(0.050, 0.450, 0.078)], accent: 0xffa94d, pulse: 'soft' };
  },
  pancreas: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.432, -0.005);
    g.position.copy(anchor);
    var m = organMat(0xd8b26c, 0x5c4520, 0.12, 0.50);
    g.add(tube(m, [[-0.058, -0.014, 0.006], [-0.03, -0.002, 0.004], [0.0, 0.004, 0.0], [0.028, 0.010, -0.004], [0.055, 0.018, -0.008]], 0.012, 9));
    g.add(ell(m, -0.058, -0.016, 0.006, 0.020, 0.024, 0.016));
    return { id: 'pancreas', group: g, mats: [matRef(m, 0.12)], label: v3(0.012, 0.448, 0.045), rings: [v3(0.008, 0.434, 0.042)], accent: 0xfacc15, pulse: 'soft' };
  },
  kidneys: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.405, -0.035);
    g.position.copy(anchor);
    var m = organMat(0x9c463c, 0x451a14, 0.10, 0.50);
    var m2 = organMat(0xdcc4a4, 0x4a3a28, 0.08, 0.52);
    [-1, 1].forEach(function (s) {
      g.add(ell(m, s * 0.072, 0.008, 0.0, 0.026, 0.042, 0.024, 0, 0, s * 0.22));
      g.add(ell(m, s * 0.078, -0.004, 0.008, 0.019, 0.030, 0.020, 0, 0, s * 0.30));
      g.add(tube(m2, [[s * 0.070, -0.032, 0.006], [s * 0.050, -0.12, 0.02], [s * 0.022, -0.21, 0.04], [s * 0.012, -0.246, 0.05]], 0.006, 6));
    });
    return { id: 'kidneys', group: g, mats: [matRef(m, 0.10), matRef(m2, 0.08)], label: v3(-0.088, 0.428, 0.0), rings: [v3(-0.074, 0.405, 0.0), v3(0.074, 0.405, 0.0)], accent: 0xff7a6b, pulse: 'soft' };
  },
  bladder: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.156, 0.026);
    g.position.copy(anchor);
    var m = organMat(0xd9b56a, 0x5a4620, 0.10, 0.40);
    g.add(ell(m, 0, 0.002, 0, 0.042, 0.036, 0.036));
    g.add(ell(m, 0, 0.021, -0.002, 0.030, 0.024, 0.028));
    return { id: 'bladder', group: g, mats: [matRef(m, 0.10)], label: v3(0.055, 0.172, 0.062), rings: [v3(0, 0.158, 0.064)], accent: 0xffd43b, pulse: 'soft' };
  },
  prostate: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.103, 0.008);
    g.position.copy(anchor);
    var m = organMat(0xb0714b, 0x4a2a18, 0.10, 0.52);
    g.add(ell(m, -0.012, 0, 0, 0.017, 0.020, 0.017));
    g.add(ell(m, 0.012, 0, 0, 0.017, 0.020, 0.017));
    g.add(ell(m, 0, -0.004, 0.004, 0.018, 0.016, 0.016));
    return { id: 'prostate', group: g, mats: [matRef(m, 0.10)], label: v3(0.058, 0.104, 0.045), rings: [v3(0, 0.104, 0.044)], accent: 0xff9f5a, pulse: 'soft' };
  },
  thyroid: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.752, 0.028);
    g.position.copy(anchor);
    var m = organMat(0xb85e66, 0x4a1c20, 0.12, 0.52);
    g.add(ell(m, -0.020, 0, 0, 0.016, 0.026, 0.015, 0, 0, -0.28));
    g.add(ell(m, 0.020, 0, 0, 0.016, 0.026, 0.015, 0, 0, 0.28));
    g.add(ell(m, 0, -0.011, 0.002, 0.016, 0.008, 0.010));
    return { id: 'thyroid', group: g, mats: [matRef(m, 0.12)], label: v3(0.062, 0.766, 0.055), rings: [v3(0, 0.752, 0.058)], accent: 0xff8098, pulse: 'soft' };
  },
  intestines: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.285, 0.015);
    g.position.copy(anchor);
    var mS = organMat(0xd6a088, 0x55301f, 0.08, 0.56);
    var mC = organMat(0xc08a68, 0x4a2e1c, 0.08, 0.56);
    g.add(tube(mS, [
      [-0.055, 0.060, 0.012], [-0.020, 0.045, 0.035], [0.030, 0.060, 0.030], [0.055, 0.030, 0.020],
      [0.020, 0.025, 0.045], [-0.040, 0.010, 0.035], [-0.060, -0.015, 0.020], [-0.015, -0.030, 0.045],
      [0.045, -0.025, 0.030], [0.055, -0.055, 0.020], [0.005, -0.060, 0.035], [-0.050, -0.050, 0.015]
    ], 0.017, 8));
    g.add(tube(mC, [
      [-0.082, -0.075, -0.005], [-0.086, -0.020, 0.0], [-0.084, 0.045, 0.002], [-0.070, 0.085, 0.004],
      [-0.020, 0.095, 0.006], [0.035, 0.092, 0.004], [0.078, 0.075, 0.0], [0.086, 0.020, 0.0],
      [0.082, -0.045, 0.0], [0.050, -0.078, 0.004], [0.012, -0.090, 0.010], [0.0, -0.105, 0.012]
    ], 0.020, 9));
    return { id: 'intestines', group: g, mats: [matRef(mS, 0.08), matRef(mC, 0.08)], label: v3(0.062, 0.305, 0.085), rings: [v3(0, 0.286, 0.085)], accent: 0xffa94d, pulse: 'soft' };
  },
  vessels: function () {
    var g = new THREE.Group();
    var m = organMat(0xb83a3a, 0x6a1515, 0.25, 0.40);
    g.add(tube(m, [[0.024, 0.602, 0.05], [0.012, 0.652, 0.03], [-0.004, 0.668, 0.005], [-0.016, 0.632, -0.02], [-0.013, 0.565, -0.03], [-0.004, 0.46, -0.034], [0.0, 0.34, -0.03], [0.0, 0.22, -0.02], [0.0, 0.11, -0.01]], 0.011, 8));
    g.add(tube(m, [[0.010, 0.655, 0.03], [0.028, 0.70, 0.015], [0.032, 0.76, 0.008], [0.030, 0.83, 0.0]], 0.008, 7));
    g.add(tube(m, [[-0.004, 0.668, 0.005], [-0.028, 0.705, 0.005], [-0.032, 0.76, 0.005], [-0.030, 0.83, 0.0]], 0.008, 7));
    [1, -1].forEach(function (s) {
      g.add(tube(m, [[s * 0.006, 0.662, 0.02], [s * 0.12, 0.668, 0.005], [s * 0.205, 0.655, 0.0], [s * 0.240, 0.52, 0.004], [s * 0.268, 0.40, 0.002], [s * 0.295, 0.30, 0.008], [s * 0.320, 0.14, 0.010], [s * 0.340, 0.08, 0.010]], 0.007, 6));
      g.add(tube(m, [[0.0, 0.11, -0.01], [s * 0.05, 0.075, -0.004], [s * 0.086, 0.03, 0.0], [s * 0.095, -0.08, 0.004], [s * 0.098, -0.30, 0.006], [s * 0.098, -0.55, 0.008], [s * 0.098, -0.82, 0.004], [s * 0.098, -0.93, 0.02], [s * 0.098, -0.965, 0.06]], 0.008, 6));
    });
    return { id: 'vessels', group: g, mats: [matRef(m, 0.25)], label: v3(0.0, 0.692, 0.055), rings: [v3(0, 0.662, 0.035)], accent: 0xff5c5c, pulse: 'vessels' };
  },
  spine: function () {
    var g = new THREE.Group();
    var anchor = v3(0, 0.42, -0.072);
    g.position.copy(anchor);
    var m = organMat(0xe6dcc4, 0x4a4232, 0.10, 0.50);
    for (var i = 0; i < 16; i++) {
      var ly = 0.30 - i * 0.039;
      var yb = ly + 0.42;
      var r = yb > 0.62 ? 0.018 : (yb > 0.40 ? 0.021 : 0.026);
      var body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.026, 14), m);
      body.position.set(0, ly, 0);
      g.add(body);
      g.add(ell(m, 0, ly, -0.028, 0.008, 0.015, 0.020));
    }
    g.add(ell(m, 0, -0.335, 0.004, 0.032, 0.044, 0.018));
    return { id: 'spine', group: g, mats: [matRef(m, 0.10)], label: v3(0.07, 0.52, -0.02), rings: [v3(0, 0.50, -0.03)], accent: 0xffe08a, pulse: 'soft' };
  },
  joints: function () {
    var g = new THREE.Group();
    var m = organMat(0xe8dfc8, 0x4a4436, 0.10, 0.48);
    [-1, 1].forEach(function (s) {
      g.add(ell(m, s * 0.098, -0.43, 0.012, 0.050, 0.054, 0.048));
      g.add(ell(m, s * 0.078, 0.075, 0.0, 0.042, 0.042, 0.042));
    });
    return { id: 'joints', group: g, mats: [matRef(m, 0.10)], label: v3(0.105, -0.41, 0.07), rings: [v3(-0.098, -0.43, 0.062), v3(0.098, -0.43, 0.062)], accent: 0x93c5fd, pulse: 'soft' };
  },
  eyes: function () {
    var g = new THREE.Group();
    var mW = organMat(0xeef0ec, 0x404448, 0.08, 0.30);
    var mI = organMat(0x5a6f8a, 0x263242, 0.20, 0.35);
    [-1, 1].forEach(function (s) {
      g.add(ell(mW, s * 0.040, 0.888, 0.084, 0.0155, 0.0155, 0.0155));
      g.add(ell(mI, s * 0.040, 0.888, 0.0965, 0.0068, 0.0068, 0.004));
    });
    return { id: 'eyes', group: g, mats: [matRef(mW, 0.08), matRef(mI, 0.20)], label: v3(0.072, 0.905, 0.11), rings: [v3(0, 0.888, 0.108)], accent: 0xe879f9, pulse: 'soft' };
  },
  ear: function () {
    var g = new THREE.Group();
    var m = organMat(0xd9b6a4, 0x4a3428, 0.10, 0.52);
    var mI = organMat(0xe2c6b2, 0x54423a, 0.14, 0.48);
    [-1, 1].forEach(function (s) {
      g.add(ell(m, s * 0.103, 0.882, 0.0, 0.011, 0.027, 0.018));
      g.add(ell(mI, s * 0.100, 0.878, 0.006, 0.006, 0.011, 0.008));
    });
    return { id: 'ear', group: g, mats: [matRef(m, 0.10), matRef(mI, 0.14)], label: v3(0.105, 0.882, 0.032), rings: [v3(-0.105, 0.882, 0.02), v3(0.105, 0.882, 0.02)], accent: 0xf0abfc, pulse: 'soft' };
  }
};


/* ====================== textures ====================== */
function makeRingTexture() {
  var c = document.createElement('canvas');
  c.width = c.height = 128;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0.0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.34, 'rgba(255,255,255,0.10)');
  grad.addColorStop(0.62, 'rgba(255,255,255,0.95)');
  grad.addColorStop(0.78, 'rgba(255,255,255,0.28)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  var tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeDotTexture() {
  var c = document.createElement('canvas');
  c.width = c.height = 64;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0.0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.55)');
  grad.addColorStop(1.0, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  var tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeGlowTexture() {
  var c = document.createElement('canvas');
  c.width = c.height = 256;
  var g = c.getContext('2d');
  var grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0.0, 'rgba(190,220,230,0.45)');
  grad.addColorStop(0.35, 'rgba(90,140,150,0.18)');
  grad.addColorStop(1.0, 'rgba(20,40,50,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  var tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ====================== world ====================== */
function trIn(lang, key) {
  var d = (window.I18N && (window.I18N[lang] || window.I18N.ar)) || {};
  if (d[key] != null) return d[key];
  var a = (window.I18N && window.I18N.ar) || {};
  return a[key] != null ? a[key] : '';
}
function fmtStr(s, o) {
  return String(s == null ? '' : s).replace(/\{(\w+)\}/g, function (m, k) { return o && o[k] != null ? o[k] : m; });
}

var ORGAN_ACCENTS = {
  heart: '#ff5c6b', brain: '#c79bff', lungs: '#5ad1ff', stomach: '#ffa94d', pancreas: '#facc15',
  kidneys: '#ff7a6b', bladder: '#ffd43b', prostate: '#ff9f5a', thyroid: '#ff8098', intestines: '#ffa94d',
  vessels: '#ff5c5c', spine: '#ffe08a', joints: '#93c5fd', eyes: '#e879f9', ear: '#f0abfc',
  muscle: '#ff7a7a', skin: '#ff9f7a', nerves: '#ffd166'
};

function buildWorld(cfg, lang, labelsDict, labelsEl, reduced, api) {
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(28, 0.8, 0.1, 40);
  camera.position.set(0, 0.04, 4.95);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xf4f7f8, 0x161a1c, 0.95));
  var key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(2.2, 3.4, 4.2); scene.add(key);
  var rim = new THREE.DirectionalLight(0xbcd8e2, 0.8); rim.position.set(-3.0, 1.6, -2.6); scene.add(rim);
  var fill = new THREE.DirectionalLight(0xfff2e0, 0.55); fill.position.set(-2.0, -1.2, 2.6); scene.add(fill);

  var root = new THREE.Group();
  scene.add(root);

  // floor glow + rings + particles
  var glowTex = makeGlowTexture();
  var floorGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: glowTex, transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.y = -1.0;
  root.add(floorGlow);
  var ringGeo = new THREE.RingGeometry(0.62, 0.628, 72);
  var floorRingMat = new THREE.MeshBasicMaterial({ color: 0xb8d4dc, transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false });
  var floorRing = new THREE.Mesh(ringGeo, floorRingMat);
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = -0.995;
  root.add(floorRing);
  var ring2 = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.346, 64), floorRingMat.clone());
  ring2.material.opacity = 0.20;
  ring2.rotation.x = -Math.PI / 2;
  ring2.position.y = -0.99;
  root.add(ring2);

  var pGeo = new THREE.BufferGeometry();
  var pCount = 110;
  var pArr = new Float32Array(pCount * 3);
  for (var pi = 0; pi < pCount; pi++) {
    var ang = (pi / pCount) * Math.PI * 2 * 7.3;
    var rad = 0.32 + (pi % 13) * 0.045;
    pArr[pi * 3] = Math.cos(ang) * rad;
    pArr[pi * 3 + 1] = -1.0 + ((pi * 37) % 100) / 100 * 2.15;
    pArr[pi * 3 + 2] = Math.sin(ang) * rad * 0.8 - 0.1;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
  var particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xbfd9e0, size: 0.013, transparent: true, opacity: 0.4, depthWrite: false, blending: THREE.AdditiveBlending }));
  root.add(particles);

  // layered anatomical body (skin / muscles / skeleton)
  var bodyRig = (window.RafiqBody3D && window.RafiqBody3D.build) ? window.RafiqBody3D.build(THREE) : null;
  if (bodyRig) root.add(bodyRig.root);

  // organs
  var organsGroup = new THREE.Group();
  root.add(organsGroup);
  var actives = [];
  (cfg.organs || []).forEach(function (id) {
    var b = ORGAN_BUILDERS[id];
    if (!b) return;
    var built = b();
    organsGroup.add(built.group);
    actives.push(built);
  });

  // markers + labels
  var ringTex = makeRingTexture();
  var dotTex = makeDotTexture();
  var markersGroup = new THREE.Group();
  root.add(markersGroup);
  var markers = [];
  var ripples = [];
  var labelItems = [];
  var spots = [];
  var organHits = [];
  function organLabel(id) {
    var l = labelsDict[id];
    return l ? (lang === 'fr' ? l.fr : l.ar) : id;
  }
  function addLabel(anchor, text, opts) {
    if (!text || !labelsEl) return null;
    opts = opts || {};
    var el;
    if (opts.onClick) {
      el = document.createElement('button');
      el.type = 'button';
      el.className = 'sim-label is-link' + (opts.cls ? ' ' + opts.cls : '');
      if (opts.ariaLabel) el.setAttribute('aria-label', opts.ariaLabel);
      if (opts.title) el.title = opts.title;
      el.addEventListener('click', function (e) { e.stopPropagation(); opts.onClick(el); });
    } else {
      el = document.createElement('span');
      el.className = 'sim-label';
    }
    el.textContent = text;
    labelsEl.appendChild(el);
    labelItems.push({ el: el, anchor: anchor });
    return el;
  }
  function addRing(pos, accent, rate) {
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: accent, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
    sp.position.copy(pos);
    sp.scale.set(0.15, 0.15, 1);
    sp.renderOrder = 20;
    var dot = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: 0xffffff, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
    dot.position.copy(pos);
    dot.scale.set(0.05, 0.05, 1);
    dot.renderOrder = 21;
    markersGroup.add(sp);
    markersGroup.add(dot);
    markers.push({ sp: sp, dot: dot, rate: rate, phase: markers.length * 1.3 });
  }
  function addRipple(pos, accent, phase) {
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTex, color: accent, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false }));
    sp.position.copy(pos);
    sp.scale.set(0.1, 0.1, 1);
    sp.renderOrder = 19;
    markersGroup.add(sp);
    ripples.push({ sp: sp, phase: phase || 0 });
  }
  actives.forEach(function (b) {
    var text = organLabel(b.id);
    var elRef = { el: null };
    var organBtn = addLabel(b.label, text, {
      cls: 'is-organ',
      ariaLabel: text ? fmtStr(trIn(lang, 'organOpenAria'), { name: text }) : '',
      title: trIn(lang, 'organBadge'),
      onClick: function () { if (api && api.openOrgan) api.openOrgan(b.id, null, elRef.el); }
    });
    elRef.el = organBtn;
    (b.rings || []).forEach(function (r) {
      organHits.push({ pos: r, organ: b.id, text: null });
    });
    var rate = b.pulse === 'heart' ? Math.max(1.0, Math.min(2.2, (cfg.pulse && cfg.pulse.bpm || 76) / 60)) : 0.85;
    (b.rings || []).forEach(function (r) { addRing(r, b.accent, rate); });
    // internal glow light
    var pl = new THREE.PointLight(b.accent, 0.6, 0.85, 2);
    pl.position.copy((b.rings && b.rings[0]) || b.label);
    pl.position.z += 0.04;
    root.add(pl);
  });
  (cfg.spots || []).forEach(function (s) {
    if (!s || !s.pos) return;
    var pos = v3(s.pos[0], s.pos[1], s.pos[2]);
    addRing(pos, 0xff5c6b, 1.05);
    addRipple(pos, 0xff8a7a, 0);
    addRipple(pos, 0xff8a7a, 0.5);
    var organ = s.organ || (cfg.organs && cfg.organs[0]) || 'heart';
    var organName = organLabel(organ);
    var text = (lang === 'fr' ? s.fr : s.ar) || organName;
    spots.push({ pos: pos, organ: organ, text: text });
    var ref = { el: null };
    var btn = addLabel(v3(s.pos[0], s.pos[1], s.pos[2] + 0.02), text, {
      cls: 'is-spot',
      ariaLabel: fmtStr(trIn(lang, 'organOpenSpotAria'), { organ: organName, name: text }),
      title: trIn(lang, 'organBadge'),
      onClick: function () { if (api && api.openOrgan) api.openOrgan(organ, text, ref.el); }
    });
    ref.el = btn;
  });

  var st = {
    rotY: -0.30, rotX: 0.05, velY: 0, drag: null, lastInteract: -10,
    ptrs: {}, pinch: null, dist: 4.95, distTarget: 4.95,
    w: 1, h: 1, drawnOnce: false
  };
  var baseY = -0.30;
  var t0 = performance.now();

  // heartbeat accumulators
  var beatAcc = 0, beatIrr = 0, pulseEnv = 0, lastBeatAt = 0;
  function beatEnvelope(dt, t) {
    var bpm = (cfg.pulse && cfg.pulse.bpm) || 76;
    if (cfg.pulse && cfg.pulse.irregular) {
      beatAcc += dt;
      var iv = 0.44 + 0.15 * Math.sin(beatAcc * 9.7);
      if (beatAcc >= iv) { beatAcc = 0; lastBeatAt = t; }
      var e = Math.exp(-(beatAcc) * 11);
      return e * e + 0.35 * Math.exp(-Math.pow((beatAcc - 0.16) * 22, 2));
    }
    var ph = frac(t * bpm / 60);
    return gauss(ph, 0.14, 0.07) + 0.55 * gauss(ph, 0.37, 0.085);
  }

  var tmpV = new THREE.Vector3();
  function update(dt, t) {
    // rotation control
    if (!st.drag) {
      if (Math.abs(st.velY) > 0.0008) {
        st.rotY += st.velY * dt;
        st.velY *= Math.pow(0.06, dt);
      }
      if (t - st.lastInteract > 2.2) {
        var k = 1 - Math.exp(-dt * 1.7);
        var target = baseY + 0.30 * Math.sin((t - st.lastInteract - 2.2) * 0.55);
        st.rotY += (target - st.rotY) * k;
        st.rotX += (0.05 - st.rotX) * k;
      }
    }
    root.rotation.y = st.rotY;
    root.rotation.x = st.rotX;
    root.updateMatrixWorld(true);
    st.dist += (st.distTarget - st.dist) * (reduced ? 1 : 1 - Math.exp(-dt * 9));
    camera.position.set(0, 0.04, st.dist);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld(true);

    // organ pulses
    var env = reduced ? 0.3 : beatEnvelope(dt, t);
    var breathRate = (cfg.pulse && cfg.pulse.breath) || 16;
    var br = reduced ? 0 : Math.sin(t * Math.PI * 2 * breathRate / 60);
    for (var i = 0; i < actives.length; i++) {
      var b = actives[i];
      if (b.pulse === 'heart') {
        b.group.scale.setScalar(1 + 0.075 * env);
        for (var mi = 0; mi < b.mats.length; mi++) b.mats[mi].m.emissiveIntensity = b.mats[mi].base + 0.65 * env;
      } else if (b.pulse === 'breath') {
        b.group.scale.set(1 + 0.034 * br, 1 + 0.028 * br, 1 + 0.040 * br);
        for (var mj = 0; mj < b.mats.length; mj++) b.mats[mj].m.emissiveIntensity = b.mats[mj].base + 0.10 * br;
      } else if (b.pulse === 'vessels') {
        var e2 = reduced ? 0.3 : 0.5 + 0.5 * env;
        for (var mk = 0; mk < b.mats.length; mk++) b.mats[mk].m.emissiveIntensity = b.mats[mk].base + 0.35 * e2;
      } else {
        var soft = reduced ? 0 : Math.sin(t * 2.1 + i * 1.7);
        for (var ml = 0; ml < b.mats.length; ml++) b.mats[ml].m.emissiveIntensity = b.mats[ml].base + 0.12 * soft;
      }
    }
    // markers
    for (var m = 0; m < markers.length; m++) {
      var mk2 = markers[m];
      var s = reduced ? 0.155 : 0.15 * (1 + 0.20 * Math.sin(t * Math.PI * 2 * mk2.rate + mk2.phase));
      mk2.sp.scale.set(s, s, 1);
      mk2.sp.material.opacity = reduced ? 0.9 : 0.72 + 0.28 * Math.sin(t * Math.PI * 2 * mk2.rate + mk2.phase);
      var ds = reduced ? 0.052 : 0.05 * (1 + 0.22 * Math.sin(t * Math.PI * 2 * mk2.rate + mk2.phase + 0.6));
      mk2.dot.scale.set(ds, ds, 1);
    }
    // expanding ripple rings around lesion spots
    for (var rp = 0; rp < ripples.length; rp++) {
      var rpl = ripples[rp];
      var ph = reduced ? 0.3 : frac(t * 0.62 + rpl.phase);
      var rs = 0.10 + ph * 0.34;
      rpl.sp.scale.set(rs, rs, 1);
      rpl.sp.material.opacity = reduced ? 0.55 : (1 - ph) * (1 - ph) * 0.9;
    }
    // ambience
    if (!reduced) {
      particles.rotation.y = t * 0.045;
      floorRingMat.opacity = 0.24 + 0.08 * Math.sin(t * 1.4);
    }
    // labels (sorted by anchor height, with collision avoidance)
    var vis = [];
    for (var li2 = 0; li2 < labelItems.length; li2++) {
      var it = labelItems[li2];
      tmpV.copy(it.anchor).applyMatrix4(root.matrixWorld).project(camera);
      if (tmpV.z > 1 || tmpV.z < -1) { it.el.style.display = 'none'; continue; }
      var px = (tmpV.x * 0.5 + 0.5) * st.w;
      var py = (-tmpV.y * 0.5 + 0.5) * st.h;
      if (!it.w) {
        it.el.style.display = '';
        var mw = it.el.offsetWidth, mh = it.el.offsetHeight;
        if (mw > 0) { it.w = mw; it.h = mh; }
      }
      vis.push({ el: it.el, px: px, py: py, w: it.w || 70, h: it.h || 26 });
    }
    vis.sort(function (a, b) { return a.py - b.py; });
    var placed = [];
    for (var vi = 0; vi < vis.length; vi++) {
      var v = vis[vi];
      var above = v.py >= st.h * 0.24;
      var top = above ? v.py - v.h - 8 : v.py + 8;
      for (var pass = 0; pass < 6; pass++) {
        var moved = false;
        for (var pj = 0; pj < placed.length; pj++) {
          var o = placed[pj];
          if (Math.abs(v.px - o.px) < (v.w + o.w) / 2 + 4 && top < o.top + o.h + 4 && top + v.h + 4 > o.top) {
            top = (o.top + o.h / 2 < top + v.h / 2) ? o.top + o.h + 4 : o.top - v.h - 4;
            moved = true;
          }
        }
        if (!moved) break;
      }
      top = Math.max(4, Math.min(st.h - v.h - 4, top));
      placed.push({ px: v.px, top: top, w: v.w, h: v.h });
      v.el.style.display = '';
      v.el.style.left = v.px.toFixed(1) + 'px';
      v.el.style.top = top.toFixed(1) + 'px';
      v.el.style.transform = 'translate(-50%, 0)';
    }
  }

  return {
    scene: scene, camera: camera, root: root, body: bodyRig, state: st, update: update, baseY: baseY, t0: t0,
    spots: spots, organHits: organHits,
    setSize: function (w, h) { st.w = w; st.h = h; camera.aspect = w / h; camera.updateProjectionMatrix(); }
  };
}

/* ====================== mount / destroy ====================== */
function destroy() {
  if (activeInstance) {
    try { activeInstance.dispose(); } catch (e) { /* ignore */ }
    activeInstance = null;
  }
}

function mount(stage, disease, lang) {
  destroy();
  if (!stage) return;
  var cfg = (window.GERI_SIM || {})[disease && disease.id];
  if (!cfg) return;
  var labelsDict = window.GERI_SIM_LABELS || {};
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var canvas = stage.querySelector('.sim-canvas');
  var labelsEl = stage.querySelector('.sim-labels');
  var fallbackEl = stage.querySelector('.sim-fallback');
  var gridEl = stage.parentElement || stage;
  var hintEl = stage.querySelector('.sim-hint');
  var vit = buildVitals(gridEl, cfg, reduced);
  if (reduced) vit.draw(0.35);

  var renderer = null;
  if (canvas) {
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    } catch (e) { renderer = null; }
  }

  var inst = { dispose: disposeFn };
  activeInstance = inst;

  var ac = new AbortController();
  var raf = 0;
  var running = false;
  var lastNow = 0;
  var W = null;
  var ro = null, io = null;

  var layersEl = null;
  var organOverlay = document.createElement('div');
  organOverlay.className = 'organ-view';
  organOverlay.hidden = true;
  stage.appendChild(organOverlay);
  var organOpen = false, organTrigger = null;
  inst.isOrganOpen = function () { return organOpen; };
  inst.closeOrgan = closeOrgan;
  inst.openOrgan = openOrgan;

  function openOrgan(organId, lesionText, triggerEl) {
    if (organOpen) return;
    var O = window.RafiqOrgan3D;
    if (!O || !O.has(organId)) return;
    var lab = labelsDict[organId];
    var organName = lab ? (lang === 'fr' ? lab.fr : lab.ar) : organId;
    organTrigger = triggerEl || null;
    organOpen = true;
    organOverlay.hidden = false;
    organOverlay.classList.add('is-open');
    stage.classList.add('organ-open');
    if (layersEl) layersEl.hidden = true;
    stop();
    var ok = false;
    try {
      ok = O.open(organOverlay, {
        THREE: THREE,
        organ: organId,
        diseaseId: disease && disease.id,
        lang: lang,
        accent: ORGAN_ACCENTS[organId] || '#6ff0dc',
        bpm: (cfg.pulse && cfg.pulse.bpm) || 76,
        irregular: !!(cfg.pulse && cfg.pulse.irregular),
        breath: (cfg.pulse && cfg.pulse.breath) || 16,
        reduced: reduced,
        labels: {
          organ: organName,
          lesion: lesionText || organName,
          badge: trIn(lang, 'organBadge'),
          hint: trIn(lang, 'organHint'),
          back: trIn(lang, 'organBack'),
          close: trIn(lang, 'organClose'),
          auto: trIn(lang, 'organAuto'),
          reset: trIn(lang, 'organReset'),
          fallbackTitle: trIn(lang, 'simFallbackTitle'),
          fallbackText: trIn(lang, 'simFallbackText')
        },
        onClose: function () { closeOrgan(); }
      });
    } catch (err) { ok = false; }
    if (!ok) {
      try { O.close(); } catch (e) {}
      organOpen = false;
      organTrigger = null;
      organOverlay.classList.remove('is-open');
      organOverlay.hidden = true;
      stage.classList.remove('organ-open');
      if (layersEl) layersEl.hidden = false;
      start();
    }
  }

  function closeOrgan() {
    if (!organOpen) return;
    organOpen = false;
    try { if (window.RafiqOrgan3D) window.RafiqOrgan3D.close(); } catch (e) {}
    organOverlay.classList.remove('is-open');
    organOverlay.hidden = true;
    stage.classList.remove('organ-open');
    if (layersEl) layersEl.hidden = false;
    var trig = organTrigger;
    organTrigger = null;
    start();
    if (trig && document.contains && document.contains(trig)) {
      try { trig.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function disposeFn() {
    if (organOpen) { organOpen = false; try { if (window.RafiqOrgan3D) window.RafiqOrgan3D.close(); } catch (e) {} }
    if (organOverlay && organOverlay.parentNode) { try { organOverlay.parentNode.removeChild(organOverlay); } catch (e) {} }
    if (layersEl && layersEl.parentNode) { try { layersEl.parentNode.removeChild(layersEl); } catch (e) {} }
    layersEl = null;
    if (stage) stage.classList.remove('organ-open');
    running = false;
    if (raf) cancelAnimationFrame(raf);
    try { ac.abort(); } catch (e) {}
    if (ro) { try { ro.disconnect(); } catch (e) {} }
    if (io) { try { io.disconnect(); } catch (e) {} }
    if (labelsEl) labelsEl.innerHTML = '';
    if (renderer) {
      try {
        if (W) {
          W.scene.traverse(function (o) {
            if (o.geometry) { try { o.geometry.dispose(); } catch (e) {} }
            if (o.material) {
              var mats = Array.isArray(o.material) ? o.material : [o.material];
              mats.forEach(function (mt) {
                if (mt.map) { try { mt.map.dispose(); } catch (e) {} }
                try { mt.dispose(); } catch (e) {}
              });
            }
          });
        }
        renderer.dispose();
      } catch (e) {}
    }
  }

  if (!renderer) {
    if (fallbackEl) fallbackEl.hidden = false;
    if (canvas) canvas.style.display = 'none';
    if (hintEl) hintEl.style.display = 'none';
    if (!reduced) {
      var t0f = performance.now();
      var fbLoop = function (now) {
        if (!running) return;
        raf = requestAnimationFrame(fbLoop);
        vit.draw((now - t0f) / 1000);
      };
      var fbStart = function () { if (!running) { running = true; raf = requestAnimationFrame(fbLoop); } };
      var fbStop = function () { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
      if ('IntersectionObserver' in window) {
        io = new IntersectionObserver(function (ents) { if (ents[0].isIntersecting && !document.hidden) fbStart(); else fbStop(); }, { threshold: 0.05 });
        io.observe(stage);
      } else fbStart();
    }
    return;
  }

  W = buildWorld(cfg, lang, labelsDict, labelsEl, reduced, { openOrgan: openOrgan });
  var st = W.state;

  var ZOOM_MIN = 3.3, ZOOM_MAX = 6.8;
  var layerBtns = [];
  function setLayer(name) {
    if (!W.body || !W.body.setLayer(name)) return;
    for (var i = 0; i < layerBtns.length; i++) {
      var on = layerBtns[i].getAttribute('data-layer') === name;
      layerBtns[i].classList.toggle('is-active', on);
      layerBtns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    st.lastInteract = nowSec();
    if (reduced) { W.update(0.016, 0.4); renderer.render(W.scene, W.camera); }
  }
  function resetView() {
    st.rotY = W.baseY;
    st.rotX = 0.05;
    st.velY = 0;
    st.distTarget = 4.95;
    st.lastInteract = nowSec();
    if (reduced) { st.dist = st.distTarget; W.update(0.016, 0.4); renderer.render(W.scene, W.camera); }
  }
  if (W.body) {
    layersEl = document.createElement('div');
    layersEl.className = 'sim-layers';
    layersEl.setAttribute('role', 'group');
    layersEl.setAttribute('aria-label', trIn(lang, 'simLayersAria'));
    [['skeleton', 'layerSkeleton'], ['muscle', 'layerMuscle'], ['skin', 'layerSkin']].forEach(function (ld) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sim-layer' + (ld[0] === 'skeleton' ? ' is-active' : '');
      b.setAttribute('data-layer', ld[0]);
      b.setAttribute('aria-pressed', ld[0] === 'skeleton' ? 'true' : 'false');
      b.textContent = trIn(lang, ld[1]);
      b.addEventListener('click', function (e) { e.stopPropagation(); setLayer(ld[0]); });
      layersEl.appendChild(b);
      layerBtns.push(b);
    });
    var rb = document.createElement('button');
    rb.type = 'button';
    rb.className = 'sim-layer sim-reset';
    rb.setAttribute('aria-label', trIn(lang, 'simResetView'));
    rb.title = trIn(lang, 'simResetView');
    rb.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4v4.4h4.4"/></svg>';
    rb.addEventListener('click', function (e) { e.stopPropagation(); resetView(); });
    layersEl.appendChild(rb);
    stage.appendChild(layersEl);
  }

  function resize() {
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    W.setSize(w, h);
    if (reduced) { W.update(0.016, 0.4); renderer.render(W.scene, W.camera); }
  }
  resize();
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(function () { resize(); });
    ro.observe(stage);
  } else {
    window.addEventListener('resize', resize, { signal: ac.signal });
  }

  // pointer interaction
  var nowSec = function () { return (performance.now() - W.t0) / 1000; };
  function hitMarker(cx, cy, rad) {
    if (!W || !canvas) return null;
    var rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    var px = cx - rect.left, py = cy - rect.top;
    W.root.updateMatrixWorld(true);
    W.camera.updateMatrixWorld(true);
    var tv = new THREE.Vector3();
    function nearest(list, r) {
      var best = null, bd = r * r;
      for (var i = 0; i < list.length; i++) {
        var it = list[i];
        tv.copy(it.pos).applyMatrix4(W.root.matrixWorld).project(W.camera);
        if (tv.z > 1 || tv.z < -1) continue;
        var sx = (tv.x * 0.5 + 0.5) * rect.width, sy = (-tv.y * 0.5 + 0.5) * rect.height;
        var d2 = (sx - px) * (sx - px) + (sy - py) * (sy - py);
        if (d2 <= bd) { bd = d2; best = it; }
      }
      return best;
    }
    var sp = nearest(W.spots || [], rad);
    if (sp) return { organ: sp.organ, text: sp.text };
    var og = nearest(W.organHits || [], rad * 0.85);
    if (og) return { organ: og.organ, text: og.text };
    return null;
  }
  function ptrCount() {
    var n = 0;
    for (var k in st.ptrs) n++;
    return n;
  }
  function ptrDist() {
    var a = null, b = null;
    for (var k in st.ptrs) { if (!a) a = st.ptrs[k]; else b = st.ptrs[k]; }
    if (!a || !b) return 0;
    var dx = a.x - b.x, dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
  if (canvas) {
    canvas.addEventListener('pointerdown', function (e) {
      if (e.button != null && e.button !== 0 && e.pointerType === 'mouse') return;
      st.ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      st.lastInteract = nowSec();
      if (ptrCount() >= 2) {
        st.drag = null;
        st.pinch = { d: Math.max(20, ptrDist()), base: st.distTarget };
        canvas.classList.remove('dragging');
        canvas.classList.remove('can-open');
        return;
      }
      st.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: 0, t: performance.now() };
      st.velY = 0;
      canvas.classList.add('dragging');
      canvas.classList.remove('can-open');
    }, { signal: ac.signal });
    canvas.addEventListener('pointermove', function (e) {
      if (st.ptrs[e.pointerId]) st.ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (st.pinch) {
        if (ptrCount() >= 2) {
          var nd = ptrDist();
          if (nd > 4) st.distTarget = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, st.pinch.base * st.pinch.d / nd));
          st.lastInteract = nowSec();
        }
        return;
      }
      if (!st.drag || e.pointerId !== st.drag.id) {
        if (e.pointerType === 'mouse' && !st.drag) {
          canvas.classList.toggle('can-open', !!hitMarker(e.clientX, e.clientY, 26));
        }
        return;
      }
      var dx = e.clientX - st.drag.x, dy = e.clientY - st.drag.y;
      st.drag.x = e.clientX; st.drag.y = e.clientY;
      st.drag.moved = Math.max(st.drag.moved, Math.abs(e.clientX - st.drag.sx) + Math.abs(e.clientY - st.drag.sy));
      var dRot = dx * 0.0095;
      st.rotY += dRot;
      st.velY = dRot * 32;
      st.rotX = Math.max(-0.5, Math.min(0.55, st.rotX + dy * 0.005));
      st.lastInteract = nowSec();
    }, { signal: ac.signal });
    var endDrag = function (e) {
      delete st.ptrs[e.pointerId];
      if (st.pinch) {
        if (ptrCount() < 2) st.pinch = null;
        if (ptrCount() === 1) {
          for (var k in st.ptrs) {
            var p = st.ptrs[k];
            st.drag = { id: Number(k), x: p.x, y: p.y, sx: p.x, sy: p.y, moved: 99, t: performance.now() };
          }
          canvas.classList.add('dragging');
        }
        return;
      }
      if (st.drag && e.pointerId === st.drag.id) {
        var d = st.drag;
        st.drag = null;
        st.lastInteract = nowSec();
        canvas.classList.remove('dragging');
        if (e.type === 'pointerup' && d.moved < 9 && performance.now() - d.t < 800) {
          var hit = hitMarker(e.clientX, e.clientY, e.pointerType === 'mouse' ? 28 : 42);
          if (hit) openOrgan(hit.organ, hit.text, null);
        }
      }
    };
    canvas.addEventListener('pointerup', endDrag, { signal: ac.signal });
    canvas.addEventListener('pointercancel', endDrag, { signal: ac.signal });
    canvas.addEventListener('pointerleave', function () { canvas.classList.remove('can-open'); }, { signal: ac.signal });
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var d = e.deltaY;
      if (e.deltaMode === 1) d *= 16;
      st.distTarget = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, st.distTarget * Math.exp(d * 0.0012)));
      st.lastInteract = nowSec();
    }, { passive: false, signal: ac.signal });
    canvas.addEventListener('dblclick', function (e) {
      e.preventDefault();
      st.distTarget = st.distTarget > 4.4 ? ZOOM_MIN + 0.3 : 4.95;
      st.lastInteract = nowSec();
    }, { signal: ac.signal });
  }

  function frame(now) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    var t = (now - W.t0) / 1000;
    var dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
    lastNow = now;
    if (reduced) {
      if (!st.drawnOnce) { st.drawnOnce = true; W.update(0.016, 0.4); renderer.render(W.scene, W.camera); }
      running = false;
      return;
    }
    W.update(dt, t);
    renderer.render(W.scene, W.camera);
    vit.draw(t);
  }
  function start() {
    if (organOpen) return;
    if (running || reduced) { if (reduced && !st.drawnOnce) { st.drawnOnce = true; W.update(0.016, 0.4); renderer.render(W.scene, W.camera); } return; }
    running = true;
    lastNow = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (ents) {
      if (ents[0].isIntersecting && !document.hidden && !organOpen) start(); else if (!organOpen) stop();
    }, { threshold: 0.05 });
    io.observe(stage);
  } else start();
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stop();
    else {
      // resume only if still visible; IO will re-fire on scroll, so check rect
      var r = stage.getBoundingClientRect();
      if (r.bottom > 0 && r.top < (window.innerHeight || 800)) start();
    }
  }, { signal: ac.signal });
  // first paint immediately (even before IO callback)
  if (!st.drawnOnce) {
    st.drawnOnce = true;
    W.update(0.016, 0.4);
    renderer.render(W.scene, W.camera);
    if (reduced) vit.draw(0.35);
  }
}

window.RafiqSim = {
  mount: mount,
  destroy: destroy,
  version: '2.4.0',
  isOrganOpen: function () { return !!(activeInstance && activeInstance.isOrganOpen && activeInstance.isOrganOpen()); },
  closeOrgan: function () { if (activeInstance && activeInstance.closeOrgan) activeInstance.closeOrgan(); },
  openOrgan: function (organId, lesionText) {
    if (activeInstance && activeInstance.isOrganOpen && activeInstance.isOrganOpen()) return false;
    if (activeInstance && activeInstance.openOrgan) { activeInstance.openOrgan(organId, lesionText, null); return window.RafiqOrgan3D && window.RafiqOrgan3D.isOpen ? window.RafiqOrgan3D.isOpen() : false; }
    return false;
  }
};

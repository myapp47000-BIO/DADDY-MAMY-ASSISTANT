/* رفيق المسنّ — الجسم البشري التشريحي ثلاثي الأبعاد بثلاث طبقات: الهيكل العظمي الواقعي، العضلات، الجلد الزجاجي */
(function () {
  'use strict';

  function catmull(p0, p1, p2, p3, t) {
    var t2 = t * t, t3 = t2 * t;
    return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
  }

  /* حلقة مضغوطة بشكل بيضاوي فائق (superellipse) لتمنح الجذع مقطعاً تشريحياً مستوياً من الأمام */
  function loft(THREE, stations, radial, pow, seg) {
    radial = radial || 40; pow = pow || 2.4; seg = seg || 4;
    var e = 2 / pow, n = stations.length;
    var rows = [];
    for (var i = 0; i < n - 1; i++) {
      var s0 = stations[Math.max(0, i - 1)], s1 = stations[i], s2 = stations[i + 1], s3 = stations[Math.min(n - 1, i + 2)];
      var count = (i === n - 2) ? seg + 1 : seg;
      for (var k = 0; k < count; k++) {
        var t = k / seg;
        rows.push([
          catmull(s0[0], s1[0], s2[0], s3[0], t),
          Math.max(0.004, catmull(s0[1], s1[1], s2[1], s3[1], t)),
          Math.max(0.004, catmull(s0[2], s1[2], s2[2], s3[2], t)),
          catmull(s0[3] || 0, s1[3] || 0, s2[3] || 0, s3[3] || 0, t)
        ]);
      }
    }
    var pos = [], idx = [];
    for (var r = 0; r < rows.length; r++) {
      var rx = rows[r][1], rz = rows[r][2];
      for (var j = 0; j <= radial; j++) {
        var a = (j / radial) * Math.PI * 2;
        var ca = Math.cos(a), sa = Math.sin(a);
        pos.push(
          rx * (ca < 0 ? -1 : 1) * Math.pow(Math.abs(ca), e),
          rows[r][0],
          rows[r][3] + rz * (sa < 0 ? -1 : 1) * Math.pow(Math.abs(sa), e)
        );
      }
    }
    var stride = radial + 1;
    for (var r2 = 0; r2 < rows.length - 1; r2++) {
      for (var j2 = 0; j2 < radial; j2++) {
        var a0 = r2 * stride + j2, b0 = a0 + stride;
        idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    var nrm = geo.getAttribute('normal');
    for (var r3 = 0; r3 < rows.length; r3++) {
      var f = r3 * stride, l = f + radial;
      var nx = nrm.getX(f) + nrm.getX(l), ny = nrm.getY(f) + nrm.getY(l), nz = nrm.getZ(f) + nrm.getZ(l);
      var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nrm.setXYZ(f, nx / nl, ny / nl, nz / nl);
      nrm.setXYZ(l, nx / nl, ny / nl, nz / nl);
    }
    return geo;
  }

  /* شفرة مسطّحة منحنية (للجناح الحرقفي): صفوف [cx, y, hx, z, hz] */
  function plate(THREE, mat, group, rows, radial) {
    radial = radial || 14;
    var pos = [], idx = [];
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i];
      for (var j = 0; j <= radial; j++) {
        var a = (j / radial) * Math.PI * 2;
        pos.push(r[0] + Math.cos(a) * r[2], r[1], r[3] + Math.sin(a) * r[4]);
      }
    }
    var stride = radial + 1;
    for (var r2 = 0; r2 < rows.length - 1; r2++) {
      for (var j2 = 0; j2 < radial; j2++) {
        var a0 = r2 * stride + j2, b0 = a0 + stride;
        idx.push(a0, b0, a0 + 1, b0, b0 + 1, a0 + 1);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    var mesh = new THREE.Mesh(geo, mat);
    group.add(mesh);
    return mesh;
  }

  /* أدوات بناء الأشكال: كرة (blob)، مخروط مستدير الطرفين (limb)، أنبوب منحني (tube) */
  function kit(THREE, mat, group, k, ro) {
    k = k == null ? 1 : k;
    var sph = new THREE.SphereGeometry(1, 16, 11);
    var cyls = {};
    function blob(x, y, z, sx, sy, sz, rx, ry, rz) {
      var m = new THREE.Mesh(sph, mat);
      m.position.set(x, y, z);
      m.scale.set(sx * k, sy * k, sz * k);
      m.rotation.set(rx || 0, ry || 0, rz || 0);
      if (ro) m.renderOrder = ro;
      group.add(m);
      return m;
    }
    function limb(a, b, r1, r2, endA, endB) {
      var A = new THREE.Vector3(a[0], a[1], a[2]), B = new THREE.Vector3(b[0], b[1], b[2]);
      var dir = new THREE.Vector3().subVectors(B, A), len = dir.length();
      var key = r1.toFixed(4) + '_' + r2.toFixed(4);
      var geo = cyls[key] || (cyls[key] = new THREE.CylinderGeometry(r2, r1, 1, 14, 1, true));
      var cyl = new THREE.Mesh(geo, mat);
      cyl.position.copy(A).addScaledVector(dir, 0.5);
      cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
      cyl.scale.set(k, len, k);
      if (ro) cyl.renderOrder = ro;
      group.add(cyl);
      if (endA !== false) blob(A.x, A.y, A.z, r1, r1, r1);
      if (endB !== false) blob(B.x, B.y, B.z, r2, r2, r2);
      return cyl;
    }
    function tube(pts, r, radial, seg) {
      var curve = new THREE.CatmullRomCurve3(pts.map(function (p) { return new THREE.Vector3(p[0], p[1], p[2]); }));
      var m = new THREE.Mesh(new THREE.TubeGeometry(curve, seg || 16, r, radial || 6, false), mat);
      if (ro) m.renderOrder = ro;
      group.add(m);
      return m;
    }
    return { blob: blob, limb: limb, tube: tube };
  }

  /* مقاطع الجذع [y, rx, rz, z] — من أعلى الفخذ إلى قاعدة العنق */
  var TORSO = [
    [0.030, 0.078, 0.078, 0.000],
    [0.062, 0.152, 0.096, 0.000],
    [0.112, 0.166, 0.104, 0.004],
    [0.180, 0.158, 0.100, 0.004],
    [0.248, 0.140, 0.092, 0.002],
    [0.320, 0.130, 0.086, 0.000],
    [0.392, 0.132, 0.088, 0.000],
    [0.462, 0.144, 0.096, 0.002],
    [0.530, 0.157, 0.102, 0.004],
    [0.590, 0.168, 0.102, 0.002],
    [0.640, 0.176, 0.090, -0.002],
    [0.672, 0.156, 0.076, -0.004],
    [0.698, 0.108, 0.064, 0.000],
    [0.722, 0.064, 0.056, 0.004],
    [0.734, 0.050, 0.050, 0.006]
  ];

  /* تخطيط اليد المفتوحة (كف أمامي وأصابع مفرّجة) — مشترك بين الهيكل والجلد والعضلات */
  function handLayout(s) {
    var wx = s * 0.320, wy = 0.128, wz = 0.010;
    var specs = [
      { ox: -0.032, kz: 0.004, slope: -0.34, seg: [0.022, 0.019, 0.015], r: 0.0044 }, // خنصر
      { ox: -0.011, kz: 0.010, slope: -0.11, seg: [0.028, 0.024, 0.019], r: 0.0048 }, // بنصر
      { ox: 0.010, kz: 0.013, slope: 0.05, seg: [0.031, 0.026, 0.020], r: 0.0050 },  // وسطى
      { ox: 0.029, kz: 0.010, slope: 0.19, seg: [0.028, 0.023, 0.018], r: 0.0048 }   // سبابة
    ];
    var fingers = [];
    var ky = wy - 0.056;
    specs.forEach(function (f) {
      var x = wx + s * f.ox, y = ky, z = wz + f.kz;
      var pts = [[x, y, z]];
      for (var i = 0; i < f.seg.length; i++) {
        var L = f.seg[i];
        y -= L; x += s * f.slope * L; z += L * 0.06;
        pts.push([x, y, z]);
      }
      fingers.push({ pts: pts, r: f.r, thumb: false });
    });
    // إبهام: [قاعدة، مشطية، بينية، طرف]
    fingers.push({
      pts: [
        [wx + s * 0.012, wy + 0.004, wz + 0.002],
        [wx + s * 0.038, wy - 0.026, wz + 0.006],
        [wx + s * 0.056, wy - 0.052, wz + 0.010],
        [wx + s * 0.066, wy - 0.074, wz + 0.012]
      ],
      r: 0.0056, thumb: true
    });
    return { wrist: [wx, wy, wz], fingers: fingers };
  }

  /* البنية العامة للجسم (رأس، جذع، طرفان) تُستخدم لطبقتَي الجلد والعضلات */
  function buildFigure(THREE, mat, k, ro, opts) {
    opts = opts || {};
    var g = new THREE.Group();
    var K = kit(THREE, mat, g, k, ro);

    var torso = new THREE.Mesh(loft(THREE, TORSO, 46, 2.4, 4), mat);
    torso.scale.set(k, 1, k);
    if (ro) torso.renderOrder = ro;
    g.add(torso);

    // neck + head
    K.limb([0, 0.712, 0.002], [0, 0.806, 0.010], 0.060, 0.050, true, false);
    K.blob(0, 0.902, -0.008, 0.090, 0.098, 0.104);
    K.blob(0, 0.858, 0.024, 0.076, 0.072, 0.082);
    K.blob(0, 0.820, 0.040, 0.058, 0.046, 0.064);
    K.blob(0, 0.798, 0.070, 0.028, 0.022, 0.024);
    K.blob(0, 0.902, 0.078, 0.060, 0.018, 0.022);
    K.blob(0, 0.852, 0.106, 0.013, 0.030, 0.018, -0.22);
    K.blob(0, 0.836, 0.110, 0.011, 0.010, 0.011);

    [-1, 1].forEach(function (s) {
      K.blob(s * 0.048, 0.860, 0.060, 0.026, 0.024, 0.028);
      K.blob(s * 0.097, 0.878, -0.004, 0.011, 0.030, 0.019);

      // shoulder + arm (مبعّدة قليلاً عن الجذع كالوضع التشريحي)
      K.blob(s * 0.212, 0.660, 0.0, 0.064, 0.070, 0.064);
      K.limb([s * 0.224, 0.640, 0.0], [s * 0.268, 0.396, 0.002], 0.050, 0.040);
      K.blob(s * 0.247, 0.520, 0.020, 0.030, 0.070, 0.030, 0, 0, s * -0.11);
      K.blob(s * 0.268, 0.390, 0.0, 0.041, 0.041, 0.041);
      K.limb([s * 0.270, 0.380, 0.004], [s * 0.316, 0.134, 0.010], 0.041, 0.026);
      if (!opts.noDigits) {
        K.blob(s * 0.321, 0.072, 0.012, 0.034, 0.050, 0.017, 0.05, 0, s * -0.12);
        handLayout(s).fingers.forEach(function (f) {
          var p = f.pts;
          for (var i = 0; i < p.length - 1; i++) {
            var r1 = f.r + (i === 0 ? 0.0056 : (i === 1 ? 0.0048 : 0.0038));
            var r2 = f.r + (i === 0 ? 0.0048 : (i === 1 ? 0.0038 : 0.0022));
            K.limb(p[i], p[i + 1], r1, r2, i === 0, true);
          }
        });
      }

      // leg
      K.blob(s * 0.088, 0.066, 0.0, 0.088, 0.092, 0.092);
      K.limb([s * 0.090, 0.040, 0.0], [s * 0.097, -0.420, 0.006], 0.086, 0.058);
      K.blob(s * 0.097, -0.438, 0.006, 0.056, 0.056, 0.057);
      K.blob(s * 0.097, -0.430, 0.046, 0.026, 0.030, 0.016);
      K.limb([s * 0.098, -0.470, 0.0], [s * 0.098, -0.900, -0.002], 0.055, 0.030);
      K.blob(s * 0.098, -0.600, -0.020, 0.046, 0.088, 0.052);
      K.blob(s * 0.098, -0.918, 0.0, 0.032, 0.032, 0.034);
      K.blob(s * 0.098, -0.952, 0.042, 0.044, 0.036, 0.098);
      K.blob(s * 0.098, -0.957, -0.028, 0.034, 0.032, 0.040);
      K.blob(s * 0.098, -0.966, 0.128, 0.040, 0.024, 0.038);
    });
    return g;
  }

  /* ======================= طبقة الجلد (زجاجية شفافة) ======================= */
  function buildSkin(THREE) {
    var ghost = new THREE.ShaderMaterial({
      uniforms: {
        uBase: { value: new THREE.Color(0xe6ddd0) },
        uRim: { value: new THREE.Color(0xfff1da) },
        uOpacity: { value: 0.72 }
      },
      vertexShader: [
        'varying vec3 vN;',
        'varying vec3 vV;',
        'void main() {',
        '  vec4 mv = modelViewMatrix * vec4(position, 1.0);',
        '  vN = normalize(normalMatrix * normal);',
        '  vV = normalize(-mv.xyz);',
        '  gl_Position = projectionMatrix * mv;',
        '}'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 uBase;',
        'uniform vec3 uRim;',
        'uniform float uOpacity;',
        'varying vec3 vN;',
        'varying vec3 vV;',
        'void main() {',
        '  float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));',
        '  f = pow(clamp(f, 0.0, 1.0), 2.3);',
        '  vec3 col = mix(uBase, uRim, f);',
        '  float a = (0.06 + 0.82 * f) * uOpacity;',
        '  gl_FragColor = vec4(col, a);',
        '}'
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide
    });
    return buildFigure(THREE, ghost, 1, 5);
  }

  /* ======================= طبقة العضلات (تشريح سطحي) ======================= */
  function fiberTexture(THREE) {
    var c = document.createElement('canvas');
    c.width = c.height = 128;
    var x = c.getContext('2d');
    x.fillStyle = '#808080';
    x.fillRect(0, 0, 128, 128);
    for (var i = 0; i < 340; i++) {
      var px = (i * 37) % 128;
      var yy = (i * 29) % 128;
      var a = 0.10 + ((i * 13) % 10) / 30;
      x.strokeStyle = (i % 3 === 0) ? 'rgba(255,255,255,' + a.toFixed(2) + ')' : 'rgba(0,0,0,' + a.toFixed(2) + ')';
      x.lineWidth = 1 + (i % 2);
      x.beginPath();
      x.moveTo(px, yy);
      x.bezierCurveTo(px + 4, yy + 14, px - 4, yy + 30, px + 1, yy + 46);
      x.stroke();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    return tex;
  }

  function buildMuscle(THREE) {
    var mat = new THREE.MeshStandardMaterial({
      color: 0xa63a34, roughness: 0.6, metalness: 0.02,
      bumpMap: fiberTexture(THREE), bumpScale: 0.03,
      emissive: 0x2c0b09, emissiveIntensity: 0.22,
      transparent: true, opacity: 0.93, depthWrite: true
    });
    var tendonMat = new THREE.MeshStandardMaterial({
      color: 0xe6dcc4, roughness: 0.48, metalness: 0.02,
      emissive: 0x2a2418, emissiveIntensity: 0.16
    });
    // بلا أصابع/أقدام في طبقة العضلات كي تظهر عظام اليد والقدم من الهيكل
    var g = buildFigure(THREE, mat, 0.962, 5, { noDigits: true });
    var K = kit(THREE, mat, g, 1, 5);
    var KT = kit(THREE, tendonMat, g, 1, 5);

    // صدر + بطن + ظهر
    [-1, 1].forEach(function (s) {
      K.blob(s * 0.070, 0.598, 0.088, 0.062, 0.045, 0.022, 0.10, 0, s * -0.10);   // pectoralis
      K.blob(s * 0.088, 0.442, 0.052, 0.030, 0.052, 0.030, 0, s * 0.55, s * 0.15); // obliques
      K.blob(s * 0.105, 0.545, -0.048, 0.052, 0.090, 0.040, 0, s * 0.35, s * -0.18); // latissimus
      K.blob(s * 0.040, 0.668, -0.030, 0.050, 0.030, 0.040, 0.3, 0, s * 0.35);      // trapezius
      K.blob(s * 0.038, 0.720, -0.012, 0.028, 0.040, 0.034, 0, 0, s * 0.35);
      K.blob(s * 0.030, 0.460, -0.084, 0.030, 0.140, 0.024);                        // erector spinae
      K.blob(s * 0.072, 0.070, -0.070, 0.072, 0.080, 0.052, 0.10);                  // gluteus
      for (var r = 0; r < 4; r++) {
        K.blob(s * 0.028, 0.548 - r * 0.043, 0.084 + (r === 0 ? 0.004 : 0), 0.026, 0.019, 0.018); // rectus abdominis
      }
      for (var sr = 0; sr < 3; sr++) {
        K.blob(s * 0.112, 0.535 - sr * 0.026, 0.030, 0.022, 0.011, 0.024, 0.3, s * 0.3, 0); // serratus
      }
      // neck + jaw
      K.limb([s * 0.058, 0.792, 0.000], [s * 0.022, 0.694, 0.056], 0.014, 0.012, false, false); // SCM
      K.blob(s * 0.052, 0.832, 0.040, 0.018, 0.028, 0.022);                         // masseter
      // upper limb
      K.blob(s * 0.214, 0.662, 0.0, 0.058, 0.066, 0.060);                           // deltoid
      K.blob(s * 0.247, 0.520, 0.022, 0.030, 0.076, 0.030, 0, 0, s * -0.12);        // biceps
      K.blob(s * 0.250, 0.520, -0.022, 0.028, 0.080, 0.028, 0, 0, s * -0.12);       // triceps
      K.blob(s * 0.294, 0.262, 0.012, 0.030, 0.085, 0.030, 0, 0, s * -0.12);        // forearm flexors
      K.blob(s * 0.290, 0.296, 0.028, 0.020, 0.070, 0.020, 0, 0, s * -0.11);        // brachioradialis
      // lower limb
      K.blob(s * 0.094, -0.200, 0.050, 0.044, 0.150, 0.036);                        // rectus femoris
      K.blob(s * 0.122, -0.210, 0.030, 0.030, 0.130, 0.034, 0, 0, s * -0.04);       // vastus lateralis
      K.blob(s * 0.066, -0.330, 0.042, 0.028, 0.055, 0.028, 0, 0, s * 0.15);        // vastus medialis
      K.blob(s * 0.096, -0.220, -0.050, 0.042, 0.140, 0.034);                       // hamstrings
      K.tube([[s * 0.070, 0.030, 0.080], [s * 0.075, -0.10, 0.088], [s * 0.062, -0.28, 0.062], [s * 0.070, -0.40, 0.030]], 0.013, 6, 16); // sartorius
      K.blob(s * 0.085, -0.585, -0.030, 0.030, 0.075, 0.032);                       // gastrocnemius (medial)
      K.blob(s * 0.112, -0.575, -0.028, 0.028, 0.070, 0.030);                       // gastrocnemius (lateral)
      K.blob(s * 0.098, -0.700, -0.020, 0.032, 0.070, 0.030);                       // soleus
      K.blob(s * 0.086, -0.680, 0.032, 0.020, 0.110, 0.020, 0.06);                  // tibialis anterior
      // tendons (أوتار فاتحة اللون)
      KT.tube([[s * 0.094, -0.352, 0.044], [s * 0.097, -0.424, 0.054], [s * 0.097, -0.500, 0.036]], 0.010, 6, 10); // quadriceps / patellar
      KT.tube([[s * 0.098, -0.560, -0.036], [s * 0.098, -0.750, -0.024], [s * 0.098, -0.930, -0.024]], 0.009, 6, 14); // Achilles
    });
    return g;
  }

  /* ======================= طبقة الهيكل العظمي (طراز تشريحي واقعي) ======================= */
  function buildSkeleton(THREE) {
    var g = new THREE.Group();
    var bone = new THREE.MeshStandardMaterial({ color: 0xe9dec2, roughness: 0.54, metalness: 0.02, emissive: 0x2c2518, emissiveIntensity: 0.22 });
    var dim = new THREE.MeshStandardMaterial({ color: 0xdccfae, roughness: 0.58, metalness: 0.02, emissive: 0x231d12, emissiveIntensity: 0.18 });
    var cart = new THREE.MeshStandardMaterial({ color: 0xbdd3df, roughness: 0.34, metalness: 0.02, emissive: 0x1d2b34, emissiveIntensity: 0.26 });
    var dark = new THREE.MeshStandardMaterial({ color: 0x120d0a, roughness: 0.9 });
    var teeth = new THREE.MeshStandardMaterial({ color: 0xf8f1de, roughness: 0.34, metalness: 0.0, emissive: 0x3a3528, emissiveIntensity: 0.2 });
    var K = kit(THREE, bone, g, 1);
    var KD = kit(THREE, dim, g, 1);
    var KC = kit(THREE, cart, g, 1);
    var KK = kit(THREE, dark, g, 1);
    var KT = kit(THREE, teeth, g, 1);
    var i, t, r;

    // ---- skull ----
    K.blob(0, 0.908, -0.014, 0.080, 0.088, 0.098);                 // cranium vault
    K.blob(0, 0.888, 0.018, 0.062, 0.034, 0.078);                  // frontal bone
    K.blob(0, 0.870, -0.062, 0.050, 0.048, 0.042);                 // occipital
    K.blob(0, 0.850, 0.046, 0.034, 0.026, 0.034);                  // maxilla
    KK.blob(0, 0.854, 0.078, 0.0045, 0.0080, 0.0045);              // piriform aperture (upper)
    KK.blob(0, 0.845, 0.079, 0.0080, 0.0075, 0.0045);              // piriform aperture (lower)
    K.blob(0, 0.874, 0.083, 0.0085, 0.011, 0.0065, -0.22);         // nasal bones
    K.blob(0, 0.889, 0.078, 0.011, 0.007, 0.006);                  // glabella
    KK.blob(0, 0.8215, 0.060, 0.022, 0.008, 0.016);                // oral cavity
    K.blob(0, 0.800, 0.080, 0.016, 0.011, 0.010);                  // chin (mental protuberance)
    (function () {
      var upPts = [], loPts = [];
      for (var ti = 0; ti < 9; ti++) {
        var ta = -0.76 + ti * 0.19;
        upPts.push([Math.sin(ta) * 0.027, 0.8260, 0.058 + Math.cos(ta) * 0.026]);
        loPts.push([Math.sin(ta) * 0.026, 0.8182, 0.058 + Math.cos(ta) * 0.026]);
      }
      KT.tube(upPts, 0.0040, 6, 18);                               // upper dental arch
      KT.tube(loPts, 0.0036, 6, 18);                               // lower dental arch
    })();
    [-1, 1].forEach(function (sd) {
      K.blob(sd * 0.057, 0.872, -0.002, 0.017, 0.026, 0.038);      // temporal
      K.blob(sd * 0.050, 0.854, 0.046, 0.015, 0.011, 0.014);       // zygomatic body
      K.tube([[sd * 0.050, 0.854, 0.048], [sd * 0.038, 0.850, 0.064], [sd * 0.022, 0.845, 0.078]], 0.0060, 6, 10); // zygomatic process (cheekbone)
      K.tube([[sd * 0.056, 0.854, 0.052], [sd * 0.066, 0.855, 0.026], [sd * 0.060, 0.858, -0.002]], 0.0052, 6, 10); // zygomatic arch
      KK.blob(sd * 0.034, 0.882, 0.076, 0.0220, 0.0190, 0.0105);   // orbit cavity (dark)
      var orb = new THREE.Mesh(new THREE.TorusGeometry(1, 0.14, 10, 28), bone); // orbital rim ring
      orb.position.set(sd * 0.034, 0.882, 0.083);
      orb.scale.set(0.0240, 0.0210, 0.030);
      orb.rotation.x = -0.05;
      g.add(orb);
      K.tube([[sd * 0.048, 0.818, 0.024], [sd * 0.044, 0.810, 0.052], [sd * 0.025, 0.804, 0.070], [sd * 0.003, 0.8005, 0.079]], 0.0078, 8, 16); // mandible body
      K.limb([sd * 0.048, 0.814, 0.026], [sd * 0.052, 0.864, 0.000], 0.0078, 0.0062, false, false); // ramus
      K.blob(sd * 0.052, 0.864, 0.000, 0.008, 0.009, 0.009);       // condyle
      K.blob(sd * 0.047, 0.860, 0.020, 0.006, 0.010, 0.007);       // coronoid process
    });

    // ---- vertebral column (C1–C7، T1–T12، L1–L5) مع الأقراص الغضروفية ----
    var vs = [];
    var cz = [0.006, 0.008, 0.008, 0.006, 0.002, -0.004, -0.011];
    var cr = [0.0125, 0.013, 0.013, 0.013, 0.0135, 0.0145, 0.016];
    for (i = 0; i < 7; i++) vs.push({ y: 0.784 - i * 0.0187, z: cz[i], r: cr[i], k: 'c' });
    for (i = 0; i < 12; i++) {
      t = i / 11;
      vs.push({ y: 0.656 - i * 0.0195, z: -0.015 - Math.sin(t * Math.PI * 0.92) * 0.034, r: 0.016 + t * 0.005, k: 't' });
    }
    for (i = 0; i < 5; i++) vs.push({ y: 0.427 - i * 0.0235, z: -0.020 + i * 0.007, r: 0.0225 + i * 0.00075, k: 'l' });
    vs.forEach(function (v, vi) {
      K.blob(0, v.y, v.z + 0.004, v.r * 1.15, v.r * 0.80, v.r * 0.95);          // centrum
      KD.blob(0, v.y, v.z - v.r * 0.72, v.r * 0.95, v.r * 0.62, v.r * 0.55);     // neural arch
      if (v.k !== 'c') {
        var tw = v.k === 't' ? v.r * 1.5 + 0.010 : v.r * 1.25 + 0.014;
        [-1, 1].forEach(function (sd) { KD.blob(sd * tw, v.y, v.z - v.r * 0.55, v.r * 0.95, v.r * 0.34, v.r * 0.30); }); // transverse process
        KD.blob(0, v.y - (v.k === 't' ? 0.008 : 0.001), v.z - v.r * (v.k === 't' ? 1.85 : 1.55), v.k === 't' ? 0.006 : 0.010, v.k === 't' ? 0.011 : 0.015, v.k === 't' ? 0.014 : 0.013, v.k === 't' ? 0.55 : 0.35); // spinous process
      } else {
        [-1, 1].forEach(function (sd) { KD.blob(sd * v.r * 1.25, v.y, v.z - 0.002, v.r * 0.55, v.r * 0.35, v.r * 0.45); });
      }
      if (vi < vs.length - 1) {
        var n = vs[vi + 1];
        KC.blob(0, (v.y + n.y) / 2, (v.z + n.z) / 2 + 0.004, v.r * 1.02, Math.max(0.0035, (v.y - n.y) * 0.24), v.r * 0.86); // intervertebral disc
      }
    });
    // sacrum (5 fused segments) + coccyx
    [[0.298, 0.006, 0.036, 0.018], [0.278, 0.001, 0.035, 0.017], [0.259, -0.007, 0.032, 0.016], [0.241, -0.017, 0.028, 0.015], [0.224, -0.027, 0.024, 0.014]].forEach(function (sc) {
      KD.blob(0, sc[0], sc[1], sc[2], sc[3], 0.017);
      K.blob(0, sc[0], sc[1] - 0.012, sc[2] * 0.88, 0.004, 0.006);
    });
    K.blob(0, 0.212, -0.034, 0.014, 0.009, 0.009, -0.35);
    KD.blob(0, 0.201, -0.040, 0.010, 0.007, 0.007, -0.40);
    KD.blob(0, 0.192, -0.045, 0.007, 0.006, 0.005, -0.45);

    // ---- sternum ----
    K.blob(0, 0.636, 0.086, 0.025, 0.014, 0.010);                 // jugular region
    K.blob(0, 0.616, 0.088, 0.024, 0.024, 0.011);                 // manubrium
    for (i = 0; i < 4; i++) K.blob(0, 0.584 - i * 0.023, 0.092, 0.018, 0.0135, 0.010); // sternal body
    KC.blob(0, 0.506, 0.091, 0.010, 0.008, 0.007);                // xiphisternal joint
    K.blob(0, 0.494, 0.089, 0.0085, 0.016, 0.007);                // xiphoid

    // ---- ribs + costal cartilages ----
    var ribW = [0.076, 0.100, 0.119, 0.134, 0.145, 0.152, 0.156, 0.154, 0.147, 0.136, 0.116, 0.096];
    var sternY = [0.636, 0.612, 0.590, 0.570, 0.552, 0.534, 0.516];
    for (r = 0; r < 12; r++) {
      var y0 = 0.650 - r * 0.0185;
      var w = ribW[r];
      var zF = 0.092 - Math.abs(r - 5) * 0.0022;
      var vz = r < 12 ? -0.015 - Math.sin((Math.min(r, 11) / 11) * Math.PI * 0.92) * 0.034 : -0.015;
      [-1, 1].forEach(function (sd) {
        var pts;
        if (r < 10) {
          pts = [
            [sd * 0.018, y0 + 0.005, vz - 0.016],
            [sd * w * 0.46, y0 + 0.008, vz - 0.030],
            [sd * w * 0.88, y0 - 0.002, -0.030],
            [sd * w, y0 - 0.014, 0.012],
            [sd * w * 0.86, y0 - 0.030, zF - 0.026],
            [sd * w * 0.58, y0 - 0.038, zF - 0.008]
          ];
        } else {
          pts = [
            [sd * 0.018, y0 + 0.006, vz - 0.014],
            [sd * w * 0.48, y0 + 0.008, vz - 0.026],
            [sd * w * 0.86, y0 - 0.004, -0.022],
            [sd * w * 0.82, y0 - 0.022, 0.030],
            [sd * w * 0.62, y0 - 0.036, 0.054]
          ];
        }
        KD.tube(pts, r >= 10 ? 0.0052 : 0.0062, 6, 22);
        // costal cartilage (أزرق فاتح كالموقع المرجعي)
        var bx = sd * w * 0.58, by = y0 - 0.038, bz = zF - 0.008;
        if (r < 7) {
          var ay = sternY[r], ax = sd * (0.023 - r * 0.0008), az = 0.089 + (r >= 3 && r <= 5 ? 0.002 : 0);
          KC.tube([[bx, by, bz], [sd * w * 0.34, (by + ay) / 2 - 0.004, zF + 0.001], [ax, ay + 0.006, az - 0.004], [ax, ay, az]], 0.0072, 6, 14);
        } else if (r < 10) {
          var ku = r - 6;
          var mx = sd * (w * 0.34 + ku * 0.016), my = 0.532 - ku * 0.017, mz = zF - 0.002;
          KC.tube([[bx, by, bz], [sd * w * 0.46, by + 0.014, zF], [mx, my - 0.010, mz], [mx, my, mz]], 0.0070, 6, 14);
        } else {
          KC.blob(sd * w * 0.62, y0 - 0.036, 0.054, 0.0065, 0.0075, 0.0065);
        }
      });
    }

    // ---- pelvic girdle ----
    var iliacRows = [
      [0.086, 0.064, 0.010, -0.002, 0.012],
      [0.088, 0.080, 0.024, -0.006, 0.020],
      [0.092, 0.102, 0.030, -0.010, 0.019],
      [0.098, 0.124, 0.034, -0.013, 0.017],
      [0.102, 0.146, 0.038, -0.015, 0.015],
      [0.100, 0.170, 0.042, -0.017, 0.013],
      [0.096, 0.194, 0.046, -0.019, 0.012],
      [0.092, 0.218, 0.050, -0.020, 0.011],
      [0.092, 0.240, 0.052, -0.020, 0.010],
      [0.094, 0.254, 0.046, -0.019, 0.008],
      [0.096, 0.264, 0.034, -0.017, 0.006]
    ];
    [-1, 1].forEach(function (sd) {
      plate(THREE, bone, g, iliacRows.map(function (rw) { return [sd * rw[0], rw[1], rw[2], rw[3], rw[4]]; }), 16); // iliac wing (smooth fan)
      K.tube([[sd * 0.142, 0.240, 0.030], [sd * 0.144, 0.256, 0.004], [sd * 0.130, 0.266, -0.026], [sd * 0.096, 0.268, -0.042], [sd * 0.056, 0.262, -0.040]], 0.0080, 6, 18); // iliac crest
      K.blob(sd * 0.142, 0.240, 0.030, 0.012, 0.013, 0.010);       // ASIS
      K.blob(sd * 0.056, 0.262, -0.040, 0.011, 0.012, 0.010);      // PSIS
      K.blob(sd * 0.102, 0.060, 0.008, 0.032, 0.032, 0.030);       // acetabulum
      KC.blob(sd * 0.086, 0.058, 0.008, 0.027, 0.027, 0.025);      // acetabular cartilage
      K.tube([[sd * 0.094, 0.048, 0.030], [sd * 0.062, 0.034, 0.060], [sd * 0.026, 0.026, 0.068]], 0.0105, 7, 14); // superior pubic ramus
      K.blob(sd * 0.022, 0.024, 0.068, 0.014, 0.016, 0.011);       // pubic body
      K.tube([[sd * 0.020, 0.016, 0.064], [sd * 0.044, 0.006, 0.040], [sd * 0.068, 0.004, 0.014], [sd * 0.080, 0.012, -0.006]], 0.0100, 7, 18); // ischiopubic ramus
      K.blob(sd * 0.080, 0.012, -0.010, 0.019, 0.016, 0.020);      // ischial tuberosity
      K.tube([[sd * 0.082, 0.018, -0.006], [sd * 0.088, 0.042, -0.018], [sd * 0.090, 0.070, -0.020]], 0.0110, 7, 12); // ischium → ilium
      K.blob(sd * 0.046, 0.238, -0.018, 0.016, 0.024, 0.014);      // sacroiliac joint
    });
    KC.blob(0, 0.024, 0.070, 0.010, 0.018, 0.010);                 // pubic symphysis disc
    K.blob(0, 0.024, 0.074, 0.006, 0.013, 0.007);

    // ---- shoulder girdle + upper limb + open hand ----
    [-1, 1].forEach(function (sd) {
      KC.blob(sd * 0.020, 0.640, 0.085, 0.010, 0.008, 0.008);     // sternoclavicular
      K.tube([[sd * 0.026, 0.646, 0.086], [sd * 0.072, 0.670, 0.084], [sd * 0.120, 0.670, 0.064], [sd * 0.158, 0.678, 0.040]], 0.0105, 7, 16); // clavicle (S-curve)
      K.blob(sd * 0.170, 0.680, 0.032, 0.020, 0.009, 0.016);       // acromion
      K.blob(sd * 0.128, 0.598, -0.072, 0.054, 0.076, 0.010, 0.10, sd * -0.28, sd * -0.10); // scapula blade
      K.tube([[sd * 0.114, 0.624, -0.064], [sd * 0.140, 0.648, -0.042], [sd * 0.160, 0.664, -0.012], [sd * 0.170, 0.676, 0.026]], 0.0085, 6, 14); // scapular spine
      K.blob(sd * 0.148, 0.654, 0.034, 0.012, 0.010, 0.012);       // coracoid

      K.blob(sd * 0.202, 0.660, 0.004, 0.027, 0.027, 0.027);       // humeral head
      K.blob(sd * 0.221, 0.654, -0.004, 0.018, 0.020, 0.018);      // greater tubercle
      K.limb([sd * 0.218, 0.638, 0.002], [sd * 0.252, 0.520, 0.002], 0.0160, 0.0140, false, false); // humerus
      K.limb([sd * 0.252, 0.520, 0.002], [sd * 0.262, 0.404, 0.002], 0.0140, 0.0155, false, false);
      K.blob(sd * 0.250, 0.394, 0.000, 0.016, 0.018, 0.020);       // medial epicondyle
      K.blob(sd * 0.274, 0.396, 0.002, 0.015, 0.016, 0.018);       // lateral epicondyle
      K.blob(sd * 0.262, 0.388, 0.012, 0.016, 0.014, 0.014);       // trochlea / capitulum
      KD.blob(sd * 0.262, 0.398, -0.010, 0.012, 0.013, 0.011);     // olecranon
      K.limb([sd * 0.262, 0.382, -0.004], [sd * 0.306, 0.142, -0.006], 0.0092, 0.0072, false, false); // ulna
      K.blob(sd * 0.274, 0.386, 0.008, 0.011, 0.011, 0.011);       // radial head
      K.limb([sd * 0.276, 0.380, 0.008], [sd * 0.320, 0.142, 0.010], 0.0072, 0.0105, false, false);   // radius
      KD.blob(sd * 0.320, 0.132, 0.008, 0.012, 0.012, 0.012);      // distal radial epiphysis
      // carpals + metacarpals + phalanges
      KD.blob(sd * 0.320, 0.122, 0.006, 0.020, 0.012, 0.018);
      KD.blob(sd * 0.330, 0.116, 0.002, 0.010, 0.010, 0.012);
      var H = handLayout(sd);
      var kn = H.fingers;
      for (var f = 0; f < 4; f++) {
        var kp = kn[f].pts;
        KD.limb([H.wrist[0] + sd * 0.004, H.wrist[1] - 0.012, H.wrist[2] + (f - 1.5) * 0.003], kp[0], 0.0050, 0.0044, true, true); // metacarpal
        for (var j = 0; j < kp.length - 1; j++) {
          var rA = kn[f].r * (j === 0 ? 1.05 : (j === 1 ? 0.92 : 0.78));
          var rB = kn[f].r * (j === 0 ? 0.92 : (j === 1 ? 0.78 : 0.60));
          KD.limb(kp[j], kp[j + 1], rA, rB, j === 0, true);
        }
      }
      var tp = kn[4].pts;
      KD.limb(tp[0], tp[1], 0.0058, 0.0052, true, true);           // thumb metacarpal
      KD.limb(tp[1], tp[2], 0.0054, 0.0046, false, true);
      KD.limb(tp[2], tp[3], 0.0046, 0.0032, false, true);

      // ---- lower limb + foot ----
      K.blob(sd * 0.086, 0.056, 0.008, 0.026, 0.026, 0.026);       // femoral head
      K.limb([sd * 0.090, 0.054, 0.006], [sd * 0.118, 0.038, 0.000], 0.0135, 0.0150, false, false); // neck
      K.blob(sd * 0.124, 0.042, -0.004, 0.020, 0.026, 0.020);      // greater trochanter
      K.blob(sd * 0.112, 0.020, 0.002, 0.011, 0.013, 0.011);       // lesser trochanter
      K.limb([sd * 0.116, 0.032, 0.000], [sd * 0.104, -0.190, 0.004], 0.0165, 0.0152, false, false); // femur
      K.limb([sd * 0.104, -0.190, 0.004], [sd * 0.098, -0.410, 0.004], 0.0152, 0.0170, false, false);
      K.blob(sd * 0.080, -0.442, 0.000, 0.023, 0.026, 0.030);      // medial condyle
      K.blob(sd * 0.116, -0.442, 0.000, 0.023, 0.026, 0.030);      // lateral condyle
      KC.blob(sd * 0.098, -0.448, 0.030, 0.024, 0.012, 0.012);     // patellar cartilage
      K.blob(sd * 0.098, -0.430, 0.050, 0.019, 0.023, 0.011);      // patella
      KC.blob(sd * 0.097, -0.459, 0.004, 0.033, 0.006, 0.029);     // meniscal cartilage
      K.blob(sd * 0.098, -0.472, 0.004, 0.038, 0.014, 0.030);      // tibial plateau
      K.blob(sd * 0.098, -0.502, 0.030, 0.012, 0.018, 0.010);      // tibial tuberosity
      K.limb([sd * 0.096, -0.482, 0.004], [sd * 0.094, -0.890, 0.004], 0.0175, 0.0115, false, false); // tibia
      K.blob(sd * 0.080, -0.906, 0.002, 0.012, 0.018, 0.014);      // medial malleolus
      K.blob(sd * 0.121, -0.494, -0.008, 0.010, 0.014, 0.010);     // fibular head
      K.limb([sd * 0.123, -0.502, -0.008], [sd * 0.118, -0.902, -0.004], 0.0068, 0.0060, false, false); // fibula
      K.blob(sd * 0.120, -0.916, -0.002, 0.010, 0.017, 0.012);     // lateral malleolus
      K.blob(sd * 0.098, -0.930, 0.004, 0.024, 0.020, 0.030);      // talus
      K.blob(sd * 0.098, -0.946, -0.034, 0.024, 0.026, 0.036);     // calcaneus
      KD.blob(sd * 0.098, -0.944, 0.034, 0.024, 0.013, 0.015);     // navicular
      KD.blob(sd * 0.112, -0.948, 0.040, 0.014, 0.011, 0.016);     // cuboid
      for (var cw = 0; cw < 3; cw++) KD.blob(sd * (0.080 + cw * 0.014), -0.948, 0.054, 0.008, 0.010, 0.012); // cuneiforms
      var mtBase = [-0.012, -0.004, 0.004, 0.012, 0.020];
      for (var mt = 0; mt < 5; mt++) {
        var bx0 = sd * (0.098 + mtBase[mt]);
        var hx0 = sd * (0.078 + mt * 0.0125);
        var hz0 = 0.100 + (mt === 0 ? 0.010 : 0.002 - mt * 0.003);
        KD.limb([bx0, -0.951, 0.052], [hx0, -0.968, hz0], 0.0056, 0.0048, false, true); // metatarsal
        if (mt === 0) {
          KD.limb([hx0, -0.968, hz0], [sd * 0.075, -0.970, hz0 + 0.020], 0.0054, 0.0046, false, true);
          KD.limb([sd * 0.075, -0.970, hz0 + 0.020], [sd * 0.074, -0.971, hz0 + 0.034], 0.0046, 0.0036, false, true);
        } else {
          KD.limb([hx0, -0.968, hz0], [hx0 + sd * 0.002, -0.970, hz0 + 0.018], 0.0046, 0.0038, false, true);
          KD.limb([hx0 + sd * 0.002, -0.970, hz0 + 0.018], [hx0 + sd * 0.003, -0.971, hz0 + 0.028], 0.0038, 0.0028, false, true);
        }
      }
    });
    return g;
  }

  function build(THREE) {
    var root = new THREE.Group();
    var skin = buildSkin(THREE);
    var muscle = buildMuscle(THREE);
    var skeleton = buildSkeleton(THREE);
    root.add(skin);
    root.add(muscle);
    root.add(skeleton);
    var layer = 'skeleton';
    function setLayer(name) {
      if (name !== 'skin' && name !== 'muscle' && name !== 'skeleton') return false;
      layer = name;
      skin.visible = name === 'skin';
      muscle.visible = name === 'muscle';
      // طبقة العضلات تُظهر الهيكل العظمي معها (طراز écorché)
      skeleton.visible = name === 'skeleton' || name === 'muscle';
      return true;
    }
    setLayer('skeleton');
    return {
      root: root, skin: skin, muscle: muscle, skeleton: skeleton,
      setLayer: setLayer, getLayer: function () { return layer; }
    };
  }

  window.RafiqBody3D = { version: '2.0.0', build: build, has: true };
})();

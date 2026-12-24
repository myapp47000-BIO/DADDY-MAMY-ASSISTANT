/* رفيق المسنّ — الجسم البشري التشريحي ثلاثي الأبعاد بثلاث طبقات: الجلد الزجاجي، العضلات، الهيكل العظمي */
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

  /* البنية العامة للجسم (رأس، جذع، طرفان) تُستخدم لطبقتي الجلد والعضلات */
  function buildFigure(THREE, mat, k, ro) {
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

      // shoulder + arm
      K.blob(s * 0.212, 0.660, 0.0, 0.064, 0.070, 0.064);
      K.limb([s * 0.226, 0.640, 0.0], [s * 0.262, 0.392, 0.004], 0.050, 0.040);
      K.blob(s * 0.244, 0.520, 0.020, 0.030, 0.070, 0.030, 0, 0, s * -0.09);
      K.blob(s * 0.264, 0.384, 0.0, 0.041, 0.041, 0.041);
      K.limb([s * 0.266, 0.374, 0.0], [s * 0.292, 0.118, 0.010], 0.043, 0.027);
      K.blob(s * 0.296, 0.060, 0.012, 0.027, 0.050, 0.017, 0.06, 0, s * -0.05);
      for (var f = 0; f < 4; f++) {
        var fz = 0.022 - f * 0.0125;
        var fy = 0.020 - Math.abs(f - 1.2) * 0.004;
        K.limb([s * 0.299, fy, fz], [s * 0.300, fy - 0.042 + Math.abs(f - 1.2) * 0.004, fz * 1.15], 0.0080, 0.0058, false, true);
      }
      K.limb([s * 0.292, 0.072, 0.026], [s * 0.285, 0.032, 0.046], 0.0095, 0.0070, false, true);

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
        uBase: { value: new THREE.Color(0xd2f3ec) },
        uRim: { value: new THREE.Color(0x6ff0dc) },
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
      color: 0xb2453c, roughness: 0.62, metalness: 0.02,
      bumpMap: fiberTexture(THREE), bumpScale: 0.03,
      emissive: 0x5a130f, emissiveIntensity: 0.35,
      transparent: true, opacity: 0.66, depthWrite: true
    });
    var g = buildFigure(THREE, mat, 0.962, 5);
    var K = kit(THREE, mat, g, 1, 5);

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
      K.blob(s * 0.214, 0.664, 0.0, 0.058, 0.066, 0.060);                           // deltoid
      K.blob(s * 0.243, 0.520, 0.022, 0.030, 0.076, 0.030, 0, 0, s * -0.10);        // biceps
      K.blob(s * 0.246, 0.520, -0.022, 0.028, 0.080, 0.028, 0, 0, s * -0.10);       // triceps
      K.blob(s * 0.276, 0.258, 0.012, 0.030, 0.085, 0.030, 0, 0, s * -0.08);        // forearm flexors
      K.blob(s * 0.272, 0.292, 0.028, 0.020, 0.070, 0.020, 0, 0, s * -0.07);        // brachioradialis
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
    });
    return g;
  }

  /* ======================= طبقة الهيكل العظمي ======================= */
  function buildSkeleton(THREE) {
    var g = new THREE.Group();
    var bone = new THREE.MeshStandardMaterial({ color: 0xf1e8d2, roughness: 0.55, metalness: 0.02, emissive: 0x3a3222, emissiveIntensity: 0.28 });
    var dim = new THREE.MeshStandardMaterial({ color: 0xe3d7ba, roughness: 0.60, metalness: 0.02, emissive: 0x2e2718, emissiveIntensity: 0.22 });
    var dark = new THREE.MeshStandardMaterial({ color: 0x17100c, roughness: 0.9 });
    var teeth = new THREE.MeshStandardMaterial({ color: 0xfbf5e6, roughness: 0.35, emissive: 0x3b362a, emissiveIntensity: 0.2 });
    var K = kit(THREE, bone, g, 1);
    var KD = kit(THREE, dim, g, 1);
    var KK = kit(THREE, dark, g, 1);
    var KT = kit(THREE, teeth, g, 1);

    // skull
    K.blob(0, 0.905, -0.008, 0.086, 0.094, 0.100);
    K.blob(0, 0.868, 0.026, 0.066, 0.052, 0.070);
    K.blob(0, 0.845, 0.044, 0.052, 0.034, 0.052);
    K.blob(0, 0.806, 0.030, 0.054, 0.026, 0.052);
    K.blob(0, 0.800, 0.064, 0.028, 0.018, 0.024);
    [-1, 1].forEach(function (s) {
      K.blob(s * 0.050, 0.858, 0.040, 0.022, 0.012, 0.036);
      K.blob(s * 0.046, 0.806, 0.026, 0.014, 0.030, 0.030, 0, s * 0.4, 0);
      KK.blob(s * 0.033, 0.884, 0.076, 0.019, 0.021, 0.018);
      K.blob(s * 0.033, 0.906, 0.076, 0.024, 0.008, 0.014);
    });
    KK.blob(0, 0.849, 0.088, 0.010, 0.017, 0.011);
    KT.blob(0, 0.821, 0.082, 0.026, 0.008, 0.009);

    // spine (cervical, thoracic, lumbar) with discs + spinous processes
    var verts = [];
    var i, t;
    for (i = 0; i < 7; i++) { t = i / 6; verts.push([0.782 - t * 0.118, 0.004 - t * 0.020, 0.0135 + t * 0.002]); }
    for (i = 0; i < 12; i++) { t = i / 11; verts.push([0.662 - t * 0.215, -0.016 - Math.sin(t * Math.PI) * 0.030, 0.016 + t * 0.003]); }
    for (i = 0; i < 5; i++) { t = i / 4; verts.push([0.442 - t * 0.118, -0.022 + t * 0.030, 0.022 + t * 0.002]); }
    verts.forEach(function (v, vi) {
      KD.blob(0, v[0], v[1], v[2], v[2] * 0.80, v[2] * 0.95);
      if (vi >= 7) KD.blob(0, v[0] - 0.002, v[1] - v[2] * 1.55, 0.0075, 0.011, 0.016, 0.35);
      if (vi < verts.length - 1) {
        var n = verts[vi + 1];
        KD.blob(0, (v[0] + n[0]) / 2, (v[1] + n[1]) / 2, v[2] * 0.80, 0.0075, v[2] * 0.76);
      }
    });
    // sacrum + coccyx
    KD.blob(0, 0.300, -0.004, 0.038, 0.050, 0.024, 0.22);
    KD.blob(0, 0.258, 0.012, 0.020, 0.030, 0.014, 0.35);

    // rib cage
    var ribW = [0.078, 0.104, 0.124, 0.140, 0.151, 0.159, 0.163, 0.160, 0.152, 0.140, 0.122, 0.102];
    for (var r = 0; r < 12; r++) {
      var y0 = 0.648 - r * 0.0182;
      var w = ribW[r];
      [-1, 1].forEach(function (s) {
        var pts = [
          [s * 0.018, y0 + 0.006, -0.052],
          [s * w * 0.55, y0 + 0.006, -0.064],
          [s * w * 0.92, y0 - 0.002, -0.030],
          [s * w, y0 - 0.012, 0.014]
        ];
        if (r < 7) {
          pts.push([s * w * 0.84, y0 - 0.030, 0.056]);
          pts.push([s * 0.032, y0 - 0.050, 0.086]);
        } else if (r < 10) {
          pts.push([s * w * 0.80, y0 - 0.026, 0.048]);
          pts.push([s * w * 0.52, y0 - 0.044, 0.076]);
        } else {
          pts.push([s * w * 0.72, y0 - 0.010, 0.022]);
        }
        KD.tube(pts, 0.0068, 6, 20);
      });
    }
    // sternum
    K.blob(0, 0.600, 0.094, 0.021, 0.042, 0.011);
    K.blob(0, 0.556, 0.096, 0.016, 0.032, 0.010);
    K.blob(0, 0.522, 0.092, 0.008, 0.020, 0.006);

    // pelvis
    [-1, 1].forEach(function (s) {
      K.blob(s * 0.104, 0.112, -0.014, 0.064, 0.086, 0.022, 0.18, 0, s * -0.30);
      K.blob(s * 0.100, 0.052, 0.008, 0.038, 0.038, 0.036);
      K.tube([[s * 0.090, 0.048, 0.040], [s * 0.052, 0.026, 0.066], [s * 0.006, 0.022, 0.070]], 0.012, 7, 12);
      K.tube([[s * 0.094, 0.040, 0.000], [s * 0.086, 0.006, -0.010], [s * 0.060, -0.004, 0.004]], 0.012, 7, 10);
    });
    K.blob(0, 0.024, 0.070, 0.020, 0.016, 0.010);

    [-1, 1].forEach(function (s) {
      // shoulder girdle
      K.tube([[s * 0.016, 0.668, 0.082], [s * 0.070, 0.684, 0.080], [s * 0.130, 0.684, 0.058], [s * 0.190, 0.674, 0.022]], 0.0105, 7, 14);
      K.blob(s * 0.205, 0.672, 0.008, 0.032, 0.010, 0.020);
      K.blob(s * 0.132, 0.598, -0.074, 0.056, 0.078, 0.010, 0.10, s * -0.28, s * -0.10);

      // arm
      K.blob(s * 0.204, 0.662, 0.0, 0.027, 0.027, 0.027);
      K.blob(s * 0.222, 0.635, 0.0, 0.018, 0.030, 0.020);
      K.limb([s * 0.224, 0.640, 0.0], [s * 0.259, 0.400, 0.002], 0.0155, 0.0135, false, false);
      K.blob(s * 0.261, 0.392, 0.0, 0.026, 0.016, 0.024);
      K.limb([s * 0.259, 0.380, -0.006], [s * 0.288, 0.126, -0.004], 0.0085, 0.0070, false, false); // ulna
      K.blob(s * 0.257, 0.390, -0.010, 0.013, 0.012, 0.012);
      K.limb([s * 0.268, 0.376, 0.008], [s * 0.294, 0.126, 0.010], 0.0080, 0.0095, false, false);  // radius
      K.blob(s * 0.294, 0.118, 0.002, 0.020, 0.014, 0.020);
      for (var f = 0; f < 4; f++) {
        var fz = 0.024 - f * 0.013;
        var tipY = 0.004 - Math.abs(f - 1.2) * 0.006;
        KD.limb([s * 0.296, 0.100, fz * 0.8], [s * 0.300, 0.052, fz * 1.15], 0.0048, 0.0038, false, false);
        KD.limb([s * 0.300, 0.052, fz * 1.15], [s * 0.300, tipY, fz * 1.1], 0.0036, 0.0028, false, false);
      }
      KD.limb([s * 0.288, 0.086, 0.026], [s * 0.281, 0.046, 0.046], 0.0055, 0.0045, false, false);
      KD.limb([s * 0.281, 0.046, 0.046], [s * 0.277, 0.020, 0.052], 0.0042, 0.0034, false, false);

      // leg
      K.blob(s * 0.082, 0.058, 0.008, 0.026, 0.026, 0.026);
      K.limb([s * 0.086, 0.054, 0.006], [s * 0.114, 0.030, 0.0], 0.014, 0.015, false, false);
      K.blob(s * 0.124, 0.040, -0.004, 0.019, 0.026, 0.019);
      K.limb([s * 0.112, 0.026, 0.0], [s * 0.097, -0.408, 0.004], 0.0175, 0.0165, false, false);
      K.blob(s * 0.080, -0.440, 0.0, 0.024, 0.026, 0.030);
      K.blob(s * 0.114, -0.440, 0.0, 0.024, 0.026, 0.030);
      K.blob(s * 0.097, -0.432, 0.048, 0.019, 0.023, 0.011);
      K.blob(s * 0.097, -0.468, 0.004, 0.040, 0.016, 0.032);
      K.limb([s * 0.095, -0.478, 0.004], [s * 0.095, -0.892, 0.004], 0.0175, 0.0115, false, false);
      K.blob(s * 0.083, -0.906, 0.004, 0.013, 0.020, 0.016);
      K.limb([s * 0.119, -0.484, -0.008], [s * 0.115, -0.900, -0.004], 0.0070, 0.0062, false, false);
      K.blob(s * 0.118, -0.912, -0.002, 0.010, 0.016, 0.012);
      K.blob(s * 0.097, -0.936, 0.000, 0.030, 0.026, 0.042);
      K.blob(s * 0.097, -0.948, -0.034, 0.026, 0.030, 0.030);
      for (var t2 = 0; t2 < 4; t2++) {
        var tx = s * (0.074 + t2 * 0.016);
        var tz = 0.108 - Math.abs(t2 - 1.3) * 0.010;
        KD.limb([s * 0.097 + (tx - s * 0.097) * 0.35, -0.952, 0.040], [tx, -0.974, tz], 0.0062, 0.0048, false, false);
        KD.blob(tx, -0.975, tz + 0.010, 0.007, 0.005, 0.010);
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
    var layer = 'skin';
    function setLayer(name) {
      if (name !== 'skin' && name !== 'muscle' && name !== 'skeleton') return false;
      layer = name;
      skin.visible = name === 'skin';
      muscle.visible = name === 'muscle';
      skeleton.visible = name === 'skeleton';
      return true;
    }
    setLayer('skin');
    return {
      root: root, skin: skin, muscle: muscle, skeleton: skeleton,
      setLayer: setLayer, getLayer: function () { return layer; }
    };
  }

  window.RafiqBody3D = { version: '1.0.0', build: build, has: true };
})();

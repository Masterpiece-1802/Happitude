/* ==========================================================================
   HAPPITUDE 3D ENGINE v2.0 (Zero-Dependency WebGL-Grade Perspective Canvas)
   - Orbiting translucent 3D polyhedra (icosahedra / octahedra / rings)
   - Luminous depth-sorted particle field responding to pointer & scroll
   - Interactive 3D perspective card tilt with dynamic specular glare
   - Physics-based joyful confetti burst generator
   - Respects prefers-reduced-motion & accessibility drawer toggle
   ========================================================================== */

(function () {
  'use strict';

  function isMotionReduced() {
    if (document.documentElement.getAttribute('data-motion') === 'reduced') return true;
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ---------- 1. Custom 3D Projection Backdrop Engine ---------- */
  function init3DScene() {
    if (isMotionReduced()) return;

    let canvas = document.getElementById('happitude-3d-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'happitude-3d-canvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.prepend(canvas);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    window.addEventListener('pointermove', (e) => {
      pointer.tx = (e.clientX / w - 0.5) * 2;
      pointer.ty = (e.clientY / h - 0.5) * 2;
    }, { passive: true });

    // 3D Octahedron vertices & edges
    const octVerts = [
      [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]
    ];
    const octFaces = [
      [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
      [1, 4, 2], [1, 3, 4], [1, 5, 3], [1, 2, 5]
    ];

    // 3D Cube vertices & edges
    const cubeVerts = [
      [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
      [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
    ];
    const cubeEdges = [
      [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7]
    ];

    const paletteLight = [
      'rgba(14, 165, 233, ',
      'rgba(16, 185, 129, ',
      'rgba(124, 58, 237, ',
      'rgba(245, 158, 11, ',
      'rgba(244, 114, 182, '
    ];
    const paletteDark = [
      'rgba(56, 189, 248, ',
      'rgba(52, 211, 153, ',
      'rgba(167, 139, 250, ',
      'rgba(251, 191, 36, ',
      'rgba(244, 114, 182, '
    ];

    // Build floating 3D objects
    const isMobile = w < 720;
    const shapeCount = isMobile ? 6 : 11;
    const shapes = [];
    for (let i = 0; i < shapeCount; i++) {
      const types = ['octa', 'orb', 'ring', 'cube'];
      shapes.push({
        type: types[i % types.length],
        x: (Math.random() - 0.5) * w * 1.15,
        y: (Math.random() - 0.5) * h * 1.15,
        z: 180 + Math.random() * 520,
        size: 20 + Math.random() * 38,
        rx: Math.random() * Math.PI * 2,
        ry: Math.random() * Math.PI * 2,
        rz: Math.random() * Math.PI * 2,
        vrx: (Math.random() - 0.5) * 0.009,
        vry: (Math.random() - 0.5) * 0.011,
        vrz: (Math.random() - 0.5) * 0.006,
        bobSpeed: 0.4 + Math.random() * 0.7,
        bobOffset: Math.random() * Math.PI * 2,
        bobAmp: 12 + Math.random() * 20,
        colorIdx: i % 5
      });
    }

    // Build floating 3D dust particles
    const starCount = isMobile ? 28 : 58;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      x: (Math.random() - 0.5) * w * 1.35,
      y: (Math.random() - 0.5) * h * 1.35,
      z: 120 + Math.random() * 780,
      r: 1.5 + Math.random() * 3.2,
      vy: 0.15 + Math.random() * 0.35,
      colorIdx: i % 5
    }));

    function rot3(v, rx, ry, rz) {
      let [x, y, z] = v;
      const cx = Math.cos(rx), sx = Math.sin(rx);
      let y1 = y * cx - z * sx, z1 = y * sx + z * cx;
      y = y1; z = z1;
      const cy = Math.cos(ry), sy = Math.sin(ry);
      let x2 = x * cy + z * sy, z2 = -x * sy + z * cy;
      x = x2; z = z2;
      const cz = Math.cos(rz), sz = Math.sin(rz);
      let x3 = x * cz - y * sz, y3 = x * sz + y * cz;
      return [x3, y3, z];
    }

    function project(x, y, z, fov = 560) {
      const scale = fov / (fov + z);
      return { sx: w * 0.5 + x * scale, sy: h * 0.5 + y * scale, scale };
    }

    let rafId = 0;
    let time = 0;
    let lastScroll = window.scrollY;

    function frame() {
      if (isMotionReduced()) {
        ctx.clearRect(0, 0, w, h);
        return;
      }
      time += 0.016;
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      const scrollY = window.scrollY;
      lastScroll += (scrollY - lastScroll) * 0.08;

      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const pal = dark ? paletteDark : paletteLight;
      ctx.clearRect(0, 0, w, h);

      // Draw luminous particles
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.y -= s.vy;
        if (s.y < -h * 0.72) s.y = h * 0.72;
        const px = s.x - pointer.x * (600 / s.z) * 26;
        const py = s.y - pointer.y * (600 / s.z) * 26 - (lastScroll * 0.12) % (h * 0.8);
        const wrappedY = ((py + h * 0.75) % (h * 1.5)) - h * 0.75;
        const p = project(px, wrappedY, s.z);
        const alpha = Math.min(0.65, p.scale * (dark ? 0.85 : 0.62));
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.8, s.r * p.scale), 0, Math.PI * 2);
        ctx.fillStyle = pal[s.colorIdx] + alpha.toFixed(3) + ')';
        ctx.fill();
      }

      // Depth-sort 3D shapes back to front
      const sorted = shapes.slice().sort((a, b) => b.z - a.z);
      for (let i = 0; i < sorted.length; i++) {
        const sh = sorted[i];
        sh.rx += sh.vrx;
        sh.ry += sh.vry;
        sh.rz += sh.vrz;

        const bob = Math.sin(time * sh.bobSpeed + sh.bobOffset) * sh.bobAmp;
        const parallaxX = sh.x - pointer.x * (460 / sh.z) * 34;
        const parallaxY = sh.y + bob - pointer.y * (460 / sh.z) * 34;
        const center = project(parallaxX, parallaxY, sh.z);
        const col = pal[sh.colorIdx];
        const baseAlpha = dark ? 0.28 : 0.2;

        if (sh.type === 'orb') {
          const r = sh.size * center.scale * 1.05;
          const grad = ctx.createRadialGradient(
            center.sx - r * 0.35, center.sy - r * 0.35, r * 0.1,
            center.sx, center.sy, r
          );
          grad.addColorStop(0, 'rgba(255,255,255,' + (dark ? '0.45' : '0.78') + ')');
          grad.addColorStop(0.55, col + (baseAlpha * 1.15).toFixed(3) + ')');
          grad.addColorStop(1, col + '0)');
          ctx.beginPath();
          ctx.arc(center.sx, center.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        } else if (sh.type === 'ring') {
          ctx.save();
          ctx.translate(center.sx, center.sy);
          ctx.rotate(sh.rz);
          const rx = sh.size * center.scale * 1.25;
          const ry = rx * (0.34 + 0.32 * Math.abs(Math.sin(sh.rx)));
          ctx.beginPath();
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = col + (baseAlpha * 1.4).toFixed(3) + ')';
          ctx.lineWidth = Math.max(2, 6 * center.scale);
          ctx.stroke();
          ctx.restore();
        } else if (sh.type === 'octa') {
          const pts = octVerts.map((v) => {
            const rv = rot3(v, sh.rx, sh.ry, sh.rz);
            return project(
              parallaxX + rv[0] * sh.size,
              parallaxY + rv[1] * sh.size,
              sh.z + rv[2] * sh.size
            );
          });
          for (let f = 0; f < octFaces.length; f++) {
            const [a, b, c] = octFaces[f];
            const pa = pts[a], pb = pts[b], pc = pts[c];
            ctx.beginPath();
            ctx.moveTo(pa.sx, pa.sy);
            ctx.lineTo(pb.sx, pb.sy);
            ctx.lineTo(pc.sx, pc.sy);
            ctx.closePath();
            const shade = (0.45 + (f % 4) * 0.14) * baseAlpha;
            ctx.fillStyle = col + shade.toFixed(3) + ')';
            ctx.fill();
            ctx.strokeStyle = col + (baseAlpha * 1.2).toFixed(3) + ')';
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        } else {
          const pts = cubeVerts.map((v) => {
            const rv = rot3(v, sh.rx, sh.ry, sh.rz);
            return project(
              parallaxX + rv[0] * sh.size * 0.72,
              parallaxY + rv[1] * sh.size * 0.72,
              sh.z + rv[2] * sh.size * 0.72
            );
          });
          ctx.strokeStyle = col + (baseAlpha * 1.25).toFixed(3) + ')';
          ctx.lineWidth = 1.6 * center.scale;
          for (let e = 0; e < cubeEdges.length; e++) {
            const [a, b] = cubeEdges[e];
            ctx.beginPath();
            ctx.moveTo(pts[a].sx, pts[a].sy);
            ctx.lineTo(pts[b].sx, pts[b].sy);
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(rafId);
      else rafId = requestAnimationFrame(frame);
    });

    rafId = requestAnimationFrame(frame);
  }

  /* ---------- 2. Interactive 3D Tilt Cards with Specular Glare ---------- */
  function initTiltCards(root = document) {
    if (isMotionReduced()) return;
    if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;

    const cards = root.querySelectorAll('[data-tilt]');
    cards.forEach((card) => {
      if (card.dataset.tiltReady) return;
      card.dataset.tiltReady = '1';

      let glare = card.querySelector('.tilt-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'tilt-glare';
        glare.setAttribute('aria-hidden', 'true');
        card.appendChild(glare);
      }

      const maxTilt = parseFloat(card.dataset.tiltMax || '9');

      card.addEventListener('pointermove', (e) => {
        if (isMotionReduced()) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * maxTilt * 2;
        const ry = (px - 0.5) * maxTilt * 2;
        card.style.transition = 'transform 80ms ease-out';
        card.style.transform = `perspective(1050px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(6px)`;
        glare.style.background = `radial-gradient(circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.42), transparent 60%)`;
      });

      card.addEventListener('pointerleave', () => {
        card.style.transition = 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)';
        card.style.transform = 'perspective(1050px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
      });
    });
  }

  /* ---------- 3. Joyful Physics Confetti Burst ---------- */
  function burstConfetti(options = {}) {
    if (isMotionReduced()) return;
    const count = options.count || 48;
    const originX = options.x !== undefined ? options.x : window.innerWidth * 0.5;
    const originY = options.y !== undefined ? options.y : window.innerHeight * 0.25;
    const colors = options.colors || ['#0ea5e9', '#10b981', '#f59e0b', '#ff6b6b', '#7c3aed', '#f472b6', '#38bdf8'];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'hp-confetti-piece';
      const size = 6 + Math.random() * 8;
      el.style.width = `${size}px`;
      el.style.height = `${Math.random() > 0.45 ? size : size * 0.55}px`;
      el.style.background = colors[i % colors.length];
      if (Math.random() > 0.65) el.style.borderRadius = '50%';
      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      document.body.appendChild(el);

      const angle = Math.random() * Math.PI * 2;
      const vel = 180 + Math.random() * 340;
      const dx = Math.cos(angle) * vel;
      const dy = Math.sin(angle) * vel - 180;
      const rot = (Math.random() - 0.5) * 900;
      const duration = 1200 + Math.random() * 1100;

      el.animate([
        { transform: 'translate3d(0,0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate3d(${dx * 0.7}px, ${dy * 0.5}px, 0) rotate(${rot * 0.5}deg)`, opacity: 1, offset: 0.35 },
        { transform: `translate3d(${dx}px, ${dy + 560}px, 0) rotate(${rot}deg)`, opacity: 0 }
      ], {
        duration,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'forwards'
      }).onfinish = () => el.remove();
    }
  }

  /* ---------- 4. Scroll-Linked Parallax Helper ---------- */
  function initParallax() {
    if (isMotionReduced()) return;
    const els = document.querySelectorAll('[data-parallax]');
    if (!els.length) return;
    let ticking = false;
    function update() {
      const sy = window.scrollY;
      els.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.08');
        el.style.transform = `translate3d(0, ${(sy * speed).toFixed(1)}px, 0)`;
      });
      ticking = false;
    }
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
  }

  window.Happitude3D = {
    initScene: init3DScene,
    initTilt: initTiltCards,
    burstConfetti,
    initParallax
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      init3DScene();
      initTiltCards();
      initParallax();
    });
  } else {
    init3DScene();
    initTiltCards();
    initParallax();
  }
})();

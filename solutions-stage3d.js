/*!
 * Yumo Solutions — Ethereal Ink-Gold Light Core & 3D Orbiting Luminous Orbs (v5.0)
 * Seamless atelier-fused luminous feather-vortex core surrounded by 7 volumetric
 * energy orbs gliding along airy, staggered 3D Keplerian orbits with silky dual-layer
 * comet tails, Leica anamorphic star-glints, soft core-mist depth softening,
 * diagonal atelier stardust motes, and smooth hover orbital slowdown.
 *
 * Zero external runtime dependencies. Preserves 100% Stage3D contract:
 * init(canvasEl, callbacks) -> { focusFamily, setHoveredFamily, resetView, destroy }.
 */
(function () {
  "use strict";

  window.YumoSolutions = window.YumoSolutions || {};

  // 7 airy, gracefully staggered 3D Keplerian orbits framing the ethereal gold-jade core.
  // Harmonized celestial luxury palette tuned to 墨羽AI工作室 (champagne gold × celadon jade × pearl).
  var FAMILY_NODES = [
    { id: "F1", rx: 1.72, ry: 0.72, tiltZ: -0.22, incl: 0.88, speed: 0.30, phase: 0.25,  hex: "#f4d286", rgb: [244, 210, 134] },
    { id: "F2", rx: 1.92, ry: 0.82, tiltZ:  0.18, incl: 0.94, speed: 0.25, phase: 1.24,  hex: "#f5a08c", rgb: [245, 160, 140] },
    { id: "F3", rx: 2.04, ry: 0.86, tiltZ: -0.12, incl: 0.90, speed: 0.23, phase: 2.18,  hex: "#62e5bd", rgb: [98, 229, 189]  },
    { id: "F4", rx: 1.78, ry: 0.76, tiltZ:  0.28, incl: 0.85, speed: 0.28, phase: 3.12,  hex: "#7ce3f8", rgb: [124, 227, 248] },
    { id: "F5", rx: 1.62, ry: 0.68, tiltZ: -0.30, incl: 0.92, speed: 0.33, phase: 4.08,  hex: "#cbb4ff", rgb: [203, 180, 255] },
    { id: "F6", rx: 1.98, ry: 0.84, tiltZ:  0.10, incl: 0.84, speed: 0.24, phase: 5.02,  hex: "#8cd6f8", rgb: [140, 214, 248] },
    { id: "F7", rx: 1.84, ry: 0.78, tiltZ: -0.05, incl: 0.96, speed: 0.27, phase: 5.88,  hex: "#f5b876", rgb: [245, 184, 118] }
  ];

  var NODE_MAP = {};
  for (var ni = 0; ni < FAMILY_NODES.length; ni++) {
    NODE_MAP[FAMILY_NODES[ni].id] = FAMILY_NODES[ni];
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function rgba(rgb, a) {
    return "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + clamp(a, 0, 1).toFixed(3) + ")";
  }

  function init(canvasEl, options) {
    var opts = options || {};
    var onSelectFamily = typeof opts.onSelectFamily === "function" ? opts.onSelectFamily : function () {};
    var onHoverFamily = typeof opts.onHoverFamily === "function" ? opts.onHoverFamily : function () {};
    var onProjectNodes = typeof opts.onProjectNodes === "function" ? opts.onProjectNodes : null;

    if (!canvasEl || typeof canvasEl.getContext !== "function") {
      return {
        focusFamily: function () {},
        setHoveredFamily: function () {},
        resetView: function () {},
        destroy: function () {}
      };
    }

    var ctx = canvasEl.getContext("2d", { alpha: true });
    if (!ctx) {
      canvasEl.setAttribute("data-webgl-fallback", "true");
      return {
        focusFamily: function () {},
        setHoveredFamily: function () {},
        resetView: function () {},
        destroy: function () {}
      };
    }

    var stageCol = canvasEl.closest ? canvasEl.closest(".hero-3d-col") : canvasEl.parentElement;
    var mediaEl = stageCol ? stageCol.querySelector(".hero-core-img") : null;

    var reducedMotionQuery = typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    var reducedMotion = !!(reducedMotionQuery && reducedMotionQuery.matches);

    var W = 620;
    var H = 520;
    var DPR = Math.min(window.devicePixelRatio || 1, 2);

    var selectedFamily = "ALL";
    var hoveredFamily = null;
    var canvasHoverId = null;
    var destroyed = false;
    var inViewport = true;
    var tabVisible = !document.hidden;
    var rafId = 0;

    // Smooth pointer parallax (-1 .. +1)
    var ptrTargetX = 0;
    var ptrTargetY = 0;
    var ptrX = 0;
    var ptrY = 0;

    // Smooth orbital time accumulator (glides into slow motion on hover/select)
    var lastFrameMs = 0;
    var orbitClock = 0;
    var timeScale = 1.0;

    // Expanding light ripples on focus/click
    var ripples = [];

    // Ambient atelier golden-champagne & celadon-jade stardust motes drifting along light shafts
    var motes = [];
    for (var mi = 0; mi < 42; mi++) {
      motes.push({
        x: 0.04 + Math.random() * 0.92,
        y: 0.04 + Math.random() * 0.78,
        r: 0.65 + Math.random() * 1.35,
        vy: -(0.004 + Math.random() * 0.010),
        vx: 0.002 + Math.random() * 0.006,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.16 + Math.random() * 0.36,
        gold: Math.random() > 0.34
      });
    }

    // Silky stardust sparks peeling gracefully off the orbiting light spheres
    var sparks = [];

    // Cached 2D projected positions for pointer hit-testing
    var screenNodes = {};

    function measure() {
      var rect = canvasEl.getBoundingClientRect();
      W = Math.max(260, Math.round(rect.width || (stageCol ? stageCol.clientWidth : 620) || 620));
      H = Math.max(300, Math.round(rect.height || (stageCol ? stageCol.clientHeight : 520) || 520));
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      var targetW = Math.round(W * DPR);
      var targetH = Math.round(H * DPR);
      if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
        canvasEl.width = targetW;
        canvasEl.height = targetH;
      }
    }

    // Project a point on a tilted 3D elliptical orbit at angle theta
    function sampleOrbit(node, theta, cx, cy, baseR, yawOff, pitchOff) {
      var a = baseR * node.rx;
      var b = baseR * node.ry;

      var lx = Math.cos(theta) * a;
      var lz = Math.sin(theta) * a * node.incl;
      var ly = Math.sin(theta) * b * 0.50;

      var cosT = Math.cos(node.tiltZ + yawOff * 0.12);
      var sinT = Math.sin(node.tiltZ + yawOff * 0.12);
      var rx = lx * cosT - ly * sinT;
      var ry = lx * sinT + ly * cosT;

      var pitch = 0.30 + pitchOff * 0.14;
      var cosP = Math.cos(pitch);
      var sinP = Math.sin(pitch);
      var py = ry * cosP - lz * sinP;
      var pz = ry * sinP + lz * cosP;

      var camDist = baseR * 5.4;
      var persp = camDist / Math.max(baseR * 1.6, camDist - pz);
      var sx = cx + rx * persp;
      var sy = cy + py * persp;

      var maxZ = Math.max(1, a * node.incl);
      var zNorm = clamp(pz / maxZ, -1, 1);

      return {
        x: sx,
        y: sy,
        z: pz,
        zNorm: zNorm,
        persp: persp
      };
    }

    // Gentle luminous mist veil when an orb passes behind the central pearl-gold vortex
    function coreMistVeil(pt, cx, cy, coreR) {
      if (pt.z >= 0) return 1.0;
      var dist = Math.hypot(pt.x - cx, pt.y - cy);
      var innerEdge = coreR * 0.65;
      var outerEdge = coreR * 1.08;
      if (dist >= outerEdge) return 1.0;
      if (dist <= innerEdge) return 0.24;
      var frac = (dist - innerEdge) / (outerEdge - innerEdge);
      return 0.24 + 0.76 * (frac * frac * (3 - 2 * frac));
    }

    function drawLuminousOrb(pt, node, isFocus, isDimmed, veil, tSec) {
      var depthScale = 0.72 + (pt.zNorm + 1) * 0.28; // 0.72 (far) .. 1.28 (near)
      var focusBoost = isFocus ? 1.36 : 1.0;
      var rCore = 5.2 * depthScale * focusBoost;
      var rHalo = 32.0 * depthScale * focusBoost;
      var baseAlpha = (0.64 + (pt.zNorm + 1) * 0.24) * veil * (isDimmed ? 0.40 : 1.0);
      if (isFocus) baseAlpha = Math.min(1.0, baseAlpha * 1.24);
      if (baseAlpha < 0.03) return;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      // 1. Soft atmospheric volumetric light bloom
      var gOuter = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, rHalo);
      gOuter.addColorStop(0.0, rgba([255, 252, 244], baseAlpha * 0.90));
      gOuter.addColorStop(0.20, rgba(node.rgb, baseAlpha * 0.66));
      gOuter.addColorStop(0.50, rgba(node.rgb, baseAlpha * 0.20));
      gOuter.addColorStop(1.0, rgba(node.rgb, 0));
      ctx.fillStyle = gOuter;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rHalo, 0, Math.PI * 2);
      ctx.fill();

      // 2. Silky Leica anamorphic star-glint (subtle cross-flare)
      var flareLenH = rHalo * (isFocus ? 1.08 : 0.74);
      var flareLenV = rHalo * (isFocus ? 0.60 : 0.40);
      var pulse = reducedMotion ? 1.0 : 0.86 + 0.14 * Math.sin(tSec * 2.8 + node.phase * 2.1);
      var fAlpha = baseAlpha * (isFocus ? 0.76 : 0.44) * pulse;

      var gH = ctx.createLinearGradient(pt.x - flareLenH, pt.y, pt.x + flareLenH, pt.y);
      gH.addColorStop(0, rgba(node.rgb, 0));
      gH.addColorStop(0.42, rgba(node.rgb, fAlpha * 0.52));
      gH.addColorStop(0.5, rgba([255, 252, 246], fAlpha));
      gH.addColorStop(0.58, rgba(node.rgb, fAlpha * 0.52));
      gH.addColorStop(1, rgba(node.rgb, 0));
      ctx.strokeStyle = gH;
      ctx.lineWidth = isFocus ? 1.55 : 1.05;
      ctx.beginPath();
      ctx.moveTo(pt.x - flareLenH, pt.y);
      ctx.lineTo(pt.x + flareLenH, pt.y);
      ctx.stroke();

      var gV = ctx.createLinearGradient(pt.x, pt.y - flareLenV, pt.x, pt.y + flareLenV);
      gV.addColorStop(0, rgba(node.rgb, 0));
      gV.addColorStop(0.5, rgba([255, 252, 246], fAlpha * 0.82));
      gV.addColorStop(1, rgba(node.rgb, 0));
      ctx.strokeStyle = gV;
      ctx.lineWidth = isFocus ? 1.2 : 0.9;
      ctx.beginPath();
      ctx.moveTo(pt.x, pt.y - flareLenV);
      ctx.lineTo(pt.x, pt.y + flareLenV);
      ctx.stroke();

      // 3. Incandescent pearl-white star core
      var gCore = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, rCore);
      gCore.addColorStop(0, rgba([255, 255, 252], Math.min(1, baseAlpha * 1.15)));
      gCore.addColorStop(0.55, rgba(node.rgb, baseAlpha * 0.88));
      gCore.addColorStop(1, rgba(node.rgb, 0));
      ctx.fillStyle = gCore;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, rCore, 0, Math.PI * 2);
      ctx.fill();

      // 4. Delicate glowing halo ring when focused/hovered
      if (isFocus) {
        ctx.strokeStyle = rgba(node.rgb, 0.56 * veil);
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, rCore * 2.2, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawOrbitTrackAndTrail(node, theta, cx, cy, baseR, coreR, isFocus, isDimmed) {
      // A. Ultra-delicate gossamer starlight current (almost invisible until focused)
      var segs = 56;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = isFocus ? 0.95 : 0.55;
      for (var s = 0; s < segs; s++) {
        var a0 = (s / segs) * Math.PI * 2;
        var a1 = ((s + 1) / segs) * Math.PI * 2;
        var p0 = sampleOrbit(node, a0, cx, cy, baseR, ptrX, ptrY);
        var p1 = sampleOrbit(node, a1, cx, cy, baseR, ptrX, ptrY);
        var veil = coreMistVeil(p0, cx, cy, coreR);
        var depthA = 0.018 + (p0.zNorm + 1) * 0.026;
        var trackA = (isFocus ? depthA * 2.9 : isDimmed ? depthA * 0.30 : depthA) * veil;
        if (trackA < 0.008) continue;
        ctx.strokeStyle = rgba(node.rgb, trackA);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }
      ctx.restore();

      // B. Dual-layer silky volumetric comet-tail wake gliding behind each light sphere
      var trailSteps = 30;
      var trailArc = isFocus ? 1.18 : 0.92;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      var prev = sampleOrbit(node, theta, cx, cy, baseR, ptrX, ptrY);
      for (var ti = 1; ti <= trailSteps; ti++) {
        var frac = ti / trailSteps;
        var cur = sampleOrbit(node, theta - frac * trailArc, cx, cy, baseR, ptrX, ptrY);
        var veilT = coreMistVeil(cur, cx, cy, coreR);
        var fade = Math.pow(1 - frac, 1.8);
        var depthW = 0.72 + (cur.zNorm + 1) * 0.26;
        var outerA = fade * (isFocus ? 0.34 : isDimmed ? 0.09 : 0.22) * veilT * depthW;
        var coreA = fade * (isFocus ? 0.76 : isDimmed ? 0.18 : 0.50) * veilT * depthW;

        if (outerA > 0.01) {
          ctx.strokeStyle = rgba(node.rgb, outerA);
          ctx.lineWidth = Math.max(1.2, (isFocus ? 9.2 : 6.8) * fade * depthW);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
        }
        if (coreA > 0.014) {
          ctx.strokeStyle = ti < 6 ? rgba([255, 250, 238], coreA * 0.92) : rgba(node.rgb, coreA);
          ctx.lineWidth = Math.max(0.65, (isFocus ? 3.4 : 2.5) * fade * depthW);
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(cur.x, cur.y);
          ctx.stroke();
        }
        prev = cur;
      }
      ctx.restore();
    }

    function drawFrame(nowMs) {
      if (!lastFrameMs) lastFrameMs = nowMs;
      var dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
      lastFrameMs = nowMs;
      var tSec = nowMs * 0.001;

      var activeId = hoveredFamily || (selectedFamily !== "ALL" ? selectedFamily : null);

      // Silky orbital deceleration on hover/focus so selecting any orb feels effortless
      var targetTimeScale = reducedMotion ? 0 : (hoveredFamily ? 0.14 : selectedFamily !== "ALL" ? 0.34 : 1.0);
      timeScale += (targetTimeScale - timeScale) * 0.075;
      orbitClock += dt * timeScale;

      var ease = reducedMotion ? 1 : 0.068;
      ptrX += (ptrTargetX - ptrX) * ease;
      ptrY += (ptrTargetY - ptrY) * ease;

      var isCompact = W < 460;
      var breathX = reducedMotion ? 0 : Math.sin(tSec * 0.42) * 3.8;
      var breathY = reducedMotion ? 0 : Math.cos(tSec * 0.34) * 3.0;
      var cx = W * 0.50 + ptrX * 9 + breathX;
      var cy = H * (isCompact ? 0.38 : 0.40) + ptrY * 6 + breathY;
      var coreR = Math.min(W * (isCompact ? 0.19 : 0.175), H * (isCompact ? 0.20 : 0.22));
      var baseR = Math.min(W * (isCompact ? 0.235 : 0.242), H * (isCompact ? 0.275 : 0.325));

      // Gentle living breathing, subtle sway & optical parallax on the ethereal feather-vortex core
      if (mediaEl) {
        if (reducedMotion) {
          mediaEl.style.transform = "scale(1.06)";
        } else {
          var swayZ = (Math.sin(tSec * 0.32) * 1.45 + ptrX * 1.1).toFixed(3);
          var rotY = (ptrX * 2.6 + Math.sin(tSec * 0.38) * 0.65).toFixed(3);
          var rotX = (-ptrY * 2.0 + Math.cos(tSec * 0.29) * 0.45).toFixed(3);
          var tx = (ptrX * -7.5 + breathX * -0.4).toFixed(2);
          var ty = (ptrY * -5.0 + breathY * -0.4).toFixed(2);
          var sc = (1.065 + Math.sin(tSec * 0.62) * 0.022).toFixed(4);
          mediaEl.style.transform =
            "perspective(1100px) translate3d(" + tx + "px, " + ty + "px, 0) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg) rotateZ(" + swayZ + "deg) scale(" + sc + ")";
        }
      }

      ctx.save();
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // 1. Soft breathing celadon-gold heart aura blending the core & orbital space into one light field
      var activeNode = activeId ? NODE_MAP[activeId] : null;
      var auraRgb = activeNode ? activeNode.rgb : [232, 198, 128];
      var auraBreath = reducedMotion ? 0.12 : 0.09 + 0.055 * (0.5 + 0.5 * Math.sin(tSec * 1.35));
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      var auraGrad = ctx.createRadialGradient(cx, cy, 4, cx, cy, coreR * 1.35);
      auraGrad.addColorStop(0, rgba(auraRgb, activeNode ? auraBreath * 1.5 : auraBreath));
      auraGrad.addColorStop(0.42, rgba([72, 206, 204], auraBreath * 0.48));
      auraGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Drifting atelier champagne-gold & emerald stardust motes
      for (var mi = 0; mi < motes.length; mi++) {
        var m = motes[mi];
        if (!reducedMotion) {
          m.y += m.vy * dt * 1.35;
          m.x += m.vx * dt * 1.35;
          if (m.y < 0.03) { m.y = 0.78; m.x = 0.04 + Math.random() * 0.88; }
          if (m.x > 0.96) m.x = 0.04;
        }
        var tw = reducedMotion ? 0.65 : 0.38 + 0.62 * Math.sin(tSec * 1.25 + m.phase);
        var mx = m.x * W + ptrX * 6;
        var my = m.y * H + ptrY * 4;
        ctx.fillStyle = m.gold
          ? "rgba(242, 212, 150," + (m.alpha * tw).toFixed(3) + ")"
          : "rgba(116, 224, 220," + (m.alpha * 0.72 * tw).toFixed(3) + ")";
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Compute all 7 orbiting light spheres & project micro-tags
      // Offset label coordinates from canvas (-18px left, -14px top on desktop) back into stageCol coords
      var stageRect = stageCol ? stageCol.getBoundingClientRect() : null;
      var canvasRect = canvasEl.getBoundingClientRect();
      var offX = stageRect ? (canvasRect.left - stageRect.left) : 0;
      var offY = stageRect ? (canvasRect.top - stageRect.top) : 0;

      var orbStates = [];
      var projected = {};
      for (var fi = 0; fi < FAMILY_NODES.length; fi++) {
        var fn = FAMILY_NODES[fi];
        var theta = fn.phase + orbitClock * fn.speed;
        var pt = sampleOrbit(fn, theta, cx, cy, baseR, ptrX, ptrY);
        var veil = coreMistVeil(pt, cx, cy, coreR);
        var isFocus = activeId === fn.id;
        var isDimmed = !!(activeId && !isFocus);
        orbStates.push({
          node: fn,
          theta: theta,
          pt: pt,
          veil: veil,
          isFocus: isFocus,
          isDimmed: isDimmed
        });
        screenNodes[fn.id] = { x: pt.x, y: pt.y, z: pt.z, node: fn };

        // Emit delicate trailing stardust sparks from orbiting orbs
        if (!reducedMotion && !isDimmed && Math.random() < (isFocus ? 0.30 : 0.085) && sparks.length < 56) {
          sparks.push({
            x: pt.x + (Math.random() - 0.5) * 4,
            y: pt.y + (Math.random() - 0.5) * 4,
            vx: (Math.random() - 0.5) * 14,
            vy: (Math.random() - 0.5) * 12 - 4,
            life: 1.0,
            decay: 0.72 + Math.random() * 0.65,
            r: 0.8 + Math.random() * 1.15,
            rgb: fn.rgb
          });
        }

        // Keep center pearl vortex serene & unobstructed: softly veil tag when crossing heart
        var distToHeart = Math.hypot(pt.x - cx, pt.y - cy);
        var centerSoften = (!isFocus && distToHeart < coreR * 0.92) ? 0.34 : 1.0;
        var depthOpacity = clamp((0.46 + (pt.zNorm + 1) * 0.27) * (0.45 + 0.55 * veil) * centerSoften, 0.22, 1.0);
        projected[fn.id] = {
          x: pt.x + offX,
          y: pt.y + offY - (isFocus ? 17 : 13),
          visible: true,
          zNorm: pt.zNorm,
          opacity: isFocus ? 1.0 : (isDimmed ? depthOpacity * 0.52 : depthOpacity),
          zIndex: isFocus ? 25 : Math.round(10 + pt.zNorm * 5)
        };
      }

      // Draw gossamer currents & comet tails back-to-front
      orbStates.sort(function (a, b) { return a.pt.z - b.pt.z; });
      for (var oi = 0; oi < orbStates.length; oi++) {
        var st = orbStates[oi];
        drawOrbitTrackAndTrail(st.node, st.theta, cx, cy, baseR, coreR, st.isFocus, st.isDimmed);
      }

      // 4. When hovered/focused, weave a graceful luminous energy silk-arc into the glowing heart
      if (activeId && screenNodes[activeId]) {
        var sn = screenNodes[activeId];
        var ctrlX = (sn.x + cx) * 0.5;
        var ctrlY = (sn.y + cy) * 0.5 - 24;
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        var tg = ctx.createLinearGradient(sn.x, sn.y, cx, cy);
        tg.addColorStop(0, rgba(sn.node.rgb, 0.84));
        tg.addColorStop(0.5, rgba([255, 248, 232], 0.58));
        tg.addColorStop(1, rgba(sn.node.rgb, 0.14));
        ctx.strokeStyle = tg;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(sn.x, sn.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, cx, cy);
        ctx.stroke();
        ctx.restore();
      }

      // 5. Update & draw sparkling stardust wake particles
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var si = sparks.length - 1; si >= 0; si--) {
        var sp = sparks[si];
        sp.life -= sp.decay * dt;
        if (sp.life <= 0) {
          sparks.splice(si, 1);
          continue;
        }
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        ctx.fillStyle = rgba(sp.rgb, sp.life * 0.65);
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r * sp.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6. Draw the 7 volumetric luminous energy orbs back-to-front
      for (var bi = 0; bi < orbStates.length; bi++) {
        var bs = orbStates[bi];
        drawLuminousOrb(bs.pt, bs.node, bs.isFocus, bs.isDimmed, bs.veil, tSec);
      }

      // 7. Expanding sonar light ripples on click/focus
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        var rp = ripples[ri];
        rp.p += dt * 1.4;
        if (rp.p >= 1) {
          ripples.splice(ri, 1);
          continue;
        }
        var rRad = 8 + rp.p * 44;
        var rAlpha = (1 - rp.p) * 0.60;
        ctx.strokeStyle = rgba(rp.rgb, rAlpha);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rRad, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      ctx.restore();

      if (onProjectNodes) {
        onProjectNodes(projected);
      }
    }

    function loop(nowMs) {
      if (destroyed) return;
      if (inViewport && tabVisible) {
        drawFrame(nowMs);
      } else {
        lastFrameMs = nowMs;
      }
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    }

    function emitRipple(fid) {
      var sn = screenNodes[fid];
      if (!sn) return;
      ripples.push({ x: sn.x, y: sn.y, rgb: sn.node.rgb, p: 0 });
    }

    function hitTest(clientX, clientY) {
      var rect = canvasEl.getBoundingClientRect();
      var x = clientX - rect.left;
      var y = clientY - rect.top;
      var bestId = null;
      var bestDist = 32;
      for (var i = 0; i < FAMILY_NODES.length; i++) {
        var fid = FAMILY_NODES[i].id;
        var sn = screenNodes[fid];
        if (!sn) continue;
        var d = Math.hypot(x - sn.x, y - sn.y);
        if (d < bestDist) {
          bestDist = d;
          bestId = fid;
        }
      }
      return bestId;
    }

    function handlePointerMove(ev) {
      var rect = (stageCol || canvasEl).getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        ptrTargetX = clamp(((ev.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
        ptrTargetY = clamp(((ev.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
      }
      if (ev.pointerType === "mouse") {
        var hit = hitTest(ev.clientX, ev.clientY);
        if (hit !== canvasHoverId) {
          canvasHoverId = hit;
          hoveredFamily = hit;
          canvasEl.classList.toggle("is-hovering", !!hit);
          onHoverFamily(hit);
          if (reducedMotion) drawFrame(performance.now());
        }
      }
    }

    function handlePointerLeave() {
      ptrTargetX = 0;
      ptrTargetY = 0;
      if (canvasHoverId) {
        canvasHoverId = null;
        hoveredFamily = null;
        canvasEl.classList.remove("is-hovering");
        onHoverFamily(null);
      }
      if (reducedMotion) drawFrame(performance.now());
    }

    function handleClick(ev) {
      var hit = hitTest(ev.clientX, ev.clientY);
      if (hit) {
        emitRipple(hit);
        onSelectFamily(hit);
      }
    }

    function handleResize() {
      measure();
      drawFrame(performance.now());
    }

    function handleVisChange() {
      tabVisible = !document.hidden;
      if (tabVisible) lastFrameMs = performance.now();
    }

    function handleReducedChange(ev) {
      reducedMotion = !!ev.matches;
      if (!reducedMotion && !rafId) {
        lastFrameMs = performance.now();
        rafId = window.requestAnimationFrame(loop);
      } else if (reducedMotion) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        drawFrame(performance.now());
      }
    }

    var listenTarget = stageCol || canvasEl;
    listenTarget.addEventListener("pointermove", handlePointerMove, { passive: true });
    listenTarget.addEventListener("pointerleave", handlePointerLeave, { passive: true });
    canvasEl.addEventListener("click", handleClick);
    window.addEventListener("resize", handleResize, { passive: true });
    document.addEventListener("visibilitychange", handleVisChange);
    if (reducedMotionQuery && typeof reducedMotionQuery.addEventListener === "function") {
      reducedMotionQuery.addEventListener("change", handleReducedChange);
    }

    var io = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].target === listenTarget) {
            inViewport = entries[i].isIntersecting;
            if (inViewport) lastFrameMs = performance.now();
          }
        }
      }, { threshold: 0.02 });
      io.observe(listenTarget);
    }

    measure();
    drawFrame(performance.now());
    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    return {
      focusFamily: function (fid) {
        selectedFamily = !fid || fid === "ALL" ? "ALL" : fid;
        if (selectedFamily !== "ALL") {
          emitRipple(selectedFamily);
        } else {
          ptrTargetX = 0;
          ptrTargetY = 0;
        }
        if (reducedMotion) drawFrame(performance.now());
      },
      setHoveredFamily: function (fid) {
        hoveredFamily = fid || null;
        if (reducedMotion) drawFrame(performance.now());
      },
      resetView: function () {
        selectedFamily = "ALL";
        hoveredFamily = null;
        ptrTargetX = 0;
        ptrTargetY = 0;
        if (reducedMotion) drawFrame(performance.now());
      },
      destroy: function () {
        destroyed = true;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        listenTarget.removeEventListener("pointermove", handlePointerMove);
        listenTarget.removeEventListener("pointerleave", handlePointerLeave);
        canvasEl.removeEventListener("click", handleClick);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisChange);
        if (reducedMotionQuery && typeof reducedMotionQuery.removeEventListener === "function") {
          reducedMotionQuery.removeEventListener("change", handleReducedChange);
        }
        if (io) io.disconnect();
      }
    };
  }

  window.YumoSolutions.Stage3D = {
    init: init,
    FAMILIES: FAMILY_NODES
  };
})();

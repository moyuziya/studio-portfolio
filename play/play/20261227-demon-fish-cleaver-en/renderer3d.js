/* ============================================================================
 * DFCRenderer3D v2.0 - Zero-Dependency ES5 WebGL 3D PBR + 2.5D Fallback Engine
 * For "Cleaver vs. Demon Fish" (480x720 cutting board world, z=0 surface)
 * Strict ES5 / Chrome 61+ / offline sandbox compliant:
 * - Pure classic script, zero network calls, zero unsupported mobile blend modes
 * - DPR capped via Math.min(window.devicePixelRatio || 1, 2)
 * - Zero per-frame offscreen canvas allocation; zero per-frame GC spikes
 * ============================================================================ */
(function (global) {
  "use strict";

  var BOARD_W = 480;
  var BOARD_H = 720;
  var WORLD_SCALE = 0.01; /* 100 sim units = 1.0 world unit */
  var HALF_BW = BOARD_W * 0.5 * WORLD_SCALE; /* 2.4 */
  var HALF_BH = BOARD_H * 0.5 * WORLD_SCALE; /* 3.6 */

  var PI = Math.PI;
  var TWO_PI = Math.PI * 2;

  /* --- Pre-allocated WebGL Buffer Capacities (allocated ONCE at init) --- */
  var MAX_LIT_VERTS = 120000;
  var FLOATS_LIT = 14; /* pos(3) norm(3) col(3) uv(2) mat(3: gloss, metal, scaleMix) */
  var MAX_TEX_VERTS = 4800;
  var FLOATS_TEX = 11; /* pos(3) norm(3) uv(2) alpha(1) spec(1) kind(1) */
  var MAX_SH_VERTS = 3200;
  var FLOATS_SH = 6;   /* pos(3) alpha(1) uv(2) */
  var MAX_FX_VERTS = 8000;
  var FLOATS_FX = 10;  /* pos(3) col(4) uv(2) mode(1) */
  var MAX_PARTICLES = 180;

  /* --- 12 Handcrafted Demon Fish Visual Palettes (2.55:1 streamlined proportions) --- */
  var FISH_PALETTES = [
    /* 0: Silver Mackerel */
    {
      id: "silver_mackerel",
      back: [0.13, 0.33, 0.49], flank: [0.64, 0.78, 0.86], belly: [0.96, 0.97, 0.95],
      stripe: [0.06, 0.16, 0.27], fin: [0.34, 0.47, 0.55], iris: [0.95, 0.86, 0.54],
      gloss: 0.86, metal: 0.36, irid: 0.32, len: 1.72, radX: 0.26, radY: 0.34, pattern: "mackerel"
    },
    /* 1: Oily Loach */
    {
      id: "oily_loach",
      back: [0.22, 0.20, 0.12], flank: [0.45, 0.39, 0.23], belly: [0.80, 0.74, 0.52],
      stripe: [0.12, 0.10, 0.06], fin: [0.38, 0.33, 0.19], iris: [0.96, 0.80, 0.32],
      gloss: 0.98, metal: 0.18, irid: 0.24, len: 1.98, radX: 0.19, radY: 0.23, pattern: "spotted"
    },
    /* 2: Golden Carp */
    {
      id: "golden_carp",
      back: [0.88, 0.52, 0.10], flank: [0.98, 0.78, 0.22], belly: [1.00, 0.95, 0.74],
      stripe: [0.74, 0.32, 0.06], fin: [0.98, 0.44, 0.14], iris: [1.00, 0.92, 0.56],
      gloss: 0.90, metal: 0.46, irid: 0.44, len: 1.70, radX: 0.31, radY: 0.40, pattern: "gold"
    },
    /* 3: Inflatable Puffer */
    {
      id: "puffer_king",
      back: [0.42, 0.44, 0.26], flank: [0.76, 0.74, 0.50], belly: [0.98, 0.96, 0.88],
      stripe: [0.24, 0.26, 0.14], fin: [0.84, 0.80, 0.54], iris: [0.98, 0.90, 0.46],
      gloss: 0.68, metal: 0.08, irid: 0.14, len: 1.44, radX: 0.34, radY: 0.38, pattern: "puffer"
    },
    /* 4: Iridescent Rainbow Dance King */
    {
      id: "rainbow_dancer",
      back: [0.12, 0.86, 0.76], flank: [0.84, 0.28, 0.88], belly: [0.94, 0.98, 0.96],
      stripe: [0.34, 0.94, 0.38], fin: [0.24, 0.92, 0.62], iris: [1.00, 0.94, 0.48],
      gloss: 0.95, metal: 0.44, irid: 1.00, len: 1.76, radX: 0.29, radY: 0.37, pattern: "rainbow"
    },
    /* 5: Leek-Sword Black Bass */
    {
      id: "leek_bass",
      back: [0.10, 0.21, 0.17], flank: [0.24, 0.40, 0.32], belly: [0.82, 0.88, 0.82],
      stripe: [0.05, 0.12, 0.09], fin: [0.18, 0.34, 0.26], iris: [0.96, 0.74, 0.24],
      gloss: 0.84, metal: 0.26, irid: 0.30, len: 1.76, radX: 0.28, radY: 0.36, pattern: "bass"
    },
    /* 6: Chrome Shadow Hairtail */
    {
      id: "shadow_hairtail",
      back: [0.58, 0.68, 0.80], flank: [0.88, 0.92, 0.97], belly: [0.97, 0.99, 1.00],
      stripe: [0.28, 0.40, 0.56], fin: [0.74, 0.84, 0.96], iris: [0.70, 0.92, 1.00],
      gloss: 0.97, metal: 0.86, irid: 0.66, len: 2.08, radX: 0.18, radY: 0.25, pattern: "chrome"
    },
    /* 7: Spotted Umbrella Grouper */
    {
      id: "umbrella_grouper",
      back: [0.46, 0.22, 0.14], flank: [0.68, 0.38, 0.22], belly: [0.95, 0.85, 0.70],
      stripe: [0.24, 0.09, 0.05], fin: [0.58, 0.28, 0.16], iris: [0.98, 0.84, 0.36],
      gloss: 0.78, metal: 0.14, irid: 0.18, len: 1.66, radX: 0.32, radY: 0.40, pattern: "grouper"
    },
    /* 8: Armored Mantis-Carp */
    {
      id: "pot_armor_mantis",
      back: [0.28, 0.24, 0.30], flank: [0.52, 0.34, 0.36], belly: [0.88, 0.82, 0.78],
      stripe: [0.16, 0.14, 0.20], fin: [0.76, 0.34, 0.24], iris: [1.00, 0.68, 0.22],
      gloss: 0.86, metal: 0.66, irid: 0.32, len: 1.72, radX: 0.31, radY: 0.38, pattern: "armored"
    },
    /* 9: Fiery Sichuan Koi */
    {
      id: "sichuan_koi",
      back: [0.92, 0.16, 0.10], flank: [0.98, 0.44, 0.14], belly: [0.98, 0.94, 0.86],
      stripe: [0.66, 0.06, 0.04], fin: [1.00, 0.34, 0.08], iris: [1.00, 0.92, 0.32],
      gloss: 0.90, metal: 0.28, irid: 0.52, len: 1.78, radX: 0.30, radY: 0.38, pattern: "koi_fire"
    },
    /* 10: Chameleon Mandarin */
    {
      id: "chameleon_mandarin",
      back: [0.12, 0.56, 0.58], flank: [0.36, 0.82, 0.66], belly: [0.94, 0.92, 0.74],
      stripe: [0.88, 0.66, 0.18], fin: [0.22, 0.74, 0.72], iris: [1.00, 0.88, 0.40],
      gloss: 0.90, metal: 0.38, irid: 0.86, len: 1.70, radX: 0.30, radY: 0.39, pattern: "chameleon"
    },
    /* 11: Destiny Alley Koi */
    {
      id: "destiny_koi",
      back: [0.98, 0.96, 0.92], flank: [0.96, 0.22, 0.14], belly: [1.00, 0.97, 0.90],
      stripe: [0.98, 0.76, 0.18], fin: [1.00, 0.86, 0.44], iris: [1.00, 0.86, 0.26],
      gloss: 0.95, metal: 0.48, irid: 0.80, len: 1.92, radX: 0.31, radY: 0.40, pattern: "destiny"
    }
  ];

  var THEME_LOOKUP = {};
  (function () {
    for (var i = 0; i < FISH_PALETTES.length; i++) {
      THEME_LOOKUP[FISH_PALETTES[i].id] = i;
    }
    THEME_LOOKUP["mackerel"] = 0;
    THEME_LOOKUP["silver"] = 0;
    THEME_LOOKUP["loach"] = 1;
    THEME_LOOKUP["carp"] = 2;
    THEME_LOOKUP["gold"] = 2;
    THEME_LOOKUP["puffer"] = 3;
    THEME_LOOKUP["rainbow"] = 4;
    THEME_LOOKUP["rainbow_dance"] = 4;
    THEME_LOOKUP["dance"] = 4;
    THEME_LOOKUP["bass"] = 5;
    THEME_LOOKUP["hairtail"] = 6;
    THEME_LOOKUP["grouper"] = 7;
    THEME_LOOKUP["mantis"] = 8;
    THEME_LOOKUP["armored_carp"] = 8;
    THEME_LOOKUP["armor"] = 8;
    THEME_LOOKUP["spicy"] = 9;
    THEME_LOOKUP["chili_koi"] = 9;
    THEME_LOOKUP["mandarin"] = 10;
    THEME_LOOKUP["mandarin_actor"] = 10;
    THEME_LOOKUP["chameleon"] = 10;
    THEME_LOOKUP["koi"] = 11;
  })();

  /* --- 8 Kitchen Cleaver Models --- */
  var KNIFE_STYLES = {
    iron_cleaver:   { len: 1.66, height: 0.76, thick: 0.044, spine: [0.24, 0.28, 0.34], blade: [0.76, 0.81, 0.86], edge: [0.96, 0.98, 1.00], bolster: [0.86, 0.70, 0.30], handle: [0.34, 0.17, 0.09], rings: 0, twin: false, glow: 0.0, bamboo: false },
    heavy_bone:     { len: 1.80, height: 0.94, thick: 0.068, spine: [0.18, 0.20, 0.24], blade: [0.64, 0.68, 0.74], edge: [0.94, 0.96, 1.00], bolster: [0.74, 0.74, 0.78], handle: [0.24, 0.12, 0.07], rings: 0, twin: false, glow: 0.0, bamboo: false },
    sashimi_willow: { len: 1.96, height: 0.42, thick: 0.030, spine: [0.72, 0.78, 0.86], blade: [0.88, 0.92, 0.97], edge: [1.00, 1.00, 1.00], bolster: [0.16, 0.16, 0.20], handle: [0.86, 0.73, 0.52], rings: 0, twin: false, glow: 0.0, bamboo: false },
    nine_ring:      { len: 1.82, height: 0.84, thick: 0.052, spine: [0.24, 0.26, 0.32], blade: [0.76, 0.80, 0.86], edge: [0.98, 0.99, 1.00], bolster: [0.92, 0.74, 0.28], handle: [0.46, 0.14, 0.12], rings: 6, twin: false, glow: 0.0, bamboo: false },
    garlic_smasher: { len: 1.54, height: 0.92, thick: 0.062, spine: [0.20, 0.22, 0.26], blade: [0.60, 0.64, 0.70], edge: [0.90, 0.94, 0.98], bolster: [0.86, 0.52, 0.26], handle: [0.34, 0.20, 0.12], rings: 0, twin: false, glow: 0.0, bamboo: false },
    twin_shears:    { len: 1.60, height: 0.54, thick: 0.040, spine: [0.44, 0.48, 0.54], blade: [0.84, 0.88, 0.92], edge: [0.98, 0.99, 1.00], bolster: [0.88, 0.72, 0.34], handle: [0.76, 0.16, 0.14], rings: 0, twin: true,  glow: 0.0, bamboo: false },
    bamboo_heart:   { len: 1.64, height: 0.66, thick: 0.056, spine: [0.36, 0.54, 0.28], blade: [0.66, 0.78, 0.46], edge: [0.88, 0.88, 0.66], bolster: [0.82, 0.22, 0.18], handle: [0.48, 0.62, 0.32], rings: 0, twin: false, glow: 0.0, bamboo: true  },
    wok_spatula:    { len: 1.70, height: 0.72, thick: 0.048, spine: [0.18, 0.16, 0.18], blade: [0.36, 0.30, 0.30], edge: [1.00, 0.44, 0.12], bolster: [0.84, 0.54, 0.22], handle: [0.38, 0.22, 0.12], rings: 0, twin: false, glow: 0.85, bamboo: false }
  };

  /* --- Matrix Math (Column-Major Float32Array[16]) --- */
  function mat4Create() { return new Float32Array(16); }

  function mat4Perspective(out, fovy, aspect, near, far) {
    var f = 1.0 / Math.tan(fovy * 0.5);
    var nf = 1.0 / (near - far);
    out[0] = f / aspect; out[1] = 0; out[2] = 0; out[3] = 0;
    out[4] = 0; out[5] = f; out[6] = 0; out[7] = 0;
    out[8] = 0; out[9] = 0; out[10] = (far + near) * nf; out[11] = -1;
    out[12] = 0; out[13] = 0; out[14] = (2 * far * near) * nf; out[15] = 0;
    return out;
  }

  function mat4LookAt(out, ex, ey, ez, cx, cy, cz, ux, uy, uz) {
    var zx = ex - cx, zy = ey - cy, zz = ez - cz;
    var len = Math.sqrt(zx * zx + zy * zy + zz * zz);
    if (len < 1e-6) { zz = 1; len = 1; }
    zx /= len; zy /= len; zz /= len;
    var xx = uy * zz - uz * zy;
    var xy = uz * zx - ux * zz;
    var xz = ux * zy - uy * zx;
    len = Math.sqrt(xx * xx + xy * xy + xz * xz);
    if (len < 1e-6) { xx = 1; xy = 0; xz = 0; len = 1; }
    xx /= len; xy /= len; xz /= len;
    var yx = zy * xz - zz * xy;
    var yy = zz * xx - zx * xz;
    var yz = zx * xy - zy * xx;
    out[0] = xx; out[1] = yx; out[2] = zx; out[3] = 0;
    out[4] = xy; out[5] = yy; out[6] = zy; out[7] = 0;
    out[8] = xz; out[9] = yz; out[10] = zz; out[11] = 0;
    out[12] = -(xx * ex + xy * ey + xz * ez);
    out[13] = -(yx * ex + yy * ey + yz * ez);
    out[14] = -(zx * ex + zy * ey + zz * ez);
    out[15] = 1;
    return out;
  }

  function mat4Multiply(out, a, b) {
    for (var col = 0; col < 4; col++) {
      var b0 = b[col * 4], b1 = b[col * 4 + 1], b2 = b[col * 4 + 2], b3 = b[col * 4 + 3];
      out[col * 4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[col * 4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[col * 4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[col * 4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
    return out;
  }

  function mat4Invert(out, a) {
    var a00 = a[0], a01 = a[1], a02 = a[2], a03 = a[3];
    var a10 = a[4], a11 = a[5], a12 = a[6], a13 = a[7];
    var a20 = a[8], a21 = a[9], a22 = a[10], a23 = a[11];
    var a30 = a[12], a31 = a[13], a32 = a[14], a33 = a[15];

    var b00 = a00 * a11 - a01 * a10;
    var b01 = a00 * a12 - a02 * a10;
    var b02 = a00 * a13 - a03 * a10;
    var b03 = a01 * a12 - a02 * a11;
    var b04 = a01 * a13 - a03 * a11;
    var b05 = a02 * a13 - a03 * a12;
    var b06 = a20 * a31 - a21 * a30;
    var b07 = a20 * a32 - a22 * a30;
    var b08 = a20 * a33 - a23 * a30;
    var b09 = a21 * a32 - a22 * a31;
    var b10 = a21 * a33 - a23 * a31;
    var b11 = a22 * a33 - a23 * a32;

    var det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
    if (Math.abs(det) < 1e-8) return false;
    det = 1.0 / det;

    out[0]  = (a11 * b11 - a12 * b10 + a13 * b09) * det;
    out[1]  = (a02 * b10 - a01 * b11 - a03 * b09) * det;
    out[2]  = (a31 * b05 - a32 * b04 + a33 * b03) * det;
    out[3]  = (a22 * b04 - a21 * b05 - a23 * b03) * det;
    out[4]  = (a12 * b08 - a10 * b11 - a13 * b07) * det;
    out[5]  = (a00 * b11 - a02 * b08 + a03 * b07) * det;
    out[6]  = (a32 * b02 - a30 * b05 - a33 * b01) * det;
    out[7]  = (a20 * b05 - a22 * b02 + a23 * b01) * det;
    out[8]  = (a10 * b10 - a11 * b08 + a13 * b06) * det;
    out[9]  = (a01 * b08 - a00 * b10 - a03 * b06) * det;
    out[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
    out[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
    out[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
    out[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
    out[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
    out[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
    return true;
  }

  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  function hash2(x, y) {
    var s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }

  function smoothNoise1D(x) {
    var i = Math.floor(x);
    var f = x - i;
    var u = f * f * (3 - 2 * f);
    return lerp(hash2(i, 1.37), hash2(i + 1, 1.37), u);
  }

  function hslToRgb(h, s, l, out) {
    h = ((h % 1) + 1) % 1;
    var c = (1 - Math.abs(2 * l - 1)) * s;
    var x = c * (1 - Math.abs((h * 6) % 2 - 1));
    var m = l - c * 0.5;
    var r = 0, g = 0, b = 0;
    var sector = Math.floor(h * 6);
    if (sector === 0) { r = c; g = x; b = 0; }
    else if (sector === 1) { r = x; g = c; b = 0; }
    else if (sector === 2) { r = 0; g = c; b = x; }
    else if (sector === 3) { r = 0; g = x; b = c; }
    else if (sector === 4) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }
    out[0] = r + m; out[1] = g + m; out[2] = b + m;
    return out;
  }

  function rgbCss(c, alpha) {
    var r = Math.floor(clamp(c[0], 0, 1) * 255);
    var g = Math.floor(clamp(c[1], 0, 1) * 255);
    var b = Math.floor(clamp(c[2], 0, 1) * 255);
    if (alpha !== undefined && alpha < 0.999) {
      return "rgba(" + r + "," + g + "," + b + "," + alpha.toFixed(3) + ")";
    }
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  function resolveFishPalette(fish) {
    if (!fish) return FISH_PALETTES[0];
    if (typeof fish.stageId === "string" && THEME_LOOKUP[fish.stageId] !== undefined) {
      return FISH_PALETTES[THEME_LOOKUP[fish.stageId]];
    }
    if (typeof fish.colorTheme === "string" && THEME_LOOKUP[fish.colorTheme] !== undefined) {
      return FISH_PALETTES[THEME_LOOKUP[fish.colorTheme]];
    }
    if (typeof fish.id === "string" && THEME_LOOKUP[fish.id] !== undefined) {
      return FISH_PALETTES[THEME_LOOKUP[fish.id]];
    }
    var idx = typeof fish.stageIndex === "number" ? fish.stageIndex : (typeof fish.fishIndex === "number" ? fish.fishIndex : 0);
    idx = ((Math.floor(idx) % FISH_PALETTES.length) + FISH_PALETTES.length) % FISH_PALETTES.length;
    return FISH_PALETTES[idx];
  }

  function resolveFishSpeech(fish) {
    if (!fish || fish.isDecoy) return "";
    if (fish.speechText) return fish.speechText;
    if (fish.quipEvent && fish.quipEvent.ttl > 0 && typeof window !== "undefined" && window.DFCLocale && window.DFCLocale.FISHES) {
      var fEntry = window.DFCLocale.FISHES[fish.stageIndex || 0];
      if (fEntry && fEntry.quips && fEntry.quips[fish.quipEvent.kind]) {
        var arr = fEntry.quips[fish.quipEvent.kind];
        if (arr && arr.length) return arr[(fish.quipEvent.index || 0) % arr.length];
      }
    }
    if (fish.state === "taunt_dance" || fish.prop === "flamenco") return "Music! ♪";
    return "";
  }

  /* ============================================================================
   * Persistent Procedural Surface & Texture Atlas (Allocated ONCE at init!)
   * ============================================================================ */
  function createSurfaceBank() {
    var hasDoc = typeof document !== "undefined" && document.createElement;
    function mkCanvas(w, h) {
      if (!hasDoc) return null;
      var c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return c;
    }

    var boardBase = mkCanvas(1024, 1024);
    var boardWing = mkCanvas(512, 1024);
    var boardGouge = mkCanvas(1024, 1024);
    var boardLive = mkCanvas(1024, 1024);
    var scaleCanvas = mkCanvas(1024, 512);
    var filletCanvas = mkCanvas(512, 512);
    var tileCanvas = mkCanvas(512, 512);
    var bubbleCanvas = mkCanvas(512, 128);

    var bank = {
      boardBase: boardBase,
      boardWing: boardWing,
      boardGouge: boardGouge,
      boardLive: boardLive,
      scaleCanvas: scaleCanvas,
      filletCanvas: filletCanvas,
      tileCanvas: tileCanvas,
      bubbleCanvas: bubbleCanvas,
      currentBoardId: "",
      drawnGougeCount: 0,
      lastGougeVersion: -1,
      lastStainVersion: -1,
      lastStainSig: "",
      lastBubbleText: "",
      boardDirty: true,
      wingDirty: true,
      bubbleDirty: false
    };

    /* 1. Bake Slate-Teal Glazed Ceramic Kitchen Tiles ONCE */
    if (tileCanvas) {
      var tctx = tileCanvas.getContext("2d");
      tctx.fillStyle = "#4d6466";
      tctx.fillRect(0, 0, 512, 512);
      var cells = 4, cw = 512 / cells;
      for (var ty = 0; ty < cells; ty++) {
        for (var tx = 0; tx < cells; tx++) {
          var v = (hash2(tx * 3.1, ty * 7.3) - 0.5) * 12;
          var r = Math.floor(112 + v), g = Math.floor(142 + v), b = Math.floor(142 + v);
          var x0 = tx * cw + 3, y0 = ty * cw + 3, sz = cw - 6;
          var grad = tctx.createLinearGradient(x0, y0, x0 + sz, y0 + sz);
          grad.addColorStop(0, "rgb(" + (r + 14) + "," + (g + 16) + "," + (b + 15) + ")");
          grad.addColorStop(0.55, "rgb(" + r + "," + g + "," + b + ")");
          grad.addColorStop(1, "rgb(" + (r - 12) + "," + (g - 12) + "," + (b - 10) + ")");
          tctx.fillStyle = grad;
          tctx.fillRect(x0, y0, sz, sz);
          tctx.strokeStyle = "rgba(225,244,242,0.22)";
          tctx.lineWidth = 2;
          tctx.strokeRect(x0 + 1, y0 + 1, sz - 2, sz - 2);
        }
      }
    }

    /* 2. Bake 1024x512 High-Craft Wet Overlapping Fish Scale + Lateral Line Texture ONCE */
    if (scaleCanvas) {
      var sctx = scaleCanvas.getContext("2d");
      sctx.fillStyle = "#dadada";
      sctx.fillRect(0, 0, 1024, 512);
      var cols = 42, rows = 22;
      var sw = 1024 / cols, sh = 512 / rows;
      for (var sr = -1; sr <= rows; sr++) {
        for (var sc = -1; sc <= cols; sc++) {
          var cx = (sc + (sr % 2 === 0 ? 0 : 0.5)) * sw;
          var cy = sr * sh;
          var rad = sw * 0.66;
          var sg = sctx.createRadialGradient(cx - rad * 0.22, cy - rad * 0.16, rad * 0.06, cx, cy, rad);
          sg.addColorStop(0, "#ffffff");
          sg.addColorStop(0.52, "#e8e8e8");
          sg.addColorStop(0.84, "#aaaaaa");
          sg.addColorStop(1, "#727272");
          sctx.fillStyle = sg;
          sctx.beginPath();
          sctx.arc(cx, cy, rad, 0, TWO_PI);
          sctx.fill();
          /* Delicate wet scale rim specular crescent */
          sctx.strokeStyle = "rgba(255,255,255,0.52)";
          sctx.lineWidth = 1.4;
          sctx.beginPath();
          sctx.arc(cx, cy, rad * 0.86, -0.85, 0.85);
          sctx.stroke();
        }
      }
      /* Subtle pearlescent lateral shimmer line */
      var lg = sctx.createLinearGradient(0, 236, 0, 276);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, "rgba(255,255,255,0.34)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      sctx.fillStyle = lg;
      sctx.fillRect(0, 236, 1024, 40);
    }

    /* 3. Bake Authentic 512x512 Oval Herringbone Raw Fish-Flesh Cross-Section ONCE (ZERO wood log rings!) */
    if (filletCanvas) {
      var fctx = filletCanvas.getContext("2d");
      fctx.clearRect(0, 0, 512, 512);
      var cxF = 256, cyF = 256, rxF = 186, ryF = 238;

      /* Clip to authentic oval fish steak cross-section */
      fctx.save();
      fctx.beginPath();
      fctx.ellipse(cxF, cyF, rxF, ryF, 0, 0, TWO_PI);
      fctx.clip();

      /* Pale creamy-ivory to soft blush-pink raw fish flesh gradient */
      var fg = fctx.createRadialGradient(cxF - 18, cyF - 22, 16, cxF, cyF, 240);
      fg.addColorStop(0, "#fbf4ea");
      fg.addColorStop(0.48, "#f5e7d6");
      fg.addColorStop(0.82, "#ebd5be");
      fg.addColorStop(1.0, "#cfaea0");
      fctx.fillStyle = fg;
      fctx.fillRect(0, 0, 512, 512);

      /* Subtle rosy-pink lateral bloodline muscle wedge on left & right edges */
      for (var side = -1; side <= 1; side += 2) {
        var bg = fctx.createRadialGradient(cxF + side * (rxF - 24), cyF, 6, cxF + side * (rxF - 24), cyF, 66);
        bg.addColorStop(0, "rgba(182,110,98,0.42)");
        bg.addColorStop(0.6, "rgba(204,136,118,0.18)");
        bg.addColorStop(1, "rgba(204,136,118,0)");
        fctx.fillStyle = bg;
        fctx.beginPath();
        fctx.arc(cxF + side * (rxF - 24), cyF, 66, 0, TWO_PI);
        fctx.fill();
      }

      /* Authentic herringbone / chevron W-shaped myomere fish-flesh striations (like tr_12.jpg!) */
      for (var band = 1; band <= 8; band++) {
        var scR = band / 8.5;
        fctx.strokeStyle = band % 2 === 0 ? "rgba(210,176,144,0.62)" : "rgba(255,252,246,0.88)";
        fctx.lineWidth = band % 2 === 0 ? 7.5 : 5.0;
        fctx.beginPath();
        for (var a = 0; a <= 64; a++) {
          var th = (a / 64) * TWO_PI;
          /* Authentic figure-8 pinched W-myomere waves along left/right flanks */
          var pinch = 1.0 - 0.14 * Math.pow(Math.cos(th), 2) + 0.06 * Math.sin(th * 4.0);
          var px = cxF + Math.cos(th) * rxF * scR * pinch;
          var py = cyF + Math.sin(th) * ryF * scR * (1.0 + 0.04 * Math.cos(th * 2.0));
          if (a === 0) fctx.moveTo(px, py); else fctx.lineTo(px, py);
        }
        fctx.closePath();
        fctx.stroke();
      }

      /* Vertical dorsal-ventral septum & horizontal lateral septum */
      fctx.strokeStyle = "rgba(196,154,126,0.45)";
      fctx.lineWidth = 4.5;
      fctx.beginPath();
      fctx.moveTo(cxF, cyF - ryF + 20);
      fctx.lineTo(cxF, cyF + ryF - 20);
      fctx.moveTo(cxF - rxF + 18, cyF);
      fctx.lineTo(cxF + rxF - 18, cyF);
      fctx.stroke();

      /* Spine vertebra pearl & delicate rib cavity arch */
      fctx.fillStyle = "#f2e8da";
      fctx.beginPath();
      fctx.arc(cxF, cyF - 18, 17, 0, TWO_PI);
      fctx.fill();
      fctx.strokeStyle = "#bda28a";
      fctx.lineWidth = 3.5;
      fctx.stroke();
      fctx.fillStyle = "#c9857d";
      fctx.beginPath();
      fctx.arc(cxF, cyF - 18, 6.5, 0, TWO_PI);
      fctx.fill();

      /* Lower belly cavity tiny crescent */
      fctx.strokeStyle = "rgba(164,116,102,0.55)";
      fctx.lineWidth = 5;
      fctx.beginPath();
      fctx.arc(cxF, cyF + 56, 36, 0.35, PI - 0.35);
      fctx.stroke();
      fctx.restore();

      /* Thin gleaming metallic blue-silver scaled skin outline */
      fctx.strokeStyle = "#4d6d82";
      fctx.lineWidth = 10;
      fctx.beginPath();
      fctx.ellipse(cxF, cyF, rxF - 4, ryF - 4, 0, 0, TWO_PI);
      fctx.stroke();
      fctx.strokeStyle = "rgba(232,244,252,0.65)";
      fctx.lineWidth = 3;
      fctx.beginPath();
      fctx.ellipse(cxF, cyF, rxF - 10, ryF - 10, 0, 0, TWO_PI);
      fctx.stroke();
    }

    return bank;
  }

  /* --- Helper: Paint Tight High-Frequency Fibrous Hardwood / Theme onto Target Canvas --- */
  function renderBoardPattern(ctx, W, H, bid, isWing) {
    ctx.clearRect(0, 0, W, H);

    if (bid === "bluestone_slab") {
      var bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, "#4e5e68");
      bg.addColorStop(0.5, "#42505a");
      bg.addColorStop(1, "#333f48");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      for (var sy = 0; sy < H; sy += 3) {
        var sa = 0.025 + hash2(sy, 1.7) * 0.045;
        ctx.fillStyle = sy % 6 === 0 ? "rgba(186,210,222," + sa.toFixed(3) + ")" : "rgba(18,26,32," + sa.toFixed(3) + ")";
        ctx.fillRect(0, sy, W, 2);
      }
      for (var sp = 0; sp < (isWing ? 450 : 1100); sp++) {
        var sx = hash2(sp, 3.1) * W, sy2 = hash2(sp, 9.7) * H;
        var sr = 1 + hash2(sp, 13.3) * 2.4;
        ctx.fillStyle = sp % 3 === 0 ? "rgba(214,234,242,0.14)" : "rgba(18,26,32,0.22)";
        ctx.fillRect(sx, sy2, sr, sr);
      }
      if (!isWing) {
        ctx.strokeStyle = "rgba(16,22,28,0.50)";
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 28, W - 56, H - 56);
      }
    } else if (bid === "iron_hoop_stump") {
      var sg = ctx.createRadialGradient(W * 0.5, H * 0.5, 24, W * 0.5, H * 0.5, Math.max(W, H) * 0.62);
      sg.addColorStop(0, "#d49852");
      sg.addColorStop(0.55, "#b47334");
      sg.addColorStop(0.9, "#884e20");
      sg.addColorStop(1, "#5c3012");
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, W, H);
      for (var cr = 14; cr < Math.max(W, H) * 0.68; cr += 10) {
        ctx.strokeStyle = cr % 20 === 0 ? "rgba(74,36,12,0.30)" : "rgba(244,198,132,0.18)";
        ctx.lineWidth = 1.8 + hash2(cr, 2.2) * 2.4;
        ctx.beginPath();
        for (var k = 0; k <= 72; k++) {
          var ang = (k / 72) * TWO_PI;
          var wob = Math.sin(ang * 5 + cr * 0.04) * 5 + Math.cos(ang * 3 - cr * 0.03) * 4;
          var px = W * 0.5 + Math.cos(ang) * (cr + wob);
          var py = H * 0.5 + Math.sin(ang) * (cr + wob);
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    } else if (bid === "bamboo_drain") {
      var bbg = ctx.createLinearGradient(0, 0, 0, H);
      bbg.addColorStop(0, "#d2a252");
      bbg.addColorStop(0.5, "#c49040");
      bbg.addColorStop(1, "#aa7830");
      ctx.fillStyle = bbg;
      ctx.fillRect(0, 0, W, H);
      var strips = 18, sh = H / strips;
      for (var si = 0; si < strips; si++) {
        var y0 = si * sh;
        var shade = (hash2(si, 4.3) - 0.5) * 18;
        ctx.fillStyle = "rgb(" + Math.floor(204 + shade) + "," + Math.floor(154 + shade * 0.8) + "," + Math.floor(76 + shade * 0.5) + ")";
        ctx.fillRect(0, y0, W, sh - 1.5);
        for (var fb = 0; fb < 16; fb++) {
          ctx.fillStyle = fb % 2 === 0 ? "rgba(112,68,20,0.12)" : "rgba(255,232,174,0.12)";
          ctx.fillRect(0, y0 + fb * (sh / 16), W, 1.2);
        }
        var nx = (0.15 + hash2(si, 9.1) * 0.70) * W;
        ctx.fillStyle = "rgba(110,64,18,0.34)";
        ctx.fillRect(nx, y0, 6, sh);
        ctx.fillStyle = "rgba(86,52,18,0.40)";
        ctx.fillRect(0, y0 + sh - 1.5, W, 1.5);
      }
    } else {
      /* DEFAULT: Authentic Tight High-Frequency Horizontal Aged Camphor-Wood Grain (Matches t_001/t_122!) */
      var wg = ctx.createLinearGradient(0, 0, 0, H);
      wg.addColorStop(0, "#a95c24");
      wg.addColorStop(0.24, "#be6f30");
      wg.addColorStop(0.55, "#b6682a");
      wg.addColorStop(0.84, "#a65922");
      wg.addColorStop(1, "#8d4618");
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, W, H);

      /* Dense 1.5px horizontal fibrous hardwood strata (ZERO big cartoon wavy stripes!) */
      for (var row = 0; row < H; row += 1.5) {
        var fLow = smoothNoise1D(row * 0.032) - 0.5;
        var fMid = smoothNoise1D(row * 0.14 + 31.4) - 0.5;
        var fHigh = hash2(row, 4.91) - 0.5;
        var val = fLow * 0.52 + fMid * 0.34 + fHigh * 0.14;
        if (val > 0) {
          ctx.fillStyle = "rgba(244,188,116," + clamp(val * 0.42, 0.01, 0.24).toFixed(3) + ")";
        } else {
          ctx.fillStyle = "rgba(62,24,7," + clamp(-val * 0.62, 0.01, 0.34).toFixed(3) + ")";
        }
        ctx.fillRect(0, row, W, 1.8);
      }

      /* Fine horizontal mineral-pore dashes & subtle tight wood fibers */
      var poreCount = isWing ? 420 : 920;
      for (var p = 0; p < poreCount; p++) {
        var py = hash2(p, 2.31) * H;
        var px = hash2(p, 7.83) * W;
        var plen = 36 + hash2(p, 11.7) * 190;
        var dark = p % 4 !== 0;
        ctx.fillStyle = dark
          ? "rgba(56,20,6," + (0.14 + hash2(p, 5.5) * 0.20).toFixed(3) + ")"
          : "rgba(252,204,138," + (0.08 + hash2(p, 8.2) * 0.12).toFixed(3) + ")";
        ctx.fillRect(px, py, plen, 1.1 + (p % 2) * 0.7);
      }

      /* Subtle long organic plank cathedral bands (very low vertical amplitude <= 4px) */
      for (var st = 0; st < 48; st++) {
        var baseY = (st / 48) * H;
        var amp = 1.2 + hash2(st, 2.7) * 2.6;
        var ph = hash2(st, 11.1) * TWO_PI;
        ctx.strokeStyle = st % 3 === 0 ? "rgba(246,196,128,0.10)" : "rgba(58,22,6,0.16)";
        ctx.lineWidth = 1.0 + hash2(st, 1.9) * 1.4;
        ctx.beginPath();
        for (var gx = 0; gx <= W; gx += 64) {
          var gy = baseY + Math.sin(gx * 0.005 + ph) * amp;
          if (gx === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
        }
        ctx.stroke();
      }
    }

    /* Warm darkened beveled top/bottom edge rim */
    var edgeTop = ctx.createLinearGradient(0, 0, 0, 26);
    edgeTop.addColorStop(0, "rgba(24,10,3,0.48)");
    edgeTop.addColorStop(1, "rgba(24,10,3,0)");
    ctx.fillStyle = edgeTop;
    ctx.fillRect(0, 0, W, 26);

    var edgeBot = ctx.createLinearGradient(0, H - 26, 0, H);
    edgeBot.addColorStop(0, "rgba(24,10,3,0)");
    edgeBot.addColorStop(1, "rgba(24,10,3,0.44)");
    ctx.fillStyle = edgeBot;
    ctx.fillRect(0, H - 26, W, 26);

    if (!isWing) {
      /* Burned-in artisan little fish seal at bottom-left of playable cutting area */
      ctx.save();
      ctx.translate(116, 892);
      ctx.rotate(-0.06);
      ctx.strokeStyle = bid === "bluestone_slab" ? "rgba(210,228,236,0.34)" : "rgba(52,20,7,0.58)";
      ctx.lineWidth = 3.8;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.quadraticCurveTo(-7, -15, 13, -3.5);
      ctx.lineTo(25, -10.5);
      ctx.lineTo(21, 0);
      ctx.lineTo(25, 10.5);
      ctx.lineTo(13, 3.5);
      ctx.quadraticCurveTo(-7, 15, -24, 0);
      ctx.stroke();
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.arc(-13, -1.8, 2.3, 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    }
  }

  function paintBoardBase(bank, boardId) {
    if (!bank.boardBase) return;
    var bid = boardId || "camphor_wood";
    if (bank.currentBoardId === bid) return;
    bank.currentBoardId = bid;

    renderBoardPattern(bank.boardBase.getContext("2d"), 1024, 1024, bid, false);
    if (bank.boardWing) {
      renderBoardPattern(bank.boardWing.getContext("2d"), 512, 1024, bid, true);
    }
    if (bank.boardGouge) {
      bank.boardGouge.getContext("2d").clearRect(0, 0, 1024, 1024);
    }
    bank.drawnGougeCount = 0;
    bank.lastGougeVersion = -1;
    bank.boardDirty = true;
    bank.wingDirty = true;
  }

  /* --- Incrementally carve fine recessed knife kerfs (matching t_122.jpg!) & live stains --- */
  function updateBoardLiveCanvas(bank, boardId, gouges, stains, gougeVer, stainVer) {
    if (!bank.boardLive || !bank.boardBase || !bank.boardGouge) return false;
    var W = 1024, H = 1024;
    var changed = false;

    if (bank.currentBoardId !== (boardId || "camphor_wood")) {
      paintBoardBase(bank, boardId || "camphor_wood");
      changed = true;
    }

    var gList = gouges || [];
    if (gList.length < bank.drawnGougeCount) {
      bank.boardGouge.getContext("2d").clearRect(0, 0, W, H);
      bank.drawnGougeCount = 0;
      changed = true;
    }

    if (gList.length > bank.drawnGougeCount) {
      var gctx = bank.boardGouge.getContext("2d");
      var isStone = bank.currentBoardId === "bluestone_slab";
      for (var i = bank.drawnGougeCount; i < gList.length; i++) {
        var g = gList[i];
        var gx = ((g.x / BOARD_W) + 0.5) * W;
        var gy = ((g.y / BOARD_H) + 0.5) * H;
        var ang = g.angle !== undefined ? g.angle : PI * 0.5;
        var halfLen = ((g.len || 74) / BOARD_H) * H * 0.50;
        /* Crisp recessed wooden chopping-board knife kerf (unmistakable in both normal & fever!) */
        var wid = clamp((g.width || 3.6) * 0.74, 2.1, 4.4);
        var depth = clamp(g.depth || 0.86, 0.38, 1.35);

        gctx.save();
        gctx.translate(gx, gy);
        gctx.rotate(ang);

        /* Warm raw light-wood torn fiber bevel catching overhead light */
        gctx.strokeStyle = isStone
          ? "rgba(226,238,246," + (0.36 * depth).toFixed(3) + ")"
          : "rgba(250,210,152," + (0.48 * depth).toFixed(3) + ")";
        gctx.lineWidth = wid + 1.8;
        gctx.lineCap = "round";
        gctx.beginPath();
        gctx.moveTo(-halfLen, 1.1);
        gctx.lineTo(halfLen, 1.1);
        gctx.stroke();

        /* Deep dark razor kerf trench */
        gctx.strokeStyle = isStone
          ? "rgba(18,26,32," + (0.82 * depth).toFixed(3) + ")"
          : "rgba(32,11,3," + (0.92 * depth).toFixed(3) + ")";
        gctx.lineWidth = wid;
        gctx.beginPath();
        gctx.moveTo(-halfLen, 0);
        gctx.lineTo(halfLen, 0);
        gctx.stroke();

        /* Ultra-fine deep shadow slit */
        gctx.strokeStyle = "rgba(12,4,1,0.96)";
        gctx.lineWidth = Math.max(1.0, wid * 0.46);
        gctx.beginPath();
        gctx.moveTo(-halfLen * 0.95, -0.2);
        gctx.lineTo(halfLen * 0.95, -0.2);
        gctx.stroke();

        /* Delicate tiny curled micro-splinters along the kerf (matching t_122.jpg!) */
        if (!isStone) {
          var chips = 2 + (i % 3);
          for (var c = 0; c < chips; c++) {
            var cx = (hash2(i * 5.3 + c, 1.9) - 0.5) * halfLen * 1.45;
            var cy = (c % 2 === 0 ? 1 : -1) * (wid * 0.8 + hash2(i, c * 4.1) * 4.5);
            var ca = (hash2(i, c * 7.7) - 0.5) * 1.5;
            gctx.save();
            gctx.translate(cx, cy);
            gctx.rotate(ca);
            gctx.fillStyle = c % 2 === 0 ? "rgba(226,176,112,0.88)" : "rgba(112,58,22,0.85)";
            gctx.fillRect(-3.0, -0.8, 6.0, 1.6);
            gctx.restore();
          }
        }
        gctx.restore();
      }
      bank.drawnGougeCount = gList.length;
      changed = true;
    }

    var sList = stains || [];
    if (stainVer !== undefined && stainVer !== bank.lastStainVersion) {
      bank.lastStainVersion = stainVer;
      changed = true;
    }
    var sig = "" + sList.length;
    for (var si = 0; si < sList.length; si++) {
      var st = sList[si];
      var aBucket = Math.floor(clamp((st.ttl !== undefined && st.maxTtl ? st.ttl / st.maxTtl : (st.strength || 1)), 0, 1) * 10);
      sig += "|" + (st.id || si) + ":" + st.type + ":" + Math.floor(st.x) + ":" + Math.floor(st.y) + ":" + aBucket;
    }
    if (sig !== bank.lastStainSig) {
      bank.lastStainSig = sig;
      changed = true;
    }

    if (!changed && !bank.boardDirty) return false;
    bank.boardDirty = false;

    var lctx = bank.boardLive.getContext("2d");
    lctx.clearRect(0, 0, W, H);
    lctx.drawImage(bank.boardBase, 0, 0);
    lctx.drawImage(bank.boardGouge, 0, 0);

    for (var k = 0; k < sList.length; k++) {
      var sn = sList[k];
      var sx = ((sn.x / BOARD_W) + 0.5) * W;
      var sy = ((sn.y / BOARD_H) + 0.5) * H;
      var sr = Math.max(18, ((sn.r || 48) / BOARD_W) * W);
      var fade = sn.ttl !== undefined && sn.maxTtl ? clamp(sn.ttl / Math.min(1.5, sn.maxTtl), 0, 1) : 1.0;
      var str = clamp((sn.strength || 0.85) * fade, 0.05, 1.0);

      if (sn.type === "chili") {
        var csr = sr * 0.52;
        var cg = lctx.createRadialGradient(sx, sy, csr * 0.1, sx, sy, csr);
        cg.addColorStop(0, "rgba(196,24,8," + (0.64 * str).toFixed(3) + ")");
        cg.addColorStop(0.76, "rgba(218,48,12," + (0.44 * str).toFixed(3) + ")");
        cg.addColorStop(1, "rgba(196,28,8,0)");
        lctx.fillStyle = cg;
        lctx.beginPath();
        lctx.ellipse(sx, sy, csr * 1.15, csr * 0.72, hash2(k, 1.3) * 3.1, 0, TWO_PI);
        lctx.fill();
        for (var cs = 0; cs < 8; cs++) {
          var a1 = hash2(k, cs * 3.3) * TWO_PI;
          var d1 = (0.35 + hash2(k * 2.1, cs) * 0.95) * csr;
          lctx.fillStyle = cs % 2 === 0 ? "rgba(255,228,132," + (0.90 * str).toFixed(3) + ")" : "rgba(216,38,12," + (0.72 * str).toFixed(3) + ")";
          lctx.beginPath();
          lctx.arc(sx + Math.cos(a1) * d1, sy + Math.sin(a1) * d1 * 0.78, cs % 2 === 0 ? 2.6 : 4.2, 0, TWO_PI);
          lctx.fill();
        }
      } else if (sn.type === "lemon") {
        var lg = lctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr);
        lg.addColorStop(0, "rgba(255,236,88," + (0.46 * str).toFixed(3) + ")");
        lg.addColorStop(0.68, "rgba(244,214,58," + (0.24 * str).toFixed(3) + ")");
        lg.addColorStop(1, "rgba(244,214,58,0)");
        lctx.fillStyle = lg;
        lctx.beginPath();
        lctx.arc(sx, sy, sr, 0, TWO_PI);
        lctx.fill();
      } else if (sn.type === "salt") {
        for (var sl = 0; sl < 28; sl++) {
          var sa = hash2(k * 7.1, sl * 2.9) * TWO_PI;
          var sd = Math.sqrt(hash2(sl * 4.3, k)) * sr * 0.90;
          var sz = 2.6 + hash2(sl, k * 5.7) * 3.8;
          var px = sx + Math.cos(sa) * sd;
          var py = sy + Math.sin(sa) * sd;
          lctx.fillStyle = "rgba(255,254,250," + (0.90 * str).toFixed(3) + ")";
          lctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
          lctx.fillStyle = "rgba(176,188,200," + (0.45 * str).toFixed(3) + ")";
          lctx.fillRect(px - sz * 0.5, py + sz * 0.25, sz, sz * 0.25);
        }
      } else if (sn.type === "ice") {
        var ig = lctx.createRadialGradient(sx, sy, sr * 0.15, sx, sy, sr);
        ig.addColorStop(0, "rgba(196,244,255," + (0.58 * str).toFixed(3) + ")");
        ig.addColorStop(0.72, "rgba(128,216,248," + (0.34 * str).toFixed(3) + ")");
        ig.addColorStop(1, "rgba(128,216,248,0)");
        lctx.fillStyle = ig;
        lctx.beginPath();
        lctx.arc(sx, sy, sr, 0, TWO_PI);
        lctx.fill();
        lctx.strokeStyle = "rgba(240,252,255," + (0.50 * str).toFixed(3) + ")";
        lctx.lineWidth = 2.0;
        for (var ic = 0; ic < 6; ic++) {
          var ia = (ic / 6) * TWO_PI + 0.3;
          lctx.beginPath();
          lctx.moveTo(sx, sy);
          lctx.lineTo(sx + Math.cos(ia) * sr * 0.68, sy + Math.sin(ia) * sr * 0.68);
          lctx.stroke();
        }
      } else if (sn.type === "soy") {
        var syg = lctx.createRadialGradient(sx, sy, sr * 0.15, sx, sy, sr);
        syg.addColorStop(0, "rgba(38,16,8," + (0.76 * str).toFixed(3) + ")");
        syg.addColorStop(0.75, "rgba(58,24,10," + (0.54 * str).toFixed(3) + ")");
        syg.addColorStop(1, "rgba(58,24,10,0)");
        lctx.fillStyle = syg;
        lctx.beginPath();
        lctx.arc(sx, sy, sr, 0, TWO_PI);
        lctx.fill();
        lctx.strokeStyle = "rgba(255,232,198," + (0.34 * str).toFixed(3) + ")";
        lctx.lineWidth = 2.6;
        lctx.beginPath();
        lctx.arc(sx - sr * 0.14, sy - sr * 0.14, sr * 0.46, -2.4, -0.8);
        lctx.stroke();
        for (var ss = 0; ss < 5; ss++) {
          var ssa = hash2(k + 3, ss * 6.1) * TWO_PI;
          var ssd = hash2(ss, k + 9) * sr * 0.48;
          lctx.fillStyle = "rgba(246,232,196," + (0.85 * str).toFixed(3) + ")";
          lctx.beginPath();
          lctx.ellipse(sx + Math.cos(ssa) * ssd, sy + Math.sin(ssa) * ssd, 3.8, 1.8, ssa, 0, TWO_PI);
          lctx.fill();
        }
      } else if (sn.type === "water") {
        var wg2 = lctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr);
        wg2.addColorStop(0, "rgba(208,240,255," + (0.36 * str).toFixed(3) + ")");
        wg2.addColorStop(0.7, "rgba(156,216,246," + (0.18 * str).toFixed(3) + ")");
        wg2.addColorStop(1, "rgba(156,216,246,0)");
        lctx.fillStyle = wg2;
        lctx.beginPath();
        lctx.arc(sx, sy, sr, 0, TWO_PI);
        lctx.fill();
      } else if (sn.type === "tomato") {
        /* Crisp wet crimson tomato juice puddle & scattered seeds (no oversized airbrush fog) */
        var tsr = sr * 0.50;
        var tg = lctx.createRadialGradient(sx, sy, tsr * 0.1, sx, sy, tsr);
        tg.addColorStop(0, "rgba(208,28,20," + (0.62 * str).toFixed(3) + ")");
        tg.addColorStop(0.74, "rgba(226,48,32," + (0.42 * str).toFixed(3) + ")");
        tg.addColorStop(1, "rgba(212,30,20,0)");
        lctx.fillStyle = tg;
        lctx.beginPath();
        lctx.ellipse(sx, sy, tsr * 1.18, tsr * 0.72, hash2(k, 2.7) * 3.1, 0, TWO_PI);
        lctx.fill();
        /* Glossy specular rim on wet puddle + scattered droplets & golden seeds */
        lctx.strokeStyle = "rgba(255,228,214," + (0.34 * str).toFixed(3) + ")";
        lctx.lineWidth = 2.0;
        lctx.beginPath();
        lctx.arc(sx - tsr * 0.16, sy - tsr * 0.12, tsr * 0.42, -2.3, -0.9);
        lctx.stroke();
        for (var ts = 0; ts < 10; ts++) {
          var ta = hash2(k * 3.1, ts * 4.7) * TWO_PI;
          var td = (0.32 + hash2(ts * 2.3, k + 1) * 1.05) * tsr;
          lctx.fillStyle = ts % 3 === 0 ? "rgba(255,242,168," + (0.92 * str).toFixed(3) + ")" : "rgba(222,38,24," + (0.76 * str).toFixed(3) + ")";
          lctx.beginPath();
          lctx.ellipse(sx + Math.cos(ta) * td, sy + Math.sin(ta) * td * 0.78, ts % 3 === 0 ? 2.8 : 4.6, ts % 3 === 0 ? 1.6 : 2.9, ta, 0, TWO_PI);
          lctx.fill();
        }
      } else if (sn.type === "scallion") {
        /* Freshly chopped emerald-and-white scallion confetti scattered naturally on wood (撒葱花!) */
        var scR = sr * 0.96;
        for (var sf = 0; sf < 26; sf++) {
          var sfa = hash2(k * 5.7, sf * 3.1) * TWO_PI;
          var sfd = Math.sqrt(hash2(sf * 2.9, k * 4.3)) * scR * 1.12;
          var sfx = sx + Math.cos(sfa) * sfd;
          var sfy = sy + Math.sin(sfa) * sfd * 0.78;
          var sfr = 2.6 + hash2(sf, k * 7.1) * 3.2;
          lctx.save();
          lctx.translate(sfx, sfy);
          lctx.rotate(sfa);
          if (sf % 3 === 0) {
            /* Delicate hollow oval cut scallion ring (thin green wall + ivory inner rim, wood shows through center!) */
            lctx.strokeStyle = "rgba(42,174,40," + (0.94 * str).toFixed(3) + ")";
            lctx.lineWidth = Math.max(1.5, sfr * 0.42);
            lctx.beginPath();
            lctx.ellipse(0, 0, sfr * 1.15, sfr * 0.78, 0, 0, TWO_PI);
            lctx.stroke();
            lctx.strokeStyle = "rgba(232,248,202," + (0.72 * str).toFixed(3) + ")";
            lctx.lineWidth = Math.max(0.8, sfr * 0.20);
            lctx.beginPath();
            lctx.ellipse(0, 0, sfr * 0.78, sfr * 0.48, 0, 0, TWO_PI);
            lctx.stroke();
          } else {
            /* Crisp diced emerald & pale-green minced scallion bits (real 葱花 shreds!) */
            lctx.fillStyle = sf % 2 === 0
              ? "rgba(46,184,44," + (0.94 * str).toFixed(3) + ")"
              : "rgba(96,214,72," + (0.92 * str).toFixed(3) + ")";
            lctx.beginPath();
            lctx.roundRect ? lctx.roundRect(-sfr * 1.2, -sfr * 0.46, sfr * 2.4, sfr * 0.92, sfr * 0.35) : lctx.rect(-sfr * 1.2, -sfr * 0.46, sfr * 2.4, sfr * 0.92);
            lctx.fill();
            lctx.fillStyle = "rgba(236,250,214," + (0.76 * str).toFixed(3) + ")";
            lctx.fillRect(-sfr * 0.55, -sfr * 0.20, sfr * 1.1, sfr * 0.40);
          }
          lctx.restore();
        }
      } else if (sn.type === "aroma_fog") {
        var ag = lctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr * 1.15);
        ag.addColorStop(0, "rgba(255,222,162," + (0.34 * str).toFixed(3) + ")");
        ag.addColorStop(0.65, "rgba(244,174,94," + (0.16 * str).toFixed(3) + ")");
        ag.addColorStop(1, "rgba(244,174,94,0)");
        lctx.fillStyle = ag;
        lctx.beginPath();
        lctx.arc(sx, sy, sr * 1.15, 0, TWO_PI);
        lctx.fill();
      }
    }
    return true;
  }

  /* --- Render Comic Parchment Speech Bubble onto Reused bubbleCanvas --- */
  function paintSpeechBubble(bank, text, isMusic) {
    if (!bank.bubbleCanvas || !text) return false;
    var key = (isMusic ? "M:" : "T:") + text;
    if (bank.lastBubbleText === key) return false;
    bank.lastBubbleText = key;

    var ctx = bank.bubbleCanvas.getContext("2d");
    var W = 512, H = 128;
    ctx.clearRect(0, 0, W, H);

    var x = 18, y = 14, bw = W - 36, bh = 84, rad = 36;
    ctx.fillStyle = isMusic ? "#f8ead0" : "#fff7e6";
    ctx.strokeStyle = isMusic ? "#8c5b2c" : "#6c3f1e";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + bw - rad, y);
    ctx.quadraticCurveTo(x + bw, y, x + bw, y + rad);
    ctx.lineTo(x + bw, y + bh - rad);
    ctx.quadraticCurveTo(x + bw, y + bh, x + bw - rad, y + bh);
    ctx.lineTo(x + bw * 0.66, y + bh);
    ctx.lineTo(x + bw * 0.58, y + bh + 22);
    ctx.lineTo(x + bw * 0.50, y + bh);
    ctx.lineTo(x + rad, y + bh);
    ctx.quadraticCurveTo(x, y + bh, x, y + bh - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,0.68)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x + rad, y + 7);
    ctx.lineTo(x + bw - rad, y + 7);
    ctx.stroke();

    var fontSize = text.length > 14 ? 30 : (text.length > 9 ? 36 : 44);
    ctx.font = "900 " + fontSize + "px 'PingFang SC','Noto Sans SC','Helvetica Neue',Arial,sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isMusic ? "#c84624" : "#3a2010";
    ctx.fillText(text, W * 0.5, y + bh * 0.52, bw - 36);

    bank.bubbleDirty = true;
    return true;
  }

  /* ============================================================================
   * Pooled Zero-GC Particle & Juice Engine (Crisp droplets, fine wood shavings!)
   * ============================================================================ */
  function createParticlePool() {
    var items = [];
    for (var i = 0; i < MAX_PARTICLES; i++) {
      items.push({
        active: false, kind: "chip",
        x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
        rx: 0, ry: 0, rz: 0, vrx: 0, vry: 0, vrz: 0,
        size: 0.05, life: 0, maxLife: 0.5,
        r: 1, g: 1, b: 1, a: 1, grav: 9.8
      });
    }
    var cursor = 0;
    var steamTimer = 0;
    var lastGougeSeen = 0;
    var lastFilletSeen = 0;
    var processedFxIds = {};
    var processedFxCount = 0;

    function alloc() {
      for (var tries = 0; tries < MAX_PARTICLES; tries++) {
        var idx = (cursor + tries) % MAX_PARTICLES;
        if (!items[idx].active) {
          cursor = (idx + 1) % MAX_PARTICLES;
          return items[idx];
        }
      }
      var p = items[cursor];
      cursor = (cursor + 1) % MAX_PARTICLES;
      return p;
    }

    function spawn(kind, wx, wy, wz, vx, vy, vz, size, maxLife, r, g, b, a, grav) {
      var p = alloc();
      p.active = true;
      p.kind = kind;
      p.x = wx; p.y = wy; p.z = wz;
      p.vx = vx; p.vy = vy; p.vz = vz;
      p.rx = Math.random() * TWO_PI;
      p.ry = Math.random() * TWO_PI;
      p.rz = Math.random() * TWO_PI;
      p.vrx = (Math.random() - 0.5) * 16;
      p.vry = (Math.random() - 0.5) * 16;
      p.vrz = (Math.random() - 0.5) * 16;
      p.size = size;
      p.life = maxLife;
      p.maxLife = maxLife;
      p.r = r; p.g = g; p.b = b; p.a = a;
      p.grav = grav !== undefined ? grav : 10.2;
      return p;
    }

    function burstChopWood(wx, wz, heavy) {
      /* Fine tapered wood shavings (delicate realistic slivers, ZERO chunky blocks!) */
      var count = heavy ? 14 : 8;
      for (var i = 0; i < count; i++) {
        var ang = Math.random() * TWO_PI;
        var spd = 0.7 + Math.random() * (heavy ? 2.4 : 1.6);
        var light = i % 2 === 0;
        spawn("chip", wx, 0.04, wz,
          Math.cos(ang) * spd, 1.5 + Math.random() * (heavy ? 2.2 : 1.4), Math.sin(ang) * spd,
          0.026 + Math.random() * 0.022, 0.36 + Math.random() * 0.24,
          light ? 0.88 : 0.58, light ? 0.66 : 0.36, light ? 0.38 : 0.18, 1.0, 11.2);
      }
      /* Tight crisp impact dust flash (subtle translucent ring, never flat orange donut) */
      spawn("ring", wx, 0.018, wz, 0, 0, 0, heavy ? 0.78 : 0.42, 0.22, 1.0, 0.90, 0.68, 0.38, 0);
    }

    function burstWaterSplash(wx, wz, n) {
      var cnt = n || 12;
      for (var i = 0; i < cnt; i++) {
        var ang = Math.random() * TWO_PI;
        var spd = 0.8 + Math.random() * 2.1;
        spawn("drop", wx, 0.10, wz,
          Math.cos(ang) * spd, 1.5 + Math.random() * 1.9, Math.sin(ang) * spd,
          0.048 + Math.random() * 0.036, 0.34 + Math.random() * 0.24,
          0.84, 0.96, 1.0, 0.90, 10.2);
      }
    }

    function burstFeverSlice(wx, wz, isSuper) {
      for (var i = 0; i < (isSuper ? 16 : 10); i++) {
        var ang = Math.random() * TWO_PI;
        var spd = 1.1 + Math.random() * 2.8;
        var gold = i % 3 !== 0;
        spawn("spark", wx, 0.16, wz,
          Math.cos(ang) * spd, 1.8 + Math.random() * 2.3, Math.sin(ang) * spd,
          0.065 + Math.random() * 0.055, 0.38 + Math.random() * 0.26,
          1.0, gold ? 0.88 : 0.58, gold ? 0.32 : 0.72, 0.90, 6.8);
      }
      burstWaterSplash(wx, wz, 6);
      spawn("ring", wx, 0.024, wz, 0, 0, 0, isSuper ? 1.18 : 0.76, 0.26, 1.0, 0.92, 0.54, 0.46, 0);
    }

    function burstIngredient(type, wx, wz) {
      if (type === "scallion") {
        /* Lush 24-piece flying chopped scallion confetti shower (vivid emerald & pale ivory!) */
        for (var sc = 0; sc < 24; sc++) {
          var sang = Math.random() * TWO_PI;
          var sspd = 0.75 + Math.random() * 2.6;
          var isIvory = sc % 4 === 0;
          spawn("chip", wx + (Math.random() - 0.5) * 0.16, 0.12, wz + (Math.random() - 0.5) * 0.16,
            Math.cos(sang) * sspd, 1.6 + Math.random() * 2.2, Math.sin(sang) * sspd,
            0.042 + Math.random() * 0.036, 0.46 + Math.random() * 0.30,
            isIvory ? 0.92 : (0.16 + (sc % 3) * 0.10),
            isIvory ? 0.98 : (0.76 + (sc % 2) * 0.16),
            isIvory ? 0.80 : 0.18,
            0.96, 8.8);
        }
        return;
      }
      var col = [0.36, 0.86, 0.28];
      var kind = "drop";
      if (type === "tomato") { col = [0.96, 0.18, 0.14]; kind = "drop"; }
      else if (type === "chili") { col = [1.0, 0.24, 0.10]; kind = "spark"; }
      else if (type === "garlic") { col = [1.0, 0.96, 0.84]; kind = "steam"; }
      else if (type === "lemon") { col = [1.0, 0.92, 0.20]; }
      else if (type === "salt") { col = [0.98, 0.99, 1.0]; kind = "chip"; }
      else if (type === "ice") { col = [0.70, 0.95, 1.0]; kind = "chip"; }
      else if (type === "soy" || type === "soy_dish") { col = [0.28, 0.14, 0.08]; }
      else if (type === "ginger") { col = [0.96, 0.82, 0.36]; }
      for (var i = 0; i < 14; i++) {
        var ang = Math.random() * TWO_PI;
        var spd = 0.8 + Math.random() * 2.2;
        spawn(kind, wx, 0.10, wz,
          Math.cos(ang) * spd, 1.5 + Math.random() * 1.9, Math.sin(ang) * spd,
          kind === "chip" ? 0.032 : 0.056 + Math.random() * 0.042, 0.38 + Math.random() * 0.26,
          col[0], col[1], col[2], 0.92, kind === "steam" ? -1.3 : 9.4);
      }
      if (type === "tomato" || type === "lemon" || type === "chili") {
        spawn("ring", wx, 0.025, wz, 0, 0, 0, 0.92, 0.26, col[0], col[1], col[2], 0.45, 0);
      }
      if (type === "garlic") {
        spawn("ring", wx, 0.03, wz, 0, 0, 0, 1.45, 0.36, 1.0, 0.96, 0.76, 0.42, 0);
      }
    }

    function burstTame(wx, wz) {
      for (var i = 0; i < 18; i++) {
        var ang = (i / 18) * TWO_PI;
        var spd = 0.9 + Math.random() * 1.6;
        spawn("spark", wx, 0.20, wz,
          Math.cos(ang) * spd, 1.5 + Math.random() * 1.6, Math.sin(ang) * spd,
          0.085, 0.72 + Math.random() * 0.32,
          1.0, 0.80 + (i % 2) * 0.16, 0.46 + (i % 3) * 0.16, 0.90, 1.6);
      }
      spawn("ring", wx, 0.03, wz, 0, 0, 0, 1.65, 0.55, 1.0, 0.88, 0.50, 0.44, 0);
    }

    function handleFxEvent(ev) {
      if (!ev) return;
      var wx = (ev.x || 0) * WORLD_SCALE;
      var wz = (ev.y || 0) * WORLD_SCALE;
      var t = ev.type || ev.kind || "";
      if (t === "chop_wood" || t === "wood_chop" || t === "gouge") {
        burstChopWood(wx, wz, !!ev.heavy);
      } else if (t === "chop_heavy" || t === "heavy_chop" || t === "smash" || t === "garlic_smash") {
        burstChopWood(wx, wz, true);
        if (t === "garlic_smash") burstIngredient("garlic", wx, wz);
      } else if (t === "slice_fish" || t === "fish_hit" || t === "fish_slice" || t === "fever_slice" || t === "fever_start" || t === "dance_break") {
        burstFeverSlice(wx, wz, !!(ev.isSuper || t === "dance_break"));
      } else if (t === "splash" || t === "dodge" || t === "fish_dodge" || t === "water_splash") {
        burstWaterSplash(wx, wz, t === "splash" ? 14 : 9);
      } else if (t === "veg_chop" || t === "ing_cut" || t === "ingredient_cut" || t === "veg_cut") {
        burstIngredient(ev.ingType || ev.ingredient || "scallion", wx, wz);
      } else if (t === "lemon_clean") {
        burstIngredient("lemon", wx, wz);
      } else if (t === "salt_scatter") {
        burstIngredient("salt", wx, wz);
      } else if (t === "ice_freeze") {
        burstIngredient("ice", wx, wz);
      } else if (t === "soy_spill") {
        burstIngredient("soy", wx, wz);
      } else if (t === "chili_burn") {
        burstIngredient("chili", wx, wz);
      } else if (t === "aroma_ignite") {
        for (var ai = 0; ai < 12; ai++) {
          var aa = (ai / 12) * TWO_PI;
          spawn("steam", wx + Math.cos(aa) * 0.35, 0.14, wz + Math.sin(aa) * 0.35,
            Math.cos(aa) * 0.80, 0.90 + Math.random() * 0.5, Math.sin(aa) * 0.80,
            0.30, 1.25, 1.0, 0.78, 0.42, 0.34, -0.35);
        }
      } else if (t === "tame_chime" || t === "tame" || t === "victory_tamed") {
        burstTame(wx, wz);
      } else if (t === "tame_tick") {
        for (var ti = 0; ti < 6; ti++) {
          var ta = Math.random() * TWO_PI;
          spawn("spark", wx, 0.24, wz, Math.cos(ta) * 0.85, 1.1 + Math.random() * 0.7, Math.sin(ta) * 0.85,
            0.07, 0.58, 1.0, 0.86, 0.50, 0.88, 1.2);
        }
      } else if (t === "taunt_horn") {
        for (var hi = 0; hi < 10; hi++) {
          var ha = (hi / 10) * TWO_PI;
          spawn("spark", wx, 0.30, wz, Math.cos(ha) * 1.3, 1.4, Math.sin(ha) * 1.3,
            0.08, 0.55, 1.0, 0.86, 0.30, 0.90, 2.2);
        }
      } else if (t === "clone_pop") {
        for (var ci = 0; ci < 10; ci++) {
          var ca = Math.random() * TWO_PI;
          spawn("steam", wx, 0.16, wz, Math.cos(ca) * 1.2, 0.8 + Math.random() * 0.7, Math.sin(ca) * 1.2,
            0.20, 0.48, 0.68, 0.90, 1.0, 0.48, -0.4);
        }
      } else if (t === "sleep_ambush") {
        spawn("ring", wx, 0.03, wz, 0, 0, 0, 1.35, 0.32, 1.0, 0.92, 0.42, 0.50, 0);
      } else if (t === "spark" || t === "parry" || t === "parry_block" || t === "armor_hit" || t === "armor_clang" || t === "puffed_bounce") {
        for (var s = 0; s < 12; s++) {
          var a = Math.random() * TWO_PI;
          spawn("spark", wx, 0.22, wz, Math.cos(a) * 2.4, 2.1 + Math.random() * 1.4, Math.sin(a) * 2.4,
            0.065, 0.30, 1.0, 0.90, 0.48, 0.95, 8.2);
        }
      }
    }

    function step(dt, state) {
      var clampedDt = Math.min(dt || 0.016, 0.05);
      if (state) {
        var gList = state.gouges || [];
        if (gList.length < lastGougeSeen) lastGougeSeen = gList.length;
        if (gList.length > lastGougeSeen) {
          var newest = gList[gList.length - 1];
          burstChopWood((newest.x || 0) * WORLD_SCALE, (newest.y || 0) * WORLD_SCALE, (newest.width || 4) > 5);
          lastGougeSeen = gList.length;
        }
        var fList = state.fillets || [];
        if (fList.length < lastFilletSeen) lastFilletSeen = fList.length;
        if (fList.length > lastFilletSeen) {
          var nf = fList[fList.length - 1];
          burstFeverSlice((nf.x || 0) * WORLD_SCALE, (nf.y || 0) * WORLD_SCALE, !!(state.isSuperFever || (state.fever && state.fever.isSuper)));
          lastFilletSeen = fList.length;
        }
        var evs = state.fxEvents || state.recentFx;
        if (evs && evs.length) {
          if (processedFxCount > 400) { processedFxIds = {}; processedFxCount = 0; }
          for (var ei = 0; ei < evs.length; ei++) {
            var ev = evs[ei];
            var eid = ev && ev.id !== undefined ? ev.id : null;
            if (eid !== null) {
              if (processedFxIds[eid]) continue;
              processedFxIds[eid] = true;
              processedFxCount++;
            }
            handleFxEvent(ev);
          }
        }
        steamTimer += clampedDt;
        if (steamTimer >= 0.34) {
          steamTimer = 0;
          spawn("steam", (Math.random() - 0.5) * 4.4, 0.08, -2.9 - Math.random() * 0.7,
            (Math.random() - 0.5) * 0.22, 0.42 + Math.random() * 0.30, -0.14,
            0.30 + Math.random() * 0.24, 1.8 + Math.random() * 0.7,
            1.0, 0.94, 0.84, 0.11, -0.16);
        }
      }

      for (var i = 0; i < MAX_PARTICLES; i++) {
        var p = items[i];
        if (!p.active) continue;
        p.life -= clampedDt;
        if (p.life <= 0) {
          p.active = false;
          continue;
        }
        p.vy -= p.grav * clampedDt;
        p.x += p.vx * clampedDt;
        p.y += p.vy * clampedDt;
        p.z += p.vz * clampedDt;
        if (p.kind !== "steam" && p.kind !== "ring" && p.y < 0.015) {
          p.y = 0.015;
          p.vy = -p.vy * 0.30;
          p.vx *= 0.66;
          p.vz *= 0.66;
        }
        p.rx += p.vrx * clampedDt;
        p.ry += p.vry * clampedDt;
        p.rz += p.vrz * clampedDt;
      }
    }

    return {
      items: items,
      step: step,
      spawn: spawn,
      handleFxEvent: handleFxEvent,
      burstChopWood: burstChopWood,
      burstWaterSplash: burstWaterSplash,
      burstFeverSlice: burstFeverSlice,
      burstIngredient: burstIngredient,
      burstTame: burstTame,
      reset: function () {
        for (var i = 0; i < MAX_PARTICLES; i++) items[i].active = false;
        lastGougeSeen = 0;
        lastFilletSeen = 0;
      }
    };
  }

  /* ============================================================================
   * WebGL 1.0 Shaders (Warm Tungsten Pool + Wood Varnish + Wet Iridescent Scales)
   * ============================================================================ */
  var TEX_VS = [
    "attribute vec3 aPos;",
    "attribute vec3 aNorm;",
    "attribute vec2 aUv;",
    "attribute float aAlpha;",
    "attribute float aSpec;",
    "attribute float aKind;",
    "uniform mat4 uViewProj;",
    "varying vec3 vWorldPos;",
    "varying vec3 vNorm;",
    "varying vec2 vUv;",
    "varying float vAlpha;",
    "varying float vSpec;",
    "varying float vKind;",
    "void main(){",
    "  vWorldPos = aPos;",
    "  vNorm = aNorm;",
    "  vUv = aUv;",
    "  vAlpha = aAlpha;",
    "  vSpec = aSpec;",
    "  vKind = aKind;",
    "  gl_Position = uViewProj * vec4(aPos, 1.0);",
    "}"
  ].join("\n");

  var TEX_FS = [
    "precision mediump float;",
    "uniform sampler2D uTex;",
    "uniform vec3 uCamPos;",
    "uniform vec3 uLightPos;",
    "uniform float uFever;",
    "varying vec3 vWorldPos;",
    "varying vec3 vNorm;",
    "varying vec2 vUv;",
    "varying float vAlpha;",
    "varying float vSpec;",
    "varying float vKind;",
    "void main(){",
    "  vec4 tex = texture2D(uTex, vUv);",
    "  float a = tex.a * vAlpha;",
    "  if (a < 0.02) discard;",
    "  if (vKind > 1.5) {",
    "    gl_FragColor = vec4(tex.rgb, a);",
    "    return;",
    "  }",
    "  vec3 N = normalize(vNorm);",
    "  vec3 V = normalize(uCamPos - vWorldPos);",
    "  vec3 Lvec = uLightPos - vWorldPos;",
    "  float lDist = length(Lvec);",
    "  vec3 L = Lvec / max(lDist, 0.001);",
    "  vec3 H = normalize(L + V);",
    "  float atten = 1.0 / (1.0 + 0.015 * lDist * lDist);",
    "  float ndl = max(dot(N, L), 0.0);",
    "  vec3 warmLamp = mix(vec3(1.22, 1.00, 0.74), vec3(1.28, 0.94, 0.56), uFever);",
    "  vec3 coolAmb = vec3(0.28, 0.30, 0.34);",
    "  float specPow = mix(22.0, 68.0, vSpec);",
    "  float spec = pow(max(dot(N, H), 0.0), specPow) * vSpec * atten * 0.56;",
    "  /* Warm overhead tungsten alley pool + moody corner vignette */",
    "  float poolDist = length((vWorldPos.xz - vec2(uLightPos.x * 0.18, uLightPos.z * 0.18)) * vec2(0.75, 0.92));",
    "  float pool = mix(1.08, 0.58, smoothstep(1.2, 6.8, poolDist));",
    "  vec3 col = tex.rgb * (coolAmb + warmLamp * ndl * atten * 1.18) * pool + warmLamp * spec;",
    "  gl_FragColor = vec4(col, a);",
    "}"
  ].join("\n");

  var LIT_VS = [
    "attribute vec3 aPos;",
    "attribute vec3 aNorm;",
    "attribute vec3 aCol;",
    "attribute vec2 aUv;",
    "attribute vec3 aMat;",
    "uniform mat4 uViewProj;",
    "varying vec3 vWorldPos;",
    "varying vec3 vNorm;",
    "varying vec3 vCol;",
    "varying vec2 vUv;",
    "varying vec3 vMat;",
    "void main(){",
    "  vWorldPos = aPos;",
    "  vNorm = aNorm;",
    "  vCol = aCol;",
    "  vUv = aUv;",
    "  vMat = aMat;",
    "  gl_Position = uViewProj * vec4(aPos, 1.0);",
    "}"
  ].join("\n");

  var LIT_FS = [
    "precision mediump float;",
    "uniform sampler2D uScaleTex;",
    "uniform vec3 uCamPos;",
    "uniform vec3 uLightPos;",
    "uniform float uTime;",
    "uniform float uFever;",
    "varying vec3 vWorldPos;",
    "varying vec3 vNorm;",
    "varying vec3 vCol;",
    "varying vec2 vUv;",
    "varying vec3 vMat;",
    "void main(){",
    "  vec3 N = normalize(vNorm);",
    "  vec3 V = normalize(uCamPos - vWorldPos);",
    "  vec3 Lvec = uLightPos - vWorldPos;",
    "  float lDist = length(Lvec);",
    "  vec3 L = Lvec / max(lDist, 0.001);",
    "  vec3 H = normalize(L + V);",
    "  float gloss = clamp(vMat.x, 0.0, 1.0);",
    "  float metal = clamp(vMat.y, 0.0, 1.0);",
    "  float scaleMix = vMat.z;",
    "  vec3 baseCol = vCol;",
    "  float scaleSpec = 1.0;",
    "  if (scaleMix > 0.01) {",
    "    float sc = texture2D(uScaleTex, vUv).r;",
    "    float scAmt = min(scaleMix, 1.0);",
    "    baseCol *= mix(1.0, 0.74 + sc * 0.38, scAmt);",
    "    scaleSpec = mix(1.0, 0.62 + sc * 0.90, scAmt);",
    "  }",
    "  float atten = 1.0 / (1.0 + 0.013 * lDist * lDist);",
    "  float ndl = max(dot(N, L), 0.0);",
    "  vec3 L2 = normalize(vec3(0.65, 0.58, 0.48));",
    "  float ndl2 = max(dot(N, L2), 0.0);",
    "  float hemi = N.y * 0.5 + 0.5;",
    "  vec3 warmLamp = mix(vec3(1.18, 0.98, 0.76), vec3(1.26, 0.95, 0.60), uFever);",
    "  vec3 amb = mix(vec3(0.22, 0.17, 0.16), vec3(0.38, 0.44, 0.52), hemi);",
    "  float shin = mix(14.0, 84.0, gloss);",
    "  float spec = pow(max(dot(N, H), 0.0), shin) * gloss * scaleSpec;",
    "  vec3 specTint = mix(warmLamp, mix(vec3(0.97, 0.99, 1.0), baseCol, 0.42), metal);",
    "  float metalBoost = mix(0.72, 1.48, metal);",
    "  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);",
    "  vec3 rimCol = vec3(1.0, 0.88, 0.66) * (0.18 + gloss * 0.26);",
    "  if (scaleMix > 1.02) {",
    "    float irid = clamp(scaleMix - 1.0, 0.0, 1.0);",
    "    float ph = fresnel * 4.5 + vWorldPos.x * 1.5 + uTime * 1.6;",
    "    vec3 holo = 0.5 + 0.5 * cos(ph + vec3(0.0, 2.1, 4.2));",
    "    rimCol = mix(rimCol, holo * 0.95, irid * 0.82);",
    "  }",
    "  float em = scaleMix < -0.01 ? clamp(-scaleMix, 0.0, 1.0) : 0.0;",
    "  vec3 diffuse = baseCol * (amb + warmLamp * ndl * atten * 0.98 + vec3(0.22, 0.28, 0.35) * ndl2 * 0.42);",
    "  vec3 col = diffuse * (1.0 - metal * 0.26) + specTint * spec * metalBoost * atten + rimCol * fresnel + baseCol * em * 0.85;",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  var SH_VS = [
    "attribute vec3 aPos;",
    "attribute float aAlpha;",
    "attribute vec2 aUv;",
    "uniform mat4 uViewProj;",
    "varying float vAlpha;",
    "varying vec2 vUv;",
    "void main(){",
    "  vAlpha = aAlpha;",
    "  vUv = aUv;",
    "  gl_Position = uViewProj * vec4(aPos, 1.0);",
    "}"
  ].join("\n");

  var SH_FS = [
    "precision mediump float;",
    "varying float vAlpha;",
    "varying vec2 vUv;",
    "void main(){",
    "  vec2 d = vUv * 2.0 - 1.0;",
    "  float r = dot(d, d);",
    "  float a = smoothstep(1.0, 0.06, r) * vAlpha;",
    "  if (a < 0.01) discard;",
    "  gl_FragColor = vec4(0.09, 0.04, 0.015, a);",
    "}"
  ].join("\n");

  var FX_VS = [
    "attribute vec3 aPos;",
    "attribute vec4 aCol;",
    "attribute vec3 aUvMode;",
    "uniform mat4 uViewProj;",
    "varying vec4 vCol;",
    "varying vec2 vUv;",
    "varying float vMode;",
    "void main(){",
    "  vCol = aCol;",
    "  vUv = aUvMode.xy;",
    "  vMode = aUvMode.z;",
    "  gl_Position = uViewProj * vec4(aPos, 1.0);",
    "}"
  ].join("\n");

  var FX_FS = [
    "precision mediump float;",
    "varying vec4 vCol;",
    "varying vec2 vUv;",
    "varying float vMode;",
    "void main(){",
    "  float a = vCol.a;",
    "  vec3 rgb = vCol.rgb;",
    "  if (vMode > 3.5) {",
    "    /* Smooth 32px+ glass-bubble rim with bright specular dot */",
    "    float d = dot(vUv, vUv);",
    "    if (d > 1.0) discard;",
    "    float r = sqrt(d);",
    "    float rim = smoothstep(0.55, 0.96, r) * (1.0 - smoothstep(0.94, 1.0, r));",
    "    float spec = exp(-dot(vUv - vec2(-0.34, 0.34), vUv - vec2(-0.34, 0.34)) * 18.0);",
    "    a *= clamp(0.14 + rim * 0.72 + spec * 0.85, 0.0, 1.0);",
    "    rgb = mix(rgb, vec3(1.0), spec * 0.85);",
    "  } else if (vMode > 2.5) {",
    "    /* Silky feathered translucent halo ring */",
    "    float edge = sin(clamp(vUv.x, 0.0, 1.0) * 3.14159265);",
    "    a *= edge * edge;",
    "  } else if (vMode > 1.5) {",
    "    /* Glossy droplet / soft steam puff */",
    "    float d = dot(vUv, vUv);",
    "    if (d > 1.0) discard;",
    "    a *= smoothstep(1.0, 0.06, d);",
    "  } else if (vMode > 0.5) {",
    "    /* Crisp glint spark */",
    "    float d = dot(vUv, vUv);",
    "    if (d > 1.0) discard;",
    "    a *= pow(1.0 - d, 2.2);",
    "  }",
    "  if (a < 0.01) discard;",
    "  gl_FragColor = vec4(rgb, a);",
    "}"
  ].join("\n");

  /* Seamless full-screen Sanctuary underwater gradient shader */
  var AQ_VS = [
    "attribute vec2 aPos;",
    "varying vec2 vUv;",
    "void main(){",
    "  vUv = aPos * 0.5 + 0.5;",
    "  gl_Position = vec4(aPos, 0.999, 1.0);",
    "}"
  ].join("\n");

  var AQ_FS = [
    "precision mediump float;",
    "varying vec2 vUv;",
    "uniform float uTime;",
    "void main(){",
    "  float x = vUv.x;",
    "  float y = vUv.y;",
    "  /* 4-layer lush glass aquarium depth: warm lantern surface -> turquoise -> deep jade -> sunlit sandy riverbed */",
    "  vec3 sandDeep = vec3(0.16, 0.22, 0.18);",
    "  vec3 sandLit  = vec3(0.42, 0.40, 0.26);",
    "  vec3 deepWater = vec3(0.03, 0.18, 0.24);",
    "  vec3 midWater  = vec3(0.07, 0.36, 0.41);",
    "  vec3 topWater  = vec3(0.18, 0.58, 0.58);",
    "  vec3 col = mix(deepWater, midWater, smoothstep(0.08, 0.55, y));",
    "  col = mix(col, topWater, smoothstep(0.50, 0.96, y));",
    "  /* Gently undulating sandy riverbed along bottom 20% of the tank */",
    "  float bedH = 0.14 + 0.025 * sin(x * 7.5 + 0.6) + 0.014 * cos(x * 16.0 - 1.1);",
    "  float bedMask = 1.0 - smoothstep(bedH - 0.035, bedH + 0.04, y);",
    "  float sandGrain = 0.92 + 0.08 * sin(x * 110.0) * cos(y * 95.0);",
    "  vec3 bedCol = mix(sandDeep, sandLit, smoothstep(0.0, bedH, y) * 0.85) * sandGrain;",
    "  col = mix(col, bedCol, bedMask * 0.82);",
    "  /* Animated shimmering water surface meniscus along top edge */",
    "  float surfY = 0.915 + 0.008 * sin(x * 14.0 + uTime * 2.1) + 0.005 * cos(x * 23.0 - uTime * 1.6);",
    "  float surfLine = exp(-abs(y - surfY) * 95.0);",
    "  float aboveSurf = smoothstep(surfY, surfY + 0.05, y);",
    "  col = mix(col, vec3(0.06, 0.12, 0.15), aboveSurf * 0.55);",
    "  col += vec3(0.55, 0.92, 0.88) * surfLine * 0.52;",
    "  /* Warm amber backyard lantern glow + diagonal volumetric god-rays */",
    "  vec2 lp = vUv - vec2(0.5 + sin(uTime * 0.55) * 0.035, 0.92);",
    "  float lantern = exp(-dot(lp * vec2(1.35, 2.0), lp * vec2(1.35, 2.0)) * 3.4);",
    "  col += vec3(0.48, 0.36, 0.16) * lantern;",
    "  float rayX = (x - 0.5) * 1.15 - (1.0 - y) * 0.32;",
    "  float rays = pow(max(0.0, sin(rayX * 14.0 + uTime * 0.55) * 0.5 + 0.5), 4.0) * 0.45",
    "             + pow(max(0.0, sin(rayX * 22.0 - uTime * 0.42 + 1.4) * 0.5 + 0.5), 5.0) * 0.35;",
    "  col += vec3(0.42, 0.88, 0.82) * rays * smoothstep(0.05, 0.92, y) * (1.0 - aboveSurf) * 0.22;",
    "  /* Dancing dual-wave underwater caustic web (brightest on riverbed & mid-water) */",
    "  float w1 = sin(x * 13.0 + y * 5.0 + uTime * 1.25) * 0.5 + 0.5;",
    "  float w2 = sin(x * 19.0 - y * 7.5 - uTime * 0.95) * 0.5 + 0.5;",
    "  float w3 = sin((x - y) * 15.0 + uTime * 0.72) * 0.5 + 0.5;",
    "  float caust = pow(w1 * w2, 2.1) * 0.24 + pow(w2 * w3, 3.0) * 0.18;",
    "  col += vec3(0.52, 0.96, 0.88) * caust * (0.45 + bedMask * 0.95) * (1.0 - aboveSurf);",
    "  /* Subtle realistic glass aquarium specular sheen & crisp backlit tank edges */",
    "  float sheen = exp(-pow((x * 0.78 + y * 0.42) - 0.52, 2.0) * 28.0) * 0.085;",
    "  col += vec3(0.75, 0.96, 1.0) * sheen;",
    "  float edgeX = min(x, 1.0 - x);",
    "  float edgeY = min(y, 1.0 - y);",
    "  float glassRim = smoothstep(0.022, 0.008, min(edgeX, edgeY)) - smoothstep(0.008, 0.002, min(edgeX, edgeY));",
    "  col += vec3(0.46, 0.88, 0.92) * max(0.0, glassRim) * 0.42;",
    "  float outerFrame = 1.0 - smoothstep(0.004, 0.012, min(edgeX, edgeY));",
    "  col = mix(col, vec3(0.10, 0.07, 0.05), outerFrame * 0.75);",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  function compileShader(gl, type, src) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return null;
    }
    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function createGLTexture(gl, sourceCanvas, wrapRepeat) {
    var tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    var wrap = wrapRepeat ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (sourceCanvas) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);
    }
    return tex;
  }

  /* ============================================================================
   * WebGL 3D PBR Backend (High-Segment Smooth Organic Meshes!)
   * ============================================================================ */
  function createWebGLBackend(canvas, gl, bank, particles) {
    var cssW = 390, cssH = 844, dpr = 1;
    var safeInsets = { top: 0, bottom: 0, left: 0, right: 0 };
    var contextLost = false;
    var drawCalls = 0;
    var timeAcc = 0;
    var lastBoardUploadMs = 0;

    var projMat = mat4Create();
    var viewMat = mat4Create();
    var vpMat = mat4Create();
    var invVpMat = mat4Create();
    var camPos = [0, 9.6, 1.8];
    var camTarget = [0, 0, 0];
    var lightPos = [-1.1, 6.2, -1.2];

    var litData = new Float32Array(MAX_LIT_VERTS * FLOATS_LIT);
    var litCount = 0;
    var texData = new Float32Array(MAX_TEX_VERTS * FLOATS_TEX);
    var texCount = 0;
    var shData = new Float32Array(MAX_SH_VERTS * FLOATS_SH);
    var shCount = 0;
    var fxAlphaData = new Float32Array(MAX_FX_VERTS * FLOATS_FX);
    var fxAlphaCount = 0;
    var fxAddData = new Float32Array(MAX_FX_VERTS * FLOATS_FX);
    var fxAddCount = 0;

    /* High-segment fish lofting scratch arrays (26 longitudinal x 28 radial, ZERO per-frame alloc!) */
    var LONG_N = 26;
    var RAD_N = 28;
    var spX = new Float32Array(LONG_N);
    var spY = new Float32Array(LONG_N);
    var spZ = new Float32Array(LONG_N);
    var spTx = new Float32Array(LONG_N);
    var spTz = new Float32Array(LONG_N);
    var rawSpX = new Float32Array(LONG_N);
    var rawSpZ = new Float32Array(LONG_N);
    var ringPts = new Float32Array(LONG_N * RAD_N * 3);
    var ringNrm = new Float32Array(LONG_N * RAD_N * 3);
    var ringCol = new Float32Array(LONG_N * RAD_N * 3);

    /* 64-segment smooth double-tier flamenco skirt scratch buffers */
    var SK_SEG = 64;
    var SK_TIERS = 5;
    var skPts = new Float32Array(SK_TIERS * SK_SEG * 3);
    var skNrm = new Float32Array(SK_TIERS * SK_SEG * 3);
    var skCol = new Float32Array(SK_TIERS * SK_SEG * 3);

    var tmpRgb = [0, 0, 0];
    var _bp0 = [0, 0, 0], _bp1 = [0, 0, 0], _bp2 = [0, 0, 0], _bp3 = [0, 0, 0], _bnn = [0, 0, 0];
    var BOX_FACE_SIGNS = [
      [[-1, 1, 1], [ 1, 1, 1], [ 1, 1,-1], [-1, 1,-1]],
      [[-1,-1,-1], [ 1,-1,-1], [ 1,-1, 1], [-1,-1, 1]],
      [[-1,-1, 1], [ 1,-1, 1], [ 1, 1, 1], [-1, 1, 1]],
      [[ 1,-1,-1], [-1,-1,-1], [-1, 1,-1], [ 1, 1,-1]],
      [[ 1,-1, 1], [ 1,-1,-1], [ 1, 1,-1], [ 1, 1, 1]],
      [[-1,-1,-1], [-1,-1, 1], [-1, 1, 1], [-1, 1,-1]]
    ];
    var BOX_FACE_NORMS = [
      [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]
    ];
    var BOX_FACE_SHADE = [1.08, 0.72, 0.96, 0.84, 0.90, 0.94];
    var SH_CORNERS = [[-1, -1, 0, 0], [1, -1, 1, 0], [1, 1, 1, 1], [-1, -1, 0, 0], [1, 1, 1, 1], [-1, 1, 0, 1]];

    var texProg, litProg, shProg, fxProg, aqProg;
    var texLoc, litLoc, shLoc, fxLoc, aqLoc;
    var litBuf, texBuf, shBuf, fxAlphaBuf, fxAddBuf, aqBuf;
    var boardTex, wingTex, scaleTex, filletTex, tileTex, bubbleTex;

    function initResources() {
      texProg = createProgram(gl, TEX_VS, TEX_FS);
      litProg = createProgram(gl, LIT_VS, LIT_FS);
      shProg = createProgram(gl, SH_VS, SH_FS);
      fxProg = createProgram(gl, FX_VS, FX_FS);
      aqProg = createProgram(gl, AQ_VS, AQ_FS);
      if (!texProg || !litProg || !shProg || !fxProg || !aqProg) return false;

      texLoc = {
        aPos: gl.getAttribLocation(texProg, "aPos"),
        aNorm: gl.getAttribLocation(texProg, "aNorm"),
        aUv: gl.getAttribLocation(texProg, "aUv"),
        aAlpha: gl.getAttribLocation(texProg, "aAlpha"),
        aSpec: gl.getAttribLocation(texProg, "aSpec"),
        aKind: gl.getAttribLocation(texProg, "aKind"),
        uViewProj: gl.getUniformLocation(texProg, "uViewProj"),
        uTex: gl.getUniformLocation(texProg, "uTex"),
        uCamPos: gl.getUniformLocation(texProg, "uCamPos"),
        uLightPos: gl.getUniformLocation(texProg, "uLightPos"),
        uFever: gl.getUniformLocation(texProg, "uFever")
      };
      litLoc = {
        aPos: gl.getAttribLocation(litProg, "aPos"),
        aNorm: gl.getAttribLocation(litProg, "aNorm"),
        aCol: gl.getAttribLocation(litProg, "aCol"),
        aUv: gl.getAttribLocation(litProg, "aUv"),
        aMat: gl.getAttribLocation(litProg, "aMat"),
        uViewProj: gl.getUniformLocation(litProg, "uViewProj"),
        uScaleTex: gl.getUniformLocation(litProg, "uScaleTex"),
        uCamPos: gl.getUniformLocation(litProg, "uCamPos"),
        uLightPos: gl.getUniformLocation(litProg, "uLightPos"),
        uTime: gl.getUniformLocation(litProg, "uTime"),
        uFever: gl.getUniformLocation(litProg, "uFever")
      };
      shLoc = {
        aPos: gl.getAttribLocation(shProg, "aPos"),
        aAlpha: gl.getAttribLocation(shProg, "aAlpha"),
        aUv: gl.getAttribLocation(shProg, "aUv"),
        uViewProj: gl.getUniformLocation(shProg, "uViewProj")
      };
      fxLoc = {
        aPos: gl.getAttribLocation(fxProg, "aPos"),
        aCol: gl.getAttribLocation(fxProg, "aCol"),
        aUvMode: gl.getAttribLocation(fxProg, "aUvMode"),
        uViewProj: gl.getUniformLocation(fxProg, "uViewProj")
      };
      aqLoc = {
        aPos: gl.getAttribLocation(aqProg, "aPos"),
        uTime: gl.getUniformLocation(aqProg, "uTime")
      };

      litBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, litBuf);
      gl.bufferData(gl.ARRAY_BUFFER, litData.byteLength, gl.DYNAMIC_DRAW);

      texBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, texBuf);
      gl.bufferData(gl.ARRAY_BUFFER, texData.byteLength, gl.DYNAMIC_DRAW);

      shBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, shBuf);
      gl.bufferData(gl.ARRAY_BUFFER, shData.byteLength, gl.DYNAMIC_DRAW);

      fxAlphaBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, fxAlphaBuf);
      gl.bufferData(gl.ARRAY_BUFFER, fxAlphaData.byteLength, gl.DYNAMIC_DRAW);

      fxAddBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, fxAddBuf);
      gl.bufferData(gl.ARRAY_BUFFER, fxAddData.byteLength, gl.DYNAMIC_DRAW);

      aqBuf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, aqBuf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);

      paintBoardBase(bank, "camphor_wood");
      updateBoardLiveCanvas(bank, "camphor_wood", [], [], 0, 0);
      boardTex = createGLTexture(gl, bank.boardLive, false);
      wingTex = createGLTexture(gl, bank.boardWing, true);
      scaleTex = createGLTexture(gl, bank.scaleCanvas, true);
      filletTex = createGLTexture(gl, bank.filletCanvas, false);
      tileTex = createGLTexture(gl, bank.tileCanvas, true);
      bubbleTex = createGLTexture(gl, bank.bubbleCanvas, false);
      bank.wingDirty = false;
      return true;
    }

    if (!initResources()) return null;

    function onContextLost(ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      contextLost = true;
    }
    function onContextRestored() {
      if (initResources()) {
        contextLost = false;
        gl.viewport(0, 0, canvas.width, canvas.height);
      }
    }
    if (canvas && canvas.addEventListener) {
      canvas.addEventListener("webglcontextlost", onContextLost, false);
      canvas.addEventListener("webglcontextrestored", onContextRestored, false);
    }

    /* --- Vertex Emission Primitives --- */
    function pushLitVert(px, py, pz, nx, ny, nz, r, g, b, u, v, gloss, metal, scaleMix) {
      if (litCount >= MAX_LIT_VERTS) return;
      var o = litCount * FLOATS_LIT;
      litData[o] = px; litData[o + 1] = py; litData[o + 2] = pz;
      litData[o + 3] = nx; litData[o + 4] = ny; litData[o + 5] = nz;
      litData[o + 6] = r; litData[o + 7] = g; litData[o + 8] = b;
      litData[o + 9] = u; litData[o + 10] = v;
      litData[o + 11] = gloss; litData[o + 12] = metal; litData[o + 13] = scaleMix;
      litCount++;
    }

    function pushLitTri(x0, y0, z0, x1, y1, z1, x2, y2, z2, r, g, b, gloss, metal, scaleMix) {
      var e1x = x1 - x0, e1y = y1 - y0, e1z = z1 - z0;
      var e2x = x2 - x0, e2y = y2 - y0, e2z = z2 - z0;
      var nx = e1y * e2z - e1z * e2y;
      var ny = e1z * e2x - e1x * e2z;
      var nz = e1x * e2y - e1y * e2x;
      var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
      nx /= nl; ny /= nl; nz /= nl;
      pushLitVert(x0, y0, z0, nx, ny, nz, r, g, b, 0, 0, gloss, metal, scaleMix);
      pushLitVert(x1, y1, z1, nx, ny, nz, r, g, b, 1, 0, gloss, metal, scaleMix);
      pushLitVert(x2, y2, z2, nx, ny, nz, r, g, b, 0.5, 1, gloss, metal, scaleMix);
    }

    function emitBox(cx, cy, cz, sx, sy, sz, yaw, pitch, roll, col, gloss, metal, scaleMix) {
      var hx = sx * 0.5, hy = sy * 0.5, hz = sz * 0.5;
      var cyw = Math.cos(yaw), syw = Math.sin(yaw);
      var cpi = Math.cos(pitch), spi = Math.sin(pitch);
      var cro = Math.cos(roll), sro = Math.sin(roll);
      var sm = scaleMix || 0;

      function xform(lx, ly, lz, out) {
        var x1 = lx * cro - ly * sro;
        var y1 = lx * sro + ly * cro;
        var y2 = y1 * cpi - lz * spi;
        var z2 = y1 * spi + lz * cpi;
        out[0] = cx + x1 * cyw + z2 * syw;
        out[1] = cy + y2;
        out[2] = cz - x1 * syw + z2 * cyw;
      }
      function xformN(lx, ly, lz, out) {
        var x1 = lx * cro - ly * sro;
        var y1 = lx * sro + ly * cro;
        var y2 = y1 * cpi - lz * spi;
        var z2 = y1 * spi + lz * cpi;
        out[0] = x1 * cyw + z2 * syw;
        out[1] = y2;
        out[2] = -x1 * syw + z2 * cyw;
      }

      for (var fi = 0; fi < 6; fi++) {
        var fc = BOX_FACE_SIGNS[fi];
        var fn = BOX_FACE_NORMS[fi];
        xform(fc[0][0] * hx, fc[0][1] * hy, fc[0][2] * hz, _bp0);
        xform(fc[1][0] * hx, fc[1][1] * hy, fc[1][2] * hz, _bp1);
        xform(fc[2][0] * hx, fc[2][1] * hy, fc[2][2] * hz, _bp2);
        xform(fc[3][0] * hx, fc[3][1] * hy, fc[3][2] * hz, _bp3);
        xformN(fn[0], fn[1], fn[2], _bnn);
        var sh = BOX_FACE_SHADE[fi];
        var r = col[0] * sh, g = col[1] * sh, b = col[2] * sh;
        pushLitVert(_bp0[0], _bp0[1], _bp0[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 0, 0, gloss, metal, sm);
        pushLitVert(_bp1[0], _bp1[1], _bp1[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 1, 0, gloss, metal, sm);
        pushLitVert(_bp2[0], _bp2[1], _bp2[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 1, 1, gloss, metal, sm);
        pushLitVert(_bp0[0], _bp0[1], _bp0[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 0, 0, gloss, metal, sm);
        pushLitVert(_bp2[0], _bp2[1], _bp2[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 1, 1, gloss, metal, sm);
        pushLitVert(_bp3[0], _bp3[1], _bp3[2], _bnn[0], _bnn[1], _bnn[2], r, g, b, 0, 1, gloss, metal, sm);
      }
    }

    function emitSphere(cx, cy, cz, rx, ry, rz, segU, segV, col, gloss, metal, scaleMix) {
      var su = segU || 14, sv = segV || 10;
      var sm = scaleMix || 0;
      for (var v = 0; v < sv; v++) {
        var t0 = (v / sv) * PI, t1 = ((v + 1) / sv) * PI;
        var st0 = Math.sin(t0), ct0 = Math.cos(t0);
        var st1 = Math.sin(t1), ct1 = Math.cos(t1);
        for (var u = 0; u < su; u++) {
          var p0 = (u / su) * TWO_PI, p1 = ((u + 1) / su) * TWO_PI;
          var cp0 = Math.cos(p0), sp0 = Math.sin(p0);
          var cp1 = Math.cos(p1), sp1 = Math.sin(p1);

          var n00x = st0 * cp0, n00y = ct0, n00z = st0 * sp0;
          var n10x = st0 * cp1, n10y = ct0, n10z = st0 * sp1;
          var n01x = st1 * cp0, n01y = ct1, n01z = st1 * sp0;
          var n11x = st1 * cp1, n11y = ct1, n11z = st1 * sp1;

          pushLitVert(cx + n00x * rx, cy + n00y * ry, cz + n00z * rz, n00x, n00y, n00z, col[0], col[1], col[2], u / su, v / sv, gloss, metal, sm);
          pushLitVert(cx + n01x * rx, cy + n01y * ry, cz + n01z * rz, n01x, n01y, n01z, col[0], col[1], col[2], u / su, (v + 1) / sv, gloss, metal, sm);
          pushLitVert(cx + n11x * rx, cy + n11y * ry, cz + n11z * rz, n11x, n11y, n11z, col[0], col[1], col[2], (u + 1) / su, (v + 1) / sv, gloss, metal, sm);

          pushLitVert(cx + n00x * rx, cy + n00y * ry, cz + n00z * rz, n00x, n00y, n00z, col[0], col[1], col[2], u / su, v / sv, gloss, metal, sm);
          pushLitVert(cx + n11x * rx, cy + n11y * ry, cz + n11z * rz, n11x, n11y, n11z, col[0], col[1], col[2], (u + 1) / su, (v + 1) / sv, gloss, metal, sm);
          pushLitVert(cx + n10x * rx, cy + n10y * ry, cz + n10z * rz, n10x, n10y, n10z, col[0], col[1], col[2], (u + 1) / su, v / sv, gloss, metal, sm);
        }
      }
    }

    function emitCylinderY(cx, cy, cz, rTop, rBot, h, segs, colTop, colBot, gloss, metal) {
      var hh = h * 0.5;
      for (var i = 0; i < segs; i++) {
        var a0 = (i / segs) * TWO_PI, a1 = ((i + 1) / segs) * TWO_PI;
        var c0 = Math.cos(a0), s0 = Math.sin(a0);
        var c1 = Math.cos(a1), s1 = Math.sin(a1);
        pushLitVert(cx + c0 * rBot, cy - hh, cz + s0 * rBot, c0, 0.12, s0, colBot[0], colBot[1], colBot[2], 0, 0, gloss, metal, 0);
        pushLitVert(cx + c1 * rBot, cy - hh, cz + s1 * rBot, c1, 0.12, s1, colBot[0], colBot[1], colBot[2], 1, 0, gloss, metal, 0);
        pushLitVert(cx + c1 * rTop, cy + hh, cz + s1 * rTop, c1, 0.12, s1, colTop[0], colTop[1], colTop[2], 1, 1, gloss, metal, 0);
        pushLitVert(cx + c0 * rBot, cy - hh, cz + s0 * rBot, c0, 0.12, s0, colBot[0], colBot[1], colBot[2], 0, 0, gloss, metal, 0);
        pushLitVert(cx + c1 * rTop, cy + hh, cz + s1 * rTop, c1, 0.12, s1, colTop[0], colTop[1], colTop[2], 1, 1, gloss, metal, 0);
        pushLitVert(cx + c0 * rTop, cy + hh, cz + s0 * rTop, c0, 0.12, s0, colTop[0], colTop[1], colTop[2], 0, 1, gloss, metal, 0);
        pushLitVert(cx, cy + hh, cz, 0, 1, 0, colTop[0], colTop[1], colTop[2], 0.5, 0.5, gloss, metal, 0);
        pushLitVert(cx + c1 * rTop, cy + hh, cz + s1 * rTop, 0, 1, 0, colTop[0], colTop[1], colTop[2], 1, 1, gloss, metal, 0);
        pushLitVert(cx + c0 * rTop, cy + hh, cz + s0 * rTop, 0, 1, 0, colTop[0], colTop[1], colTop[2], 0, 1, gloss, metal, 0);
      }
    }

    /* Smooth 48-Segment Lathe-Turned Concave Glazed Porcelain Dish (ZERO jagged octagons!) */
    function emitPorcelainDish(cx, cy, cz, outerR, height, isSoy) {
      var segs = 48;
      /* Lathe profile: [radiusFrac, yFrac, normalR, normalY, col] */
      var white = [0.96, 0.97, 0.98];
      var rimShade = [0.85, 0.88, 0.91];
      var blue = [0.14, 0.30, 0.64];
      var prof = [
        [0.64, 0.00,  0.4, -0.9, rimShade],
        [0.86, 0.34,  0.8, -0.4, rimShade],
        [1.00, 0.94,  0.7,  0.7, white],
        [0.98, 1.00,  0.0,  1.0, blue],
        [0.91, 0.96, -0.3,  0.9, white],
        [0.85, 0.84, -0.4,  0.9, blue],
        [0.74, 0.42, -0.3,  0.9, white],
        [0.00, 0.24,  0.0,  1.0, [0.92, 0.94, 0.96]]
      ];
      for (var p = 0; p < prof.length - 1; p++) {
        var r0 = prof[p][0] * outerR, y0 = cy + prof[p][1] * height, nr0 = prof[p][2], ny0 = prof[p][3], c0 = prof[p][4];
        var r1 = prof[p + 1][0] * outerR, y1 = cy + prof[p + 1][1] * height, nr1 = prof[p + 1][2], ny1 = prof[p + 1][3], c1 = prof[p + 1][4];
        for (var i = 0; i < segs; i++) {
          var a0 = (i / segs) * TWO_PI, a1 = ((i + 1) / segs) * TWO_PI;
          var ca0 = Math.cos(a0), sa0 = Math.sin(a0), ca1 = Math.cos(a1), sa1 = Math.sin(a1);
          pushLitVert(cx + ca0 * r0, y0, cz + sa0 * r0, ca0 * nr0, ny0, sa0 * nr0, c0[0], c0[1], c0[2], 0, 0, 0.94, 0.06, 0);
          pushLitVert(cx + ca1 * r0, y0, cz + sa1 * r0, ca1 * nr0, ny0, sa1 * nr0, c0[0], c0[1], c0[2], 1, 0, 0.94, 0.06, 0);
          pushLitVert(cx + ca1 * r1, y1, cz + sa1 * r1, ca1 * nr1, ny1, sa1 * nr1, c1[0], c1[1], c1[2], 1, 1, 0.94, 0.06, 0);
          pushLitVert(cx + ca0 * r0, y0, cz + sa0 * r0, ca0 * nr0, ny0, sa0 * nr0, c0[0], c0[1], c0[2], 0, 0, 0.94, 0.06, 0);
          pushLitVert(cx + ca1 * r1, y1, cz + sa1 * r1, ca1 * nr1, ny1, sa1 * nr1, c1[0], c1[1], c1[2], 1, 1, 0.94, 0.06, 0);
          pushLitVert(cx + ca0 * r1, y1, cz + sa0 * r1, ca0 * nr1, ny1, sa0 * nr1, c1[0], c1[1], c1[2], 0, 1, 0.94, 0.06, 0);
        }
      }
      if (isSoy) {
        /* Glossy dark mahogany soy sauce liquid meniscus + toasted white sesame seeds! */
        emitCylinderY(cx, cy + height * 0.62, cz, outerR * 0.77, outerR * 0.74, 0.014, 36, [0.22, 0.09, 0.04], [0.16, 0.06, 0.02], 0.98, 0.16);
        for (var sm = 0; sm < 7; sm++) {
          var sa = sm * 1.12 + 0.3;
          var sd = outerR * (0.14 + (sm % 3) * 0.16);
          emitSphere(cx + Math.cos(sa) * sd, cy + height * 0.70, cz + Math.sin(sa) * sd, 0.022, 0.008, 0.012, 6, 4, [0.96, 0.91, 0.76], 0.5, 0, 0);
        }
      }
    }

    /* Real 3D Extruded Glossy Half-Lemon with Textured Zest Dome, Pith Rim & 8 Citrus Wedges! */
    function emitHalfLemon3D(cx, cy, cz, rad, tiltX, tiltZ) {
      var segs = 28;
      var cX = Math.cos(tiltX), sX = Math.sin(tiltX);
      var cZ = Math.cos(tiltZ), sZ = Math.sin(tiltZ);
      function xf(lx, ly, lz) {
        var x1 = lx * cZ - ly * sZ;
        var y1 = lx * sZ + ly * cZ;
        var y2 = y1 * cX - lz * sX;
        var z2 = y1 * sX + lz * cX;
        return [cx + x1, cy + y2, cz + z2];
      }
      /* Rounded textured yellow citrus peel hemisphere underneath */
      var latRings = 5;
      for (var lv = 0; lv < latRings; lv++) {
        var ph0 = (lv / latRings) * PI * 0.5;
        var ph1 = ((lv + 1) / latRings) * PI * 0.5;
        var r0 = Math.cos(ph0) * rad, y0 = -Math.sin(ph0) * rad * 0.76;
        var r1 = Math.cos(ph1) * rad, y1 = -Math.sin(ph1) * rad * 0.76;
        for (var i = 0; i < segs; i++) {
          var a0 = (i / segs) * TWO_PI, a1 = ((i + 1) / segs) * TWO_PI;
          var p00 = xf(Math.cos(a0) * r0, y0, Math.sin(a0) * r0);
          var p10 = xf(Math.cos(a1) * r0, y0, Math.sin(a1) * r0);
          var p11 = xf(Math.cos(a1) * r1, y1, Math.sin(a1) * r1);
          var p01 = xf(Math.cos(a0) * r1, y1, Math.sin(a0) * r1);
          pushLitVert(p00[0], p00[1], p00[2], Math.cos(a0) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a0) * Math.cos(ph0), 0.98, 0.82, 0.08, 0, 0, 0.76, 0, 0);
          pushLitVert(p10[0], p10[1], p10[2], Math.cos(a1) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a1) * Math.cos(ph0), 0.98, 0.82, 0.08, 1, 0, 0.76, 0, 0);
          pushLitVert(p11[0], p11[1], p11[2], Math.cos(a1) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a1) * Math.cos(ph1), 0.94, 0.74, 0.06, 1, 1, 0.76, 0, 0);
          pushLitVert(p00[0], p00[1], p00[2], Math.cos(a0) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a0) * Math.cos(ph0), 0.98, 0.82, 0.08, 0, 0, 0.76, 0, 0);
          pushLitVert(p11[0], p11[1], p11[2], Math.cos(a1) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a1) * Math.cos(ph1), 0.94, 0.74, 0.06, 1, 1, 0.76, 0, 0);
          pushLitVert(p01[0], p01[1], p01[2], Math.cos(a0) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a0) * Math.cos(ph1), 0.94, 0.74, 0.06, 0, 1, 0.76, 0, 0);
        }
      }
      /* White pith ring + 8 juicy translucent citrus wedges on top cut face! */
      var pCtr = xf(0, 0.012, 0);
      for (var k = 0; k < segs; k++) {
        var b0 = (k / segs) * TWO_PI, b1 = ((k + 1) / segs) * TWO_PI;
        var out0 = xf(Math.cos(b0) * rad, 0.002, Math.sin(b0) * rad);
        var out1 = xf(Math.cos(b1) * rad, 0.002, Math.sin(b1) * rad);
        var pith0 = xf(Math.cos(b0) * rad * 0.84, 0.008, Math.sin(b0) * rad * 0.84);
        var pith1 = xf(Math.cos(b1) * rad * 0.84, 0.008, Math.sin(b1) * rad * 0.84);
        /* Outer yellow rind lip -> creamy white pith */
        pushLitVert(out0[0], out0[1], out0[2], 0, 1, 0, 0.98, 0.84, 0.14, 0, 0, 0.72, 0, 0);
        pushLitVert(out1[0], out1[1], out1[2], 0, 1, 0, 0.98, 0.84, 0.14, 1, 0, 0.72, 0, 0);
        pushLitVert(pith1[0], pith1[1], pith1[2], 0, 1, 0, 0.99, 0.96, 0.82, 1, 1, 0.55, 0, 0);
        pushLitVert(out0[0], out0[1], out0[2], 0, 1, 0, 0.98, 0.84, 0.14, 0, 0, 0.72, 0, 0);
        pushLitVert(pith1[0], pith1[1], pith1[2], 0, 1, 0, 0.99, 0.96, 0.82, 1, 1, 0.55, 0, 0);
        pushLitVert(pith0[0], pith0[1], pith0[2], 0, 1, 0, 0.99, 0.96, 0.82, 0, 1, 0.55, 0, 0);
        /* Juicy glossy citrus wedge pulp with crisp white radial membranes every 1/8th */
        var wedgePhase = ((k / segs) * 8) % 1;
        var isMembrane = wedgePhase < 0.15 || wedgePhase > 0.88;
        var wc = isMembrane ? [0.99, 0.97, 0.86] : [0.99, 0.86, 0.18];
        var wGloss = isMembrane ? 0.45 : 0.94;
        pushLitVert(pCtr[0], pCtr[1], pCtr[2], 0, 1, 0, 0.99, 0.96, 0.84, 0.5, 0.5, 0.55, 0, 0);
        pushLitVert(pith1[0], pith1[1], pith1[2], 0, 1, 0, wc[0], wc[1], wc[2], 1, 1, wGloss, 0, 0);
        pushLitVert(pith0[0], pith0[1], pith0[2], 0, 1, 0, wc[0], wc[1], wc[2], 0, 1, wGloss, 0, 0);
      }
    }

    /* Real 3D Glossy Halved Tomato Showing 5 Ruby Seed Chambers, Pale Seeds & Pink Core! */
    function emitHalfTomato3D(cx, cy, cz, rad, rotY, tiltX, tiltZ) {
      var segs = 28;
      var cY = Math.cos(rotY || 0), sY = Math.sin(rotY || 0);
      var cX = Math.cos(tiltX || 0), sX = Math.sin(tiltX || 0);
      var cZ = Math.cos(tiltZ || 0), sZ = Math.sin(tiltZ || 0);
      function xf(lx, ly, lz) {
        var x0 = lx * cY + lz * sY;
        var z0 = -lx * sY + lz * cY;
        var x1 = x0 * cZ - ly * sZ;
        var y1 = x0 * sZ + ly * cZ;
        var y2 = y1 * cX - z0 * sX;
        var z2 = y1 * sX + z0 * cX;
        return [cx + x1, cy + y2, cz + z2];
      }
      /* Glossy scarlet lower dome */
      var latRings = 5;
      for (var lv = 0; lv < latRings; lv++) {
        var ph0 = (lv / latRings) * PI * 0.5;
        var ph1 = ((lv + 1) / latRings) * PI * 0.5;
        var r0 = Math.cos(ph0) * rad, y0 = -Math.sin(ph0) * rad * 0.72;
        var r1 = Math.cos(ph1) * rad, y1 = -Math.sin(ph1) * rad * 0.72;
        for (var i = 0; i < segs; i++) {
          var a0 = (i / segs) * TWO_PI, a1 = ((i + 1) / segs) * TWO_PI;
          var p00 = xf(Math.cos(a0) * r0, y0, Math.sin(a0) * r0);
          var p10 = xf(Math.cos(a1) * r0, y0, Math.sin(a1) * r0);
          var p11 = xf(Math.cos(a1) * r1, y1, Math.sin(a1) * r1);
          var p01 = xf(Math.cos(a0) * r1, y1, Math.sin(a0) * r1);
          pushLitVert(p00[0], p00[1], p00[2], Math.cos(a0) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a0) * Math.cos(ph0), 0.92, 0.11, 0.08, 0, 0, 0.94, 0.04, 0);
          pushLitVert(p10[0], p10[1], p10[2], Math.cos(a1) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a1) * Math.cos(ph0), 0.92, 0.11, 0.08, 1, 0, 0.94, 0.04, 0);
          pushLitVert(p11[0], p11[1], p11[2], Math.cos(a1) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a1) * Math.cos(ph1), 0.80, 0.07, 0.05, 1, 1, 0.94, 0.04, 0);
          pushLitVert(p00[0], p00[1], p00[2], Math.cos(a0) * Math.cos(ph0), -Math.sin(ph0), Math.sin(a0) * Math.cos(ph0), 0.92, 0.11, 0.08, 0, 0, 0.94, 0.04, 0);
          pushLitVert(p11[0], p11[1], p11[2], Math.cos(a1) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a1) * Math.cos(ph1), 0.80, 0.07, 0.05, 1, 1, 0.94, 0.04, 0);
          pushLitVert(p01[0], p01[1], p01[2], Math.cos(a0) * Math.cos(ph1), -Math.sin(ph1), Math.sin(a0) * Math.cos(ph1), 0.80, 0.07, 0.05, 0, 1, 0.94, 0.04, 0);
        }
      }
      /* Exposed juicy cut face: scarlet outer skin -> fleshy pink wall -> 5 ruby seed pockets -> pale core! */
      var pCtr = xf(0, 0.015, 0);
      for (var k = 0; k < segs; k++) {
        var b0 = (k / segs) * TWO_PI, b1 = ((k + 1) / segs) * TWO_PI;
        var out0 = xf(Math.cos(b0) * rad, 0.002, Math.sin(b0) * rad);
        var out1 = xf(Math.cos(b1) * rad, 0.002, Math.sin(b1) * rad);
        var wall0 = xf(Math.cos(b0) * rad * 0.80, 0.010, Math.sin(b0) * rad * 0.80);
        var wall1 = xf(Math.cos(b1) * rad * 0.80, 0.010, Math.sin(b1) * rad * 0.80);
        var core0 = xf(Math.cos(b0) * rad * 0.30, 0.014, Math.sin(b0) * rad * 0.30);
        var core1 = xf(Math.cos(b1) * rad * 0.30, 0.014, Math.sin(b1) * rad * 0.30);
        /* Outer glossy red rind -> crisp fleshy pink wall */
        pushLitVert(out0[0], out0[1], out0[2], 0, 1, 0, 0.94, 0.14, 0.10, 0, 0, 0.90, 0, 0);
        pushLitVert(out1[0], out1[1], out1[2], 0, 1, 0, 0.94, 0.14, 0.10, 1, 0, 0.90, 0, 0);
        pushLitVert(wall1[0], wall1[1], wall1[2], 0, 1, 0, 0.98, 0.38, 0.32, 1, 1, 0.82, 0, 0);
        pushLitVert(out0[0], out0[1], out0[2], 0, 1, 0, 0.94, 0.14, 0.10, 0, 0, 0.90, 0, 0);
        pushLitVert(wall1[0], wall1[1], wall1[2], 0, 1, 0, 0.98, 0.38, 0.32, 1, 1, 0.82, 0, 0);
        pushLitVert(wall0[0], wall0[1], wall0[2], 0, 1, 0, 0.98, 0.38, 0.32, 0, 1, 0.82, 0, 0);
        /* 5 juicy dark-ruby seed chambers separated by pink fleshy spokes */
        var pocketPhase = ((k / segs) * 5) % 1;
        var isSpoke = pocketPhase < 0.22 || pocketPhase > 0.86;
        var pc = isSpoke ? [0.98, 0.44, 0.38] : [0.76, 0.08, 0.07];
        var pGl = isSpoke ? 0.65 : 0.98;
        pushLitVert(wall0[0], wall0[1], wall0[2], 0, 1, 0, pc[0], pc[1], pc[2], 0, 0, pGl, 0, 0);
        pushLitVert(wall1[0], wall1[1], wall1[2], 0, 1, 0, pc[0], pc[1], pc[2], 1, 0, pGl, 0, 0);
        pushLitVert(core1[0], core1[1], core1[2], 0, 1, 0, pc[0], pc[1], pc[2], 1, 1, pGl, 0, 0);
        pushLitVert(wall0[0], wall0[1], wall0[2], 0, 1, 0, pc[0], pc[1], pc[2], 0, 0, pGl, 0, 0);
        pushLitVert(core1[0], core1[1], core1[2], 0, 1, 0, pc[0], pc[1], pc[2], 1, 1, pGl, 0, 0);
        pushLitVert(core0[0], core0[1], core0[2], 0, 1, 0, pc[0], pc[1], pc[2], 0, 1, pGl, 0, 0);
        /* Pale salmon-pink central pith core */
        pushLitVert(pCtr[0], pCtr[1], pCtr[2], 0, 1, 0, 1.0, 0.64, 0.56, 0.5, 0.5, 0.65, 0, 0);
        pushLitVert(core1[0], core1[1], core1[2], 0, 1, 0, 0.98, 0.52, 0.46, 1, 1, 0.65, 0, 0);
        pushLitVert(core0[0], core0[1], core0[2], 0, 1, 0, 0.98, 0.52, 0.46, 0, 1, 0.65, 0, 0);
      }
      /* 10 crisp tiny glistening yellow tomato seeds inside the 5 ruby chambers! */
      for (var sd = 0; sd < 10; sd++) {
        var ch = Math.floor(sd / 2);
        var sa = ((ch + 0.44 + (sd % 2) * 0.20) / 5) * TWO_PI;
        var sp = xf(Math.cos(sa) * rad * 0.56, 0.022, Math.sin(sa) * rad * 0.56);
        emitSphere(sp[0], sp[1], sp[2], rad * 0.075, rad * 0.032, rad * 0.048, 6, 4, [0.99, 0.88, 0.48], 0.90, 0, 0);
      }
    }

    /* Juicy 3D Quarter Wedge (for Re-Chopped Tomato & Lemon Wedges!) */
    function emitFruitWedge3D(cx, cy, cz, rad, rotY, isLemon) {
      var segs = 12;
      var cY = Math.cos(rotY || 0), sY = Math.sin(rotY || 0);
      function xf(lx, ly, lz) {
        return [cx + lx * cY + lz * sY, cy + ly, cz - lx * sY + lz * cY];
      }
      var rind = isLemon ? [0.98, 0.84, 0.10] : [0.92, 0.12, 0.09];
      var pith = isLemon ? [0.99, 0.97, 0.84] : [0.99, 0.42, 0.36];
      var pulp = isLemon ? [0.99, 0.88, 0.22] : [0.78, 0.10, 0.08];
      var pCtr = xf(0, rad * 0.24, 0);
      for (var i = 0; i < segs; i++) {
        var a0 = -PI * 0.5 + (i / segs) * PI;
        var a1 = -PI * 0.5 + ((i + 1) / segs) * PI;
        var b0 = xf(Math.cos(a0) * rad, 0.01, Math.sin(a0) * rad * 0.56);
        var b1 = xf(Math.cos(a1) * rad, 0.01, Math.sin(a1) * rad * 0.56);
        var t0 = xf(Math.cos(a0) * rad * 0.82, rad * 0.46, Math.sin(a0) * rad * 0.32);
        var t1 = xf(Math.cos(a1) * rad * 0.82, rad * 0.46, Math.sin(a1) * rad * 0.32);
        /* Outer curved peel rim */
        pushLitVert(b0[0], b0[1], b0[2], 0, 0.5, 0.85, rind[0], rind[1], rind[2], 0, 0, 0.90, 0, 0);
        pushLitVert(b1[0], b1[1], b1[2], 0, 0.5, 0.85, rind[0], rind[1], rind[2], 1, 0, 0.90, 0, 0);
        pushLitVert(t1[0], t1[1], t1[2], 0, 0.8, 0.6, pith[0], pith[1], pith[2], 1, 1, 0.82, 0, 0);
        pushLitVert(b0[0], b0[1], b0[2], 0, 0.5, 0.85, rind[0], rind[1], rind[2], 0, 0, 0.90, 0, 0);
        pushLitVert(t1[0], t1[1], t1[2], 0, 0.8, 0.6, pith[0], pith[1], pith[2], 1, 1, 0.82, 0, 0);
        pushLitVert(t0[0], t0[1], t0[2], 0, 0.8, 0.6, pith[0], pith[1], pith[2], 0, 1, 0.82, 0, 0);
        /* Exposed glossy cut top face */
        pushLitVert(pCtr[0], pCtr[1], pCtr[2], 0, 1, 0, pith[0], pith[1], pith[2], 0.5, 0.5, 0.78, 0, 0);
        pushLitVert(t1[0], t1[1], t1[2], 0, 1, 0, pulp[0], pulp[1], pulp[2], 1, 1, 0.95, 0, 0);
        pushLitVert(t0[0], t0[1], t0[2], 0, 1, 0, pulp[0], pulp[1], pulp[2], 0, 1, 0.95, 0, 0);
      }
      if (!isLemon) {
        var sp1 = xf(-rad * 0.24, rad * 0.36, rad * 0.14);
        var sp2 = xf(rad * 0.24, rad * 0.36, rad * 0.14);
        emitSphere(sp1[0], sp1[1], sp1[2], rad * 0.08, rad * 0.035, rad * 0.05, 6, 4, [0.99, 0.88, 0.48], 0.9, 0, 0);
        emitSphere(sp2[0], sp2[1], sp2[2], rad * 0.08, rad * 0.035, rad * 0.05, 6, 4, [0.99, 0.88, 0.48], 0.9, 0, 0);
      }
    }

    /* Smooth Continuous Curved Tapered 3D Loft Tube (for Scallions & Chili Peppers - ZERO beads!) */
    function emitSmoothCurvedTube(wx, wy, wz, rot, len, bendAmt, segL, segR, radiusFn, colorFn, gloss) {
      var cR = Math.cos(rot), sR = Math.sin(rot);
      var pxArr = [], pyArr = [], pzArr = [], nxArr = [], nyArr = [], nzArr = [], rArr = [], gArr = [], bArr = [];
      for (var i = 0; i <= segL; i++) {
        var u = i / segL;
        var ax = (u - 0.5) * len;
        var bend = Math.sin(u * PI) * bendAmt;
        var rad = radiusFn(u);
        var cx = wx + ax * cR - bend * sR;
        var cz = wz + ax * sR + bend * cR;
        var cy = wy + rad;
        /* Tangent along curve */
        var dBend = Math.cos(u * PI) * PI * (bendAmt / len);
        var tx = cR - dBend * sR, tz = sR + dBend * cR;
        var tl = Math.sqrt(tx * tx + tz * tz) || 1;
        tx /= tl; tz /= tl;
        var rx = -tz, rz = tx;
        var col = colorFn(u);

        for (var j = 0; j < segR; j++) {
          var th = (j / segR) * TWO_PI;
          var ct = Math.cos(th), st = Math.sin(th);
          pxArr.push(cx + rx * ct * rad);
          pyArr.push(cy + st * rad);
          pzArr.push(cz + rz * ct * rad);
          nxArr.push(rx * ct);
          nyArr.push(st);
          nzArr.push(rz * ct);
          rArr.push(col[0]); gArr.push(col[1]); bArr.push(col[2]);
        }
      }
      for (var s = 0; s < segL; s++) {
        for (var k = 0; k < segR; k++) {
          var kn = (k + 1) % segR;
          var i00 = s * segR + k, i10 = (s + 1) * segR + k;
          var i01 = s * segR + kn, i11 = (s + 1) * segR + kn;
          pushLitVert(pxArr[i00], pyArr[i00], pzArr[i00], nxArr[i00], nyArr[i00], nzArr[i00], rArr[i00], gArr[i00], bArr[i00], 0, 0, gloss, 0, 0);
          pushLitVert(pxArr[i10], pyArr[i10], pzArr[i10], nxArr[i10], nyArr[i10], nzArr[i10], rArr[i10], gArr[i10], bArr[i10], 1, 0, gloss, 0, 0);
          pushLitVert(pxArr[i11], pyArr[i11], pzArr[i11], nxArr[i11], nyArr[i11], nzArr[i11], rArr[i11], gArr[i11], bArr[i11], 1, 1, gloss, 0, 0);
          pushLitVert(pxArr[i00], pyArr[i00], pzArr[i00], nxArr[i00], nyArr[i00], nzArr[i00], rArr[i00], gArr[i00], bArr[i00], 0, 0, gloss, 0, 0);
          pushLitVert(pxArr[i11], pyArr[i11], pzArr[i11], nxArr[i11], nyArr[i11], nzArr[i11], rArr[i11], gArr[i11], bArr[i11], 1, 1, gloss, 0, 0);
          pushLitVert(pxArr[i01], pyArr[i01], pzArr[i01], nxArr[i01], nyArr[i01], nzArr[i01], rArr[i01], gArr[i01], bArr[i01], 0, 1, gloss, 0, 0);
        }
      }
    }

    function pushShadowEllipse(wx, wz, rx, rz, rot, alpha, elev) {
      if (shCount + 6 > MAX_SH_VERTS) return;
      var h = Math.max(0.02, elev || 0.08);
      var dx = ((wx - lightPos[0]) / Math.max(2.0, lightPos[1])) * h * 1.18;
      var dz = ((wz - lightPos[2]) / Math.max(2.0, lightPos[1])) * h * 1.18;
      var sx = wx + dx, sz = wz + dz;
      var spread = 1.0 + h * 0.28;
      var erx = rx * spread, erz = rz * spread;
      var a = clamp(alpha / (1.0 + h * 0.36), 0.04, 0.58);
      var cr = Math.cos(rot || 0), sr = Math.sin(rot || 0);
      for (var i = 0; i < 6; i++) {
        var lx = SH_CORNERS[i][0] * erx, lz = SH_CORNERS[i][1] * erz;
        var px = sx + lx * cr - lz * sr;
        var pz = sz + lx * sr + lz * cr;
        var o = shCount * FLOATS_SH;
        shData[o] = px; shData[o + 1] = 0.005; shData[o + 2] = pz;
        shData[o + 3] = a; shData[o + 4] = SH_CORNERS[i][2]; shData[o + 5] = SH_CORNERS[i][3];
        shCount++;
      }
    }

    function pushFxQuad(arr, isAdd, cx, cy, cz, size, r, g, b, a, mode) {
      var cnt = isAdd ? fxAddCount : fxAlphaCount;
      if (cnt + 6 > MAX_FX_VERTS) return;
      var rx = viewMat[0] * size, ry = viewMat[4] * size, rz = viewMat[8] * size;
      var ux = viewMat[1] * size, uy = viewMat[5] * size, uz = viewMat[9] * size;
      var pts = [
        [cx - rx - ux, cy - ry - uy, cz - rz - uz, -1, -1],
        [cx + rx - ux, cy + ry - uy, cz + rz - uz,  1, -1],
        [cx + rx + ux, cy + ry + uy, cz + rz + uz,  1,  1],
        [cx - rx - ux, cy - ry - uy, cz - rz - uz, -1, -1],
        [cx + rx + ux, cy + ry + uy, cz + rz + uz,  1,  1],
        [cx - rx + ux, cy - ry + uy, cz - rz + uz, -1,  1]
      ];
      for (var i = 0; i < 6; i++) {
        var o = cnt * FLOATS_FX;
        arr[o] = pts[i][0]; arr[o + 1] = pts[i][1]; arr[o + 2] = pts[i][2];
        arr[o + 3] = r; arr[o + 4] = g; arr[o + 5] = b; arr[o + 6] = a;
        arr[o + 7] = pts[i][3]; arr[o + 8] = pts[i][4]; arr[o + 9] = mode;
        cnt++;
      }
      if (isAdd) fxAddCount = cnt; else fxAlphaCount = cnt;
    }

    function pushFxRing(isAdd, cx, cy, cz, rIn, rOut, segs, r, g, b, a) {
      var arr = isAdd ? fxAddData : fxAlphaData;
      var cnt = isAdd ? fxAddCount : fxAlphaCount;
      if (cnt + segs * 6 > MAX_FX_VERTS) return;
      for (var i = 0; i < segs; i++) {
        var a0 = (i / segs) * TWO_PI, a1 = ((i + 1) / segs) * TWO_PI;
        var c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        var pts = [
          [cx + c0 * rIn, cy, cz + s0 * rIn, 0.0],
          [cx + c0 * rOut, cy, cz + s0 * rOut, 1.0],
          [cx + c1 * rOut, cy, cz + s1 * rOut, 1.0],
          [cx + c0 * rIn, cy, cz + s0 * rIn, 0.0],
          [cx + c1 * rOut, cy, cz + s1 * rOut, 1.0],
          [cx + c1 * rIn, cy, cz + s1 * rIn, 0.0]
        ];
        for (var k = 0; k < 6; k++) {
          var o = cnt * FLOATS_FX;
          arr[o] = pts[k][0]; arr[o + 1] = pts[k][1]; arr[o + 2] = pts[k][2];
          arr[o + 3] = r; arr[o + 4] = g; arr[o + 5] = b; arr[o + 6] = a;
          arr[o + 7] = pts[k][3]; arr[o + 8] = 0; arr[o + 9] = 3.0;
          cnt++;
        }
      }
      if (isAdd) fxAddCount = cnt; else fxAlphaCount = cnt;
    }

    /* Crisp Metallic Blade Slash Crescent Arc */
    function pushSlashArc(cx, cy, cz, angle, len, alpha, tintR, tintG, tintB) {
      var segs = 12;
      var half = len * 0.5;
      var ca = Math.cos(angle), sa = Math.sin(angle);
      var px = -sa, pz = ca;
      for (var i = 0; i < segs; i++) {
        var u0 = i / segs, u1 = (i + 1) / segs;
        var s0 = (u0 - 0.5) * 2, s1 = (u1 - 0.5) * 2;
        var w0 = Math.sin(u0 * PI) * 0.14;
        var w1 = Math.sin(u1 * PI) * 0.14;
        var bx0 = cx + ca * s0 * half, bz0 = cz + sa * s0 * half;
        var bx1 = cx + ca * s1 * half, bz1 = cz + sa * s1 * half;
        var a0 = Math.sin(u0 * PI) * alpha;
        var a1 = Math.sin(u1 * PI) * alpha;
        if (fxAddCount + 6 > MAX_FX_VERTS) return;
        var q = [
          [bx0 - px * w0, cy, bz0 - pz * w0, a0],
          [bx0 + px * w0, cy + 0.08, bz0 + pz * w0, a0],
          [bx1 + px * w1, cy + 0.08, bz1 + pz * w1, a1],
          [bx0 - px * w0, cy, bz0 - pz * w0, a0],
          [bx1 + px * w1, cy + 0.08, bz1 + pz * w1, a1],
          [bx1 - px * w1, cy, bz1 - pz * w1, a1]
        ];
        for (var k = 0; k < 6; k++) {
          var o = fxAddCount * FLOATS_FX;
          fxAddData[o] = q[k][0]; fxAddData[o + 1] = q[k][1]; fxAddData[o + 2] = q[k][2];
          fxAddData[o + 3] = tintR; fxAddData[o + 4] = tintG; fxAddData[o + 5] = tintB; fxAddData[o + 6] = q[k][3];
          fxAddData[o + 7] = 0; fxAddData[o + 8] = 0; fxAddData[o + 9] = 0;
          fxAddCount++;
        }
      }
    }

    function pushTexQuad(p0, p1, p2, p3, nx, ny, nz, u0, v0, u1, v1, alpha, spec, kind) {
      if (texCount + 6 > MAX_TEX_VERTS) return;
      var verts = [
        [p0, u0, v0], [p1, u1, v0], [p2, u1, v1],
        [p0, u0, v0], [p2, u1, v1], [p3, u0, v1]
      ];
      for (var i = 0; i < 6; i++) {
        var o = texCount * FLOATS_TEX;
        texData[o] = verts[i][0][0]; texData[o + 1] = verts[i][0][1]; texData[o + 2] = verts[i][0][2];
        texData[o + 3] = nx; texData[o + 4] = ny; texData[o + 5] = nz;
        texData[o + 6] = verts[i][1]; texData[o + 7] = verts[i][2];
        texData[o + 8] = alpha; texData[o + 9] = spec; texData[o + 10] = kind;
        texCount++;
      }
    }

    function flushTexBatch(texture, useBlend) {
      if (texCount === 0) return;
      gl.useProgram(texProg);
      gl.uniformMatrix4fv(texLoc.uViewProj, false, vpMat);
      gl.uniform3f(texLoc.uCamPos, camPos[0], camPos[1], camPos[2]);
      gl.uniform3f(texLoc.uLightPos, lightPos[0], lightPos[1], lightPos[2]);
      gl.uniform1f(texLoc.uFever, currentFever);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(texLoc.uTex, 0);

      if (useBlend) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      } else {
        gl.disable(gl.BLEND);
      }

      gl.bindBuffer(gl.ARRAY_BUFFER, texBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, texData.subarray(0, texCount * FLOATS_TEX));
      var stride = FLOATS_TEX * 4;
      gl.enableVertexAttribArray(texLoc.aPos);
      gl.vertexAttribPointer(texLoc.aPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(texLoc.aNorm);
      gl.vertexAttribPointer(texLoc.aNorm, 3, gl.FLOAT, false, stride, 12);
      gl.enableVertexAttribArray(texLoc.aUv);
      gl.vertexAttribPointer(texLoc.aUv, 2, gl.FLOAT, false, stride, 24);
      gl.enableVertexAttribArray(texLoc.aAlpha);
      gl.vertexAttribPointer(texLoc.aAlpha, 1, gl.FLOAT, false, stride, 32);
      gl.enableVertexAttribArray(texLoc.aSpec);
      gl.vertexAttribPointer(texLoc.aSpec, 1, gl.FLOAT, false, stride, 36);
      gl.enableVertexAttribArray(texLoc.aKind);
      gl.vertexAttribPointer(texLoc.aKind, 1, gl.FLOAT, false, stride, 40);
      gl.drawArrays(gl.TRIANGLES, 0, texCount);
      drawCalls++;
      texCount = 0;
    }

    var currentFever = 0;
    var activeBubbles = [];

    /* --- Emit Full-Bleed Desktop Counter & Beveled Board + 48-Seg Porcelain Saucers + Linen Towel --- */
    function emitBoardEnvironment(boardId, isLandscape) {
      var slabHalfW = isLandscape ? 7.4 : HALF_BW;
      var slabHalfH = HALF_BH;
      var slabThick = 0.24;

      var sideCol = boardId === "bluestone_slab" ? [0.22, 0.28, 0.32]
        : (boardId === "iron_hoop_stump" ? [0.18, 0.17, 0.20]
        : (boardId === "bamboo_drain" ? [0.62, 0.44, 0.20] : [0.40, 0.19, 0.08]));
      emitBox(0, -slabThick * 0.5 - 0.006, 0, slabHalfW * 2 + 0.06, slabThick, slabHalfH * 2 + 0.06, 0, 0, 0, sideCol, 0.35, boardId === "iron_hoop_stump" ? 0.65 : 0.05, 0);

      if (boardId === "iron_hoop_stump") {
        for (var rv = -4; rv <= 4; rv++) {
          emitSphere(rv * 0.55, -0.10, slabHalfH + 0.04, 0.042, 0.042, 0.028, 8, 6, [0.48, 0.46, 0.50], 0.86, 0.85, 0);
          emitSphere(rv * 0.55, -0.10, -slabHalfH - 0.04, 0.042, 0.042, 0.028, 8, 6, [0.48, 0.46, 0.50], 0.86, 0.85, 0);
        }
      }

      /* Folded blue-and-white cotton cloth napkin seated naturally on the warm wood counter! */
      var nx = isLandscape ? -3.45 : -1.94;
      var ny = 0.024;
      var nz = isLandscape ? 2.68 : 3.06;
      var cN = Math.cos(0.42), sN = Math.sin(0.42);
      emitBox(nx, ny, nz, 1.38, 0.042, 1.18, 0.42, 0, 0, [0.93, 0.92, 0.87], 0.14, 0, 0);
      emitBox(nx + sN * (-0.34), ny + 0.023, nz + cN * (-0.34), 1.36, 0.005, 0.050, 0.42, 0, 0, [0.16, 0.30, 0.54], 0.12, 0, 0);
      emitBox(nx + sN * (-0.43), ny + 0.023, nz + cN * (-0.43), 1.36, 0.005, 0.022, 0.42, 0, 0, [0.16, 0.30, 0.54], 0.12, 0, 0);
      pushShadowEllipse(nx, nz, 0.80, 0.68, 0.42, 0.32, 0.06);

      /* Smooth 48-segment Cobalt-Rimmed Porcelain Lemon Saucer + 2 Real 3D Extruded Half-Lemons! */
      var lx = isLandscape ? 3.22 : 1.78;
      var ly = 0.002;
      var lz = isLandscape ? -2.42 : -2.92;
      emitPorcelainDish(lx, ly, lz, 0.58, 0.11, false);
      emitHalfLemon3D(lx - 0.13, ly + 0.18, lz + 0.07, 0.23, 0.18, -0.15);
      emitHalfLemon3D(lx + 0.15, ly + 0.19, lz - 0.08, 0.22, -0.14, 0.18);
      pushShadowEllipse(lx, lz, 0.62, 0.62, 0, 0.36, 0.12);

      /* Smooth 48-segment Porcelain Soy Sauce Dish seated on right wood counter in landscape */
      if (isLandscape) {
        var dx = 3.36, dz = 0.95;
        emitPorcelainDish(dx, 0.002, dz, 0.44, 0.10, true);
        pushShadowEllipse(dx, dz, 0.48, 0.48, 0, 0.34, 0.10);
      }
    }

    /* --- Smooth High-Segment Fish Profile & Color Helper (Shared by Live Fish & Anatomical Slices!) --- */
    function fishProfileRadius(u) {
      /* Authentic 2.55:1 streamlined mackerel/carp body contour */
      if (u < 0.28) {
        var t0 = u / 0.28;
        return Math.max(0.02, Math.pow(Math.sin(t0 * PI * 0.5), 0.72));
      }
      var t1 = (u - 0.28) / 0.72;
      var body = Math.pow(Math.cos(t1 * PI * 0.46), 1.12);
      return Math.max(0.11, body);
    }

    function fishSkinColor(pal, u, phi, t, isDecoy, outRgb) {
      var cp = Math.cos(phi);
      var dorsalT = clamp(cp * 0.5 + 0.5, 0, 1);
      var cr, cg, cb;
      if (pal.pattern === "rainbow") {
        var hue = (0.50 - u * 0.68 + Math.sin(t * 1.4) * 0.04 + 1.0) % 1.0;
        hslToRgb(hue, 0.88, 0.52, tmpRgb);
        cr = lerp(pal.belly[0], tmpRgb[0], Math.pow(dorsalT, 0.58));
        cg = lerp(pal.belly[1], tmpRgb[1], Math.pow(dorsalT, 0.58));
        cb = lerp(pal.belly[2], tmpRgb[2], Math.pow(dorsalT, 0.58));
      } else if (pal.pattern === "chameleon") {
        var chue = (0.46 + u * 0.25 + t * 0.12) % 1.0;
        hslToRgb(chue, 0.74, 0.48, tmpRgb);
        cr = lerp(pal.belly[0], tmpRgb[0], dorsalT);
        cg = lerp(pal.belly[1], tmpRgb[1], dorsalT);
        cb = lerp(pal.belly[2], tmpRgb[2], dorsalT);
      } else {
        if (dorsalT > 0.50) {
          var bt = (dorsalT - 0.50) / 0.50;
          cr = lerp(pal.flank[0], pal.back[0], bt);
          cg = lerp(pal.flank[1], pal.back[1], bt);
          cb = lerp(pal.flank[2], pal.back[2], bt);
        } else {
          var vt = dorsalT / 0.50;
          cr = lerp(pal.belly[0], pal.flank[0], vt);
          cg = lerp(pal.belly[1], pal.flank[1], vt);
          cb = lerp(pal.belly[2], pal.flank[2], vt);
        }
        /* Subtle mackerel chevron striping */
        if (pal.pattern === "mackerel" && dorsalT > 0.56 && u > 0.22 && u < 0.88) {
          var chev = Math.sin(u * 42.0 - Math.abs(Math.sin(phi)) * 4.5);
          if (chev > 0.35) {
            var amt = clamp((chev - 0.35) * 0.9, 0, 0.58);
            cr = lerp(cr, pal.stripe[0], amt); cg = lerp(cg, pal.stripe[1], amt); cb = lerp(cb, pal.stripe[2], amt);
          }
        } else if ((pal.pattern === "grouper" || pal.pattern === "spotted" || pal.pattern === "puffer") && dorsalT > 0.42) {
          var spot = Math.sin(u * 26.0) * Math.cos(phi * 5.0);
          if (spot > 0.52) {
            cr = lerp(cr, pal.stripe[0], 0.55); cg = lerp(cg, pal.stripe[1], 0.55); cb = lerp(cb, pal.stripe[2], 0.55);
          }
        } else if (pal.pattern === "destiny") {
          var kw = Math.sin(u * 9.5 + cp * 2.0);
          if (kw > 0.32 && dorsalT > 0.32) { cr = 0.96; cg = 0.18; cb = 0.12; }
          else if (kw < -0.52 && dorsalT > 0.42) { cr = 0.98; cg = 0.78; cb = 0.22; }
        } else if (pal.pattern === "koi_fire" && Math.sin(u * 12.0 - t * 2.0) > 0.28 && dorsalT > 0.28) {
          cr = 1.0; cg = 0.46; cb = 0.08;
        }
      }
      /* Curved gill operculum line at u ~ 0.23 */
      var gillDist = Math.abs(u - (0.23 - 0.03 * Math.cos(phi * 2.0)));
      if (gillDist < 0.016 && dorsalT > 0.18 && dorsalT < 0.85) {
        var gShade = 0.72 + (gillDist / 0.016) * 0.28;
        cr *= gShade; cg *= gShade; cb *= gShade;
      }
      if (isDecoy) {
        cr = lerp(cr, 0.38, 0.52); cg = lerp(cg, 0.72, 0.52); cb = lerp(cb, 0.98, 0.52);
      }
      outRgb[0] = cr; outRgb[1] = cg; outRgb[2] = cb;
    }

    /* --- Smooth High-Segment 26x28 3D Demon Fish + Live Jump/Pitch/Roll/Spine-Arch + 64-Seg Skirt! --- */
    function emitFish(fish, t, cleaver) {
      if (!fish) return;
      var pal = resolveFishPalette(fish);
      var wx = (fish.x || 0) * WORLD_SCALE;
      var wz = (fish.y || 0) * WORLD_SCALE;
      var elev = Math.max(0, (fish.z || 0) * WORLD_SCALE);
      var sc = fish.scale || 1.0;
      var yaw = fish.angle !== undefined ? fish.angle : 0;
      var pitch = fish.pitch !== undefined ? fish.pitch : 0;
      var fishRoll = fish.roll !== undefined ? fish.roll : 0;
      var isDance = fish.state === "taunt_dance" || fish.prop === "flamenco";
      var isPuffed = !!(fish.puffed || fish.state === "puffed");
      var isDizzy = fish.state === "stunned" || fish.expression === "dizzy";
      var isDecoy = !!fish.isDecoy;
      var dancePhase = fish.dancePhase !== undefined ? fish.dancePhase : t * 8.2;

      var bodyLen = pal.len * sc;
      var segLen = bodyLen / (LONG_N - 1);
      var baseRadX = pal.radX * sc * (isPuffed ? 1.56 : 1.0);
      var baseRadY = pal.radY * sc * (isPuffed ? 1.48 : 1.0);

      var spineAngles = fish.spineAngles;
      var spinePitch = fish.spinePitch;
      var mouthOpen = fish.mouthOpen !== undefined ? fish.mouthOpen : (0.18 + Math.max(0, Math.sin(t * 4.0)) * 0.25);
      var finFlare = fish.finFlare !== undefined ? fish.finFlare : 0.45;
      var flopPulse = fish.flopPulse || 0;
      var breath = 1.0 + Math.sin(t * 5.2 + wx * 2.0) * 0.034;
      /* When dancing, fish stands jauntily upright tilted toward camera (like t_110.jpg!) */
      var standUp = isDance ? 0.68 + Math.sin(dancePhase) * 0.09 : 0.0;
      var baseY = baseRadX * 0.78 + elev + (isDance ? 0.36 + Math.abs(Math.sin(dancePhase)) * 0.14 : 0);

      /* Interpolate 14-segment sim spineAngles & spinePitch smoothly onto 26 longitudinal rings with DRAMATIC C-curl & S-whip! */
      var sx0 = 0, sz0 = 0;
      for (var i = 0; i < LONG_N; i++) {
        var u = i / (LONG_N - 1);
        var segBend = 0;
        if (spineAngles && spineAngles.length > 1) {
          var fIdx = u * (spineAngles.length - 1);
          var i0 = Math.floor(fIdx), i1 = Math.min(spineAngles.length - 1, i0 + 1);
          segBend = lerp(spineAngles[i0], spineAngles[i1], fIdx - i0);
        } else {
          segBend = Math.sin(t * (isDance ? 12.0 : 8.2) - u * 3.8) * (isDance ? 0.52 : 0.36) * u;
        }
        var curAng = yaw + segBend * 1.15;
        if (i > 0) {
          sx0 -= Math.cos(curAng) * segLen;
          sz0 -= Math.sin(curAng) * segLen;
        }
        rawSpX[i] = sx0;
        rawSpZ[i] = sz0;
        spTx[i] = Math.cos(curAng);
        spTz[i] = Math.sin(curAng);
      }

      var pivIdx = 11;
      var pivX = rawSpX[pivIdx], pivZ = rawSpZ[pivIdx];
      var sinPitch = Math.sin(pitch);
      for (var j = 0; j < LONG_N; j++) {
        var u2 = j / (LONG_N - 1);
        var dx = rawSpX[j] - pivX;
        var dz = rawSpZ[j] - pivZ;
        var archY = 0;
        if (spinePitch && spinePitch.length > 1) {
          var pIdx = u2 * (spinePitch.length - 1);
          var pi0 = Math.floor(pIdx), pi1 = Math.min(spinePitch.length - 1, pi0 + 1);
          archY = lerp(spinePitch[pi0], spinePitch[pi1], pIdx - pi0) * 1.34 * sc;
        } else {
          archY = Math.pow(Math.abs(u2 - 0.44) * 1.85, 1.4) * (0.48 + 0.24 * Math.sin(t * 7.5)) * sc;
        }
        var pitchH = (0.42 - u2) * bodyLen * sinPitch * 1.15;
        var standH = standUp * (0.54 - u2) * bodyLen * 0.88;
        /* Authentic 3D geometric foreshortening when head & tail curl HIGH UP off the wooden board! */
        var curlSquash = clamp(1.0 - standUp * 0.42 - Math.max(0, archY) * 0.24, 0.46, 1.0);
        spX[j] = wx + dx * curlSquash;
        spZ[j] = wz + dz * curlSquash;
        spY[j] = Math.max(baseRadX * 0.30, baseY + standH + pitchH + archY);
      }

      /* 3-Part Articulated Detached Cast Shadows (Head / Belly / Tail) — makes head-lift, tail-lift & jumps POP in 3D! */
      var shAlpha = isDecoy ? 0.14 : 0.42;
      pushShadowEllipse(spX[3],  spZ[3],  bodyLen * 0.20, baseRadY * 0.82, yaw, shAlpha, spY[3]);
      pushShadowEllipse(spX[12], spZ[12], bodyLen * 0.28, baseRadY * 1.06, yaw, shAlpha * 1.05, spY[12]);
      pushShadowEllipse(spX[23], spZ[23], bodyLen * 0.22, baseRadY * 0.68, yaw, shAlpha * 0.90, spY[23]);

      /* Soy ink footprints trail */
      if (fish.footprints && fish.footprints.length && !isDecoy) {
        for (var fp = 0; fp < fish.footprints.length; fp++) {
          var fpt = fish.footprints[fp];
          var fa = clamp((fpt.ttl || 0.5) * 0.42, 0.05, 0.38);
          pushShadowEllipse((fpt.x || 0) * WORLD_SCALE, (fpt.y || 0) * WORLD_SCALE, 0.15, 0.08, fpt.angle || 0, fa, 0.01);
        }
      }

      /* Subtle status telegraph halos (refined thin feathered glow, ZERO chunky donuts!) */
      if (fish.poseFreeze && fish.poseFreeze > 0) {
        pushFxRing(true, wx, 0.022, wz, 0.74, 0.86, 32, 1.0, 0.94, 0.42, 0.62);
      }
      if (fish.frozen && fish.frozen > 0) {
        pushFxRing(true, wx, 0.020, wz, 0.60, 0.72, 28, 0.58, 0.94, 1.0, 0.48);
      }
      if (fish.spicy && fish.spicy > 0) {
        pushFxRing(true, wx, 0.020, wz, 0.56, 0.68, 28, 1.0, 0.32, 0.10, 0.48);
      }

      /* Loft smooth 26x28 3D fish body surface with FULL 360° FREE BARREL ROLL & 180° SIDE FLIP! */
      var scaleMixVal = 0.85 + (pal.irid > 0.35 ? 1.0 + pal.irid : 0.0);
      if (isDecoy) scaleMixVal = 0.35;
      var rollBias = (isDance ? Math.sin(dancePhase) * 0.52 : 0.26) + fishRoll;
      var cR = Math.cos(rollBias), sR = Math.sin(rollBias);

      for (var s = 0; s < LONG_N; s++) {
        var us = s / (LONG_N - 1);
        var prof = fishProfileRadius(us);
        /* Gentle dorsal-ventral asymmetry so fish back arches prouder than belly */
        var rSide = baseRadX * prof * breath;
        var rDor = baseRadY * prof;
        /* Local basis along spine: forward=(tx,0,tz), dorsal-up-on-screen=(tz,0,-tx) so back & flower sit on TOP! */
        var tx = spTx[s], tz = spTz[s];
        var rx = tz, rz = -tx;

        for (var k = 0; k < RAD_N; k++) {
          var phi = (k / RAD_N) * TWO_PI;
          var cp = Math.cos(phi), sp = Math.sin(phi);
          /* Subtle sculpted mouth dimple at snout u=0 */
          var mouthPush = (s === 0 && cp < 0) ? 0.04 * sc : 0;
          var dorScale = cp > 0 ? 1.06 : 0.94;
          var localH = cp * rDor * dorScale;
          var localW = sp * rSide;
          var wyOff = localW * cR + localH * sR;
          var latOff = localH * cR - localW * sR;

          var idx3 = (s * RAD_N + k) * 3;
          ringPts[idx3]     = spX[s] + rx * latOff - tx * mouthPush;
          ringPts[idx3 + 1] = spY[s] + wyOff;
          ringPts[idx3 + 2] = spZ[s] + rz * latOff - tz * mouthPush;

          var nx = rx * (cp * cR - sp * sR);
          var ny = sp * cR + cp * sR;
          var nz = rz * (cp * cR - sp * sR);
          var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
          ringNrm[idx3] = nx / nl; ringNrm[idx3 + 1] = ny / nl; ringNrm[idx3 + 2] = nz / nl;

          fishSkinColor(pal, us, phi, t, isDecoy, tmpRgb);
          ringCol[idx3] = tmpRgb[0]; ringCol[idx3 + 1] = tmpRgb[1]; ringCol[idx3 + 2] = tmpRgb[2];
        }
      }

      for (var s2 = 0; s2 < LONG_N - 1; s2++) {
        var u0 = (s2 / (LONG_N - 1)) * 2.4;
        var u1 = ((s2 + 1) / (LONG_N - 1)) * 2.4;
        for (var k2 = 0; k2 < RAD_N; k2++) {
          var kn = (k2 + 1) % RAD_N;
          var i00 = (s2 * RAD_N + k2) * 3;
          var i10 = ((s2 + 1) * RAD_N + k2) * 3;
          var i01 = (s2 * RAD_N + kn) * 3;
          var i11 = ((s2 + 1) * RAD_N + kn) * 3;
          var v0 = k2 / RAD_N, v1 = (k2 + 1) / RAD_N;

          pushLitVert(ringPts[i00], ringPts[i00 + 1], ringPts[i00 + 2], ringNrm[i00], ringNrm[i00 + 1], ringNrm[i00 + 2], ringCol[i00], ringCol[i00 + 1], ringCol[i00 + 2], u0, v0, pal.gloss, pal.metal, scaleMixVal);
          pushLitVert(ringPts[i10], ringPts[i10 + 1], ringPts[i10 + 2], ringNrm[i10], ringNrm[i10 + 1], ringNrm[i10 + 2], ringCol[i10], ringCol[i10 + 1], ringCol[i10 + 2], u1, v0, pal.gloss, pal.metal, scaleMixVal);
          pushLitVert(ringPts[i11], ringPts[i11 + 1], ringPts[i11 + 2], ringNrm[i11], ringNrm[i11 + 1], ringNrm[i11 + 2], ringCol[i11], ringCol[i11 + 1], ringCol[i11 + 2], u1, v1, pal.gloss, pal.metal, scaleMixVal);

          pushLitVert(ringPts[i00], ringPts[i00 + 1], ringPts[i00 + 2], ringNrm[i00], ringNrm[i00 + 1], ringNrm[i00 + 2], ringCol[i00], ringCol[i00 + 1], ringCol[i00 + 2], u0, v0, pal.gloss, pal.metal, scaleMixVal);
          pushLitVert(ringPts[i11], ringPts[i11 + 1], ringPts[i11 + 2], ringNrm[i11], ringNrm[i11 + 1], ringNrm[i11 + 2], ringCol[i11], ringCol[i11 + 1], ringCol[i11 + 2], u1, v1, pal.gloss, pal.metal, scaleMixVal);
          pushLitVert(ringPts[i01], ringPts[i01 + 1], ringPts[i01 + 2], ringNrm[i01], ringNrm[i01 + 1], ringNrm[i01 + 2], ringCol[i01], ringCol[i01 + 1], ringCol[i01 + 2], u0, v1, pal.gloss, pal.metal, scaleMixVal);
        }
      }

      /* --- Subdivided Curved Organic Fins with Delicate Fin-Ray Shading (ZERO Cardboard Triangles!) --- */
      var fc = pal.fin;
      var finWag = Math.sin(t * (isDance ? 14.0 : 8.0) + wx);

      /* 1. Curved Ribbed Dorsal Crest Fin (10 segments along spine 6..16, on TOP dorsal back!) */
      for (var ds = 6; ds < 16; ds++) {
        var f0 = (ds - 6) / 10, f1 = (ds - 5) / 10;
        var r0x = spTz[ds], r0z = -spTx[ds];
        var r1x = spTz[ds + 1], r1z = -spTx[ds + 1];
        var prof0 = fishProfileRadius(ds / (LONG_N - 1));
        var prof1 = fishProfileRadius((ds + 1) / (LONG_N - 1));
        var hBase0 = baseRadY * prof0 * 0.92, hBase1 = baseRadY * prof1 * 0.92;
        var hTip0 = hBase0 + baseRadY * (0.58 * Math.sin(f0 * PI) + 0.16 * (1 - f0));
        var hTip1 = hBase1 + baseRadY * (0.58 * Math.sin(f1 * PI) + 0.16 * (1 - f1));
        var rayShade = 0.88 + 0.16 * Math.sin(ds * 2.6);
        var dColR = fc[0] * rayShade, dColG = fc[1] * rayShade, dColB = fc[2] * rayShade;
        var b0x = spX[ds] + r0x * hBase0 * cR, b0y = spY[ds] + hBase0 * sR, b0z = spZ[ds] + r0z * hBase0 * cR;
        var b1x = spX[ds + 1] + r1x * hBase1 * cR, b1y = spY[ds + 1] + hBase1 * sR, b1z = spZ[ds + 1] + r1z * hBase1 * cR;
        var t0x = spX[ds] + r0x * hTip0 * cR - spTx[ds] * 0.08, t0y = spY[ds] + hTip0 * sR + 0.05 + finWag * 0.025, t0z = spZ[ds] + r0z * hTip0 * cR - spTz[ds] * 0.08;
        var t1x = spX[ds + 1] + r1x * hTip1 * cR - spTx[ds + 1] * 0.08, t1y = spY[ds + 1] + hTip1 * sR + 0.05 - finWag * 0.025, t1z = spZ[ds + 1] + r1z * hTip1 * cR - spTz[ds + 1] * 0.08;
        pushLitVert(b0x, b0y, b0z, 0, 0.96, 0.25, dColR, dColG, dColB, 0, 0, 0.74, 0.14, 0);
        pushLitVert(b1x, b1y, b1z, 0, 0.96, 0.25, dColR, dColG, dColB, 1, 0, 0.74, 0.14, 0);
        pushLitVert(t1x, t1y, t1z, 0, 0.96, 0.25, dColR * 1.08, dColG * 1.08, dColB * 1.08, 1, 1, 0.74, 0.14, 0);
        pushLitVert(b0x, b0y, b0z, 0, 0.96, 0.25, dColR, dColG, dColB, 0, 0, 0.74, 0.14, 0);
        pushLitVert(t1x, t1y, t1z, 0, 0.96, 0.25, dColR * 1.08, dColG * 1.08, dColB * 1.08, 1, 1, 0.74, 0.14, 0);
        pushLitVert(t0x, t0y, t0z, 0, 0.96, 0.25, dColR * 1.08, dColG * 1.08, dColB * 1.08, 0, 1, 0.74, 0.14, 0);
      }

      /* 2. Twin Left & Right Sleek Swept Pectoral Fins (tucked cleanly along flanks through full 360° barrel rolls!) */
      var pRx = spTz[6], pRz = -spTx[6], pTx = spTx[6], pTz = spTz[6];
      var flap = Math.sin(t * (isDance ? 17.0 : (11.5 + finFlare * 6.0))) * (0.12 + finFlare * 0.10);
      var pfLen = (0.28 + finFlare * 0.08) * sc;
      var pfBaseCol = [lerp(pal.flank[0], fc[0], 0.56), lerp(pal.flank[1], fc[1], 0.56), lerp(pal.flank[2], fc[2], 0.56)];
      for (var pfSide = -1; pfSide <= 1; pfSide += 2) {
        var pfLat = -baseRadY * 0.24;
        var pfSideOff = pfSide * baseRadX * 0.60;
        var pfRootX = spX[6] + pRx * (pfLat * cR - pfSideOff * sR);
        var pfRootY = spY[6] + (pfSideOff * cR + pfLat * sR);
        var pfRootZ = spZ[6] + pRz * (pfLat * cR - pfSideOff * sR);
        var outLat = -pfSide * sR;
        var outY = pfSide * cR;
        for (var pf = 0; pf < 5; pf++) {
          var pa0 = 0.08 + (pf / 5) * 0.68, pa1 = 0.08 + ((pf + 1) / 5) * 0.68;
          var pl0 = pfLen * (0.64 + 0.36 * Math.sin(((pf + 0.5) / 5) * PI));
          var pl1 = pfLen * (0.64 + 0.36 * Math.sin(((pf + 1.5) / 5) * PI));
          var spread0 = (0.07 + Math.abs(flap) * 0.16 + finFlare * 0.05) * sc;
          var p1x = pfRootX - pTx * Math.cos(pa0) * pl0 + pRx * (outLat * spread0 - Math.sin(pa0) * pl0 * 0.42 * cR);
          var p1y = pfRootY + outY * (spread0 + flap * pfSide * 0.14 * sc) - Math.sin(pa0) * pl0 * 0.34 * sR;
          var p1z = pfRootZ - pTz * Math.cos(pa0) * pl0 + pRz * (outLat * spread0 - Math.sin(pa0) * pl0 * 0.42 * cR);
          var p2x = pfRootX - pTx * Math.cos(pa1) * pl1 + pRx * (outLat * spread0 - Math.sin(pa1) * pl1 * 0.42 * cR);
          var p2y = pfRootY + outY * (spread0 + flap * pfSide * 0.14 * sc) - Math.sin(pa1) * pl1 * 0.34 * sR;
          var p2z = pfRootZ - pTz * Math.cos(pa1) * pl1 + pRz * (outLat * spread0 - Math.sin(pa1) * pl1 * 0.42 * cR);
          var rs = 0.94 + (pf % 2) * 0.10;
          pushLitVert(pfRootX, pfRootY, pfRootZ, 0, 0.98, 0.18, pfBaseCol[0] * rs, pfBaseCol[1] * rs, pfBaseCol[2] * rs, 0, 0, 0.82, 0.18, 0);
          pushLitVert(p1x, p1y, p1z, 0, 0.98, 0.18, pfBaseCol[0] * rs * 1.08, pfBaseCol[1] * rs * 1.08, pfBaseCol[2] * rs * 1.08, 1, 0, 0.82, 0.18, 0);
          pushLitVert(p2x, p2y, p2z, 0, 0.98, 0.18, pfBaseCol[0] * rs * 1.08, pfBaseCol[1] * rs * 1.08, pfBaseCol[2] * rs * 1.08, 1, 1, 0.82, 0.18, 0);
        }
      }

      /* 2.5 Sleek Recessed Articulated Lower Jaw & Subtle Shaded Mouth Cleft (NEVER a protruding nose ball!) */
      if (mouthOpen > 0.20) {
        var mBack = 0.075 * sc;
        var mX = spX[0] - spTx[0] * mBack;
        var mY = spY[0] + 0.01 * sc;
        var mZ = spZ[0] - spTz[0] * mBack;
        var mRx = spTz[0], mRz = -spTx[0];
        var jawDrop = (0.04 + mouthOpen * 0.055) * sc;
        /* Recessed dark interior mouth cleft tucked cleanly under snout */
        emitSphere(mX - mRx * (0.055 * sc), mY + 0.01 * sc, mZ - mRz * (0.055 * sc), 0.036 * sc, 0.028 * sc, 0.036 * sc, 8, 6, [0.16, 0.14, 0.18], 0.45, 0, 0);
        /* Silver-pearl sculpted lower jaw lip opening beneath the cleft */
        emitSphere(mX + spTx[0] * 0.025 * sc - mRx * jawDrop, mY, mZ + spTz[0] * 0.025 * sc - mRz * jawDrop, 0.052 * sc, 0.028 * sc, 0.044 * sc, 10, 6, pal.flank, 0.88, 0.25, 0);
      }

      /* 3. Graceful Subdivided Forked Swallowtail Caudal Fin (10 smooth curved rays with UP normals!) */
      var tIdx = LONG_N - 1;
      var tailBaseX = spX[tIdx], tailBaseY = spY[tIdx], tailBaseZ = spZ[tIdx];
      var tTx = spTx[tIdx], tTz = spTz[tIdx], tRx = tTz, tRz = -tTx;
      var tLen = (pal.pattern === "destiny" ? 0.84 : 0.62) * sc;
      var tSpr = (pal.pattern === "destiny" ? 0.56 : 0.44) * sc;
      var tCol = pal.pattern === "rainbow" ? [0.22, 0.94, 0.58] : fc;
      var tailRays = 10;
      for (var tr = 0; tr < tailRays; tr++) {
        var s0 = (tr / tailRays) * 2.0 - 1.0;
        var s1 = ((tr + 1) / tailRays) * 2.0 - 1.0;
        var ext0 = tLen * (0.50 + 0.50 * Math.pow(Math.abs(s0), 0.78));
        var ext1 = tLen * (0.50 + 0.50 * Math.pow(Math.abs(s1), 0.78));
        var lat0 = s0 * tSpr, lat1 = s1 * tSpr;
        var wav0 = Math.sin(t * 10.5 + s0 * 1.4) * 0.055;
        var wav1 = Math.sin(t * 10.5 + s1 * 1.4) * 0.055;
        var q0x = tailBaseX - tTx * ext0 + tRx * lat0 * cR;
        var q0y = tailBaseY + lat0 * sR + wav0;
        var q0z = tailBaseZ - tTz * ext0 + tRz * lat0 * cR;
        var q1x = tailBaseX - tTx * ext1 + tRx * lat1 * cR;
        var q1y = tailBaseY + lat1 * sR + wav1;
        var q1z = tailBaseZ - tTz * ext1 + tRz * lat1 * cR;
        var rSh = 0.88 + (tr % 2) * 0.14;
        pushLitVert(tailBaseX, tailBaseY, tailBaseZ, 0, 0.96, 0.22, tCol[0] * rSh, tCol[1] * rSh, tCol[2] * rSh, 0, 0, 0.82, 0.16, 0);
        pushLitVert(q0x, q0y, q0z, 0, 0.96, 0.22, tCol[0] * rSh * 1.06, tCol[1] * rSh * 1.06, tCol[2] * rSh * 1.06, 1, 0, 0.82, 0.16, 0);
        pushLitVert(q1x, q1y, q1z, 0, 0.96, 0.22, tCol[0] * rSh * 1.06, tCol[1] * rSh * 1.06, tCol[2] * rSh * 1.06, 1, 1, 0.82, 0.16, 0);
      }

      /* --- Twin Left & Right Flush-Seated Glossy 3D Eyes (sleek head contour through full 360° barrel rolls!) --- */
      var hIdx = 3;
      var hX = spX[hIdx], hY = spY[hIdx], hZ = spZ[hIdx];
      var hTx = spTx[hIdx], hTz = spTz[hIdx], hRx = hTz, hRz = -hTx;
      var headProf = fishProfileRadius(hIdx / (LONG_N - 1));
      var eyeLat = baseRadY * headProf * 0.24;
      var eyeSideMag = baseRadX * headProf * 0.54;
      var eyeR = 0.076 * sc * (fish.expression === "panic" ? 1.14 : 1.0);
      var eyeX = hX, eyeY = hY, eyeZ = hZ;

      for (var eSide = -1; eSide <= 1; eSide += 2) {
        var eUp = eSide * eyeSideMag;
        var exS = hX + hRx * (eyeLat * cR - eUp * sR);
        var eyS = hY + (eUp * cR + eyeLat * sR);
        var ezS = hZ + hRz * (eyeLat * cR - eUp * sR);
        /* Outward surface normal for this eye */
        var enX = hRx * (-eSide * sR), enY = eSide * cR, enZ = hRz * (-eSide * sR);
        if (eSide > 0) { eyeX = exS; eyeY = eyS; eyeZ = ezS; }

        emitSphere(exS, eyS, ezS, eyeR * 0.98, eyeR * 0.72, eyeR * 0.98, 10, 8, [0.14, 0.20, 0.26], 0.65, 0.1, 0);
        emitSphere(exS + enX * eyeR * 0.10, eyS + enY * eyeR * 0.10, ezS + enZ * eyeR * 0.10, eyeR * 0.86, eyeR * 0.68, eyeR * 0.86, 10, 8,
          fish.expression === "panic" ? [1.0, 1.0, 1.0] : pal.iris, 0.95, 0.05, 0);

        var lookX = 0, lookZ = 0;
        if (cleaver) {
          var dlx = (cleaver.x || 0) * WORLD_SCALE - exS;
          var dlz = (cleaver.y || 0) * WORLD_SCALE - ezS;
          var dlen = Math.sqrt(dlx * dlx + dlz * dlz) || 1;
          lookX = (dlx / dlen) * eyeR * 0.18;
          lookZ = (dlz / dlen) * eyeR * 0.18;
        }
        if (isDizzy) {
          lookX = Math.cos(t * 14.0) * eyeR * 0.22;
          lookZ = Math.sin(t * 14.0) * eyeR * 0.22;
        }
        var pupR = eyeR * (fish.expression === "panic" ? 0.42 : 0.62);
        emitSphere(exS + enX * eyeR * 0.34 + lookX, eyS + enY * eyeR * 0.34, ezS + enZ * eyeR * 0.34 + lookZ, pupR, pupR * 0.64, pupR, 8, 6, [0.03, 0.04, 0.06], 0.98, 0.14, 0);
        emitSphere(exS + enX * eyeR * 0.56 + lookX - eyeR * 0.14, eyS + enY * eyeR * 0.56, ezS + enZ * eyeR * 0.56 + lookZ - eyeR * 0.14, eyeR * 0.20, eyeR * 0.16, eyeR * 0.20, 6, 4, [1.0, 1.0, 1.0], 1.0, 0, -0.85);
      }

      if (fish.expression === "happy" || fish.state === "tamed") {
        emitSphere(eyeX - hRx * 0.14 - hTx * 0.08, eyeY - 0.02, eyeZ - hRz * 0.14 - hTz * 0.08, 0.068 * sc, 0.022, 0.068 * sc, 8, 4, [1.0, 0.48, 0.56], 0.35, 0, 0);
      }

      if (isDizzy) {
        for (var st = 0; st < 3; st++) {
          var sa = t * 6.5 + (st / 3) * TWO_PI;
          emitSphere(hX + Math.cos(sa) * 0.26, hY + 0.54, hZ + Math.sin(sa) * 0.26, 0.052, 0.052, 0.052, 8, 6, [1.0, 0.90, 0.26], 0.9, 0.2, -0.7);
        }
      }

      /* Pufferfish smooth conical spines when inflated */
      if (isPuffed) {
        for (var pk = 0; pk < 20; pk++) {
          var pa = (pk / 20) * TWO_PI;
          var pe = ((pk % 3) - 1) * 0.52;
          var spBaseX = spX[8] + Math.cos(pa) * baseRadX * 0.90;
          var spBaseY = spY[8] + Math.sin(pe) * baseRadX * 0.72 + 0.10;
          var spBaseZ = spZ[8] + Math.sin(pa) * baseRadY * 0.90;
          emitSphere(spBaseX, spBaseY, spBaseZ, 0.036, 0.095, 0.036, 6, 5, [0.96, 0.92, 0.78], 0.72, 0.1, 0);
        }
      }

      /* --- 5 Attachable 3D Comedy Props --- */
      var prop = fish.prop || (isDance ? "flamenco" : "");
      if (prop === "flamenco") {
        /* 1. SMOOTH 64-SEGMENT DOUBLE-TIER UNDULATING RUFFLED FLAMENCO SKIRT (ZERO origami spikes!) */
        var wIdx = 12;
        var wX = spX[wIdx], wY = spY[wIdx], wZ = spZ[wIdx];
        var wTx = spTx[wIdx], wTz = spTz[wIdx], wRx = -wTz, wRz = wTx;
        var skirtLen = 0.60 * sc;
        var rWaist = baseRadY * 0.88;
        var rHem = baseRadY * 1.78;
        var tiltFwd = 0.44;
        var tierU = [0.00, 0.20, 0.55, 0.90, 1.00];
        var tierCol = [
          [1.00, 0.84, 0.18], /* Gold waistband top */
          [0.98, 0.76, 0.14], /* Gold scalloped waist edge */
          [0.92, 0.09, 0.24], /* Velvet crimson mid-flounce */
          [0.84, 0.06, 0.20], /* Deep crimson lower ruffle */
          [1.00, 0.90, 0.60]  /* Cream-gold wavy scalloped hem */
        ];

        for (var ti = 0; ti < SK_TIERS; ti++) {
          var tu = tierU[ti];
          var ax = tu * skirtLen;
          /* Graceful bell-curve flare */
          var baseR = lerp(rWaist, rHem, Math.pow(tu, 0.86));
          var waveAmp = tu * tu * 0.13 * sc;
          var tc = tierCol[ti];
          for (var si = 0; si < SK_SEG; si++) {
            var a = (si / SK_SEG) * TWO_PI + dancePhase * 0.24;
            var ca = Math.cos(a), sa = Math.sin(a);
            /* Smooth multi-harmonic cloth ruffle wave (8 primary lobes + subtle secondary flutter) */
            var ruffle = (Math.sin(a * 8.0 + dancePhase) * 0.75 + Math.cos(a * 16.0 - dancePhase * 1.4) * 0.25) * waveAmp;
            var rr = baseR + ruffle;
            var ux = wRx * ca - wTx * (sa * tiltFwd);
            var uz = wRz * ca - wTz * (sa * tiltFwd);
            var uy = sa * (1.0 - tiltFwd * 0.34);
            var idxS = (ti * SK_SEG + si) * 3;
            skPts[idxS]     = wX - wTx * ax + ux * rr;
            skPts[idxS + 1] = Math.max(0.05, wY - ax * 0.16 + uy * rr * 0.58 + ruffle * 0.42);
            skPts[idxS + 2] = wZ - wTz * ax + uz * rr;
            var pleatShade = 0.88 + 0.14 * Math.sin(a * 8.0 + dancePhase);
            skCol[idxS] = tc[0] * pleatShade; skCol[idxS + 1] = tc[1] * pleatShade; skCol[idxS + 2] = tc[2] * pleatShade;
          }
        }
        /* Compute smooth analytical cloth vertex normals for velvety satin shading! */
        for (var ti2 = 0; ti2 < SK_TIERS; ti2++) {
          var tPrev = Math.max(0, ti2 - 1), tNext = Math.min(SK_TIERS - 1, ti2 + 1);
          for (var si2 = 0; si2 < SK_SEG; si2++) {
            var sPrev = (si2 + SK_SEG - 1) % SK_SEG, sNext = (si2 + 1) % SK_SEG;
            var ipA = (tNext * SK_SEG + si2) * 3, ipB = (tPrev * SK_SEG + si2) * 3;
            var isA = (ti2 * SK_SEG + sNext) * 3, isB = (ti2 * SK_SEG + sPrev) * 3;
            var dax = skPts[ipA] - skPts[ipB], day = skPts[ipA + 1] - skPts[ipB + 1], daz = skPts[ipA + 2] - skPts[ipB + 2];
            var dsx = skPts[isA] - skPts[isB], dsy = skPts[isA + 1] - skPts[isB + 1], dsz = skPts[isA + 2] - skPts[isB + 2];
            var nxS = day * dsz - daz * dsy;
            var nyS = daz * dsx - dax * dsz;
            var nzS = dax * dsy - day * dsx;
            if (nyS < 0) { nxS = -nxS; nyS = -nyS; nzS = -nzS; }
            var nlS = Math.sqrt(nxS * nxS + nyS * nyS + nzS * nzS) || 1;
            var idxN = (ti2 * SK_SEG + si2) * 3;
            skNrm[idxN] = nxS / nlS; skNrm[idxN + 1] = nyS / nlS; skNrm[idxN + 2] = nzS / nlS;
          }
        }
        for (var ti3 = 0; ti3 < SK_TIERS - 1; ti3++) {
          var glS = ti3 === 0 ? 0.72 : 0.48;
          var mtS = ti3 === 0 ? 0.36 : 0.04;
          for (var si3 = 0; si3 < SK_SEG; si3++) {
            var sn = (si3 + 1) % SK_SEG;
            var a00 = (ti3 * SK_SEG + si3) * 3, a10 = ((ti3 + 1) * SK_SEG + si3) * 3;
            var a01 = (ti3 * SK_SEG + sn) * 3,  a11 = ((ti3 + 1) * SK_SEG + sn) * 3;
            pushLitVert(skPts[a00], skPts[a00 + 1], skPts[a00 + 2], skNrm[a00], skNrm[a00 + 1], skNrm[a00 + 2], skCol[a00], skCol[a00 + 1], skCol[a00 + 2], 0, 0, glS, mtS, 0);
            pushLitVert(skPts[a10], skPts[a10 + 1], skPts[a10 + 2], skNrm[a10], skNrm[a10 + 1], skNrm[a10 + 2], skCol[a10], skCol[a10 + 1], skCol[a10 + 2], 1, 0, glS, mtS, 0);
            pushLitVert(skPts[a11], skPts[a11 + 1], skPts[a11 + 2], skNrm[a11], skNrm[a11 + 1], skNrm[a11 + 2], skCol[a11], skCol[a11 + 1], skCol[a11 + 2], 1, 1, glS, mtS, 0);
            pushLitVert(skPts[a00], skPts[a00 + 1], skPts[a00 + 2], skNrm[a00], skNrm[a00 + 1], skNrm[a00 + 2], skCol[a00], skCol[a00 + 1], skCol[a00 + 2], 0, 0, glS, mtS, 0);
            pushLitVert(skPts[a11], skPts[a11 + 1], skPts[a11 + 2], skNrm[a11], skNrm[a11 + 1], skNrm[a11 + 2], skCol[a11], skCol[a11 + 1], skCol[a11 + 2], 1, 1, glS, mtS, 0);
            pushLitVert(skPts[a01], skPts[a01 + 1], skPts[a01 + 2], skNrm[a01], skNrm[a01 + 1], skNrm[a01 + 2], skCol[a01], skCol[a01 + 1], skCol[a01 + 2], 0, 1, glS, mtS, 0);
          }
        }

        /* 2. Smooth 5-Petal Curved Brow Blossom Perched Cleanly ABOVE Upper Dorsal Forehead (like t_110.jpg!) */
        var bIdx = 5;
        var bRx = spTz[bIdx], bRz = -spTx[bIdx];
        var flX = spX[bIdx] + bRx * (baseRadY * 0.96 * cR);
        var flY = spY[bIdx] + baseRadX * 0.72 + 0.10;
        var flZ = spZ[bIdx] + bRz * (baseRadY * 0.96 * cR);
        for (var pt = 0; pt < 5; pt++) {
          var fAng = (pt / 5) * TWO_PI + t * 1.1;
          var pDist = 0.095 * sc;
          var petX = flX + Math.cos(fAng) * pDist;
          var petZ = flZ + Math.sin(fAng) * pDist;
          emitSphere(petX, flY + 0.015, petZ, 0.088 * sc, 0.036 * sc, 0.088 * sc, 12, 8, [0.96, 0.12, 0.24], 0.58, 0, 0);
        }
        emitSphere(flX, flY + 0.048, flZ, 0.072 * sc, 0.046 * sc, 0.072 * sc, 12, 8, [1.0, 0.88, 0.16], 0.72, 0, -0.15);
      } else if (prop === "sunglasses") {
        var sgX = eyeX + hTx * 0.04, sgY = eyeY + 0.08, sgZ = eyeZ + hTz * 0.04;
        emitBox(sgX + hRx * 0.08, sgY, sgZ + hRz * 0.08, 0.16 * sc, 0.035, 0.20 * sc, yaw, 0, 0, [0.05, 0.06, 0.08], 0.98, 0.35, 0);
        emitBox(sgX - hRx * 0.16, sgY, sgZ - hRz * 0.16, 0.16 * sc, 0.035, 0.20 * sc, yaw, 0, 0, [0.05, 0.06, 0.08], 0.98, 0.35, 0);
        emitBox(sgX - hRx * 0.04, sgY + 0.01, sgZ - hRz * 0.04, 0.04 * sc, 0.028, 0.14 * sc, yaw, 0, 0, [0.94, 0.78, 0.26], 0.9, 0.8, 0);
        emitBox(sgX + hRx * 0.10, sgY + 0.022, sgZ + hRz * 0.10, 0.028 * sc, 0.01, 0.13 * sc, yaw + 0.4, 0, 0, [1.0, 1.0, 1.0], 1.0, 0, -0.6);
      } else if (prop === "umbrella") {
        var uX = spX[8], uY = spY[8] + 0.64 * sc, uZ = spZ[8];
        emitCylinderY(uX, uY - 0.26 * sc, uZ, 0.022, 0.022, 0.54 * sc, 10, [0.64, 0.44, 0.22], [0.52, 0.34, 0.16], 0.4, 0);
        var uRibs = 24, uRad = 0.66 * sc;
        for (var ur = 0; ur < uRibs; ur++) {
          var ua0 = (ur / uRibs) * TWO_PI + t * 2.0;
          var ua1 = ((ur + 1) / uRibs) * TWO_PI + t * 2.0;
          var colU = Math.floor(ur / 2) % 2 === 0 ? [0.94, 0.20, 0.18] : [0.98, 0.92, 0.78];
          pushLitTri(
            uX, uY + 0.18 * sc, uZ,
            uX + Math.cos(ua0) * uRad, uY - 0.04 * sc, uZ + Math.sin(ua0) * uRad,
            uX + Math.cos(ua1) * uRad, uY - 0.04 * sc, uZ + Math.sin(ua1) * uRad,
            colU[0], colU[1], colU[2], 0.52, 0.05, 0
          );
        }
        emitSphere(uX, uY + 0.21 * sc, uZ, 0.055, 0.045, 0.055, 10, 6, [0.92, 0.74, 0.22], 0.85, 0.5, 0);
      } else if (prop === "leek_sword") {
        var lsX = spX[1] + hTx * 0.44 * sc, lsY = spY[1] + 0.08, lsZ = spZ[1] + hTz * 0.44 * sc;
        emitSmoothCurvedTube(lsX, lsY, lsZ, yaw + 0.12, 0.96 * sc, 0.03 * sc, 12, 10,
          function (u) { return (0.046 - u * 0.014) * sc; },
          function (u) { return [lerp(0.95, 0.18, clamp(u * 1.4, 0, 1)), lerp(0.96, 0.68, clamp(u * 1.4, 0, 1)), lerp(0.90, 0.16, clamp(u * 1.4, 0, 1))]; },
          0.74);
      } else if (prop === "pot_armor") {
        var paX = spX[6], paY = spY[6] + baseRadX * 0.84, paZ = spZ[6];
        emitSphere(paX, paY, paZ, 0.42 * sc, 0.24 * sc, 0.42 * sc, 18, 10, [0.24, 0.26, 0.30], 0.88, 0.82, 0);
        emitCylinderY(paX, paY + 0.24 * sc, paZ, 0.085 * sc, 0.065 * sc, 0.095 * sc, 12, [0.52, 0.28, 0.14], [0.42, 0.22, 0.10], 0.45, 0);
      }

      /* Position comic speech bubble cleanly high ABOVE brow (never covering fish face!) */
      var speech = resolveFishSpeech(fish);
      if (speech && !isDecoy) {
        activeBubbles.push({
          text: speech,
          isMusic: isDance,
          x: spX[3] - 0.10,
          y: spY[3] + 1.08 * sc,
          z: spZ[3] - 0.72 * sc
        });
      }
    }

    /* --- Anatomical 3D Fish Slices (head / mid / tail) + Herringbone Oval Cut Caps! --- */
    function resolveFilletPartType(fl) {
      if (fl.partType === "head" || fl.partType === "mid" || fl.partType === "tail") return fl.partType;
      if (fl.t0 !== undefined && fl.t0 < 0.16) return "head";
      if (fl.t1 !== undefined && fl.t1 > 0.82) return "tail";
      return "mid";
    }

    function emitFillets(fillets) {
      if (!fillets || !fillets.length) return;
      for (var i = 0; i < fillets.length; i++) {
        var fl = fillets[i];
        var pal = resolveFishPalette(fl);
        var part = resolveFilletPartType(fl);
        var wx = (fl.x || 0) * WORLD_SCALE;
        var wz = (fl.y || 0) * WORLD_SCALE;
        var rad = Math.max(0.18, (fl.radius || 32) * WORLD_SCALE);
        var thick = Math.max(0.16, (fl.thickness || 26) * WORLD_SCALE);
        var wy = Math.max(rad * 0.56, (fl.z || 0) * WORLD_SCALE + rad * 0.58);
        var rotY = fl.rz !== undefined ? fl.rz : (fl.ry || 0);
        var tiltX = 0.24 + Math.sin((fl.rx || 0) + i * 1.1) * 0.26;
        var tiltZ = (part === "tail" ? -0.26 : (part === "head" ? 0.26 : 0)) + Math.cos((fl.ry || 0) + i * 0.8) * 0.16;
        var cY = Math.cos(rotY), sY = Math.sin(rotY);
        var cX = Math.cos(tiltX), sX = Math.sin(tiltX);
        var cZ = Math.cos(tiltZ), sZ = Math.sin(tiltZ);

        pushShadowEllipse(wx, wz, rad * 1.15, Math.max(rad, thick) * 1.05, rotY, 0.36, wy);

        function xPt(lx, ly, lz) {
          var x1 = lx * cZ - ly * sZ;
          var y1 = lx * sZ + ly * cZ;
          var y2 = y1 * cX - lz * sX;
          var z2 = y1 * sX + lz * cX;
          return [wx + x1 * cY + z2 * sY, wy + y2, wz - x1 * sY + z2 * cY];
        }

        var segs = 24;
        var rxOval = rad * 0.78;
        var ryOval = rad * 1.02;

        if (part === "head") {
          /* Real Contoured 3D Fish Head Lying on Its Side (snout pointing left -X, oval cut face angled at +X like tr_12.jpg!) */
          var headLen = rad * 1.75;
          var rings = 10;
          for (var r = 0; r < rings; r++) {
            var u0 = r / rings, u1 = (r + 1) / rings;
            var pf0 = Math.max(0.04, Math.pow(Math.sin(u0 * PI * 0.5), 0.72));
            var pf1 = Math.max(0.04, Math.pow(Math.sin(u1 * PI * 0.5), 0.72));
            var x0 = -headLen * (1 - u0) + headLen * 0.32;
            var x1 = -headLen * (1 - u1) + headLen * 0.32;
            for (var k = 0; k < segs; k++) {
              var a0 = (k / segs) * TWO_PI, a1 = ((k + 1) / segs) * TWO_PI;
              var ca0 = Math.cos(a0), sa0 = Math.sin(a0), ca1 = Math.cos(a1), sa1 = Math.sin(a1);
              fishSkinColor(pal, u0 * 0.28, a0, timeAcc, false, tmpRgb);
              var p0 = xPt(x0, sa0 * rxOval * pf0, -ca0 * ryOval * pf0);
              var p1 = xPt(x1, sa0 * rxOval * pf1, -ca0 * ryOval * pf1);
              var p2 = xPt(x1, sa1 * rxOval * pf1, -ca1 * ryOval * pf1);
              var p3 = xPt(x0, sa1 * rxOval * pf0, -ca1 * ryOval * pf0);
              var nx = -0.25 * cY, ny = sa0 * 0.85 + 0.35, nz = -ca0 * 0.85;
              pushLitVert(p0[0], p0[1], p0[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u0, k / segs, pal.gloss, pal.metal, 0.88);
              pushLitVert(p1[0], p1[1], p1[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u1, k / segs, pal.gloss, pal.metal, 0.88);
              pushLitVert(p2[0], p2[1], p2[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u1, (k + 1) / segs, pal.gloss, pal.metal, 0.88);
              pushLitVert(p0[0], p0[1], p0[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u0, k / segs, pal.gloss, pal.metal, 0.88);
              pushLitVert(p2[0], p2[1], p2[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u1, (k + 1) / segs, pal.gloss, pal.metal, 0.88);
              pushLitVert(p3[0], p3[1], p3[2], nx, ny, nz, tmpRgb[0], tmpRgb[1], tmpRgb[2], u0, (k + 1) / segs, pal.gloss, pal.metal, 0.88);
            }
          }
          /* Solid water-tight double-sided flesh back-cap welded flush to head cut rim at x = headLen * 0.32! */
          var hRimX = headLen * 0.32;
          var hCtr = xPt(hRimX, 0, 0);
          for (var hc = 0; hc < segs; hc++) {
            var ha0 = (hc / segs) * TWO_PI, ha1 = ((hc + 1) / segs) * TWO_PI;
            var hr0 = xPt(hRimX, Math.sin(ha0) * rxOval, -Math.cos(ha0) * ryOval);
            var hr1 = xPt(hRimX, Math.sin(ha1) * rxOval, -Math.cos(ha1) * ryOval);
            pushLitVert(hCtr[0], hCtr[1], hCtr[2], 0.65, 0.76, 0, 0.96, 0.90, 0.82, 0.5, 0.5, 0.55, 0, 0);
            pushLitVert(hr0[0], hr0[1], hr0[2], 0.65, 0.76, 0, 0.92, 0.84, 0.74, 0, 0, 0.55, 0, 0);
            pushLitVert(hr1[0], hr1[1], hr1[2], 0.65, 0.76, 0, 0.92, 0.84, 0.74, 1, 0, 0.55, 0, 0);
            pushLitVert(hCtr[0], hCtr[1], hCtr[2], 0.65, 0.76, 0, 0.96, 0.90, 0.82, 0.5, 0.5, 0.55, 0, 0);
            pushLitVert(hr1[0], hr1[1], hr1[2], 0.65, 0.76, 0, 0.92, 0.84, 0.74, 1, 0, 0.55, 0, 0);
            pushLitVert(hr0[0], hr0[1], hr0[2], 0.65, 0.76, 0, 0.92, 0.84, 0.74, 0, 0, 0.55, 0, 0);
          }
          /* Expressive dazed glossy fish eye on top side of severed head! */
          var ep = xPt(-headLen * 0.16, rxOval * 0.64, -ryOval * 0.24);
          emitSphere(ep[0], ep[1], ep[2], rad * 0.26, rad * 0.18, rad * 0.26, 12, 8, pal.iris, 0.95, 0.05, 0);
          emitSphere(ep[0], ep[1] + rad * 0.12, ep[2], rad * 0.15, rad * 0.12, rad * 0.15, 10, 6, [0.03, 0.04, 0.06], 0.98, 0.12, 0);
          emitSphere(ep[0] - rad * 0.05, ep[1] + rad * 0.20, ep[2] - rad * 0.05, rad * 0.06, rad * 0.04, rad * 0.06, 6, 4, [1.0, 1.0, 1.0], 1.0, 0, -0.8);
        } else if (part === "tail") {
          /* Real Tapered Rear Trunk Lying on Side + Full Sweeping Forked Caudal Tail Fin (like tr_12.jpg!) */
          var tailLen = rad * 2.05;
          var tRings = 10;
          for (var tr = 0; tr < tRings; tr++) {
            var tu0 = tr / tRings, tu1 = (tr + 1) / tRings;
            var tf0 = lerp(1.0, 0.20, tu0), tf1 = lerp(1.0, 0.20, tu1);
            var tx0 = -tailLen * 0.30 + tailLen * tu0;
            var tx1 = -tailLen * 0.30 + tailLen * tu1;
            for (var tk = 0; tk < segs; tk++) {
              var ta0 = (tk / segs) * TWO_PI, ta1 = ((tk + 1) / segs) * TWO_PI;
              var tca0 = Math.cos(ta0), tsa0 = Math.sin(ta0), tca1 = Math.cos(ta1), tsa1 = Math.sin(ta1);
              fishSkinColor(pal, 0.62 + tu0 * 0.36, ta0, timeAcc, false, tmpRgb);
              var tp0 = xPt(tx0, tsa0 * rxOval * tf0, -tca0 * ryOval * tf0);
              var tp1 = xPt(tx1, tsa0 * rxOval * tf1, -tca0 * ryOval * tf1);
              var tp2 = xPt(tx1, tsa1 * rxOval * tf1, -tca1 * ryOval * tf1);
              var tp3 = xPt(tx0, tsa1 * rxOval * tf0, -tca1 * ryOval * tf0);
              var tnx = 0.2 * cY, tny = tsa0 * 0.85 + 0.35, tnz = -tca0 * 0.85;
              pushLitVert(tp0[0], tp0[1], tp0[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu0, tk / segs, pal.gloss, pal.metal, 0.92);
              pushLitVert(tp1[0], tp1[1], tp1[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu1, tk / segs, pal.gloss, pal.metal, 0.92);
              pushLitVert(tp2[0], tp2[1], tp2[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu1, (tk + 1) / segs, pal.gloss, pal.metal, 0.92);
              pushLitVert(tp0[0], tp0[1], tp0[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu0, tk / segs, pal.gloss, pal.metal, 0.92);
              pushLitVert(tp2[0], tp2[1], tp2[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu1, (tk + 1) / segs, pal.gloss, pal.metal, 0.92);
              pushLitVert(tp3[0], tp3[1], tp3[2], tnx, tny, tnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], tu0, (tk + 1) / segs, pal.gloss, pal.metal, 0.92);
            }
          }
          /* Solid water-tight double-sided flesh front-cap welded flush to tail cut rim at x = -tailLen * 0.30! */
          var tRimX = -tailLen * 0.30;
          var tCtr = xPt(tRimX, 0, 0);
          for (var tc = 0; tc < segs; tc++) {
            var taC0 = (tc / segs) * TWO_PI, taC1 = ((tc + 1) / segs) * TWO_PI;
            var tr0 = xPt(tRimX, Math.sin(taC0) * rxOval, -Math.cos(taC0) * ryOval);
            var tr1 = xPt(tRimX, Math.sin(taC1) * rxOval, -Math.cos(taC1) * ryOval);
            pushLitVert(tCtr[0], tCtr[1], tCtr[2], -0.65, 0.76, 0, 0.96, 0.90, 0.82, 0.5, 0.5, 0.55, 0, 0);
            pushLitVert(tr0[0], tr0[1], tr0[2], -0.65, 0.76, 0, 0.92, 0.84, 0.74, 0, 0, 0.55, 0, 0);
            pushLitVert(tr1[0], tr1[1], tr1[2], -0.65, 0.76, 0, 0.92, 0.84, 0.74, 1, 0, 0.55, 0, 0);
            pushLitVert(tCtr[0], tCtr[1], tCtr[2], -0.65, 0.76, 0, 0.96, 0.90, 0.82, 0.5, 0.5, 0.55, 0, 0);
            pushLitVert(tr1[0], tr1[1], tr1[2], -0.65, 0.76, 0, 0.92, 0.84, 0.74, 1, 0, 0.55, 0, 0);
            pushLitVert(tr0[0], tr0[1], tr0[2], -0.65, 0.76, 0, 0.92, 0.84, 0.74, 0, 0, 0.55, 0, 0);
          }
          /* Forked swallowtail caudal fin extending prominently from rear peduncle! */
          var tb = xPt(tailLen * 0.70, 0, 0);
          var tfc = pal.fin;
          for (var tf = 0; tf < 10; tf++) {
            var s0 = (tf / 10) * 2 - 1, s1 = ((tf + 1) / 10) * 2 - 1;
            var e0 = rad * (0.95 + 0.95 * Math.pow(Math.abs(s0), 0.78));
            var e1 = rad * (0.95 + 0.95 * Math.pow(Math.abs(s1), 0.78));
            var q0 = xPt(tailLen * 0.70 + e0, 0.04, -s0 * rad * 1.38);
            var q1 = xPt(tailLen * 0.70 + e1, 0.04, -s1 * rad * 1.38);
            var rsT = 0.88 + (tf % 2) * 0.14;
            pushLitVert(tb[0], tb[1], tb[2], 0, 0.96, 0.2, tfc[0] * rsT, tfc[1] * rsT, tfc[2] * rsT, 0, 0, 0.82, 0.14, 0);
            pushLitVert(q0[0], q0[1], q0[2], 0, 0.96, 0.2, tfc[0] * rsT * 1.06, tfc[1] * rsT * 1.06, tfc[2] * rsT * 1.06, 1, 0, 0.82, 0.14, 0);
            pushLitVert(q1[0], q1[1], q1[2], 0, 0.96, 0.2, tfc[0] * rsT * 1.06, tfc[1] * rsT * 1.06, tfc[2] * rsT * 1.06, 1, 1, 0.82, 0.14, 0);
          }
        } else {
          /* Tapered Oval Fish Mid-Steak Slab + Subtle Dorsal Fin Nub! */
          var hT = thick * 0.5;
          for (var mk = 0; mk < segs; mk++) {
            var ma0 = (mk / segs) * TWO_PI, ma1 = ((mk + 1) / segs) * TWO_PI;
            var mca0 = Math.cos(ma0), msa0 = Math.sin(ma0), mca1 = Math.cos(ma1), msa1 = Math.sin(ma1);
            fishSkinColor(pal, 0.45, ma0, timeAcc, false, tmpRgb);
            var mp0 = xPt(mca0 * rxOval, -hT, msa0 * ryOval);
            var mp1 = xPt(mca0 * rxOval * 0.94, hT, msa0 * ryOval * 0.94);
            var mp2 = xPt(mca1 * rxOval * 0.94, hT, msa1 * ryOval * 0.94);
            var mp3 = xPt(mca1 * rxOval, -hT, msa1 * ryOval);
            var mnx = mca0 * cY + msa0 * sY, mny = 0.24, mnz = -mca0 * sY + msa0 * cY;
            pushLitVert(mp0[0], mp0[1], mp0[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 0, mk / segs, pal.gloss, pal.metal, 0.94);
            pushLitVert(mp1[0], mp1[1], mp1[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 1, mk / segs, pal.gloss, pal.metal, 0.94);
            pushLitVert(mp2[0], mp2[1], mp2[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 1, (mk + 1) / segs, pal.gloss, pal.metal, 0.94);
            pushLitVert(mp0[0], mp0[1], mp0[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 0, mk / segs, pal.gloss, pal.metal, 0.94);
            pushLitVert(mp2[0], mp2[1], mp2[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 1, (mk + 1) / segs, pal.gloss, pal.metal, 0.94);
            pushLitVert(mp3[0], mp3[1], mp3[2], mnx, mny, mnz, tmpRgb[0], tmpRgb[1], tmpRgb[2], 0, (mk + 1) / segs, pal.gloss, pal.metal, 0.94);
          }
          /* Cute dorsal fin nub on top of mid-steak */
          var df0 = xPt(0, -hT * 0.7, ryOval * 0.95);
          var df1 = xPt(0,  hT * 0.7, ryOval * 0.95);
          var df2 = xPt(0,  0, ryOval * 1.42);
          pushLitTri(df0[0], df0[1], df0[2], df1[0], df1[1], df1[2], df2[0], df2[1], df2[2], pal.fin[0], pal.fin[1], pal.fin[2], 0.72, 0.1, 0);
        }
      }
    }

    function drawFilletCaps(fillets) {
      if (!fillets || !fillets.length) return;
      texCount = 0;
      for (var i = 0; i < fillets.length; i++) {
        var fl = fillets[i];
        var part = resolveFilletPartType(fl);
        var wx = (fl.x || 0) * WORLD_SCALE;
        var wz = (fl.y || 0) * WORLD_SCALE;
        var rad = Math.max(0.18, (fl.radius || 32) * WORLD_SCALE);
        var thick = Math.max(0.16, (fl.thickness || 26) * WORLD_SCALE);
        var wy = Math.max(rad * 0.56, (fl.z || 0) * WORLD_SCALE + rad * 0.58);
        var rotY = fl.rz !== undefined ? fl.rz : (fl.ry || 0);
        var tiltX = 0.24 + Math.sin((fl.rx || 0) + i * 1.1) * 0.26;
        var tiltZ = (part === "tail" ? -0.26 : (part === "head" ? 0.26 : 0)) + Math.cos((fl.ry || 0) + i * 0.8) * 0.16;
        var cY = Math.cos(rotY), sY = Math.sin(rotY);
        var cX = Math.cos(tiltX), sX = Math.sin(tiltX);
        var cZ = Math.cos(tiltZ), sZ = Math.sin(tiltZ);

        function xPt(lx, ly, lz) {
          var x1 = lx * cZ - ly * sZ;
          var y1 = lx * sZ + ly * cZ;
          var y2 = y1 * cX - lz * sX;
          var z2 = y1 * sX + lz * cX;
          return [wx + x1 * cY + z2 * sY, wy + y2, wz - x1 * sY + z2 * cY];
        }

        var capR = rad * 1.06;
        var capRx = rad * 1.04;
        var capRy = rad * 1.08;
        if (part === "head") {
          /* Double-sided flush oval herringbone cut cap welded to back of severed head (+X)! */
          var hx = rad * 1.75 * 0.32 + 0.008;
          var q0 = xPt(hx, -capRx, -capRy);
          var q1 = xPt(hx,  capRx, -capRy);
          var q2 = xPt(hx,  capRx,  capRy);
          var q3 = xPt(hx, -capRx,  capRy);
          pushTexQuad(q0, q1, q2, q3, 0.65, 0.76, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
          pushTexQuad(q0, q3, q2, q1, 0.65, 0.76, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
        } else if (part === "tail") {
          /* Double-sided flush oval herringbone cut cap welded to front of severed tail (-X)! */
          var txC = -rad * 2.05 * 0.30 - 0.008;
          var tq0 = xPt(txC,  capRx, -capRy);
          var tq1 = xPt(txC, -capRx, -capRy);
          var tq2 = xPt(txC, -capRx,  capRy);
          var tq3 = xPt(txC,  capRx,  capRy);
          pushTexQuad(tq0, tq1, tq2, tq3, -0.65, 0.76, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
          pushTexQuad(tq0, tq3, tq2, tq1, -0.65, 0.76, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
        } else {
          /* Double-sided flush herringbone cut caps on both faces of mid-steak! */
          var hT = thick * 0.51;
          for (var side = -1; side <= 1; side += 2) {
            var sy = side * hT;
            var s0 = xPt(-capR, sy, -capR);
            var s1 = xPt( capR, sy, -capR);
            var s2 = xPt( capR, sy,  capR);
            var s3 = xPt(-capR, sy,  capR);
            var nyS = side > 0 ? 1 : -1;
            pushTexQuad(s0, s1, s2, s3, 0, nyS, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
            pushTexQuad(s0, s3, s2, s1, 0, nyS, 0, 0, 0, 1, 1, 1.0, 0.56, 0.5);
          }
        }
      }
      flushTexBatch(filletTex, true);
    }

    /* --- Ultra-Realistic, Unmistakable High-Segment 3D Vegetables & Real Multi-Stage Cut Pieces! --- */
    function emitIngredient(ing, isPiece) {
      if (!ing) return;
      if (!isPiece && (ing.intact === false || ing.sliced === true)) return;
      var wx = (ing.x || 0) * WORLD_SCALE;
      var wz = (ing.y || 0) * WORLD_SCALE;
      var wy = Math.max(0, (ing.z || 0) * WORLD_SCALE);
      var rot = ing.rot || 0;
      /* Guard against legacy fractional sizes (<5) while honoring real board-unit radii (22..32) */
      var rawR = ing.size || ing.r || 28;
      if (rawR < 5) rawR = 24 * rawR;
      var sz = rawR * WORLD_SCALE;
      var type = ing.type || "scallion";
      var cutKind = ing.cutKind || "";
      var cutFrac = (!isPiece && ing.cutFrac !== undefined) ? clamp(ing.cutFrac, 0.28, 1.0) : 1.0;

      pushShadowEllipse(wx, wz, sz * (isPiece ? 0.96 : 1.38), sz * (isPiece ? 0.88 : 1.15), rot, 0.34, wy + sz * 0.42);

      if (type === "tomato") {
        if (isPiece) {
          if (cutKind === "half") {
            emitHalfTomato3D(wx, wy + sz * 0.70, wz, sz * 1.02, rot, 0.12, 0.08);
          } else {
            emitFruitWedge3D(wx, wy + 0.02, wz, sz * 1.05, rot, false);
          }
        } else {
          /* Plump glossy crimson 3D tomato (~0.36 rad!) + recessed top dimple + 5-point curved emerald calyx & stem! */
          var tRad = sz * 1.18;
          emitSphere(wx, wy + tRad * 0.78, wz, tRad, tRad * 0.84, tRad, 26, 18, [0.92, 0.11, 0.08], 0.97, 0.05, 0);
          /* Lush 5-point curved star calyx leaves */
          for (var cal = 0; cal < 5; cal++) {
            var ca2 = (cal / 5) * TWO_PI + rot;
            emitSmoothCurvedTube(
              wx + Math.cos(ca2) * tRad * 0.24, wy + tRad * 1.48, wz + Math.sin(ca2) * tRad * 0.24,
              ca2, tRad * 0.56, tRad * 0.08, 6, 6,
              function (u) { return tRad * lerp(0.11, 0.02, u); },
              function () { return [0.16, 0.58, 0.14]; }, 0.56
            );
          }
          /* Curved emerald tomato stem */
          emitCylinderY(wx, wy + tRad * 1.56, wz, tRad * 0.055, tRad * 0.085, tRad * 0.24, 8, [0.22, 0.62, 0.16], [0.16, 0.48, 0.12], 0.50, 0);
        }
      } else if (type === "scallion") {
        if (isPiece) {
          /* Authentic delicate chopped green-onion ring / angled scallion snippet (ZERO googly-eye dot!) */
          var rRing = sz * 0.42;
          if ((ing.id || 0) % 3 === 0) {
            /* Short tilted emerald scallion segment */
            emitSmoothCurvedTube(wx, wy + 0.04, wz, rot, sz * 0.95, 0.02, 5, 8,
              function () { return sz * 0.26; },
              function (u) { return u < 0.25 ? [0.88, 0.96, 0.78] : [0.20, 0.76, 0.18]; }, 0.78);
          } else {
            /* Crisp hollow green scallion ring with soft translucent jade-sage center */
            emitCylinderY(wx, wy + 0.045, wz, rRing, rRing, 0.09, 18, [0.18, 0.74, 0.16], [0.14, 0.58, 0.12], 0.78, 0);
            emitCylinderY(wx, wy + 0.092, wz, rRing * 0.74, rRing * 0.74, 0.010, 14, [0.86, 0.96, 0.74], [0.86, 0.96, 0.74], 0.46, 0);
            emitCylinderY(wx, wy + 0.098, wz, rRing * 0.44, rRing * 0.44, 0.008, 12, [0.42, 0.54, 0.24], [0.42, 0.54, 0.24], 0.22, 0);
          }
        } else {
          /* Lush Unmistakable Whole Scallion: Bulbous White Base + 6 White Root Whiskers + Twin Forked Green Leaves! */
          var scLen = sz * 5.6 * cutFrac;
          var cR = Math.cos(rot), sR = Math.sin(rot);
          emitSmoothCurvedTube(wx, wy, wz, rot, scLen, sz * 0.16, 20, 14,
            function (u) {
              if (u < 0.14) return sz * lerp(0.32, 0.46, u / 0.14);
              return sz * lerp(0.45, 0.25, (u - 0.14) / 0.86);
            },
            function (u) {
              var gMix = clamp((u - 0.30) / 0.34, 0, 1);
              return [lerp(0.97, 0.15, gMix), lerp(0.98, 0.68, gMix), lerp(0.92, 0.14, gMix)];
            },
            0.80);
          /* Delicate white root whiskers fanning cleanly from white bulb root end (u=0)! */
          var rootX = wx - cR * scLen * 0.50;
          var rootZ = wz - sR * scLen * 0.50;
          for (var rw = 0; rw < 6; rw++) {
            var rAng = rot + PI + (rw - 2.5) * 0.18;
            var rLen = sz * (0.48 + (rw % 2) * 0.18);
            emitSmoothCurvedTube(
              rootX + Math.cos(rAng) * rLen * 0.5, wy + 0.02, rootZ + Math.sin(rAng) * rLen * 0.5,
              rAng, rLen, sz * 0.05 * (rw % 2 === 0 ? 1 : -1), 5, 5,
              function (u) { return sz * lerp(0.036, 0.012, u); },
              function () { return [0.92, 0.88, 0.78]; }, 0.35
            );
          }
          /* Forked Y-shaped secondary emerald leaf blade when mostly intact! */
          if (cutFrac > 0.55) {
            var forkX = wx + cR * scLen * 0.24;
            var forkZ = wz + sR * scLen * 0.24;
            var forkLen = scLen * 0.44;
            var forkAng = rot + 0.26;
            emitSmoothCurvedTube(
              forkX + Math.cos(forkAng) * forkLen * 0.45, wy + sz * 0.10, forkZ + Math.sin(forkAng) * forkLen * 0.45,
              forkAng, forkLen, sz * 0.14, 10, 10,
              function (u) { return sz * lerp(0.24, 0.05, u); },
              function () { return [0.16, 0.70, 0.15]; }, 0.78
            );
          }
        }
      } else if (type === "chili") {
        if (isPiece) {
          /* Crisp bold glossy scarlet chili ring with ivory pith & golden seeds! */
          var cRad = sz * 0.54;
          emitCylinderY(wx, wy + 0.06, wz, cRad, cRad, 0.11, 18, [0.96, 0.12, 0.08], [0.76, 0.06, 0.05], 0.92, 0);
          emitCylinderY(wx, wy + 0.118, wz, cRad * 0.68, cRad * 0.68, 0.012, 14, [0.99, 0.88, 0.56], [0.99, 0.88, 0.56], 0.52, 0);
          for (var csd = 0; csd < 4; csd++) {
            var csa = (csd / 4) * TWO_PI + rot;
            emitSphere(wx + Math.cos(csa) * cRad * 0.34, wy + 0.128, wz + Math.sin(csa) * cRad * 0.34, cRad * 0.15, 0.025, cRad * 0.15, 6, 4, [1.0, 0.88, 0.30], 0.85, 0, 0);
          }
        } else {
          /* Bold glossy curved scarlet chili horn + bright green calyx cap & curved green stem! */
          var chLen = sz * 4.4 * cutFrac;
          emitSmoothCurvedTube(wx, wy, wz, rot, chLen, sz * 0.62 * cutFrac, 18, 14,
            function (u) {
              if (u < 0.14) return sz * lerp(0.14, 0.46, u / 0.14);
              return sz * Math.max(0.04, 0.46 * Math.pow(1.0 - (u - 0.14) / 0.86, 0.78));
            },
            function (u) {
              if (u < 0.14) return [0.18, 0.62, 0.15];
              return [lerp(0.90, 0.99, u), lerp(0.07, 0.15, u), 0.06];
            },
            0.96);
          var sX = wx - Math.cos(rot) * chLen * 0.54, sZ = wz - Math.sin(rot) * chLen * 0.54;
          emitSmoothCurvedTube(sX, wy + sz * 0.24, sZ, rot + 0.42, sz * 0.95, sz * 0.18, 8, 8,
            function () { return sz * 0.085; },
            function () { return [0.20, 0.64, 0.16]; }, 0.56);
        }
      } else if (type === "garlic") {
        if (isPiece) {
          if (cutKind === "half") {
            /* Halved garlic exposing 3 plump gleaming ivory cloves! */
            for (var hc = 0; hc < 3; hc++) {
              var ha = rot + (hc - 1) * 0.72;
              emitSphere(wx + Math.cos(ha) * sz * 0.34, wy + sz * 0.42, wz + Math.sin(ha) * sz * 0.34, sz * 0.52, sz * 0.44, sz * 0.42, 12, 9, [0.99, 0.96, 0.86], 0.78, 0, 0);
            }
          } else {
            /* Plump peeled crescent ivory garlic clove! */
            emitSphere(wx, wy + sz * 0.34, wz, sz * 0.72, sz * 0.42, sz * 0.46, 14, 10, [0.99, 0.96, 0.85], 0.82, 0, 0);
          }
        } else {
          /* Bold Unmistakable Sculpted 7-Clove Purple-Tinted White Garlic Bulb + Twisted Papery Crown! */
          var gRad = sz * 1.15;
          for (var cl = 0; cl < 7; cl++) {
            var ca = (cl / 7) * TWO_PI + rot;
            var tint = cl % 2 === 0 ? [0.98, 0.95, 0.91] : [0.92, 0.86, 0.92];
            emitSphere(wx + Math.cos(ca) * gRad * 0.34, wy + gRad * 0.54, wz + Math.sin(ca) * gRad * 0.34, gRad * 0.48, gRad * 0.60, gRad * 0.48, 12, 9, tint, 0.62, 0, 0);
          }
          /* Prominent tapered papery neck & twisted stem */
          emitCylinderY(wx, wy + gRad * 1.15, wz, gRad * 0.055, gRad * 0.24, gRad * 0.42, 14, [0.92, 0.87, 0.78], [0.96, 0.92, 0.86], 0.35, 0);
        }
      } else if (type === "ginger") {
        if (isPiece) {
          /* Bright pale-yellow oval sliced fresh ginger medallion with golden skin rim! */
          emitCylinderY(wx, wy + 0.055, wz, sz * 0.76, sz * 0.76, 0.10, 20, [0.97, 0.89, 0.48], [0.82, 0.62, 0.28], 0.70, 0);
          emitCylinderY(wx, wy + 0.108, wz, sz * 0.64, sz * 0.64, 0.010, 18, [0.99, 0.93, 0.58], [0.99, 0.93, 0.58], 0.65, 0);
        } else {
          /* Recognizable Multi-Fingered Branching Golden Ginger Rhizome with Pale Cut Buds! */
          var gn = sz * (0.95 + cutFrac * 0.30);
          emitSphere(wx, wy + gn * 0.46, wz, gn * 0.86, gn * 0.48, gn * 0.58, 16, 12, [0.84, 0.64, 0.32], 0.48, 0, 0);
          emitSphere(wx + Math.cos(rot) * gn * 0.72, wy + gn * 0.42, wz + Math.sin(rot) * gn * 0.72, gn * 0.56, gn * 0.42, gn * 0.46, 14, 10, [0.88, 0.68, 0.36], 0.50, 0, 0);
          emitSphere(wx - Math.sin(rot) * gn * 0.62, wy + gn * 0.40, wz + Math.cos(rot) * gn * 0.62, gn * 0.50, gn * 0.40, gn * 0.44, 14, 10, [0.80, 0.60, 0.30], 0.48, 0, 0);
          emitSphere(wx - Math.cos(rot) * gn * 0.58, wy + gn * 0.38, wz - Math.sin(rot) * gn * 0.58, gn * 0.44, gn * 0.36, gn * 0.40, 12, 8, [0.96, 0.88, 0.50], 0.58, 0, 0);
        }
      } else if (type === "lemon") {
        if (isPiece) {
          if (cutKind === "half") {
            emitHalfLemon3D(wx, wy + sz * 0.68, wz, sz * 1.02, 0.14, 0.08);
          } else {
            emitFruitWedge3D(wx, wy + 0.02, wz, sz * 1.04, rot, true);
          }
        } else {
          /* Bold Bright-Yellow Football-Shaped 3D Lemon with Twin Citrus Nibs & Fresh Green Leaf! */
          var lRad = sz * 1.18;
          emitSphere(wx, wy + lRad * 0.64, wz, lRad * 1.06, lRad * 0.66, lRad * 0.72, 20, 14, [0.99, 0.86, 0.10], 0.88, 0, 0);
          emitSphere(wx + Math.cos(rot) * lRad * 1.02, wy + lRad * 0.62, wz + Math.sin(rot) * lRad * 1.02, lRad * 0.20, lRad * 0.17, lRad * 0.17, 10, 6, [0.98, 0.82, 0.08], 0.86, 0, 0);
          emitSphere(wx - Math.cos(rot) * lRad * 1.02, wy + lRad * 0.62, wz - Math.sin(rot) * lRad * 1.02, lRad * 0.18, lRad * 0.16, lRad * 0.16, 10, 6, [0.96, 0.80, 0.08], 0.84, 0, 0);
          /* Fresh emerald citrus leaf at stem tip */
          emitBox(wx - Math.cos(rot) * lRad * 1.18, wy + lRad * 0.76, wz - Math.sin(rot) * lRad * 1.18, lRad * 0.48, 0.024, lRad * 0.24, -rot + 0.4, 0.22, 0, [0.18, 0.64, 0.16], 0.65, 0, 0);
        }
      } else if (type === "salt") {
        if (isPiece) {
          /* Sparkling coarse white crystalline sea-salt grains */
          var csP = sz * 0.34;
          emitBox(wx, wy + csP * 0.5, wz, csP, csP, csP, rot, 0.25, 0.2, [0.98, 0.99, 1.0], 0.96, 0.14, 0);
        } else {
          /* Unmistakable Cobalt-Rimmed White Porcelain Pinch Dish Heaped with Sparkling Coarse Sea Salt! */
          var bowlR = sz * 1.32;
          emitPorcelainDish(wx, wy, wz, bowlR, 0.12, false);
          emitSphere(wx, wy + 0.11, wz, bowlR * 0.68, bowlR * 0.36, bowlR * 0.68, 16, 10, [0.97, 0.98, 1.0], 0.88, 0.08, 0);
          for (var sc2 = 0; sc2 < 9; sc2++) {
            var a = (sc2 / 9) * TWO_PI + rot;
            var distS = sc2 === 0 ? 0 : bowlR * (0.28 + (sc2 % 2) * 0.18);
            var cs = bowlR * (sc2 === 0 ? 0.22 : 0.15);
            emitBox(wx + Math.cos(a) * distS, wy + 0.14 + (sc2 === 0 ? 0.09 : 0.03), wz + Math.sin(a) * distS, cs, cs, cs, a, 0.3, 0.2, [1.0, 1.0, 1.0], 0.98, 0.16, 0);
          }
        }
      } else if (type === "ice") {
        if (isPiece) {
          var shSz = sz * 0.62;
          emitBox(wx, wy + shSz * 0.42, wz, shSz, shSz * 0.66, shSz * 0.78, rot, 0.24, 0.18, [0.72, 0.95, 1.0], 0.99, 0.32, -0.10);
        } else {
          /* Bold Pair of Tilted Faceted Glacier-Blue Crystal Ice Cubes with Crisp Frost Rim! */
          var isz = sz * 1.12;
          emitBox(wx - isz * 0.16, wy + isz * 0.48, wz, isz, isz * 0.86, isz, rot, 0.10, 0.08, [0.68, 0.93, 1.0], 0.99, 0.30, 0);
          emitBox(wx - isz * 0.16, wy + isz * 0.92, wz, isz * 0.76, 0.022, isz * 0.76, rot, 0.10, 0.08, [0.97, 0.99, 1.0], 1.0, 0.12, -0.32);
          emitBox(wx + isz * 0.56, wy + isz * 0.36, wz + isz * 0.22, isz * 0.72, isz * 0.64, isz * 0.72, rot + 0.55, 0.18, -0.14, [0.76, 0.96, 1.0], 0.99, 0.28, 0);
        }
      } else if (type === "soy_dish" || type === "soy") {
        if (isPiece) {
          emitCylinderY(wx, wy + 0.02, wz, sz * 0.44, sz * 0.44, 0.03, 12, [0.20, 0.08, 0.04], [0.16, 0.06, 0.02], 0.98, 0.18);
        } else {
          emitPorcelainDish(wx, wy, wz, sz * 1.36, 0.12, true);
        }
      }
    }

    /* --- Seamless Ergonomic 3D Stainless-Steel Kitchen Cleaver (ZERO Gaps / ZERO Cuboid Stacks!) --- */
    function emitCleaver(cleaver, knifeId, t, anyFishDancing) {
      if (!cleaver) return;
      var kid = cleaver.knifeId || knifeId || "iron_cleaver";
      var st = KNIFE_STYLES[kid] || KNIFE_STYLES.iron_cleaver;
      var wx = (cleaver.x || 0) * WORLD_SCALE;
      var wz = (cleaver.y || 0) * WORLD_SCALE;
      var rawZ = cleaver.z !== undefined ? cleaver.z : 105;
      var isSleep = !!(cleaver.isSleeping || cleaver.state === "sleep");
      var windup = cleaver.windupFrac || 0;
      var slam = cleaver.slamFrac || 0;
      var idleBob = isSleep ? 0 : Math.sin(t * 3.4) * 0.04;
      var elev = Math.max(0.015, rawZ * WORLD_SCALE * 0.58 + idleBob + windup * 0.22 - slam * 0.14);
      var yaw = cleaver.angle !== undefined ? -cleaver.angle + PI * 0.5 : 0;
      var pitch = cleaver.pitch !== undefined ? cleaver.pitch : (-windup * 0.38 + slam * 0.16);
      var roll = cleaver.roll !== undefined ? cleaver.roll : (isSleep ? 1.18 : 0.28 + slam * 0.10);

      /* Grounded dynamic elevation cast shadow */
      pushShadowEllipse(wx, wz + 0.24, 0.30 + elev * 0.24, st.len * 0.78, -yaw, 0.48, elev + 0.12);

      /* Tight metallic slash crescent arc (supports twin_shears doubleSlash!) */
      if (cleaver.slashArc && cleaver.slashArc.ttl > 0) {
        var sa = cleaver.slashArc;
        var sax = (sa.x || 0) * WORLD_SCALE;
        var saz = (sa.y || 0) * WORLD_SCALE;
        var sLen = Math.max(0.95, (sa.len || 130) * WORLD_SCALE * 0.85);
        var sAlp = clamp(sa.ttl * 5.0, 0, 0.85);
        pushSlashArc(sax, 0.16, saz, sa.angle || 0, sLen, sAlp * 0.72, 0.96, 0.98, 1.0);
        if (sa.doubleSlash) {
          pushSlashArc(sax, 0.20, saz, (sa.angle || 0) + 0.55, sLen * 0.92, sAlp * 0.75, 1.0, 0.88, 0.42);
        }
      }

      function emitOneCleaver(offsetX, extraYaw) {
        var byaw = yaw + extraYaw;
        var cyw = Math.cos(byaw), syw = Math.sin(byaw);
        var cpi = Math.cos(pitch), spi = Math.sin(pitch);
        var cro = Math.cos(roll), sro = Math.sin(roll);
        var by = elev + st.height * 0.46;

        function xLocal(lx, ly, lz) {
          var ax = lx + offsetX;
          var x1 = ax * cro - ly * sro;
          var y1 = ax * sro + ly * cro;
          var y2 = y1 * cpi - lz * spi;
          var z2 = y1 * spi + lz * cpi;
          return [wx + x1 * cyw + z2 * syw, by + y2, wz - x1 * syw + z2 * cyw];
        }
        function nLocal(lx, ly, lz) {
          var x1 = lx * cro - ly * sro;
          var y1 = lx * sro + ly * cro;
          var y2 = y1 * cpi - lz * spi;
          var z2 = y1 * spi + lz * cpi;
          var rx = x1 * cyw + z2 * syw, ry = y2, rz = -x1 * syw + z2 * cyw;
          var rl = Math.sqrt(rx * rx + ry * ry + rz * rz) || 1;
          return [rx / rl, ry / rl, rz / rl];
        }

        /* 1. SEAMLESS SINGLE-PIECE BEVELED STEEL BLADE (Closed tapered wedge profile, ZERO gaps!) */
        var zFront = -st.len * 0.76, zBack = st.len * 0.26;
        var yTop = st.height * 0.46, yMid = -st.height * 0.24, yEdge = -st.height * 0.48;
        var htTop = st.thick * 0.55, htMid = st.thick * 0.42, htEdge = 0.004;
        var met = st.bamboo ? 0.14 : 0.94;
        var em = st.glow > 0 ? -st.glow : 0;

        /* Left & right smooth-connected upper cheek + lower honed bevel panels */
        for (var side = -1; side <= 1; side += 2) {
          var nCheek = nLocal(side, 0.06, 0);
          var nBevel = nLocal(side * 0.85, -0.52, 0);
          var pTF = xLocal(side * htTop, yTop, zFront), pTB = xLocal(side * htTop, yTop, zBack);
          var pMF = xLocal(side * htMid, yMid, zFront), pMB = xLocal(side * htMid, yMid, zBack);
          var pEF = xLocal(side * htEdge, yEdge, zFront), pEB = xLocal(side * htEdge, yEdge, zBack);

          /* Upper forged-to-brushed steel cheek */
          pushLitVert(pTF[0], pTF[1], pTF[2], nCheek[0], nCheek[1], nCheek[2], st.spine[0], st.spine[1], st.spine[2], 0, 0, 0.86, met, 0);
          pushLitVert(pTB[0], pTB[1], pTB[2], nCheek[0], nCheek[1], nCheek[2], st.spine[0], st.spine[1], st.spine[2], 1, 0, 0.86, met, 0);
          pushLitVert(pMB[0], pMB[1], pMB[2], nCheek[0], nCheek[1], nCheek[2], st.blade[0], st.blade[1], st.blade[2], 1, 1, 0.96, met, 0);
          pushLitVert(pTF[0], pTF[1], pTF[2], nCheek[0], nCheek[1], nCheek[2], st.spine[0], st.spine[1], st.spine[2], 0, 0, 0.86, met, 0);
          pushLitVert(pMB[0], pMB[1], pMB[2], nCheek[0], nCheek[1], nCheek[2], st.blade[0], st.blade[1], st.blade[2], 1, 1, 0.96, met, 0);
          pushLitVert(pMF[0], pMF[1], pMF[2], nCheek[0], nCheek[1], nCheek[2], st.blade[0], st.blade[1], st.blade[2], 0, 1, 0.96, met, 0);

          /* Connected mirror-honed lower cutting bevel (ZERO gap!) */
          pushLitVert(pMF[0], pMF[1], pMF[2], nBevel[0], nBevel[1], nBevel[2], st.blade[0], st.blade[1], st.blade[2], 0, 0, 0.98, met, em * 0.4);
          pushLitVert(pMB[0], pMB[1], pMB[2], nBevel[0], nBevel[1], nBevel[2], st.blade[0], st.blade[1], st.blade[2], 1, 0, 0.98, met, em * 0.4);
          pushLitVert(pEB[0], pEB[1], pEB[2], nBevel[0], nBevel[1], nBevel[2], st.edge[0], st.edge[1], st.edge[2], 1, 1, 1.0, met, em);
          pushLitVert(pMF[0], pMF[1], pMF[2], nBevel[0], nBevel[1], nBevel[2], st.blade[0], st.blade[1], st.blade[2], 0, 0, 0.98, met, em * 0.4);
          pushLitVert(pEB[0], pEB[1], pEB[2], nBevel[0], nBevel[1], nBevel[2], st.edge[0], st.edge[1], st.edge[2], 1, 1, 1.0, met, em);
          pushLitVert(pEF[0], pEF[1], pEF[2], nBevel[0], nBevel[1], nBevel[2], st.edge[0], st.edge[1], st.edge[2], 0, 1, 1.0, met, em);
        }
        /* Top spine face & front nose cap */
        var nTop = nLocal(0, 1, 0), nFront = nLocal(0, 0, -1);
        var sLF = xLocal(-htTop, yTop, zFront), sRF = xLocal(htTop, yTop, zFront);
        var sLB = xLocal(-htTop, yTop, zBack),  sRB = xLocal(htTop, yTop, zBack);
        pushLitVert(sLF[0], sLF[1], sLF[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 0, 0, 0.85, met, 0);
        pushLitVert(sRF[0], sRF[1], sRF[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 1, 0, 0.85, met, 0);
        pushLitVert(sRB[0], sRB[1], sRB[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 1, 1, 0.85, met, 0);
        pushLitVert(sLF[0], sLF[1], sLF[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 0, 0, 0.85, met, 0);
        pushLitVert(sRB[0], sRB[1], sRB[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 1, 1, 0.85, met, 0);
        pushLitVert(sLB[0], sLB[1], sLB[2], nTop[0], nTop[1], nTop[2], st.spine[0], st.spine[1], st.spine[2], 0, 1, 0.85, met, 0);

        var eF = xLocal(0, yEdge, zFront);
        pushLitVert(sLF[0], sLF[1], sLF[2], nFront[0], nFront[1], nFront[2], st.blade[0], st.blade[1], st.blade[2], 0, 0, 0.9, met, 0);
        pushLitVert(sRF[0], sRF[1], sRF[2], nFront[0], nFront[1], nFront[2], st.blade[0], st.blade[1], st.blade[2], 1, 0, 0.9, met, 0);
        pushLitVert(eF[0],  eF[1],  eF[2],  nFront[0], nFront[1], nFront[2], st.edge[0],  st.edge[1],  st.edge[2],  0.5, 1, 1.0, met, em);

        /* Nine-Ring Cleaver: gleaming brass jingle rings mounted along spine */
        if (st.rings > 0) {
          for (var r = 0; r < st.rings; r++) {
            var rz = lerp(zFront + 0.14, zBack - 0.14, r / Math.max(1, st.rings - 1));
            var rp = xLocal(0, yTop + 0.08 + Math.sin(t * 14 + r) * 0.02, rz);
            emitSphere(rp[0], rp[1], rp[2], 0.068, 0.068, 0.036, 10, 8, st.bolster, 0.95, 0.92, 0);
          }
        }

        /* 2. SMOOTH 18-SEGMENT ROUNDED BRASS BOLSTER + ERGONOMIC ROSEWOOD HANDLE + STEEL POMMEL! */
        var hSegs = 18;
        var hY = 0.08;
        /* Axial handle stations: [z, rx, ry, col, gloss, metal] */
        var hProf = [
          [zBack - 0.02, 0.068, 0.088, st.bolster, 0.95, 0.90],
          [zBack + 0.11, 0.078, 0.098, st.bolster, 0.95, 0.90],
          [zBack + 0.13, 0.080, 0.098, st.handle,  0.54, 0.06],
          [zBack + 0.56, 0.088, 0.104, st.handle,  0.54, 0.06],
          [zBack + 0.92, 0.094, 0.108, st.handle,  0.54, 0.06],
          [zBack + 0.94, 0.092, 0.106, [0.44, 0.50, 0.56], 0.92, 0.88],
          [zBack + 1.03, 0.072, 0.084, [0.40, 0.46, 0.52], 0.92, 0.88]
        ];
        for (var hp = 0; hp < hProf.length - 1; hp++) {
          var a0 = hProf[hp], a1 = hProf[hp + 1];
          for (var hs = 0; hs < hSegs; hs++) {
            var th0 = (hs / hSegs) * TWO_PI, th1 = ((hs + 1) / hSegs) * TWO_PI;
            var ct0 = Math.cos(th0), st0 = Math.sin(th0), ct1 = Math.cos(th1), st1 = Math.sin(th1);
            var q0 = xLocal(ct0 * a0[1], hY + st0 * a0[2], a0[0]);
            var q1 = xLocal(ct1 * a0[1], hY + st1 * a0[2], a0[0]);
            var q2 = xLocal(ct1 * a1[1], hY + st1 * a1[2], a1[0]);
            var q3 = xLocal(ct0 * a1[1], hY + st0 * a1[2], a1[0]);
            var n0 = nLocal(ct0, st0, 0), n1 = nLocal(ct1, st1, 0);
            pushLitVert(q0[0], q0[1], q0[2], n0[0], n0[1], n0[2], a0[3][0], a0[3][1], a0[3][2], 0, 0, a0[4], a0[5], 0);
            pushLitVert(q1[0], q1[1], q1[2], n1[0], n1[1], n1[2], a0[3][0], a0[3][1], a0[3][2], 1, 0, a0[4], a0[5], 0);
            pushLitVert(q2[0], q2[1], q2[2], n1[0], n1[1], n1[2], a1[3][0], a1[3][1], a1[3][2], 1, 1, a1[4], a1[5], 0);
            pushLitVert(q0[0], q0[1], q0[2], n0[0], n0[1], n0[2], a0[3][0], a0[3][1], a0[3][2], 0, 0, a0[4], a0[5], 0);
            pushLitVert(q2[0], q2[1], q2[2], n1[0], n1[1], n1[2], a1[3][0], a1[3][1], a1[3][2], 1, 1, a1[4], a1[5], 0);
            pushLitVert(q3[0], q3[1], q3[2], n0[0], n0[1], n0[2], a1[3][0], a1[3][1], a1[3][2], 0, 1, a1[4], a1[5], 0);
          }
        }
        /* Gleaming recessed brass rivets along top of handle */
        for (var rv = 0; rv < 3; rv++) {
          var rvP = xLocal(0, hY + 0.102, zBack + 0.28 + rv * 0.25);
          emitSphere(rvP[0], rvP[1], rvP[2], 0.022, 0.014, 0.022, 8, 6, st.bolster, 0.96, 0.92, 0);
        }
        if (st.bamboo) {
          var tas = xLocal(Math.sin(t * 4.5) * 0.05, hY - 0.02, zBack + 1.15);
          emitSphere(tas[0], tas[1], tas[2], 0.055, 0.055, 0.16, 10, 6, [0.90, 0.16, 0.18], 0.42, 0, 0);
        }
      }

      if (st.twin) {
        emitOneCleaver(-0.14, 0.15);
        emitOneCleaver( 0.14, -0.15);
      } else {
        emitOneCleaver(0, 0);
      }

      /* Hide Zzz bubble whenever any fish is dancing so bubbles never clutter! */
      if (isSleep && !anyFishDancing) {
        activeBubbles.push({
          text: cleaver.sleepText || "Zzz...",
          isMusic: false,
          x: wx + 0.52,
          y: elev + 0.92,
          z: wz - 0.18
        });
      }
    }

    /* --- Camera & Exact Inverse ViewProj Matrix --- */
    function updateCamera(state, isSanctuary) {
      var aspect = cssW / Math.max(1, cssH);
      var isLandscape = aspect >= 1.12;
      var fovRad = isLandscape ? 0.64 : 0.72;
      var tanHalf = Math.tan(fovRad * 0.5);

      var safeTopFrac = clamp((safeInsets.top || 0) / Math.max(1, cssH), 0, 0.25);
      var safeBotFrac = clamp((safeInsets.bottom || 0) / Math.max(1, cssH), 0, 0.25);
      var usableHFrac = Math.max(0.55, 1.0 - safeTopFrac - safeBotFrac);

      var dist;
      if (isSanctuary) {
        dist = isLandscape ? 7.8 : 10.2;
      } else if (isLandscape) {
        /* Frame lush full-bleed warm wood butcher counter at authentic 22° culinary 3D camera angle! */
        dist = (HALF_BH * 1.09) / (tanHalf * usableHFrac);
      } else {
        var distW = (HALF_BW * 1.02) / (tanHalf * Math.max(0.42, aspect));
        var distH = (HALF_BH * 1.09) / (tanHalf * usableHFrac);
        dist = Math.max(distW, distH);
      }

      var shakeMag = state ? ((state.shakeAmp !== undefined ? state.shakeAmp : (state.shake || 0)) * 0.012) : 0;
      var shAng = (state && state.shakeAngle !== undefined) ? state.shakeAngle : timeAcc * 62.0;
      var shX = shakeMag > 0.001 ? Math.cos(shAng) * shakeMag : 0;
      var shZ = shakeMag > 0.001 ? Math.sin(shAng) * shakeMag : 0;

      var shiftZ = (safeBotFrac - safeTopFrac) * HALF_BH * 0.52;
      camTarget[0] = shX;
      camTarget[1] = isSanctuary ? 0.42 : 0.0;
      camTarget[2] = shiftZ + shZ;

      /* True angled 3D culinary perspective (~22° desktop / ~19° portrait) so head/tail arch, 360° barrel rolls & jumps POP off the board! */
      var tilt = isSanctuary ? 0.24 : (isLandscape ? 0.38 : 0.33);
      camPos[0] = camTarget[0] + shX * 0.45;
      camPos[1] = camTarget[1] + Math.cos(tilt) * dist;
      camPos[2] = camTarget[2] + Math.sin(tilt) * dist;

      mat4Perspective(projMat, fovRad, aspect, 0.5, 45.0);
      mat4LookAt(viewMat, camPos[0], camPos[1], camPos[2], camTarget[0], camTarget[1], camTarget[2], 0, 0, -1);
      mat4Multiply(vpMat, projMat, viewMat);
      mat4Invert(invVpMat, vpMat);

      lightPos[0] = -1.2 + Math.sin(timeAcc * 0.68) * 0.50;
      lightPos[1] = 6.2;
      lightPos[2] = -1.3 + Math.cos(timeAcc * 0.52) * 0.38;
      return isLandscape;
    }

    /* --- Interactive Backyard Sanctuary Glass Aquarium (Unified Front-View Axis: -Z = Surface UP, +Z = Riverbed DOWN!) --- */
    var sancScallions = [];
    var sancRipples = [];
    var sancSparks = [];
    var sancFishStates = [];
    var sancLastTime = -1;

    function scatterSanctuaryScallionsInternal(bx, by, count) {
      var n = count || 26;
      var hasPt = (bx !== undefined && bx !== null && by !== undefined && by !== null);
      var cx = hasPt ? clamp(bx * WORLD_SCALE, -3.2, 3.2) : 0;
      var cz = hasPt ? clamp(by * WORLD_SCALE, -2.1, 1.3) : -1.55;
      var spreadX = hasPt ? 1.05 : 3.20;
      for (var i = 0; i < n; i++) {
        var sx = clamp(cx + (Math.random() - 0.5) * 2.0 * spreadX, -3.5, 3.5);
        var startZ = hasPt ? clamp(cz - 0.35 - Math.random() * 0.55, -2.95, 1.0) : (-2.85 - Math.random() * 0.55);
        var targetZ = hasPt ? clamp(cz + (Math.random() - 0.5) * 0.85, -2.0, 1.35) : (-1.95 + Math.random() * 2.65);
        if (sancScallions.length >= 72) sancScallions.shift();
        sancScallions.push({
          x: sx,
          y: 0.30 + (Math.random() - 0.5) * 0.25,
          z: startZ,
          targetZ: targetZ,
          vx: (Math.random() - 0.5) * 0.45,
          vz: 1.45 + Math.random() * 1.15,
          rot: Math.random() * TWO_PI,
          rotVel: (Math.random() - 0.5) * 3.8,
          r: 0.044 + Math.random() * 0.032,
          kind: i % 3, /* 0 = thin green hollow ring, 1 = angled minced green bit, 2 = pale-green dice */
          splashed: false,
          bobPhase: Math.random() * TWO_PI,
          ttl: 15.0 + Math.random() * 5.0
        });
      }
      /* Water-surface ripple & delicate sparkling droplets */
      var ripZ = hasPt ? cz : -2.25;
      sancRipples.push({ x: cx, z: ripZ, r: 0.10, maxR: 1.15, life: 0.85, maxLife: 0.85, col: [0.72, 0.98, 0.92] });
      for (var sp = 0; sp < 14; sp++) {
        var sa = Math.random() * TWO_PI;
        var ssp = 0.45 + Math.random() * 1.15;
        sancSparks.push({
          x: cx + Math.cos(sa) * 0.25, y: 0.42, z: ripZ + Math.sin(sa) * 0.20,
          vx: Math.cos(sa) * ssp, vy: 0.15, vz: Math.sin(sa) * ssp - 0.35,
          size: 0.045 + Math.random() * 0.028, life: 0.55 + Math.random() * 0.25, maxLife: 0.80,
          col: sp % 3 === 0 ? [0.46, 0.96, 0.42] : [0.82, 0.99, 1.0], mode: 4.0
        });
      }
    }

    function renderSanctuaryInternal(tamedList, t) {
      if (contextLost) return;
      var nextT = t !== undefined ? t : timeAcc + 0.016;
      var dtS = (sancLastTime >= 0) ? clamp(nextT - sancLastTime, 0.001, 0.06) : 0.016;
      sancLastTime = nextT;
      timeAcc = nextT;
      drawCalls = 0;
      litCount = 0; texCount = 0; shCount = 0; fxAlphaCount = 0; fxAddCount = 0;
      activeBubbles.length = 0;
      currentFever = 0;

      var isLand = updateCamera(null, true);
      var spanX = isLand ? 4.4 : 2.25;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.03, 0.16, 0.22, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      /* 1. Full-viewport front-view glass aquarium shader (-Z = top meniscus, +Z = bottom golden sand!) */
      gl.disable(gl.DEPTH_TEST);
      gl.depthMask(false);
      gl.disable(gl.BLEND);
      gl.useProgram(aqProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, aqBuf);
      gl.enableVertexAttribArray(aqLoc.aPos);
      gl.vertexAttribPointer(aqLoc.aPos, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(aqLoc.uTime, timeAcc);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      drawCalls++;

      /* 2. Grounded Riverbed Diorama ALONG THE BOTTOM (+Z = +2.15..+2.85) — visible cleanly above bottom dock! */
      var floorZ = isLand ? 2.48 : 2.38;
      var boulders = [
        [-spanX * 0.80, -0.15, floorZ - 0.16, 0.58, 0.30, 0.34, [0.22, 0.31, 0.29]],
        [-spanX * 0.62, -0.22, floorZ + 0.04, 0.40, 0.22, 0.26, [0.29, 0.38, 0.31]],
        [-spanX * 0.45, -0.24, floorZ + 0.12, 0.28, 0.16, 0.20, [0.34, 0.36, 0.30]],
        [ spanX * 0.78, -0.15, floorZ - 0.14, 0.54, 0.28, 0.32, [0.24, 0.33, 0.31]],
        [ spanX * 0.58, -0.22, floorZ + 0.06, 0.36, 0.20, 0.24, [0.34, 0.32, 0.26]],
        [ spanX * 0.42, -0.24, floorZ + 0.14, 0.26, 0.15, 0.18, [0.26, 0.36, 0.32]]
      ];
      for (var br = 0; br < boulders.length; br++) {
        var b0 = boulders[br];
        emitSphere(b0[0], b0[1], b0[2], b0[3], b0[4], b0[5], 14, 10, b0[6], 0.42, 0.04, 0);
        /* Lush green moss cap along the TOP (-Z) face of each boulder */
        emitSphere(b0[0], b0[1] + 0.06, b0[2] - b0[5] * 0.42, b0[3] * 0.74, b0[4] * 0.55, b0[5] * 0.38, 10, 6, [0.20, 0.60, 0.30], 0.35, 0, 0);
      }

      /* Sunken dark-walnut driftwood branch arching UP (-Z) from bottom-left riverbed + warm coral sprig! */
      emitSmoothCurvedTube(-spanX * 0.60, -0.16, floorZ - 0.56, -PI * 0.34, 1.65, -0.26, 12, 8,
        function (u) { return lerp(0.14, 0.042, u); },
        function (u) { return [lerp(0.32, 0.22, u), lerp(0.21, 0.15, u), lerp(0.13, 0.10, u)]; }, 0.38);
      /* Warm coral anemone fan tucked by left rocks for rich color depth */
      var coralColors = [[0.92, 0.42, 0.38], [0.96, 0.58, 0.42], [0.88, 0.34, 0.46]];
      for (var cr = 0; cr < 5; cr++) {
        var cAng = -PI * 0.5 + (cr - 2) * 0.26 + Math.sin(timeAcc * 1.8 + cr) * 0.06;
        var cLen = 0.52 + (cr === 2 ? 0.14 : (cr % 2) * 0.08);
        var cBaseX = -spanX * 0.74 + (cr - 2) * 0.06;
        emitSmoothCurvedTube(
          cBaseX + Math.cos(cAng) * cLen * 0.45, -0.10, (floorZ - 0.32) + Math.sin(cAng) * cLen * 0.45,
          cAng, cLen, (cr - 2) * 0.06, 7, 6,
          function (u) { return lerp(0.052, 0.022, u); },
          function (u) {
            var cc = coralColors[cr % 3];
            return [lerp(cc[0] * 0.7, cc[0], u), lerp(cc[1] * 0.7, cc[1], u), lerp(cc[2] * 0.7, cc[2], u)];
          }, 0.55);
      }

      /* Upright Traditional Backyard Stone Lantern standing SOLIDLY on the bottom-right riverbed (-Z = UP!) */
      var lx = spanX * 0.73, lzBase = floorZ - 0.16;
      /* Stone pedestal base */
      emitBox(lx, -0.16, lzBase, 0.46, 0.22, 0.18, 0, 0, 0, [0.42, 0.45, 0.41], 0.35, 0, 0);
      /* Stone pillar column rising UP (-Z) */
      emitBox(lx, -0.14, lzBase - 0.28, 0.19, 0.20, 0.42, 0, 0, 0, [0.48, 0.50, 0.46], 0.38, 0, 0);
      /* Warm glowing amber lantern window box */
      emitBox(lx, -0.10, lzBase - 0.62, 0.30, 0.22, 0.28, 0, 0, 0, [1.0, 0.86, 0.44], 0.90, 0.05, -0.88);
      /* Dark stone frame posts around lantern window */
      emitBox(lx - 0.14, -0.06, lzBase - 0.62, 0.05, 0.24, 0.30, 0, 0, 0, [0.34, 0.36, 0.34], 0.35, 0, 0);
      emitBox(lx + 0.14, -0.06, lzBase - 0.62, 0.05, 0.24, 0.30, 0, 0, 0, [0.34, 0.36, 0.34], 0.35, 0, 0);
      /* Curved pagoda stone roof cap on top (-Z) */
      emitBox(lx, -0.08, lzBase - 0.84, 0.56, 0.24, 0.14, 0, 0, 0, [0.38, 0.42, 0.39], 0.42, 0, 0);
      emitSphere(lx, -0.06, lzBase - 0.96, 0.10, 0.10, 0.10, 8, 6, [0.46, 0.50, 0.45], 0.45, 0, 0);
      /* Soft warm halo radiating from stone lantern window */
      pushFxQuad(fxAddData, true, lx, 0.06, lzBase - 0.62, 1.25 + Math.sin(timeAcc * 2.4) * 0.10, 1.0, 0.78, 0.32, 0.40, 2.0);

      /* 24 smooth multi-tone river pebbles resting across the sandy bottom edge */
      for (var pb = 0; pb < 24; pb++) {
        var px = -spanX * 0.92 + (pb / 23) * spanX * 1.84 + (hash2(pb, 2.3) - 0.5) * 0.25;
        var pz = floorZ + 0.04 + (hash2(pb, 8.7) - 0.5) * 0.34;
        var pr = 0.08 + hash2(pb, 4.1) * 0.11;
        var pCol = pb % 3 === 0 ? [0.24, 0.42, 0.40] : (pb % 3 === 1 ? [0.52, 0.45, 0.30] : [0.36, 0.38, 0.36]);
        emitSphere(px, -0.26, pz, pr * 1.25, pr * 0.55, pr * 0.68, 10, 6, pCol, 0.72, 0.08, 0);
      }

      /* 3. 18 Lush Tall 3D Emerald Aquatic Kelp Fronds with organic side-leaves growing UP (-Z)! */
      var weedSpecs = [
        [-0.91, 2.85, 0.18], [-0.85, 2.40, -0.15], [-0.78, 2.10, 0.14], [-0.70, 2.60, -0.18],
        [-0.58, 1.95, 0.14], [-0.46, 1.65, -0.11], [-0.30, 1.35, 0.09], [-0.14, 1.25, -0.08],
        [ 0.16, 1.28, 0.09], [ 0.34, 1.48, -0.11], [ 0.50, 1.85, 0.13], [ 0.60, 2.30, -0.16],
        [ 0.68, 1.95, 0.12], [ 0.80, 2.65, -0.15], [ 0.87, 2.45, 0.15], [ 0.93, 2.85, -0.14],
        [-0.88, 1.75, 0.11], [ 0.89, 1.85, -0.11]
      ];
      for (var wk = 0; wk < weedSpecs.length; wk++) {
        var ws = weedSpecs[wk];
        var baseX = ws[0] * spanX;
        var wLen = ws[1] * (isLand ? 1.0 : 0.84);
        var sway = Math.sin(timeAcc * (1.25 + (wk % 4) * 0.20) + wk * 1.15) * 0.16;
        var wAng = -PI * 0.5 + sway;
        var midX = baseX + Math.cos(wAng) * wLen * 0.48;
        var midZ = (floorZ + 0.12) + Math.sin(wAng) * wLen * 0.48;
        emitSmoothCurvedTube(
          midX, -0.22 - (wk % 3) * 0.08, midZ,
          wAng, wLen, ws[2] + sway * 0.55, 11, 6,
          function (u) { return lerp(0.072, 0.015, u); },
          function (u) {
            return [lerp(0.06, 0.26, u), lerp(0.40, 0.82, u), lerp(0.22, 0.36, u)];
          },
          0.62
        );
      }

      /* 4. Twin Bottom Air-Stone Bubblers streaming 34 Rising Glass Air Bubbles STRAIGHT UP (-Z)! */
      for (var bb = 0; bb < 34; bb++) {
        var isLeftStream = bb < 12;
        var isRightStream = bb >= 12 && bb < 24;
        var prog = ((timeAcc * (0.24 + (bb % 5) * 0.05) + bb * 0.11) % 1.0);
        var bx, bz;
        if (isLeftStream) {
          bx = -spanX * 0.74 + Math.sin(timeAcc * 2.8 + bb * 1.7) * (0.07 + prog * 0.22);
          bz = (floorZ - 0.10) - prog * 5.20;
        } else if (isRightStream) {
          bx = spanX * 0.74 + Math.cos(timeAcc * 2.5 + bb * 1.9) * (0.07 + prog * 0.22);
          bz = (floorZ - 0.10) - prog * 5.20;
        } else {
          bx = Math.sin(bb * 4.7 + prog * 3.4) * spanX * 0.76;
          bz = floorZ - prog * 5.30;
        }
        var by = 0.18 + (bb % 4) * 0.14;
        var bSize = (isLeftStream || isRightStream) ? (0.040 + (bb % 4) * 0.020) : (0.052 + (bb % 4) * 0.022);
        pushFxQuad(fxAlphaData, false, bx, by, bz, bSize, 0.84, 0.99, 1.0, 0.76 * Math.sin(prog * PI), 4.0);
      }

      /* 5. Update & Render Delicate Falling & Drifting Chopped Scallions (撒一把嫩葱花 — crisp minced emerald flecks!) */
      for (var si = sancScallions.length - 1; si >= 0; si--) {
        var sc = sancScallions[si];
        sc.ttl -= dtS;
        if (sc.ttl <= 0) { sancScallions.splice(si, 1); continue; }
        sc.rot += sc.rotVel * dtS;
        if (sc.z < sc.targetZ) {
          /* Gently sink downward (+Z) from water surface into the water column */
          sc.z += sc.vz * dtS;
          sc.x = clamp(sc.x + sc.vx * dtS, -spanX * 0.85, spanX * 0.85);
          if (sc.z > -2.20 && !sc.splashed) {
            sc.splashed = true;
            if (sancRipples.length < 22) {
              sancRipples.push({ x: sc.x, z: sc.z, r: 0.04, maxR: 0.36, life: 0.55, maxLife: 0.55, col: [0.72, 1.0, 0.90] });
            }
          }
          if (sc.z >= sc.targetZ) {
            sc.vz = 0.06 + (si % 3) * 0.02;
            sc.vx *= 0.25;
          }
        } else {
          /* Float & sway delicately in the water current */
          sc.x = clamp(sc.x + (sc.vx + Math.sin(timeAcc * 1.15 + sc.bobPhase) * 0.14) * dtS, -spanX * 0.86, spanX * 0.86);
          sc.z = clamp(sc.z + (0.04 + Math.cos(timeAcc * 1.4 + sc.bobPhase) * 0.06) * dtS, -2.15, 1.35);
          sc.vx *= 0.96;
        }
        var scFade = clamp(sc.ttl / 1.5, 0, 1);
        var sr = sc.r * (0.76 + 0.24 * scFade);
        if (sc.kind === 0) {
          /* Delicate angled emerald chopped scallion snippet with pale-jade freshly cut tip */
          emitSmoothCurvedTube(sc.x, sc.y, sc.z, sc.rot, sr * 2.25, sr * 0.15, 4, 7,
            function () { return sr * 0.52; },
            function (u) { return u < 0.28 ? [0.88, 0.98, 0.78] : [0.22, 0.84, 0.24]; }, 0.84);
        } else if (sc.kind === 1) {
          /* Crisp bright spring-green diced scallion flake (NO concentric dark-dot ring!) */
          emitBox(sc.x, sc.y, sc.z, sr * 1.35, 0.030, sr * 0.74, sc.rot, 0.35, 0.22, [0.18, 0.82, 0.26], 0.82, 0, 0);
          emitBox(sc.x + Math.cos(sc.rot) * sr * 0.42, sc.y + 0.012, sc.z + Math.sin(sc.rot) * sr * 0.42, sr * 0.48, 0.024, sr * 0.56, sc.rot, 0.22, 0.14, [0.86, 0.98, 0.76], 0.70, 0, 0);
        } else {
          /* Tender pale-green & white minced scallion heart sliver */
          emitBox(sc.x, sc.y, sc.z, sr * 1.55, 0.028, sr * 0.62, sc.rot, 0.28, 0.18, [0.46, 0.90, 0.38], 0.82, 0, 0);
        }
      }

      /* 6. Update & Render Water Ripples & Joy Sparks */
      for (var ri = sancRipples.length - 1; ri >= 0; ri--) {
        var rp = sancRipples[ri];
        rp.life -= dtS;
        if (rp.life <= 0) { sancRipples.splice(ri, 1); continue; }
        var rFrac = 1 - rp.life / rp.maxLife;
        var curR = lerp(rp.r, rp.maxR, rFrac);
        pushFxRing(false, rp.x, 0.36, rp.z, curR * 0.88, curR, 20, rp.col[0], rp.col[1], rp.col[2], (1 - rFrac) * 0.52);
      }
      for (var ki = sancSparks.length - 1; ki >= 0; ki--) {
        var sk = sancSparks[ki];
        sk.life -= dtS;
        if (sk.life <= 0) { sancSparks.splice(ki, 1); continue; }
        sk.x += sk.vx * dtS;
        sk.y += sk.vy * dtS;
        sk.z += sk.vz * dtS;
        var kA = clamp(sk.life / sk.maxLife, 0, 1);
        pushFxQuad(fxAddData, true, sk.x, sk.y, sk.z, sk.size * (0.6 + 0.5 * kA), sk.col[0], sk.col[1], sk.col[2], kA * 0.88, sk.mode || 1.0);
      }

      /* 7. Live Swimming Tamed Fish (Anti-Overlap Repulsion + Active Scallion Feeding!) */
      var list = (tamedList && tamedList.length) ? tamedList : [{ stageIndex: 0 }, { stageIndex: 4, prop: "flamenco" }, { stageIndex: 11 }];
      var maxShow = Math.min(list.length, 8);
      while (sancFishStates.length < maxShow) {
        var fi0 = sancFishStates.length;
        var laneZ0 = -1.35 + (fi0 / Math.max(1, maxShow - 1)) * 2.35;
        sancFishStates.push({
          x: (fi0 % 2 === 0 ? -1.45 : 1.45) * (isLand ? 1.0 : 0.65),
          z: maxShow === 1 ? -0.35 : laneZ0,
          angle: fi0 % 2 === 0 ? 0 : PI,
          joyTimer: 0,
          swimPhase: fi0 * 1.9
        });
      }
      for (var i = 0; i < maxShow; i++) {
        var entry = typeof list[i] === "number" ? { stageIndex: list[i] } : (typeof list[i] === "string" ? { colorTheme: list[i] } : list[i]);
        var fs = sancFishStates[i];
        fs.joyTimer = Math.max(0, fs.joyTimer - dtS);

        /* Soft fish-to-fish repulsion so swimming fish NEVER collide or overlap! */
        var repX = 0, repZ = 0;
        for (var j = 0; j < maxShow; j++) {
          if (j === i) continue;
          var other = sancFishStates[j];
          var rdx = fs.x - other.x, rdz = fs.z - other.z;
          var rdist = Math.hypot(rdx, rdz) || 0.01;
          if (rdist < 1.18) {
            var push = (1.18 - rdist) * 1.65;
            repX += (rdx / rdist) * push;
            repZ += (rdz / rdist) * push;
          }
        }

        /* Seek nearest floating scallion (slightly preferring scallions in its own half/depth to spread out!) */
        var bestSc = null, bestIdx = -1, bestScore = 99;
        for (var q = 0; q < sancScallions.length; q++) {
          var cand = sancScallions[q];
          if (cand.z < -2.35) continue;
          var dd = Math.hypot(cand.x - fs.x, cand.z - fs.z);
          if (dd < bestScore) { bestScore = dd; bestSc = cand; bestIdx = q; }
        }

        var tgtX, tgtZ, spd;
        if (bestSc) {
          tgtX = bestSc.x;
          tgtZ = bestSc.z;
          spd = 1.65;
          if (bestScore < 0.36) {
            sancScallions.splice(bestIdx, 1);
            fs.joyTimer = 1.15;
            sancRipples.push({ x: fs.x, z: fs.z, r: 0.07, maxR: 0.65, life: 0.62, maxLife: 0.62, col: [1.0, 0.92, 0.48] });
            for (var jp = 0; jp < 9; jp++) {
              var ja = (jp / 9) * TWO_PI;
              sancSparks.push({
                x: fs.x, y: 0.42, z: fs.z,
                vx: Math.cos(ja) * 0.85, vy: 0.1, vz: Math.sin(ja) * 0.85,
                size: 0.068, life: 0.62, maxLife: 0.62,
                col: jp % 2 === 0 ? [1.0, 0.86, 0.34] : [0.48, 1.0, 0.66], mode: 1.0
              });
            }
          }
        } else {
          var laneZ = maxShow === 1 ? -0.35 : (-1.35 + (i / (maxShow - 1)) * 2.25);
          var dir = (i % 2 === 0) ? 1 : -1;
          var ph = timeAcc * (0.44 + (i % 3) * 0.10) * dir + i * 2.1;
          tgtX = Math.sin(ph) * (spanX * 0.56);
          tgtZ = laneZ + Math.cos(ph * 1.4) * 0.28;
          spd = 1.02;
        }

        var dxF = (tgtX - fs.x) + repX;
        var dzF = (tgtZ - fs.z) + repZ;
        var distF = Math.hypot(dxF, dzF);
        if (distF > 0.04) {
          var moveAng = Math.atan2(dzF, dxF);
          var stepLen = Math.min(distF, spd * dtS);
          fs.x = clamp(fs.x + Math.cos(moveAng) * stepLen, -spanX * 0.72, spanX * 0.72);
          fs.z = clamp(fs.z + Math.sin(moveAng) * stepLen, -1.78, 0.92);
          /* Keep aquarium fish swimming gracefully horizontal (max ±32° incline/decline instead of vertical 90°!) */
          var horizSign = Math.abs(dxF) > 0.08 ? (dxF >= 0 ? 1 : -1) : (Math.cos(fs.angle) >= 0 ? 1 : -1);
          var tilt = clamp(dzF / Math.max(Math.abs(dxF), 0.75), -0.58, 0.58);
          var desiredAng = horizSign > 0 ? Math.atan2(tilt, 1.0) : Math.atan2(tilt, -1.0);
          var diffA = desiredAng - fs.angle;
          while (diffA > PI) diffA -= TWO_PI;
          while (diffA < -PI) diffA += TWO_PI;
          fs.angle += clamp(diffA, -5.2 * dtS, 5.2 * dtS);
        }

        var joyWave = fs.joyTimer > 0 ? Math.sin(timeAcc * 18.0) * 0.45 : 0;
        emitFish({
          stageIndex: entry.stageIndex !== undefined ? entry.stageIndex : i,
          colorTheme: entry.colorTheme || entry.id,
          x: fs.x / WORLD_SCALE,
          y: fs.z / WORLD_SCALE,
          z: 24 + Math.sin(timeAcc * 1.8 + i) * 10 + (fs.joyTimer > 0 ? 14 : 0),
          angle: fs.angle,
          pitch: Math.sin(timeAcc * 2.0 + i) * 0.12 + (bestSc ? 0.14 : 0),
          roll: Math.sin(timeAcc * 1.3 + i) * 0.14 + joyWave,
          headArch: 0.22 + (fs.joyTimer > 0 ? 0.42 : 0),
          tailArch: 0.26 + (bestSc ? 0.30 : 0),
          mouthOpen: bestSc && bestScore < 0.7 ? 0.72 : 0.20,
          scale: maxShow > 6 ? 0.62 : 0.72,
          state: "tamed",
          expression: "happy",
          prop: entry.prop !== undefined ? entry.prop : (entry.stageIndex === 4 ? "flamenco" : (entry.stageIndex === 6 ? "sunglasses" : ""))
        }, timeAcc, null);
      }

      drawLitAndFxPasses();
    }

    function drawLitAndFxPasses() {
      if (litCount > 0) {
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
        gl.useProgram(litProg);
        gl.uniformMatrix4fv(litLoc.uViewProj, false, vpMat);
        gl.uniform3f(litLoc.uCamPos, camPos[0], camPos[1], camPos[2]);
        gl.uniform3f(litLoc.uLightPos, lightPos[0], lightPos[1], lightPos[2]);
        gl.uniform1f(litLoc.uTime, timeAcc);
        gl.uniform1f(litLoc.uFever, currentFever);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, scaleTex);
        gl.uniform1i(litLoc.uScaleTex, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, litBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, litData.subarray(0, litCount * FLOATS_LIT));
        var lStride = FLOATS_LIT * 4;
        gl.enableVertexAttribArray(litLoc.aPos);
        gl.vertexAttribPointer(litLoc.aPos, 3, gl.FLOAT, false, lStride, 0);
        gl.enableVertexAttribArray(litLoc.aNorm);
        gl.vertexAttribPointer(litLoc.aNorm, 3, gl.FLOAT, false, lStride, 12);
        gl.enableVertexAttribArray(litLoc.aCol);
        gl.vertexAttribPointer(litLoc.aCol, 3, gl.FLOAT, false, lStride, 24);
        gl.enableVertexAttribArray(litLoc.aUv);
        gl.vertexAttribPointer(litLoc.aUv, 2, gl.FLOAT, false, lStride, 36);
        gl.enableVertexAttribArray(litLoc.aMat);
        gl.vertexAttribPointer(litLoc.aMat, 3, gl.FLOAT, false, lStride, 44);
        gl.drawArrays(gl.TRIANGLES, 0, litCount);
        drawCalls++;
      }

      var fxStride = FLOATS_FX * 4;
      if (fxAlphaCount > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.useProgram(fxProg);
        gl.uniformMatrix4fv(fxLoc.uViewProj, false, vpMat);
        gl.bindBuffer(gl.ARRAY_BUFFER, fxAlphaBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, fxAlphaData.subarray(0, fxAlphaCount * FLOATS_FX));
        gl.enableVertexAttribArray(fxLoc.aPos);
        gl.vertexAttribPointer(fxLoc.aPos, 3, gl.FLOAT, false, fxStride, 0);
        gl.enableVertexAttribArray(fxLoc.aCol);
        gl.vertexAttribPointer(fxLoc.aCol, 4, gl.FLOAT, false, fxStride, 12);
        gl.enableVertexAttribArray(fxLoc.aUvMode);
        gl.vertexAttribPointer(fxLoc.aUvMode, 3, gl.FLOAT, false, fxStride, 28);
        gl.drawArrays(gl.TRIANGLES, 0, fxAlphaCount);
        drawCalls++;
      }

      if (fxAddCount > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.depthMask(false);
        gl.useProgram(fxProg);
        gl.uniformMatrix4fv(fxLoc.uViewProj, false, vpMat);
        gl.bindBuffer(gl.ARRAY_BUFFER, fxAddBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, fxAddData.subarray(0, fxAddCount * FLOATS_FX));
        gl.enableVertexAttribArray(fxLoc.aPos);
        gl.vertexAttribPointer(fxLoc.aPos, 3, gl.FLOAT, false, fxStride, 0);
        gl.enableVertexAttribArray(fxLoc.aCol);
        gl.vertexAttribPointer(fxLoc.aCol, 4, gl.FLOAT, false, fxStride, 12);
        gl.enableVertexAttribArray(fxLoc.aUvMode);
        gl.vertexAttribPointer(fxLoc.aUvMode, 3, gl.FLOAT, false, fxStride, 28);
        gl.drawArrays(gl.TRIANGLES, 0, fxAddCount);
        drawCalls++;
      }
      gl.depthMask(true);
    }

    function render(simState, dt, uiMode) {
      if (contextLost) return;
      var stepDt = Math.min(dt !== undefined ? dt : 0.016, 0.05);
      timeAcc += stepDt;

      var mode = uiMode || (simState && simState.phase === "sanctuary" ? "sanctuary" : "play");
      if (mode === "sanctuary") {
        var tamed = (simState && (simState.tamedList || simState.tamedFishes)) || [];
        renderSanctuaryInternal(tamed, timeAcc);
        return;
      }

      var state = simState || {};
      var boardId = state.boardId || "camphor_wood";
      var knifeId = state.knifeId || (state.cleaver && state.cleaver.knifeId) || "iron_cleaver";
      currentFever = (state.phase === "fever" || (state.fever && state.fever.active) || (state.feverTimer && state.feverTimer > 0)) ? 1.0 : 0.0;

      particles.step(stepDt, state);
      var nowMs = typeof performance !== "undefined" && performance.now ? performance.now() : timeAcc * 1000;
      if (nowMs - lastBoardUploadMs >= 40 || bank.boardDirty || bank.currentBoardId !== boardId) {
        if (updateBoardLiveCanvas(bank, boardId, state.gouges, state.stains, state.gougeVersion, state.stainVersion)) {
          gl.bindTexture(gl.TEXTURE_2D, boardTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bank.boardLive);
          lastBoardUploadMs = nowMs;
        }
        if (bank.wingDirty && bank.boardWing) {
          gl.bindTexture(gl.TEXTURE_2D, wingTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bank.boardWing);
          bank.wingDirty = false;
        }
      }

      drawCalls = 0;
      litCount = 0; texCount = 0; shCount = 0; fxAlphaCount = 0; fxAddCount = 0;
      activeBubbles.length = 0;

      var isLandscape = updateCamera(state, false);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0.28, 0.36, 0.37, 1.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);

      /* 1. Draw Subtle Slate-Teal Ceramic Kitchen Counter Backdrop (peeks crisply at top/bottom edge!) */
      texCount = 0;
      pushTexQuad(
        [-14, -0.25, -14], [14, -0.25, -14], [14, -0.25, 14], [-14, -0.25, 14],
        0, 1, 0, 0, 0, 12, 12, 1.0, 0.45, 0.2
      );
      flushTexBatch(tileTex, false);

      /* 2. Draw Full-Bleed Desktop Wood Extension Wings (Seamless edge-to-edge on 16:9 - ZERO tile voids!) */
      var boardSpec = boardId === "bluestone_slab" ? 0.65 : 0.46;
      if (isLandscape) {
        texCount = 0;
        /* Left wood wing [-7.4 .. -2.4] */
        pushTexQuad(
          [-7.4, 0.0, -HALF_BH], [-HALF_BW, 0.0, -HALF_BH], [-HALF_BW, 0.0, HALF_BH], [-7.4, 0.0, HALF_BH],
          0, 1, 0, 0.0, 0.0, 2.0, 1.0, 1.0, boardSpec, 0.4
        );
        /* Right wood wing [+2.4 .. +7.4] */
        pushTexQuad(
          [HALF_BW, 0.0, -HALF_BH], [7.4, 0.0, -HALF_BH], [7.4, 0.0, HALF_BH], [HALF_BW, 0.0, HALF_BH],
          0, 1, 0, 0.0, 0.0, 2.0, 1.0, 1.0, boardSpec, 0.4
        );
        flushTexBatch(wingTex, false);
      }

      /* 3. Draw Playable 480x720 Cutting Board Center with Exact [0..1] UVs for Live Knife Kerfs & Stains! */
      texCount = 0;
      pushTexQuad(
        [-HALF_BW, 0.0, -HALF_BH], [HALF_BW, 0.0, -HALF_BH], [HALF_BW, 0.0, HALF_BH], [-HALF_BW, 0.0, HALF_BH],
        0, 1, 0, 0.0, 0.0, 1.0, 1.0, 1.0, boardSpec, 0.4
      );
      flushTexBatch(boardTex, false);

      /* 4. Emit Environment Props, Ingredients, Primary Fish, Extra Boss Fishes, Clones, Anatomical Fillets & Cleaver */
      emitBoardEnvironment(boardId, isLandscape);

      var ings = state.ingredients || [];
      for (var ii = 0; ii < ings.length; ii++) emitIngredient(ings[ii], false);
      var ingPieces = state.ingPieces || [];
      for (var ip = 0; ip < ingPieces.length; ip++) emitIngredient(ingPieces[ip], true);

      var fishes = [];
      if (state.fishes && state.fishes.length) {
        for (var f0 = 0; f0 < state.fishes.length; f0++) fishes.push(state.fishes[f0]);
      } else if (state.fish) {
        fishes.push(state.fish);
      }
      if (state.extraFishes && state.extraFishes.length) {
        for (var ef = 0; ef < state.extraFishes.length; ef++) fishes.push(state.extraFishes[ef]);
      }

      var anyDancing = false;
      var decoys = state.decoys || [];
      for (var di = 0; di < decoys.length; di++) {
        var dc = decoys[di];
        if (dc) { dc.isDecoy = true; emitFish(dc, timeAcc, state.cleaver); }
      }
      for (var fi = 0; fi < fishes.length; fi++) {
        var fm = fishes[fi];
        if (!fm) continue;
        if (fm.state === "taunt_dance" || fm.prop === "flamenco") anyDancing = true;
        if (fm.clones && fm.clones.length) {
          for (var ci = 0; ci < fm.clones.length; ci++) {
            var cln = fm.clones[ci];
            if (!cln) continue;
            emitFish({
              stageId: fm.stageId, stageIndex: fm.stageIndex, colorTheme: fm.colorTheme,
              x: cln.x, y: cln.y, z: 4, angle: cln.angle, spineAngles: cln.spineAngles,
              scale: fm.scale || 1.0, prop: fm.prop, isDecoy: true
            }, timeAcc, state.cleaver);
          }
        }
        if (fm.state !== "sliced") emitFish(fm, timeAcc, state.cleaver);
      }

      var fillets = state.fillets || [];
      emitFillets(fillets);
      emitCleaver(state.cleaver, knifeId, timeAcc, anyDancing);

      /* Emit pooled particles (fine wood shavings, crisp droplets, delicate sparks) */
      var pItems = particles.items;
      for (var pi = 0; pi < MAX_PARTICLES; pi++) {
        var pt = pItems[pi];
        if (!pt.active) continue;
        var lifeT = clamp(pt.life / pt.maxLife, 0, 1);
        if (pt.kind === "chip") {
          emitBox(pt.x, pt.y, pt.z, pt.size * 2.4, pt.size * 0.35, pt.size * 0.72, pt.ry, pt.rx, pt.rz, [pt.r, pt.g, pt.b], 0.38, 0, 0);
        } else if (pt.kind === "ring") {
          var rad = pt.size * (1.0 - lifeT * 0.68);
          pushFxRing(true, pt.x, pt.y, pt.z, Math.max(0.03, rad - 0.09 * lifeT - 0.025), rad, 24, pt.r, pt.g, pt.b, lifeT * pt.a);
        } else if (pt.kind === "steam") {
          pushFxQuad(fxAlphaData, false, pt.x, pt.y, pt.z, pt.size * (0.7 + (1 - lifeT) * 1.1), pt.r, pt.g, pt.b, lifeT * pt.a, 2.0);
        } else if (pt.kind === "drop") {
          pushFxQuad(fxAlphaData, false, pt.x, pt.y, pt.z, pt.size * (0.55 + lifeT * 0.55), pt.r, pt.g, pt.b, lifeT * pt.a, 4.0);
        } else {
          pushFxQuad(fxAddData, true, pt.x, pt.y, pt.z, pt.size * (0.4 + lifeT * 0.75), pt.r, pt.g, pt.b, lifeT * pt.a, 1.0);
        }
      }

      /* 5. Draw Grounded Directional Soft Cast Shadows */
      if (shCount > 0) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.useProgram(shProg);
        gl.uniformMatrix4fv(shLoc.uViewProj, false, vpMat);
        gl.bindBuffer(gl.ARRAY_BUFFER, shBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, shData.subarray(0, shCount * FLOATS_SH));
        var shStride = FLOATS_SH * 4;
        gl.enableVertexAttribArray(shLoc.aPos);
        gl.vertexAttribPointer(shLoc.aPos, 3, gl.FLOAT, false, shStride, 0);
        gl.enableVertexAttribArray(shLoc.aAlpha);
        gl.vertexAttribPointer(shLoc.aAlpha, 1, gl.FLOAT, false, shStride, 12);
        gl.enableVertexAttribArray(shLoc.aUv);
        gl.vertexAttribPointer(shLoc.aUv, 2, gl.FLOAT, false, shStride, 16);
        gl.drawArrays(gl.TRIANGLES, 0, shCount);
        drawCalls++;
        gl.depthMask(true);
      }

      /* 6. Draw Lit High-Segment 3D Meshes & VFX */
      drawLitAndFxPasses();

      /* 7. Draw Oval Herringbone Fish-Flesh Cross-Section Cut Caps */
      if (fillets.length > 0) {
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
        drawFilletCaps(fillets);
      }

      /* 8. Draw Crisp Comic Speech Bubble Clamped Strictly Inside Safe Viewport Margins */
      if (activeBubbles.length > 0 && bank.bubbleCanvas) {
        var b0 = activeBubbles[0];
        if (paintSpeechBubble(bank, b0.text, b0.isMusic)) {
          gl.bindTexture(gl.TEXTURE_2D, bubbleTex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bank.bubbleCanvas);
          bank.bubbleDirty = false;
        }
        gl.disable(gl.DEPTH_TEST);
        gl.depthMask(false);
        var bw = 1.04, bh = 0.26;
        var maxBx = isLandscape ? 2.45 : Math.max(0.28, HALF_BW - bw - 0.38);
        var bx = clamp(b0.x, -maxBx, maxBx);
        var by = b0.y;
        var bz = clamp(b0.z, -HALF_BH + 0.85, HALF_BH - 0.85);
        var rx = viewMat[0] * bw, ry = viewMat[4] * bw, rz = viewMat[8] * bw;
        var ux = viewMat[1] * bh, uy = viewMat[5] * bh, uz = viewMat[9] * bh;
        texCount = 0;
        pushTexQuad(
          [bx - rx + ux, by - ry + uy, bz - rz + uz],
          [bx + rx + ux, by + ry + uy, bz + rz + uz],
          [bx + rx - ux, by + ry - uy, bz + rz - uz],
          [bx - rx - ux, by - ry - uy, bz - rz - uz],
          0, 1, 0, 0, 0, 1, 1, 0.98, 0.0, 2.0
        );
        flushTexBatch(bubbleTex, true);
        gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true);
      }
    }

    function resize(w, h, dprOpt, insets) {
      cssW = Math.max(1, w || (canvas.clientWidth || 390));
      cssH = Math.max(1, h || (canvas.clientHeight || 844));
      dpr = Math.min(dprOpt !== undefined ? dprOpt : (typeof window !== "undefined" ? (window.devicePixelRatio || 1) : 1), 2);
      if (insets) {
        safeInsets.top = insets.top || 0;
        safeInsets.bottom = insets.bottom || 0;
        safeInsets.left = insets.left || 0;
        safeInsets.right = insets.right || 0;
      }
      canvas.width = Math.max(1, Math.floor(cssW * dpr));
      canvas.height = Math.max(1, Math.floor(cssH * dpr));
      if (!contextLost) gl.viewport(0, 0, canvas.width, canvas.height);
      updateCamera(null, false);
    }

    function screenToBoard(clientX, clientY) {
      var rect = (canvas && canvas.getBoundingClientRect) ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: cssW, height: cssH };
      var rw = rect.width || cssW || 1;
      var rh = rect.height || cssH || 1;
      var nx = ((clientX - rect.left) / rw) * 2.0 - 1.0;
      var ny = 1.0 - ((clientY - rect.top) / rh) * 2.0;

      function unproj(zNdc) {
        var x = invVpMat[0] * nx + invVpMat[4] * ny + invVpMat[8] * zNdc + invVpMat[12];
        var y = invVpMat[1] * nx + invVpMat[5] * ny + invVpMat[9] * zNdc + invVpMat[13];
        var z = invVpMat[2] * nx + invVpMat[6] * ny + invVpMat[10] * zNdc + invVpMat[14];
        var w = invVpMat[3] * nx + invVpMat[7] * ny + invVpMat[11] * zNdc + invVpMat[15];
        if (Math.abs(w) < 1e-6) w = 1e-6;
        return [x / w, y / w, z / w];
      }
      var pNear = unproj(-1.0);
      var pFar = unproj(1.0);
      var dy = pFar[1] - pNear[1];
      var tHit = Math.abs(dy) > 1e-6 ? (-pNear[1] / dy) : 0;
      var wx = pNear[0] + (pFar[0] - pNear[0]) * tHit;
      var wz = pNear[2] + (pFar[2] - pNear[2]) * tHit;
      var bx = wx / WORLD_SCALE;
      var by = wz / WORLD_SCALE;
      return {
        x: bx,
        y: by,
        inBoard: Math.abs(bx) <= BOARD_W * 0.5 && Math.abs(by) <= BOARD_H * 0.5
      };
    }

    function boardToScreen(bx, by, bz) {
      var wx = (bx || 0) * WORLD_SCALE;
      var wy = (bz || 0) * WORLD_SCALE;
      var wz = (by || 0) * WORLD_SCALE;
      var cx = vpMat[0] * wx + vpMat[4] * wy + vpMat[8] * wz + vpMat[12];
      var cy = vpMat[1] * wx + vpMat[5] * wy + vpMat[9] * wz + vpMat[13];
      var cw = vpMat[3] * wx + vpMat[7] * wy + vpMat[11] * wz + vpMat[15];
      if (cw <= 0.001) return { x: 0, y: 0, visible: false, scale: 1 };
      return {
        x: ((cx / cw) * 0.5 + 0.5) * cssW,
        y: (1.0 - ((cy / cw) * 0.5 + 0.5)) * cssH,
        visible: true,
        scale: (cssH / Math.max(1, cw)) * 0.14
      };
    }

    function dispose() {
      if (canvas && canvas.removeEventListener) {
        canvas.removeEventListener("webglcontextlost", onContextLost, false);
        canvas.removeEventListener("webglcontextrestored", onContextRestored, false);
      }
      try {
        if (litBuf) gl.deleteBuffer(litBuf);
        if (texBuf) gl.deleteBuffer(texBuf);
        if (shBuf) gl.deleteBuffer(shBuf);
        if (fxAlphaBuf) gl.deleteBuffer(fxAlphaBuf);
        if (fxAddBuf) gl.deleteBuffer(fxAddBuf);
        if (aqBuf) gl.deleteBuffer(aqBuf);
        if (boardTex) gl.deleteTexture(boardTex);
        if (wingTex) gl.deleteTexture(wingTex);
        if (scaleTex) gl.deleteTexture(scaleTex);
        if (filletTex) gl.deleteTexture(filletTex);
        if (tileTex) gl.deleteTexture(tileTex);
        if (bubbleTex) gl.deleteTexture(bubbleTex);
        if (texProg) gl.deleteProgram(texProg);
        if (litProg) gl.deleteProgram(litProg);
        if (shProg) gl.deleteProgram(shProg);
        if (fxProg) gl.deleteProgram(fxProg);
        if (aqProg) gl.deleteProgram(aqProg);
      } catch (e) {}
    }

    return {
      isWebGL: function () { return true; },
      getCanvas: function () { return canvas; },
      getDrawCalls: function () { return drawCalls; },
      resize: resize,
      render: render,
      renderSanctuary: renderSanctuaryInternal,
      scatterSanctuaryScallions: scatterSanctuaryScallionsInternal,
      screenToBoard: screenToBoard,
      boardToScreen: boardToScreen,
      triggerFx: function (ev) { particles.handleFxEvent(ev); },
      resetBoardMarks: function () {
        if (bank.boardGouge) bank.boardGouge.getContext("2d").clearRect(0, 0, 1024, 1024);
        bank.drawnGougeCount = 0;
        bank.boardDirty = true;
        particles.reset();
      },
      dispose: dispose
    };
  }

  /* ============================================================================
   * Gourmet 2.5D PBR Canvas2D Fallback Backend (High-Craft Fibrous Wood & Silhouettes!)
   * ============================================================================ */
  function createCanvas2DBackend(canvas, bank, particles) {
    var ctx = canvas ? canvas.getContext("2d") : null;
    var cssW = 390, cssH = 844, dpr = 1;
    var safeInsets = { top: 0, bottom: 0, left: 0, right: 0 };
    var timeAcc = 0;
    var originX = 195, originY = 422, scalePx = 0.8;

    function updateLayout() {
      var usableW = Math.max(120, cssW - (safeInsets.left || 0) - (safeInsets.right || 0));
      var usableH = Math.max(160, cssH - (safeInsets.top || 0) - (safeInsets.bottom || 0));
      scalePx = Math.min(usableW / BOARD_W, usableH / BOARD_H);
      originX = (safeInsets.left || 0) + usableW * 0.5;
      originY = (safeInsets.top || 0) + usableH * 0.5;
    }

    function boardToScreen(bx, by, bz) {
      var elev = (bz || 0) * scalePx * 0.55;
      return {
        x: originX + (bx || 0) * scalePx,
        y: originY + (by || 0) * scalePx - elev,
        visible: true,
        scale: scalePx
      };
    }

    function screenToBoard(clientX, clientY) {
      var rect = (canvas && canvas.getBoundingClientRect) ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: cssW, height: cssH };
      var lx = clientX - rect.left;
      var ly = clientY - rect.top;
      var bx = (lx - originX) / Math.max(0.001, scalePx);
      var by = (ly - originY) / Math.max(0.001, scalePx);
      return {
        x: bx,
        y: by,
        inBoard: Math.abs(bx) <= BOARD_W * 0.5 && Math.abs(by) <= BOARD_H * 0.5
      };
    }

    function drawSoftShadow(sx, sy, rx, ry, rot, alpha) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(rot || 0);
      var r = Math.max(4, Math.max(rx, ry));
      ctx.scale(rx / r, ry / r);
      var sg = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r);
      sg.addColorStop(0, "rgba(24,10,3," + alpha.toFixed(3) + ")");
      sg.addColorStop(1, "rgba(24,10,3,0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TWO_PI);
      ctx.fill();
      ctx.restore();
    }

    function drawFish2D(fish, t) {
      var pal = resolveFishPalette(fish);
      var sc = (fish.scale || 1.0) * scalePx;
      var elev = Math.max(0, fish.z || 0);
      var p = boardToScreen(fish.x || 0, fish.y || 0, elev);
      var g = boardToScreen(fish.x || 0, fish.y || 0, 0);
      var yaw = fish.angle || 0;
      var isDance = fish.state === "taunt_dance" || fish.prop === "flamenco";
      var isPuffed = !!(fish.puffed || fish.state === "puffed");
      var dancePhase = fish.dancePhase !== undefined ? fish.dancePhase : t * 8.2;
      var len = pal.len * 100 * sc;
      var radY = pal.radY * 100 * sc * (isPuffed ? 1.48 : 1.0);

      drawSoftShadow(g.x + (10 + elev * 0.25) * sc, g.y + (14 + elev * 0.25) * sc,
        len * 0.48, radY * 0.84, yaw, clamp((fish.isDecoy ? 0.14 : 0.36) / (1 + elev * 0.01), 0.06, 0.38));

      ctx.save();
      ctx.translate(p.x, p.y - (isDance ? Math.abs(Math.sin(dancePhase)) * 14 * sc : 0));
      ctx.rotate(yaw + (isDance ? Math.sin(dancePhase) * 0.22 : 0));
      if (fish.isDecoy) ctx.globalAlpha = 0.55;

      var tailWag = Math.sin(t * 10.0) * 9 * sc;
      ctx.fillStyle = rgbCss(pal.fin, 0.92);
      ctx.beginPath();
      ctx.moveTo(-len * 0.44, 0);
      ctx.quadraticCurveTo(-len * 0.62, -radY * 0.45, -len * 0.78, -radY * 0.98 + tailWag);
      ctx.quadraticCurveTo(-len * 0.62, tailWag * 0.4, -len * 0.58, tailWag * 0.4);
      ctx.quadraticCurveTo(-len * 0.62, radY * 0.45, -len * 0.78, radY * 0.98 + tailWag);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(-len * 0.24, -radY * 0.66);
      ctx.quadraticCurveTo(0, -radY * 1.38, len * 0.20, -radY * 0.68);
      ctx.closePath();
      ctx.fill();

      var bg = ctx.createLinearGradient(0, -radY, 0, radY);
      if (pal.pattern === "rainbow") {
        bg.addColorStop(0, "#1ee0cc");
        bg.addColorStop(0.35, "#5ce64a");
        bg.addColorStop(0.65, "#d848e0");
        bg.addColorStop(1, "#eef8f4");
      } else {
        bg.addColorStop(0, rgbCss(pal.back));
        bg.addColorStop(0.45, rgbCss(pal.flank));
        bg.addColorStop(1, rgbCss(pal.belly));
      }
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(len * 0.52, 0);
      ctx.bezierCurveTo(len * 0.34, -radY * 1.02, -len * 0.14, -radY * 0.94, -len * 0.48, -radY * 0.18);
      ctx.lineTo(-len * 0.48, radY * 0.18);
      ctx.bezierCurveTo(-len * 0.14, radY * 0.94, len * 0.34, radY * 1.02, len * 0.52, 0);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "rgba(255,255,255,0.28)";
      ctx.beginPath();
      ctx.ellipse(len * 0.06, -radY * 0.32, len * 0.32, radY * 0.14, -0.05, 0, TWO_PI);
      ctx.fill();

      /* Recessed glossy eye */
      var ex = len * 0.28, ey = -radY * 0.18, er = 8.5 * sc;
      ctx.fillStyle = "#24323c";
      ctx.beginPath(); ctx.arc(ex, ey, er * 1.15, 0, TWO_PI); ctx.fill();
      ctx.fillStyle = fish.expression === "panic" ? "#ffffff" : rgbCss(pal.iris);
      ctx.beginPath(); ctx.arc(ex, ey, er, 0, TWO_PI); ctx.fill();
      ctx.fillStyle = "#0e1014";
      ctx.beginPath(); ctx.arc(ex + 1.8 * sc, ey, er * 0.58, 0, TWO_PI); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ex - 2 * sc, ey - 2.2 * sc, er * 0.24, 0, TWO_PI); ctx.fill();

      var prop = fish.prop || (isDance ? "flamenco" : "");
      if (prop === "flamenco") {
        /* Smooth curved scalloped ruffled flamenco skirt */
        ctx.fillStyle = "#dc1636";
        ctx.beginPath();
        ctx.moveTo(-len * 0.04, -radY * 0.82);
        ctx.quadraticCurveTo(-len * 0.24, -radY * 1.48, -len * 0.44, -radY * 1.56);
        for (var rf = -3; rf <= 3; rf++) {
          ctx.quadraticCurveTo(-len * (0.50 + (rf % 2) * 0.05), radY * (rf / 3.0) * 1.45, -len * 0.44, radY * ((rf + 0.5) / 3.2) * 1.52);
        }
        ctx.lineTo(-len * 0.04, radY * 0.82);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#ffe066";
        ctx.lineWidth = 3.5 * sc;
        ctx.stroke();

        /* Smooth 5-petal brow flower cleanly above forehead */
        var fx = len * 0.18, fy = -radY * 0.92;
        ctx.fillStyle = "#f21836";
        for (var fp = 0; fp < 5; fp++) {
          var fa = (fp / 5) * TWO_PI + t;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(fa) * 8 * sc, fy + Math.sin(fa) * 8 * sc, 6.5 * sc, 0, TWO_PI);
          ctx.fill();
        }
        ctx.fillStyle = "#ffde28";
        ctx.beginPath(); ctx.arc(fx, fy, 5.5 * sc, 0, TWO_PI); ctx.fill();
      }
      ctx.restore();

      var speech = resolveFishSpeech(fish);
      if (speech && !fish.isDecoy && bank.bubbleCanvas) {
        paintSpeechBubble(bank, speech, isDance);
        var b2w = 204 * scalePx, b2h = 50 * scalePx;
        var b2x = clamp(p.x - b2w * 0.5, 10, Math.max(10, cssW - b2w - 10));
        var b2y = clamp(p.y - radY - 82 * scalePx, (safeInsets.top || 0) + 52, Math.max(52, cssH - (safeInsets.bottom || 0) - b2h - 24));
        ctx.drawImage(bank.bubbleCanvas, b2x, b2y, b2w, b2h);
      }
    }

    function drawCleaver2D(cleaver, knifeId, anyDancing) {
      if (!cleaver) return;
      var st = KNIFE_STYLES[cleaver.knifeId || knifeId] || KNIFE_STYLES.iron_cleaver;
      var elev = cleaver.z !== undefined ? cleaver.z : 105;
      var p = boardToScreen(cleaver.x || 0, cleaver.y || 0, elev * 0.58);
      var ground = boardToScreen(cleaver.x || 0, cleaver.y || 0, 0);
      var ang = cleaver.angle !== undefined ? cleaver.angle : PI * 0.5;
      var sc = scalePx;

      drawSoftShadow(ground.x + (12 + elev * 0.22) * sc, ground.y + (16 + elev * 0.22) * sc,
        (24 + elev * 0.22) * sc, st.len * 68 * sc, ang - PI * 0.5, clamp(0.46 / (1 + elev * 0.008), 0.10, 0.48));

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(ang - PI * 0.5);
      var bw = 24 * sc, bh = st.len * 76 * sc;
      var bg = ctx.createLinearGradient(-bw * 0.5, 0, bw * 0.5, 0);
      bg.addColorStop(0, rgbCss(st.spine));
      bg.addColorStop(0.55, rgbCss(st.blade));
      bg.addColorStop(1, rgbCss(st.edge));
      ctx.fillStyle = bg;
      ctx.fillRect(-bw * 0.5, -bh * 0.72, bw, bh);
      ctx.fillStyle = rgbCss(st.bolster);
      ctx.fillRect(-10 * sc, bh * 0.26, 20 * sc, 10 * sc);
      ctx.fillStyle = rgbCss(st.handle);
      ctx.fillRect(-11 * sc, bh * 0.36, 22 * sc, 62 * sc);
      ctx.restore();

      if (cleaver.isSleeping && !anyDancing && bank.bubbleCanvas) {
        paintSpeechBubble(bank, cleaver.sleepText || "Zzz...", false);
        ctx.drawImage(bank.bubbleCanvas, p.x - 10 * sc, p.y - 84 * sc, 146 * sc, 36 * sc);
      }
    }

    var sanc2dScallions = [];
    function scatterSanctuaryScallions2D(bx, by, count) {
      var n = count || 20;
      var cx = (bx !== undefined && bx !== null) ? (originX + bx * scalePx) : (cssW * 0.5);
      var cy = (by !== undefined && by !== null) ? (originY + by * scalePx) : (cssH * 0.45);
      for (var i = 0; i < n; i++) {
        var a = Math.random() * TWO_PI, d = Math.random() * Math.min(cssW, cssH) * 0.30;
        if (sanc2dScallions.length >= 60) sanc2dScallions.shift();
        sanc2dScallions.push({ x: cx + Math.cos(a) * d, y: cy + Math.sin(a) * d, r: 5 + Math.random() * 4, ph: Math.random() * TWO_PI, ttl: 12 });
      }
    }

    function renderSanctuary2D(tamedList, t) {
      if (!ctx) return;
      timeAcc = t !== undefined ? t : timeAcc + 0.016;
      ctx.save();
      ctx.scale(dpr, dpr);
      var wg = ctx.createLinearGradient(0, 0, 0, cssH);
      wg.addColorStop(0, "#248688");
      wg.addColorStop(0.55, "#0f4e56");
      wg.addColorStop(0.84, "#092f38");
      wg.addColorStop(1, "#3d3c28");
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, cssW, cssH);

      /* Swaying emerald kelp along bottom */
      for (var w = 0; w < 10; w++) {
        var wx0 = (w + 0.5) / 10 * cssW;
        var sway = Math.sin(timeAcc * 1.6 + w) * 18;
        ctx.strokeStyle = "rgba(48,176,94,0.62)";
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(wx0, cssH);
        ctx.quadraticCurveTo(wx0 + sway, cssH * 0.85, wx0 + sway * 1.4, cssH * 0.72);
        ctx.stroke();
      }
      /* Glass tank rim & bubbles */
      ctx.strokeStyle = "rgba(150,238,242,0.38)";
      ctx.lineWidth = 4;
      ctx.strokeRect(4, 4, cssW - 8, cssH - 8);
      for (var b = 0; b < 22; b++) {
        var prog = ((timeAcc * 0.24 + b * 0.15) % 1);
        ctx.strokeStyle = "rgba(198,248,255,0.52)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc((b + 0.5) / 22 * cssW + Math.sin(timeAcc * 2 + b) * 16, cssH * (1 - prog), 3.5 + (b % 4) * 2.2, 0, TWO_PI);
        ctx.stroke();
      }
      /* Floating chopped scallions */
      for (var s2 = sanc2dScallions.length - 1; s2 >= 0; s2--) {
        var sf2 = sanc2dScallions[s2];
        sf2.ttl -= 0.016;
        if (sf2.ttl <= 0) { sanc2dScallions.splice(s2, 1); continue; }
        var sy2 = sf2.y + Math.sin(timeAcc * 3.2 + sf2.ph) * 4;
        ctx.strokeStyle = "#2ecc40";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(sf2.x, sy2, sf2.r, 0, TWO_PI);
        ctx.stroke();
        ctx.strokeStyle = "#eefad6";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(sf2.x, sy2, sf2.r * 0.55, 0, TWO_PI);
        ctx.stroke();
      }
      var list = (tamedList && tamedList.length) ? tamedList : [{ stageIndex: 0 }, { stageIndex: 4, prop: "flamenco" }, { stageIndex: 11 }];
      var maxShow = Math.min(list.length, 6);
      for (var i = 0; i < maxShow; i++) {
        var entry = typeof list[i] === "number" ? { stageIndex: list[i] } : list[i];
        var laneY = ((i + 0.5) / maxShow - 0.5) * 440;
        var dir = i % 2 === 0 ? 1 : -1;
        var ph = timeAcc * (0.55 + (i % 3) * 0.12) * dir + i * 1.7;
        drawFish2D({
          stageIndex: entry.stageIndex !== undefined ? entry.stageIndex : i,
          colorTheme: entry.colorTheme || entry.id,
          x: Math.sin(ph) * 145,
          y: laneY + Math.cos(ph * 1.5) * 22,
          angle: Math.atan2(-Math.sin(ph * 1.5) * 33 * dir, Math.cos(ph) * 145 * dir),
          scale: 0.74,
          state: "tamed",
          expression: "happy",
          prop: entry.prop || (entry.stageIndex === 4 ? "flamenco" : "")
        }, timeAcc);
      }
      ctx.restore();
    }

    function render(simState, dt, uiMode) {
      if (!ctx) return;
      var stepDt = Math.min(dt !== undefined ? dt : 0.016, 0.05);
      timeAcc += stepDt;
      var mode = uiMode || (simState && simState.phase === "sanctuary" ? "sanctuary" : "play");
      if (mode === "sanctuary") {
        renderSanctuary2D((simState && (simState.tamedList || simState.tamedFishes)) || [], timeAcc);
        return;
      }

      var state = simState || {};
      var boardId = state.boardId || "camphor_wood";
      particles.step(stepDt, state);
      updateBoardLiveCanvas(bank, boardId, state.gouges, state.stains, state.gougeVersion, state.stainVersion);

      ctx.save();
      ctx.scale(dpr, dpr);

      /* Full-bleed wood counter wings in landscape; subtle slate tiles in portrait */
      ctx.fillStyle = "#526b6d";
      ctx.fillRect(0, 0, cssW, cssH);
      var bw = BOARD_W * scalePx, bh = BOARD_H * scalePx;
      if (cssW > bw && bank.boardWing) {
        ctx.drawImage(bank.boardWing, 0, originY - bh * 0.5, originX - bw * 0.5 + 2, bh);
        ctx.drawImage(bank.boardWing, originX + bw * 0.5 - 2, originY - bh * 0.5, cssW - (originX + bw * 0.5) + 2, bh);
      }

      var sh = state.shakeAmp !== undefined ? state.shakeAmp : (state.shake || 0);
      if (sh > 0.1) {
        var shA = state.shakeAngle !== undefined ? state.shakeAngle : timeAcc * 60;
        ctx.translate(Math.cos(shA) * sh, Math.sin(shA) * sh);
      }

      if (bank.boardLive) {
        ctx.drawImage(bank.boardLive, originX - bw * 0.5, originY - bh * 0.5, bw, bh);
      }

      var lx = originX + Math.sin(timeAcc * 0.68) * 40 * scalePx - 36 * scalePx;
      var ly = originY + Math.cos(timeAcc * 0.52) * 32 * scalePx - 52 * scalePx;
      var lampG = ctx.createRadialGradient(lx, ly, 20 * scalePx, lx, ly, Math.max(cssW, bh) * 0.72);
      lampG.addColorStop(0, "rgba(255,232,174,0.16)");
      lampG.addColorStop(0.62, "rgba(255,196,120,0.03)");
      lampG.addColorStop(1, "rgba(24,10,4,0.34)");
      ctx.fillStyle = lampG;
      ctx.fillRect(0, originY - bh * 0.5, cssW, bh);

      var ings = state.ingredients || [];
      for (var ii = 0; ii < ings.length; ii++) {
        var ig = ings[ii];
        if (!ig || ig.intact === false || ig.sliced === true) continue;
        var ip = boardToScreen(ig.x, ig.y, ig.z);
        var ir = (ig.size || ig.r || 24) * scalePx * 0.72;
        ctx.fillStyle = ig.type === "chili" ? "#e41e14" : (ig.type === "lemon" ? "#f8de22" : (ig.type === "scallion" ? "#2fb228" : (ig.type === "ice" ? "#98e8ff" : (ig.type === "salt" ? "#f8f9fc" : "#f0e4ce"))));
        ctx.beginPath(); ctx.arc(ip.x, ip.y, ir, 0, TWO_PI); ctx.fill();
      }

      var fishes = [];
      if (state.fishes && state.fishes.length) {
        for (var f0 = 0; f0 < state.fishes.length; f0++) fishes.push(state.fishes[f0]);
      } else if (state.fish) {
        fishes.push(state.fish);
      }
      if (state.extraFishes && state.extraFishes.length) {
        for (var ef = 0; ef < state.extraFishes.length; ef++) fishes.push(state.extraFishes[ef]);
      }
      var anyDancing = false;
      for (var fi = 0; fi < fishes.length; fi++) {
        var fm2 = fishes[fi];
        if (!fm2) continue;
        if (fm2.state === "taunt_dance" || fm2.prop === "flamenco") anyDancing = true;
        if (fm2.clones && fm2.clones.length) {
          for (var c2 = 0; c2 < fm2.clones.length; c2++) {
            var cc = fm2.clones[c2];
            if (cc) drawFish2D({ stageId: fm2.stageId, stageIndex: fm2.stageIndex, x: cc.x, y: cc.y, angle: cc.angle, scale: fm2.scale || 1.0, prop: fm2.prop, isDecoy: true }, timeAcc);
          }
        }
        if (fm2.state !== "sliced") drawFish2D(fm2, timeAcc);
      }

      var fillets = state.fillets || [];
      for (var fli = 0; fli < fillets.length; fli++) {
        var fl = fillets[fli];
        var fp = boardToScreen(fl.x, fl.y, fl.z);
        var fr = Math.max(12, (fl.radius || 28)) * scalePx;
        if (bank.filletCanvas) ctx.drawImage(bank.filletCanvas, fp.x - fr, fp.y - fr, fr * 2, fr * 2);
      }

      drawCleaver2D(state.cleaver, state.knifeId || "iron_cleaver", anyDancing);

      var pItems = particles.items;
      for (var pi = 0; pi < MAX_PARTICLES; pi++) {
        var pt = pItems[pi];
        if (!pt.active) continue;
        var pp = boardToScreen(pt.x / WORLD_SCALE, pt.z / WORLD_SCALE, pt.y / WORLD_SCALE);
        var lifeT = clamp(pt.life / pt.maxLife, 0, 1);
        ctx.fillStyle = rgbCss([pt.r, pt.g, pt.b], lifeT * pt.a);
        ctx.beginPath(); ctx.arc(pp.x, pp.y, Math.max(2, pt.size * 65 * scalePx), 0, TWO_PI); ctx.fill();
      }
      ctx.restore();
    }

    function resize(w, h, dprOpt, insets) {
      cssW = Math.max(1, w || (canvas ? canvas.clientWidth : 390) || 390);
      cssH = Math.max(1, h || (canvas ? canvas.clientHeight : 844) || 844);
      dpr = Math.min(dprOpt !== undefined ? dprOpt : (typeof window !== "undefined" ? (window.devicePixelRatio || 1) : 1), 2);
      if (insets) {
        safeInsets.top = insets.top || 0;
        safeInsets.bottom = insets.bottom || 0;
        safeInsets.left = insets.left || 0;
        safeInsets.right = insets.right || 0;
      }
      if (canvas) {
        canvas.width = Math.max(1, Math.floor(cssW * dpr));
        canvas.height = Math.max(1, Math.floor(cssH * dpr));
      }
      updateLayout();
    }

    return {
      isWebGL: function () { return false; },
      getCanvas: function () { return canvas; },
      getDrawCalls: function () { return 1; },
      resize: resize,
      render: render,
      renderSanctuary: renderSanctuary2D,
      scatterSanctuaryScallions: scatterSanctuaryScallions2D,
      screenToBoard: screenToBoard,
      boardToScreen: boardToScreen,
      triggerFx: function (ev) { particles.handleFxEvent(ev); },
      resetBoardMarks: function () {
        if (bank.boardGouge) bank.boardGouge.getContext("2d").clearRect(0, 0, 1024, 1024);
        bank.drawnGougeCount = 0;
        bank.boardDirty = true;
        particles.reset();
      },
      dispose: function () {}
    };
  }

  /* ============================================================================
   * Hero Preview Snapshot Generator (for Store Icons / Covers / Title Framing)
   * ============================================================================ */
  function buildPreviewState(opts) {
    var o = opts || {};
    var preset = o.preset || "hero_dance";
    var fishStage = o.stageIndex !== undefined ? o.stageIndex : (preset === "hero_dance" ? 4 : 0);
    var prop = o.prop !== undefined ? o.prop : (preset === "hero_dance" ? "flamenco" : "");
    return {
      boardW: BOARD_W,
      boardH: BOARD_H,
      boardId: o.boardId || "camphor_wood",
      knifeId: o.knifeId || "iron_cleaver",
      phase: o.phase || "play",
      time: o.time || 1.4,
      shakeAmp: 0,
      gouges: [
        { id: 1, x: -95, y: 120, angle: 1.54, len: 110, depth: 0.9, width: 3.4 },
        { id: 2, x: -62, y: 145, angle: 1.60, len: 130, depth: 0.95, width: 3.6 },
        { id: 3, x: -28, y: 132, angle: 1.50, len: 95, depth: 0.8, width: 3.0 },
        { id: 4, x: 48, y: 155, angle: 1.58, len: 120, depth: 0.85, width: 3.2 }
      ],
      stains: [
        { id: 1, type: "salt", x: 115, y: 85, r: 42, ttl: 10, maxTtl: 10, strength: 0.9 },
        { id: 2, type: "chili", x: -135, y: -140, r: 38, ttl: 10, maxTtl: 10, strength: 0.65 }
      ],
      fishes: [{
        stageIndex: fishStage,
        x: o.fishX !== undefined ? o.fishX : -12,
        y: o.fishY !== undefined ? o.fishY : 12,
        z: o.fishZ !== undefined ? o.fishZ : 14,
        pitch: o.fishPitch !== undefined ? o.fishPitch : 0.14,
        roll: o.fishRoll !== undefined ? o.fishRoll : 0.12,
        angle: o.fishAngle !== undefined ? o.fishAngle : -0.22,
        scale: o.fishScale || 1.10,
        state: prop === "flamenco" ? "taunt_dance" : "swim",
        expression: prop === "flamenco" ? "dance" : "smug",
        prop: prop,
        dancePhase: 0.8,
        speechText: o.speechText !== undefined ? o.speechText : (prop === "flamenco" ? "Music! ♪" : "")
      }],
      fillets: o.fillets || [],
      ingredients: [
        { id: 1, type: "scallion", x: -145, y: 205, z: 0, rot: 0.18, size: 24, intact: true },
        { id: 2, type: "chili", x: 148, y: 175, z: 0, rot: -0.45, size: 24, intact: true },
        { id: 3, type: "garlic", x: -148, y: -195, z: 0, rot: 0.4, size: 24, intact: true },
        { id: 4, type: "tomato", x: 112, y: -210, z: 0, rot: 0.1, size: 24, intact: true }
      ],
      ingPieces: [
        { type: "scallion", x: -85, y: 235, z: 0, rot: 0, size: 16, half: 0 },
        { type: "scallion", x: -60, y: 250, z: 0, rot: 0, size: 16, half: 1 }
      ],
      cleaver: {
        x: o.cleaverX !== undefined ? o.cleaverX : 86,
        y: o.cleaverY !== undefined ? o.cleaverY : -14,
        z: o.cleaverZ !== undefined ? o.cleaverZ : 74,
        angle: o.cleaverAngle !== undefined ? o.cleaverAngle : 1.52,
        pitch: 0,
        roll: o.cleaverRoll !== undefined ? o.cleaverRoll : 0.34,
        isSleeping: false
      }
    };
  }

  /* ============================================================================
   * Public Factory & Singleton Facade
   * ============================================================================ */
  function createInstance(canvas, opts) {
    var o = opts || {};
    var bank = createSurfaceBank();
    var particles = createParticlePool();
    var backend = null;

    if (canvas && !o.force2D) {
      var gl = null;
      try {
        var attrs = { antialias: true, preserveDrawingBuffer: true, alpha: false, depth: true };
        gl = canvas.getContext("webgl", attrs) || canvas.getContext("experimental-webgl", attrs);
      } catch (e) {
        gl = null;
      }
      if (gl) {
        backend = createWebGLBackend(canvas, gl, bank, particles);
      }
    }
    if (!backend) {
      backend = createCanvas2DBackend(canvas, bank, particles);
    }

    if (o.width && o.height) {
      backend.resize(o.width, o.height, o.dpr, o.safeInsets);
    } else if (canvas) {
      backend.resize(canvas.clientWidth || canvas.width || 390, canvas.clientHeight || canvas.height || 844, o.dpr, o.safeInsets);
    }

    backend.renderPreviewSnapshot = function (snapOpts) {
      var st = buildPreviewState(snapOpts);
      backend.render(st, 0.016, "play");
      return canvas;
    };

    return backend;
  }

  var activeInst = null;

  var DFCRenderer3D = {
    BOARD_W: BOARD_W,
    BOARD_H: BOARD_H,
    FISH_PALETTES: FISH_PALETTES,
    KNIFE_STYLES: KNIFE_STYLES,
    create: createInstance,
    init: function (canvas, opts) {
      if (activeInst && activeInst.dispose) activeInst.dispose();
      activeInst = createInstance(canvas, opts);
      return activeInst;
    },
    resize: function (w, h, dpr, safeInsets) {
      if (activeInst) activeInst.resize(w, h, dpr, safeInsets);
    },
    screenToBoard: function (clientX, clientY) {
      return activeInst ? activeInst.screenToBoard(clientX, clientY) : { x: 0, y: 0, inBoard: false };
    },
    boardToScreen: function (bx, by, bz) {
      return activeInst ? activeInst.boardToScreen(bx, by, bz) : { x: 0, y: 0, visible: false, scale: 1 };
    },
    render: function (simState, dt, uiMode) {
      if (activeInst) activeInst.render(simState, dt, uiMode);
    },
    renderSanctuary: function (tamedList, time) {
      if (activeInst) activeInst.renderSanctuary(tamedList, time);
    },
    scatterSanctuaryScallions: function (bx, by, count) {
      if (activeInst && activeInst.scatterSanctuaryScallions) activeInst.scatterSanctuaryScallions(bx, by, count);
    },
    renderPreviewSnapshot: function (opts) {
      if (opts && opts.canvas) {
        var tmp = createInstance(opts.canvas, opts);
        tmp.renderPreviewSnapshot(opts);
        return opts.canvas;
      }
      return activeInst ? activeInst.renderPreviewSnapshot(opts) : null;
    },
    triggerFx: function (ev) {
      if (activeInst) activeInst.triggerFx(ev);
    },
    resetBoardMarks: function () {
      if (activeInst) activeInst.resetBoardMarks();
    },
    isWebGL: function () {
      return activeInst ? activeInst.isWebGL() : false;
    },
    getDrawCalls: function () {
      return activeInst ? activeInst.getDrawCalls() : 0;
    },
    dispose: function () {
      if (activeInst && activeInst.dispose) activeInst.dispose();
      activeInst = null;
    }
  };

  if (typeof global !== "undefined") global.DFCRenderer3D = DFCRenderer3D;
  if (typeof window !== "undefined") window.DFCRenderer3D = DFCRenderer3D;
  if (typeof module !== "undefined" && module.exports) module.exports = DFCRenderer3D;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));

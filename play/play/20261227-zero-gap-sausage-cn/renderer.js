/*
 * Zero-Gap Sausage (Sausage Zero Tolerance) - 2.5D Gourmet Studio Canvas2D Renderer
 * Pure ES5 classic script (Chrome 61+ / iOS Safari 12+ / XHS / Douyin / Bilibili safe).
 * Exposes window.ZGRenderer (and module.exports for Node syntax/unit checks).
 */
(function (root) {
  'use strict';

  var WORLD_W = 480;
  var WORLD_H = 540;
  var DEFAULT_PAN_X = 78;
  var DEFAULT_PAN_Y = 318;
  var PI = Math.PI;
  var TAU = Math.PI * 2;

  /* ---------------- Small Math & Drawing Helpers ---------------- */

  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    var u = 1 - clamp(t, 0, 1);
    return 1 - u * u * u;
  }

  function easeOutBack(t) {
    var c1 = 1.70158;
    var c3 = c1 + 1;
    var x = clamp(t, 0, 1) - 1;
    return 1 + c3 * x * x * x + c1 * x * x;
  }

  function mixRgb(c1, c2, t) {
    var k = clamp(t, 0, 1);
    var r = Math.round(lerp(c1[0], c2[0], k));
    var g = Math.round(lerp(c1[1], c2[1], k));
    var b = Math.round(lerp(c1[2], c2[2], k));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function rgbaStr(c, a) {
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a.toFixed(3) + ')';
  }

  function seededRand(seed) {
    var x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 0, Math.abs(w) * 0.5, Math.abs(h) * 0.5);
    if (rad < 0) rad = 0;
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.lineTo(x + w - rad, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
    ctx.lineTo(x + w, y + h - rad);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
    ctx.lineTo(x + rad, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
    ctx.lineTo(x, y + rad);
    ctx.quadraticCurveTo(x, y, x + rad, y);
    ctx.closePath();
  }

  function drawSoftShadow(ctx, x, y, rx, ry, alpha, rot) {
    if (rx <= 0.5 || ry <= 0.5) return;
    var a = alpha === undefined ? 0.28 : alpha;
    ctx.save();
    ctx.translate(x, y);
    if (rot) ctx.rotate(rot);
    ctx.fillStyle = 'rgba(28,14,7,' + (a * 0.22).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 1.32, ry * 1.32, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(28,14,7,' + (a * 0.36).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 1.04, ry * 1.04, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(22,10,5,' + (a * 0.52).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.72, ry * 0.72, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function zeroAlphaRgba(rgbaColor) {
    var m = /^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(String(rgbaColor || ''));
    return m ? ('rgba(' + m[1] + ',' + m[2] + ',' + m[3] + ',0)') : 'rgba(255,220,160,0)';
  }

  function drawGlowHalo(ctx, x, y, r, innerRgba, outerRgba, useLighter) {
    if (r <= 1) return;
    ctx.save();
    if (useLighter) ctx.globalCompositeOperation = 'lighter';
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, innerRgba);
    g.addColorStop(0.55, outerRgba);
    g.addColorStop(1, zeroAlphaRgba(outerRgba || innerRgba));
    ctx.fillStyle = '#000000'; ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---------------- Locale-Pure String Lookup (zero literal CJK in this file; en/ copy stays 100% ASCII-safe) ---------------- */

  function detectLang(explicitLang) {
    if (explicitLang) return explicitLang === 'en' ? 'en' : 'cn';
    if (typeof document !== 'undefined' && document.documentElement && document.documentElement.lang) {
      return (String(document.documentElement.lang).toLowerCase().indexOf('en') === 0) ? 'en' : 'cn';
    }
    return 'cn';
  }

  function lookupString(path) {
    var data = (typeof root !== 'undefined' && root && root.ZGData) ? root.ZGData : null;
    if (!data || !data.STRINGS) return null;
    var parts = path.split('.');
    var cur = data.STRINGS;
    for (var i = 0; i < parts.length; i++) {
      if (cur === null || cur === undefined || typeof cur !== 'object') return null;
      cur = cur[parts[i]];
    }
    return (typeof cur === 'string' && cur.length) ? cur : null;
  }

  /* CN fallbacks are \u-escaped so the source file carries zero CJK glyphs */
  var FALLBACK = {
    en: {
      nearMissFmt: '{mm}mm OFF!',
      appTitle: 'Sausage Zero Tolerance',
      artTitle: 'Zero-Gap Masterpiece',
      attempt: 'Attempt #4.9999',
      heatGrade: 'GOLDEN CRISPY \u00b7 S',
      roast: 'Michelin inspectors are speechless.',
      michelin: 'MICHELIN'
    },
    cn: {
      nearMissFmt: '\u5dee {mm}mm\uff01',
      appTitle: '\u300a\u8fd9\u6839\u80a0\u4e0d\u5bf9\u52b2\uff1a\u96f6\u5de5\u5dee\u5927\u53a8\u300b',
      artTitle: '\u300a\u96f6\u5de5\u5dee\u9986\u85cf\u540d\u4f5c\u300b',
      attempt: '\u7b2c 4.9999 \u628a',
      heatGrade: '\u91d1\u9ec4\u8106\u58f3 \u00b7 S\u7ea7\u706b\u5019',
      roast: '\u7c73\u5176\u6797\u5bc6\u63a2\u8fde\u591c\u628a\u5361\u5c3a\u6536\u8fdb\u4e86\u516c\u6587\u5305\u3002',
      michelin: '\u7c73\u5176\u6797'
    }
  };

  function L(lang, key, stringsPath) {
    var fromData = stringsPath ? lookupString(stringsPath) : null;
    if (fromData) return fromData;
    var table = FALLBACK[lang === 'en' ? 'en' : 'cn'];
    return table[key] || '';
  }

  function normalizeChapter(ch, levelId, levelDef) {
    if (levelDef) {
      if (typeof levelDef.chapterIndex === 'number' && levelDef.chapterIndex >= 0 && levelDef.chapterIndex <= 5) {
        return Math.floor(levelDef.chapterIndex) + 1;
      }
      if (levelDef.chapterId) ch = levelDef.chapterId;
    }
    if (ch === 'omega' || ch === 'hell' || ch === 'ch6' || ch === 'ch\u03a9' || ch === '\u03a9' || ch === 6) return 6;
    if (typeof ch === 'string' && ch.indexOf('ch') === 0) {
      var parsed = parseInt(ch.slice(2), 10);
      if (parsed >= 1 && parsed <= 6) return parsed;
    }
    if (typeof ch === 'number' && ch >= 1 && ch <= 6) return Math.floor(ch);
    if (typeof levelId === 'number') {
      if (levelId > 60) return 6;
      if (levelId > 48) return 5;
      if (levelId > 36) return 4;
      if (levelId > 24) return 3;
      if (levelId > 12) return 2;
    }
    return 1;
  }

  function isLivingArtType(artType) {
    if (!artType) return false;
    var map = {
      golden_retriever: 1,
      mallard_duck: 1,
      bald_boss: 1,
      orange_cat: 1,
      sneezing_grandpa: 1,
      yawning_hippo: 1,
      hanging_sloth: 1,
      shiba_head: 1,
      wobbly_penguin: 1,
      giraffe_horns: 1,
      lucky_cat_arm: 1,
      alien_antenna: 1,
      astronaut_helmet: 1,
      venus_shoulder: 1,
      thinker_brow: 1,
      mona_frame_top: 1,
      office_cactus: 1,
      rover_mast: 1,
      hell_cactus_canyon: 1,
      hell_boss_ice_dome: 1,
      hell_duck_seesaw: 1
    };
    return !!map[artType];
  }

  /* ---------------- Dual-End Viewport Mapping ---------------- */

  function computeViewport(canvasW, canvasH, safeInsets, isDesktop) {
    var w = Math.max(1, canvasW || 480);
    var h = Math.max(1, canvasH || 540);
    var ins = safeInsets || {};
    var safeTop = Math.max(0, ins.top || 0);
    var safeBottom = Math.max(0, ins.bottom || 0);
    var safeLeft = Math.max(0, ins.left || 0);
    var safeRight = Math.max(0, ins.right || 0);
    var desktop = (isDesktop !== undefined && isDesktop !== null) ? !!isDesktop : (w > h * 1.12);
    var dpr = (typeof window !== 'undefined' && window.devicePixelRatio)
      ? Math.min(window.devicePixelRatio || 1, 2)
      : 1;

    var availW = Math.max(120, w - safeLeft - safeRight);
    var availH = Math.max(120, h - safeTop - safeBottom);

    var scale;
    var offsetX;
    var offsetY;

    if (desktop) {
      /* Landscape / desktop: fit vertical studio height with slight edge padding, extend rich studio wings */
      var padY = Math.min(18, availH * 0.025);
      scale = Math.min((availW - 24) / WORLD_W, (availH - padY * 2) / WORLD_H);
      offsetX = safeLeft + (availW - WORLD_W * scale) * 0.5;
      offsetY = safeTop + (availH - WORLD_H * scale) * 0.5;
    } else {
      /* Mobile portrait: fill horizontal playfield cleanly, keep inside safe area, extend wall/counter top+bottom */
      scale = Math.min(availW / WORLD_W, availH / WORLD_H);
      offsetX = safeLeft + (availW - WORLD_W * scale) * 0.5;
      /* Bias slightly toward lower-middle so top notch/HUD has generous breathing room */
      var extraY = availH - WORLD_H * scale;
      offsetY = safeTop + extraY * 0.52;
    }

    var invScale = 1 / (scale || 1);
    var visLeft = -offsetX * invScale;
    var visRight = (w - offsetX) * invScale;
    var visTop = -offsetY * invScale;
    var visBottom = (h - offsetY) * invScale;

    return {
      canvasW: w,
      canvasH: h,
      dpr: dpr,
      scale: scale,
      offsetX: offsetX,
      offsetY: offsetY,
      worldW: WORLD_W,
      worldH: WORLD_H,
      isDesktop: desktop,
      safeTop: safeTop,
      safeBottom: safeBottom,
      safeLeft: safeLeft,
      safeRight: safeRight,
      visibleWorldRect: {
        left: visLeft,
        right: visRight,
        top: visTop,
        bottom: visBottom
      },
      worldToScreen: function (wx, wy) {
        return { x: offsetX + wx * scale, y: offsetY + wy * scale };
      },
      screenToWorld: function (sx, sy) {
        return { x: (sx - offsetX) * invScale, y: (sy - offsetY) * invScale };
      }
    };
  }

  /* ---------------- 6 Chapter Studio Environment Backdrops ---------------- */

  var CHAPTER_THEMES = {
    1: {
      name: 'Midnight Alley Kitchen',
      wallTop: '#F7E0BC',
      wallMid: '#E6B985',
      wallBot: '#BD7B4A',
      counterTop: '#5E3823',
      counterBot: '#2F190E',
      spotColor: 'rgba(255,226,158,0.22)',
      spotZero: 'rgba(255,226,158,0)',
      moteColor: 'rgba(255,240,196,0.55)',
      accent: '#E89B3C'
    },
    2: {
      name: 'Cubicle Chaos',
      wallTop: '#E5EEF7',
      wallMid: '#C2D5E8',
      wallBot: '#8FA8C2',
      counterTop: '#C9A276',
      counterBot: '#8A6743',
      spotColor: 'rgba(235,248,255,0.24)',
      spotZero: 'rgba(235,248,255,0)',
      moteColor: 'rgba(255,255,255,0.45)',
      accent: '#4C8AC9'
    },
    3: {
      name: 'Sunlit Park Menagerie',
      wallTop: '#FDEAC2',
      wallMid: '#F5C98E',
      wallBot: '#94BA84',
      counterTop: '#A67950',
      counterBot: '#614127',
      spotColor: 'rgba(255,240,180,0.26)',
      spotZero: 'rgba(255,240,180,0)',
      moteColor: 'rgba(255,250,224,0.68)',
      accent: '#76B852'
    },
    4: {
      name: 'Rogue Louvre Wing',
      wallTop: '#6B2430',
      wallMid: '#491620',
      wallBot: '#290B12',
      counterTop: '#6A4426',
      counterBot: '#351F10',
      spotColor: 'rgba(255,223,145,0.25)',
      spotZero: 'rgba(255,223,145,0)',
      moteColor: 'rgba(255,226,150,0.60)',
      accent: '#E5BC5A'
    },
    5: {
      name: 'Zero-G Space Kitchen',
      wallTop: '#162344',
      wallMid: '#0F1832',
      wallBot: '#090F20',
      counterTop: '#334461',
      counterBot: '#1A2438',
      spotColor: 'rgba(130,222,255,0.20)',
      spotZero: 'rgba(130,222,255,0)',
      moteColor: 'rgba(195,238,255,0.70)',
      accent: '#56D4FF'
    },
    6: {
      name: 'Zero-Tolerance Hell',
      wallTop: '#241D1A',
      wallMid: '#171210',
      wallBot: '#0D0A09',
      counterTop: '#3C3128',
      counterBot: '#1C1612',
      spotColor: 'rgba(255,204,102,0.22)',
      spotZero: 'rgba(255,204,102,0)',
      moteColor: 'rgba(255,208,118,0.62)',
      accent: '#F0B84D'
    }
  };

  function drawStaticStudioBackdrop(ctx, vp, chapter) {
    var ch = normalizeChapter(chapter, 1);
    var theme = CHAPTER_THEMES[ch] || CHAPTER_THEMES[1];
    var vis = vp.visibleWorldRect;
    var left = vis.left - 8;
    var right = vis.right + 8;
    var top = vis.top - 8;
    var bot = vis.bottom + 8;
    var width = right - left;
    var height = bot - top;

    ctx.save();
    ctx.setTransform(vp.dpr, 0, 0, vp.dpr, 0, 0);
    ctx.translate(vp.offsetX, vp.offsetY);
    ctx.scale(vp.scale, vp.scale);

    /* Base studio wall gradient */
    var bgGrad = ctx.createLinearGradient(0, top, 0, WORLD_H);
    bgGrad.addColorStop(0, theme.wallTop);
    bgGrad.addColorStop(0.62, theme.wallMid);
    bgGrad.addColorStop(1, theme.wallBot);
    ctx.fillStyle = '#000000'; ctx.fillStyle = bgGrad;
    ctx.fillRect(left, top, width, height);

    /* Chapter-specific architectural layers */
    if (ch === 1) {
      drawCh1Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    } else if (ch === 2) {
      drawCh2Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    } else if (ch === 3) {
      drawCh3Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    } else if (ch === 4) {
      drawCh4Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    } else if (ch === 5) {
      drawCh5Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    } else {
      drawCh6Backdrop(ctx, left, right, top, bot, vp.isDesktop);
    }

    /* Grounded studio countertop / bench extending seamlessly full-bleed into bottom area */
    var tableY = 492;
    var counterGrad = ctx.createLinearGradient(0, tableY, 0, bot);
    counterGrad.addColorStop(0, theme.counterTop);
    counterGrad.addColorStop(0.22, theme.counterBot);
    counterGrad.addColorStop(1, '#140A06');
    ctx.fillStyle = '#000000'; ctx.fillStyle = counterGrad;
    ctx.fillRect(left, tableY, width, bot - tableY);

    /* Countertop beveled trim highlight */
    ctx.fillStyle = 'rgba(255,244,220,0.22)';
    ctx.fillRect(left, tableY, width, 3);
    ctx.fillStyle = 'rgba(15,8,4,0.34)';
    ctx.fillRect(left, tableY + 3, width, 5);

    /* Hand-painted counter material extending into bottom dock (wood planks / steel / marble grain) */
    var grainCol = (ch === 5) ? 'rgba(120,196,255,0.10)' : ((ch === 6) ? 'rgba(240,192,98,0.08)' : 'rgba(255,214,160,0.07)');
    var seamCol = 'rgba(8,4,2,0.30)';
    var plankH = 34;
    for (var py = tableY + 14; py < bot; py += plankH) {
      ctx.fillStyle = seamCol;
      ctx.fillRect(left, py, width, 1.6);
      ctx.strokeStyle = grainCol;
      ctx.lineWidth = 1.2;
      for (var gl = 0; gl < 3; gl++) {
        var gy = py + 8 + gl * 8;
        if (gy > bot) break;
        ctx.beginPath();
        ctx.moveTo(left, gy);
        for (var gx = left; gx <= right; gx += 60) {
          ctx.quadraticCurveTo(gx + 30, gy + (seededRand(gx * 0.07 + py + gl) - 0.5) * 5, gx + 60, gy);
        }
        ctx.stroke();
      }
      /* Staggered plank butt joints */
      var joint = ((py / plankH) % 2 < 1) ? 0 : 90;
      ctx.fillStyle = seamCol;
      for (var jx = Math.floor(left / 180) * 180 + joint; jx < right; jx += 180) {
        ctx.fillRect(jx, py, 1.6, plankH);
      }
    }
    /* Warm stove/spot spill on counter near the pan for grounded studio lighting */
    var spill = ctx.createRadialGradient(150, tableY + 10, 4, 150, tableY + 10, 230);
    spill.addColorStop(0, (ch === 5) ? 'rgba(90,200,255,0.16)' : 'rgba(255,170,90,0.16)');
    spill.addColorStop(1, (ch === 5) ? 'rgba(90,200,255,0)' : 'rgba(255,170,90,0)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = spill;
    ctx.fillRect(left, tableY, width, Math.min(bot - tableY, 240));

    /* Subtle edge depth vignette on wide wings */
    if (vp.isDesktop) {
      var leftVig = ctx.createLinearGradient(left, 0, 20, 0);
      leftVig.addColorStop(0, 'rgba(18,9,4,0.42)');
      leftVig.addColorStop(1, 'rgba(18,9,4,0)');
      ctx.fillStyle = '#000000'; ctx.fillStyle = leftVig;
      ctx.fillRect(left, top, 20 - left, height);

      var rightVig = ctx.createLinearGradient(WORLD_W - 20, 0, right, 0);
      rightVig.addColorStop(0, 'rgba(18,9,4,0)');
      rightVig.addColorStop(1, 'rgba(18,9,4,0.42)');
      ctx.fillStyle = '#000000'; ctx.fillStyle = rightVig;
      ctx.fillRect(WORLD_W - 20, top, right - (WORLD_W - 20), height);
    }

    ctx.restore();
  }

  function drawCh1Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* Warm ceramic subway tiles across kitchen backsplash */
    var tileW = 54;
    var tileH = 26;
    var startRow = Math.floor(Math.max(top, 40) / tileH);
    var endRow = Math.ceil(492 / tileH);
    ctx.strokeStyle = 'rgba(140,86,44,0.13)';
    ctx.lineWidth = 1;
    for (var row = startRow; row < endRow; row++) {
      var y = row * tileH;
      var shift = (row % 2) * (tileW * 0.5);
      for (var x = Math.floor(left / tileW) * tileW - tileW; x < right + tileW; x += tileW) {
        var tx = x + shift;
        ctx.fillStyle = (seededRand(row * 19 + x * 0.13) > 0.5)
          ? 'rgba(255,247,232,0.10)'
          : 'rgba(218,162,102,0.08)';
        ctx.fillRect(tx + 1, y + 1, tileW - 2, tileH - 2);
        ctx.strokeRect(tx, y, tileW, tileH);
      }
    }

    /* Warm stove backsplash metallic hood silhouette at top */
    ctx.fillStyle = 'rgba(92,58,36,0.14)';
    ctx.fillRect(left, top, right - left, Math.max(0, 56 - top));
    ctx.fillStyle = 'rgba(255,234,195,0.22)';
    ctx.fillRect(left, 56, right - left, 2.5);

    /* Desktop wide studio wings: wooden kitchen shelves, 2.5D copper pans, warm alley window */
    if (isDesktop && left < -40) {
      drawKitchenWingProps(ctx, left, -16, true);
      drawKitchenWingProps(ctx, WORLD_W + 16, right, false);
    }
  }

  function drawKitchenWingProps(ctx, x0, x1, isLeft) {
    var w = x1 - x0;
    if (w < 30) return;
    var cx = (x0 + x1) * 0.5;
    if (isLeft) {
      /* Floating oak spice shelf + bottles + hanging copper pan */
      var sy = 178;
      ctx.fillStyle = '#6A3E24';
      roundRectPath(ctx, x0 + 14, sy, w - 26, 12, 4);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,230,190,0.25)';
      ctx.fillRect(x0 + 16, sy + 1, w - 30, 3);
      /* Spice jars */
      var jarColors = ['#C44B2B', '#DF9D38', '#4F6D36', '#8E3524'];
      for (var i = 0; i < 4; i++) {
        var jx = x0 + 26 + i * Math.min(34, (w - 50) / 4);
        if (jx + 20 > x1 - 12) break;
        ctx.fillStyle = jarColors[i];
        roundRectPath(ctx, jx, sy - 34, 19, 34, 5);
        ctx.fill();
        ctx.fillStyle = '#D9B68C';
        roundRectPath(ctx, jx + 2, sy - 40, 15, 7, 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.26)';
        ctx.fillRect(jx + 3, sy - 30, 4, 24);
      }
      /* Brushed wrought-iron hanging utensil rail with brass wall brackets & S-hooks */
      var railY = 250;
      ctx.fillStyle = '#2B1B12';
      roundRectPath(ctx, x0 + 16, railY, w - 30, 6, 3);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,225,180,0.26)';
      ctx.fillRect(x0 + 18, railY + 1, w - 34, 1.5);
      /* Wall mounting brass collars */
      ctx.fillStyle = '#D9A84C';
      roundRectPath(ctx, x0 + 20, railY - 3, 7, 12, 2);
      ctx.fill();
      roundRectPath(ctx, x1 - 24, railY - 3, 7, 12, 2);
      ctx.fill();

      /* 2.5D Hammered Rose-Gold Copper Skillet hanging on brass S-hook */
      var panCx = (w > 110) ? (cx - 18) : cx;
      var panCy = 320;
      var panR = Math.min(28, w * 0.24);
      /* Soft cast shadow on kitchen wall */
      drawSoftShadow(ctx, panCx + 4, panCy + 6, panR * 1.05, panR * 1.05, 0.24);
      /* Brass S-hook */
      ctx.strokeStyle = '#E5B85C';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(panCx, railY + 7, 4.5, PI * 0.8, TAU * 0.95);
      ctx.stroke();
      /* Riveted brass skillet handle with hanging eyelet */
      var hGrad = ctx.createLinearGradient(panCx - 4, railY + 10, panCx + 4, panCy - panR + 4);
      hGrad.addColorStop(0, '#FFE494');
      hGrad.addColorStop(0.5, '#C98E32');
      hGrad.addColorStop(1, '#7D4E16');
      ctx.fillStyle = '#000000'; ctx.fillStyle = hGrad;
      ctx.strokeStyle = '#2D160A';
      ctx.lineWidth = 1.8;
      roundRectPath(ctx, panCx - 4, railY + 11, 8, (panCy - panR) - (railY + 8), 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E6B985';
      ctx.beginPath();
      ctx.arc(panCx, railY + 16, 2.1, 0, TAU);
      ctx.fill();
      /* Outer 2.5D beveled copper rim */
      var outerCop = ctx.createRadialGradient(panCx - panR * 0.35, panCy - panR * 0.35, 3, panCx, panCy, panR * 1.15);
      outerCop.addColorStop(0, '#FFD2A6');
      outerCop.addColorStop(0.45, '#D4763E');
      outerCop.addColorStop(0.85, '#9C441E');
      outerCop.addColorStop(1, '#5C220D');
      ctx.fillStyle = '#000000'; ctx.fillStyle = outerCop;
      ctx.strokeStyle = '#2B1309';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(panCx, panCy, panR, 0, TAU);
      ctx.fill();
      ctx.stroke();
      /* Recessed inner copper bowl shadow + metallic sheen */
      var innerCop = ctx.createRadialGradient(panCx + panR * 0.22, panCy + panR * 0.25, 2, panCx, panCy, panR * 0.82);
      innerCop.addColorStop(0, '#E38B52');
      innerCop.addColorStop(0.65, '#A84E24');
      innerCop.addColorStop(1, '#662810');
      ctx.fillStyle = '#000000'; ctx.fillStyle = innerCop;
      ctx.beginPath();
      ctx.arc(panCx, panCy, panR * 0.78, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,232,196,0.48)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(panCx, panCy, panR * 0.86, PI * 1.05, PI * 1.65);
      ctx.stroke();
      /* Specular copper glint */
      ctx.fillStyle = 'rgba(255,246,225,0.42)';
      ctx.beginPath();
      ctx.ellipse(panCx - panR * 0.28, panCy - panR * 0.28, panR * 0.26, panR * 0.14, -0.65, 0, TAU);
      ctx.fill();
      /* Two tiny handle rivets on pan rim */
      ctx.fillStyle = '#F2C96B';
      ctx.beginPath();
      ctx.arc(panCx - 3, panCy - panR + 4, 1.8, 0, TAU);
      ctx.arc(panCx + 3, panCy - panR + 4, 1.8, 0, TAU);
      ctx.fill();

      /* Companion hanging brass soup ladle when wing is wide enough */
      if (w > 110) {
        var lx = cx + 28;
        ctx.strokeStyle = '#E5B85C';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(lx, railY + 6);
        ctx.lineTo(lx, 312);
        ctx.stroke();
        var lGrad = ctx.createRadialGradient(lx - 4, 318, 2, lx, 322, 13);
        lGrad.addColorStop(0, '#FFF0B0');
        lGrad.addColorStop(0.6, '#CFA042');
        lGrad.addColorStop(1, '#7D5416');
        ctx.fillStyle = '#000000'; ctx.fillStyle = lGrad;
        ctx.strokeStyle = '#2B160A';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(lx, 322, 12, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      /* Right wing: late-night warm alley kitchen window + soft bokeh lanterns */
      var wx = x0 + 18;
      var ww = Math.min(130, w - 32);
      if (ww > 42) {
        var wy = 112;
        var wh = 205;
        ctx.fillStyle = '#4B2B18';
        roundRectPath(ctx, wx - 7, wy - 7, ww + 14, wh + 14, 7);
        ctx.fill();
        var winGrad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
        winGrad.addColorStop(0, '#272947');
        winGrad.addColorStop(0.65, '#463759');
        winGrad.addColorStop(1, '#8A5248');
        ctx.fillStyle = '#000000'; ctx.fillStyle = winGrad;
        ctx.fillRect(wx, wy, ww, wh);
        /* Warm lantern bokeh outside window */
        drawGlowHalo(ctx, wx + ww * 0.34, wy + wh * 0.56, 28, 'rgba(255,180,92,0.55)', 'rgba(255,130,64,0.14)', false);
        drawGlowHalo(ctx, wx + ww * 0.72, wy + wh * 0.38, 20, 'rgba(255,222,140,0.45)', 'rgba(255,180,92,0.10)', false);
        /* Window mullions */
        ctx.fillStyle = '#4B2B18';
        ctx.fillRect(wx + ww * 0.5 - 3, wy, 6, wh);
        ctx.fillRect(wx, wy + wh * 0.52 - 3, ww, 6);
        /* Warm indoor spill ray */
        ctx.fillStyle = 'rgba(255,228,175,0.09)';
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx - 45, wy + wh + 60);
        ctx.lineTo(wx + ww - 20, wy + wh + 60);
        ctx.lineTo(wx + ww, wy + wh);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawCh2Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* Fluorescent ceiling panels */
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    for (var fx = -200; fx < WORLD_W + 240; fx += 190) {
      roundRectPath(ctx, fx, 12, 110, 12, 4);
      ctx.fill();
      drawGlowHalo(ctx, fx + 55, 24, 95, 'rgba(235,248,255,0.28)', 'rgba(200,228,255,0.06)', false);
    }

    /* Venetian blind diagonal sunlight slats */
    ctx.save();
    ctx.fillStyle = 'rgba(255,250,235,0.14)';
    for (var b = 0; b < 14; b++) {
      var by = 60 + b * 29;
      ctx.beginPath();
      ctx.moveTo(left, by);
      ctx.lineTo(right, by - 46);
      ctx.lineTo(right, by - 32);
      ctx.lineTo(left, by + 14);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    /* Subtle cubicle partition rail & pastel sticky notes */
    ctx.fillStyle = 'rgba(72,96,126,0.16)';
    ctx.fillRect(left, 360, right - left, 132);
    ctx.fillStyle = '#6A819C';
    ctx.fillRect(left, 358, right - left, 5);
    var notes = [
      { x: 46, y: 374, c: '#FFE87A', a: -0.06 },
      { x: 96, y: 382, c: '#FFB3C1', a: 0.05 },
      { x: 378, y: 372, c: '#B8F2C6', a: -0.04 },
      { x: 422, y: 386, c: '#FFE87A', a: 0.08 }
    ];
    for (var i = 0; i < notes.length; i++) {
      ctx.save();
      ctx.translate(notes[i].x, notes[i].y);
      ctx.rotate(notes[i].a);
      ctx.fillStyle = notes[i].c;
      ctx.fillRect(0, 0, 28, 28);
      ctx.fillStyle = 'rgba(40,56,74,0.18)';
      ctx.fillRect(4, 8, 18, 2);
      ctx.fillRect(4, 14, 14, 2);
      ctx.restore();
    }

    /* Desktop wide cubicle wings: monitor & potted fern */
    if (isDesktop && left < -40) {
      /* Left office monitor silhouette */
      var mx = left + 26;
      var mw = Math.min(110, (-left) - 46);
      if (mw > 40) {
        ctx.fillStyle = '#314258';
        roundRectPath(ctx, mx, 330, mw, 74, 6);
        ctx.fill();
        ctx.fillStyle = '#6096C4';
        ctx.fillRect(mx + 6, 336, mw - 12, 58);
        ctx.fillStyle = 'rgba(255,255,255,0.22)';
        ctx.fillRect(mx + 14, 346, mw * 0.45, 6);
        ctx.fillRect(mx + 14, 358, mw * 0.62, 5);
        ctx.fillStyle = '#4A5F78';
        ctx.fillRect(mx + mw * 0.44, 404, mw * 0.12, 24);
      }
      /* Right office fern silhouette */
      var rx = WORLD_W + 45;
      if (right > rx + 40) {
        ctx.fillStyle = '#B86A4B';
        roundRectPath(ctx, rx, 444, 44, 48, 5);
        ctx.fill();
        ctx.fillStyle = '#4E825A';
        for (var lf = -2; lf <= 2; lf++) {
          ctx.save();
          ctx.translate(rx + 22, 444);
          ctx.rotate(lf * 0.34);
          ctx.beginPath();
          ctx.ellipse(0, -28, 8, 30, 0, 0, TAU);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }

  function drawCh3Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* Sunlit golden hour sun bloom top-left */
    drawGlowHalo(ctx, 84, 72, 210, 'rgba(255,248,200,0.48)', 'rgba(255,212,130,0.16)', false);

    /* Distant soft park hills */
    ctx.fillStyle = 'rgba(130,174,116,0.42)';
    ctx.beginPath();
    ctx.moveTo(left, 492);
    ctx.quadraticCurveTo(110, 320, 260, 396);
    ctx.quadraticCurveTo(395, 455, right, 340);
    ctx.lineTo(right, 492);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(104,152,92,0.52)';
    ctx.beginPath();
    ctx.moveTo(left, 492);
    ctx.quadraticCurveTo(180, 412, 340, 434);
    ctx.quadraticCurveTo(440, 446, right, 405);
    ctx.lineTo(right, 492);
    ctx.closePath();
    ctx.fill();

    /* Soft overhanging canopy foliage silhouette corners */
    ctx.fillStyle = 'rgba(72,118,64,0.22)';
    for (var i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(left + 30 + i * 38, top + 28 + (i % 2) * 18, 46, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(right - 30 - i * 38, top + 22 + (i % 2) * 20, 42, 0, TAU);
      ctx.fill();
    }

    /* Park timber fence railing across lower backdrop */
    ctx.fillStyle = 'rgba(128,84,48,0.34)';
    ctx.fillRect(left, 432, right - left, 8);
    ctx.fillRect(left, 462, right - left, 7);
    for (var px = Math.floor(left / 68) * 68; px < right + 68; px += 68) {
      ctx.fillRect(px, 422, 10, 70);
    }

    if (isDesktop && right > WORLD_W + 55) {
      /* Vintage park lamppost silhouette on right wing */
      var lx = WORLD_W + 76;
      ctx.fillStyle = '#3B423D';
      ctx.fillRect(lx - 4, 180, 8, 312);
      roundRectPath(ctx, lx - 16, 144, 32, 38, 6);
      ctx.fill();
      drawGlowHalo(ctx, lx, 162, 60, 'rgba(255,236,162,0.44)', 'rgba(255,204,110,0.12)', false);
    }
  }

  function drawCh4Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* Neoclassical burgundy wainscoting & antique gold trim */
    ctx.fillStyle = 'rgba(34,10,16,0.36)';
    ctx.fillRect(left, 355, right - left, 137);
    ctx.fillStyle = '#C99B42';
    ctx.fillRect(left, 352, right - left, 5);
    ctx.fillStyle = 'rgba(255,232,164,0.45)';
    ctx.fillRect(left, 352, right - left, 1.5);

    /* Subtle gilded wall molding frames */
    ctx.strokeStyle = 'rgba(218,176,92,0.22)';
    ctx.lineWidth = 2;
    for (var mx = Math.floor(left / 210) * 210 + 18; mx < right; mx += 210) {
      ctx.strokeRect(mx, 86, 174, 240);
      ctx.strokeStyle = 'rgba(218,176,92,0.12)';
      ctx.strokeRect(mx + 8, 94, 158, 224);
      ctx.strokeStyle = 'rgba(218,176,92,0.22)';
    }

    /* Overhead gallery spotlights */
    drawGlowHalo(ctx, 150, 26, 150, 'rgba(255,224,148,0.28)', 'rgba(255,190,104,0.08)', false);
    drawGlowHalo(ctx, 340, 26, 165, 'rgba(255,224,148,0.30)', 'rgba(255,190,104,0.08)', false);

    /* Brass museum stanchions & crimson velvet rope along foreground edge */
    for (var sx = Math.floor(left / 150) * 150; sx < right + 150; sx += 150) {
      ctx.fillStyle = '#D9AF52';
      ctx.fillRect(sx - 3, 444, 6, 48);
      ctx.beginPath();
      ctx.arc(sx, 442, 6, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#8F1E2E';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(sx, 452);
      ctx.quadraticCurveTo(sx + 75, 480, sx + 150, 452);
      ctx.stroke();
    }

    if (isDesktop && left < -45) {
      /* Ornate framed culinary gallery masterpieces in desktop wings */
      drawMiniGalleryFrame(ctx, left + 22, 132, Math.min(102, (-left) - 40), 130, 0);
      drawMiniGalleryFrame(ctx, WORLD_W + 22, 132, Math.min(102, (right - WORLD_W) - 40), 130, 1);
    }
  }

  function drawMiniGalleryFrame(ctx, x, y, w, h, variant) {
    if (w < 42) return;
    /* Cast gallery wall shadow */
    drawSoftShadow(ctx, x + w * 0.5 + 3, y + h + 5, w * 0.48, 7, 0.34);
    /* Double-beveled baroque gilded frame */
    var fg = ctx.createLinearGradient(x, y, x + w, y + h);
    fg.addColorStop(0, '#FFF1AA');
    fg.addColorStop(0.35, '#D9A63C');
    fg.addColorStop(0.75, '#9E6E1A');
    fg.addColorStop(1, '#5E3D0B');
    ctx.fillStyle = '#000000'; ctx.fillStyle = fg;
    ctx.strokeStyle = '#2E1A06';
    ctx.lineWidth = 2.2;
    roundRectPath(ctx, x, y, w, h, 4);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,210,0.68)';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x + 4.5, y + 4.5, w - 9, h - 9, 2);
    ctx.stroke();

    var ix = x + 9;
    var iy = y + 9;
    var iw = w - 18;
    var ih = h - 18;
    ctx.save();

    if (variant === 0) {
      /* Miniature Sausage Mona Lisa: Tuscany twilight sky + veiled Renaissance silhouette + golden sausage crown */
      var sky = ctx.createLinearGradient(ix, iy, ix, iy + ih);
      sky.addColorStop(0, '#627E7A');
      sky.addColorStop(0.55, '#4A4935');
      sky.addColorStop(1, '#221812');
      ctx.fillStyle = '#000000'; ctx.fillStyle = sky;
      ctx.fillRect(ix, iy, iw, ih);
      /* Distant rolling hills */
      ctx.fillStyle = '#3B4A3A';
      ctx.beginPath();
      ctx.moveTo(ix, iy + ih * 0.66);
      ctx.quadraticCurveTo(ix + iw * 0.5, iy + ih * 0.50, ix + iw, iy + ih * 0.68);
      ctx.lineTo(ix + iw, iy + ih);
      ctx.lineTo(ix, iy + ih);
      ctx.closePath();
      ctx.fill();
      /* Veiled portrait silhouette */
      var mx = ix + iw * 0.5;
      ctx.fillStyle = '#1E1410';
      ctx.beginPath();
      ctx.moveTo(mx - iw * 0.34, iy + ih);
      ctx.bezierCurveTo(mx - iw * 0.32, iy + ih * 0.38, mx - iw * 0.22, iy + ih * 0.24, mx, iy + ih * 0.24);
      ctx.bezierCurveTo(mx + iw * 0.22, iy + ih * 0.24, mx + iw * 0.32, iy + ih * 0.38, mx + iw * 0.34, iy + ih);
      ctx.closePath();
      ctx.fill();
      /* Renaissance portrait face */
      ctx.fillStyle = '#E8C49A';
      ctx.beginPath();
      ctx.ellipse(mx, iy + ih * 0.44, iw * 0.16, ih * 0.14, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#2B1810';
      ctx.beginPath();
      ctx.arc(mx - iw * 0.06, iy + ih * 0.42, 1.8, 0, TAU);
      ctx.arc(mx + iw * 0.06, iy + ih * 0.42, 1.8, 0, TAU);
      ctx.fill();
      /* Miniature grilled sausage resting serenely atop Mona's head! */
      ctx.strokeStyle = '#3B180C';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(mx - iw * 0.24, iy + ih * 0.23);
      ctx.quadraticCurveTo(mx, iy + ih * 0.18, mx + iw * 0.24, iy + ih * 0.23);
      ctx.stroke();
      ctx.strokeStyle = '#D96432';
      ctx.lineWidth = 5.5;
      ctx.stroke();
    } else {
      /* Miniature Crowned Mallard & Golden Charger Still-Life */
      var bg2 = ctx.createRadialGradient(ix + iw * 0.5, iy + ih * 0.4, 4, ix + iw * 0.5, iy + ih * 0.5, iw * 0.85);
      bg2.addColorStop(0, '#592832');
      bg2.addColorStop(1, '#1C0A0F');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bg2;
      ctx.fillRect(ix, iy, iw, ih);
      var dx = ix + iw * 0.5;
      /* Gilded charger plate pedestal */
      ctx.fillStyle = '#DFB048';
      ctx.beginPath();
      ctx.ellipse(dx, iy + ih * 0.80, iw * 0.34, 7, 0, 0, TAU);
      ctx.fill();
      /* Miniature emerald Mallard bust */
      ctx.fillStyle = '#7E4226';
      ctx.beginPath();
      ctx.ellipse(dx, iy + ih * 0.72, iw * 0.24, ih * 0.11, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FAF5EC';
      ctx.fillRect(dx - iw * 0.13, iy + ih * 0.60, iw * 0.26, 4);
      ctx.fillStyle = '#1B8564';
      ctx.beginPath();
      ctx.arc(dx, iy + ih * 0.47, iw * 0.19, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#F7C638';
      ctx.beginPath();
      ctx.ellipse(dx - iw * 0.22, iy + ih * 0.48, iw * 0.12, 4.5, 0, 0, TAU);
      ctx.fill();
      /* Miniature golden sausage balanced on duck head */
      ctx.strokeStyle = '#3B180C';
      ctx.lineWidth = 8.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(dx - iw * 0.24, iy + ih * 0.27);
      ctx.quadraticCurveTo(dx, iy + ih * 0.31, dx + iw * 0.24, iy + ih * 0.27);
      ctx.stroke();
      ctx.strokeStyle = '#E07234';
      ctx.lineWidth = 5.5;
      ctx.stroke();
    }
    ctx.restore();

    /* Miniature museum brass title placard mounted cleanly under frame */
    ctx.fillStyle = '#D4A542';
    ctx.strokeStyle = '#3B2408';
    ctx.lineWidth = 1.2;
    roundRectPath(ctx, x + w * 0.26, y + h + 6, w * 0.48, 10, 2);
    ctx.fill();
    ctx.stroke();
  }

  function drawCh5Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* Panoramic circular orbital porthole behind playfield (clip-free for native Canvas2D parity) */
    var px = 264;
    var py = 236;
    var pr = 172;
    ctx.save();

    var spaceG = ctx.createRadialGradient(px - 40, py - 35, 10, px, py, pr);
    spaceG.addColorStop(0, '#1D3366');
    spaceG.addColorStop(0.55, '#0C1530');
    spaceG.addColorStop(1, '#040712');
    ctx.fillStyle = '#000000'; ctx.fillStyle = spaceG;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, TAU);
    ctx.fill();

    /* Swirling nebula washes (bounded strictly inside porthole radius) */
    drawGlowHalo(ctx, px - 48, py - 22, 92, 'rgba(92,210,255,0.26)', 'rgba(62,102,210,0.06)', true);
    drawGlowHalo(ctx, px + 52, py + 24, 82, 'rgba(225,112,190,0.20)', 'rgba(120,62,180,0.05)', true);

    /* Curved glowing planet horizon limb nestled inside lower third of porthole */
    var planetG = ctx.createLinearGradient(px, py + 26, px, py + pr);
    planetG.addColorStop(0, 'rgba(145,235,255,0.72)');
    planetG.addColorStop(0.18, '#48B5E8');
    planetG.addColorStop(1, '#184A8C');
    ctx.fillStyle = '#000000'; ctx.fillStyle = planetG;
    ctx.beginPath();
    ctx.arc(px, py, pr - 2, 0.14 * PI, 0.86 * PI);
    ctx.quadraticCurveTo(px, py + 28, px + Math.cos(0.14 * PI) * (pr - 2), py + Math.sin(0.14 * PI) * (pr - 2));
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    /* Heavy brushed titanium porthole bezel + bolts */
    ctx.strokeStyle = '#4B6082';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(155,215,255,0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px, py, pr - 6, 0, TAU);
    ctx.stroke();
    for (var bi = 0; bi < 12; bi++) {
      var ba = (bi / 12) * TAU;
      ctx.fillStyle = '#25334C';
      ctx.beginPath();
      ctx.arc(px + Math.cos(ba) * pr, py + Math.sin(ba) * pr, 3.2, 0, TAU);
      ctx.fill();
    }

    /* Cabin bulkhead seams */
    ctx.strokeStyle = 'rgba(110,152,212,0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(left, 68);
    ctx.lineTo(right, 68);
    ctx.moveTo(left, 442);
    ctx.lineTo(right, 442);
    ctx.stroke();

    /* Metallic cyan console rim light along galley desk */
    ctx.fillStyle = 'rgba(86,212,255,0.34)';
    ctx.fillRect(left, 488, right - left, 4);

    if (isDesktop && left < -45) {
      /* Wing space console lights */
      var bx = left + 22;
      ctx.fillStyle = '#1E2C47';
      roundRectPath(ctx, bx, 340, Math.min(95, (-left) - 40), 130, 8);
      ctx.fill();
      for (var led = 0; led < 4; led++) {
        ctx.fillStyle = (led % 2 === 0) ? '#56D4FF' : '#FFB84D';
        ctx.beginPath();
        ctx.arc(bx + 18 + led * 16, 362, 3.5, 0, TAU);
        ctx.fill();
      }
    }
  }

  function drawCh6Backdrop(ctx, left, right, top, bot, isDesktop) {
    /* High-contrast obsidian-gold precision millimeter drafting grid */
    var stepMinor = 20;
    var stepMajor = 100;
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(225,180,92,0.06)';
    ctx.beginPath();
    for (var gx = Math.floor(left / stepMinor) * stepMinor; gx < right; gx += stepMinor) {
      ctx.moveTo(gx, top);
      ctx.lineTo(gx, 492);
    }
    for (var gy = Math.floor(top / stepMinor) * stepMinor; gy < 492; gy += stepMinor) {
      ctx.moveTo(left, gy);
      ctx.lineTo(right, gy);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(240,192,98,0.14)';
    ctx.beginPath();
    for (var mx = Math.floor(left / stepMajor) * stepMajor; mx < right; mx += stepMajor) {
      ctx.moveTo(mx, top);
      ctx.lineTo(mx, 492);
    }
    for (var my = Math.floor(top / stepMajor) * stepMajor; my < 492; my += stepMajor) {
      ctx.moveTo(left, my);
      ctx.lineTo(right, my);
    }
    ctx.stroke();

    /* Precision brass crosshair + vernier rule along top rail */
    ctx.fillStyle = 'rgba(240,192,98,0.28)';
    for (var vx = 0; vx <= WORLD_W; vx += 10) {
      var th = (vx % 50 === 0) ? 12 : 6;
      ctx.fillRect(vx, 480 - th, 1.2, th);
    }
    drawGlowHalo(ctx, 250, 90, 220, 'rgba(255,204,102,0.20)', 'rgba(220,145,45,0.04)', false);

    if (isDesktop && left < -50) {
      /* Brass tolerance blueprint circles on wings */
      ctx.strokeStyle = 'rgba(240,192,98,0.20)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(left + 72, 240, 44, 0, TAU);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(right - 72, 240, 44, 0, TAU);
      ctx.stroke();
    }
  }

  /* ---------------- Force Zones Renderer ---------------- */

  function drawForceZones(ctx, zones, time) {
    if (!zones || !zones.length) return;
    for (var i = 0; i < zones.length; i++) {
      var z = zones[i];
      if (!z) continue;
      if (z.type === 'wind') {
        drawWindZone(ctx, z, time);
      } else if (z.type === 'gravity_well') {
        drawGravityWellZone(ctx, z, time);
      } else if (z.type === 'trampoline') {
        drawTrampolineZone(ctx, z, time);
      }
    }
  }

  function drawWindZone(ctx, z, time) {
    var x = z.x || 0;
    var y = z.y || 0;
    var w = z.w || 120;
    var h = z.h || 80;
    var fx = z.fx || 0;
    var fy = z.fy || 0;
    var ang = Math.atan2(fy, fx);
    var mag = Math.sqrt(fx * fx + fy * fy) || 1;
    var pulse = z.pulsePeriod ? (0.5 + 0.5 * Math.sin(time * TAU / z.pulsePeriod)) : 1;
    var activeAlpha = 0.12 + 0.14 * pulse;

    ctx.save();
    roundRectPath(ctx, x - w * 0.5, y - h * 0.5, w, h, 14);
    ctx.fillStyle = 'rgba(175,232,255,' + (activeAlpha * 0.55).toFixed(3) + ')';
    ctx.fill();
    ctx.strokeStyle = 'rgba(210,245,255,' + (activeAlpha * 1.4).toFixed(3) + ')';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    /* Flowing animated wind ribbons (bounded within zone without ctx.clip) */
    ctx.fillStyle = '#000000';
    ctx.translate(x, y);
    ctx.rotate(ang);
    var span = Math.min(w, h) * 0.42;
    var speed = 70 + Math.min(120, mag * 0.25);
    ctx.strokeStyle = 'rgba(240,252,255,' + (0.32 + 0.35 * pulse).toFixed(3) + ')';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (var r = -2; r <= 2; r++) {
      var ry = r * (Math.min(w, h) * 0.16);
      var phase = ((time * speed + r * 37) % (span * 1.4)) - span * 0.7;
      ctx.beginPath();
      ctx.moveTo(clamp(phase - 18, -span, span), ry);
      ctx.quadraticCurveTo(clamp(phase - 4, -span, span), ry - 5 * Math.sin(time * 6 + r), clamp(phase + 14, -span, span), ry);
      ctx.stroke();
      /* Mini directional chevron */
      ctx.beginPath();
      ctx.moveTo(phase + 13, ry - 4);
      ctx.lineTo(phase + 19, ry);
      ctx.lineTo(phase + 13, ry + 4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGravityWellZone(ctx, z, time) {
    var x = z.x || 0;
    var y = z.y || 0;
    var r = z.r || 64;
    ctx.save();
    drawGlowHalo(ctx, x, y, r * 1.1, 'rgba(128,96,255,0.34)', 'rgba(72,188,255,0.10)', true);
    for (var k = 0; k < 3; k++) {
      var prog = ((time * 0.55 + k / 3) % 1);
      var rr = r * (1 - prog * 0.82);
      ctx.strokeStyle = 'rgba(162,226,255,' + ((1 - prog) * 0.52).toFixed(3) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, y, rr, time * 1.6 + k, time * 1.6 + k + PI * 1.35);
      ctx.stroke();
    }
    ctx.fillStyle = '#2B1B54';
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#9CE6FF';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawTrampolineZone(ctx, z, time) {
    var x = z.x || 0;
    var y = z.y || 0;
    var w = z.w || 76;
    var h = z.h || 18;
    var ang = z.angle || 0;
    var bouncePulse = 0.5 + 0.5 * Math.sin(time * 5.2);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    drawSoftShadow(ctx, 0, h * 0.7, w * 0.52, 7, 0.28);
    /* Coil springs */
    ctx.strokeStyle = '#C9CDD4';
    ctx.lineWidth = 2.5;
    for (var s = -1; s <= 1; s += 2) {
      var sx = s * (w * 0.32);
      ctx.beginPath();
      ctx.moveTo(sx, h * 0.45);
      ctx.lineTo(sx - 5, 2);
      ctx.lineTo(sx + 5, -3);
      ctx.lineTo(sx, -h * 0.35);
      ctx.stroke();
    }
    /* Taut elastic pad */
    var pg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.3);
    pg.addColorStop(0, '#FF6B4A');
    pg.addColorStop(1, '#B82B1E');
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h * 0.78, 7);
    ctx.fill();
    ctx.strokeStyle = '#2E1910';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    /* Highlight stripe & upward chevron */
    ctx.fillStyle = 'rgba(255,232,168,' + (0.55 + 0.35 * bouncePulse).toFixed(3) + ')';
    roundRectPath(ctx, -w * 0.36, -h * 0.36, w * 0.72, 4, 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,236,155,' + (0.45 + 0.45 * bouncePulse).toFixed(3) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, -h * 0.72 - bouncePulse * 4);
    ctx.lineTo(0, -h * 0.72 - 6 - bouncePulse * 4);
    ctx.lineTo(7, -h * 0.72 - bouncePulse * 4);
    ctx.stroke();
    ctx.restore();
  }

  /* ---------------- 2.5D Target, Prop & Living Character Renderer ---------------- */

  function drawColliderProp(ctx, col, levelArtType, time, emoState, itemCenter, isTargetPrimary, roleHint) {
    var hint = roleHint || {};
    var type = col.type || 'box';
    var role = col.role || 'obstacle';
    var isLiving = isLivingArtType(levelArtType);
    var hasSeparateFace = (hint.faceColliderIdx !== undefined && hint.faceColliderIdx >= 0 && !hint.isFaceCollider);
    var art = col.artType || (
      hint.isFaceCollider ? levelArtType : (
        role === 'target' && (!isLiving || !hasSeparateFace || levelArtType === 'office_cactus' || levelArtType === 'hell_cactus_canyon') ? levelArtType : (
          role === 'hazard' && (levelArtType === 'office_cactus' || levelArtType === 'hell_cactus_canyon' || levelArtType === 'hell_orbit_shredder' || levelArtType === 'paper_shredder_slot') ? levelArtType : null
        )
      )
    );

    ctx.save();

    /* Apply lively comic squash/recoil on primary target or living head when bonked */
    var cx = col.x || 0;
    var cy = col.y || 0;
    var sx = 1;
    var sy = 1;
    var activeBonk = Math.max((emoState ? emoState.bonkTimer : 0), col.bonkTimer || 0);
    if ((isTargetPrimary || hint.isFaceCollider) && emoState) {
      if (activeBonk > 0) {
        var bt = clamp(activeBonk / 0.55, 0, 1);
        var wob = Math.sin(bt * PI * 4) * bt * 0.11;
        sx = 1 + wob;
        sy = 1 - wob * 0.9;
      } else if (isLivingArtType(art)) {
        var breath = Math.sin(time * 2.5) * 0.016;
        sx = 1 + breath * 0.6;
        sy = 1 - breath;
      }
    }

    /* Special multi-geometry signature targets first */
    if (type === 'brick_gap') {
      if (levelArtType === 'roman_pillar_gap') {
        drawRomanPillarGap(ctx, col, time);
      } else if (levelArtType === 'punch_clock') {
        drawPunchClockSlot(ctx, col, time);
      } else if (levelArtType === 'saturn_ring_gap' || levelArtType === 'solar_panel_slot' || levelArtType === 'galaxy_zero_gap_gate' || levelArtType === 'hell_zero_g_needle' || levelArtType === 'hell_ultimate_zero_gap') {
        drawSpaceGapTarget(ctx, col, levelArtType, time);
      } else {
        drawBrickGapTarget(ctx, col, time);
      }
      ctx.restore();
      return;
    }

    if (type === 'arc_bowl') {
      drawArcBowlProp(ctx, col, levelArtType || art, time);
      ctx.restore();
      return;
    }

    /* Exact world-space capsule/slope matching physics.js (x1,y1)->(x2,y2) */
    if ((type === 'capsule' || type === 'slope') && col.x1 !== undefined && col.x2 !== undefined) {
      drawWorldSegmentCollider(ctx, col, levelArtType, role, time, hint.chapter);
      ctx.restore();
      return;
    }

    /* Narrow flat top-of-head landing pad perched above a living character's separate head circle */
    if (hint.isTopPadForFace) {
      ctx.translate(cx, cy);
      if (col.angle) ctx.rotate(col.angle);
      drawLivingCrownPad(ctx, col, levelArtType, time);
      ctx.restore();
      return;
    }

    /* Flush head-to-target alignment: raise drawn living head so feathers/fur/scalp kiss targetTopY with ZERO levitation gap */
    if (hint.isFaceCollider && hint.crownTargetTopY !== null && hint.crownTargetTopY !== undefined && art !== 'mona_frame_top' && art !== 'yawning_hippo') {
      var colH = col.h || (col.r ? col.r * 2 : 76);
      var rhEst = Math.max(colH * 0.58, 34);
      var crownFactor = (art === 'bald_boss' || art === 'hell_boss_ice_dome') ? 0.94 : ((art === 'orange_cat' || art === 'lucky_cat_arm') ? 0.82 : 0.88);
      var drawnCrownY = cy - rhEst * crownFactor;
      var desiredCrownY = hint.crownTargetTopY + 1.0;
      var dyAlign = desiredCrownY - drawnCrownY;
      if (dyAlign < 0 && dyAlign > -34) {
        cy += dyAlign;
        /* Gently scale head slightly when bridging larger gaps (e.g. penguin/grandpa/lucky_cat) so body stays grounded */
        if (dyAlign < -9) {
          var boostScale = clamp(1 + (-dyAlign - 9) * 0.0055, 1, 1.10);
          sx *= boostScale;
          sy *= boostScale;
        }
      }
    }

    /* Transform around collider center for box/circle art */
    ctx.translate(cx, cy);
    if (sx !== 1 || sy !== 1) ctx.scale(sx, sy);
    if (col.angle) ctx.rotate(col.angle);

    if (art && drawSpecializedArt(ctx, col, art, time, emoState, itemCenter, isTargetPrimary || hint.isFaceCollider)) {
      ctx.restore();
      return;
    }

    /* Orange Cat plump bouncy belly cushion (avoids drawing two duplicate cats on L25!) */
    if (!art && levelArtType === 'orange_cat' && type === 'circle') {
      var br = col.r || 48;
      drawSoftShadow(ctx, 4, br * 0.85, br * 1.15, 11, 0.28);
      var bbg = ctx.createRadialGradient(-br * 0.2, -br * 0.25, 6, 0, 4, br * 1.15);
      bbg.addColorStop(0, '#FFD08A');
      bbg.addColorStop(0.58, '#E68A32');
      bbg.addColorStop(1, '#A65214');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bbg;
      ctx.strokeStyle = '#2D180E';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(0, 2, br * 1.04, br * 0.96, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      /* Soft cream tummy patch & tabby stripes */
      ctx.fillStyle = '#FFF1D4';
      ctx.beginPath();
      ctx.ellipse(4, 10, br * 0.64, br * 0.56, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = '#B85A14';
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      for (var st = -1; st <= 1; st++) {
        ctx.beginPath();
        ctx.moveTo(st * 16 - 4, -br * 0.72);
        ctx.lineTo(st * 16 + 4, -br * 0.42);
        ctx.stroke();
      }
      /* Curled tabby tail wrapping on the right */
      ctx.strokeStyle = '#2D180E';
      ctx.lineWidth = 12;
      ctx.beginPath();
      ctx.moveTo(br * 0.82, br * 0.45);
      ctx.bezierCurveTo(br * 1.32, br * 0.42, br * 1.38, -br * 0.12, br * 1.02, -br * 0.28);
      ctx.stroke();
      ctx.strokeStyle = '#E68A32';
      ctx.lineWidth = 7;
      ctx.stroke();
      ctx.restore();
      return;
    }

    /* Helium Balloon cluster — style ALL obstacle circles in L31 as glossy colorful helium balloons! */
    if (!art && levelArtType === 'balloon_bunch' && type === 'circle') {
      var brad = Math.max(col.r || 24, 22);
      var bIdx = Math.abs(Math.round((col.x || 0) * 0.1 + (col.y || 0) * 0.1)) % 3;
      var pals = [
        ['#9CE2FF', '#3A9CE8', '#1C5B96', '#0F2E4F'],
        ['#FFE98A', '#F2B538', '#B57214', '#4A2C06'],
        ['#FFA6C9', '#E6538A', '#99214D', '#3D0D20']
      ][bIdx];
      var bob2 = Math.sin(time * 2.9 + bIdx * 1.7) * 2.5;
      ctx.strokeStyle = 'rgba(80,62,48,0.58)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, brad + bob2);
      ctx.quadraticCurveTo(6, brad + 20, -3, brad + 40);
      ctx.stroke();
      var bgg = ctx.createRadialGradient(-brad * 0.3, -brad * 0.3 + bob2, 3, 0, bob2, brad * 1.15);
      bgg.addColorStop(0, pals[0]);
      bgg.addColorStop(0.55, pals[1]);
      bgg.addColorStop(1, pals[2]);
      ctx.fillStyle = '#000000'; ctx.fillStyle = bgg;
      ctx.strokeStyle = pals[3];
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, bob2, brad, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.beginPath();
      ctx.ellipse(-brad * 0.34, -brad * 0.34 + bob2, brad * 0.22, brad * 0.12, -0.6, 0, TAU);
      ctx.fill();
      ctx.restore();
      return;
    }

    /* Saturn planet globe on L56 saturn_ring_gap */
    if (!art && levelArtType === 'saturn_ring_gap' && type === 'circle') {
      var sr = Math.max(col.r || 22, 22);
      var sg = ctx.createRadialGradient(-sr * 0.3, -sr * 0.3, 3, 0, 0, sr * 1.15);
      sg.addColorStop(0, '#FFF1BA');
      sg.addColorStop(0.55, '#E3AE54');
      sg.addColorStop(1, '#8F5A1C');
      ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
      ctx.strokeStyle = '#2B1808';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, sr, 0, TAU);
      ctx.fill();
      ctx.stroke();
      /* Equatorial golden cloud bands + orbital ring */
      ctx.strokeStyle = 'rgba(255,244,200,0.62)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, sr * 1.85, sr * 0.42, -0.18, 0, TAU);
      ctx.stroke();
      ctx.restore();
      return;
    }

    /* Bespoke natural bases/pedestals & museum shields for supporting obstacle boxes */
    if (!art && role === 'obstacle' && type === 'box' && drawLivingSupportBase(ctx, col, levelArtType, time, hint.chapter)) {
      ctx.restore();
      return;
    }

    /* High-craft 2.5D fallback matching collider type, role & chapter theme */
    drawGenericStyledCollider(ctx, col, type, role, time, hint.chapter, levelArtType);
    ctx.restore();
  }

  function drawLivingSupportBase(ctx, col, levelArtType, time, chapter) {
    var w = col.w || 100;
    var h = col.h || 40;
    if (levelArtType === 'mallard_duck') {
      /* Serene park pond water ripples + floating mossy lily-pad base tucked cleanly BELOW the duck's breast */
      var baseY = h * 0.42;
      var rip = Math.sin(time * 2.6) * 3;
      drawSoftShadow(ctx, -4, baseY + 10, w * 0.62, 10, 0.24);
      var wg = ctx.createRadialGradient(0, baseY + 4, 8, 0, baseY + 4, w * 0.72);
      wg.addColorStop(0, 'rgba(92,188,182,0.52)');
      wg.addColorStop(0.65, 'rgba(56,144,148,0.34)');
      wg.addColorStop(1, 'rgba(42,112,120,0)');
      ctx.fillStyle = '#000000'; ctx.fillStyle = wg;
      ctx.beginPath();
      ctx.ellipse(-6, baseY + 4, w * 0.72 + rip, 15, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(235,252,248,0.52)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(-6, baseY + 4, w * 0.56 + rip * 0.7, 9.5, 0, 0.1 * PI, 0.9 * PI);
      ctx.stroke();
      ctx.fillStyle = '#4B9452';
      ctx.strokeStyle = '#1E3F22';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(w * 0.42, baseY + 5, 19, 6.5, 0.08, 0.2, TAU - 0.2);
      ctx.lineTo(w * 0.42, baseY + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    }
    if (levelArtType === 'hell_duck_seesaw') {
      var sw = Math.max(w, 120);
      var sh = Math.min(h, 16);
      var sg = ctx.createLinearGradient(0, -sh * 0.5, 0, sh * 0.5);
      sg.addColorStop(0, '#785032');
      sg.addColorStop(0.5, '#4A2E1B');
      sg.addColorStop(1, '#2B180D');
      ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
      ctx.strokeStyle = '#1A0D07';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -sw * 0.5, -sh * 0.5, sw, sh, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E8B84B';
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, TAU);
      ctx.fill();
      ctx.stroke();
      return true;
    }
    if (levelArtType === 'bald_boss') {
      drawSoftShadow(ctx, 0, h * 0.5 + 6, w * 0.54, 8, 0.30);
      var dg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      dg.addColorStop(0, '#9E6B42');
      dg.addColorStop(0.22, '#784A28');
      dg.addColorStop(1, '#4D2D16');
      ctx.fillStyle = '#000000'; ctx.fillStyle = dg;
      ctx.strokeStyle = '#26140A';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#B87E4E';
      roundRectPath(ctx, -w * 0.54, -h * 0.5 - 3, w * 1.08, 10, 3);
      ctx.fill();
      ctx.stroke();
      var npw = Math.min(54, w * 0.52);
      var npg = ctx.createLinearGradient(-npw * 0.5, 0, npw * 0.5, 0);
      npg.addColorStop(0, '#F5D680');
      npg.addColorStop(0.5, '#DFB048');
      npg.addColorStop(1, '#9E6E1A');
      ctx.fillStyle = '#000000'; ctx.fillStyle = npg;
      roundRectPath(ctx, -npw * 0.5, -6, npw, 16, 3);
      ctx.fill();
      ctx.strokeStyle = '#3B2408';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      return true;
    }
    /* Chapter 4 Rogue Louvre Patrol Shields (ornate riveted brass-and-crimson-velvet museum shields!) */
    if (chapter === 4 && w <= 36 && h <= 36) {
      drawSoftShadow(ctx, 0, h * 0.5 + 4, w * 0.52, 5, 0.30);
      var bg = ctx.createLinearGradient(-w * 0.5, -h * 0.5, w * 0.5, h * 0.5);
      bg.addColorStop(0, '#FFF1AA');
      bg.addColorStop(0.45, '#D9A53A');
      bg.addColorStop(1, '#7D5312');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
      ctx.strokeStyle = '#331D05';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 7);
      ctx.fill();
      ctx.stroke();
      /* Burgundy tufted velvet inset */
      ctx.fillStyle = '#7A1A28';
      roundRectPath(ctx, -w * 0.34, -h * 0.34, w * 0.68, h * 0.68, 4);
      ctx.fill();
      ctx.strokeStyle = '#F5D57A';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      /* Embossed golden diamond crest & 4 corner rivets */
      ctx.fillStyle = '#FFE488';
      ctx.beginPath();
      ctx.moveTo(0, -5);
      ctx.lineTo(5, 0);
      ctx.lineTo(0, 5);
      ctx.lineTo(-5, 0);
      ctx.closePath();
      ctx.fill();
      var rv = Math.max(3, w * 0.38);
      ctx.fillStyle = '#4A2B08';
      ctx.beginPath();
      ctx.arc(-rv, -rv, 1.5, 0, TAU);
      ctx.arc(rv, -rv, 1.5, 0, TAU);
      ctx.arc(-rv, rv, 1.5, 0, TAU);
      ctx.arc(rv, rv, 1.5, 0, TAU);
      ctx.fill();
      return true;
    }
    /* Classical fluted Corinthian marble column pedestal with stepped base moldings (Ch4 Louvre pedestals) */
    if (levelArtType === 'thinker_brow' || levelArtType === 'venus_shoulder' ||
        (chapter === 4 && h >= 40 && w >= 42)) {
      drawSoftShadow(ctx, 0, h * 0.5 + 6, w * 0.62, 9, 0.34);
      var mg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      mg.addColorStop(0, '#B5AA97');
      mg.addColorStop(0.28, '#FAF5EC');
      mg.addColorStop(0.72, '#DCD3C3');
      mg.addColorStop(1, '#948A79');
      ctx.fillStyle = '#000000'; ctx.fillStyle = mg;
      ctx.strokeStyle = '#3A2E24';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.48, -h * 0.5, w * 0.96, h, 3);
      ctx.fill();
      ctx.stroke();
      /* Sculpted stepped classical capital slab & neck molding */
      roundRectPath(ctx, -w * 0.58, -h * 0.5 - 5, w * 1.16, 10, 2);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, -w * 0.52, -h * 0.5 + 5, w * 1.04, 5, 2);
      ctx.fill();
      ctx.stroke();
      /* Stepped plinth base moldings at bottom */
      roundRectPath(ctx, -w * 0.54, h * 0.5 - 12, w * 1.08, 6, 2);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, -w * 0.60, h * 0.5 - 6, w * 1.20, 9, 2);
      ctx.fill();
      ctx.stroke();
      /* Deep fluted Corinthian column channels */
      ctx.strokeStyle = 'rgba(104,92,76,0.34)';
      ctx.lineWidth = 2.0;
      for (var fl = 1; fl <= 4; fl++) {
        var fx = -w * 0.46 + (w * 0.92 / 5) * fl;
        ctx.beginPath();
        ctx.moveTo(fx, -h * 0.5 + 13);
        ctx.lineTo(fx, h * 0.5 - 15);
        ctx.stroke();
      }
      /* Riveted brushed-brass gallery plaque */
      var bpW = Math.min(w * 0.62, 50);
      var bpG = ctx.createLinearGradient(-bpW * 0.5, -8, bpW * 0.5, 8);
      bpG.addColorStop(0, '#F7DD8F');
      bpG.addColorStop(0.5, '#D9A53A');
      bpG.addColorStop(1, '#8C5F15');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bpG;
      roundRectPath(ctx, -bpW * 0.5, -8, bpW, 16, 2.5);
      ctx.fill();
      ctx.strokeStyle = '#3B2408';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#4A2B08';
      ctx.beginPath();
      ctx.arc(-bpW * 0.40, 0, 1.4, 0, TAU);
      ctx.arc(bpW * 0.40, 0, 1.4, 0, TAU);
      ctx.fill();
      return true;
    }

    /* ---- Chapter 1-5 Bespoke Supporting Obstacle Props (eliminates raw brown rectangles!) ---- */
    if (levelArtType === 'milktea_straw' && h > 50) {
      /* Frosted translucent boba milk tea cup with dark tapioca pearls */
      drawSoftShadow(ctx, 0, h * 0.5 + 5, w * 0.55, 8, 0.28);
      var mtg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      mtg.addColorStop(0, '#D4A574');
      mtg.addColorStop(0.35, '#F6DEC0');
      mtg.addColorStop(0.75, '#E3BA8D');
      mtg.addColorStop(1, '#B58353');
      ctx.fillStyle = '#000000'; ctx.fillStyle = mtg;
      ctx.strokeStyle = '#331D10';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-w * 0.52, -h * 0.5);
      ctx.lineTo(w * 0.52, -h * 0.5);
      ctx.lineTo(w * 0.38, h * 0.5);
      ctx.lineTo(-w * 0.38, h * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      /* Cup sleeve label */
      ctx.fillStyle = '#D95338';
      ctx.fillRect(-w * 0.44, -14, w * 0.88, 24);
      ctx.fillStyle = '#FFF3DC';
      ctx.fillRect(-w * 0.34, -7, w * 0.68, 10);
      /* Glossy boba tapioca pearls settled at cup bottom */
      ctx.fillStyle = '#26140C';
      for (var bp = -2; bp <= 2; bp++) {
        ctx.beginPath();
        ctx.arc(bp * 8.5, h * 0.34 + (Math.abs(bp) % 2) * 5, 4.8, 0, TAU);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,240,220,0.45)';
        ctx.beginPath();
        ctx.arc(bp * 8.5 - 1.5, h * 0.34 + (Math.abs(bp) % 2) * 5 - 1.5, 1.4, 0, TAU);
        ctx.fill();
        ctx.fillStyle = '#26140C';
      }
      return true;
    }

    if (levelArtType === 'paper_stack' && h > 50) {
      /* Leaning tower of crisp white expense receipts + red approval stamp */
      drawSoftShadow(ctx, 0, h * 0.5 + 5, w * 0.58, 8, 0.28);
      var psg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      psg.addColorStop(0, '#E8E3D8');
      psg.addColorStop(0.3, '#FFFFFF');
      psg.addColorStop(0.8, '#F2ECE0');
      psg.addColorStop(1, '#CFC7B8');
      ctx.fillStyle = '#000000'; ctx.fillStyle = psg;
      ctx.strokeStyle = '#383028';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 3);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(130,136,148,0.45)';
      ctx.lineWidth = 1.2;
      for (var sy = -h * 0.44; sy < h * 0.46; sy += 7) {
        ctx.beginPath();
        ctx.moveTo(-w * 0.46, sy);
        ctx.lineTo(w * 0.46, sy);
        ctx.stroke();
      }
      /* Red rubber stamp badge & silver binder clip */
      ctx.strokeStyle = '#D1362E';
      ctx.lineWidth = 2;
      ctx.strokeRect(-w * 0.28, -12, w * 0.56, 20);
      ctx.fillStyle = '#5D6B7D';
      roundRectPath(ctx, -w * 0.52, -h * 0.26, 9, 22, 2);
      ctx.fill();
      return true;
    }

    if (levelArtType === 'office_chair') {
      /* Ergonomic padded mesh office chair seat + chrome hydraulic cylinder + caster wheel base */
      drawSoftShadow(ctx, 0, h * 0.5 + 48, w * 0.62, 9, 0.26);
      /* Chrome pedestal & 5-star caster legs below seat */
      ctx.fillStyle = '#9EAAB8';
      ctx.strokeStyle = '#1E2530';
      ctx.lineWidth = 2;
      ctx.fillRect(-6, h * 0.4, 12, 36);
      ctx.strokeRect(-6, h * 0.4, 12, 36);
      ctx.strokeStyle = '#2B3442';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, h * 0.5 + 40);
      ctx.lineTo(0, h * 0.5 + 32);
      ctx.lineTo(w * 0.42, h * 0.5 + 40);
      ctx.stroke();
      /* Backrest spine rising cleanly behind seat */
      ctx.fillStyle = '#333D4D';
      roundRectPath(ctx, w * 0.26, -86, 14, 92, 6);
      ctx.fill();
      ctx.stroke();
      /* Cushioned seat pad */
      var ocg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      ocg.addColorStop(0, '#4E5B6E');
      ocg.addColorStop(1, '#232B38');
      ctx.fillStyle = '#000000'; ctx.fillStyle = ocg;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 8);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'paper_shredder_slot' && h > 40) {
      /* Slate metallic office shredder bin with chrome blade bay & yellow/black hazard stripe */
      drawSoftShadow(ctx, 0, h * 0.5 + 5, w * 0.56, 8, 0.30);
      var shg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      shg.addColorStop(0, '#3D4654');
      shg.addColorStop(0.35, '#5D697A');
      shg.addColorStop(1, '#2B323D');
      ctx.fillStyle = '#000000'; ctx.fillStyle = shg;
      ctx.strokeStyle = '#141921';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 6);
      ctx.fill();
      ctx.stroke();
      /* Shredder intake grille & hazard stripe */
      ctx.fillStyle = '#F2C138';
      ctx.fillRect(-w * 0.44, -h * 0.42, w * 0.88, 10);
      ctx.fillStyle = '#1D222B';
      for (var hx = -w * 0.40; hx < w * 0.36; hx += 16) {
        ctx.fillRect(hx, -h * 0.42, 8, 10);
      }
      /* Paper viewing window showing shredded white strips */
      ctx.fillStyle = '#1D232B';
      roundRectPath(ctx, -w * 0.34, -8, w * 0.68, h * 0.42, 4);
      ctx.fill();
      ctx.strokeStyle = '#EDE8DC';
      ctx.lineWidth = 2;
      for (var ps = -w * 0.24; ps <= w * 0.24; ps += 9) {
        ctx.beginPath();
        ctx.moveTo(ps, -4);
        ctx.lineTo(ps + (ps % 2 ? 3 : -2), h * 0.28);
        ctx.stroke();
      }
      return true;
    }

    if (levelArtType === 'whiteboard_tray' && h > 40) {
      /* Aluminum-framed glossy office dry-erase whiteboard panel */
      var wbg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      wbg.addColorStop(0, '#D4DCE6');
      wbg.addColorStop(0.5, '#FFFFFF');
      wbg.addColorStop(1, '#BCC6D4');
      ctx.fillStyle = '#000000'; ctx.fillStyle = wbg;
      ctx.strokeStyle = '#4B5766';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 3);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'projector_arm' && h > 40) {
      /* Brushed chrome ceiling drop-mount pole reaching seamlessly to ceiling */
      var poleTop = -h * 0.5 - 240;
      var poleH = h + 240;
      var prg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      prg.addColorStop(0, '#6B7787');
      prg.addColorStop(0.45, '#EDF2F7');
      prg.addColorStop(1, '#4C5664');
      ctx.fillStyle = '#000000'; ctx.fillStyle = prg;
      ctx.strokeStyle = '#1E2530';
      ctx.lineWidth = 2;
      roundRectPath(ctx, -w * 0.5, poleTop, w, poleH, 3);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, -w * 1.3, -h * 0.5, w * 2.6, 8, 2);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'office_cactus' && h > 40) {
      /* Warm wood office desk cubicle organizer shelf with pastel sticky notes */
      drawSoftShadow(ctx, 0, h * 0.5 + 5, w * 0.54, 8, 0.26);
      var odg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      odg.addColorStop(0, '#D9B68C');
      odg.addColorStop(0.25, '#C49A6C');
      odg.addColorStop(1, '#8F6842');
      ctx.fillStyle = '#000000'; ctx.fillStyle = odg;
      ctx.strokeStyle = '#382210';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      /* Drawer line & brushed brass pull */
      ctx.strokeStyle = '#5C3D22';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, 0);
      ctx.lineTo(w * 0.44, 0);
      ctx.stroke();
      ctx.fillStyle = '#E8BE5A';
      roundRectPath(ctx, -14, -h * 0.28, 28, 6, 3);
      ctx.fill();
      roundRectPath(ctx, -14, h * 0.20, 28, 6, 3);
      ctx.fill();
      return true;
    }

    if (levelArtType === 'instant_noodle' && h > 40) {
      /* Convenience-store stacked ramen box / warm counter */
      drawSoftShadow(ctx, 0, h * 0.5 + 5, w * 0.56, 8, 0.28);
      var rbg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      rbg.addColorStop(0, '#E3C08D');
      rbg.addColorStop(1, '#A67C46');
      ctx.fillStyle = '#000000'; ctx.fillStyle = rbg;
      ctx.strokeStyle = '#3B2310';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D93B2B';
      ctx.fillRect(-w * 0.42, -16, w * 0.84, 24);
      ctx.fillStyle = '#FFE488';
      ctx.fillRect(-w * 0.34, -8, w * 0.68, 8);
      return true;
    }

    if (levelArtType === 'yawning_hippo' && h <= 28) {
      /* Animated hippo upper snout & ivory fangs (replaces ugly floating gray stick!) */
      var hug = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      hug.addColorStop(0, '#B8A8CC');
      hug.addColorStop(1, '#75668A');
      ctx.fillStyle = '#000000'; ctx.fillStyle = hug;
      ctx.strokeStyle = '#2B1F33';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 9);
      ctx.fill();
      ctx.stroke();
      /* Twin ivory upper fangs pointing down */
      ctx.fillStyle = '#FFF8E6';
      roundRectPath(ctx, -w * 0.36, h * 0.32, 10, 10, 3);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, w * 0.20, h * 0.32, 10, 10, 3);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'giraffe_horns') {
      /* Spotted golden giraffe neck (tall) or matching giraffe horn-guards */
      var gng = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      gng.addColorStop(0, '#C78A24');
      gng.addColorStop(0.42, '#FFE084');
      gng.addColorStop(1, '#B37218');
      ctx.fillStyle = '#000000'; ctx.fillStyle = gng;
      ctx.strokeStyle = '#38200C';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, Math.min(8, w * 0.4));
      ctx.fill();
      ctx.stroke();
      if (h > 80) {
        ctx.fillStyle = '#8F4D22';
        for (var gs = -h * 0.38; gs <= h * 0.38; gs += 24) {
          ctx.beginPath();
          ctx.ellipse((Math.round(gs) % 48 === 0 ? -5 : 6), gs, 6, 8, 0.2, 0, TAU);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = '#6E3E1C';
        ctx.beginPath();
        ctx.arc(0, -h * 0.5, 6.5, 0, TAU);
        ctx.fill();
        ctx.stroke();
      }
      return true;
    }

    if (levelArtType === 'lucky_cat_arm' && h > 40) {
      /* Porcelain-white Maneki-neko beckoning paw with rosy toe beans */
      var lpg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      lpg.addColorStop(0, '#E3D9C8');
      lpg.addColorStop(0.45, '#FFFFFF');
      lpg.addColorStop(1, '#C9BCA8');
      ctx.fillStyle = '#000000'; ctx.fillStyle = lpg;
      ctx.strokeStyle = '#2D180E';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, w * 0.46);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F498A6';
      ctx.beginPath();
      ctx.arc(0, -h * 0.28, 4.5, 0, TAU);
      ctx.arc(-4.5, -h * 0.38, 2.2, 0, TAU);
      ctx.arc(0, -h * 0.41, 2.2, 0, TAU);
      ctx.arc(4.5, -h * 0.38, 2.2, 0, TAU);
      ctx.fill();
      return true;
    }

    if (levelArtType === 'swinging_chandelier' && h > 40) {
      /* Ornate antique-brass chandelier suspension chain & crystal drop finial */
      var chg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      chg.addColorStop(0, '#9E701E');
      chg.addColorStop(0.45, '#FFF0A8');
      chg.addColorStop(1, '#6E4910');
      ctx.fillStyle = '#000000'; ctx.fillStyle = chg;
      ctx.strokeStyle = '#331D05';
      ctx.lineWidth = 2;
      roundRectPath(ctx, -w * 0.45, -h * 0.5 - 120, w * 0.9, h + 120, 4);
      ctx.fill();
      ctx.stroke();
      /* Gleaming faceted crystal pendant bead at bottom */
      ctx.fillStyle = '#E0F7FF';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.5 - 10);
      ctx.lineTo(6, h * 0.5);
      ctx.lineTo(0, h * 0.5 + 10);
      ctx.lineTo(-6, h * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'antique_scale') {
      /* Tall central antique-brass balance stand column + stepped weighted base below fulcrum */
      var stg = ctx.createLinearGradient(-10, 0, 10, 0);
      stg.addColorStop(0, '#8C5F15');
      stg.addColorStop(0.45, '#FFF0A8');
      stg.addColorStop(1, '#6E470D');
      ctx.fillStyle = '#000000'; ctx.fillStyle = stg;
      ctx.strokeStyle = '#331D05';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -6, 0, 12, 232, 3);
      ctx.fill();
      ctx.stroke();
      /* Weighted classical stepped brass base */
      roundRectPath(ctx, -38, 224, 76, 14, 4);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, -46, 236, 92, 12, 4);
      ctx.fill();
      ctx.stroke();

      /* Ornate brass fulcrum balance beam */
      var bsg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      bsg.addColorStop(0, '#FFF1A8');
      bsg.addColorStop(0.5, '#D9A538');
      bsg.addColorStop(1, '#7D5312');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bsg;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      /* Central brass pivot diamond & finial spire */
      ctx.fillStyle = '#FFE482';
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(9, 0);
      ctx.lineTo(0, 12);
      ctx.lineTo(-9, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'pan_tower') {
      /* Stacked brushed stainless / cast-iron kitchen skillets */
      var ptg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      ptg.addColorStop(0, '#6B727D');
      ptg.addColorStop(0.5, '#3E434B');
      ptg.addColorStop(1, '#202328');
      ctx.fillStyle = '#000000'; ctx.fillStyle = ptg;
      ctx.strokeStyle = '#121417';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#C98544';
      roundRectPath(ctx, w * 0.45, -4, 24, 8, 3);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'reverse_ladle' || levelArtType === 'twin_reverse_ladle') {
      /* Sleek stainless steel decoy serving tray on right */
      var rtg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      rtg.addColorStop(0, '#EDF2F7');
      rtg.addColorStop(0.5, '#AEB8C4');
      rtg.addColorStop(1, '#6C7682');
      ctx.fillStyle = '#000000'; ctx.fillStyle = rtg;
      ctx.strokeStyle = '#252C36';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'tilted_mug') {
      /* Glossy white porcelain coffee saucer */
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = '#331E12';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, h * 0.45);
      ctx.fill();
      ctx.stroke();
      return true;
    }

    if (levelArtType === 'empty_trophy') {
      /* Glossy ebony award plinth with brushed gold nameplate */
      var ebg = ctx.createLinearGradient(-w * 0.5, 0, w * 0.5, 0);
      ebg.addColorStop(0, '#2C221E');
      ebg.addColorStop(0.4, '#4F3E36');
      ebg.addColorStop(1, '#1C1412');
      ctx.fillStyle = '#000000'; ctx.fillStyle = ebg;
      ctx.strokeStyle = '#0F0A08';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 4);
      ctx.fill();
      ctx.stroke();
      if (w >= 40) {
        ctx.fillStyle = '#E8BE52';
        ctx.fillRect(-w * 0.28, -4, w * 0.56, 8);
      }
      return true;
    }

    if (levelArtType === 'gramophone_horn') {
      /* Vintage mahogany phonograph turntable cabinet with vinyl record */
      var grg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      grg.addColorStop(0, '#9E532A');
      grg.addColorStop(1, '#4D220D');
      ctx.fillStyle = '#000000'; ctx.fillStyle = grg;
      ctx.strokeStyle = '#240E05';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#1C1D22';
      roundRectPath(ctx, -w * 0.42, -h * 0.5 - 5, w * 0.84, 7, 3);
      ctx.fill();
      ctx.fillStyle = '#E6B84C';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, TAU);
      ctx.fill();
      return true;
    }

    if (chapter === 5 || levelArtType === 'rover_mast' || levelArtType === 'moon_crater_rim' || levelArtType === 'rotating_airlock' || levelArtType === 'rocket_fin' || levelArtType === 'bouncy_asteroids') {
      /* Spacecraft titanium bulkhead / Mars rover deck / lunar rock — ZERO brown wood in outer space! */
      var spg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5);
      if (levelArtType === 'moon_crater_rim') {
        spg.addColorStop(0, '#B5C0D4');
        spg.addColorStop(0.5, '#7A879E');
        spg.addColorStop(1, '#495469');
      } else {
        spg.addColorStop(0, '#DCE6F5');
        spg.addColorStop(0.45, '#869BB8');
        spg.addColorStop(1, '#3D4D66');
      }
      ctx.fillStyle = '#000000'; ctx.fillStyle = spg;
      ctx.strokeStyle = '#121A2B';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -w * 0.5, -h * 0.5, w, h, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6CE2FF';
      if (w >= h) {
        ctx.fillRect(-w * 0.36, -h * 0.5 + 3, w * 0.72, 2.5);
      } else {
        ctx.fillRect(-w * 0.5 + 3, -h * 0.36, 2.5, h * 0.72);
      }
      if (levelArtType === 'rover_mast' && w > 80) {
        /* 3 rugged Mars rover wheels beneath chassis */
        ctx.fillStyle = '#252E3D';
        for (var rw2 = -1; rw2 <= 1; rw2++) {
          ctx.beginPath();
          ctx.arc(rw2 * (w * 0.34), h * 0.5 + 6, 11, 0, TAU);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#869BB8';
          ctx.beginPath();
          ctx.arc(rw2 * (w * 0.34), h * 0.5 + 6, 4, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#252E3D';
        }
      }
      return true;
    }

    return false;
  }

  function drawWorldSegmentCollider(ctx, col, levelArtType, role, time, chapter) {
    var x1 = col.x1;
    var y1 = col.y1;
    var x2 = col.x2;
    var y2 = col.y2;
    var thick = Math.max(10, (col.r || 7) * 2);
    var isWood = (levelArtType === 'reverse_ladle' || levelArtType === 'twin_reverse_ladle' || levelArtType === 'wooden_stairs');
    var isMarble = (levelArtType === 'venus_shoulder');
    var isMetalLid = (levelArtType === 'pot_lid');
    var isStraw = (levelArtType === 'milktea_straw');
    var isGlass = (levelArtType === 'hourglass_waist');
    var isSpace = (chapter === 5 || levelArtType === 'rocket_fin' || levelArtType === 'station_handrail');
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = isGlass ? '#8C6015' : (isSpace ? '#121A2B' : '#2B160C');
    ctx.lineWidth = thick + 4.5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = (role === 'hazard') ? '#D93B2B'
      : (isMarble ? '#F5F0E6'
      : (isMetalLid ? '#CBD4DF'
      : (isStraw ? '#FFF7EB'
      : (isGlass ? 'rgba(204,238,255,0.72)'
      : (isSpace ? (levelArtType === 'rocket_fin' ? '#D94330' : '#9EB4D1')
      : (isWood ? '#C27E42' : (role === 'target' ? '#E6B24E' : '#967252')))))));
    ctx.lineWidth = thick;
    ctx.stroke();
    if (isStraw) {
      /* Classic red candy stripes along milk-tea boba straw */
      ctx.strokeStyle = '#E04838';
      ctx.lineWidth = thick * 0.52;
      ctx.setLineDash([7, 8]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.strokeStyle = 'rgba(255,248,230,0.45)';
    ctx.lineWidth = Math.max(2, thick * 0.24);
    ctx.stroke();
    ctx.restore();
  }

  function drawLivingCrownPad(ctx, col, art, time) {
    /* Living characters (and Mona's ornate built-in gilded frame) sit flush on their physics target with ZERO floating extra bars! */
    return;
  }

  function drawPunchClockSlot(ctx, col, time) {
    /* Retro metallic office time-card punch-clock machine (replaces red brick wall on L17!) */
    var x = col.x || 348;
    var y = col.y || 246;
    var w = col.w || 96;
    var h = col.h || 226;
    var gapY = (col.gapY !== undefined) ? col.gapY : y;
    var gapH = col.gapH || 44;
    var left = x - w * 0.5;
    var topY = y - h * 0.5;
    var botY = y + h * 0.5;
    var gapTop = gapY - gapH * 0.5;
    var gapBot = gapY + gapH * 0.5;

    drawSoftShadow(ctx, x + 4, botY + 4, w * 0.65, 10, 0.34);
    /* Dark metallic recessed card-feed cavity */
    ctx.fillStyle = '#181E28';
    ctx.fillRect(left + 3, gapTop, w - 6, gapH);
    ctx.fillStyle = 'rgba(92,226,255,0.22)';
    ctx.fillRect(left + 4, gapBot - 4, w - 8, 3);

    var drawCase = function (py, ph, isTop) {
      if (ph <= 2) return;
      var cg = ctx.createLinearGradient(left, py, left + w, py);
      cg.addColorStop(0, '#8996A8');
      cg.addColorStop(0.32, '#E4EBF2');
      cg.addColorStop(0.75, '#B6C2D1');
      cg.addColorStop(1, '#687587');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
      ctx.strokeStyle = '#1E2736';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, left, py, w, ph, 6);
      ctx.fill();
      ctx.stroke();
      if (isTop && ph >= 36) {
        /* Digital LCD clock screen showing 09:01 + blinking red late LED */
        ctx.fillStyle = '#16241E';
        roundRectPath(ctx, left + 10, py + 10, w - 20, Math.min(28, ph - 18), 4);
        ctx.fill();
        ctx.fillStyle = '#5CF29B';
        ctx.font = 'bold 13px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('09:01', x - 4, py + 24);
        ctx.fillStyle = (Math.sin(time * 6) > 0) ? '#FF4B3E' : '#7A1D17';
        ctx.beginPath();
        ctx.arc(left + w - 16, py + 24, 3.8, 0, TAU);
        ctx.fill();
      } else if (!isTop && ph >= 54) {
        /* Vented steel body + office punch-card rack emblem */
        ctx.fillStyle = '#334052';
        roundRectPath(ctx, left + 14, py + 16, w - 28, 18, 3);
        ctx.fill();
        ctx.fillStyle = '#F2C144';
        ctx.fillRect(left + 18, py + 21, w - 36, 8);
        ctx.strokeStyle = 'rgba(30,40,56,0.35)';
        ctx.lineWidth = 2;
        for (var vy = py + 48; vy < py + ph - 12; vy += 10) {
          ctx.beginPath();
          ctx.moveTo(left + 16, vy);
          ctx.lineTo(left + w - 16, vy);
          ctx.stroke();
        }
      }
    };
    drawCase(topY, Math.max(0, gapTop - topY), true);
    drawCase(gapBot, Math.max(0, botY - gapBot), false);
    /* Glowing precision emerald slot guide */
    var gl = 0.45 + 0.25 * Math.sin(time * 4);
    ctx.fillStyle = 'rgba(92,242,155,' + gl.toFixed(3) + ')';
    ctx.fillRect(left, gapTop, w, 2.5);
    ctx.fillRect(left, gapBot - 2.5, w, 2.5);
  }

  function drawBrickGapTarget(ctx, col, time) {
    var x = col.x || 340;
    var y = col.y || 270;
    var w = col.w || 74;
    var h = col.h || 320;
    var gapY = (col.gapY !== undefined) ? col.gapY : y;
    var gapH = col.gapH || 34;
    var left = x - w * 0.5;
    var topY = y - h * 0.5;
    var botY = y + h * 0.5;
    var gapTop = gapY - gapH * 0.5;
    var gapBot = gapY + gapH * 0.5;

    /* Grounded wall contact shadow */
    drawSoftShadow(ctx, x + 4, botY + 4, w * 0.68, 11, 0.36);

    /* Deep 3D recessed masonry cavity inside the millimeter slot */
    var cavGrad = ctx.createLinearGradient(left, gapTop, left + w, gapBot);
    cavGrad.addColorStop(0, '#160A06');
    cavGrad.addColorStop(0.45, '#2A140D');
    cavGrad.addColorStop(0.85, '#1D0D08');
    cavGrad.addColorStop(1, '#100604');
    ctx.fillStyle = '#000000'; ctx.fillStyle = cavGrad;
    ctx.fillRect(left + 2, gapTop, w - 4, gapH);

    /* Recessed side jambs & cast upper-lip shadow inside the slot for tactile 3D depth */
    ctx.fillStyle = 'rgba(0,0,0,0.48)';
    ctx.fillRect(left + 2, gapTop, w - 4, Math.min(8, gapH * 0.28));
    ctx.fillStyle = 'rgba(255,196,120,0.14)';
    ctx.fillRect(left + 4, gapBot - 5, w - 8, 4);

    /* Subtle warm precision gold glint along slot edges so tolerance reads at a glance */
    var shimmer = 0.28 + 0.16 * Math.sin(time * 3.4);
    ctx.fillStyle = 'rgba(255,218,130,' + shimmer.toFixed(3) + ')';
    ctx.fillRect(left, gapTop, w, 2.5);
    ctx.fillRect(left, gapBot - 2.5, w, 2.5);
    ctx.fillStyle = '#000000';

    /* Draw weathered 3D beveled terracotta red brick courses above and below the slot */
    drawBrickBlockSection(ctx, left, topY, w, Math.max(0, gapTop - topY), 1);
    drawBrickBlockSection(ctx, left, gapBot, w, Math.max(0, botY - gapBot), 2);
  }

  function drawBrickBlockSection(ctx, x, y, w, h, seedBase) {
    if (h <= 2) return;
    var brickH = 22;
    /* Textured warm lime-mortar bed */
    var mGrad = ctx.createLinearGradient(x, y, x + w, y);
    mGrad.addColorStop(0, '#B5A18A');
    mGrad.addColorStop(0.35, '#D4C3AE');
    mGrad.addColorStop(1, '#9E8B75');
    ctx.fillStyle = '#000000'; ctx.fillStyle = mGrad;
    roundRectPath(ctx, x, y, w, h, 3);
    ctx.fill();

    ctx.save();

    var palettes = [
      ['#D66343', '#B5442A', '#7E2816'],
      ['#C75133', '#A33922', '#6E2012'],
      ['#DF744E', '#BC5132', '#87311C'],
      ['#B84A30', '#8F321E', '#5E1C10']
    ];
    var rows = Math.ceil(h / brickH);
    for (var r = 0; r < rows; r++) {
      var by = y + r * brickH;
      var bh = Math.min(brickH - 3.2, y + h - by - 1);
      if (bh <= 2) continue;
      var odd = (r + seedBase) % 2;
      var splits = odd ? [0, w * 0.49, w] : [0, w * 0.27, w * 0.77, w];
      for (var c = 0; c < splits.length - 1; c++) {
        var bx = x + splits[c] + 1.6;
        var bw = (splits[c + 1] - splits[c]) - 3.2;
        if (bw <= 2) continue;
        var rnd = seededRand(r * 31 + c * 17 + seedBase * 7);
        var pal = palettes[Math.floor(rnd * palettes.length) % palettes.length];
        /* Deep mortar shadow tucked under each brick */
        ctx.fillStyle = 'rgba(42,20,12,0.34)';
        roundRectPath(ctx, bx + 1, by + 2.4, bw, bh, 2.2);
        ctx.fill();

        var bGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
        bGrad.addColorStop(0, pal[0]);
        bGrad.addColorStop(0.55, pal[1]);
        bGrad.addColorStop(1, pal[2]);
        ctx.fillStyle = '#000000'; ctx.fillStyle = bGrad;
        roundRectPath(ctx, bx, by + 1, bw, bh, 2.2);
        ctx.fill();

        /* Top-left warm studio bevel highlight */
        ctx.fillStyle = 'rgba(255,222,196,0.32)';
        ctx.fillRect(bx + 1.2, by + 1.6, bw - 2.4, 2.2);
        ctx.fillStyle = 'rgba(255,210,180,0.18)';
        ctx.fillRect(bx + 1.2, by + 1.6, 2.0, bh - 2.5);

        /* Organic kiln-fired speckles & subtle weathering grain */
        ctx.fillStyle = 'rgba(48,16,8,0.20)';
        ctx.fillRect(bx + bw * (0.18 + rnd * 0.45), by + bh * 0.56, 3.2, 2.0);
        if (rnd > 0.52) {
          ctx.fillStyle = 'rgba(255,232,206,0.16)';
          ctx.fillRect(bx + bw * 0.62, by + bh * 0.34, 4.0, 1.8);
        }
      }
    }

    /* Directional left-rim studio highlight & right-side ambient shadow across brick column */
    var sideShade = ctx.createLinearGradient(x, y, x + w, y);
    sideShade.addColorStop(0, 'rgba(255,230,192,0.14)');
    sideShade.addColorStop(0.25, 'rgba(255,230,192,0)');
    sideShade.addColorStop(0.82, 'rgba(28,10,5,0)');
    sideShade.addColorStop(1, 'rgba(28,10,5,0.28)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sideShade;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    /* Crisp comic-editorial outline */
    ctx.strokeStyle = '#331910';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, x, y, w, h, 3);
    ctx.stroke();
  }

  function drawRomanPillarGap(ctx, col, time) {
    var x = col.x || 340;
    var y = col.y || 270;
    var w = col.w || 72;
    var h = col.h || 310;
    var gapY = (col.gapY !== undefined) ? col.gapY : y;
    var gapH = col.gapH || 34;
    var left = x - w * 0.5;
    var topY = y - h * 0.5;
    var botY = y + h * 0.5;
    var gapTop = gapY - gapH * 0.5;
    var gapBot = gapY + gapH * 0.5;

    drawSoftShadow(ctx, x, botY + 4, w * 0.68, 10, 0.34);
    var drawColumnPart = function (py, ph) {
      if (ph <= 2) return;
      var cg = ctx.createLinearGradient(left, py, left + w, py);
      cg.addColorStop(0, '#C8C0B2');
      cg.addColorStop(0.28, '#F6F1E7');
      cg.addColorStop(0.7, '#DED5C6');
      cg.addColorStop(1, '#9E9484');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
      roundRectPath(ctx, left, py, w, ph, 3);
      ctx.fill();
      /* Fluted vertical grooves */
      ctx.strokeStyle = 'rgba(110,98,82,0.28)';
      ctx.lineWidth = 2;
      for (var f = 1; f <= 4; f++) {
        var fx = left + (w / 5) * f;
        ctx.beginPath();
        ctx.moveTo(fx, py + 6);
        ctx.lineTo(fx, py + ph - 6);
        ctx.stroke();
      }
      ctx.strokeStyle = '#3A2E24';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, left, py, w, ph, 3);
      ctx.stroke();
    };
    drawColumnPart(topY, Math.max(0, gapTop - topY));
    drawColumnPart(gapBot, Math.max(0, botY - gapBot));
    ctx.fillStyle = 'rgba(245,208,112,' + (0.28 + 0.14 * Math.sin(time * 3)).toFixed(3) + ')';
    ctx.fillRect(left - 2, gapTop, w + 4, 3);
    ctx.fillRect(left - 2, gapBot - 3, w + 4, 3);
  }

  function drawSpaceGapTarget(ctx, col, art, time) {
    var x = col.x || 340;
    var y = col.y || 270;
    var w = col.w || 74;
    var h = col.h || 300;
    var gapY = (col.gapY !== undefined) ? col.gapY : y;
    var gapH = col.gapH || 36;
    var left = x - w * 0.5;
    var topY = y - h * 0.5;
    var botY = y + h * 0.5;
    var gapTop = gapY - gapH * 0.5;
    var gapBot = gapY + gapH * 0.5;
    var isGold = (art === 'galaxy_zero_gap_gate' || art === 'saturn_ring_gap');

    var drawHull = function (py, ph) {
      if (ph <= 2) return;
      var hg = ctx.createLinearGradient(left, py, left + w, py);
      if (isGold) {
        hg.addColorStop(0, '#59421E');
        hg.addColorStop(0.35, '#F2CA6B');
        hg.addColorStop(0.75, '#B88732');
        hg.addColorStop(1, '#3D2B12');
      } else {
        hg.addColorStop(0, '#1B2D52');
        hg.addColorStop(0.4, '#3665A8');
        hg.addColorStop(1, '#14223D');
      }
      ctx.fillStyle = '#000000'; ctx.fillStyle = hg;
      roundRectPath(ctx, left, py, w, ph, 5);
      ctx.fill();
      /* Solar cells / gold drafting trim */
      ctx.strokeStyle = isGold ? 'rgba(255,244,200,0.45)' : 'rgba(130,224,255,0.42)';
      ctx.lineWidth = 1.4;
      for (var ly = py + 14; ly < py + ph - 8; ly += 16) {
        ctx.beginPath();
        ctx.moveTo(left + 5, ly);
        ctx.lineTo(left + w - 5, ly);
        ctx.stroke();
      }
      ctx.strokeStyle = '#0D1526';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, left, py, w, ph, 5);
      ctx.stroke();
    };
    drawHull(topY, Math.max(0, gapTop - topY));
    drawHull(gapBot, Math.max(0, botY - gapBot));
    var glow = 0.45 + 0.3 * Math.sin(time * 4.5);
    ctx.fillStyle = isGold
      ? 'rgba(255,224,120,' + glow.toFixed(3) + ')'
      : 'rgba(104,232,255,' + glow.toFixed(3) + ')';
    ctx.fillRect(left - 2, gapTop - 1, w + 4, 3);
    ctx.fillRect(left - 2, gapBot - 2, w + 4, 3);
  }

  function drawArcBowlProp(ctx, col, art, time) {
    var x = col.x || 100;
    var y = col.y || 440;
    var w = col.w || ((col.r || 44) * 2);
    var h = col.h || (col.r || 44);
    var segs = col.segments;
    var thick = col.thickness || 12;

    ctx.save();
    /* Grounded shadow beneath bowl trough */
    drawSoftShadow(ctx, x, y + h * 0.56 + 6, w * 0.45, 8, 0.28);

    /* Build exact world-space bowl path from physics.js segments (0.00px drift!) */
    var traceBowlPath = function () {
      ctx.beginPath();
      if (segs && segs.length > 0) {
        ctx.moveTo(segs[0].x1, segs[0].y1);
        for (var i = 0; i < segs.length; i++) {
          ctx.lineTo(segs[i].x2, segs[i].y2);
        }
      } else {
        var halfW = w * 0.5;
        var halfH = h * 0.5;
        var steps = 8;
        for (var s = 0; s <= steps; s++) {
          var u = (s / steps) * 2 - 1;
          var px = x + u * halfW;
          var py = y + halfH * (1 - 2 * u * u);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
    };

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (art === 'empty_trophy' || art === 'michelin_gold_plate' || art === 'antique_scale' || art === 'royal_crown' || art === 'gramophone_horn') {
      /* Hammered antique gold chalice / scale bowl / jeweled crown / gramophone horn */
      if (art === 'empty_trophy') {
        ctx.fillStyle = '#CFA037';
        ctx.strokeStyle = '#3B250A';
        ctx.lineWidth = 2.2;
        ctx.fillRect(x - 6, y + h * 0.5, 12, 24);
        ctx.strokeRect(x - 6, y + h * 0.5, 12, 24);
        roundRectPath(ctx, x - 24, y + h * 0.5 + 22, 48, 11, 4);
        ctx.fill();
        ctx.stroke();
      } else if (art === 'antique_scale') {
        /* Fine golden suspension chains reaching cleanly ALL THE WAY up to the fulcrum beam (y=186) */
        var beamY = 186;
        ctx.strokeStyle = 'rgba(245,209,107,0.82)';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(x - w * 0.44, y - h * 0.25);
        ctx.lineTo(x, beamY);
        ctx.lineTo(x + w * 0.44, y - h * 0.25);
        ctx.stroke();
        ctx.fillStyle = '#F2C144';
        ctx.beginPath();
        ctx.arc(x, beamY, 4, 0, TAU);
        ctx.fill();
      } else if (art === 'royal_crown') {
        /* Plush burgundy velvet cushion & 5 jeweled gold crown spires */
        ctx.fillStyle = '#8F1929';
        ctx.strokeStyle = '#3B250A';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x, y + 2, w * 0.44, h * 0.52, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F2C144';
        for (var cp = -2; cp <= 2; cp++) {
          var cpx = x + cp * (w * 0.19);
          var cpy = y - h * 0.55 - (2 - Math.abs(cp)) * 4;
          ctx.beginPath();
          ctx.moveTo(cpx - 7, y + 2);
          ctx.lineTo(cpx, cpy);
          ctx.lineTo(cpx + 7, y + 2);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = cp === 0 ? '#E03B42' : (Math.abs(cp) === 1 ? '#2FB573' : '#4C9EFF');
          ctx.beginPath();
          ctx.arc(cpx, cpy - 2, 3.4, 0, TAU);
          ctx.fill();
          ctx.fillStyle = '#F2C144';
        }
      } else if (art === 'gramophone_horn') {
        /* Brass acoustic horn neck curling down into vintage turntable */
        ctx.strokeStyle = '#3B250A';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.25, y + h * 0.35);
        ctx.quadraticCurveTo(x + w * 0.48, y + h * 0.9, x + 8, y + h * 1.45);
        ctx.stroke();
        ctx.strokeStyle = '#D9A538';
        ctx.lineWidth = 9;
        ctx.stroke();
      }
      ctx.strokeStyle = '#3B250A';
      ctx.lineWidth = thick + 4.5;
      traceBowlPath();
      ctx.stroke();
      var gg = ctx.createLinearGradient(x - w * 0.5, y - h * 0.5, x + w * 0.5, y + h * 0.5);
      gg.addColorStop(0, '#FFF1A8');
      gg.addColorStop(0.5, '#E3B042');
      gg.addColorStop(1, '#8C5F15');
      ctx.strokeStyle = gg;
      ctx.lineWidth = thick;
      traceBowlPath();
      ctx.stroke();
    } else if (art === 'hanging_sloth') {
      /* Woven hemp hammock cords tying up to tree branch + cozy furry hammock */
      ctx.strokeStyle = '#7D5836';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(x - w * 0.48, y - h * 0.25);
      ctx.lineTo(x - w * 0.56, y - 118);
      ctx.moveTo(x + w * 0.48, y - h * 0.25);
      ctx.lineTo(x + w * 0.56, y - 118);
      ctx.stroke();
      ctx.strokeStyle = '#2E1A0E';
      ctx.lineWidth = thick + 5;
      traceBowlPath();
      ctx.stroke();
      ctx.strokeStyle = '#A68362';
      ctx.lineWidth = thick + 1;
      traceBowlPath();
      ctx.stroke();
      ctx.strokeStyle = '#F2E4CE';
      ctx.lineWidth = thick * 0.45;
      traceBowlPath();
      ctx.stroke();
    } else if (art === 'hamster_wheel') {
      /* Full circular wire-and-wood hamster running wheel hoop + A-frame stand behind trough */
      var wr = Math.max(w * 0.54, 52);
      var wy = y - wr * 0.65;
      ctx.strokeStyle = '#472B16';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(x, wy, wr, 0, TAU);
      ctx.stroke();
      ctx.strokeStyle = '#E0A862';
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(130,84,42,0.52)';
      ctx.lineWidth = 1.8;
      for (var hw = 0; hw < 8; hw++) {
        var ha = (hw / 8) * TAU + time * 1.1;
        ctx.beginPath();
        ctx.moveTo(x, wy);
        ctx.lineTo(x + Math.cos(ha) * wr, wy + Math.sin(ha) * wr);
        ctx.stroke();
      }
      ctx.fillStyle = '#E8B85C';
      ctx.strokeStyle = '#361A0C';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x, wy, 7, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#361A0C';
      ctx.lineWidth = thick + 5;
      traceBowlPath();
      ctx.stroke();
      ctx.strokeStyle = '#D99B58';
      ctx.lineWidth = thick;
      traceBowlPath();
      ctx.stroke();
    } else if (art === 'tilted_mug') {
      /* Complete 3D glazed ceramic Americano coffee mug + curved D-handle + espresso crema + steam */
      ctx.save();
      ctx.translate(x, y + 6);
      ctx.rotate(-0.18);
      /* Curved ceramic D-handle */
      ctx.strokeStyle = '#331E12';
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.arc(w * 0.42, 6, 15, -PI * 0.44, PI * 0.46);
      ctx.stroke();
      ctx.strokeStyle = '#FFF7EA';
      ctx.lineWidth = 6;
      ctx.stroke();
      /* Tapered glossy ceramic mug wall */
      var cmg = ctx.createLinearGradient(-w * 0.45, 0, w * 0.45, 0);
      cmg.addColorStop(0, '#D9CFC0');
      cmg.addColorStop(0.32, '#FFFFFF');
      cmg.addColorStop(0.78, '#F0E6D6');
      cmg.addColorStop(1, '#B8AC9B');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cmg;
      ctx.strokeStyle = '#331E12';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-w * 0.46, -12);
      ctx.lineTo(w * 0.46, -12);
      ctx.lineTo(w * 0.38, 36);
      ctx.quadraticCurveTo(0, 44, -w * 0.38, 36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      /* Coffee shop warm terracotta sleeve stripe & dark Americano pool */
      ctx.fillStyle = '#C95B38';
      ctx.fillRect(-w * 0.40, 4, w * 0.80, 14);
      ctx.fillStyle = '#3E2212';
      ctx.beginPath();
      ctx.ellipse(0, -10, w * 0.40, 7, 0, 0, TAU);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,248,236,0.52)';
      ctx.lineWidth = 2;
      for (var ms = -1; ms <= 1; ms += 2) {
        ctx.beginPath();
        ctx.moveTo(ms * 10, -18);
        ctx.quadraticCurveTo(ms * 10 + Math.sin(time * 3 + ms) * 5, -30, ms * 10, -40);
        ctx.stroke();
      }
      ctx.restore();
      /* Subtle ceramic lip rim matching exact physics trough */
      ctx.strokeStyle = '#331E12';
      ctx.lineWidth = thick + 4;
      traceBowlPath();
      ctx.stroke();
      ctx.strokeStyle = '#FFF9EE';
      ctx.lineWidth = thick;
      traceBowlPath();
      ctx.stroke();
    } else if (art === 'moon_crater_rim' || art === 'orbit_curve') {
      ctx.strokeStyle = '#182236';
      ctx.lineWidth = thick + 4.5;
      traceBowlPath();
      ctx.stroke();
      ctx.strokeStyle = (art === 'orbit_curve') ? '#6BDFFF' : '#B3C0D6';
      ctx.lineWidth = thick;
      traceBowlPath();
      ctx.stroke();
    } else {
      /* Signature carved walnut/maple wooden soup ladle with seamless carved wooden handle! */
      ctx.strokeStyle = '#361A0C';
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(x + w * 0.44, y - h * 0.10);
      ctx.lineTo(x + w * 0.44 + 44, y + 18);
      ctx.stroke();
      ctx.strokeStyle = '#BD783D';
      ctx.lineWidth = 8.5;
      ctx.stroke();

      ctx.strokeStyle = '#361A0C';
      ctx.lineWidth = thick + 5;
      traceBowlPath();
      ctx.stroke();

      var wg = ctx.createLinearGradient(x - w * 0.5, y - h * 0.5, x + w * 0.5, y + h * 0.5);
      wg.addColorStop(0, '#E8AC70');
      wg.addColorStop(0.5, '#BE7A3F');
      wg.addColorStop(1, '#7D461E');
      ctx.strokeStyle = wg;
      ctx.lineWidth = thick;
      traceBowlPath();
      ctx.stroke();

      /* Glossy inner carved wood sheen */
      ctx.strokeStyle = 'rgba(255,235,200,0.42)';
      ctx.lineWidth = 2.6;
      traceBowlPath();
      ctx.stroke();
    }
    ctx.restore();
  }

  /* Specialized illustrated art renderers in collider-local coordinates */
  function drawSpecializedArt(ctx, col, art, time, emoState, itemCenter, isPrimary) {
    var w = col.w || (col.r ? col.r * 2 : 90);
    var h = col.h || (col.r ? col.r * 2 : 24);
    var r = col.r || Math.min(w, h) * 0.5;

    /* ---- Living Character Targets ---- */
    if (art === 'mallard_duck' || art === 'hell_duck_seesaw') {
      drawMallardDuck(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'golden_retriever' || art === 'shiba_head') {
      drawDogHead(ctx, w, h, art === 'shiba_head', time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'bald_boss' || art === 'hell_boss_ice_dome') {
      drawBaldBoss(ctx, w, h, time, emoState, itemCenter, col);
      if (art === 'hell_boss_ice_dome') {
        /* Frosted ice-glaze shimmer on the Hell icy bald boss dome! */
        ctx.fillStyle = 'rgba(170,238,255,0.34)';
        ctx.beginPath();
        ctx.ellipse(0, -Math.max(h * 0.42, 22), Math.max(w * 0.44, 30), 10, 0, 0, TAU);
        ctx.fill();
      }
      return true;
    }
    if (art === 'orange_cat' || art === 'lucky_cat_arm') {
      drawCatCharacter(ctx, w, h, art === 'lucky_cat_arm', time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'sneezing_grandpa') {
      drawSneezingGrandpa(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'yawning_hippo') {
      drawYawningHippo(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'hanging_sloth') {
      drawHangingSloth(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'wobbly_penguin') {
      drawWobblyPenguin(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'giraffe_horns') {
      drawGiraffeHorns(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'office_cactus' || art === 'hell_cactus_canyon') {
      drawOfficeCactus(ctx, col, w, h, time, emoState, itemCenter);
      return true;
    }
    if (art === 'alien_antenna') {
      drawAlienAntenna(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'astronaut_helmet') {
      drawAstronautHelmet(ctx, w, h, time, emoState, itemCenter, col);
      return true;
    }
    if (art === 'venus_shoulder' || art === 'thinker_brow' || art === 'mona_frame_top') {
      drawMuseumLivingMasterpiece(ctx, art, w, h, time, emoState, itemCenter, col);
      return true;
    }

    /* ---- Hell Orbiting Shredder Hazard Sawblades (L69 + Hell shredders!) ---- */
    if ((art === 'hell_orbit_shredder' || art === 'paper_shredder_slot') && col.role === 'hazard') {
      var sr = Math.max(r, 15);
      ctx.save();
      ctx.rotate(time * 9);
      ctx.fillStyle = '#D9E2EC';
      ctx.strokeStyle = '#2B1810';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (var t = 0; t < 16; t++) {
        var a = (t / 16) * TAU;
        var rr = (t % 2 === 0) ? (sr + 3) : (sr * 0.7);
        if (t === 0) ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
        else ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E03B2B';
      ctx.beginPath();
      ctx.arc(0, 0, sr * 0.32, 0, TAU);
      ctx.fill();
      ctx.restore();
      return true;
    }

    /* ---- Signature Tactile Non-Living Targets ---- */
    if (art === 'ceramic_plate' || art === 'michelin_gold_plate' || art === 'hell_triple_trampoline') {
      drawCeramicPlate(ctx, w, h, art !== 'ceramic_plate');
      return true;
    }
    if (art === 'pot_lid' || art === 'pan_tower') {
      drawPotLid(ctx, w, h);
      return true;
    }
    if (art === 'instant_noodle') {
      drawInstantNoodleCup(ctx, w, h, time);
      return true;
    }
    if (art === 'wooden_stairs' || art === 'headwind_stairs' || art === 'hell_headwind_stairs') {
      drawWoodenStairTread(ctx, w, h);
      return true;
    }
    if (art === 'waffle_grid') {
      drawWaffleGrid(ctx, w, h);
      return true;
    }
    if (art === 'ceiling_fan' || art === 'hell_fan_duct') {
      drawCeilingFanBlade(ctx, w, h, time);
      return true;
    }
    if (art === 'milktea_straw') {
      drawMilkTeaCup(ctx, w, h);
      return true;
    }
    if (art === 'wax_envelope' || art === 'year_end_envelope' || art === 'moving_razor_envelope' || art === 'hell_moving_envelope') {
      drawWaxEnvelope(ctx, w, h, art === 'year_end_envelope' || art === 'hell_moving_envelope');
      return true;
    }
    if (art === 'tilted_mug') {
      drawTiltedMug(ctx, w, h, time);
      return true;
    }
    if (art === 'enter_key') {
      drawEnterKey(ctx, w, h);
      return true;
    }
    if (art === 'punch_clock' || art === 'paper_shredder_slot' || art === 'projector_arm') {
      drawOfficeMachine(ctx, art, w, h, time);
      return true;
    }
    if (art === 'paper_stack' || art === 'whiteboard_tray' || art === 'office_chair') {
      drawOfficeDeskProp(ctx, art, w, h);
      return true;
    }
    if (art === 'balloon_bunch') {
      drawBalloonBunch(ctx, r, time);
      return true;
    }
    if (art === 'hamster_wheel') {
      drawHamsterWheel(ctx, r, time);
      return true;
    }
    if (art === 'park_seesaw') {
      drawParkSeesaw(ctx, w, h);
      return true;
    }
    if (art === 'swinging_chandelier') {
      drawSwingingChandelier(ctx, w, h, time);
      return true;
    }
    if (art === 'antique_scale' || art === 'cello_scroll' || art === 'royal_crown' ||
        art === 'glass_case_edge' || art === 'hourglass_waist' || art === 'gramophone_horn') {
      drawLouvreArtifact(ctx, art, w, h, time);
      return true;
    }
    if (art === 'station_handrail' || art === 'rotating_airlock' || art === 'bouncy_asteroids' ||
        art === 'rover_mast' || art === 'rocket_fin' || art === 'orbit_curve' || art === 'moon_crater_rim') {
      drawSpaceProp(ctx, art, w, h, r, time);
      return true;
    }

    return false;
  }

  /* ---------------- Shared Expressive 4-State Living Face Rig ---------------- */

  function drawExpressiveFace(ctx, fx, fy, scale, emoState, itemCenter, col, style) {
    var state = (emoState && emoState.state) ? emoState.state : 'idle';
    var blink = emoState ? !!emoState.isBlinking : false;
    var s = scale || 1;
    var st = style || {};

    /* Real-time pupil tracking vector toward flying sausage */
    var lookX = 0;
    var lookY = -0.2;
    if (itemCenter && col) {
      var dx = itemCenter.x - (col.x + fx);
      var dy = itemCenter.y - (col.y + fy);
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      lookX = clamp(dx / d, -1, 1);
      lookY = clamp(dy / d, -1, 1);
    }

    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(s, s);

    var eyeSpan = st.eyeSpan || 14;
    var eyeR = st.eyeR || 5.4;
    var browColor = st.browColor || '#2C170E';

    /* Cheek impact blush on bonk or happy crowned */
    if (state === 'bonk' || (state === 'crowned' && st.happyCrowned)) {
      ctx.fillStyle = state === 'bonk' ? 'rgba(238,84,68,0.48)' : 'rgba(255,148,148,0.40)';
      ctx.beginPath();
      ctx.ellipse(-eyeSpan - 3, 7, 6, 3.6, 0, 0, TAU);
      ctx.ellipse(eyeSpan + 3, 7, 6, 3.6, 0, 0, TAU);
      ctx.fill();
    }

    /* Eyes */
    for (var side = -1; side <= 1; side += 2) {
      var ex = side * eyeSpan;
      if (state === 'bonk') {
        /* Comic > < impact squint */
        ctx.strokeStyle = '#2A140C';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        if (side < 0) {
          ctx.moveTo(ex - 4, -4);
          ctx.lineTo(ex + 3, 0);
          ctx.lineTo(ex - 4, 4);
        } else {
          ctx.moveTo(ex + 4, -4);
          ctx.lineTo(ex - 3, 0);
          ctx.lineTo(ex + 4, 4);
        }
        ctx.stroke();
      } else if (state === 'crowned' && st.happyCrowned) {
        /* Happy dog ^ ^ squinting arcs */
        ctx.strokeStyle = '#2A140C';
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(ex, 2, 5, PI * 1.15, PI * 1.85);
        ctx.stroke();
      } else if (blink && state === 'idle') {
        /* Natural blinking curved lid */
        ctx.strokeStyle = '#2A140C';
        ctx.lineWidth = 2.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ex - eyeR, 0);
        ctx.quadraticCurveTo(ex, 2.5, ex + eyeR, 0);
        ctx.stroke();
      } else {
        /* Expressive glossy whites + tracking pupils */
        var rMod = (state === 'anticipation') ? 1.16 : 1.0;
        var er = eyeR * rMod;
        ctx.fillStyle = st.scleraColor || '#FFFDF8';
        ctx.beginPath();
        ctx.arc(ex, 0, er, 0, TAU);
        ctx.fill();
        ctx.strokeStyle = '#2A140C';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        var px = (state === 'crowned') ? -0.45 * er * 0.55 : lookX * er * 0.42;
        var py = (state === 'crowned') ? -er * 0.48 : lookY * er * 0.42;
        ctx.fillStyle = st.pupilColor || '#1C110C';
        ctx.beginPath();
        ctx.arc(ex + px, py, er * 0.52, 0, TAU);
        ctx.fill();
        /* Pixar eye specular catchlight */
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(ex + px - er * 0.18, py - er * 0.2, er * 0.2, 0, TAU);
        ctx.fill();

        /* Deadpan heavy eyelid on crowned side-eye */
        if (state === 'crowned' && !st.happyCrowned) {
          ctx.fillStyle = st.lidColor || 'rgba(42,20,12,0.22)';
          ctx.beginPath();
          ctx.rect(ex - er - 1, -er - 1, (er + 1) * 2, er * 0.72);
          ctx.fill();
          ctx.strokeStyle = '#2A140C';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(ex - er - 1, -er * 0.28);
          ctx.lineTo(ex + er + 1, -er * 0.28);
          ctx.stroke();
        }
      }

      /* Eyebrows */
      ctx.strokeStyle = browColor;
      ctx.lineWidth = st.browWidth || 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (state === 'anticipation') {
        ctx.moveTo(ex - 5, -eyeR - 5);
        ctx.quadraticCurveTo(ex, -eyeR - 9, ex + 5, -eyeR - 5);
      } else if (state === 'bonk') {
        ctx.moveTo(ex - 5, -eyeR - (side < 0 ? 5 : 2));
        ctx.lineTo(ex + 5, -eyeR - (side < 0 ? 2 : 5));
      } else if (state === 'crowned' && !st.happyCrowned) {
        /* Hilarious flat disbelief brow */
        ctx.moveTo(ex - 6, -eyeR - 3.5);
        ctx.lineTo(ex + 6, -eyeR - 3.5);
      } else {
        ctx.moveTo(ex - 4.5, -eyeR - 3);
        ctx.quadraticCurveTo(ex, -eyeR - 4.5, ex + 4.5, -eyeR - 3);
      }
      ctx.stroke();
    }

    /* Mouth (unless caller draws custom duck bill/snout) */
    if (!st.noMouth) {
      var my = (st.mouthY !== undefined) ? st.mouthY : 11;
      ctx.strokeStyle = '#2A140C';
      ctx.lineWidth = 2.1;
      ctx.lineCap = 'round';
      if (state === 'anticipation') {
        ctx.fillStyle = '#7A2424';
        ctx.beginPath();
        ctx.ellipse(0, my, 4.2, 5.2, 0, 0, TAU);
        ctx.fill();
        ctx.stroke();
      } else if (state === 'bonk') {
        ctx.beginPath();
        ctx.moveTo(-6, my + 1);
        ctx.quadraticCurveTo(-3, my - 3, 0, my + 1);
        ctx.quadraticCurveTo(3, my + 4, 6, my);
        ctx.stroke();
      } else if (state === 'crowned') {
        if (st.happyCrowned) {
          /* Happy dog smile + pink panting tongue */
          ctx.beginPath();
          ctx.arc(0, my - 3, 7, 0.1 * PI, 0.9 * PI);
          ctx.stroke();
          ctx.fillStyle = '#F27D8D';
          ctx.beginPath();
          ctx.ellipse(0, my + 4, 4.2, 5.5, 0, 0, TAU);
          ctx.fill();
          ctx.stroke();
        } else {
          /* Flat deadpan line */
          ctx.beginPath();
          ctx.moveTo(-6, my);
          ctx.lineTo(6, my);
          ctx.stroke();
        }
      } else {
        ctx.beginPath();
        ctx.arc(0, my - 3, 5, 0.15 * PI, 0.85 * PI);
        ctx.stroke();
      }
    }

    /* Comic blue sweat drop on bonk or crowned disbelief */
    if (state === 'bonk' || (state === 'crowned' && !st.happyCrowned)) {
      ctx.fillStyle = '#7BD4FF';
      ctx.strokeStyle = '#224C6B';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(eyeSpan + 11, -11);
      ctx.quadraticCurveTo(eyeSpan + 15, -4, eyeSpan + 11, -1);
      ctx.quadraticCurveTo(eyeSpan + 7, -4, eyeSpan + 11, -11);
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  /* ---------------- Organic Multi-Part Bezier Living Character Renderers ---------------- */

  function drawMallardDuck(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.50, 36);
    var rh = Math.max(h * 0.58, 34);
    var state = emoState ? emoState.state : 'idle';
    var openBill = (state === 'anticipation' || state === 'bonk') ? 5.5 : 0;
    var breath = Math.sin(time * 2.6) * 1.2;

    /* Grounded contact shadow under tucked webbed feet */
    drawSoftShadow(ctx, 10, rh + 50, rw * 1.38, 12, 0.34);

    /* Orange webbed feet firmly grounded */
    ctx.fillStyle = '#E8832A';
    ctx.strokeStyle = '#2B160C';
    ctx.lineWidth = 2.2;
    for (var fi = 0; fi < 2; fi++) {
      var fx = fi === 0 ? -12 : 16;
      var fy = rh + 43;
      ctx.beginPath();
      ctx.moveTo(fx + 2, fy - 7);
      ctx.lineTo(fx - 13, fy + 4);
      ctx.quadraticCurveTo(fx - 2, fy + 8, fx + 9, fy + 4);
      ctx.lineTo(fx + 8, fy - 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    /* Sculpted feathered duck torso: warm mahogany chestnut breast + ash-silver flank + curled drake tail */
    ctx.save();
    ctx.translate(0, breath * 0.6);
    var bodyG = ctx.createLinearGradient(-rw * 0.9, rh + 2, rw * 1.6, rh + 44);
    bodyG.addColorStop(0, '#9B5836');
    bodyG.addColorStop(0.38, '#7A3E24');
    bodyG.addColorStop(0.55, '#CFC9BF');
    bodyG.addColorStop(0.88, '#9E968A');
    bodyG.addColorStop(1, '#615B54');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bodyG;
    ctx.strokeStyle = '#26140C';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.56, rh + 2);
    ctx.bezierCurveTo(-rw * 1.05, rh + 14, -rw * 0.85, rh + 44, -rw * 0.1, rh + 46);
    ctx.bezierCurveTo(rw * 0.68, rh + 48, rw * 1.25, rh + 40, rw * 1.56, rh + 16);
    /* Iconic curled Mallard drake tail feather */
    ctx.quadraticCurveTo(rw * 1.66, rh + 3, rw * 1.44, rh + 2);
    ctx.quadraticCurveTo(rw * 1.28, rh + 11, rw * 1.04, rh + 8);
    ctx.bezierCurveTo(rw * 0.72, rh + 2, rw * 0.44, rh - 2, rw * 0.36, rh - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Folded layered wing silhouette with iridescent royal-blue Mallard speculum patch */
    var wingG = ctx.createLinearGradient(0, rh + 8, rw * 1.2, rh + 36);
    wingG.addColorStop(0, '#A89B8C');
    wingG.addColorStop(0.6, '#786D61');
    wingG.addColorStop(1, '#4C433B');
    ctx.fillStyle = '#000000'; ctx.fillStyle = wingG;
    ctx.beginPath();
    ctx.moveTo(2, rh + 12);
    ctx.bezierCurveTo(rw * 0.55, rh + 6, rw * 1.08, rh + 12, rw * 1.28, rh + 24);
    ctx.bezierCurveTo(rw * 0.92, rh + 38, rw * 0.34, rh + 38, -2, rh + 26);
    ctx.quadraticCurveTo(-8, rh + 18, 2, rh + 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* Royal-blue iridescent wing speculum + white edge bar */
    ctx.fillStyle = '#2B5EA8';
    ctx.beginPath();
    ctx.ellipse(rw * 0.62, rh + 24, rw * 0.28, 5.5, -0.14, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#F7F2E6';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(rw * 0.36, rh + 29);
    ctx.quadraticCurveTo(rw * 0.64, rh + 28, rw * 0.88, rh + 22);
    ctx.stroke();
    /* Layered scalloped chestnut breast feathers (hand-painted overlapping rows) */
    ctx.strokeStyle = 'rgba(255,216,178,0.28)';
    ctx.lineWidth = 1.7;
    var fRows = [
      [-rw * 0.58, rh + 19], [-rw * 0.36, rh + 22], [-rw * 0.14, rh + 24],
      [-rw * 0.46, rh + 31], [-rw * 0.22, rh + 34], [0, rh + 36]
    ];
    for (var fr = 0; fr < fRows.length; fr++) {
      ctx.beginPath();
      ctx.arc(fRows[fr][0], fRows[fr][1], 9, 0.18 * PI, 0.86 * PI);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(58,24,10,0.22)';
    ctx.lineWidth = 1.4;
    for (var fr2 = 0; fr2 < fRows.length; fr2++) {
      ctx.beginPath();
      ctx.arc(fRows[fr2][0], fRows[fr2][1] + 2, 9, 0.22 * PI, 0.82 * PI);
      ctx.stroke();
    }
    ctx.restore();

    /* Organic S-curved emerald neck & sculpted curved white collar ring */
    var neckG = ctx.createLinearGradient(-rw * 0.55, rh - 18, rw * 0.48, rh + 8);
    neckG.addColorStop(0, '#279B74');
    neckG.addColorStop(0.55, '#136B50');
    neckG.addColorStop(1, '#0A3B2D');
    ctx.fillStyle = '#000000'; ctx.fillStyle = neckG;
    ctx.strokeStyle = '#1E140E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.46, rh - 14);
    ctx.bezierCurveTo(-rw * 0.52, rh - 2, -rw * 0.58, rh + 6, -rw * 0.48, rh + 10);
    ctx.quadraticCurveTo(-2, rh + 16, rw * 0.44, rh + 8);
    ctx.bezierCurveTo(rw * 0.46, rh - 2, rw * 0.38, rh - 12, rw * 0.32, rh - 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Curved 3D white Mallard neck ring */
    ctx.fillStyle = '#FCF7EE';
    ctx.beginPath();
    ctx.moveTo(-rw * 0.52, rh + 3);
    ctx.quadraticCurveTo(-2, rh + 13, rw * 0.46, rh + 3);
    ctx.lineTo(rw * 0.48, rh + 10);
    ctx.quadraticCurveTo(-2, rh + 20, -rw * 0.54, rh + 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Sculpted anatomical Mallard head silhouette (domed flat-ish crown, brow curve, cheek feather tuft, nape) */
    var hg = ctx.createRadialGradient(-rw * 0.28, -rh * 0.36, 4, 0, -2, rw * 1.28);
    hg.addColorStop(0, '#44CC9C');
    hg.addColorStop(0.45, '#1A8564');
    hg.addColorStop(0.82, '#0F5441');
    hg.addColorStop(1, '#092D26');
    ctx.fillStyle = '#000000'; ctx.fillStyle = hg;
    ctx.strokeStyle = '#1C130D';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    /* Forehead -> flat-ish balance crown -> sculpted nape with feather tuft -> plump feathered cheek */
    ctx.moveTo(-rw * 0.88, -rh * 0.14);
    ctx.bezierCurveTo(-rw * 0.90, -rh * 0.68, -rw * 0.52, -rh * 0.90, 0, -rh * 0.88);
    ctx.bezierCurveTo(rw * 0.58, -rh * 0.88, rw * 0.96, -rh * 0.60, rw * 0.92, -rh * 0.10);
    /* Subtle nape feather crest tuft on right back of head */
    ctx.lineTo(rw * 1.04, 2);
    ctx.quadraticCurveTo(rw * 0.92, rh * 0.24, rw * 0.78, rh * 0.38);
    ctx.bezierCurveTo(rw * 0.64, rh * 0.72, rw * 0.24, rh * 0.86, -rw * 0.14, rh * 0.84);
    ctx.bezierCurveTo(-rw * 0.64, rh * 0.82, -rw * 0.92, rh * 0.42, -rw * 0.88, -rh * 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Iridescent emerald-gold rim highlight along crown & brow */
    ctx.fillStyle = 'rgba(182,255,222,0.34)';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.14, -rh * 0.62, rw * 0.46, 5.5, -0.06, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(72,190,235,0.22)';
    ctx.beginPath();
    ctx.ellipse(rw * 0.52, -rh * 0.20, rw * 0.22, rh * 0.34, 0.24, 0, TAU);
    ctx.fill();

    /* 3D contoured olive-gold spatulate duck bill integrated seamlessly into cheek */
    var billLen = Math.max(32, rw * 0.88);
    var bx0 = -rw * 0.78;
    var bxT = bx0 - billLen;
    ctx.strokeStyle = '#26140C';
    ctx.lineWidth = 2.4;
    /* Hinged lower mandible */
    var lg = ctx.createLinearGradient(0, 4, 0, 18 + openBill);
    lg.addColorStop(0, '#E8AE2C');
    lg.addColorStop(1, '#B36C12');
    ctx.fillStyle = '#000000'; ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(bx0 + 4, 5);
    ctx.quadraticCurveTo(bxT + 10, 9 + openBill, bxT + 5, 11 + openBill * 1.45);
    ctx.quadraticCurveTo(bxT + billLen * 0.52, 18 + openBill * 1.6, bx0 + 5, 15);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    if (openBill > 0) {
      ctx.fillStyle = '#D9585A';
      ctx.beginPath();
      ctx.moveTo(bx0 + 3, 6);
      ctx.quadraticCurveTo(bxT + billLen * 0.46, 7 + openBill * 0.85, bxT + 10, 8 + openBill);
      ctx.lineTo(bx0 + 3, 11);
      ctx.closePath();
      ctx.fill();
    }
    /* Upper spatulate bill with culmen curve, nostril & dark bean nail */
    var bg = ctx.createLinearGradient(0, -10, 0, 9);
    bg.addColorStop(0, '#FFE785');
    bg.addColorStop(0.52, '#F7C638');
    bg.addColorStop(1, '#D48C18');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(bx0 + 6, -9);
    ctx.bezierCurveTo(bx0 - billLen * 0.35, -10 - openBill * 0.25, bxT + 8, -7 - openBill * 0.5, bxT + 2, -2 - openBill * 0.45);
    ctx.bezierCurveTo(bxT - 5, 3 - openBill * 0.35, bxT + 4, 9 - openBill * 0.25, bxT + 14, 9 - openBill * 0.15);
    ctx.quadraticCurveTo(bx0 - billLen * 0.25, 10, bx0 + 6, 8);
    ctx.quadraticCurveTo(bx0 + 11, 0, bx0 + 6, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* Bill tip nail, nostril, and glossy studio highlight */
    ctx.fillStyle = '#B87414';
    ctx.beginPath();
    ctx.ellipse(bxT + 3.5, 2.5 - openBill * 0.35, 3.6, 4.4, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#6B3E0C';
    ctx.beginPath();
    ctx.ellipse(bx0 - billLen * 0.28, -3.2, 2.8, 1.4, -0.22, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,252,226,0.65)';
    ctx.beginPath();
    ctx.ellipse(bx0 - billLen * 0.52, -5.0, billLen * 0.24, 1.8, -0.06, 0, TAU);
    ctx.fill();

    drawExpressiveFace(ctx, -6, -4, 1.04, emoState, itemCenter, col, {
      eyeSpan: 13,
      eyeR: 5.8,
      noMouth: true,
      browColor: '#0A2C22',
      lidColor: 'rgba(14,82,62,0.48)'
    });
  }

  function drawDogHead(ctx, w, h, isShiba, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.50, 40);
    var rh = Math.max(h * 0.58, 36);
    var state = emoState ? emoState.state : 'idle';
    var jawOpen = (state === 'anticipation') ? 8 : ((state === 'crowned') ? 6 : ((state === 'bonk') ? 4 : 2));
    var breath = Math.sin(time * 3.1) * 1.2;

    drawSoftShadow(ctx, 4, rh + 42, rw * 1.24, 11, 0.30);

    /* Grounded fluffy canine shoulders, neck & golden chest ruff seamlessly connecting to skull */
    var chestG = ctx.createLinearGradient(-rw, rh - 18, rw, rh + 48);
    if (isShiba) {
      chestG.addColorStop(0, '#FFF5DF');
      chestG.addColorStop(0.55, '#E49B4C');
      chestG.addColorStop(1, '#AE6322');
    } else {
      chestG.addColorStop(0, '#FDE3A0');
      chestG.addColorStop(0.55, '#DFA148');
      chestG.addColorStop(1, '#AA6D22');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = chestG;
    ctx.strokeStyle = '#2D190E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.62, rh - 20);
    ctx.bezierCurveTo(-rw * 1.06, rh + 2, -rw * 1.08, rh + 38, -rw * 0.68, rh + 46);
    ctx.lineTo(rw * 0.84, rh + 46);
    ctx.bezierCurveTo(rw * 1.18, rh + 36, rw * 1.14, rh + 0, rw * 0.68, rh - 20);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Fluffy layered cream chest ruff tufts */
    ctx.fillStyle = isShiba ? '#FFF8E8' : '#FDECC0';
    ctx.beginPath();
    ctx.moveTo(-rw * 0.48, rh - 4);
    ctx.quadraticCurveTo(-rw * 0.58, rh + 14, -rw * 0.36, rh + 22);
    ctx.quadraticCurveTo(-rw * 0.24, rh + 34, 0, rh + 28);
    ctx.quadraticCurveTo(rw * 0.26, rh + 34, rw * 0.38, rh + 20);
    ctx.quadraticCurveTo(rw * 0.52, rh + 12, rw * 0.42, rh - 4);
    ctx.closePath();
    ctx.fill();

    /* Cute red collar & golden brass name tag hugging the neck cleanly */
    ctx.fillStyle = '#C9382E';
    ctx.beginPath();
    ctx.moveTo(-rw * 0.66, rh - 10);
    ctx.quadraticCurveTo(0, rh + 8, rw * 0.68, rh - 10);
    ctx.lineTo(rw * 0.72, rh - 1);
    ctx.quadraticCurveTo(0, rh + 17, -rw * 0.70, rh - 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F7CA48';
    ctx.beginPath();
    ctx.arc(-rw * 0.04, rh + 12, 6, 0, TAU);
    ctx.fill();
    ctx.stroke();

    /* Two cozy front golden paws resting right on the countertop */
    ctx.fillStyle = isShiba ? '#FCE8C2' : '#F5C778';
    for (var pi = 0; pi < 2; pi++) {
      var px = pi === 0 ? -rw * 0.42 : rw * 0.34;
      ctx.beginPath();
      ctx.ellipse(px, rh + 43, 15, 8.5, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }

    /* Back floppy ear (far left side behind skull) */
    ctx.fillStyle = isShiba ? '#C4772C' : '#B57426';
    if (!isShiba) {
      ctx.beginPath();
      ctx.moveTo(-rw * 0.56, -rh * 0.46);
      ctx.bezierCurveTo(-rw * 1.12, -rh * 0.34, -rw * 1.18, rh * 0.38, -rw * 0.86, rh * 0.52);
      ctx.bezierCurveTo(-rw * 0.62, rh * 0.58, -rw * 0.52, rh * 0.14, -rw * 0.50, -rh * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      for (var s = -1; s <= 1; s += 2) {
        ctx.fillStyle = '#D98C3E';
        ctx.beginPath();
        ctx.moveTo(s * rw * 0.28, -rh * 0.70);
        ctx.quadraticCurveTo(s * rw * 0.68, -rh * 1.24, s * rw * 0.86, -rh * 1.14);
        ctx.quadraticCurveTo(s * rw * 0.96, -rh * 0.70, s * rw * 0.80, -rh * 0.24);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FCE6C2';
        ctx.beginPath();
        ctx.moveTo(s * rw * 0.42, -rh * 0.66);
        ctx.lineTo(s * rw * 0.76, -rh * 0.98);
        ctx.lineTo(s * rw * 0.76, -rh * 0.40);
        ctx.closePath();
        ctx.fill();
      }
    }

    /* Sculpted 3-quarter canine cranium + fluffy cheek fur tufts */
    var fg = ctx.createRadialGradient(-10, -14, 5, 4, 0, rw * 1.32);
    fg.addColorStop(0, isShiba ? '#F9C378' : '#FFE6A8');
    fg.addColorStop(0.58, isShiba ? '#DC8A38' : '#E2A44B');
    fg.addColorStop(1, isShiba ? '#A85C1E' : '#B37322');
    ctx.fillStyle = '#000000'; ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.74, -rh * 0.24);
    ctx.bezierCurveTo(-rw * 0.76, -rh * 0.80, -rw * 0.26, -rh * 0.92, rw * 0.16, -rh * 0.88);
    ctx.bezierCurveTo(rw * 0.72, -rh * 0.84, rw * 0.96, -rh * 0.42, rw * 0.90, rh * 0.08);
    /* Fluffy cheek tuft on right side */
    ctx.lineTo(rw * 1.02, rh * 0.28);
    ctx.quadraticCurveTo(rw * 0.86, rh * 0.56, rw * 0.58, rh * 0.74);
    ctx.bezierCurveTo(rw * 0.20, rh * 0.94, -rw * 0.36, rh * 0.90, -rw * 0.68, rh * 0.64);
    ctx.bezierCurveTo(-rw * 0.86, rh * 0.42, -rw * 0.80, rh * 0.04, -rw * 0.74, -rh * 0.24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Shiba creamy urajiro cheeks & brow dots */
    if (isShiba) {
      ctx.fillStyle = '#FFF5DE';
      ctx.beginPath();
      ctx.ellipse(-rw * 0.12, rh * 0.38, rw * 0.62, rh * 0.42, 0, 0, TAU);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(-rw * 0.26, -rh * 0.36, 5.5, 3.6, -0.2, 0, TAU);
      ctx.ellipse(rw * 0.16, -rh * 0.36, 5.5, 3.6, 0.2, 0, TAU);
      ctx.fill();
    }

    /* Sculpted protruding canine muzzle/snout facing slightly left toward pan + hinged lower jaw */
    var mx = -rw * 0.22;
    var my = rh * 0.20;
    /* Lower jaw + cute panting pink tongue */
    ctx.fillStyle = isShiba ? '#F5E2C0' : '#E3B064';
    ctx.beginPath();
    ctx.moveTo(mx - 24, my + 8);
    ctx.quadraticCurveTo(mx - 28, my + 16 + jawOpen, mx - 8, my + 20 + jawOpen);
    ctx.quadraticCurveTo(mx + 14, my + 20 + jawOpen * 0.6, mx + 20, my + 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (jawOpen >= 4) {
      /* Inner mouth & wagging pink tongue */
      ctx.fillStyle = '#6E2228';
      ctx.beginPath();
      ctx.ellipse(mx - 4, my + 10 + jawOpen * 0.3, 14, 5 + jawOpen * 0.35, 0, 0, TAU);
      ctx.fill();
      var wag = Math.sin(time * 11) * 1.8;
      ctx.fillStyle = '#F58496';
      ctx.beginPath();
      ctx.moveTo(mx - 10, my + 10);
      ctx.bezierCurveTo(mx - 12 + wag, my + 24 + jawOpen, mx + 6 + wag, my + 25 + jawOpen, mx + 4, my + 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    /* Upper plush muzzle bridge */
    var muzG = ctx.createRadialGradient(mx - 8, my - 4, 3, mx, my + 2, 32);
    muzG.addColorStop(0, '#FFF9EB');
    muzG.addColorStop(0.65, isShiba ? '#FAE5BF' : '#F7D28E');
    muzG.addColorStop(1, isShiba ? '#D99E56' : '#D19340');
    ctx.fillStyle = '#000000'; ctx.fillStyle = muzG;
    ctx.beginPath();
    ctx.moveTo(mx - 26, my - 4);
    ctx.bezierCurveTo(mx - 34, my + 6, mx - 24, my + 16, mx - 8, my + 13);
    ctx.quadraticCurveTo(mx + 10, my + 17, mx + 24, my + 7);
    ctx.bezierCurveTo(mx + 26, my - 6, mx + 8, my - 14, mx - 12, my - 12);
    ctx.quadraticCurveTo(mx - 22, my - 10, mx - 26, my - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Wet glossy heart-shaped canine nose + specular catchlight */
    ctx.fillStyle = '#24140E';
    ctx.beginPath();
    ctx.moveTo(mx - 22, my - 6);
    ctx.bezierCurveTo(mx - 28, my - 12, mx - 12, my - 14, mx - 8, my - 7);
    ctx.bezierCurveTo(mx - 6, my - 1, mx - 14, my + 4, mx - 18, my + 3);
    ctx.bezierCurveTo(mx - 24, my + 2, mx - 24, my - 3, mx - 22, my - 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.beginPath();
    ctx.ellipse(mx - 19, my - 8.5, 3.2, 1.6, -0.3, 0, TAU);
    ctx.fill();

    /* Foreground velvety floppy Golden Retriever ear draping along right cheek */
    if (!isShiba) {
      var earG = ctx.createLinearGradient(rw * 0.45, -rh * 0.5, rw * 1.1, rh * 0.65);
      earG.addColorStop(0, '#E0A146');
      earG.addColorStop(0.55, '#BD7B28');
      earG.addColorStop(1, '#8F5618');
      ctx.fillStyle = '#000000'; ctx.fillStyle = earG;
      ctx.beginPath();
      ctx.moveTo(rw * 0.56, -rh * 0.48);
      ctx.bezierCurveTo(rw * 1.12, -rh * 0.36, rw * 1.24, rh * 0.38, rw * 0.88, rh * 0.68);
      ctx.bezierCurveTo(rw * 0.64, rh * 0.78, rw * 0.46, rh * 0.52, rw * 0.50, rh * 0.14);
      ctx.quadraticCurveTo(rw * 0.52, -rh * 0.16, rw * 0.56, -rh * 0.48);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,232,175,0.34)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rw * 0.76, -rh * 0.24);
      ctx.quadraticCurveTo(rw * 0.96, rh * 0.12, rw * 0.82, rh * 0.48);
      ctx.stroke();
    }

    drawExpressiveFace(ctx, -rw * 0.08, -rh * 0.16 + breath * 0.3, 0.98, emoState, itemCenter, col, {
      eyeSpan: 15,
      eyeR: 5.5,
      noMouth: true,
      happyCrowned: true,
      browColor: isShiba ? '#B56620' : '#8A571A'
    });
  }

  function drawBaldBoss(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 36);
    var rh = Math.max(h * 0.58, 38);
    drawSoftShadow(ctx, 0, rh + 36, rw * 1.35, 11, 0.32);

    /* Tailored charcoal-navy executive blazer shoulders + lapels + crisp white dress shirt + silk tie */
    var suitG = ctx.createLinearGradient(-rw * 1.35, rh - 2, rw * 1.35, rh + 38);
    suitG.addColorStop(0, '#3D4D66');
    suitG.addColorStop(0.5, '#253145');
    suitG.addColorStop(1, '#18202E');
    ctx.fillStyle = '#000000'; ctx.fillStyle = suitG;
    ctx.strokeStyle = '#141922';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 1.32, rh + 36);
    ctx.bezierCurveTo(-rw * 1.36, rh + 10, -rw * 1.06, rh - 4, -rw * 0.42, rh - 6);
    ctx.lineTo(rw * 0.42, rh - 6);
    ctx.bezierCurveTo(rw * 1.06, rh - 4, rw * 1.36, rh + 10, rw * 1.32, rh + 36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Neck & pressed V-collar white dress shirt */
    ctx.fillStyle = '#E0A47C';
    roundRectPath(ctx, -14, rh - 14, 28, 18, 6);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FAFBFD';
    ctx.beginPath();
    ctx.moveTo(-22, rh - 6);
    ctx.lineTo(0, rh + 24);
    ctx.lineTo(22, rh - 6);
    ctx.lineTo(14, rh - 10);
    ctx.lineTo(0, rh + 4);
    ctx.lineTo(-14, rh - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Tailored blazer lapels */
    ctx.fillStyle = '#2F3D54';
    ctx.beginPath();
    ctx.moveTo(-22, rh - 6);
    ctx.lineTo(-34, rh + 8);
    ctx.lineTo(-24, rh + 12);
    ctx.lineTo(-28, rh + 22);
    ctx.lineTo(0, rh + 32);
    ctx.lineTo(-12, rh + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(22, rh - 6);
    ctx.lineTo(34, rh + 8);
    ctx.lineTo(24, rh + 12);
    ctx.lineTo(28, rh + 22);
    ctx.lineTo(0, rh + 32);
    ctx.lineTo(12, rh + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Knotted crimson silk power tie with diagonal weave stripe */
    ctx.fillStyle = '#C93034';
    ctx.beginPath();
    ctx.moveTo(-5.5, rh + 1);
    ctx.lineTo(5.5, rh + 1);
    ctx.lineTo(4, rh + 9);
    ctx.lineTo(-4, rh + 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-4, rh + 9);
    ctx.lineTo(4, rh + 9);
    ctx.lineTo(7, rh + 34);
    ctx.lineTo(0, rh + 36);
    ctx.lineTo(-7, rh + 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,212,188,0.36)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-4, rh + 16);
    ctx.lineTo(5, rh + 21);
    ctx.moveTo(-5, rh + 25);
    ctx.lineTo(6, rh + 30);
    ctx.stroke();

    /* Sculpted human ears with inner helix fold */
    ctx.fillStyle = '#EEB48C';
    ctx.strokeStyle = '#2E1A12';
    ctx.lineWidth = 2.2;
    for (var es = -1; es <= 1; es += 2) {
      ctx.beginPath();
      ctx.moveTo(es * (rw * 0.92), -6);
      ctx.bezierCurveTo(es * (rw + 12), -10, es * (rw + 12), 14, es * (rw * 0.88), 16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(130,72,44,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(es * (rw + 2), 4, 4, -0.5 * PI, 0.5 * PI, es < 0);
      ctx.stroke();
      ctx.strokeStyle = '#2E1A12';
      ctx.lineWidth = 2.2;
    }

    /* Organic sculpted human head contour (wide domed cranium, temple dent, subtle cheeks, tapered jaw/chin) */
    var sg = ctx.createRadialGradient(-rw * 0.26, -rh * 0.52, 4, 0, -2, rw * 1.38);
    sg.addColorStop(0, '#FFECE0');
    sg.addColorStop(0.45, '#F5BE98');
    sg.addColorStop(0.82, '#D9946C');
    sg.addColorStop(1, '#B36F4B');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.94);
    ctx.bezierCurveTo(rw * 0.64, -rh * 0.94, rw * 1.02, -rh * 0.58, rw * 0.94, -rh * 0.14);
    /* Subtle cheekbone & tapered jawline into chin */
    ctx.bezierCurveTo(rw * 0.96, rh * 0.24, rw * 0.84, rh * 0.62, rw * 0.44, rh * 0.82);
    ctx.quadraticCurveTo(0, rh * 0.96, -rw * 0.44, rh * 0.82);
    ctx.bezierCurveTo(-rw * 0.84, rh * 0.62, -rw * 0.96, rh * 0.24, -rw * 0.94, -rh * 0.14);
    ctx.bezierCurveTo(-rw * 1.02, -rh * 0.58, -rw * 0.64, -rh * 0.94, 0, -rh * 0.94);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Blinding Pixar billiard-ball dome specular gleam + sparkle star! */
    var gleam = 0.68 + 0.25 * Math.sin(time * 3.8);
    ctx.fillStyle = 'rgba(255,255,255,' + gleam.toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.24, -rh * 0.60, rw * 0.34, 6.2, -0.24, 0, TAU);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,' + (gleam * 0.55).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.46, -rh * 0.46, 5, 3, -0.5, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,252,225,' + gleam.toFixed(3) + ')';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.54, -rh * 0.68);
    ctx.lineTo(-rw * 0.32, -rh * 0.68);
    ctx.moveTo(-rw * 0.43, -rh * 0.68 - 5.5);
    ctx.lineTo(-rw * 0.43, -rh * 0.68 + 5.5);
    ctx.stroke();

    /* Sculpted salt-and-pepper temple hair tufts (fluffy wisps, not gray pills!) */
    ctx.fillStyle = '#737885';
    ctx.strokeStyle = '#2E2F36';
    ctx.lineWidth = 1.8;
    for (var hs = -1; hs <= 1; hs += 2) {
      ctx.beginPath();
      ctx.moveTo(hs * (rw * 0.94), -16);
      ctx.quadraticCurveTo(hs * (rw + 6), -12, hs * (rw * 0.98), -4);
      ctx.quadraticCurveTo(hs * (rw + 5), 2, hs * (rw * 0.92), 6);
      ctx.quadraticCurveTo(hs * (rw * 0.80), 2, hs * (rw * 0.84), -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    /* Sculpted human nose bridge */
    ctx.strokeStyle = '#9C5E3E';
    ctx.lineWidth = 2.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-1, -1);
    ctx.quadraticCurveTo(3.5, 7, -2, 10);
    ctx.stroke();

    /* Wire-rimmed executive spectacles with tinted glass & diagonal lens sheen */
    ctx.fillStyle = 'rgba(225,244,255,0.28)';
    roundRectPath(ctx, -24, -10, 19, 13, 3);
    ctx.fill();
    roundRectPath(ctx, 5, -10, 19, 13, 3);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.58)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-20, -1);
    ctx.lineTo(-12, -8);
    ctx.moveTo(9, -1);
    ctx.lineTo(17, -8);
    ctx.stroke();
    ctx.strokeStyle = '#2B323D';
    ctx.lineWidth = 2.1;
    roundRectPath(ctx, -24, -10, 19, 13, 3);
    ctx.stroke();
    roundRectPath(ctx, 5, -10, 19, 13, 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-5, -4);
    ctx.lineTo(5, -4);
    ctx.moveTo(-24, -5);
    ctx.lineTo(-rw * 0.94, -6);
    ctx.moveTo(24, -5);
    ctx.lineTo(rw * 0.94, -6);
    ctx.stroke();

    drawExpressiveFace(ctx, 0, -4.5, 0.94, emoState, itemCenter, col, {
      eyeSpan: 14.5,
      eyeR: 4.6,
      mouthY: 18,
      browWidth: 2.8,
      browColor: '#4E525E'
    });
  }

  function drawCatCharacter(ctx, w, h, isLuckyCat, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.50, 36);
    var rh = Math.max(h * 0.56, 32);
    drawSoftShadow(ctx, 2, rh + 32, rw * 1.15, 10, 0.28);

    /* Seated cat body / porcelain Maneki-neko torso */
    var bg = ctx.createRadialGradient(-8, rh + 6, 4, 0, rh + 14, rw * 1.1);
    if (isLuckyCat) {
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.7, '#EFE6D5');
      bg.addColorStop(1, '#C9BAA4');
    } else {
      bg.addColorStop(0, '#FFC074');
      bg.addColorStop(0.65, '#E3832D');
      bg.addColorStop(1, '#A65214');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = '#2D180E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.68, rh - 6);
    ctx.bezierCurveTo(-rw * 1.02, rh + 8, -rw * 0.96, rh + 32, -rw * 0.52, rh + 34);
    ctx.lineTo(rw * 0.56, rh + 34);
    ctx.bezierCurveTo(rw * 1.02, rh + 32, rw * 1.02, rh + 6, rw * 0.68, rh - 6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isLuckyCat) {
      /* Curled tabby tail wrapping gracefully on right */
      ctx.strokeStyle = '#2D180E';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rw * 0.72, rh + 26);
      ctx.bezierCurveTo(rw * 1.24, rh + 24, rw * 1.32, rh - 2, rw * 1.06, rh - 10);
      ctx.stroke();
      ctx.strokeStyle = '#E68A32';
      ctx.lineWidth = 6.5;
      ctx.stroke();
    } else {
      /* Scalloped red bib + golden koban coin + beckoning paw */
      ctx.fillStyle = '#D12E2E';
      ctx.beginPath();
      ctx.moveTo(-rw * 0.62, rh - 4);
      ctx.quadraticCurveTo(0, rh + 18, rw * 0.62, rh - 4);
      ctx.quadraticCurveTo(0, rh + 6, -rw * 0.62, rh - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F7C948';
      ctx.beginPath();
      ctx.ellipse(0, rh + 16, 11, 14, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      var wave = Math.sin(time * 4.5) * 0.24;
      ctx.save();
      ctx.translate(-rw * 0.94, rh * 0.14);
      ctx.rotate(-0.32 + wave);
      ctx.fillStyle = '#FCF8F0';
      roundRectPath(ctx, -9, -26, 18, 32, 9);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F49EA8';
      ctx.beginPath();
      ctx.arc(0, -17, 3.8, 0, TAU);
      ctx.fill();
      ctx.restore();
    }

    /* Sculpted anatomical pointed cat ears with inner pink shell */
    for (var s = -1; s <= 1; s += 2) {
      ctx.fillStyle = isLuckyCat ? '#FCF8F0' : '#E88F38';
      ctx.beginPath();
      ctx.moveTo(s * rw * 0.28, -rh * 0.72);
      ctx.quadraticCurveTo(s * rw * 0.76, -rh * 1.26, s * rw * 0.92, -rh * 1.08);
      ctx.quadraticCurveTo(s * rw * 0.96, -rh * 0.56, s * rw * 0.84, -rh * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = isLuckyCat ? '#E35B5B' : '#F4ABA2';
      ctx.beginPath();
      ctx.moveTo(s * rw * 0.44, -rh * 0.66);
      ctx.lineTo(s * rw * 0.80, -rh * 0.96);
      ctx.lineTo(s * rw * 0.78, -rh * 0.36);
      ctx.closePath();
      ctx.fill();
    }

    /* Organic feline head with fluffy side cheek tufts */
    var cg = ctx.createRadialGradient(-8, -10, 4, 0, 0, rw * 1.28);
    if (isLuckyCat) {
      cg.addColorStop(0, '#FFFFFF');
      cg.addColorStop(0.7, '#F2E9DA');
      cg.addColorStop(1, '#CFC2AE');
    } else {
      cg.addColorStop(0, '#FFC478');
      cg.addColorStop(0.62, '#E5852E');
      cg.addColorStop(1, '#AE5714');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.82);
    ctx.bezierCurveTo(rw * 0.58, -rh * 0.82, rw * 0.96, -rh * 0.48, rw * 0.92, 0);
    ctx.lineTo(rw * 1.08, rh * 0.18);
    ctx.quadraticCurveTo(rw * 0.92, rh * 0.48, rw * 0.66, rh * 0.68);
    ctx.quadraticCurveTo(0, rh * 0.92, -rw * 0.66, rh * 0.68);
    ctx.quadraticCurveTo(-rw * 0.92, rh * 0.48, -rw * 1.08, rh * 0.18);
    ctx.lineTo(-rw * 0.92, 0);
    ctx.bezierCurveTo(-rw * 0.96, -rh * 0.48, -rw * 0.58, -rh * 0.82, 0, -rh * 0.82);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (!isLuckyCat) {
      /* Tabby M forehead stripes */
      ctx.strokeStyle = '#9A4810';
      ctx.lineWidth = 3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -rh * 0.78);
      ctx.lineTo(0, -rh * 0.44);
      ctx.moveTo(-11, -rh * 0.74);
      ctx.lineTo(-8, -rh * 0.48);
      ctx.moveTo(11, -rh * 0.74);
      ctx.lineTo(8, -rh * 0.48);
      ctx.stroke();
    }

    /* Pink triangle nose + delicate cat muzzle + curved whiskers */
    ctx.fillStyle = '#F28A96';
    ctx.beginPath();
    ctx.moveTo(-4.5, 4);
    ctx.lineTo(4.5, 4);
    ctx.lineTo(0, 9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3B2316';
    ctx.lineWidth = 1.5;
    for (var ws = -1; ws <= 1; ws += 2) {
      ctx.beginPath();
      ctx.moveTo(ws * (rw * 0.56), 4);
      ctx.quadraticCurveTo(ws * (rw * 0.92), 1, ws * (rw + 13), 2);
      ctx.moveTo(ws * (rw * 0.56), 9);
      ctx.quadraticCurveTo(ws * (rw * 0.90), 10, ws * (rw + 12), 13);
      ctx.stroke();
    }

    drawExpressiveFace(ctx, 0, -4, 0.96, emoState, itemCenter, col, {
      eyeSpan: 14,
      eyeR: 5.4,
      browColor: '#693410'
    });
  }

  function drawSneezingGrandpa(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 36);
    var rh = Math.max(h * 0.58, 36);
    drawSoftShadow(ctx, 0, rh + 32, rw * 1.18, 10, 0.28);

    /* Cozy olive-knit cardigan shoulders */
    ctx.fillStyle = '#5D6E58';
    ctx.strokeStyle = '#261A12';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 1.15, rh + 32);
    ctx.bezierCurveTo(-rw * 1.16, rh + 6, -rw * 0.80, rh - 6, 0, rh - 6);
    ctx.bezierCurveTo(rw * 0.80, rh - 6, rw * 1.16, rh + 6, rw * 1.15, rh + 32);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Organic elder head contour (narrower crown, soft drooping cheeks) */
    var sg = ctx.createRadialGradient(-8, -12, 4, 0, 0, rw * 1.28);
    sg.addColorStop(0, '#FFE8D2');
    sg.addColorStop(0.62, '#EBB48D');
    sg.addColorStop(1, '#BD8058');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.88);
    ctx.bezierCurveTo(rw * 0.64, -rh * 0.88, rw * 0.94, -rh * 0.48, rw * 0.92, 4);
    ctx.bezierCurveTo(rw * 0.98, rh * 0.44, rw * 0.72, rh * 0.86, 0, rh * 0.90);
    ctx.bezierCurveTo(-rw * 0.72, rh * 0.86, -rw * 0.98, rh * 0.44, -rw * 0.92, 4);
    ctx.bezierCurveTo(-rw * 0.94, -rh * 0.48, -rw * 0.64, -rh * 0.88, 0, -rh * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Charming woven golden straw sun hat with navy ribbon (matches 喷嚏大爷遮阳帽 / Grandpa Hat!) */
    var hatG = ctx.createLinearGradient(-rw, -rh - 18, rw, -rh + 2);
    hatG.addColorStop(0, '#FFF0A8');
    hatG.addColorStop(0.5, '#E6B85C');
    hatG.addColorStop(1, '#B37E2A');
    ctx.fillStyle = '#000000'; ctx.fillStyle = hatG;
    ctx.strokeStyle = '#3D240E';
    ctx.lineWidth = 2.2;
    /* Wide curved straw brim */
    ctx.beginPath();
    ctx.ellipse(0, -rh * 0.72, rw * 1.12, 9, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    /* Rounded straw crown dome */
    ctx.beginPath();
    ctx.moveTo(-rw * 0.64, -rh * 0.74);
    ctx.quadraticCurveTo(-rw * 0.56, -rh * 1.24, 0, -rh * 1.24);
    ctx.quadraticCurveTo(rw * 0.56, -rh * 1.24, rw * 0.64, -rh * 0.74);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* Classic navy hatband ribbon */
    ctx.fillStyle = '#2A4A6E';
    ctx.fillRect(-rw * 0.60, -rh * 0.88, rw * 1.20, 6);

    /* Fluffy multi-tuft white elder hair clouds on both temples */
    ctx.fillStyle = '#F7F5F0';
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.arc(s * (rw * 0.90), -16, 10, 0, TAU);
      ctx.arc(s * (rw * 0.98), -5, 9, 0, TAU);
      ctx.arc(s * (rw * 0.86), 5, 7, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }

    /* Plump rosy sneezy nose + sweeping cloud handlebar mustache */
    ctx.fillStyle = '#E87668';
    ctx.beginPath();
    ctx.ellipse(0, 3, 8.5, 6.8, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,236,228,0.55)';
    ctx.beginPath();
    ctx.ellipse(-2.5, 1, 2.8, 1.8, -0.3, 0, TAU);
    ctx.fill();

    ctx.fillStyle = '#FAF8F2';
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-10, 6, -26, 10, -24, 19);
    ctx.quadraticCurveTo(-12, 23, 0, 17);
    ctx.quadraticCurveTo(12, 23, 24, 19);
    ctx.bezierCurveTo(26, 10, 10, 6, 0, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Round gold-wire spectacles */
    ctx.strokeStyle = '#C79B42';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-14, -8, 8.5, 0, TAU);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(14, -8, 8.5, 0, TAU);
    ctx.stroke();

    drawExpressiveFace(ctx, 0, -8, 0.90, emoState, itemCenter, col, {
      eyeSpan: 14,
      eyeR: 4.8,
      noMouth: true,
      browColor: '#F5F4F0',
      browWidth: 4.5
    });
  }

  function drawYawningHippo(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.52, 44);
    var rh = Math.max(h * 0.58, 38);
    drawSoftShadow(ctx, 4, rh + 30, rw * 1.24, 11, 0.30);

    /* Thick folded hippo shoulders & neck */
    ctx.fillStyle = '#75668A';
    ctx.strokeStyle = '#2B1F33';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.92, rh - 2);
    ctx.bezierCurveTo(-rw * 1.16, rh + 10, -rw * 1.10, rh + 30, -rw * 0.72, rh + 32);
    ctx.lineTo(rw * 0.88, rh + 32);
    ctx.bezierCurveTo(rw * 1.18, rh + 24, rw * 1.16, rh + 2, rw * 0.86, rh - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Cupped tiny wiggly hippo ears */
    for (var s = -1; s <= 1; s += 2) {
      ctx.fillStyle = '#9283A6';
      ctx.beginPath();
      ctx.ellipse(s * rw * 0.56, -rh * 0.82, 8.5, 10.5, s * 0.35, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#D993A6';
      ctx.beginPath();
      ctx.ellipse(s * rw * 0.56, -rh * 0.80, 4.5, 5.8, s * 0.35, 0, TAU);
      ctx.fill();
    }

    /* Sculpted brow ridges + broad bulbous hippo head */
    var hg = ctx.createRadialGradient(-10, -14, 5, 0, 0, rw * 1.35);
    hg.addColorStop(0, '#C0B3D4');
    hg.addColorStop(0.60, '#8E7FA3');
    hg.addColorStop(1, '#5B4E6E');
    ctx.fillStyle = '#000000'; ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.84, -rh * 0.24);
    ctx.bezierCurveTo(-rw * 0.82, -rh * 0.84, -rw * 0.38, -rh * 0.92, 0, -rh * 0.78);
    ctx.bezierCurveTo(rw * 0.38, -rh * 0.92, rw * 0.82, -rh * 0.84, rw * 0.84, -rh * 0.24);
    ctx.bezierCurveTo(rw * 1.08, -rh * 0.04, rw * 1.08, rh * 0.56, rw * 0.74, rh * 0.76);
    ctx.quadraticCurveTo(0, rh * 0.94, -rw * 0.74, rh * 0.76);
    ctx.bezierCurveTo(-rw * 1.08, rh * 0.56, -rw * 1.08, -rh * 0.04, -rw * 0.84, -rh * 0.24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Twin sculpted nostrils */
    ctx.fillStyle = '#4B3D5E';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.34, -2, 6, 3.6, -0.25, 0, TAU);
    ctx.ellipse(rw * 0.34, -2, 6, 3.6, 0.25, 0, TAU);
    ctx.fill();

    /* Cavernous rosy yawning maw + 4 blunt ivory hippo tusks */
    ctx.fillStyle = '#BA5166';
    roundRectPath(ctx, -rw * 0.72, 6, rw * 1.44, rh * 0.68, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFF8E6';
    for (var ti = -1; ti <= 1; ti += 2) {
      roundRectPath(ctx, ti * rw * 0.44 - 5.5, 6, 11, 11, 3.5);
      ctx.fill();
      ctx.stroke();
      roundRectPath(ctx, ti * rw * 0.38 - 5, rh * 0.62 - 4, 10, 9, 3);
      ctx.fill();
      ctx.stroke();
    }

    drawExpressiveFace(ctx, 0, -16, 0.94, emoState, itemCenter, col, {
      eyeSpan: 18,
      eyeR: 5.2,
      noMouth: true,
      browColor: '#483B57'
    });
  }

  function drawHangingSloth(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 38);
    var rh = Math.max(h * 0.56, 32);

    /* Gnarled mossy branch with leafy twigs */
    ctx.fillStyle = '#734B2E';
    ctx.strokeStyle = '#2B180E';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw - 24, -rh - 14);
    ctx.quadraticCurveTo(0, -rh - 20, rw + 24, -rh - 12);
    ctx.lineTo(rw + 24, -rh - 1);
    ctx.quadraticCurveTo(0, -rh - 7, -rw - 24, -rh - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* Hanging furry sloth arms gripping the branch with 3 curved claws */
    for (var as = -1; as <= 1; as += 2) {
      ctx.fillStyle = '#8C6B4E';
      ctx.beginPath();
      ctx.ellipse(as * rw * 0.76, -rh * 0.54, 10, 22, as * 0.25, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#EFE3CE';
      ctx.lineWidth = 2.2;
      for (var cl = -1; cl <= 1; cl++) {
        ctx.beginPath();
        ctx.moveTo(as * rw * 0.78 + cl * 4, -rh - 16);
        ctx.quadraticCurveTo(as * rw * 0.78 + cl * 5, -rh - 23, as * rw * 0.78 + cl * 3, -rh - 19);
        ctx.stroke();
      }
      ctx.strokeStyle = '#2B180E';
      ctx.lineWidth = 2.4;
    }

    /* Shaggy scalloped brown sloth head contour */
    var sg = ctx.createRadialGradient(-6, -8, 4, 0, 2, rw * 1.25);
    sg.addColorStop(0, '#B59472');
    sg.addColorStop(0.65, '#8F6F50');
    sg.addColorStop(1, '#614833');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.78);
    ctx.bezierCurveTo(rw * 0.62, -rh * 0.80, rw * 0.96, -rh * 0.42, rw * 0.94, 4);
    ctx.bezierCurveTo(rw * 0.96, rh * 0.48, rw * 0.62, rh * 0.84, 0, rh * 0.86);
    ctx.bezierCurveTo(-rw * 0.62, rh * 0.84, -rw * 0.96, rh * 0.48, -rw * 0.94, 4);
    ctx.bezierCurveTo(-rw * 0.96, -rh * 0.42, -rw * 0.62, -rh * 0.80, 0, -rh * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Heart-shaped cream sloth mask & signature espresso eye-patches */
    ctx.fillStyle = '#F7ECDA';
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.46);
    ctx.bezierCurveTo(rw * 0.56, -rh * 0.62, rw * 0.82, -rh * 0.14, rw * 0.70, rh * 0.34);
    ctx.quadraticCurveTo(0, rh * 0.78, -rw * 0.70, rh * 0.34);
    ctx.bezierCurveTo(-rw * 0.82, -rh * 0.14, -rw * 0.56, -rh * 0.62, 0, -rh * 0.46);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#6B4E37';
    ctx.beginPath();
    ctx.ellipse(-15, -2, 12, 7.8, -0.28, 0, TAU);
    ctx.ellipse(15, -2, 12, 7.8, 0.28, 0, TAU);
    ctx.fill();
    /* Glossy dark button nose */
    ctx.fillStyle = '#3B261A';
    ctx.beginPath();
    ctx.ellipse(0, 5, 5.5, 3.6, 0, 0, TAU);
    ctx.fill();

    drawExpressiveFace(ctx, 0, -2, 0.94, emoState, itemCenter, col, {
      eyeSpan: 15,
      eyeR: 4.8,
      browColor: '#4A3422'
    });
  }

  function drawWobblyPenguin(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 34);
    var rh = Math.max(h * 0.60, 38);
    drawSoftShadow(ctx, 0, rh + 34, rw * 1.12, 10, 0.30);

    /* Orange webbed penguin feet planted cleanly */
    ctx.fillStyle = '#F08A2B';
    ctx.strokeStyle = '#1C222E';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(-14, rh + 28, 13, 6, -0.1, 0, TAU);
    ctx.ellipse(14, rh + 28, 13, 6, 0.1, 0, TAU);
    ctx.fill();
    ctx.stroke();

    /* Outstretched balancing flipper wings */
    var flap = Math.sin(time * 4.2) * 0.08;
    for (var fs = -1; fs <= 1; fs += 2) {
      ctx.save();
      ctx.translate(fs * rw * 0.88, 6);
      ctx.rotate(fs * (0.48 + flap));
      ctx.fillStyle = '#243347';
      ctx.beginPath();
      ctx.ellipse(0, 14, 9, 24, 0, 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    /* Organic pear-shaped penguin body & sleek tapered head */
    var pg = ctx.createRadialGradient(-10, -14, 4, 0, 8, rw * 1.55);
    pg.addColorStop(0, '#3C506E');
    pg.addColorStop(0.55, '#223045');
    pg.addColorStop(1, '#131B29');
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    ctx.strokeStyle = '#131822';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.86);
    ctx.bezierCurveTo(rw * 0.66, -rh * 0.86, rw * 0.88, -rh * 0.42, rw * 0.86, 2);
    ctx.bezierCurveTo(rw * 1.12, rh * 0.46, rw * 1.02, rh + 24, 0, rh + 28);
    ctx.bezierCurveTo(-rw * 1.02, rh + 24, -rw * 1.12, rh * 0.46, -rw * 0.86, 2);
    ctx.bezierCurveTo(-rw * 0.88, -rh * 0.42, -rw * 0.66, -rh * 0.86, 0, -rh * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* White ivory belly & Emperor-gold throat warmth */
    var bellyG = ctx.createLinearGradient(0, -4, 0, rh + 20);
    bellyG.addColorStop(0, '#FFE08A');
    bellyG.addColorStop(0.28, '#FFFDF7');
    bellyG.addColorStop(1, '#DDE4EE');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bellyG;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.bezierCurveTo(rw * 0.66, 0, rw * 0.82, rh * 0.62, rw * 0.56, rh + 18);
    ctx.quadraticCurveTo(0, rh + 25, -rw * 0.56, rh + 18);
    ctx.bezierCurveTo(-rw * 0.82, rh * 0.62, -rw * 0.66, 0, 0, -2);
    ctx.closePath();
    ctx.fill();

    /* Sculpted 3D coral-orange penguin beak */
    ctx.fillStyle = '#F58C2E';
    ctx.beginPath();
    ctx.moveTo(-9, -1);
    ctx.quadraticCurveTo(0, -6, 9, -1);
    ctx.quadraticCurveTo(3, 12, 0, 14);
    ctx.quadraticCurveTo(-3, 12, -9, -1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Gleaming cyan ice-cube cap perched on the wobbly penguin's crown! */
    var ig = ctx.createLinearGradient(-16, -rh - 14, 16, -rh + 2);
    ig.addColorStop(0, 'rgba(225,250,255,0.92)');
    ig.addColorStop(0.5, 'rgba(130,224,255,0.82)');
    ig.addColorStop(1, 'rgba(66,168,224,0.88)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = ig;
    ctx.strokeStyle = '#1B4F78';
    ctx.lineWidth = 2;
    roundRectPath(ctx, -17, -rh * 0.94 - 11, 34, 14, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillRect(-12, -rh * 0.94 - 8, 12, 3);

    drawExpressiveFace(ctx, 0, -11, 0.92, emoState, itemCenter, col, {
      eyeSpan: 13,
      eyeR: 5.0,
      noMouth: true,
      browColor: '#131822'
    });
  }

  function drawGiraffeHorns(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 34);
    var rh = Math.max(h * 0.58, 34);
    drawSoftShadow(ctx, 0, rh + 24, rw * 0.82, 9, 0.25);

    /* Leaf-shaped alert side ears */
    ctx.strokeStyle = '#331E0E';
    ctx.lineWidth = 2.2;
    for (var es = -1; es <= 1; es += 2) {
      ctx.fillStyle = '#E8B243';
      ctx.beginPath();
      ctx.moveTo(es * rw * 0.72, -rh * 0.42);
      ctx.quadraticCurveTo(es * (rw + 18), -rh * 0.64, es * (rw + 20), -rh * 0.34);
      ctx.quadraticCurveTo(es * (rw + 6), -rh * 0.14, es * rw * 0.76, -rh * 0.18);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    /* Twin fuzzy ossicones (horns) */
    for (var s = -1; s <= 1; s += 2) {
      ctx.fillStyle = '#EAB84B';
      roundRectPath(ctx, s * 18 - 3.5, -rh - 18, 7, 22, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#6E3E1C';
      ctx.beginPath();
      ctx.arc(s * 18, -rh - 19, 6.5, 0, TAU);
      ctx.fill();
      ctx.stroke();
    }

    /* Sculpted tapered giraffe head & velvety snout */
    var gg = ctx.createRadialGradient(-6, -10, 4, 0, 2, rw * 1.3);
    gg.addColorStop(0, '#FFE38A');
    gg.addColorStop(0.65, '#E6AD3E');
    gg.addColorStop(1, '#B87A1E');
    ctx.fillStyle = '#000000'; ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.84);
    ctx.bezierCurveTo(rw * 0.68, -rh * 0.84, rw * 0.94, -rh * 0.38, rw * 0.84, rh * 0.10);
    ctx.bezierCurveTo(rw * 0.76, rh * 0.56, rw * 0.54, rh * 0.90, 0, rh * 0.92);
    ctx.bezierCurveTo(-rw * 0.54, rh * 0.90, -rw * 0.76, rh * 0.56, -rw * 0.84, rh * 0.10);
    ctx.bezierCurveTo(-rw * 0.94, -rh * 0.38, -rw * 0.68, -rh * 0.84, 0, -rh * 0.84);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Velvety cream snout + chestnut polygonal giraffe patches */
    ctx.fillStyle = '#FFF0CC';
    ctx.beginPath();
    ctx.ellipse(0, rh * 0.52, rw * 0.58, rh * 0.34, 0, 0, TAU);
    ctx.fill();
    ctx.fillStyle = '#8F4D22';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.54, -10, 7, 5, -0.3, 0, TAU);
    ctx.ellipse(rw * 0.52, 4, 6, 4.5, 0.3, 0, TAU);
    ctx.fill();

    drawExpressiveFace(ctx, 0, -6, 0.92, emoState, itemCenter, col, {
      eyeSpan: 14,
      eyeR: 5.2,
      browColor: '#6E3E1C'
    });
  }

  function drawOfficeCactus(ctx, col, w, h, time, emoState, itemCenter) {
    var isHazard = (col.role === 'hazard');
    if (isHazard) {
      /* Ribbed pleated desert cactus with highlight ridges, spine clusters & coral crown blossom */
      var cw = Math.max(w, 26);
      var ch = Math.max(h, 48);
      var cg = ctx.createLinearGradient(-cw * 0.5, 0, cw * 0.5, 0);
      cg.addColorStop(0, '#2F6E39');
      cg.addColorStop(0.38, '#6EC272');
      cg.addColorStop(0.72, '#438D4B');
      cg.addColorStop(1, '#23522B');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
      ctx.strokeStyle = '#18331B';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -cw * 0.5, -ch * 0.5, cw, ch, cw * 0.46);
      ctx.fill();
      ctx.stroke();
      /* Pleated vertical ribs */
      ctx.strokeStyle = 'rgba(20,56,26,0.34)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-cw * 0.16, -ch * 0.44);
      ctx.lineTo(-cw * 0.16, ch * 0.44);
      ctx.moveTo(cw * 0.16, -ch * 0.44);
      ctx.lineTo(cw * 0.16, ch * 0.44);
      ctx.stroke();
      /* Radial V-shaped golden needles */
      ctx.strokeStyle = '#FFF2BE';
      ctx.lineWidth = 1.7;
      for (var sy = -ch * 0.34; sy <= ch * 0.34; sy += 11) {
        ctx.beginPath();
        ctx.moveTo(-cw * 0.48, sy);
        ctx.lineTo(-cw * 0.48 - 7, sy - 3);
        ctx.moveTo(-cw * 0.48, sy);
        ctx.lineTo(-cw * 0.48 - 6, sy + 2);
        ctx.moveTo(cw * 0.48, sy);
        ctx.lineTo(cw * 0.48 + 7, sy - 3);
        ctx.moveTo(cw * 0.48, sy);
        ctx.lineTo(cw * 0.48 + 6, sy + 2);
        ctx.stroke();
      }
      /* Multi-petal coral cactus flower */
      ctx.fillStyle = '#FF6478';
      for (var p = 0; p < 5; p++) {
        var pa = (p / 5) * TAU;
        ctx.beginPath();
        ctx.ellipse(Math.cos(pa) * 4, -ch * 0.5 - 4 + Math.sin(pa) * 3, 4.2, 3.0, pa, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = '#FFE478';
      ctx.beginPath();
      ctx.arc(0, -ch * 0.5 - 4, 2.6, 0, TAU);
      ctx.fill();
    } else {
      /* True tapered 3D terracotta clay pot with thick rolled rim lip + smiling glazed face */
      var pw = Math.max(w, 64);
      var ph = Math.max(h, 28);
      drawSoftShadow(ctx, 0, ph * 0.5 + 10, pw * 0.52, 9, 0.28);
      var pg = ctx.createLinearGradient(-pw * 0.5, 0, pw * 0.5, 0);
      pg.addColorStop(0, '#A84B2C');
      pg.addColorStop(0.32, '#E8845A');
      pg.addColorStop(0.75, '#C45E39');
      pg.addColorStop(1, '#7D331A');
      ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
      ctx.strokeStyle = '#361A10';
      ctx.lineWidth = 2.4;
      /* Tapered lower pot body */
      ctx.beginPath();
      ctx.moveTo(-pw * 0.44, -ph * 0.2);
      ctx.lineTo(pw * 0.44, -ph * 0.2);
      ctx.lineTo(pw * 0.36, ph * 0.56);
      ctx.lineTo(-pw * 0.36, ph * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      /* Thick rolled upper terracotta rim lip (safe flat landing zone) */
      roundRectPath(ctx, -pw * 0.5, -ph * 0.52, pw, ph * 0.46, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,224,198,0.34)';
      ctx.fillRect(-pw * 0.46, -ph * 0.46, pw * 0.92, 3);
      drawExpressiveFace(ctx, 0, ph * 0.14, 0.72, emoState, itemCenter, col, {
        eyeSpan: 11,
        eyeR: 4.2,
        browColor: '#361A10'
      });
    }
  }

  function drawAlienAntenna(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 36);
    var rh = Math.max(h * 0.58, 34);
    drawSoftShadow(ctx, 0, rh + 24, rw * 0.95, 9, 0.26);

    /* Retro-sci-fi metallic collar & spacesuit shoulders */
    ctx.fillStyle = '#53688A';
    ctx.strokeStyle = '#142033';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.96, rh + 22);
    ctx.quadraticCurveTo(0, rh - 8, rw * 0.96, rh + 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Springy glowing twin plasma antennae */
    var sway = Math.sin(time * 5.0) * 4;
    ctx.strokeStyle = '#1B4532';
    ctx.lineWidth = 3.2;
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(s * 14, -rh * 0.72);
      ctx.quadraticCurveTo(s * 24 + sway, -rh - 10, s * 20 + sway, -rh - 22);
      ctx.stroke();
      drawGlowHalo(ctx, s * 20 + sway, -rh - 22, 14, 'rgba(138,255,196,0.78)', 'rgba(64,225,160,0.12)', true);
      ctx.fillStyle = '#A8FFD2';
      ctx.beginPath();
      ctx.arc(s * 20 + sway, -rh - 22, 5.5, 0, TAU);
      ctx.fill();
    }

    /* Sculpted Pixar-cute tapered pear alien cranium */
    var ag = ctx.createRadialGradient(-10, -14, 4, 0, 0, rw * 1.3);
    ag.addColorStop(0, '#C4FFA8');
    ag.addColorStop(0.55, '#58C97E');
    ag.addColorStop(1, '#246B45');
    ctx.fillStyle = '#000000'; ctx.fillStyle = ag;
    ctx.strokeStyle = '#143624';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.88);
    ctx.bezierCurveTo(rw * 0.78, -rh * 0.88, rw * 1.06, -rh * 0.42, rw * 0.88, rh * 0.14);
    ctx.bezierCurveTo(rw * 0.72, rh * 0.62, rw * 0.34, rh * 0.88, 0, rh * 0.88);
    ctx.bezierCurveTo(-rw * 0.34, rh * 0.88, -rw * 0.72, rh * 0.62, -rw * 0.88, rh * 0.14);
    ctx.bezierCurveTo(-rw * 1.06, -rh * 0.42, -rw * 0.78, -rh * 0.88, 0, -rh * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawExpressiveFace(ctx, 0, -4, 1.06, emoState, itemCenter, col, {
      eyeSpan: 16,
      eyeR: 6.4,
      pupilColor: '#0A1C16',
      browColor: '#184A32'
    });
  }

  function drawAstronautHelmet(ctx, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.50, 40);
    var rh = Math.max(h * 0.58, 38);
    drawSoftShadow(ctx, 0, rh + 28, rw * 1.15, 10, 0.28);

    /* Spacesuit white shoulders + mission stripe + gold neck lock ring */
    ctx.fillStyle = '#DCE4F0';
    ctx.strokeStyle = '#243045';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 1.12, rh + 26);
    ctx.bezierCurveTo(-rw * 1.12, rh + 2, -rw * 0.72, rh - 8, 0, rh - 8);
    ctx.bezierCurveTo(rw * 0.72, rh - 8, rw * 1.12, rh + 2, rw * 1.12, rh + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#D94436';
    ctx.fillRect(-rw * 0.76, rh + 12, 16, 6);
    ctx.fillStyle = '#3B78C4';
    ctx.fillRect(rw * 0.76 - 16, rh + 12, 16, 6);

    /* Side EVA ear-comm pods */
    ctx.fillStyle = '#8C9BB5';
    roundRectPath(ctx, -rw - 8, -10, 12, 24, 4);
    ctx.fill();
    ctx.stroke();
    roundRectPath(ctx, rw - 4, -10, 12, 24, 4);
    ctx.fill();
    ctx.stroke();

    /* Contoured domed ceramic EVA helmet shell */
    var hg = ctx.createRadialGradient(-12, -16, 6, 0, 0, rw * 1.35);
    hg.addColorStop(0, '#FFFFFF');
    hg.addColorStop(0.62, '#DDE5F0');
    hg.addColorStop(1, '#92A2BC');
    ctx.fillStyle = '#000000'; ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.92);
    ctx.bezierCurveTo(rw * 0.72, -rh * 0.92, rw * 1.04, -rh * 0.46, rw * 0.96, rh * 0.16);
    ctx.bezierCurveTo(rw * 0.92, rh * 0.62, rw * 0.62, rh * 0.88, 0, rh * 0.90);
    ctx.bezierCurveTo(-rw * 0.62, rh * 0.88, -rw * 0.92, rh * 0.62, -rw * 0.96, rh * 0.16);
    ctx.bezierCurveTo(-rw * 1.04, -rh * 0.46, -rw * 0.72, -rh * 0.92, 0, -rh * 0.92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Gold anodized locking neck collar */
    ctx.fillStyle = '#E0AF46';
    roundRectPath(ctx, -rw * 0.68, rh * 0.74, rw * 1.36, 11, 5);
    ctx.fill();
    ctx.stroke();

    /* Curved panoramic gold-tinted dome visor */
    var vg = ctx.createLinearGradient(-rw * 0.7, -rh * 0.5, rw * 0.7, rh * 0.5);
    vg.addColorStop(0, '#2B3A59');
    vg.addColorStop(0.5, '#5E4E30');
    vg.addColorStop(1, '#1B2336');
    ctx.fillStyle = '#000000'; ctx.fillStyle = vg;
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.54);
    ctx.bezierCurveTo(rw * 0.66, -rh * 0.54, rw * 0.82, -rh * 0.10, rw * 0.72, rh * 0.36);
    ctx.quadraticCurveTo(0, rh * 0.64, -rw * 0.72, rh * 0.36);
    ctx.bezierCurveTo(-rw * 0.82, -rh * 0.10, -rw * 0.66, -rh * 0.54, 0, -rh * 0.54);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#E5B44D';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    drawExpressiveFace(ctx, 0, -2, 0.90, emoState, itemCenter, col, {
      eyeSpan: 13,
      eyeR: 5.0,
      browColor: '#FFE09E'
    });

    /* Sweeping specular glass reflection */
    ctx.fillStyle = 'rgba(255,248,215,0.34)';
    ctx.beginPath();
    ctx.ellipse(-rw * 0.32, -rh * 0.26, 14, 5.5, -0.42, 0, TAU);
    ctx.fill();
  }

  function drawMuseumLivingMasterpiece(ctx, art, w, h, time, emoState, itemCenter, col) {
    var rw = Math.max(w * 0.48, 38);
    var rh = Math.max(h * 0.58, 36);
    drawSoftShadow(ctx, 0, rh + 24, rw * 1.12, 10, 0.32);

    if (art === 'mona_frame_top') {
      /* Ornate multi-tiered gilded baroque Louvre picture frame + Renaissance portrait */
      var fg = ctx.createLinearGradient(-rw, -rh, rw, rh);
      fg.addColorStop(0, '#FFF2B2');
      fg.addColorStop(0.38, '#D9A63C');
      fg.addColorStop(0.75, '#A6741D');
      fg.addColorStop(1, '#6E480E');
      ctx.fillStyle = '#000000'; ctx.fillStyle = fg;
      ctx.strokeStyle = '#38220A';
      ctx.lineWidth = 2.6;
      roundRectPath(ctx, -rw * 1.06, -rh * 0.74, rw * 2.12, rh * 1.84, 6);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,248,212,0.72)';
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, -rw * 0.94, -rh * 0.62, rw * 1.88, rh * 1.60, 4);
      ctx.stroke();

      /* Misty Tuscany canvas background + veiled Renaissance portrait */
      var cvG = ctx.createLinearGradient(0, -rh * 0.55, 0, rh * 0.95);
      cvG.addColorStop(0, '#5E726A');
      cvG.addColorStop(0.55, '#4A4331');
      cvG.addColorStop(1, '#261D16');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cvG;
      ctx.fillRect(-rw * 0.84, -rh * 0.52, rw * 1.68, rh * 1.40);
      /* Dark veiled hair & draped gown shoulders */
      ctx.fillStyle = '#231812';
      ctx.beginPath();
      ctx.moveTo(-24, rh * 0.88);
      ctx.bezierCurveTo(-30, 8, -22, -24, 0, -24);
      ctx.bezierCurveTo(22, -24, 30, 8, 24, rh * 0.88);
      ctx.closePath();
      ctx.fill();
      /* Sculpted portrait face */
      ctx.fillStyle = '#E8C59E';
      ctx.beginPath();
      ctx.ellipse(0, 2, 16, 20, 0, 0, TAU);
      ctx.fill();
      drawExpressiveFace(ctx, 0, 0, 0.74, emoState, itemCenter, col, {
        eyeSpan: 10.5,
        eyeR: 4.2,
        browColor: '#3A281A'
      });
      return;
    }

    var isBronze = (art === 'thinker_brow');
    /* Classical marble / Rodin bronze draped shoulders & socle bust */
    var bg = ctx.createRadialGradient(-10, -14, 5, 0, 0, rw * 1.38);
    if (isBronze) {
      bg.addColorStop(0, '#968762');
      bg.addColorStop(0.52, '#5E513A');
      bg.addColorStop(1, '#2B2318');
    } else {
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.62, '#EAE3D5');
      bg.addColorStop(1, '#B8AE9B');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = isBronze ? '#1F1A12' : '#4A4339';
    ctx.lineWidth = 2.4;

    /* Draped statue shoulders */
    ctx.beginPath();
    ctx.moveTo(-rw * 1.06, rh + 24);
    ctx.bezierCurveTo(-rw * 1.04, rh - 2, -rw * 0.64, rh - 10, 0, rh - 10);
    ctx.bezierCurveTo(rw * 0.64, rh - 10, rw * 1.04, rh - 2, rw * 1.06, rh + 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Sculpted classical head contour + wavy coiffure */
    ctx.beginPath();
    ctx.moveTo(0, -rh * 0.90);
    ctx.bezierCurveTo(rw * 0.62, -rh * 0.90, rw * 0.94, -rh * 0.50, rw * 0.86, 4);
    ctx.bezierCurveTo(rw * 0.80, rh * 0.54, rw * 0.44, rh * 0.86, 0, rh * 0.88);
    ctx.bezierCurveTo(-rw * 0.44, rh * 0.86, -rw * 0.80, rh * 0.54, -rw * 0.86, 4);
    ctx.bezierCurveTo(-rw * 0.94, -rh * 0.50, -rw * 0.62, -rh * 0.90, 0, -rh * 0.90);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (isBronze) {
      /* Rodin Thinker meditative bronze knuckles resting beneath chin */
      ctx.fillStyle = '#6E5F44';
      roundRectPath(ctx, -16, rh * 0.62, 32, 18, 7);
      ctx.fill();
      ctx.stroke();
    } else {
      /* Wavy Greco-Roman chiseled hair crown waves */
      ctx.strokeStyle = 'rgba(110,102,88,0.42)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-rw * 0.68, -rh * 0.46);
      ctx.quadraticCurveTo(0, -rh * 0.72, rw * 0.68, -rh * 0.46);
      ctx.stroke();
    }

    drawExpressiveFace(ctx, 0, -4, 0.92, emoState, itemCenter, col, {
      eyeSpan: 14,
      eyeR: 4.8,
      scleraColor: isBronze ? '#C4B596' : '#FAF7F0',
      pupilColor: isBronze ? '#292218' : '#574E42',
      browColor: isBronze ? '#292218' : '#736A5C',
      browWidth: isBronze ? 3.2 : 2.2
    });
  }

  /* ---------------- Signature Non-Living Tactile Props ---------------- */

  function drawCeramicPlate(ctx, w, h, isGold) {
    var rw = Math.max(w, 86);
    var rh = Math.max(h, 16);
    drawSoftShadow(ctx, 0, rh * 0.55 + 5, rw * 0.48, 7, 0.30);

    var pg = ctx.createLinearGradient(0, -rh * 0.6, 0, rh * 0.6);
    if (isGold) {
      pg.addColorStop(0, '#FFF5C4');
      pg.addColorStop(0.5, '#E8B84B');
      pg.addColorStop(1, '#9E6E1B');
    } else {
      pg.addColorStop(0, '#FFFFFF');
      pg.addColorStop(0.55, '#EFE8DC');
      pg.addColorStop(1, '#C9BEB0');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    ctx.strokeStyle = '#331E12';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.5, -rh * 0.35);
    ctx.lineTo(rw * 0.5, -rh * 0.35);
    ctx.quadraticCurveTo(rw * 0.42, rh * 0.65, rw * 0.28, rh * 0.65);
    ctx.lineTo(-rw * 0.28, rh * 0.65);
    ctx.quadraticCurveTo(-rw * 0.42, rh * 0.65, -rw * 0.5, -rh * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Rim pinstripe */
    ctx.strokeStyle = isGold ? '#FFF8D6' : '#4270A8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.42, -rh * 0.14);
    ctx.lineTo(rw * 0.42, -rh * 0.14);
    ctx.stroke();
  }

  function drawPotLid(ctx, w, h) {
    var rw = Math.max(w, 82);
    var rh = Math.max(h, 16);
    drawSoftShadow(ctx, 0, rh * 0.6 + 4, rw * 0.48, 7, 0.26);
    /* Top knob handle */
    ctx.fillStyle = '#3D2618';
    ctx.strokeStyle = '#1E110A';
    ctx.lineWidth = 2;
    roundRectPath(ctx, -11, -rh * 0.5 - 12, 22, 12, 5);
    ctx.fill();
    ctx.stroke();
    /* Brushed stainless steel dome */
    var sg = ctx.createLinearGradient(-rw * 0.5, 0, rw * 0.5, 0);
    sg.addColorStop(0, '#8C96A4');
    sg.addColorStop(0.32, '#EEF3F9');
    sg.addColorStop(0.7, '#AAB4C2');
    sg.addColorStop(1, '#687280');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
    roundRectPath(ctx, -rw * 0.5, -rh * 0.5, rw, rh, 8);
    ctx.fill();
    ctx.strokeStyle = '#2B221D';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }

  function drawInstantNoodleCup(ctx, w, h, time) {
    var cw = Math.max(w, 64);
    var ch = Math.max(h, 66);
    drawSoftShadow(ctx, 0, ch * 0.5 + 4, cw * 0.46, 8, 0.30);
    var cg = ctx.createLinearGradient(-cw * 0.5, 0, cw * 0.5, 0);
    cg.addColorStop(0, '#D93B2B');
    cg.addColorStop(0.35, '#FA5D48');
    cg.addColorStop(1, '#A8261A');
    ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
    ctx.strokeStyle = '#2E1610';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-cw * 0.5, -ch * 0.5);
    ctx.lineTo(cw * 0.5, -ch * 0.5);
    ctx.lineTo(cw * 0.38, ch * 0.5);
    ctx.lineTo(-cw * 0.38, ch * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Gold foil rim + wave stripe */
    ctx.fillStyle = '#F7C948';
    ctx.fillRect(-cw * 0.44, -6, cw * 0.88, 14);
    ctx.fillStyle = '#FFF5E1';
    roundRectPath(ctx, -cw * 0.53, -ch * 0.5 - 5, cw * 1.06, 8, 3);
    ctx.fill();
    ctx.stroke();

    /* Subtle rising cup-noodle steam curls */
    ctx.strokeStyle = 'rgba(255,250,240,0.38)';
    ctx.lineWidth = 2;
    for (var s = -1; s <= 1; s++) {
      var sx = s * 14;
      var sy = -ch * 0.5 - 10;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + Math.sin(time * 3 + s) * 6, sy - 10, sx, sy - 20);
      ctx.stroke();
    }
  }

  function drawWoodenStairTread(ctx, w, h) {
    var rw = Math.max(w, 42);
    var rh = Math.max(h, 18);
    /* Deep shadow riser beneath oak step */
    ctx.fillStyle = 'rgba(34,17,8,0.28)';
    ctx.fillRect(-rw * 0.48, rh * 0.5, rw * 0.96, 12);

    /* 3D beveled honey-oak stair tread */
    var og = ctx.createLinearGradient(0, -rh * 0.5, 0, rh * 0.5);
    og.addColorStop(0, '#E8B174');
    og.addColorStop(0.32, '#C88446');
    og.addColorStop(0.75, '#9E5E2A');
    og.addColorStop(1, '#733F18');
    ctx.fillStyle = '#000000'; ctx.fillStyle = og;
    ctx.strokeStyle = '#331A0C';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -rw * 0.5, -rh * 0.5, rw, rh, 4);
    ctx.fill();
    ctx.stroke();

    /* Subtle oak wood grain lines & top chamfer highlight */
    ctx.fillStyle = 'rgba(255,234,196,0.34)';
    ctx.fillRect(-rw * 0.46, -rh * 0.5 + 2, rw * 0.92, 3);
    ctx.strokeStyle = 'rgba(92,48,18,0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-rw * 0.35, 0);
    ctx.quadraticCurveTo(0, -2, rw * 0.35, 1);
    ctx.stroke();
  }

  function drawWaffleGrid(ctx, w, h) {
    var rw = Math.max(w, 72);
    var rh = Math.max(h, 24);
    drawSoftShadow(ctx, 0, rh * 0.6 + 4, rw * 0.5, 7, 0.28);
    var wg = ctx.createLinearGradient(0, -rh * 0.5, 0, rh * 0.5);
    wg.addColorStop(0, '#F5C469');
    wg.addColorStop(1, '#C27D2C');
    ctx.fillStyle = '#000000'; ctx.fillStyle = wg;
    ctx.strokeStyle = '#4A280E';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -rw * 0.5, -rh * 0.5, rw, rh, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#995D1C';
    var cols = Math.max(3, Math.floor(rw / 18));
    var cellW = (rw - 12) / cols;
    for (var i = 0; i < cols; i++) {
      ctx.fillRect(-rw * 0.5 + 6 + i * cellW + 2, -rh * 0.32, cellW - 4, rh * 0.64);
    }
  }

  function drawCeilingFanBlade(ctx, w, h, time) {
    var rw = Math.max(w, 88);
    var rh = Math.max(h, 14);
    /* Motion-blur speed arcs behind spinning blade */
    ctx.strokeStyle = 'rgba(255,244,225,0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, rw * 0.46, -0.45, 0.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, rw * 0.46, PI - 0.45, PI + 0.45);
    ctx.stroke();

    var bg = ctx.createLinearGradient(0, -rh * 0.5, 0, rh * 0.5);
    bg.addColorStop(0, '#B8814B');
    bg.addColorStop(1, '#6E4220');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = '#2B160B';
    ctx.lineWidth = 2.2;
    roundRectPath(ctx, -rw * 0.5, -rh * 0.5, rw, rh, rh * 0.45);
    ctx.fill();
    ctx.stroke();
    /* Brass center hub */
    ctx.fillStyle = '#E3B452';
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(11, rh * 0.72), 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  function drawMilkTeaCup(ctx, w, h) {
    var cw = Math.max(w, 48);
    var ch = Math.max(h, 68);
    drawSoftShadow(ctx, 0, ch * 0.5 + 4, cw * 0.44, 7, 0.26);
    /* Fat boba straw */
    ctx.fillStyle = '#2A2220';
    roundRectPath(ctx, -4, -ch * 0.5 - 22, 8, 26, 2);
    ctx.fill();
    /* Creamy milk-tea cup */
    var mg = ctx.createLinearGradient(-cw * 0.5, 0, cw * 0.5, 0);
    mg.addColorStop(0, '#E8C59E');
    mg.addColorStop(0.4, '#F7DFC2');
    mg.addColorStop(1, '#C99E72');
    ctx.fillStyle = '#000000'; ctx.fillStyle = mg;
    ctx.strokeStyle = '#331D10';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-cw * 0.5, -ch * 0.5);
    ctx.lineTo(cw * 0.5, -ch * 0.5);
    ctx.lineTo(cw * 0.36, ch * 0.5);
    ctx.lineTo(-cw * 0.36, ch * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    /* Tapioca boba pearls at bottom */
    ctx.fillStyle = '#2D1A12';
    for (var b = -2; b <= 2; b++) {
      ctx.beginPath();
      ctx.arc(b * 7, ch * 0.34 + (b % 2) * 3, 4.2, 0, TAU);
      ctx.fill();
    }
  }

  function drawWaxEnvelope(ctx, w, h, isRedGold) {
    var ew = Math.max(w, 18);
    var eh = Math.max(h, 74);
    drawSoftShadow(ctx, 0, eh * 0.5 + 4, Math.max(ew * 0.8, 16), 6, 0.28);

    /* Crisp folded parchment / crimson festive envelope standing razor-thin upright */
    var pg = ctx.createLinearGradient(-ew * 0.5, -eh * 0.5, ew * 0.5, eh * 0.5);
    if (isRedGold) {
      pg.addColorStop(0, '#E64236');
      pg.addColorStop(0.5, '#C4281E');
      pg.addColorStop(1, '#8F1912');
    } else {
      pg.addColorStop(0, '#FFFDF5');
      pg.addColorStop(0.55, '#F5E8CF');
      pg.addColorStop(1, '#D9C39E');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    ctx.strokeStyle = '#381E12';
    ctx.lineWidth = 2.2;
    roundRectPath(ctx, -ew * 0.5, -eh * 0.5, ew, eh, 3);
    ctx.fill();
    ctx.stroke();

    /* Envelope fold lines */
    ctx.strokeStyle = isRedGold ? '#F5CB62' : 'rgba(130,96,62,0.38)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-ew * 0.45, -eh * 0.46);
    ctx.lineTo(0, -eh * 0.05);
    ctx.lineTo(ew * 0.45, -eh * 0.46);
    ctx.stroke();

    /* Embossed crimson wax seal / gold medallion */
    ctx.fillStyle = isRedGold ? '#F2C14B' : '#B8232A';
    ctx.beginPath();
    ctx.arc(0, -eh * 0.02, Math.min(9, Math.max(5.5, ew * 0.36)), 0, TAU);
    ctx.fill();
    ctx.strokeStyle = isRedGold ? '#8C5E14' : '#6B1015';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,240,220,0.42)';
    ctx.beginPath();
    ctx.arc(-2, -eh * 0.02 - 2, 2.2, 0, TAU);
    ctx.fill();
  }

  function drawTiltedMug(ctx, w, h, time) {
    var mw = Math.max(w, 54);
    var mh = Math.max(h, 60);
    drawSoftShadow(ctx, 0, mh * 0.5 + 5, mw * 0.52, 8, 0.28);
    /* Ceramic handle */
    ctx.strokeStyle = '#331E12';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(mw * 0.48, 0, 14, -PI * 0.45, PI * 0.45);
    ctx.stroke();
    ctx.strokeStyle = '#F7EFE4';
    ctx.lineWidth = 5;
    ctx.stroke();

    var mg = ctx.createLinearGradient(-mw * 0.5, 0, mw * 0.5, 0);
    mg.addColorStop(0, '#DFD5C7');
    mg.addColorStop(0.35, '#FFFFFF');
    mg.addColorStop(1, '#BDB2A3');
    ctx.fillStyle = '#000000'; ctx.fillStyle = mg;
    ctx.strokeStyle = '#331E12';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -mw * 0.5, -mh * 0.5, mw, mh, 8);
    ctx.fill();
    ctx.stroke();

    /* Rich espresso rim & rising coffee steam */
    ctx.fillStyle = '#4B2A18';
    ctx.beginPath();
    ctx.ellipse(0, -mh * 0.46, mw * 0.42, 5.5, 0, 0, TAU);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,250,242,0.45)';
    ctx.lineWidth = 2;
    for (var s = -1; s <= 1; s += 2) {
      var sx = s * 10;
      ctx.beginPath();
      ctx.moveTo(sx, -mh * 0.52);
      ctx.quadraticCurveTo(sx + Math.sin(time * 2.8 + s) * 7, -mh * 0.52 - 14, sx, -mh * 0.52 - 26);
      ctx.stroke();
    }
  }

  function drawEnterKey(ctx, w, h) {
    var kw = Math.max(w, 72);
    var kh = Math.max(h, 34);
    drawSoftShadow(ctx, 0, kh * 0.5 + 5, kw * 0.52, 8, 0.30);
    /* Mechanical keycap beveled skirt */
    ctx.fillStyle = '#A8B3C2';
    ctx.strokeStyle = '#28313E';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -kw * 0.5, -kh * 0.5, kw, kh, 7);
    ctx.fill();
    ctx.stroke();
    /* Raised ivory top dish */
    ctx.fillStyle = '#F5F7FA';
    roundRectPath(ctx, -kw * 0.42, -kh * 0.44, kw * 0.84, kh * 0.72, 5);
    ctx.fill();
    /* Crisp return arrow glyph */
    ctx.strokeStyle = '#3E5168';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -kh * 0.2);
    ctx.lineTo(12, 2);
    ctx.lineTo(-10, 2);
    ctx.moveTo(-4, -3);
    ctx.lineTo(-10, 2);
    ctx.lineTo(-4, 7);
    ctx.stroke();
  }

  function drawOfficeMachine(ctx, art, w, h, time) {
    var mw = Math.max(w, 64);
    var mh = Math.max(h, 38);
    drawSoftShadow(ctx, 0, mh * 0.5 + 4, mw * 0.5, 7, 0.28);
    var mg = ctx.createLinearGradient(0, -mh * 0.5, 0, mh * 0.5);
    mg.addColorStop(0, '#E3E9F0');
    mg.addColorStop(1, '#98A5B5');
    ctx.fillStyle = '#000000'; ctx.fillStyle = mg;
    ctx.strokeStyle = '#25303F';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -mw * 0.5, -mh * 0.5, mw, mh, 7);
    ctx.fill();
    ctx.stroke();

    if (art === 'projector_arm') {
      /* Glowing projector lens + volumetric beam hint */
      ctx.fillStyle = '#253447';
      ctx.beginPath();
      ctx.arc(-mw * 0.34, 0, 10, 0, TAU);
      ctx.fill();
      drawGlowHalo(ctx, -mw * 0.34, 0, 16, 'rgba(130,224,255,0.6)', 'rgba(80,180,255,0.1)', true);
    } else if (art === 'paper_shredder_slot') {
      ctx.fillStyle = '#1E232B';
      roundRectPath(ctx, -mw * 0.38, -mh * 0.42, mw * 0.76, 7, 2);
      ctx.fill();
      ctx.fillStyle = '#E6463C';
      ctx.beginPath();
      ctx.arc(mw * 0.36, 0, 3.5, 0, TAU);
      ctx.fill();
    } else {
      /* Punch clock dial */
      ctx.fillStyle = '#FFFDF5';
      ctx.beginPath();
      ctx.arc(0, 2, Math.min(13, mh * 0.34), 0, TAU);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.lineTo(0, -5);
      ctx.moveTo(0, 2);
      ctx.lineTo(6, 4);
      ctx.stroke();
    }
  }

  function drawOfficeDeskProp(ctx, art, w, h) {
    var pw = Math.max(w, 68);
    var ph = Math.max(h, 22);
    drawSoftShadow(ctx, 0, ph * 0.5 + 4, pw * 0.48, 6, 0.26);
    if (art === 'paper_stack') {
      ctx.fillStyle = '#FAF8F2';
      ctx.strokeStyle = '#332C26';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 3);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = 'rgba(120,130,145,0.45)';
      ctx.lineWidth = 1;
      for (var y = -ph * 0.3; y < ph * 0.4; y += 5) {
        ctx.beginPath();
        ctx.moveTo(-pw * 0.46, y);
        ctx.lineTo(pw * 0.46, y);
        ctx.stroke();
      }
    } else if (art === 'whiteboard_tray') {
      var ag = ctx.createLinearGradient(0, -ph * 0.5, 0, ph * 0.5);
      ag.addColorStop(0, '#EEF2F7');
      ag.addColorStop(1, '#9BA6B4');
      ctx.fillStyle = '#000000'; ctx.fillStyle = ag;
      ctx.strokeStyle = '#2B3542';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 4);
      ctx.fill();
      ctx.stroke();
      /* Dry-erase markers resting on tray */
      ctx.fillStyle = '#E04848';
      roundRectPath(ctx, -pw * 0.3, -ph * 0.5 - 5, 22, 6, 2);
      ctx.fill();
      ctx.fillStyle = '#3878C9';
      roundRectPath(ctx, 4, -ph * 0.5 - 5, 22, 6, 2);
      ctx.fill();
    } else {
      /* Ergonomic office chair headrest */
      ctx.fillStyle = '#3B4554';
      ctx.strokeStyle = '#1D222B';
      ctx.lineWidth = 2.4;
      roundRectPath(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      roundRectPath(ctx, -pw * 0.4, -ph * 0.38, pw * 0.8, 5, 2);
      ctx.fill();
    }
  }

  function drawBalloonBunch(ctx, r, time) {
    var rad = Math.max(r, 24);
    var bob = Math.sin(time * 3.1) * 2;
    ctx.strokeStyle = 'rgba(80,62,48,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, rad);
    ctx.quadraticCurveTo(6, rad + 18, -2, rad + 36);
    ctx.stroke();

    var bg = ctx.createRadialGradient(-rad * 0.3, -rad * 0.3 + bob, 3, 0, bob, rad * 1.15);
    bg.addColorStop(0, '#FFA3A3');
    bg.addColorStop(0.5, '#E84A5F');
    bg.addColorStop(1, '#9E2334');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = '#3D131A';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, bob, rad, 0, TAU);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.48)';
    ctx.beginPath();
    ctx.ellipse(-rad * 0.34, -rad * 0.34 + bob, rad * 0.22, rad * 0.12, -0.6, 0, TAU);
    ctx.fill();
  }

  function drawHamsterWheel(ctx, r, time) {
    var rad = Math.max(r, 34);
    ctx.strokeStyle = '#472B16';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = '#D99E5B';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(130,84,42,0.72)';
    ctx.lineWidth = 2;
    for (var s = 0; s < 8; s++) {
      var a = (s / 8) * TAU;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      ctx.stroke();
    }
    ctx.fillStyle = '#E8B85C';
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, TAU);
    ctx.fill();
  }

  function drawParkSeesaw(ctx, w, h) {
    var sw = Math.max(w, 108);
    var sh = Math.max(h, 14);
    var sg = ctx.createLinearGradient(0, -sh * 0.5, 0, sh * 0.5);
    sg.addColorStop(0, '#F0754A');
    sg.addColorStop(1, '#B84222');
    ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
    ctx.strokeStyle = '#361A0E';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -sw * 0.5, -sh * 0.5, sw, sh, 5);
    ctx.fill();
    ctx.stroke();
    /* Center brass pivot bolt */
    ctx.fillStyle = '#F2C95C';
    ctx.beginPath();
    ctx.arc(0, 0, 5.5, 0, TAU);
    ctx.fill();
    ctx.stroke();
  }

  function drawSwingingChandelier(ctx, w, h, time) {
    var cw = Math.max(w, 88);
    var ch = Math.max(h, 18);
    /* Hanging brass chain */
    ctx.strokeStyle = '#D9AC48';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -ch * 0.5);
    ctx.lineTo(0, -ch * 0.5 - 52);
    ctx.stroke();

    /* Ornate brass crossbar */
    var bg = ctx.createLinearGradient(-cw * 0.5, 0, cw * 0.5, 0);
    bg.addColorStop(0, '#B08126');
    bg.addColorStop(0.5, '#FFE89E');
    bg.addColorStop(1, '#94681A');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = '#3B250A';
    ctx.lineWidth = 2.2;
    roundRectPath(ctx, -cw * 0.5, -ch * 0.5, cw, ch, 6);
    ctx.fill();
    ctx.stroke();

    /* Flickering warm candle glow orbs at ends */
    var flk = 0.8 + 0.2 * Math.sin(time * 13);
    for (var s = -1; s <= 1; s += 2) {
      var cx = s * (cw * 0.42);
      ctx.fillStyle = '#FFF6DF';
      ctx.fillRect(cx - 3, -ch * 0.5 - 12, 6, 12);
      drawGlowHalo(ctx, cx, -ch * 0.5 - 16, 16 * flk, 'rgba(255,222,118,0.75)', 'rgba(255,148,54,0.14)', true);
      ctx.fillStyle = '#FFE482';
      ctx.beginPath();
      ctx.ellipse(cx, -ch * 0.5 - 16, 3.2, 5.5 * flk, 0, 0, TAU);
      ctx.fill();
    }
  }

  function drawLouvreArtifact(ctx, art, w, h, time) {
    var aw = Math.max(w, 56);
    var ah = Math.max(h, 20);
    drawSoftShadow(ctx, 0, ah * 0.5 + 5, aw * 0.48, 7, 0.28);

    if (art === 'glass_case_edge') {
      /* Museum acrylic vitrine edge */
      ctx.fillStyle = 'rgba(205,242,255,0.34)';
      ctx.strokeStyle = '#C9F2FF';
      ctx.lineWidth = 2.2;
      roundRectPath(ctx, -aw * 0.5, -ah * 0.5, aw, ah, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.fillRect(-aw * 0.45, -ah * 0.42, aw * 0.9, 3);
      return;
    }

    if (art === 'cello_scroll') {
      /* True carved mahogany cello scroll (top circle) & slender ebony-fingerboard neck (tall box) */
      if (h > w * 1.4) {
        /* Slender varnished cello neck + black ebony fingerboard + 4 metallic strings */
        var nw = Math.max(w, 20);
        var nh = Math.max(h, 62);
        var ng = ctx.createLinearGradient(-nw * 0.5, 0, nw * 0.5, 0);
        ng.addColorStop(0, '#733010');
        ng.addColorStop(0.45, '#C46C30');
        ng.addColorStop(1, '#4D1D08');
        ctx.fillStyle = '#000000'; ctx.fillStyle = ng;
        ctx.strokeStyle = '#260E05';
        ctx.lineWidth = 2.2;
        roundRectPath(ctx, -nw * 0.5, -nh * 0.5, nw, nh, 5);
        ctx.fill();
        ctx.stroke();
        /* Dark ebony fingerboard inset */
        ctx.fillStyle = '#1E1B1A';
        ctx.fillRect(-nw * 0.34, -nh * 0.44, nw * 0.68, nh * 0.88);
        /* 4 gleaming violin/cello strings */
        ctx.strokeStyle = '#F7DF9B';
        ctx.lineWidth = 1.1;
        for (var cs = -1.5; cs <= 1.5; cs += 1) {
          ctx.beginPath();
          ctx.moveTo(cs * 3.4, -nh * 0.46);
          ctx.lineTo(cs * 3.4, nh * 0.46);
          ctx.stroke();
        }
      } else {
        /* Carved volute spiral scroll + pegbox with 4 ebony tuning pegs */
        var sr = Math.max(Math.min(w, h) * 0.5, 19);
        /* 4 lateral ebony tuning pegs sticking out cleanly */
        ctx.strokeStyle = '#1E1816';
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-sr - 10, 4); ctx.lineTo(sr + 10, 4);
        ctx.moveTo(-sr - 8, 13); ctx.lineTo(sr + 8, 13);
        ctx.stroke();
        ctx.fillStyle = '#1E1816';
        ctx.beginPath();
        ctx.arc(-sr - 11, 4, 4, 0, TAU);
        ctx.arc(sr + 11, 4, 4, 0, TAU);
        ctx.arc(-sr - 9, 13, 3.8, 0, TAU);
        ctx.arc(sr + 9, 13, 3.8, 0, TAU);
        ctx.fill();
        /* Rich varnished volute scroll head */
        var cg = ctx.createRadialGradient(-sr * 0.3, -sr * 0.3, 3, 0, 0, sr * 1.15);
        cg.addColorStop(0, '#E38D48');
        cg.addColorStop(0.55, '#9E4B1C');
        cg.addColorStop(1, '#4D1F08');
        ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
        ctx.strokeStyle = '#260E05';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, sr, 0, TAU);
        ctx.fill();
        ctx.stroke();
        /* Carved Archimedes spiral volute groove */
        ctx.strokeStyle = '#4A1E08';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (var sp = 0; sp <= 22; sp++) {
          var sa = sp * 0.48;
          var srr = (sp / 22) * (sr * 0.68);
          var spx = Math.cos(sa) * srr;
          var spy = Math.sin(sa) * srr;
          if (sp === 0) ctx.moveTo(spx, spy);
          else ctx.lineTo(spx, spy);
        }
        ctx.stroke();
      }
      return;
    }

    /* Hammered antique brass/gold (royal_crown, antique_scale, hourglass_waist, gramophone_horn) */
    var gg = ctx.createLinearGradient(-aw * 0.5, -ah * 0.5, aw * 0.5, ah * 0.5);
    gg.addColorStop(0, '#FFF1AA');
    gg.addColorStop(0.45, '#E3B042');
    gg.addColorStop(1, '#8C6015');
    ctx.fillStyle = '#000000'; ctx.fillStyle = gg;
    ctx.strokeStyle = '#3B250A';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -aw * 0.5, -ah * 0.5, aw, ah, 7);
    ctx.fill();
    ctx.stroke();

    if (art === 'royal_crown') {
      /* Velvet pillow + ruby cabochon */
      ctx.fillStyle = '#B81E30';
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#2C9E64';
      ctx.beginPath();
      ctx.arc(-aw * 0.28, 0, 4, 0, TAU);
      ctx.arc(aw * 0.28, 0, 4, 0, TAU);
      ctx.fill();
    } else if (art === 'hourglass_waist') {
      ctx.fillStyle = '#FFE38A';
      ctx.beginPath();
      ctx.moveTo(-aw * 0.35, -ah * 0.42);
      ctx.lineTo(aw * 0.35, -ah * 0.42);
      ctx.lineTo(0, 0);
      ctx.lineTo(aw * 0.35, ah * 0.42);
      ctx.lineTo(-aw * 0.35, ah * 0.42);
      ctx.lineTo(0, 0);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawSpaceProp(ctx, art, w, h, r, time) {
    if (art === 'bouncy_asteroids' || art === 'rotating_airlock') {
      var rad = Math.max(r, 24);
      var sg = ctx.createRadialGradient(-rad * 0.3, -rad * 0.3, 4, 0, 0, rad * 1.15);
      if (art === 'bouncy_asteroids') {
        sg.addColorStop(0, '#A58AD9');
        sg.addColorStop(0.6, '#5D4B82');
        sg.addColorStop(1, '#2D2442');
      } else {
        sg.addColorStop(0, '#B9CBE0');
        sg.addColorStop(0.65, '#667A96');
        sg.addColorStop(1, '#313F54');
      }
      ctx.fillStyle = '#000000'; ctx.fillStyle = sg;
      ctx.strokeStyle = '#141B29';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, TAU);
      ctx.fill();
      ctx.stroke();
      if (art === 'rotating_airlock') {
        ctx.strokeStyle = '#FFB84D';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.65, 0, PI * 0.6);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, rad * 0.65, PI, PI * 1.6);
        ctx.stroke();
      } else {
        ctx.fillStyle = 'rgba(130,240,255,0.55)';
        ctx.beginPath();
        ctx.arc(-rad * 0.25, -rad * 0.15, 5, 0, TAU);
        ctx.arc(rad * 0.28, rad * 0.2, 4, 0, TAU);
        ctx.fill();
      }
      return;
    }

    var sw = Math.max(w, 64);
    var sh = Math.max(h, 16);
    var tg = ctx.createLinearGradient(0, -sh * 0.5, 0, sh * 0.5);
    tg.addColorStop(0, art === 'rocket_fin' ? '#FF755C' : '#E2ECFA');
    tg.addColorStop(0.5, art === 'rocket_fin' ? '#D63D2B' : '#8BA0BD');
    tg.addColorStop(1, art === 'rocket_fin' ? '#7D1D14' : '#43536B');
    ctx.fillStyle = '#000000'; ctx.fillStyle = tg;
    ctx.strokeStyle = '#141E30';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -sw * 0.5, -sh * 0.5, sw, sh, 6);
    ctx.fill();
    ctx.stroke();

    /* Cyan EVA strip accent */
    ctx.fillStyle = '#6CE2FF';
    ctx.fillRect(-sw * 0.36, -sh * 0.5 + 3, sw * 0.72, 2.5);
  }

  function drawGenericStyledCollider(ctx, col, type, role, time, chapter, levelArtType) {
    var isTarget = (role === 'target');
    var isHazard = (role === 'hazard');
    var isSpace = (chapter === 5);

    if (type === 'circle') {
      var r = col.r || 24;
      drawSoftShadow(ctx, 2, r + 4, r * 0.85, 7, 0.26);
      var cg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, 3, 0, 0, r * 1.15);
      if (isHazard) {
        cg.addColorStop(0, '#FF806E');
        cg.addColorStop(1, '#A62119');
      } else if (isTarget) {
        cg.addColorStop(0, '#FFF2C2');
        cg.addColorStop(0.55, '#E3AB4B');
        cg.addColorStop(1, '#9E6820');
      } else {
        cg.addColorStop(0, '#C7B8A8');
        cg.addColorStop(1, '#6E5E4F');
      }
      ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
      ctx.strokeStyle = '#2B180E';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, TAU);
      ctx.fill();
      ctx.stroke();
      return;
    }

    if (type === 'capsule' || type === 'slope') {
      var dx = (col.x2 !== undefined) ? (col.x2 - (col.x || 0)) : (col.w || 80);
      var dy = (col.y2 !== undefined) ? (col.y2 - (col.y || 0)) : 0;
      var thick = (col.r || 9) * 2;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#2B180E';
      ctx.lineWidth = thick + 4.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(dx, dy);
      ctx.stroke();
      ctx.strokeStyle = isHazard ? '#D93B2B' : (isTarget ? '#E6B24E' : '#A6784B');
      ctx.lineWidth = thick;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,245,220,0.34)';
      ctx.lineWidth = Math.max(2, thick * 0.24);
      ctx.stroke();
      return;
    }

    /* Default 2.5D beveled box (chapter-themed: space titanium vs warm wood/brass) */
    var bw = col.w || 78;
    var bh = col.h || 20;
    drawSoftShadow(ctx, 0, bh * 0.5 + 5, bw * 0.48, 7, 0.28);
    var bg = ctx.createLinearGradient(0, -bh * 0.5, 0, bh * 0.5);
    if (isHazard) {
      bg.addColorStop(0, '#F05642');
      bg.addColorStop(1, '#9E1F16');
    } else if (isTarget) {
      bg.addColorStop(0, isSpace ? '#DCE9FA' : '#F7DFAC');
      bg.addColorStop(0.5, isSpace ? '#8EB0D9' : '#DC9F44');
      bg.addColorStop(1, isSpace ? '#4B658A' : '#9E6620');
    } else if (isSpace) {
      bg.addColorStop(0, '#C5D4E8');
      bg.addColorStop(1, '#506480');
    } else {
      bg.addColorStop(0, '#C7A98B');
      bg.addColorStop(1, '#7D5C3E');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.strokeStyle = isSpace ? '#121A2B' : '#2D180E';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -bw * 0.5, -bh * 0.5, bw, bh, 6);
    ctx.fill();
    ctx.stroke();
    /* Top specular chamfer */
    ctx.fillStyle = 'rgba(255,248,230,0.34)';
    ctx.fillRect(-bw * 0.46, -bh * 0.5 + 2, bw * 0.92, 3);
    if (isTarget) {
      /* Subtle golden target edge shimmer */
      ctx.strokeStyle = 'rgba(255,232,145,' + (0.32 + 0.18 * Math.sin(time * 3.5)).toFixed(3) + ')';
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, -bw * 0.5 + 2, -bh * 0.5 + 2, bw - 4, bh - 4, 4);
      ctx.stroke();
    }
  }

  /* ---------------- Persistent Translucent Grease Stains ---------------- */

  function drawGreaseMarks(ctx, marks) {
    if (!marks || !marks.length) return;
    ctx.save();
    for (var i = 0; i < marks.length; i++) {
      var m = marks[i];
      if (!m) continue;
      var r = m.r || 7;
      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.angle || 0);
      ctx.fillStyle = 'rgba(182,114,28,0.22)';
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.35, r * 0.72, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,222,135,0.26)';
      ctx.beginPath();
      ctx.ellipse(-r * 0.3, -r * 0.16, r * 0.46, r * 0.22, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  /* ---------------- 2.5D Mouth-Watering Soft-Body Item Renderer (All 8 Items) ---------------- */

  function buildSpineSamples(nodes) {
    var n = nodes.length;
    var pts = [];
    if (n === 0) return pts;
    if (n === 1) {
      pts.push({ x: nodes[0].x, y: nodes[0].y, r: nodes[0].r || nodes[0].radius || 12, t: 0 });
      return pts;
    }
    var subSteps = 3;
    for (var i = 0; i < n - 1; i++) {
      var p0 = nodes[Math.max(0, i - 1)];
      var p1 = nodes[i];
      var p2 = nodes[i + 1];
      var p3 = nodes[Math.min(n - 1, i + 2)];
      var r1 = p1.r || p1.radius || 12;
      var r2 = p2.r || p2.radius || 12;
      for (var s = 0; s < subSteps; s++) {
        var u = s / subSteps;
        var u2 = u * u;
        var u3 = u2 * u;
        var x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * u +
          (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * u2 +
          (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * u3);
        var y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * u +
          (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * u2 +
          (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * u3);
        pts.push({
          x: x,
          y: y,
          r: lerp(r1, r2, u),
          t: (i + u) / (n - 1)
        });
      }
    }
    var last = nodes[n - 1];
    pts.push({ x: last.x, y: last.y, r: last.r || last.radius || 12, t: 1 });

    /* Compute smooth unit tangents and perpendicular normals */
    var m = pts.length;
    for (var j = 0; j < m; j++) {
      var a = pts[Math.max(0, j - 1)];
      var b = pts[Math.min(m - 1, j + 1)];
      var tx = b.x - a.x;
      var ty = b.y - a.y;
      var len = Math.sqrt(tx * tx + ty * ty) || 1;
      tx /= len;
      ty /= len;
      pts[j].tx = tx;
      pts[j].ty = ty;
      pts[j].nx = -ty;
      pts[j].ny = tx;
    }
    return pts;
  }

  function strokeSmoothSpine(ctx, pts) {
    if (pts.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    ctx.stroke();
  }

  function heatColorMix(heat, rawRgb, goldenRgb, crispyRgb, burntRgb) {
    var h = clamp(heat || 0, 0, 1);
    if (h < 0.45) return mixRgb(rawRgb, goldenRgb, h / 0.45);
    if (h < 0.82) return mixRgb(goldenRgb, crispyRgb, (h - 0.45) / 0.37);
    return mixRgb(crispyRgb, burntRgb, (h - 0.82) / 0.18);
  }

  function drawSoftBodyItem(ctx, nodes, itemId, heat, time, panInfo) {
    if (!nodes || !nodes.length) return;
    var pts = buildSpineSamples(nodes);
    if (pts.length < 2) return;
    var id = itemId || 'sausage';
    var h = clamp(heat || 0, 0, 1);

    /* Grounded ambient drop shadow beneath item centroid */
    var mid = pts[Math.floor(pts.length * 0.5)];
    var avgR = mid.r || 12;

    /* Item-specific renderers */
    if (id === 'beefball') {
      drawBeefballSkewer(ctx, nodes, pts, h, time);
      return;
    }
    if (id === 'bacon') {
      drawBaconRibbon(ctx, pts, h, time);
      return;
    }
    if (id === 'mochi') {
      drawMochiCheese(ctx, pts, h, time, panInfo);
      return;
    }
    if (id === 'latiao') {
      drawLatiaoStrip(ctx, pts, h, time);
      return;
    }
    if (id === 'boss_pie') {
      drawBossPie(ctx, pts, h, time);
      return;
    }
    if (id === 'salted_fish') {
      drawSaltedFish(ctx, pts, h, time);
      return;
    }
    if (id === 'flipflop') {
      drawFlipFlop(ctx, pts, h, time);
      return;
    }

    /* Default Hero: Signature Glazed Taiwanese Grilled Sausage */
    var baseColor = heatColorMix(h, [232, 118, 86], [204, 86, 40], [138, 46, 22], [54, 28, 22]);
    var hiColor = heatColorMix(h, [255, 174, 134], [248, 146, 78], [192, 86, 42], [92, 52, 40]);
    var darkColor = heatColorMix(h, [156, 56, 38], [122, 38, 18], [76, 22, 12], [28, 14, 12]);
    var thick = avgR * 2;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    /* Pinched sausage casing tie-knots at both ends */
    var pStart = pts[0];
    var pEnd = pts[pts.length - 1];
    ctx.fillStyle = darkColor;
    ctx.strokeStyle = '#2B130B';
    ctx.lineWidth = 2.2;
    drawSausageKnot(ctx, pStart.x - pStart.tx * (avgR * 0.92), pStart.y - pStart.ty * (avgR * 0.92), -pStart.tx, -pStart.ty);
    drawSausageKnot(ctx, pEnd.x + pEnd.tx * (avgR * 0.92), pEnd.y + pEnd.ty * (avgR * 0.92), pEnd.tx, pEnd.ty);

    /* Thick warm-espresso comic-editorial outline */
    ctx.strokeStyle = '#2B130B';
    ctx.lineWidth = thick + 5.6;
    strokeSmoothSpine(ctx, pts);

    /* Lower cylindrical shadow volume */
    ctx.strokeStyle = darkColor;
    ctx.lineWidth = thick + 0.5;
    strokeSmoothSpine(ctx, pts);

    /* Main plump juicy body shifted slightly up-left for 2.5D cylindrical volume */
    ctx.save();
    ctx.translate(-1.2, -1.6);
    ctx.strokeStyle = baseColor;
    ctx.lineWidth = thick * 0.84;
    strokeSmoothSpine(ctx, pts);

    /* Upper sunlit warm roast highlight band */
    ctx.translate(-0.8, -1.8);
    ctx.strokeStyle = hiColor;
    ctx.lineWidth = thick * 0.44;
    strokeSmoothSpine(ctx, pts);
    ctx.restore();

    /* Dynamic sear grill marks: parallel diagonal char stripes, diamond cross-hatch only once crispy (0.72+) */
    if (h > 0.16) {
      var searAlpha = clamp((h - 0.16) / 0.55, 0, 0.72);
      ctx.lineCap = 'round';
      for (var k = 2; k < pts.length - 2; k += 3) {
        var sp = pts[k];
        var span = sp.r * 0.6;
        ctx.strokeStyle = 'rgba(58,20,8,' + searAlpha.toFixed(3) + ')';
        ctx.lineWidth = Math.max(2, sp.r * 0.2);
        ctx.beginPath();
        ctx.moveTo(sp.x - sp.nx * span - sp.tx * 3.5, sp.y - sp.ny * span - sp.ty * 3.5);
        ctx.lineTo(sp.x + sp.nx * span * 0.55 + sp.tx * 3.5, sp.y + sp.ny * span * 0.55 + sp.ty * 3.5);
        ctx.stroke();
        /* Caramelized amber halo along each stripe for appetizing depth */
        ctx.strokeStyle = 'rgba(255,170,90,' + (searAlpha * 0.35).toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(sp.x - sp.nx * span - sp.tx * 1.2, sp.y - sp.ny * span - sp.ty * 1.2 - 1.4);
        ctx.lineTo(sp.x + sp.nx * span * 0.55 + sp.tx * 5.8, sp.y + sp.ny * span * 0.55 + sp.ty * 5.8 - 1.4);
        ctx.stroke();
        if (h > 0.72) {
          ctx.strokeStyle = 'rgba(40,14,6,' + (searAlpha * 0.6).toFixed(3) + ')';
          ctx.lineWidth = Math.max(1.6, sp.r * 0.14);
          ctx.beginPath();
          ctx.moveTo(sp.x - sp.nx * span * 0.8 + sp.tx * 3.5, sp.y - sp.ny * span * 0.8 + sp.ty * 3.5);
          ctx.lineTo(sp.x + sp.nx * span * 0.4 - sp.tx * 3.5, sp.y + sp.ny * span * 0.4 - sp.ty * 3.5);
          ctx.stroke();
        }
      }
    }

    /* Crispy blister bubbles along top skin (0.58..1.0) */
    if (h > 0.58) {
      var bCount = Math.floor((h - 0.55) * 16);
      for (var bi = 0; bi < bCount; bi++) {
        var idx = Math.min(pts.length - 2, Math.max(1, Math.floor(((bi + 0.5) / Math.max(1, bCount)) * pts.length)));
        var bp = pts[idx];
        var side = (bi % 2 === 0 ? 1 : -1) * 0.35;
        var br = 2.2 + 1.4 * Math.sin(time * 9 + bi * 2.1);
        ctx.fillStyle = h > 0.88 ? '#FF8038' : '#FFE0A6';
        ctx.beginPath();
        ctx.arc(bp.x + bp.nx * bp.r * side, bp.y + bp.ny * bp.r * side - 2, Math.max(1.2, br), 0, TAU);
        ctx.fill();
      }
    }

    /* Glowing charcoal ember cracks right before burnt_pop! */
    if (h > 0.86) {
      var ePulse = 0.55 + 0.45 * Math.sin(time * 18);
      ctx.strokeStyle = 'rgba(255,112,38,' + ePulse.toFixed(3) + ')';
      ctx.lineWidth = 1.8;
      for (var ei = 4; ei < pts.length - 4; ei += 5) {
        var ep = pts[ei];
        ctx.beginPath();
        ctx.moveTo(ep.x - ep.nx * 5, ep.y - ep.ny * 5);
        ctx.lineTo(ep.x + ep.tx * 4, ep.y + ep.ty * 4);
        ctx.lineTo(ep.x + ep.nx * 5, ep.y + ep.ny * 5);
        ctx.stroke();
      }
    }

    /* Glossy moving oil specular ribbon */
    var specAlpha = (h > 0.88) ? 0.22 : (0.58 + 0.14 * Math.sin(time * 4));
    ctx.strokeStyle = 'rgba(255,248,226,' + specAlpha.toFixed(3) + ')';
    ctx.lineWidth = Math.max(2.6, avgR * 0.28);
    ctx.beginPath();
    for (var si = 2; si < pts.length - 2; si++) {
      var pt = pts[si];
      var sx = pt.x - pt.nx * (pt.r * 0.36) - 1.5;
      var sy = pt.y - pt.ny * (pt.r * 0.36) - 2.2;
      if (si === 2) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    ctx.restore();
  }

  function drawSausageKnot(ctx, x, y, dx, dy) {
    var ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(-2, -3);
    ctx.lineTo(7, -5.5);
    ctx.quadraticCurveTo(9, 0, 7, 5.5);
    ctx.lineTo(-2, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function drawBaconRibbon(ctx, pts, heat, time) {
    var leanCol = heatColorMix(heat, [209, 76, 68], [168, 48, 36], [116, 30, 22], [48, 20, 16]);
    var fatCol = heatColorMix(heat, [255, 240, 218], [248, 214, 152], [202, 146, 82], [88, 62, 44]);
    var thick = (pts[0].r || 8) * 2.1;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    /* Wavy crinkle offset along spine */
    var wavyPts = [];
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var wave = Math.sin(p.t * PI * 6 + heat * 3) * (1.8 + heat * 2.4);
      wavyPts.push({ x: p.x + p.nx * wave, y: p.y + p.ny * wave, nx: p.nx, ny: p.ny, r: p.r });
    }
    ctx.strokeStyle = '#2B130B';
    ctx.lineWidth = thick + 4.8;
    strokeSmoothSpine(ctx, wavyPts);
    ctx.strokeStyle = leanCol;
    ctx.lineWidth = thick;
    strokeSmoothSpine(ctx, wavyPts);
    /* Striated creamy fat bands */
    ctx.strokeStyle = fatCol;
    ctx.lineWidth = thick * 0.28;
    ctx.beginPath();
    for (var j = 0; j < wavyPts.length; j++) {
      var wp = wavyPts[j];
      var ox = wp.x + wp.nx * (thick * 0.2);
      var oy = wp.y + wp.ny * (thick * 0.2);
      if (j === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
    }
    ctx.stroke();
    ctx.beginPath();
    for (var k = 0; k < wavyPts.length; k++) {
      var wp2 = wavyPts[k];
      var ox2 = wp2.x - wp2.nx * (thick * 0.22);
      var oy2 = wp2.y - wp2.ny * (thick * 0.22);
      if (k === 0) ctx.moveTo(ox2, oy2);
      else ctx.lineTo(ox2, oy2);
    }
    ctx.stroke();
    /* Glossy fat shimmer */
    ctx.strokeStyle = 'rgba(255,250,235,0.48)';
    ctx.lineWidth = 2;
    strokeSmoothSpine(ctx, wavyPts);
    ctx.restore();
  }

  function drawMochiCheese(ctx, pts, heat, time, panInfo) {
    var bodyCol = heatColorMix(heat, [255, 250, 236], [248, 224, 174], [214, 154, 86], [76, 48, 30]);
    var thick = (pts[0].r || 14) * 2;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    /* Translucent melted cheese pull threads stretching toward pan if nearby! */
    if (panInfo && pts.length > 2) {
      var mid = pts[Math.floor(pts.length * 0.5)];
      var pdx = mid.x - (panInfo.x + 64);
      var pdy = mid.y - panInfo.y;
      var dist = Math.sqrt(pdx * pdx + pdy * pdy);
      if (dist > 14 && dist < 115) {
        var pullAlpha = clamp(1 - (dist - 14) / 101, 0, 0.72);
        ctx.strokeStyle = 'rgba(255,232,148,' + pullAlpha.toFixed(3) + ')';
        ctx.lineWidth = 2.6 * pullAlpha + 1;
        for (var s = -1; s <= 1; s += 2) {
          var anchor = pts[s < 0 ? 2 : pts.length - 3];
          ctx.beginPath();
          ctx.moveTo(anchor.x, anchor.y);
          ctx.quadraticCurveTo(
            (anchor.x + panInfo.x + 64) * 0.5,
            (anchor.y + panInfo.y) * 0.5 + 12,
            panInfo.x + 64 + s * 18,
            panInfo.y - 4
          );
          ctx.stroke();
        }
      }
    }

    ctx.strokeStyle = '#4A311D';
    ctx.lineWidth = thick + 5;
    strokeSmoothSpine(ctx, pts);
    ctx.strokeStyle = bodyCol;
    ctx.lineWidth = thick;
    strokeSmoothSpine(ctx, pts);

    /* Melted golden cheese core peek & toasted mochi blister spots */
    ctx.strokeStyle = 'rgba(255,222,115,0.65)';
    ctx.lineWidth = thick * 0.36;
    strokeSmoothSpine(ctx, pts);
    if (heat > 0.22) {
      ctx.fillStyle = 'rgba(166,94,34,' + clamp(heat * 0.85, 0, 0.8).toFixed(3) + ')';
      for (var b = 2; b < pts.length - 2; b += 4) {
        ctx.beginPath();
        ctx.ellipse(pts[b].x, pts[b].y - 3, 5.5, 3.2, 0.2, 0, TAU);
        ctx.fill();
      }
      ctx.fillStyle = '#000000';
    }
    ctx.restore();
  }

  function drawBeefballSkewer(ctx, nodes, pts, heat, time) {
    var ballCol = heatColorMix(heat, [154, 92, 68], [128, 66, 38], [88, 42, 24], [38, 20, 16]);
    var hiCol = heatColorMix(heat, [196, 134, 104], [176, 108, 68], [132, 74, 46], [68, 40, 32]);
    ctx.save();
    ctx.lineCap = 'round';
    /* Bamboo skewer running cleanly through spine */
    var first = pts[0];
    var last = pts[pts.length - 1];
    ctx.strokeStyle = '#472B12';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(first.x - first.tx * 16, first.y - first.ty * 16);
    for (var i = 0; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.lineTo(last.x + last.tx * 14, last.y + last.ty * 14);
    ctx.stroke();
    ctx.strokeStyle = '#E8C584';
    ctx.lineWidth = 3;
    ctx.stroke();

    /* 4 juicy bouncy hand-pounded beefballs along nodes */
    var ballIndices = [0, Math.floor((nodes.length - 1) * 0.34), Math.floor((nodes.length - 1) * 0.67), nodes.length - 1];
    for (var k = 0; k < ballIndices.length; k++) {
      var nd = nodes[ballIndices[k]];
      var br = (nd.r || nd.radius || 13.5) * 1.06;
      var bg = ctx.createRadialGradient(nd.x - br * 0.3, nd.y - br * 0.35, 2, nd.x, nd.y, br * 1.15);
      bg.addColorStop(0, hiCol);
      bg.addColorStop(0.65, ballCol);
      bg.addColorStop(1, '#2D140C');
      ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
      ctx.strokeStyle = '#26110A';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(nd.x, nd.y, br, 0, TAU);
      ctx.fill();
      ctx.stroke();
      /* Glossy broth highlight + tiny green scallion fleck */
      ctx.fillStyle = 'rgba(255,244,218,0.52)';
      ctx.beginPath();
      ctx.ellipse(nd.x - br * 0.32, nd.y - br * 0.34, 4.2, 2.4, -0.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#62B84A';
      ctx.fillRect(nd.x + 2, nd.y + 1, 3.2, 2.2);
    }
    ctx.restore();
  }

  function drawLatiaoStrip(ctx, pts, heat, time) {
    var oilCol = heatColorMix(heat, [216, 62, 24], [184, 42, 16], [134, 24, 12], [48, 16, 12]);
    var thick = (pts[0].r || 8.5) * 2;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#361008';
    ctx.lineWidth = thick + 4.8;
    strokeSmoothSpine(ctx, pts);
    ctx.strokeStyle = oilCol;
    ctx.lineWidth = thick;
    strokeSmoothSpine(ctx, pts);

    /* Shimmering red chili oil glaze + sesame seeds & chili flakes */
    ctx.strokeStyle = 'rgba(255,152,64,0.56)';
    ctx.lineWidth = thick * 0.36;
    strokeSmoothSpine(ctx, pts);
    for (var i = 2; i < pts.length - 2; i += 3) {
      var p = pts[i];
      var off = ((i % 2 === 0) ? 1 : -1) * (p.r * 0.35);
      ctx.fillStyle = (i % 6 === 0) ? '#FFF0C2' : '#FFE066';
      ctx.beginPath();
      ctx.ellipse(p.x + p.nx * off, p.y + p.ny * off, 2.2, 1.2, i, 0, TAU);
      ctx.fill();
      if (i % 5 === 0) {
        ctx.fillStyle = '#8F0F08';
        ctx.fillRect(p.x - p.nx * off, p.y - p.ny * off, 2.6, 2.2);
      }
    }
    ctx.restore();
  }

  function drawBossPie(ctx, pts, heat, time) {
    var crustCol = heatColorMix(heat, [242, 198, 114], [224, 158, 56], [174, 102, 28], [58, 34, 18]);
    var thick = (pts[0].r || 10) * 2.15;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#3B220B';
    ctx.lineWidth = thick + 5;
    strokeSmoothSpine(ctx, pts);
    ctx.strokeStyle = crustCol;
    ctx.lineWidth = thick;
    strokeSmoothSpine(ctx, pts);
    /* Golden pie lattice scoring */
    ctx.strokeStyle = 'rgba(136,76,22,0.55)';
    ctx.lineWidth = 2;
    for (var i = 2; i < pts.length - 2; i += 3) {
      var p = pts[i];
      var span = p.r * 0.72;
      ctx.beginPath();
      ctx.moveTo(p.x - p.nx * span - p.tx * 5, p.y - p.ny * span - p.ty * 5);
      ctx.lineTo(p.x + p.nx * span + p.tx * 5, p.y + p.ny * span + p.ty * 5);
      ctx.stroke();
    }
    /* Brushed egg-wash specular gleam */
    ctx.strokeStyle = 'rgba(255,248,205,0.55)';
    ctx.lineWidth = 3;
    strokeSmoothSpine(ctx, pts);
    ctx.restore();
  }

  function drawSaltedFish(ctx, pts, heat, time) {
    var silverTop = heatColorMix(heat, [126, 158, 184], [156, 146, 122], [128, 96, 62], [46, 36, 30]);
    var silverBot = heatColorMix(heat, [224, 236, 245], [222, 206, 174], [174, 134, 92], [74, 58, 48]);
    ctx.save();
    /* Tapered fish polygon along spine normals */
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var profile = Math.sin(clamp(p.t * 0.92 + 0.08, 0.08, 0.98) * PI);
      var rad = (p.r || 12) * (0.38 + 0.88 * profile);
      var x = p.x + p.nx * rad;
      var y = p.y + p.ny * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    /* Forked tail fin at end */
    var tail = pts[pts.length - 1];
    ctx.lineTo(tail.x + tail.tx * 15 + tail.nx * 12, tail.y + tail.ty * 15 + tail.ny * 12);
    ctx.lineTo(tail.x + tail.tx * 6, tail.y + tail.ty * 6);
    ctx.lineTo(tail.x + tail.tx * 15 - tail.nx * 12, tail.y + tail.ty * 15 - tail.ny * 12);
    for (var j = pts.length - 1; j >= 0; j--) {
      var p2 = pts[j];
      var profile2 = Math.sin(clamp(p2.t * 0.92 + 0.08, 0.08, 0.98) * PI);
      var rad2 = (p2.r || 12) * (0.38 + 0.88 * profile2);
      ctx.lineTo(p2.x - p2.nx * rad2, p2.y - p2.ny * rad2);
    }
    ctx.closePath();

    var mid = pts[Math.floor(pts.length * 0.45)];
    var fg = ctx.createLinearGradient(mid.x - mid.nx * 14, mid.y - mid.ny * 14, mid.x + mid.nx * 14, mid.y + mid.ny * 14);
    fg.addColorStop(0, silverTop);
    fg.addColorStop(0.55, silverBot);
    fg.addColorStop(1, '#788896');
    ctx.fillStyle = '#000000'; ctx.fillStyle = fg;
    ctx.fill();
    ctx.strokeStyle = '#1E2733';
    ctx.lineWidth = 2.6;
    ctx.stroke();

    /* Cross-hatch iridescent scales */
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = 1.2;
    for (var s = 4; s < pts.length - 4; s += 3) {
      var sp = pts[s];
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 4.5, 0, PI);
      ctx.stroke();
    }

    /* Iconic deadpan salted-fish staring eye on heavy head end */
    var head = pts[Math.min(2, pts.length - 1)];
    ctx.fillStyle = '#FFFDF5';
    ctx.beginPath();
    ctx.arc(head.x - head.nx * 2, head.y - head.ny * 2, 5.2, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#1B222B';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#141920';
    ctx.beginPath();
    ctx.arc(head.x - head.nx * 2, head.y - head.ny * 2, 2.2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawFlipFlop(ctx, pts, heat, time) {
    var soleTop = heatColorMix(heat, [246, 250, 255], [240, 232, 210], [194, 158, 118], [62, 50, 44]);
    var soleBot = heatColorMix(heat, [46, 134, 218], [40, 112, 184], [32, 76, 126], [28, 34, 46]);
    var thick = (pts[0].r || 11.5) * 1.9;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    /* Iconic white-and-blue coastal flip-flop sole */
    ctx.strokeStyle = '#1B2A40';
    ctx.lineWidth = thick + 4.8;
    strokeSmoothSpine(ctx, pts);
    ctx.strokeStyle = soleBot;
    ctx.lineWidth = thick;
    strokeSmoothSpine(ctx, pts);

    /* Crisp white upper footbed */
    ctx.beginPath();
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      var ox = p.x - p.nx * (thick * 0.22);
      var oy = p.y - p.ny * (thick * 0.22);
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
    }
    ctx.strokeStyle = soleTop;
    ctx.lineWidth = thick * 0.48;
    ctx.stroke();

    /* Vivid cobalt-blue V-strap riding over arch */
    var pToe = pts[Math.floor(pts.length * 0.72)];
    var pArch = pts[Math.floor(pts.length * 0.36)];
    ctx.strokeStyle = '#1B2A40';
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(pArch.x - pArch.nx * 4, pArch.y - pArch.ny * 4);
    ctx.quadraticCurveTo(
      (pArch.x + pToe.x) * 0.5 - pArch.nx * 19,
      (pArch.y + pToe.y) * 0.5 - pArch.ny * 19,
      pToe.x - pToe.nx * 3,
      pToe.y - pToe.ny * 3
    );
    ctx.stroke();
    ctx.strokeStyle = '#2F88E8';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.restore();
  }

  /* ---------------- Stovetop Halo, 4 Detailed Pans, Charge Arc & Chopsticks ---------------- */

  function drawStoveAndPan(ctx, pan, heat, time, panIdOverride, burnWarning, gravityScale) {
    var px = (pan && pan.x !== undefined) ? pan.x : ((pan && pan.pivotX !== undefined) ? pan.pivotX : DEFAULT_PAN_X);
    var py = (pan && pan.y !== undefined) ? pan.y : ((pan && pan.pivotY !== undefined) ? pan.pivotY : DEFAULT_PAN_Y);
    var ang = (pan && pan.angle !== undefined) ? pan.angle : 0;
    var len = (pan && (pan.bowlEnd || pan.length)) ? (pan.bowlEnd || pan.length) : 128;
    var panId = panIdOverride || (pan && pan.profile && pan.profile.id) || (pan && (pan.id || pan.type)) || 'iron';
    var charge = clamp((pan && (pan.charge !== undefined ? pan.charge : pan.power)) || 0, 0, 1);
    var glowStrength = clamp((pan && pan.glow !== undefined ? pan.glow : 0.35) + (heat || 0) * 0.65, 0.25, 1.0);
    var grav = (gravityScale && gravityScale > 0) ? gravityScale : 1.0;

    /* Grounded Cast-Iron Stove Burner Grate + Multi-Ring Soft Stovetop Underglow */
    var burnerX = px + 70;
    var burnerY = py + 31;
    var pulse = 0.90 + 0.10 * Math.sin(time * (burnWarning ? 18 : 7.5));

    /* Soft grounded base contact shadow beneath stove grate */
    drawSoftShadow(ctx, burnerX, burnerY + 7, 56, 13, 0.34);

    /* Multi-ring warm radiant stovetop underglow */
    if (panId === 'maglev') {
      drawGlowHalo(ctx, burnerX, burnerY, 70 * pulse, 'rgba(92,226,255,' + (0.44 * glowStrength).toFixed(3) + ')', 'rgba(46,126,255,0.08)', true);
      drawGlowHalo(ctx, burnerX, burnerY + 2, 36 * pulse, 'rgba(190,248,255,' + (0.50 * glowStrength).toFixed(3) + ')', 'rgba(80,210,255,0.08)', true);
    } else if (burnWarning) {
      drawGlowHalo(ctx, burnerX, burnerY, 84 * pulse, 'rgba(255,68,28,0.68)', 'rgba(255,36,12,0.16)', true);
      drawGlowHalo(ctx, burnerX, burnerY + 2, 42 * pulse, 'rgba(255,198,92,0.58)', 'rgba(255,80,24,0.14)', true);
    } else {
      drawGlowHalo(ctx, burnerX, burnerY, 74 * pulse, 'rgba(255,134,46,' + (0.46 * glowStrength).toFixed(3) + ')', 'rgba(255,68,20,0.09)', true);
      drawGlowHalo(ctx, burnerX, burnerY + 2, 38 * pulse, 'rgba(255,214,116,' + (0.42 * glowStrength).toFixed(3) + ')', 'rgba(255,120,38,0.10)', true);
    }

    /* Grounded Cast-Iron Spider Burner Grate (solid matte charcoal rings + 6 beveled prongs) */
    ctx.save();
    ctx.translate(burnerX, burnerY + 4);
    /* Outer heavy cast-iron drip pan base */
    ctx.fillStyle = (panId === 'maglev') ? '#1D2940' : '#251D1A';
    ctx.strokeStyle = '#120D0B';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(0, 2, 50, 11.5, 0, 0, TAU);
    ctx.fill();
    ctx.stroke();

    /* Inner glowing gas/ember flame ring */
    ctx.fillStyle = (panId === 'maglev')
      ? 'rgba(110,234,255,' + (0.42 + 0.30 * glowStrength).toFixed(3) + ')'
      : 'rgba(255,138,44,' + (0.38 + 0.38 * glowStrength).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(0, 0.5, 32, 6.8, 0, 0, TAU);
    ctx.fill();

    /* Center cast-iron burner cap */
    ctx.fillStyle = '#332C2A';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 3.8, 0, 0, TAU);
    ctx.fill();
    ctx.strokeStyle = '#161110';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    /* 6 Grounded Radial Cast-Iron Grate Prongs supporting the skillet */
    ctx.strokeStyle = '#1B1615';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    for (var gi = 0; gi < 6; gi++) {
      var ga = (gi / 6) * TAU + 0.25;
      var ix = Math.cos(ga) * 14;
      var iy = Math.sin(ga) * 3.4;
      var ox = Math.cos(ga) * 48;
      var oy = Math.sin(ga) * 10.5;
      ctx.beginPath();
      ctx.moveTo(ix, iy - 1);
      ctx.lineTo(ox, oy + 1);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,214,172,0.22)';
    ctx.lineWidth = 1.2;
    for (var gi2 = 0; gi2 < 6; gi2++) {
      var ga2 = (gi2 / 6) * TAU + 0.25;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ga2) * 16, Math.sin(ga2) * 3.8 - 2);
      ctx.lineTo(Math.cos(ga2) * 44, Math.sin(ga2) * 9.5);
      ctx.stroke();
    }
    ctx.restore();

    /* Hold-Charge Power Arc + 65-75% Ballistic Flight Trajectory Preview Dots */
    if (charge > 0.03) {
      ctx.save();
      ctx.translate(px, py);
      var arcR = len + 18;
      var startA = 0.22;
      var sweep = charge * 1.15;
      ctx.strokeStyle = 'rgba(42,20,10,0.26)';
      ctx.lineWidth = 6.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(0, 0, arcR, startA - 1.15, startA);
      ctx.stroke();

      var cg = ctx.createLinearGradient(arcR, -80, arcR, 20);
      cg.addColorStop(0, '#FF4B2B');
      cg.addColorStop(0.5, '#FFB833');
      cg.addColorStop(1, '#FFE680');
      ctx.strokeStyle = cg;
      ctx.lineWidth = 4.6;
      ctx.beginPath();
      ctx.arc(0, 0, arcR, startA - sweep, startA);
      ctx.stroke();

      var tipA = startA - sweep;
      drawGlowHalo(ctx, Math.cos(tipA) * arcR, Math.sin(tipA) * arcR, 12, 'rgba(255,232,140,0.85)', 'rgba(255,120,40,0.12)', true);
      ctx.restore();

      /* Tapering ballistic trajectory preview (~70% of expected arc so players read launch force intuitively) */
      var boost = (pan && pan.profile && pan.profile.launchBoost) ? pan.profile.launchBoost : 1.0;
      var launchX = px + 68;
      var launchY = py - 14;
      var vx0 = (168 + charge * 250) * boost;
      var vy0 = -(310 + charge * 395) * boost;
      var gAcc = 960 * grav;
      var totalPreviewT = clamp(((-vy0) / gAcc) * 1.38, 0.34, 1.08);
      var dotCount = 13;
      ctx.save();
      for (var di = 1; di <= dotCount; di++) {
        var frac = di / dotCount;
        var dtStep = frac * totalPreviewT;
        var bx = launchX + vx0 * dtStep;
        var by = launchY + vy0 * dtStep + 0.5 * gAcc * dtStep * dtStep;
        if (bx > WORLD_W + 24 || by > WORLD_H + 10) break;
        var alpha = (1 - frac * 0.78) * clamp(charge * 2.4, 0.25, 0.92);
        var rad = lerp(4.6, 1.8, frac);
        ctx.fillStyle = 'rgba(42,18,8,' + (alpha * 0.55).toFixed(3) + ')';
        ctx.beginPath();
        ctx.arc(bx, by + 1, rad + 1.2, 0, TAU);
        ctx.fill();
        ctx.fillStyle = mixRgb([255, 240, 176], [255, 134, 48], clamp(charge * 0.7 + frac * 0.3, 0, 1));
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(bx, by, rad, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.restore();
    }

    /* Detailed 2.5D Pan: negate angle because physics.js uses +angle = UP (CCW), while Canvas2D rotate(+) is CW! */
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-ang);

    drawSoftShadow(ctx, len * 0.55, 24, len * 0.48, 8, 0.28);

    if (panId === 'copper') {
      drawPanCopper(ctx, len, glowStrength);
    } else if (panId === 'wok') {
      drawPanWok(ctx, len, glowStrength);
    } else if (panId === 'maglev') {
      drawPanMaglev(ctx, len, glowStrength, time);
    } else {
      drawPanIron(ctx, len, glowStrength);
    }
    drawPanRimOpening(ctx, len, panId, glowStrength);

    /* Pivot brass rivet glint */
    ctx.fillStyle = '#F2CA66';
    ctx.beginPath();
    ctx.arc(4, 2, 3.2, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function drawPanRimOpening(ctx, len, panId, glow) {
    /* 2.5D elliptical pan opening so every pan reads as a deep skillet (never a flat blade) */
    var x0 = 14;
    var x1 = len + 6;
    var cx = (x0 + x1) * 0.5;
    var rx = (x1 - x0) * 0.5;
    var cy = -9.5;
    var ry = 6.2;
    var inner = ctx.createLinearGradient(0, cy - ry, 0, cy + ry);
    if (panId === 'copper') {
      inner.addColorStop(0, '#5A2A12');
      inner.addColorStop(1, '#B8693A');
    } else if (panId === 'maglev') {
      inner.addColorStop(0, '#1E2A40');
      inner.addColorStop(1, '#5D7396');
    } else if (panId === 'wok') {
      inner.addColorStop(0, '#12151C');
      inner.addColorStop(1, '#3A4252');
    } else {
      inner.addColorStop(0, '#0F0E10');
      inner.addColorStop(1, '#3A373D');
    }
    ctx.fillStyle = '#000000'; ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    ctx.fill();
    /* Shimmering hot oil film pooled in the pan */
    ctx.fillStyle = 'rgba(255,196,96,' + (0.10 + 0.22 * glow).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(cx + rx * 0.08, cy + ry * 0.25, rx * 0.72, ry * 0.45, 0, 0, TAU);
    ctx.fill();
    /* Rim outline + bright front lip highlight */
    ctx.strokeStyle = '#141112';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    ctx.stroke();
    ctx.strokeStyle = (panId === 'copper') ? 'rgba(255,214,170,0.85)' : ((panId === 'maglev') ? 'rgba(170,236,255,0.85)' : 'rgba(236,228,220,0.55)');
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx - 1.2, ry - 1.2, 0, 0.08 * PI, 0.92 * PI);
    ctx.stroke();
  }

  function drawPanIron(ctx, len, glow) {
    /* Ergonomic handle extending left from pivot */
    ctx.fillStyle = '#2B282A';
    ctx.strokeStyle = '#141112';
    ctx.lineWidth = 2.6;
    roundRectPath(ctx, -46, -5, 68, 13, 6);
    ctx.fill();
    ctx.stroke();
    /* Hanging hole */
    ctx.fillStyle = '#E8C496';
    ctx.beginPath();
    ctx.ellipse(-34, 1.5, 4.5, 2.8, 0, 0, TAU);
    ctx.fill();

    /* Heavy beveled cast-iron skillet bowl (spans +16..+len) */
    var pg = ctx.createLinearGradient(16, -8, len, 18);
    pg.addColorStop(0, '#4E4B52');
    pg.addColorStop(0.45, '#2E2B30');
    pg.addColorStop(1, '#19171A');
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(14, -8);
    ctx.lineTo(len + 6, -12);
    ctx.quadraticCurveTo(len + 2, 13, len - 14, 15);
    ctx.lineTo(28, 15);
    ctx.quadraticCurveTo(16, 12, 14, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Warm stove ember underglow reflected along pan belly */
    ctx.strokeStyle = 'rgba(255,120,42,' + (0.45 * glow).toFixed(3) + ')';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, 15.5);
    ctx.lineTo(len - 14, 15.5);
    ctx.stroke();

    /* Glossy seasoned oil rim highlight */
    ctx.strokeStyle = 'rgba(255,240,210,0.34)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(18, -6);
    ctx.lineTo(len + 2, -9.5);
    ctx.stroke();
  }

  function drawPanCopper(ctx, len, glow) {
    /* Riveted brushed brass handle */
    var hg = ctx.createLinearGradient(-46, -5, 22, 8);
    hg.addColorStop(0, '#FFE494');
    hg.addColorStop(1, '#A67524');
    ctx.fillStyle = '#000000'; ctx.fillStyle = hg;
    ctx.strokeStyle = '#38200D';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -46, -5, 68, 12, 6);
    ctx.fill();
    ctx.stroke();

    /* Hammered rose-gold French copper saute pan */
    var cg = ctx.createLinearGradient(16, -10, len, 18);
    cg.addColorStop(0, '#FFB98A');
    cg.addColorStop(0.35, '#DB7B46');
    cg.addColorStop(0.75, '#B05226');
    cg.addColorStop(1, '#752F14');
    ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(14, -9);
    ctx.lineTo(len + 6, -12);
    ctx.quadraticCurveTo(len + 2, 14, len - 14, 16);
    ctx.lineTo(26, 16);
    ctx.quadraticCurveTo(16, 12, 14, -9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Specular copper sheen */
    ctx.fillStyle = 'rgba(255,240,220,0.48)';
    roundRectPath(ctx, 28, -4, len - 44, 4, 2);
    ctx.fill();
  }

  function drawPanWok(ctx, len, glow) {
    /* Warm beechwood street-food wok handle */
    var wg = ctx.createLinearGradient(-50, -6, 18, 10);
    wg.addColorStop(0, '#E3A464');
    wg.addColorStop(1, '#8C4E22');
    ctx.fillStyle = '#000000'; ctx.fillStyle = wg;
    ctx.strokeStyle = '#2B160B';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -50, -6, 68, 14, 7);
    ctx.fill();
    ctx.stroke();

    /* Deep sweeping carbon-steel wok with flared front launch lip */
    var kg = ctx.createLinearGradient(14, -12, len + 12, 22);
    kg.addColorStop(0, '#5A6475');
    kg.addColorStop(0.45, '#2A303D');
    kg.addColorStop(1, '#151820');
    ctx.fillStyle = '#000000'; ctx.fillStyle = kg;
    ctx.beginPath();
    ctx.moveTo(14, -8);
    ctx.quadraticCurveTo(len * 0.65, -4, len + 12, -18);
    ctx.quadraticCurveTo(len + 6, 18, len * 0.56, 22);
    ctx.quadraticCurveTo(22, 20, 14, -8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    /* Blue-steel wok-hei heat iridescence band */
    ctx.strokeStyle = 'rgba(92,162,255,' + (0.34 + 0.25 * glow).toFixed(3) + ')';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(26, 14);
    ctx.quadraticCurveTo(len * 0.6, 20, len - 6, 6);
    ctx.stroke();
  }

  function drawPanMaglev(ctx, len, glow, time) {
    /* Sleek futuristic titanium handle */
    ctx.fillStyle = '#B8CBE0';
    ctx.strokeStyle = '#182438';
    ctx.lineWidth = 2.4;
    roundRectPath(ctx, -44, -4, 62, 11, 5);
    ctx.fill();
    ctx.stroke();

    /* Brushed titanium hover pan + glowing cyan induction rail */
    var mg = ctx.createLinearGradient(14, -10, len + 8, 16);
    mg.addColorStop(0, '#EEF5FF');
    mg.addColorStop(0.5, '#7E94B3');
    mg.addColorStop(1, '#364866');
    ctx.fillStyle = '#000000'; ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.moveTo(14, -7);
    ctx.lineTo(len + 8, -11);
    ctx.quadraticCurveTo(len + 3, 12, len - 12, 14);
    ctx.lineTo(26, 14);
    ctx.quadraticCurveTo(16, 10, 14, -7);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    var cyGlow = 0.65 + 0.35 * Math.sin(time * 8);
    ctx.strokeStyle = 'rgba(92,232,255,' + cyGlow.toFixed(3) + ')';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(24, 12);
    ctx.lineTo(len - 10, 12);
    ctx.stroke();
  }

  function drawWoodenChopsticks(ctx, x, y, openAmt, alpha) {
    if (alpha <= 0.02) return;
    var o = clamp(openAmt || 0, 0, 1);
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.translate(x, y);

    /* Natural chef-angled converging bamboo chopsticks descending in a realistic V from upper-left */
    var pivotX = -68;
    var pivotY = -132;
    var sticks = [
      { tipX: -12 - o * 12, tipY: 4 + o * 3, buttX: pivotX - 7, buttY: pivotY - 4 },
      { tipX: 16 + o * 15, tipY: -6 - o * 6, buttX: pivotX + 9, buttY: pivotY - 12 }
    ];

    for (var i = 0; i < 2; i++) {
      var st = sticks[i];
      var dx = st.tipX - st.buttX;
      var dy = st.tipY - st.buttY;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ang = Math.atan2(dy, dx);

      ctx.save();
      ctx.translate(st.buttX, st.buttY);
      ctx.rotate(ang);

      /* Tapered bamboo shaft from thick lacquered butt (4.8px) to delicate gripping tip (1.6px) */
      var cg = ctx.createLinearGradient(0, -5, len, 5);
      cg.addColorStop(0, '#592812');
      cg.addColorStop(0.28, '#8F4820');
      cg.addColorStop(0.60, '#CE8E4B');
      cg.addColorStop(1, '#F0C88C');
      ctx.fillStyle = '#000000'; ctx.fillStyle = cg;
      ctx.strokeStyle = '#2B140A';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(0, -4.6);
      ctx.lineTo(len, -1.6);
      ctx.arc(len, 0, 1.6, -PI * 0.5, PI * 0.5);
      ctx.lineTo(0, 4.6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      /* Decorative crimson-and-gold lacquer grip bands near upper shaft */
      ctx.fillStyle = '#B82E24';
      ctx.fillRect(len * 0.14, -4.0, 11, 8.0);
      ctx.fillStyle = '#F2CA66';
      ctx.fillRect(len * 0.14 + 12, -3.8, 3.5, 7.6);

      /* Warm studio specular wood highlight ridge */
      ctx.strokeStyle = 'rgba(255,244,218,0.44)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(len * 0.24, -2.0);
      ctx.lineTo(len * 0.94, -0.6);
      ctx.stroke();

      ctx.restore();
    }
    ctx.restore();
  }

  /* ---------------- Pooled Particle & Juice System (Zero GC) ---------------- */

  var MAX_PARTICLES = 160;
  var MAX_RINGS = 12;

  function createParticlePool() {
    var list = [];
    for (var i = 0; i < MAX_PARTICLES; i++) {
      list.push({
        active: false,
        kind: 'spark',
        x: 0,
        y: 0,
        vx: 0,
        vy: 0,
        size: 3,
        life: 0,
        maxLife: 1,
        rot: 0,
        vrot: 0,
        color: '#FFE080'
      });
    }
    return list;
  }

  function createRingPool() {
    var list = [];
    for (var i = 0; i < MAX_RINGS; i++) {
      list.push({
        active: false,
        x: 0,
        y: 0,
        r: 4,
        maxR: 48,
        life: 0,
        maxLife: 0.4,
        color: '#FFF0C2'
      });
    }
    return list;
  }

  function createAmbientMotes() {
    var motes = [];
    for (var i = 0; i < 28; i++) {
      motes.push({
        x: seededRand(i * 13.7) * 760 - 140,
        y: seededRand(i * 29.3) * 560 - 20,
        r: 1.2 + seededRand(i * 7.1) * 2.6,
        vx: (seededRand(i * 41.9) - 0.5) * 9,
        vy: -3 - seededRand(i * 19.1) * 8,
        phase: seededRand(i * 53.3) * TAU
      });
    }
    return motes;
  }

  /* ---------------- Millimeter Near-Miss Caliper & Victory Ceremony Overlays ---------------- */

  function drawSettleHalo(ctx, cx, cy, progress, time) {
    if (progress <= 0.04 || progress >= 1.02) return;
    var r = 34 - progress * 4;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = 'rgba(255,232,150,0.28)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.stroke();

    ctx.strokeStyle = '#FFD34F';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 0, r, -PI * 0.5, -PI * 0.5 + TAU * clamp(progress, 0, 1));
    ctx.stroke();

    /* Precision vernier ticks around ring */
    ctx.strokeStyle = 'rgba(255,244,200,0.75)';
    ctx.lineWidth = 1.5;
    for (var t = 0; t < 12; t++) {
      var a = (t / 12) * TAU + time * 0.4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (r + 3), Math.sin(a) * (r + 3));
      ctx.lineTo(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawNearMissCaliper(ctx, nm, lang) {
    if (!nm || nm.timer <= 0) return;
    var t = clamp(nm.timer / nm.maxTimer, 0, 1);
    var enter = easeOutBack(clamp((1 - t) * 4.5, 0, 1));
    var fade = clamp(t * 2.8, 0, 1);
    var x = clamp(nm.x || 240, 74, WORLD_W - 74);
    var y = clamp(nm.y || 240, 68, WORLD_H - 76);
    var gapStr = (nm.gapMm !== undefined) ? nm.gapMm : '0.3';
    var label = L(detectLang(lang), 'nearMissFmt', 'hud.nearMissFmt').replace('{mm}', gapStr);

    ctx.save();
    ctx.globalAlpha = fade;
    ctx.translate(x, y);

    /* Crisp crimson precision caliper jaws & hairline rule */
    var jawW = 24 * enter;
    ctx.strokeStyle = '#FF3838';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-jawW, -16);
    ctx.lineTo(-jawW, 16);
    ctx.moveTo(jawW, -16);
    ctx.lineTo(jawW, 16);
    ctx.moveTo(-jawW, 0);
    ctx.lineTo(jawW, 0);
    ctx.stroke();

    /* Millimeter tick marks along bracket */
    ctx.lineWidth = 1.4;
    for (var m = -3; m <= 3; m++) {
      var mx = m * (jawW / 3.5);
      ctx.beginPath();
      ctx.moveTo(mx, -4);
      ctx.lineTo(mx, 4);
      ctx.stroke();
    }

    /* Tilted rubber-stamp callout badge */
    ctx.translate(0, -34);
    ctx.rotate(-0.08);
    ctx.scale(enter, enter);
    ctx.font = 'bold 17px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
    var tw = Math.max(96, ctx.measureText(label).width + 26);
    ctx.fillStyle = '#FFF7EA';
    roundRectPath(ctx, -tw * 0.5, -16, tw, 32, 8);
    ctx.fill();
    ctx.strokeStyle = '#E02828';
    ctx.lineWidth = 2.8;
    ctx.stroke();

    ctx.fillStyle = '#D11F1F';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 0, 1);
    ctx.restore();
  }

  function drawTargetQuoteBubble(ctx, x, y, text, alpha) {
    if (!text || alpha <= 0.04) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.font = 'bold 13px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
    var tw = Math.min(180, Math.max(66, ctx.measureText(text).width + 20));
    var bx = clamp(x, tw * 0.5 + 12, WORLD_W - tw * 0.5 - 12);
    var by = clamp(y - 66, 46, WORLD_H - 96);
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = '#331A0E';
    ctx.lineWidth = 2.2;
    roundRectPath(ctx, bx - tw * 0.5, by - 14, tw, 28, 12);
    ctx.fill();
    ctx.stroke();
    /* Bubble pointer */
    ctx.beginPath();
    ctx.moveTo(bx - 6, by + 13);
    ctx.lineTo(bx, by + 21);
    ctx.lineTo(bx + 6, by + 13);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#2E170D';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx, by + 1, tw - 14);
    ctx.restore();
  }

  function drawVictoryCeremonyOverlay(ctx, vp, focusScreenX, focusScreenY, progress, time, uiState) {
    if (progress <= 0.01) return;
    var p = easeOutCubic(progress);
    var w = vp.canvasW;
    var h = vp.canvasH;

    ctx.save();
    ctx.setTransform(vp.dpr, 0, 0, vp.dpr, 0, 0);

    /* Chiaroscuro darkened radial vignette centering on actual resting sausage */
    var maxR = Math.max(w, h) * 0.88;
    var innerR = Math.min(w, h) * 0.16;
    var vig = ctx.createRadialGradient(focusScreenX, focusScreenY, innerR, focusScreenX, focusScreenY, maxR);
    vig.addColorStop(0, 'rgba(12,6,4,0)');
    vig.addColorStop(0.45, 'rgba(14,7,4,' + (0.28 * p).toFixed(3) + ')');
    vig.addColorStop(1, 'rgba(8,4,2,' + (0.78 * p).toFixed(3) + ')');
    ctx.fillStyle = '#000000'; ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    /* Volumetric warm golden overhead museum spotlight cone */
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    var coneTopW = Math.min(w * 0.14, 90);
    var coneBotW = Math.min(w * 0.48, 290);
    var coneGrad = ctx.createLinearGradient(focusScreenX, 0, focusScreenX, focusScreenY + 180);
    coneGrad.addColorStop(0, 'rgba(255,232,162,' + (0.34 * p).toFixed(3) + ')');
    coneGrad.addColorStop(0.65, 'rgba(255,204,108,' + (0.16 * p).toFixed(3) + ')');
    coneGrad.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.moveTo(focusScreenX - coneTopW * 0.5, 0);
    ctx.lineTo(focusScreenX + coneTopW * 0.5, 0);
    ctx.lineTo(focusScreenX + coneBotW * 0.5, h);
    ctx.lineTo(focusScreenX - coneBotW * 0.5, h);
    ctx.closePath();
    ctx.fill();

    /* Illuminated golden dust motes drifting lazily inside spotlight cone */
    for (var i = 0; i < 16; i++) {
      var mx = focusScreenX + (seededRand(i * 19.3) - 0.5) * coneBotW * 0.72 + Math.sin(time * 1.2 + i) * 14;
      var my = ((seededRand(i * 43.1) * h + time * 18) % h);
      var mr = 1.6 + seededRand(i * 7.7) * 2.4;
      var ma = (0.35 + 0.45 * Math.sin(time * 2.5 + i)) * p;
      ctx.fillStyle = 'rgba(255,238,175,' + ma.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    /* Subtle museum gallery corner hairline frame */
    var pad = 16;
    ctx.strokeStyle = 'rgba(235,194,104,' + (0.48 * p).toFixed(3) + ')';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad + vp.safeTop * 0.5, w - pad * 2, h - pad * 2 - vp.safeTop * 0.5 - vp.safeBottom * 0.5);

    /* Animated Ornate Museum Brass Plaque rising cleanly at bottom */
    var plaqueTitle = (uiState && uiState.museumTitle) ? uiState.museumTitle : '';
    if (plaqueTitle && progress > 0.25) {
      var pt = easeOutCubic(clamp((progress - 0.25) / 0.55, 0, 1));
      var pw = Math.min(360, w - 44);
      var ph = 66;
      var px = (w - pw) * 0.5;
      var targetPy = h - ph - 22 - vp.safeBottom;
      var py = lerp(h + 24, targetPy, pt);
      drawOrnateBrassPlaque(ctx, px, py, pw, ph, plaqueTitle, uiState ? (uiState.plaqueSub || '') : '');
    }

    ctx.restore();
  }

  function drawOrnateBrassPlaque(ctx, x, y, w, h, title, subtitle) {
    ctx.save();
    drawSoftShadow(ctx, x + w * 0.5, y + h + 4, w * 0.48, 8, 0.42);
    var bg = ctx.createLinearGradient(x, y, x + w, y + h);
    bg.addColorStop(0, '#F5D680');
    bg.addColorStop(0.28, '#DFB049');
    bg.addColorStop(0.7, '#B58124');
    bg.addColorStop(1, '#7D5412');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    roundRectPath(ctx, x, y, w, h, 8);
    ctx.fill();

    /* Double beveled museum border */
    ctx.strokeStyle = '#3B2408';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,246,204,0.68)';
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x + 5, y + 5, w - 10, h - 10, 5);
    ctx.stroke();

    /* 4 Corner brass rivets */
    var rivets = [
      [x + 12, y + 12],
      [x + w - 12, y + 12],
      [x + 12, y + h - 12],
      [x + w - 12, y + h - 12]
    ];
    for (var i = 0; i < rivets.length; i++) {
      ctx.fillStyle = '#59370B';
      ctx.beginPath();
      ctx.arc(rivets[i][0], rivets[i][1], 3, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFF3BF';
      ctx.beginPath();
      ctx.arc(rivets[i][0] - 0.8, rivets[i][1] - 0.8, 1.2, 0, TAU);
      ctx.fill();
    }

    /* Engraved typography */
    ctx.fillStyle = '#2B1805';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 18px "Songti SC","Noto Serif SC",Georgia,serif';
    ctx.fillText(title, x + w * 0.5, subtitle ? (y + h * 0.4) : (y + h * 0.52), w - 38);
    if (subtitle) {
      ctx.fillStyle = '#4A2C0A';
      ctx.font = '600 12px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(subtitle, x + w * 0.5, y + h * 0.72, w - 38);
    }
    ctx.restore();
  }

  /* ---------------- Renderer Instance Implementation ---------------- */

  function StudioRenderer(canvas, options) {
    this.canvas = canvas || null;
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.options = options || {};
    this.chapter = 1;
    this.levelId = 0;
    this.viewport = computeViewport(480, 540, {}, false);
    this._bgCanvas = null;
    this._bgCtx = null;
    this._bgDirty = true;
    this._bgKey = '';
    this._posterCanvas = null;
    this._posterCtx = null;

    /* Pooled FX buffers (zero per-frame allocation) */
    this.particles = createParticlePool();
    this.rings = createRingPool();
    this.motes = createAmbientMotes();
    this.greaseMarks = [];

    /* Animated states */
    this.time = 0;
    this.shakeX = 0;
    this.shakeY = 0;
    this.shakeMag = 0;
    this.nearMiss = { timer: 0, maxTimer: 1.15, x: 240, y: 240, gapMm: '0.3' };
    this.chopsticks = { timer: 0.9, duration: 0.9, active: true };
    this.victoryTimer = 0;
    this.victoryActive = false;
    this.camX = WORLD_W * 0.5;
    this.camY = WORLD_H * 0.5;
    this.camZoom = 1;
    this.emotion = {
      state: 'idle',
      bonkTimer: 0,
      blinkTimer: 2.6,
      isBlinking: false,
      quoteText: '',
      quoteTimer: 0
    };
    this._sizzleAcc = 0;
    this._lastItemCenter = { x: DEFAULT_PAN_X + 64, y: DEFAULT_PAN_Y - 30 };

    if (this.canvas) {
      var rectW = (options && options.width) || this.canvas.clientWidth || 480;
      var rectH = (options && options.height) || this.canvas.clientHeight || 540;
      this.resize(rectW, rectH, options && options.safeInsets, options && options.isDesktop);
    }
  }

  StudioRenderer.prototype.resize = function (cssW, cssH, safeInsets, isDesktop) {
    var vp = computeViewport(cssW, cssH, safeInsets, isDesktop);
    this.viewport = vp;
    if (this.canvas) {
      var pw = Math.max(1, Math.round(vp.canvasW * vp.dpr));
      var ph = Math.max(1, Math.round(vp.canvasH * vp.dpr));
      if (this.canvas.width !== pw || this.canvas.height !== ph) {
        this.canvas.width = pw;
        this.canvas.height = ph;
      }
      if (!this.ctx) this.ctx = this.canvas.getContext('2d');
    }
    this._bgDirty = true;
    return vp;
  };

  StudioRenderer.prototype.getViewport = function () {
    return this.viewport;
  };

  StudioRenderer.prototype.setChapter = function (chapterId) {
    var ch = normalizeChapter(chapterId, this.levelId);
    if (ch !== this.chapter) {
      this.chapter = ch;
      this._bgDirty = true;
    }
  };

  StudioRenderer.prototype.setLevel = function (levelDef) {
    var newId = levelDef && levelDef.id ? levelDef.id : 0;
    var ch = normalizeChapter(levelDef && levelDef.chapter, newId, levelDef);
    if (ch !== this.chapter) {
      this.chapter = ch;
      this._bgDirty = true;
    }
    if (newId !== this.levelId) {
      this.levelId = newId;
      this.greaseMarks.length = 0;
    }
    this.resetVisuals(true);
  };

  StudioRenderer.prototype.resetVisuals = function (keepGrease) {
    if (!keepGrease) this.greaseMarks.length = 0;
    for (var i = 0; i < this.particles.length; i++) this.particles[i].active = false;
    for (var j = 0; j < this.rings.length; j++) this.rings[j].active = false;
    this.victoryActive = false;
    this.victoryTimer = 0;
    this.camX = WORLD_W * 0.5;
    this.camY = WORLD_H * 0.5;
    this.camZoom = 1;
    this.shakeMag = 0;
    this.nearMiss.timer = 0;
    this.chopsticks.active = true;
    this.chopsticks.timer = this.chopsticks.duration;
    this.emotion.state = 'idle';
    this.emotion.bonkTimer = 0;
    this.emotion.quoteTimer = 0;
  };

  StudioRenderer.prototype._spawnParticle = function (kind, x, y, vx, vy, size, maxLife, color) {
    var pool = this.particles;
    for (var i = 0; i < pool.length; i++) {
      var p = pool[i];
      if (!p.active) {
        p.active = true;
        p.kind = kind;
        p.x = x;
        p.y = y;
        p.vx = vx;
        p.vy = vy;
        p.size = size;
        p.life = maxLife;
        p.maxLife = maxLife;
        p.rot = Math.random() * TAU;
        p.vrot = (Math.random() - 0.5) * 8;
        p.color = color || '#FFE080';
        return;
      }
    }
  };

  StudioRenderer.prototype._spawnRing = function (x, y, maxR, maxLife, color) {
    var pool = this.rings;
    for (var i = 0; i < pool.length; i++) {
      var rg = pool[i];
      if (!rg.active) {
        rg.active = true;
        rg.x = x;
        rg.y = y;
        rg.r = 4;
        rg.maxR = maxR || 42;
        rg.life = maxLife || 0.36;
        rg.maxLife = rg.life;
        rg.color = color || '#FFF0C2';
        return;
      }
    }
  };

  StudioRenderer.prototype._addGreaseMark = function (x, y, r) {
    if (this.greaseMarks.length >= 28) {
      this.greaseMarks.shift();
    }
    this.greaseMarks.push({
      x: x,
      y: y,
      r: r || (5 + Math.random() * 4.5),
      angle: Math.random() * TAU
    });
  };

  StudioRenderer.prototype.onEvent = function (evt, levelDef) {
    if (!evt) return;
    var type = evt.type || evt.name || '';
    var x = (evt.x !== undefined) ? evt.x : this._lastItemCenter.x;
    var y = (evt.y !== undefined) ? evt.y : this._lastItemCenter.y;

    if (type === 'sizzle') {
      this._spawnParticle('spark', x + (Math.random() - 0.5) * 34, y, (Math.random() - 0.5) * 70, -40 - Math.random() * 65, 2.2, 0.38, '#FFE38A');
      this._spawnParticle('steam', x + (Math.random() - 0.5) * 28, y - 4, (Math.random() - 0.5) * 18, -28 - Math.random() * 24, 7 + Math.random() * 5, 0.72, 'rgba(255,250,240,0.45)');
    } else if (type === 'pan_whip') {
      var pwr = clamp(evt.power || 0.7, 0.2, 1);
      this.shakeMag = Math.max(this.shakeMag, 3.2 * pwr);
      for (var w = 0; w < 10; w++) {
        this._spawnParticle('spark', x + (Math.random() - 0.5) * 40, y, (Math.random() - 0.3) * 160 * pwr, -80 - Math.random() * 140 * pwr, 2.5 + Math.random() * 2, 0.46, '#FFD262');
      }
    } else if (type === 'impact' || type === 'target_bonk') {
      var strength = clamp(evt.speed ? evt.speed / 280 : (evt.impulse || 0.6), 0.25, 1.2);
      this.shakeMag = Math.max(this.shakeMag, 4.5 * strength);
      this._spawnRing(x, y, 28 + strength * 22, 0.32, '#FFF2CC');
      this._addGreaseMark(x, y, 5 + strength * 3.5);
      for (var k = 0; k < 8; k++) {
        var ang = Math.random() * TAU;
        var spd = 45 + Math.random() * 120 * strength;
        var pCol = (type === 'target_bonk') ? '#87D8FF' : ((k % 2 === 0) ? '#E89B54' : '#C95A3A');
        var pKind = (type === 'target_bonk') ? 'sweat' : 'crumb';
        this._spawnParticle(pKind, x, y, Math.cos(ang) * spd, Math.sin(ang) * spd - 35, 3 + Math.random() * 2.4, 0.48, pCol);
      }
      if (type === 'target_bonk') {
        this.emotion.bonkTimer = 0.58;
        this.emotion.state = 'bonk';
        if (levelDef && levelDef.targetQuotes && levelDef.targetQuotes.bonk) {
          this.emotion.quoteText = levelDef.targetQuotes.bonk;
          this.emotion.quoteTimer = 1.65;
        }
      }
    } else if (type === 'grease_mark') {
      this._addGreaseMark(x, y, evt.r || 6.5);
    } else if (type === 'near_miss') {
      this.nearMiss.x = x;
      this.nearMiss.y = y;
      this.nearMiss.gapMm = (evt.gapMm !== undefined) ? evt.gapMm : '0.3';
      this.nearMiss.maxTimer = 1.2;
      this.nearMiss.timer = 1.2;
      this.shakeMag = Math.max(this.shakeMag, 3.8);
      this._spawnRing(x, y, 54, 0.45, '#FF4D4D');
    } else if (type === 'burnt_pop' || type === 'hazard_pop') {
      this.shakeMag = Math.max(this.shakeMag, 7.5);
      this._spawnRing(x, y, 62, 0.42, type === 'burnt_pop' ? '#FF8038' : '#FF4242');
      for (var b = 0; b < 18; b++) {
        var ba = Math.random() * TAU;
        var bs = 50 + Math.random() * 155;
        var isSmoke = b < 8;
        this._spawnParticle(
          isSmoke ? 'smoke' : 'crumb',
          x,
          y,
          Math.cos(ba) * bs,
          Math.sin(ba) * bs - 45,
          isSmoke ? (9 + Math.random() * 7) : (3 + Math.random() * 2.5),
          isSmoke ? 0.85 : 0.62,
          isSmoke ? 'rgba(54,42,38,0.68)' : (b % 2 === 0 ? '#FF7D38' : '#33221C')
        );
      }
    } else if (type === 'respawn') {
      this.chopsticks.active = true;
      this.chopsticks.timer = this.chopsticks.duration;
      this.victoryActive = false;
      this.victoryTimer = 0;
    } else if (type === 'victory') {
      this.victoryActive = true;
      this.emotion.state = 'crowned';
      if (levelDef && levelDef.targetQuotes && levelDef.targetQuotes.crowned) {
        this.emotion.quoteText = levelDef.targetQuotes.crowned;
        this.emotion.quoteTimer = 4.2;
      }
      var confColors = ['#FFD859', '#F05642', '#FFF6DC', '#5BC8AC', '#E8A838'];
      for (var c = 0; c < 36; c++) {
        var ca = -PI * 0.5 + (Math.random() - 0.5) * 1.9;
        var cs = 110 + Math.random() * 175;
        this._spawnParticle('confetti', x, y - 10, Math.cos(ca) * cs, Math.sin(ca) * cs - 40, 4 + Math.random() * 3, 1.8 + Math.random() * 0.9, confColors[c % confColors.length]);
      }
      this._spawnRing(x, y, 78, 0.65, '#FFE078');
    }
  };

  StudioRenderer.prototype.ingestEvents = function (events, levelDef) {
    if (!events || !events.length) return;
    for (var i = 0; i < events.length; i++) {
      this.onEvent(events[i], levelDef);
    }
  };

  StudioRenderer.prototype.step = function (dt, snapshot, levelDef) {
    var d = clamp(dt || 0.016, 0, 0.05);
    this.time += d;

    /* Screen micro-shake decay */
    if (this.shakeMag > 0.08) {
      this.shakeX = (Math.random() - 0.5) * 2 * this.shakeMag;
      this.shakeY = (Math.random() - 0.5) * 2 * this.shakeMag;
      this.shakeMag *= Math.pow(0.001, d);
    } else {
      this.shakeX = 0;
      this.shakeY = 0;
      this.shakeMag = 0;
    }

    /* Chopsticks drop/retract animation */
    if (this.chopsticks.active) {
      this.chopsticks.timer -= d;
      if (this.chopsticks.timer <= 0) {
        this.chopsticks.active = false;
        this.chopsticks.timer = 0;
      }
    }

    /* Near-miss caliper decay */
    if (this.nearMiss.timer > 0) {
      this.nearMiss.timer = Math.max(0, this.nearMiss.timer - d);
    }

    /* Living character blink & emotion timers */
    if (this.emotion.bonkTimer > 0) {
      this.emotion.bonkTimer = Math.max(0, this.emotion.bonkTimer - d);
    }
    if (this.emotion.quoteTimer > 0) {
      this.emotion.quoteTimer = Math.max(0, this.emotion.quoteTimer - d);
    }
    this.emotion.blinkTimer -= d;
    if (this.emotion.blinkTimer <= 0) {
      if (this.emotion.isBlinking) {
        this.emotion.isBlinking = false;
        this.emotion.blinkTimer = 2.4 + Math.random() * 2.2;
      } else {
        this.emotion.isBlinking = true;
        this.emotion.blinkTimer = 0.13;
      }
    }

    /* Continuous subtle heat steam & crispy smoke emission */
    if (snapshot) {
      var nodes = extractNodes(snapshot);
      var heat = extractHeat(snapshot);
      if (nodes && nodes.length > 0 && !snapshot.isDead && !snapshot.isBurnt) {
        var mid = nodes[Math.floor(nodes.length * 0.5)];
        this._lastItemCenter.x = mid.x;
        this._lastItemCenter.y = mid.y;
        if (heat > 0.12) {
          this._sizzleAcc += d * (3 + heat * 10);
          while (this._sizzleAcc >= 1) {
            this._sizzleAcc -= 1;
            var nd = nodes[Math.floor(Math.random() * nodes.length)];
            if (heat > 0.78) {
              this._spawnParticle('smoke', nd.x, nd.y - 6, (Math.random() - 0.5) * 20, -34 - Math.random() * 28, 7 + Math.random() * 5, 0.78, 'rgba(58,46,42,0.52)');
            } else {
              this._spawnParticle('steam', nd.x, nd.y - 6, (Math.random() - 0.5) * 16, -24 - Math.random() * 22, 6 + Math.random() * 4, 0.68, 'rgba(255,250,242,0.38)');
            }
          }
        }
      }

      /* Victory ceremony smooth camera zoom onto actual resting sausage */
      var isWin = !!(snapshot.victory || snapshot.state === 'victory' || snapshot.phase === 'victory' || this.victoryActive);
      if (isWin) {
        this.victoryActive = true;
        this.victoryTimer = Math.min(1.6, this.victoryTimer + d);
        var vp = easeOutCubic(clamp(this.victoryTimer / 1.05, 0, 1));
        var targetX = clamp(this._lastItemCenter.x, 120, WORLD_W - 120);
        var targetY = clamp(this._lastItemCenter.y, 120, WORLD_H - 120);
        this.camZoom = lerp(1, 1.56, vp);
        this.camX = lerp(WORLD_W * 0.5, targetX, vp);
        this.camY = lerp(WORLD_H * 0.5, targetY, vp);
      } else {
        this.camZoom = lerp(this.camZoom, 1, clamp(d * 6, 0, 1));
        this.camX = lerp(this.camX, WORLD_W * 0.5, clamp(d * 6, 0, 1));
        this.camY = lerp(this.camY, WORLD_H * 0.5, clamp(d * 6, 0, 1));
      }
    }

    /* Step pooled particles */
    for (var i = 0; i < this.particles.length; i++) {
      var p = this.particles[i];
      if (!p.active) continue;
      p.life -= d;
      if (p.life <= 0) {
        p.active = false;
        continue;
      }
      if (p.kind === 'spark' || p.kind === 'crumb' || p.kind === 'sweat') {
        p.vy += 320 * d;
      } else if (p.kind === 'confetti') {
        p.vy += 125 * d;
        p.vx *= Math.pow(0.45, d);
        p.vx += Math.sin(this.time * 7 + i) * 35 * d;
      } else {
        /* steam / smoke rises gently and expands */
        p.vx *= Math.pow(0.5, d);
        p.size += 8 * d;
      }
      p.x += p.vx * d;
      p.y += p.vy * d;
      p.rot += p.vrot * d;
    }

    /* Step pooled shockwave rings */
    for (var j = 0; j < this.rings.length; j++) {
      var rg = this.rings[j];
      if (!rg.active) continue;
      rg.life -= d;
      if (rg.life <= 0) {
        rg.active = false;
        continue;
      }
      var prog = 1 - rg.life / rg.maxLife;
      rg.r = lerp(4, rg.maxR, easeOutCubic(prog));
    }

    /* Step ambient floating dust motes */
    for (var m = 0; m < this.motes.length; m++) {
      var mt = this.motes[m];
      mt.x += (mt.vx + Math.sin(this.time * 0.9 + mt.phase) * 5) * d;
      mt.y += mt.vy * d;
      if (mt.y < -40) mt.y = WORLD_H + 30;
      if (mt.x < -160) mt.x = WORLD_W + 150;
      if (mt.x > WORLD_W + 160) mt.x = -150;
    }
  };

  StudioRenderer.prototype.update = StudioRenderer.prototype.step;

  StudioRenderer.prototype._ensureBackdropCache = function () {
    if (typeof document === 'undefined') return false;
    var vp = this.viewport;
    var key = this.chapter + '_' + Math.round(vp.canvasW * vp.dpr) + 'x' + Math.round(vp.canvasH * vp.dpr) + '_' + (vp.isDesktop ? 1 : 0);
    if (!this._bgDirty && this._bgKey === key && this._bgCanvas) return true;

    if (!this._bgCanvas) {
      this._bgCanvas = document.createElement('canvas');
      this._bgCtx = this._bgCanvas.getContext('2d');
    }
    var pw = Math.max(1, Math.round(vp.canvasW * vp.dpr));
    var ph = Math.max(1, Math.round(vp.canvasH * vp.dpr));
    if (this._bgCanvas.width !== pw || this._bgCanvas.height !== ph) {
      this._bgCanvas.width = pw;
      this._bgCanvas.height = ph;
    }
    drawStaticStudioBackdrop(this._bgCtx, vp, this.chapter);
    this._bgKey = key;
    this._bgDirty = false;
    return true;
  };

  function extractNodes(snapshot) {
    if (!snapshot) return null;
    if (snapshot.nodes && snapshot.nodes.length) return snapshot.nodes;
    if (snapshot.item && snapshot.item.nodes && snapshot.item.nodes.length) return snapshot.item.nodes;
    if (snapshot.sausage && snapshot.sausage.nodes && snapshot.sausage.nodes.length) return snapshot.sausage.nodes;
    if (snapshot.body && snapshot.body.nodes && snapshot.body.nodes.length) return snapshot.body.nodes;
    return null;
  }

  function extractItemId(snapshot) {
    if (!snapshot) return 'sausage';
    return snapshot.itemId || (snapshot.item && (snapshot.item.id || snapshot.item.type)) || snapshot.itemType || 'sausage';
  }

  function extractHeat(snapshot) {
    if (!snapshot) return 0;
    if (snapshot.heat !== undefined) return snapshot.heat;
    if (snapshot.item && snapshot.item.heat !== undefined) return snapshot.item.heat;
    return 0;
  }

  StudioRenderer.prototype._updateLiveEmotion = function (snapshot, colliders, levelDef) {
    if (this.victoryActive || (snapshot && (snapshot.victory || snapshot.state === 'victory' || (snapshot.settleProgress && snapshot.settleProgress > 0.42)))) {
      this.emotion.state = 'crowned';
      return;
    }
    for (var bi = 0; bi < colliders.length; bi++) {
      if (colliders[bi] && colliders[bi].bonkTimer > this.emotion.bonkTimer) {
        this.emotion.bonkTimer = colliders[bi].bonkTimer;
      }
    }
    if (this.emotion.bonkTimer > 0) {
      this.emotion.state = 'bonk';
      return;
    }
    /* Anticipation when airborne item approaches primary target! */
    var target = null;
    for (var i = 0; i < colliders.length; i++) {
      if (colliders[i] && colliders[i].role === 'target') {
        target = colliders[i];
        break;
      }
    }
    if (target) {
      var dx = this._lastItemCenter.x - (target.x || 300);
      var dy = this._lastItemCenter.y - (target.y || 300);
      var dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 185 && this._lastItemCenter.x > 145) {
        this.emotion.state = 'anticipation';
        return;
      }
    }
    this.emotion.state = 'idle';
  };

  StudioRenderer.prototype._drawSceneToContext = function (ctx, vp, snapshot, levelDef, uiState, skipBackdropCache) {
    var ch = normalizeChapter(levelDef && levelDef.chapter, levelDef && levelDef.id, levelDef);
    if (ch !== this.chapter) {
      this.chapter = ch;
      this._bgDirty = true;
    }
    var theme = CHAPTER_THEMES[this.chapter] || CHAPTER_THEMES[1];
    var colliders = (snapshot && snapshot.colliders) || (levelDef && levelDef.colliders) || [];
    var zones = (snapshot && snapshot.zones) || (levelDef && levelDef.zones) || [];
    var nodes = extractNodes(snapshot);
    var itemId = extractItemId(snapshot);
    var heat = extractHeat(snapshot);
    var pan = (snapshot && snapshot.pan) || (levelDef && levelDef.pan) || { x: DEFAULT_PAN_X, y: DEFAULT_PAN_Y, angle: 0, id: 'iron' };
    var artType = (levelDef && levelDef.artType) || '';
    var lang = detectLang(uiState && uiState.lang);

    /* 1. Studio Backdrop (zero-allocation cached canvas blit in main loop) */
    if (!skipBackdropCache && this._ensureBackdropCache() && this._bgCanvas) {
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(this._bgCanvas, 0, 0);
      ctx.restore();
    } else {
      drawStaticStudioBackdrop(ctx, vp, this.chapter);
    }

    /* 2. Camera transform (world space + smooth victory zoom + micro-shake) */
    var camZoom = (uiState && uiState.cameraOverride && uiState.cameraOverride.zoom) || this.camZoom || 1;
    var camX = (uiState && uiState.cameraOverride && uiState.cameraOverride.x !== undefined) ? uiState.cameraOverride.x : this.camX;
    var camY = (uiState && uiState.cameraOverride && uiState.cameraOverride.y !== undefined) ? uiState.cameraOverride.y : this.camY;

    ctx.save();
    ctx.setTransform(vp.dpr, 0, 0, vp.dpr, 0, 0);
    ctx.translate(vp.offsetX + WORLD_W * 0.5 * vp.scale + this.shakeX, vp.offsetY + WORLD_H * 0.5 * vp.scale + this.shakeY);
    ctx.scale(vp.scale * camZoom, vp.scale * camZoom);
    ctx.translate(-camX, -camY);

    /* 3. Live Ambient Atmosphere (floating dust motes / twinkling stars / spotlight haze) */
    ctx.save();
    var spotTargetX = 320;
    for (var ti = 0; ti < colliders.length; ti++) {
      if (colliders[ti] && colliders[ti].role === 'target') {
        spotTargetX = colliders[ti].x || 320;
        break;
      }
    }
    var coneTopY = (this.chapter === 1 || this.chapter === 4) ? 36 : ((vp.visibleWorldRect && vp.visibleWorldRect.top !== undefined) ? (vp.visibleWorldRect.top - 12) : -120);
    if (!this._spotGradCache) this._spotGradCache = {};
    var spotKey = this.chapter + '_' + Math.round(coneTopY);
    var cone = (ctx === this.ctx && this._spotGradCache[spotKey]) ? this._spotGradCache[spotKey] : null;
    if (!cone) {
      cone = ctx.createLinearGradient(0, coneTopY, 0, WORLD_H);
      if (this.chapter === 1 || this.chapter === 4) {
        cone.addColorStop(0, theme.spotColor);
        cone.addColorStop(1, theme.spotZero || zeroAlphaRgba(theme.spotColor));
      } else {
        /* Soft feathered top so non-fixture chapters never have a hard flat mid-air edge */
        cone.addColorStop(0, theme.spotZero || zeroAlphaRgba(theme.spotColor));
        cone.addColorStop(0.18, theme.spotColor);
        cone.addColorStop(1, theme.spotZero || zeroAlphaRgba(theme.spotColor));
      }
      if (ctx === this.ctx) this._spotGradCache[spotKey] = cone;
    }
    var liveWinProg = (uiState && uiState.victoryProgress !== undefined)
      ? uiState.victoryProgress
      : (this.victoryActive ? clamp(this.victoryTimer / 1.15, 0, 1) : 0);
    var ambientConeAlpha = (uiState && uiState.hidePanAndChopsticks) ? 0 : clamp(1 - liveWinProg * 1.6, 0, 1);
    if (ambientConeAlpha > 0.02) {
      ctx.save();
      if (ambientConeAlpha < 0.99) ctx.globalAlpha = ambientConeAlpha;
      ctx.fillStyle = '#000000'; ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(spotTargetX - 38, coneTopY);
      ctx.lineTo(spotTargetX + 38, coneTopY);
      ctx.lineTo(spotTargetX + 148, WORLD_H);
      ctx.lineTo(spotTargetX - 148, WORLD_H);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    /* Ch1 Pendant Lamp & Ch4 Gallery Track-Light Fixtures anchored live at spotTargetX (fade cleanly on Victory / Posters!) */
    if ((this.chapter === 1 || this.chapter === 4) && !(uiState && (uiState.hideCeilingLamp || uiState.hidePanAndChopsticks)) && liveWinProg < 0.92) {
      var lampAlpha = clamp(1 - liveWinProg * 1.4, 0, 1);
      var lampTop = (vp.visibleWorldRect && vp.visibleWorldRect.top !== undefined) ? (vp.visibleWorldRect.top - 10) : -280;
      ctx.save();
      ctx.globalAlpha = lampAlpha;
      if (this.chapter === 1) {
        ctx.strokeStyle = '#3B2214';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(spotTargetX, lampTop);
        ctx.lineTo(spotTargetX, 24);
        ctx.stroke();
        drawGlowHalo(ctx, spotTargetX, 42, 62, 'rgba(255,234,168,0.44)', 'rgba(255,190,104,0.08)', true);
        ctx.fillStyle = '#FFF5D0';
        ctx.beginPath();
        ctx.arc(spotTargetX, 42, 7.5, 0, TAU);
        ctx.fill();
        var shadeG = ctx.createLinearGradient(spotTargetX - 34, 22, spotTargetX + 34, 42);
        shadeG.addColorStop(0, '#5E3924');
        shadeG.addColorStop(0.5, '#3D2215');
        shadeG.addColorStop(1, '#24130B');
        ctx.fillStyle = '#000000'; ctx.fillStyle = shadeG;
        ctx.strokeStyle = '#1C0E08';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(spotTargetX - 34, 42);
        ctx.quadraticCurveTo(spotTargetX, 16, spotTargetX + 34, 42);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#E0AF4B';
        roundRectPath(ctx, spotTargetX - 7, 19, 14, 7, 2);
        ctx.fill();
      } else {
        /* Chapter 4 Rogue Louvre Brass Gallery Track-Rail + Spotlight Canister */
        var visL = (vp.visibleWorldRect && vp.visibleWorldRect.left !== undefined) ? vp.visibleWorldRect.left - 8 : -200;
        var visR = (vp.visibleWorldRect && vp.visibleWorldRect.right !== undefined) ? vp.visibleWorldRect.right + 8 : WORLD_W + 200;
        ctx.fillStyle = '#3B250C';
        ctx.fillRect(visL, 12, visR - visL, 6);
        ctx.fillStyle = '#D9AF52';
        ctx.fillRect(visL, 14, visR - visL, 2.2);
        /* Mounting stem + brass gallery track spotlight housing */
        ctx.fillStyle = '#B8892D';
        ctx.fillRect(spotTargetX - 3.5, 16, 7, 10);
        drawGlowHalo(ctx, spotTargetX, 42, 58, 'rgba(255,232,164,0.46)', 'rgba(255,196,102,0.08)', true);
        var canG = ctx.createLinearGradient(spotTargetX - 24, 22, spotTargetX + 24, 40);
        canG.addColorStop(0, '#FFE89E');
        canG.addColorStop(0.45, '#C99634');
        canG.addColorStop(1, '#6E4810');
        ctx.fillStyle = '#000000'; ctx.fillStyle = canG;
        ctx.strokeStyle = '#2B1806';
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        ctx.moveTo(spotTargetX - 15, 22);
        ctx.lineTo(spotTargetX + 15, 22);
        ctx.lineTo(spotTargetX + 26, 40);
        ctx.lineTo(spotTargetX - 26, 40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#FFF4CC';
        ctx.beginPath();
        ctx.ellipse(spotTargetX, 40, 20, 4.2, 0, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    for (var mi = 0; mi < this.motes.length; mi++) {
      var mt = this.motes[mi];
      var tw = (this.chapter === 5)
        ? (0.35 + 0.65 * Math.abs(Math.sin(this.time * 2.2 + mt.phase)))
        : (0.28 + 0.35 * Math.sin(this.time * 1.4 + mt.phase));
      ctx.globalAlpha = tw;
      ctx.fillStyle = theme.moteColor;
      ctx.beginPath();
      ctx.arc(mt.x, mt.y, mt.r, 0, TAU);
      ctx.fill();
    }
    ctx.restore();

    /* 4. Force Zones (wind, gravity_well, trampoline) */
    drawForceZones(ctx, zones, this.time);

    /* 5. Update Living Target Emotion & Resolve Multi-Collider Living Head Mapping */
    this._updateLiveEmotion(snapshot, colliders, levelDef);
    var faceColliderIdx = -1;
    var facePos = levelDef && levelDef.facePos;
    var baseCols = (levelDef && levelDef.colliders) || colliders;
    if (facePos && isLivingArtType(artType) && artType !== 'office_cactus' && artType !== 'hell_cactus_canyon') {
      var bestDist = 1e9;
      for (var fi = 0; fi < colliders.length; fi++) {
        var bc = baseCols[fi] || colliders[fi];
        if (!bc || bc.type === 'arc_bowl' || bc.type === 'brick_gap' || bc.type === 'slope') continue;
        var fdx = (bc.x || 0) - facePos.x;
        var fdy = (bc.y || 0) - facePos.y;
        var fd = Math.sqrt(fdx * fdx + fdy * fdy);
        /* Prefer circle head colliders matching facePos */
        var penalty = (bc.type === 'circle') ? 0 : 28;
        if (fd + penalty < bestDist) {
          bestDist = fd + penalty;
          faceColliderIdx = fi;
        }
      }
    }

    /* Locate highest flat top-pad target perched directly over the living head for exact flush crown alignment */
    var crownTargetTopY = null;
    if (faceColliderIdx >= 0) {
      var faceColRef = colliders[faceColliderIdx];
      for (var tpi = 0; tpi < colliders.length; tpi++) {
        if (tpi === faceColliderIdx) continue;
        var tc = colliders[tpi];
        if (tc && tc.role === 'target' && tc.type === 'box' && (tc.h || 24) <= 24) {
          var tcTop = (tc.y || 0) - (tc.h || 16) * 0.5;
          if (tcTop < (faceColRef.y || 300) && Math.abs((tc.x || 0) - (faceColRef.x || 0)) < 56) {
            if (crownTargetTopY === null || tcTop < crownTargetTopY) {
              crownTargetTopY = tcTop;
            }
          }
        }
      }
    }

    var primaryDrawn = false;
    var primaryTargetPos = null;
    var faceOnTop = faceColliderIdx >= 0 && isLivingArtType(artType);
    for (var pass = 0; pass < (faceOnTop ? 2 : 1); pass++) {
      for (var ci = 0; ci < colliders.length; ci++) {
        if (faceOnTop && ((pass === 0 && ci === faceColliderIdx) || (pass === 1 && ci !== faceColliderIdx))) {
          continue;
        }
        var col = colliders[ci];
        if (!col) continue;
        var isPrimary = (!primaryDrawn && col.role === 'target');
        if (isPrimary) {
          primaryDrawn = true;
          primaryTargetPos = { x: col.x || 320, y: col.y || 300 };
        }
        var isFaceCol = (ci === faceColliderIdx);
        var isTopPad = (faceColliderIdx >= 0 && ci !== faceColliderIdx && col.role === 'target' && col.type === 'box' && (col.h || 24) <= 24);
        drawColliderProp(ctx, col, artType, this.time, this.emotion, this._lastItemCenter, isPrimary, {
          isFaceCollider: isFaceCol,
          faceColliderIdx: faceColliderIdx,
          isTopPadForFace: isTopPad,
          crownTargetTopY: isFaceCol ? crownTargetTopY : null,
          chapter: this.chapter
        });
      }
    }

    /* Special face overlay for hanging_sloth whose facePos sits beside its arc_bowl belly */
    if (artType === 'hanging_sloth' && facePos && faceColliderIdx < 0) {
      ctx.save();
      ctx.translate(facePos.x, facePos.y);
      drawHangingSloth(ctx, (facePos.r || 28) * 1.9, (facePos.r || 28) * 1.7, this.time, this.emotion, this._lastItemCenter, { x: facePos.x, y: facePos.y });
      ctx.restore();
    }

    /* 6. Persistent Translucent Grease Stains */
    drawGreaseMarks(ctx, this.greaseMarks);
    if (snapshot && snapshot.greaseMarks && snapshot.greaseMarks.length) {
      drawGreaseMarks(ctx, snapshot.greaseMarks);
    }

    /* 7. Stovetop Heat Halo + Grounded Cast-Iron Grate + 4 Detailed Pans + Trajectory Arc (fades out cleanly during Victory Zoom!) */
    var hidePan = !!(uiState && uiState.hidePanAndChopsticks);
    var panFade = (this.victoryActive || liveWinProg > 0.02) ? clamp(1 - liveWinProg * 2.4, 0, 1) : 1;
    if (!hidePan && panFade > 0.02) {
      ctx.save();
      if (panFade < 0.99) ctx.globalAlpha = panFade;
      drawStoveAndPan(ctx, pan, heat, this.time, snapshot && snapshot.panId, snapshot && snapshot.burnWarning, levelDef && levelDef.gravityScale);
      ctx.restore();
    }

    /* 8. Mouth-Watering Soft-Body Item (All 8 Items + Real-Time Heat) */
    var itemHidden = !!(snapshot && (snapshot.isDead || snapshot.isBurnt || snapshot.state === 'burnt' || snapshot.state === 'respawning'));
    if (nodes && nodes.length && !itemHidden) {
      drawSoftBodyItem(ctx, nodes, itemId, heat, this.time, pan);
    }

    /* 9. Animated Wooden Chopsticks on Drop / Respawn */
    if (!hidePan) {
      if (snapshot && snapshot.chopsticks) {
        if (snapshot.chopsticks.visible !== false) {
          drawWoodenChopsticks(ctx, snapshot.chopsticks.x, snapshot.chopsticks.y, snapshot.chopsticks.open || 0, snapshot.chopsticks.alpha !== undefined ? snapshot.chopsticks.alpha : 1);
        }
      } else if (this.chopsticks.active) {
        var cp = 1 - (this.chopsticks.timer / this.chopsticks.duration);
        var dropX = (pan.x !== undefined ? pan.x : DEFAULT_PAN_X) + 64;
        var dropY = (pan.y !== undefined ? pan.y : DEFAULT_PAN_Y) - 118;
        var openAmt = clamp((cp - 0.18) * 2.2, 0, 1);
        var riseY = (cp > 0.55) ? ((cp - 0.55) / 0.45) * 95 : 0;
        var cAlpha = (cp > 0.6) ? (1 - (cp - 0.6) / 0.4) : 1;
        drawWoodenChopsticks(ctx, dropX, dropY - riseY, openAmt, cAlpha);
      }
    }

    /* 10. Settle Progress Precision Lock Ring (never shown during victory or museum poster) */
    if (snapshot && snapshot.settleProgress > 0.04 && snapshot.settleProgress < 0.99 && snapshot.state !== 'victory' && !this.victoryActive && !hidePan) {
      drawSettleHalo(ctx, this._lastItemCenter.x, this._lastItemCenter.y, snapshot.settleProgress, this.time);
    }

    /* 11. Pooled Shockwave Rings & Particles */
    for (var ri = 0; ri < this.rings.length; ri++) {
      var rg = this.rings[ri];
      if (!rg.active) continue;
      var ra = clamp(rg.life / rg.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = ra * 0.72;
      ctx.strokeStyle = rg.color;
      ctx.lineWidth = 3.2 * ra + 1;
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.r, 0, TAU);
      ctx.stroke();
      ctx.restore();
    }

    for (var pi = 0; pi < this.particles.length; pi++) {
      var p = this.particles[pi];
      if (!p.active) continue;
      var pa = clamp(p.life / p.maxLife, 0, 1);
      ctx.save();
      ctx.globalAlpha = pa;
      if (p.kind === 'spark') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - p.vx * 0.032, p.y - p.vy * 0.032);
        ctx.stroke();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size, -p.size * 0.45, p.size * 2, p.size * 0.9);
      } else if (p.kind === 'sweat' || p.kind === 'crumb') {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, TAU);
        ctx.fill();
      } else {
        /* Steam / smoke: soft feathered 3-pass puff (no blur filter, no per-particle gradient) */
        var life01 = 1 - pa;
        ctx.globalAlpha = pa * 0.22;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.55, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = pa * 0.30;
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(p.rot) * p.size * 0.3, p.y - p.size * 0.15, p.size * 1.05, 0, TAU);
        ctx.fill();
        ctx.globalAlpha = pa * (0.32 - life01 * 0.2);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.6, 0, TAU);
        ctx.fill();
      }
      ctx.restore();
    }

    /* 12. Living Target Comic Speech Bubble (bonk / crowned) */
    if (primaryTargetPos && this.emotion.quoteTimer > 0 && this.emotion.quoteText) {
      drawTargetQuoteBubble(ctx, primaryTargetPos.x, primaryTargetPos.y, this.emotion.quoteText, Math.min(1, this.emotion.quoteTimer * 2));
    }

    /* 13. Millimeter Near-Miss Caliper Overlay */
    if (snapshot && snapshot.nearMiss && snapshot.nearMiss.timer > 0) {
      drawNearMissCaliper(ctx, snapshot.nearMiss, lang);
    } else if (this.nearMiss.timer > 0) {
      drawNearMissCaliper(ctx, this.nearMiss, lang);
    }

    ctx.restore();

    /* 14. Screen-Space Signature Victory Ceremony (Chiaroscuro + Spotlight Cone + Brass Plaque) */
    var winProg = (uiState && uiState.victoryProgress !== undefined)
      ? uiState.victoryProgress
      : (this.victoryActive ? clamp(this.victoryTimer / 1.15, 0, 1) : 0);
    if (winProg > 0.01) {
      var focusScreenX = vp.offsetX + WORLD_W * 0.5 * vp.scale + (this._lastItemCenter.x - camX) * vp.scale * camZoom;
      var focusScreenY = vp.offsetY + WORLD_H * 0.5 * vp.scale + (this._lastItemCenter.y - camY) * vp.scale * camZoom;
      drawVictoryCeremonyOverlay(ctx, vp, focusScreenX, focusScreenY, winProg, this.time, uiState);
    }
  };

  StudioRenderer.prototype.render = function (snapshot, levelDef, uiState, dt) {
    if (!this.ctx) return;
    if (snapshot && snapshot.events && snapshot.events.length) {
      this.ingestEvents(snapshot.events, levelDef);
    }
    if (dt !== undefined && dt !== null) {
      this.step(dt, snapshot, levelDef);
    }
    this._drawSceneToContext(this.ctx, this.viewport, snapshot, levelDef, uiState, false);
  };

  /* ---------------- Louvre / Michelin Scorecard Poster Generator (User-Triggered Only!) ---------------- */

  StudioRenderer.prototype.renderPoster = function (snapshot, meta) {
    if (typeof document === 'undefined') return '';
    var m = meta || {};
    var isLandscape = (m.aspect === '16:9' || m.aspect === 'landscape' || (m.width && m.height && m.width > m.height));
    var pw = m.width || (isLandscape ? 1280 : 900);
    var ph = m.height || (isLandscape ? 720 : 1200);

    if (!this._posterCanvas) {
      this._posterCanvas = document.createElement('canvas');
      this._posterCtx = this._posterCanvas.getContext('2d');
    }
    if (this._posterCanvas.width !== pw || this._posterCanvas.height !== ph) {
      this._posterCanvas.width = pw;
      this._posterCanvas.height = ph;
    }
    var ctx = this._posterCtx;
    var lang = detectLang(m.lang);
    var gameTitle = m.gameTitle || (lang === 'en' ? L(lang, 'appTitle', 'appTitle') : L(lang, 'appTitle', null));
    var artTitle = m.museumTitle || (m.levelDef && m.levelDef.museumTitle) || L(lang, 'artTitle', null);
    var attemptText = m.attemptText || L(lang, 'attempt', null);
    var heatGrade = m.heatGrade || L(lang, 'heatGrade', null);
    var roastLine = m.roastLine || L(lang, 'roast', null);
    var rankBadge = m.rankText || '';
    if (!rankBadge) {
      var stCount = clamp(m.stars || 3, 1, 3);
      var starsStr = '';
      for (var si = 0; si < stCount; si++) starsStr += '\u2605';
      rankBadge = L(lang, 'michelin', null) + ' ' + starsStr;
    }

    /* 1. Rich Louvre Burgundy Velvet Gallery Wall + Overhead Spotlight */
    var bg = ctx.createLinearGradient(0, 0, 0, ph);
    bg.addColorStop(0, '#5A1B27');
    bg.addColorStop(0.55, '#380E16');
    bg.addColorStop(1, '#1C060A');
    ctx.fillStyle = '#000000'; ctx.fillStyle = bg;
    ctx.fillRect(0, 0, pw, ph);
    drawGlowHalo(ctx, pw * 0.5, ph * 0.14, pw * 0.65, 'rgba(255,226,154,0.34)', 'rgba(220,152,64,0.08)', true);

    /* 2. Compute Ornate Louvre Frame & Plaque Geometry */
    var frameX, frameY, frameW, frameH, plaqueX, plaqueY, plaqueW, plaqueH;
    if (isLandscape) {
      frameX = 56;
      frameY = 64;
      frameW = 688;
      frameH = 592;
      plaqueX = 782;
      plaqueY = 104;
      plaqueW = 442;
      plaqueH = 512;
    } else {
      frameX = 68;
      frameY = 98;
      frameW = 764;
      frameH = 696;
      plaqueX = 88;
      plaqueY = 842;
      plaqueW = 724;
      plaqueH = 298;
    }

    /* Header Gallery Brand Ribbon (portrait top) */
    if (!isLandscape) {
      ctx.fillStyle = '#F7DC94';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold 28px "Songti SC","Noto Serif SC",Georgia,serif';
      ctx.fillText(gameTitle, pw * 0.5, 52);
    }

    /* 3. Ornate Multi-Tiered Antique-Gold Louvre Picture Frame */
    drawSoftShadow(ctx, frameX + frameW * 0.5, frameY + frameH + 14, frameW * 0.48, 18, 0.55);
    var fg = ctx.createLinearGradient(frameX, frameY, frameX + frameW, frameY + frameH);
    fg.addColorStop(0, '#FFF1AA');
    fg.addColorStop(0.25, '#DEAB3E');
    fg.addColorStop(0.65, '#B07B1E');
    fg.addColorStop(1, '#6E470D');
    ctx.fillStyle = '#000000'; ctx.fillStyle = fg;
    roundRectPath(ctx, frameX, frameY, frameW, frameH, 14);
    ctx.fill();
    ctx.strokeStyle = '#331D05';
    ctx.lineWidth = 4;
    ctx.stroke();

    /* Inner baroque gilded step & cream museum linen mat */
    ctx.strokeStyle = 'rgba(255,248,210,0.75)';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, frameX + 12, frameY + 12, frameW - 24, frameH - 24, 8);
    ctx.stroke();

    var matPad = 28;
    ctx.fillStyle = '#F5ECD8';
    ctx.fillRect(frameX + matPad, frameY + matPad, frameW - matPad * 2, frameH - matPad * 2);
    ctx.strokeStyle = '#9C7530';
    ctx.lineWidth = 3;
    ctx.strokeRect(frameX + matPad + 14, frameY + matPad + 14, frameW - (matPad + 14) * 2, frameH - (matPad + 14) * 2);

    /* 4. Render ACTUAL Frozen Gameplay Scene Inside the Framed Window (clip-free via offscreen sub-canvas) */
    var winX = frameX + matPad + 16;
    var winY = frameY + matPad + 16;
    var winW = frameW - (matPad + 16) * 2;
    var winH = frameH - (matPad + 16) * 2;

    var winCanvas = (typeof document !== 'undefined' && document.createElement) ? document.createElement('canvas') : null;
    if (winCanvas) {
      winCanvas.width = Math.max(1, Math.ceil(winW));
      winCanvas.height = Math.max(1, Math.ceil(winH));
    }
    var wctx = winCanvas ? winCanvas.getContext('2d') : ctx;
    var useSub = !!(winCanvas && wctx && wctx !== ctx);

    ctx.save();
    var nodes = extractNodes(snapshot);
    var pCols = (snapshot && snapshot.colliders) || (m.levelDef && m.levelDef.colliders) || [];
    var focusX = WORLD_W * 0.5;
    var focusY = WORLD_H * 0.5;
    var tgtX = null;
    var tgtY = null;
    for (var ti = 0; ti < pCols.length; ti++) {
      if (pCols[ti] && pCols[ti].role === 'target') {
        tgtX = pCols[ti].x || 330;
        tgtY = pCols[ti].y || 300;
        break;
      }
    }
    if (nodes && nodes.length) {
      var midN = nodes[Math.floor(nodes.length * 0.5)];
      if (tgtX !== null && Math.abs(midN.x - tgtX) < 160) {
        focusX = clamp(midN.x * 0.6 + tgtX * 0.4, 90, WORLD_W - 70);
        focusY = clamp(midN.y * 0.55 + tgtY * 0.45, 95, WORLD_H - 95);
      } else {
        focusX = clamp(midN.x, 90, WORLD_W - 70);
        focusY = clamp(midN.y, 95, WORLD_H - 95);
      }
    } else if (tgtX !== null) {
      focusX = clamp(tgtX, 90, WORLD_W - 70);
      focusY = clamp(tgtY, 95, WORLD_H - 95);
    }

    /* Rebase viewport offsets into poster window coordinates */
    var pScale = Math.max(winW / WORLD_W, winH / WORLD_H) * 1.04;
    var posterVp = {
      canvasW: winW,
      canvasH: winH,
      dpr: 1,
      scale: pScale,
      offsetX: (useSub ? 0 : winX) + (winW - WORLD_W * pScale) * 0.5,
      offsetY: (useSub ? 0 : winY) + (winH - WORLD_H * pScale) * 0.5,
      worldW: WORLD_W,
      worldH: WORLD_H,
      isDesktop: false,
      safeTop: 0,
      safeBottom: 0,
      visibleWorldRect: { left: -160, right: WORLD_W + 160, top: -160, bottom: WORLD_H + 160 }
    };

    var savedWin = this.victoryActive;
    var savedZoom = this.camZoom;
    var savedCx = this.camX;
    var savedCy = this.camY;
    this.victoryActive = false;
    this.camZoom = 1.44;
    this.camX = focusX;
    this.camY = focusY;
    this._drawSceneToContext(wctx, posterVp, snapshot, m.levelDef || {}, {
      lang: lang,
      victoryProgress: 0,
      hidePanAndChopsticks: true,
      hideCeilingLamp: true
    }, true);
    this.victoryActive = savedWin;
    this.camZoom = savedZoom;
    this.camX = savedCx;
    this.camY = savedCy;
    if (useSub) {
      ctx.drawImage(winCanvas, winX, winY, winW, winH);
    }

    /* Dramatic overhead museum spotlight cone emerging smoothly from top inner mat edge */
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    drawGlowHalo(ctx, winX + winW * 0.5, winY - 8, winW * 0.36, 'rgba(255,238,176,0.34)', 'rgba(255,204,108,0.06)', true);
    var coneG = ctx.createLinearGradient(winX + winW * 0.5, winY - 10, winX + winW * 0.5, winY + winH);
    coneG.addColorStop(0, 'rgba(255,238,176,0.34)');
    coneG.addColorStop(0.62, 'rgba(255,204,108,0.12)');
    coneG.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = coneG;
    ctx.beginPath();
    ctx.moveTo(winX + winW * 0.34, winY - 12);
    ctx.lineTo(winX + winW * 0.66, winY - 12);
    ctx.lineTo(winX + winW * 0.94, winY + winH);
    ctx.lineTo(winX + winW * 0.06, winY + winH);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    /* Soft museum inner frame vignette */
    var fVig = ctx.createRadialGradient(winX + winW * 0.5, winY + winH * 0.5, winW * 0.25, winX + winW * 0.5, winY + winH * 0.5, winW * 0.72);
    fVig.addColorStop(0, 'rgba(18,8,4,0)');
    fVig.addColorStop(1, 'rgba(18,8,4,0.52)');
    ctx.fillStyle = '#000000'; ctx.fillStyle = fVig;
    ctx.fillRect(winX, winY, winW, winH);
    ctx.restore();

    /* 5. Engraved Museum Brass Scorecard Plaque */
    drawSoftShadow(ctx, plaqueX + plaqueW * 0.5, plaqueY + plaqueH + 10, plaqueW * 0.46, 14, 0.50);
    var pg = ctx.createLinearGradient(plaqueX, plaqueY, plaqueX + plaqueW, plaqueY + plaqueH);
    pg.addColorStop(0, '#F7DD8F');
    pg.addColorStop(0.32, '#DFB048');
    pg.addColorStop(0.75, '#B37E22');
    pg.addColorStop(1, '#7D5312');
    ctx.fillStyle = '#000000'; ctx.fillStyle = pg;
    roundRectPath(ctx, plaqueX, plaqueY, plaqueW, plaqueH, 14);
    ctx.fill();
    ctx.strokeStyle = '#331D05';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,214,0.72)';
    ctx.lineWidth = 2;
    roundRectPath(ctx, plaqueX + 10, plaqueY + 10, plaqueW - 20, plaqueH - 20, 9);
    ctx.stroke();

    /* Plaque rivets */
    var pr = [
      [plaqueX + 22, plaqueY + 22],
      [plaqueX + plaqueW - 22, plaqueY + 22],
      [plaqueX + 22, plaqueY + plaqueH - 22],
      [plaqueX + plaqueW - 22, plaqueY + plaqueH - 22]
    ];
    for (var ri = 0; ri < pr.length; ri++) {
      ctx.fillStyle = '#4A2B08';
      ctx.beginPath();
      ctx.arc(pr[ri][0], pr[ri][1], 5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = '#FFF5C4';
      ctx.beginPath();
      ctx.arc(pr[ri][0] - 1.4, pr[ri][1] - 1.4, 1.8, 0, TAU);
      ctx.fill();
    }

    var cx = plaqueX + plaqueW * 0.5;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    if (isLandscape) {
      ctx.fillStyle = '#4A2B08';
      ctx.font = 'bold 20px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(gameTitle, cx, plaqueY + 54, plaqueW - 56);

      ctx.fillStyle = '#241304';
      ctx.font = 'bold 34px "Songti SC","Noto Serif SC",Georgia,serif';
      ctx.fillText(artTitle, cx, plaqueY + 114, plaqueW - 56);

      /* Attempt hero badge */
      ctx.fillStyle = '#2E1807';
      roundRectPath(ctx, cx - 154, plaqueY + 158, 308, 56, 28);
      ctx.fill();
      ctx.fillStyle = '#FFE285';
      ctx.font = 'bold 28px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(attemptText, cx, plaqueY + 187, 284);

      /* Heat & Michelin Rank pills */
      ctx.fillStyle = '#3B2208';
      ctx.font = 'bold 20px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(heatGrade + '  \u00b7  ' + rankBadge, cx, plaqueY + 256, plaqueW - 56);

      /* Divider */
      ctx.strokeStyle = 'rgba(59,34,8,0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(plaqueX + 46, plaqueY + 294);
      ctx.lineTo(plaqueX + plaqueW - 46, plaqueY + 294);
      ctx.stroke();

      /* Michelin roast line */
      ctx.fillStyle = '#2E1806';
      ctx.font = 'italic 22px "Songti SC","Noto Serif SC",Georgia,serif';
      drawWrappedText(ctx, '\u201c' + roastLine + '\u201d', cx, plaqueY + 356, plaqueW - 68, 32, 3);
    } else {
      ctx.fillStyle = '#241304';
      ctx.font = 'bold 34px "Songti SC","Noto Serif SC",Georgia,serif';
      ctx.fillText(artTitle, cx, plaqueY + 56, plaqueW - 64);

      /* Attempt + Heat + Rank Row */
      ctx.fillStyle = '#2E1807';
      roundRectPath(ctx, plaqueX + 44, plaqueY + 98, 250, 52, 26);
      ctx.fill();
      ctx.fillStyle = '#FFE285';
      ctx.font = 'bold 26px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(attemptText, plaqueX + 169, plaqueY + 125, 224);

      ctx.fillStyle = '#7A1F18';
      roundRectPath(ctx, plaqueX + 312, plaqueY + 98, 368, 52, 26);
      ctx.fill();
      ctx.fillStyle = '#FFF3D1';
      ctx.font = 'bold 21px "PingFang SC","Microsoft YaHei",system-ui,sans-serif';
      ctx.fillText(heatGrade + ' \u00b7 ' + rankBadge, plaqueX + 496, plaqueY + 125, 344);

      /* Michelin roast line */
      ctx.fillStyle = '#2B1605';
      ctx.font = 'italic 24px "Songti SC","Noto Serif SC",Georgia,serif';
      drawWrappedText(ctx, '\u201c' + roastLine + '\u201d', cx, plaqueY + 206, plaqueW - 88, 34, 2);
    }

    try {
      return this._posterCanvas.toDataURL('image/png');
    } catch (e) {
      return '';
    }
  };

  function drawWrappedText(ctx, text, cx, startY, maxWidth, lineHeight, maxLines) {
    var str = String(text || '');
    var lines = [];
    var cur = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      var test = cur + ch;
      if (ctx.measureText(test).width > maxWidth && cur.length > 0) {
        lines.push(cur);
        cur = ch;
        if (lines.length >= maxLines) break;
      } else {
        cur = test;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    for (var j = 0; j < lines.length; j++) {
      ctx.fillText(lines[j], cx, startY + j * lineHeight, maxWidth);
    }
  }

  StudioRenderer.prototype.destroy = function () {
    this._bgCanvas = null;
    this._bgCtx = null;
    this._posterCanvas = null;
    this._posterCtx = null;
  };

  /* ---------------- Static Convenience Export ---------------- */

  var _singletonPosterRenderer = null;

  var ZGRenderer = {
    WORLD_W: WORLD_W,
    WORLD_H: WORLD_H,
    CHAPTER_THEMES: CHAPTER_THEMES,
    computeViewport: computeViewport,
    isLivingArtType: isLivingArtType,
    create: function (canvas, options) {
      return new StudioRenderer(canvas, options);
    },
    createRenderer: function (canvas, options) {
      return new StudioRenderer(canvas, options);
    },
    renderPoster: function (snapshot, meta) {
      if (!_singletonPosterRenderer) {
        _singletonPosterRenderer = new StudioRenderer(null, {});
      }
      return _singletonPosterRenderer.renderPoster(snapshot, meta);
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ZGRenderer;
  }
  if (root) {
    root.ZGRenderer = ZGRenderer;
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));

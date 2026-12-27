/* Defy Fate v4.4 (逆天改命：开局三抽定百年) — Museum-Grade 3:4 (720x960) Legend Scroll & 2P Showdown Poster Renderer
 * Pure ES5, Chrome 61+ / iOS 12+ safe, ZERO unsupported mobile blend modes, ZERO external URLs, ZERO per-frame allocations!
 */
(function (global) {
  'use strict';

  function roundRectPath(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w / 2, h / 2);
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

  function wrapLines(ctx, text, maxW, maxLines, isEn) {
    var str = String(text || '');
    var lines = [];
    if (!str) return lines;
    if (isEn) {
      var words = str.split(/\s+/);
      var line = '';
      for (var i = 0; i < words.length; i++) {
        var test = line ? (line + ' ' + words[i]) : words[i];
        if (ctx.measureText(test).width <= maxW) {
          line = test;
        } else {
          if (line) lines.push(line);
          line = words[i];
          if (lines.length >= maxLines) break;
        }
      }
      if (line && lines.length < maxLines) lines.push(line);
    } else {
      var cur = '';
      for (var j = 0; j < str.length; j++) {
        var ch = str.charAt(j);
        var next = cur + ch;
        var isStickPunct = '！。，、？：；）》」】!,.:;?)'.indexOf(ch) >= 0;
        if (ctx.measureText(next).width <= maxW || (isStickPunct && cur.length > 0 && ctx.measureText(next).width <= maxW + 24)) {
          cur = next;
        } else {
          lines.push(cur);
          cur = ch;
          if (lines.length >= maxLines) break;
        }
      }
      if (cur && lines.length < maxLines) lines.push(cur);
    }
    if (lines.length === maxLines && lines.join('').replace(/\s+/g, '').length < str.replace(/\s+/g, '').length) {
      var last = lines[maxLines - 1];
      if (isEn) {
        var trimmed = last.replace(/[\s,.;:!?]+$/, '');
        while (trimmed.length > 0 && ctx.measureText(trimmed + '…').width > maxW) {
          var cut = trimmed.replace(/\s+\S+$/, '');
          if (cut === trimmed) trimmed = trimmed.slice(0, trimmed.length - 1);
          else trimmed = cut;
        }
        lines[maxLines - 1] = trimmed.replace(/[\s,.;:!?]+$/, '') + '…';
      } else if (last.length > 2) {
        lines[maxLines - 1] = last.slice(0, last.length - 1).replace(/[\s,.;:，。；：]+$/, '') + '…';
      }
    }
    return lines;
  }

  function drawArchivalFrame(ctx, W, H, splitStop) {
    var s1 = splitStop || 0.295;
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#130f1e');
    bg.addColorStop(s1, '#1a1426');
    bg.addColorStop(s1 + 0.004, '#f7eedc');
    bg.addColorStop(1, '#ede0c6');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#c89132';
    ctx.lineWidth = 4;
    roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(200, 145, 50, 0.42)';
    ctx.lineWidth = 1.5;
    roundRectPath(ctx, 28, 28, W - 56, H - 56, 16);
    ctx.stroke();
  }

  function drawCarvedStamp(ctx, cx, cy, stampText, tier) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.11);
    var isSsr = tier === 'SSR';
    var isS = tier === 'S';
    var strokeCol = isSsr ? '#9f1239' : (isS ? '#b45309' : '#0f766e');
    var fillCol = 'rgba(250, 243, 228, 0.95)';
    roundRectPath(ctx, -70, -28, 140, 56, 10);
    ctx.fillStyle = fillCol;
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = strokeCol;
    ctx.stroke();
    roundRectPath(ctx, -64, -22, 128, 44, 6);
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = strokeCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 20px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    var txt = String(stampText || tier || 'SSR');
    if (ctx.measureText(txt).width > 118) {
      ctx.font = '900 15px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    }
    ctx.fillText(txt, 0, -3);
    ctx.font = '800 11px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillText(String(tier || 'A') + ' · 封神', 0, 16);
    ctx.restore();
  }

  function drawCoverHero(ctx, eraImg, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 14);
    ctx.clip();
    var grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, '#2c1e3a');
    grad.addColorStop(0.5, '#3b2418');
    grad.addColorStop(1, '#120f1c');
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, w, h);

    try {
      if (eraImg && eraImg.complete && eraImg.naturalWidth > 0) {
        var iw = eraImg.naturalWidth;
        var ih = eraImg.naturalHeight;
        var scale = Math.max(w / iw, h / ih);
        var dw = iw * scale;
        var dh = ih * scale;
        ctx.drawImage(eraImg, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
      }
    } catch (e) {}

    var scrim = ctx.createLinearGradient(0, y, 0, y + h);
    scrim.addColorStop(0, 'rgba(11, 9, 18, 0.7)');
    scrim.addColorStop(0.42, 'rgba(11, 9, 18, 0.24)');
    scrim.addColorStop(1, 'rgba(11, 9, 18, 0.94)');
    ctx.fillStyle = scrim;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
  }

  function drawDynastyStatsBar(ctx, x, y, w, h, stats, mood, labels, fontStack) {
    var items = [
      { k: labels.charm || '颜值', v: stats ? stats.charm : 0, col: '#f472b6' },
      { k: labels.iq || '智力', v: stats ? stats.iq : 0, col: '#60a5fa' },
      { k: labels.vit || '体质', v: stats ? stats.vit : 0, col: '#34d399' },
      { k: labels.wealth || '家境', v: stats ? stats.wealth : 0, col: '#fbbf24' },
      { k: labels.luck || '气运', v: stats ? stats.luck : 0, col: '#c084fc' },
      { k: labels.mood || '心境', v: typeof mood === 'number' ? mood : 0, col: '#2dd4bf' }
    ];
    var gap = 8;
    var tileW = Math.floor((w - gap * (items.length - 1)) / items.length);
    for (var i = 0; i < items.length; i++) {
      var tx = x + i * (tileW + gap);
      roundRectPath(ctx, tx, y, tileW, h, 11);
      ctx.fillStyle = '#181322';
      ctx.fill();
      ctx.strokeStyle = 'rgba(200, 145, 50, 0.45)';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = items[i].col;
      ctx.fillRect(tx + 14, y + 4, tileW - 28, 3);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillStyle = 'rgba(246, 239, 226, 0.78)';
      ctx.font = '800 12px ' + fontStack;
      ctx.fillText(items[i].k, tx + tileW / 2, y + 12);

      ctx.fillStyle = '#fff5dc';
      ctx.font = '900 22px ' + fontStack;
      ctx.fillText(String(Math.round(items[i].v || 0)), tx + tileW / 2, y + 31);
    }
    ctx.textAlign = 'left';
  }

  function drawCurveMini(ctx, history, x, y, w, h, wealthLabel, moodLabel) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 13);
    ctx.fillStyle = '#171321';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 145, 50, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    var padL = 16, padR = 16, padT = 16, padB = 24;
    var pw = w - padL - padR;
    var ph = h - padT - padB;

    ctx.strokeStyle = 'rgba(243, 206, 116, 0.16)';
    ctx.lineWidth = 1;
    for (var r = 0; r <= 2; r++) {
      var gy = y + padT + (ph * r) / 2;
      ctx.beginPath();
      ctx.moveTo(x + padL, gy);
      ctx.lineTo(x + w - padR, gy);
      ctx.stroke();
    }

    if (history && history.length >= 2) {
      var maxW = 12;
      for (var i = 0; i < history.length; i++) {
        if (history[i].wealth > maxW) maxW = history[i].wealth;
      }

      function plot(getV, maxV, strokeC, fillC) {
        ctx.beginPath();
        for (var j = 0; j < history.length; j++) {
          var px = x + padL + (j / (history.length - 1)) * pw;
          var v = Math.max(0, Math.min(maxV, getV(history[j])));
          var py = y + padT + ph - (v / maxV) * ph;
          if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = strokeC;
        ctx.lineWidth = 2.6;
        ctx.stroke();
        ctx.lineTo(x + padL + pw, y + padT + ph);
        ctx.lineTo(x + padL, y + padT + ph);
        ctx.closePath();
        ctx.fillStyle = fillC;
        ctx.fill();
      }

      plot(function (pt) { return pt.mood; }, 110, '#34d399', 'rgba(52, 211, 153, 0.16)');
      plot(function (pt) { return pt.wealth; }, maxW * 1.15, '#f5ce74', 'rgba(245, 206, 116, 0.18)');
    }

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = '800 12px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    ctx.fillStyle = '#f5ce74';
    ctx.fillText('● ' + wealthLabel, x + 16, y + h - 7);
    ctx.fillStyle = '#34d399';
    ctx.fillText('● ' + moodLabel, x + 114, y + h - 7);
    ctx.restore();
  }

  function renderSinglePoster(canvas, p, eraImg) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var isEn = p.lang === 'en';
    var fontStack = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';

    drawArchivalFrame(ctx, W, H, 0.295);

    // Top Hero Cinema Artwork (244px tall)
    drawCoverHero(ctx, eraImg, 36, 36, W - 72, 240);

    // Series + Season / Secret Track badge inside hero top
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillStyle = '#f5ce74';
    ctx.fillText(p.series || (isEn ? 'YU MO · DEFY FATE' : '墨羽 · 逆天封神录'), 56, 54);

    var badgeRightX = W - 56;
    if (p.seasonTag) {
      ctx.font = '800 13px ' + fontStack;
      var tw = ctx.measureText(p.seasonTag).width + 22;
      roundRectPath(ctx, badgeRightX - tw, 48, tw, 28, 14);
      ctx.fillStyle = 'rgba(245, 192, 72, 0.24)';
      ctx.fill();
      ctx.strokeStyle = '#f5ce74';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(p.seasonTag, badgeRightX - tw / 2, 54);
      badgeRightX -= (tw + 8);
    }
    if (p.isSecretTrack) {
      var secTxt = isEn ? '★ SECRET PATH' : '★ 隐藏神轨';
      ctx.font = '900 13px ' + fontStack;
      var sw = ctx.measureText(secTxt).width + 22;
      roundRectPath(ctx, badgeRightX - sw, 48, sw, 28, 14);
      ctx.fillStyle = 'rgba(159, 18, 57, 0.88)';
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.textAlign = 'center';
      ctx.fillText(secTxt, badgeRightX - sw / 2, 54);
    }
    ctx.textAlign = 'left';

    // Bottom of Hero: Dynasty & Track + Ending Name
    ctx.font = '800 17px ' + fontStack;
    ctx.fillStyle = '#fde6a8';
    ctx.fillText(p.dynastyLabel + '  ·  ' + p.trackLabel, 56, 174);

    ctx.font = '900 34px ' + fontStack;
    ctx.fillStyle = '#fff9ec';
    var nameLines = wrapLines(ctx, p.endingName, W - 252, 2, isEn);
    for (var ni = 0; ni < nameLines.length; ni++) {
      ctx.fillText(nameLines[ni], 56, 204 + ni * 36);
    }

    drawCarvedStamp(ctx, W - 124, 234, p.stamp, p.tier);

    // Parchment Section 1: Score & Age Banner
    var curY = 294;
    roundRectPath(ctx, 44, curY, W - 88, 86, 14);
    ctx.fillStyle = 'rgba(33, 23, 12, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 92, 34, 0.26)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '800 14px ' + fontStack;
    ctx.fillText(isEn ? 'LEGEND POWER' : '封神战力', 64, curY + 12);

    ctx.fillStyle = '#9a5508';
    ctx.font = '900 40px ' + fontStack;
    var scoreStr = String(p.score).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    ctx.fillText(scoreStr, 64, curY + 32);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#21170c';
    ctx.font = '900 20px ' + fontStack;
    ctx.fillText(p.ageLabel, W - 64, curY + 14);
    ctx.fillStyle = '#7c4d18';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText(p.beatLabel, W - 64, curY + 42);
    if (p.champLine) {
      ctx.fillStyle = '#9f1239';
      ctx.font = '800 12.5px ' + fontStack;
      ctx.fillText(p.champLine, W - 64, curY + 64);
    }
    ctx.textAlign = 'left';

    // Parchment Section 2: 6-Stat Dynasty Attribute Panel
    curY = 390;
    drawDynastyStatsBar(ctx, 44, curY, W - 88, 64, p.stats, p.mood, p.statNames || {}, fontStack);

    // Parchment Section 3: Calligraphic Epitaph Card
    curY = 466;
    roundRectPath(ctx, 44, curY, W - 88, 80, 13);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.fill();
    ctx.fillStyle = '#c89132';
    ctx.fillRect(44, curY, 6, 80);

    ctx.fillStyle = '#2c1e0e';
    ctx.font = '700 18px ' + fontStack;
    var epiLines = wrapLines(ctx, p.epitaph, W - 126, 3, isEn);
    var epiTop = epiLines.length <= 2 ? (curY + 16) : (curY + 8);
    for (var ei = 0; ei < epiLines.length; ei++) {
      ctx.fillText(epiLines[ei], 64, epiTop + ei * 24);
    }

    // Parchment Section 4: Life Trajectory Curve
    curY = 556;
    drawCurveMini(ctx, p.history, 44, curY, W - 88, 96, p.wealthLabel, p.moodLabel);

    // Parchment Section 5: Top 3 Defining Moments
    curY = 660;
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7c4d18';
    ctx.font = '900 15px ' + fontStack;
    ctx.fillText(isEn ? 'DEFINING MOMENTS' : '本世封神名场面', 48, curY);
    curY += 21;

    var highs = p.highlights || [];
    for (var hi = 0; hi < Math.min(3, highs.length); hi++) {
      var hObj = highs[hi];
      var txt = (isEn ? ('Age ' + hObj.age + ': ') : (hObj.age + '岁：')) + hObj.text;
      ctx.fillStyle = hObj.isEcho ? '#9a3412' : '#2c1e0e';
      ctx.font = (hObj.isEcho ? '800 ' : '700 ') + '13.5px ' + fontStack;
      var hlLines = wrapLines(ctx, txt, W - 102, 2, isEn);
      for (var l = 0; l < hlLines.length; l++) {
        if (curY > 798) break;
        ctx.fillText(hlLines[l], 52, curY);
        curY += 18;
      }
      curY += 4;
    }

    // Active Fate Card Pills
    var pillY = 812;
    var pillX = 46;
    ctx.font = '800 13.5px ' + fontStack;
    ctx.textBaseline = 'middle';
    var tals = p.talents || [];
    for (var ti = 0; ti < tals.length; ti++) {
      var t = tals[ti];
      var lbl = t.name;
      var pw2 = Math.min(200, ctx.measureText(lbl).width + 24);
      if (pillX + pw2 > W - 44) break;
      roundRectPath(ctx, pillX, pillY, pw2, 32, 16);
      ctx.fillStyle = t.rarity === 'ssr' ? '#241304' : '#3a2915';
      ctx.fill();
      ctx.strokeStyle = t.rarity === 'ssr' ? '#f59e0b' : '#c89132';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = t.rarity === 'ssr' ? '#fde047' : '#faf0d7';
      ctx.textAlign = 'center';
      ctx.fillText(lbl, pillX + pw2 / 2, pillY + 16, pw2 - 18);
      ctx.textAlign = 'left';
      pillX += pw2 + 10;
    }
    ctx.textBaseline = 'top';

    // Zero-Code Cross-City Same-Fate Trial Strip (v4.8 OCR-Safe Emotional Fission!)
    if (p.fateStamp) {
      var ccY = 852;
      roundRectPath(ctx, 44, ccY, W - 88, 36, 10);
      ctx.fillStyle = '#181322';
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillStyle = '#fde047';
      ctx.font = '900 14.5px ' + fontStack;
      ctx.fillText(p.fateStamp, 60, ccY + 18, 320);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#f6efe2';
      ctx.font = '800 13px ' + fontStack;
      var taunt = p.challengeVerdict || (isEn ? 'Same Trial · Can you beat my century?' : '同盘开局 · 试试你能活几岁？');
      ctx.fillText(taunt, W - 60, ccY + 18, 280);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
    }

    // Footer (ZERO URLs / ZERO QR / ZERO external domains)
    ctx.strokeStyle = 'rgba(138, 92, 34, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, 898);
    ctx.lineTo(W - 44, 898);
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '900 15px ' + fontStack;
    ctx.fillText(p.footerLeft, 48, 909);
    ctx.textAlign = 'right';
    ctx.font = '800 14px ' + fontStack;
    ctx.fillText(p.footerRight, W - 48, 910);
    ctx.textAlign = 'left';

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function renderDynastyCard(canvas, d, eraImg) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var isEn = d.lang === 'en';
    var fontStack = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';

    drawArchivalFrame(ctx, W, H, 0.34);
    drawCoverHero(ctx, eraImg, 36, 36, W - 72, 286);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillStyle = '#f5ce74';
    ctx.fillText(isEn ? 'YU MO · DEFY FATE DYNASTY' : '墨羽 · 逆天封神录 · 世家总谱', 56, 56);

    ctx.font = '900 36px ' + fontStack;
    ctx.fillStyle = '#fff9ec';
    ctx.fillText(isEn ? 'Defy Fate: 3 Draws' : '逆天改命：开局三抽定百年', 56, 214);

    ctx.font = '800 20px ' + fontStack;
    ctx.fillStyle = '#fde6a8';
    ctx.fillText(d.dynastyLabel || '', 56, 266);

    var curY = 348;
    roundRectPath(ctx, 44, curY, W - 88, 128, 16);
    ctx.fillStyle = 'rgba(33, 23, 12, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(138, 92, 34, 0.3)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '800 16px ' + fontStack;
    ctx.fillText(isEn ? 'ALL-TIME PEAK POWER' : '世家历史巅峰战力', 66, curY + 18);
    ctx.fillStyle = '#9a5508';
    ctx.font = '900 50px ' + fontStack;
    ctx.fillText(String(d.bestScore || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ','), 66, curY + 46);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#21170c';
    ctx.font = '900 22px ' + fontStack;
    ctx.fillText(isEn ? ('Daily Streak: ' + (d.streak || 0) + 'd') : ('今日争霸连签 ' + (d.streak || 0) + ' 天'), W - 66, curY + 32);
    ctx.fillStyle = '#7c4d18';
    ctx.font = '800 17px ' + fontStack;
    ctx.fillText(isEn ? ('Fate Dust: ' + (d.dust || 0)) : ('命运星尘 ' + (d.dust || 0) + ' 尘'), W - 66, curY + 72);
    ctx.textAlign = 'left';

    curY = 500;
    var metrics = [
      { k: isEn ? 'Endings Unlocked' : '传奇结局收集', v: (d.endingsCount || 0) + ' / ' + (d.endingsTotal || 44) },
      { k: isEn ? 'Fate Cards Found' : '天命神卡收集', v: (d.talentsCount || 0) + ' / ' + (d.talentsTotal || 60) },
      { k: isEn ? 'Secret Paths' : '隐藏轨道征服', v: (d.secretCount || 0) + ' / 4' }
    ];
    var mw = Math.floor((W - 88 - 20) / 3);
    for (var i = 0; i < metrics.length; i++) {
      var mx = 44 + i * (mw + 10);
      roundRectPath(ctx, mx, curY, mw, 110, 14);
      ctx.fillStyle = '#181322';
      ctx.fill();
      ctx.strokeStyle = '#c89132';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fde6a8';
      ctx.font = '800 15px ' + fontStack;
      ctx.fillText(metrics[i].k, mx + mw / 2, curY + 22);
      ctx.fillStyle = '#fff9ec';
      ctx.font = '900 32px ' + fontStack;
      ctx.fillText(metrics[i].v, mx + mw / 2, curY + 54);
    }
    ctx.textAlign = 'left';

    curY = 640;
    roundRectPath(ctx, 44, curY, W - 88, 198, 16);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.fill();
    ctx.fillStyle = '#c89132';
    ctx.fillRect(44, curY, 6, 198);
    ctx.fillStyle = '#7c4d18';
    ctx.font = '900 18px ' + fontStack;
    ctx.fillText(isEn ? 'DYNASTY CHRONICLE' : '开局十抽锁三卡 · 四大隐藏线等你逆袭', 68, curY + 22);
    ctx.fillStyle = '#2c1e0e';
    ctx.font = '700 20px ' + fontStack;
    var intro = isEn
      ? 'Draft 3 Mythic Fate Cards, unlock Arcane Ascension, Mars Starship, Vienna Symphony & Lost Relics, refine 6 Heirlooms across generations!'
      : '十抽选三张黑金天命神卡，横推修仙飞升、星海远征、殿堂乐圣与秘境寻龙四大隐藏线，淬炼六大传世神物称霸百年世家！';
    var iLines = wrapLines(ctx, intro, W - 140, 4, isEn);
    for (var j = 0; j < iLines.length; j++) {
      ctx.fillText(iLines[j], 68, curY + 62 + j * 32);
    }

    ctx.strokeStyle = 'rgba(138, 92, 34, 0.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(44, 896);
    ctx.lineTo(W - 44, 896);
    ctx.stroke();

    ctx.fillStyle = '#6b491c';
    ctx.font = '900 16px ' + fontStack;
    ctx.fillText(isEn ? 'Defy Fate: 3 Draws to Legend' : '《逆天改命：开局三抽定百年》', 48, 908);
    ctx.textAlign = 'right';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText(isEn ? '60 Fate Cards · 44 Endings' : '60神卡 · 44传奇结局', W - 48, 909);
    ctx.textAlign = 'left';

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  function renderDuelPoster(canvas, p1, p2, verdict, seedCode, lang) {
    if (!canvas) return '';
    var W = 720;
    var H = 960;
    canvas.width = W;
    canvas.height = H;
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    var isEn = lang === 'en';
    var fontStack = '-apple-system, BlinkMacSystemFont, "PingFang SC", "Helvetica Neue", sans-serif';

    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#130f1e');
    bg.addColorStop(0.5, '#1a152a');
    bg.addColorStop(1, '#0e0b16');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = '#d49a35';
    ctx.lineWidth = 4;
    roundRectPath(ctx, 18, 18, W - 36, H - 36, 22);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillStyle = '#f5ce74';
    ctx.font = '800 17px ' + fontStack;
    ctx.fillText(isEn ? 'YU MO · DEFY FATE · 2P SAME-SEED DUEL' : '墨羽 · 逆天封神录 · 双人同命对照卷', W / 2, 42);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '900 32px ' + fontStack;
    ctx.fillText(isEn ? ('FATE CODE: ' + seedCode) : ('同命暗码：' + seedCode), W / 2, 74);

    var winText = p1.score > p2.score
      ? (isEn ? 'CROWN WINNER: PLAYER 1' : '横扫夺冠：玩家一（甲）')
      : (p2.score > p1.score
        ? (isEn ? 'CROWN WINNER: PLAYER 2' : '绝地反杀：玩家二（乙）')
        : (isEn ? 'EXACT TIE: TWIN LEGENDS' : '宿命平局 · 双雄并立'));

    roundRectPath(ctx, 110, 122, W - 220, 44, 22);
    ctx.fillStyle = '#f5ce74';
    ctx.fill();
    ctx.fillStyle = '#1f1305';
    ctx.font = '900 20px ' + fontStack;
    ctx.fillText(winText, W / 2, 133);

    function drawPlayerCol(x, data, label, isWinner) {
      var cw = 308;
      var ch = 532;
      var cy = 184;
      roundRectPath(ctx, x, cy, cw, ch, 18);
      ctx.fillStyle = isWinner ? '#faf2e1' : '#ebe3d3';
      ctx.fill();
      ctx.strokeStyle = isWinner ? '#f59e0b' : 'rgba(200, 145, 50, 0.45)';
      ctx.lineWidth = isWinner ? 4 : 2;
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = isWinner ? '#b45309' : '#6b491c';
      ctx.font = '900 17px ' + fontStack;
      ctx.fillText((isWinner ? '★ ' : '') + label, x + 18, cy + 18);

      roundRectPath(ctx, x + cw - 76, cy + 14, 58, 26, 13);
      ctx.fillStyle = data.ending.tier === 'SSR' ? '#9f1239' : '#21170c';
      ctx.fill();
      ctx.fillStyle = '#fde047';
      ctx.textAlign = 'center';
      ctx.font = '900 14px ' + fontStack;
      ctx.fillText(data.ending.tier, x + cw - 47, cy + 20);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#1e1307';
      ctx.font = '900 23px ' + fontStack;
      var nLines = wrapLines(ctx, data.ending.name, cw - 36, 2, isEn);
      for (var i = 0; i < nLines.length; i++) {
        ctx.fillText(nLines[i], x + 18, cy + 54 + i * 30);
      }

      ctx.fillStyle = '#9a5508';
      ctx.font = '900 38px ' + fontStack;
      ctx.fillText(String(data.score).replace(/\B(?=(\d{3})+(?!\d))/g, ','), x + 18, cy + 124);

      ctx.fillStyle = '#6b491c';
      ctx.font = '800 15px ' + fontStack;
      ctx.fillText((isEn ? ('Age ' + data.age) : ('享年 ' + data.age + ' 岁')) + ' · ' + data.trackLabel, x + 18, cy + 172);

      roundRectPath(ctx, x + 18, cy + 204, cw - 36, 40, 10);
      ctx.fillStyle = 'rgba(180, 83, 9, 0.1)';
      ctx.fill();
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#9f1239';
      ctx.textAlign = 'center';
      ctx.font = '900 18px ' + fontStack;
      ctx.fillText('【' + data.ending.stamp + '】', x + cw / 2, cy + 214);
      ctx.textAlign = 'left';

      ctx.fillStyle = '#7c4d18';
      ctx.font = '800 13.5px ' + fontStack;
      ctx.fillText(isEn ? 'FATE CARDS' : '所选天命神卡', x + 18, cy + 260);
      ctx.fillStyle = '#2c1e0e';
      ctx.font = '700 14.5px ' + fontStack;
      for (var t = 0; t < Math.min(3, data.talentNames.length); t++) {
        ctx.fillText('· ' + data.talentNames[t], x + 18, cy + 282 + t * 22);
      }

      ctx.fillStyle = '#7c4d18';
      ctx.font = '800 13.5px ' + fontStack;
      ctx.fillText(isEn ? 'FINAL EPITAPH' : '人生判词', x + 18, cy + 358);
      ctx.fillStyle = '#2c1e0e';
      ctx.font = '700 15px ' + fontStack;
      var ep = wrapLines(ctx, data.ending.epitaph, cw - 36, 5, isEn);
      for (var k = 0; k < ep.length; k++) {
        ctx.fillText(ep[k], x + 18, cy + 380 + k * 23);
      }
    }

    drawPlayerCol(42, p1, isEn ? 'PLAYER 1' : '玩家一（甲）', p1.score >= p2.score);
    drawPlayerCol(370, p2, isEn ? 'PLAYER 2' : '玩家二（乙）', p2.score >= p1.score);

    roundRectPath(ctx, 42, 736, W - 84, 140, 16);
    ctx.fillStyle = 'rgba(245, 206, 116, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 206, 116, 0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#fde6a8';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText(isEn ? 'DESTINY VERDICT' : '封神榜双人毒舌判词', W / 2, 752);

    ctx.fillStyle = '#fff8ea';
    ctx.font = '800 20px ' + fontStack;
    var vLines = wrapLines(ctx, verdict, W - 140, 3, isEn);
    for (var vi = 0; vi < vLines.length; vi++) {
      ctx.fillText(vLines[vi], W / 2, 782 + vi * 28);
    }

    ctx.fillStyle = 'rgba(246, 239, 226, 0.72)';
    ctx.font = '800 15px ' + fontStack;
    ctx.fillText(isEn ? 'Defy Fate: 3 Draws to Legend · Same Cards, Two Destinies' : '《逆天改命：开局三抽定百年》· 同卡池对决，一局定输赢', W / 2, 902);

    try { return canvas.toDataURL('image/png'); } catch (e) { return ''; }
  }

  global.LifePoster = {
    renderSinglePoster: renderSinglePoster,
    renderDynastyCard: renderDynastyCard,
    renderDuelPoster: renderDuelPoster
  };
})(window);

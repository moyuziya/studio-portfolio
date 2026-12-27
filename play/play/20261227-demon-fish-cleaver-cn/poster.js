/* Cleaver vs. Demon Fish 3:4 Peak-Moment Scorecard Poster (900x1200)
 * Pure ES5 classic script, zero shadowBlur, zero unsupported mobile blend modes, zero external URLs.
 * Identical source for cn/ and en/ - loads 100% of text from window.DFCLocale.
 */
(function (root) {
  'use strict';

  var W = 900;
  var H = 1200;
  var cachedCanvas = null;

  function ensureCanvas() {
    if (!cachedCanvas) {
      cachedCanvas = document.createElement('canvas');
      cachedCanvas.width = W;
      cachedCanvas.height = H;
    }
    return cachedCanvas;
  }

  function roundRect(ctx, x, y, w, h, r) {
    var rad = Math.min(r, w * 0.5, h * 0.5);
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

  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    var str = String(text || '');
    var isEn = (root.DFCLocale && root.DFCLocale.LANG === 'en');
    var units = isEn ? str.split(/\s+/) : str.split('');
    var line = '';
    var lines = [];
    var i;
    for (i = 0; i < units.length; i++) {
      var candidate = isEn ? (line ? (line + ' ' + units[i]) : units[i]) : (line + units[i]);
      if (ctx.measureText(candidate).width > maxW && line) {
        lines.push(line);
        line = units[i];
        if (lines.length >= maxLines - 1) break;
      } else {
        line = candidate;
      }
    }
    if (line && lines.length < maxLines) lines.push(line);
    for (i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], x, y + i * lineH);
    }
  }

  function drawCornerOrnament(ctx, x, y, sx, sy) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.strokeStyle = '#e7b455';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 34);
    ctx.lineTo(0, 0);
    ctx.lineTo(34, 0);
    ctx.moveTo(8, 22);
    ctx.lineTo(8, 8);
    ctx.lineTo(22, 8);
    ctx.stroke();
    ctx.fillStyle = '#d1452b';
    ctx.fillRect(10, 10, 6, 6);
    ctx.restore();
  }

  function drawLantern(ctx, cx, cy, r) {
    ctx.save();
    ctx.strokeStyle = '#e7b455';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - r - 18);
    ctx.lineTo(cx, cy - r);
    ctx.stroke();

    var grad = ctx.createRadialGradient(cx, cy - 3, 2, cx, cy, r * 1.15);
    grad.addColorStop(0, '#ffdfa0');
    grad.addColorStop(0.55, '#e04f2f');
    grad.addColorStop(1, '#7c1a12');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.92, r, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(242,188,82,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 0.48, r * 0.96, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#2d180e';
    ctx.fillRect(cx - r * 0.45, cy - r - 3, r * 0.9, 6);
    ctx.fillRect(cx - r * 0.4, cy + r - 3, r * 0.8, 6);
    ctx.restore();
  }

  function resolveRankKey(summary) {
    if (!summary) return 'ZERO';
    if (summary.tamed) return 'TAMED';
    var score = Number(summary.score || 0);
    if (score <= 0) return 'ZERO';
    var r = String(summary.rank || '').toUpperCase();
    if (r === 'ZERO' || r === 'C' || r === 'B' || r === 'A' || r === 'S' || r === 'SS' || r === 'TAMED') {
      return r;
    }
    if (score >= 4200) return 'SS';
    if (score >= 2800) return 'S';
    if (score >= 1800) return 'A';
    if (score >= 900) return 'B';
    return 'C';
  }

  function getFontFamily() {
    var isEn = (root.DFCLocale && root.DFCLocale.LANG === 'en');
    if (isEn) {
      return '"SF Pro Display","Helvetica Neue",Arial,sans-serif';
    }
    return '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
  }

  function renderPoster(opts) {
    opts = opts || {};
    var loc = root.DFCLocale || {};
    var pText = loc.POSTER || {};
    var verdicts = loc.POSTER_VERDICTS || {};
    var summary = opts.summary || { score: 0, chops: 0, feverPieces: 0, rank: 'ZERO', tamed: false };
    var snapshot = opts.snapshotCanvas || null;
    var rankKey = resolveRankKey(summary);
    var verdict = verdicts[rankKey] || { rank: rankKey, title: rankKey, roast: '' };
    var isTamed = !!summary.tamed || rankKey === 'TAMED';
    var fontFam = getFontFamily();

    var canvas = ensureCanvas();
    var ctx = canvas.getContext('2d');
    if (!ctx) return '';

    /* Lacquer wood backdrop */
    var bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#2a150c');
    bg.addColorStop(0.45, '#1d0f08');
    bg.addColorStop(1, '#120905');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* Subtle warm wood stripe texture */
    ctx.fillStyle = 'rgba(242,188,82,0.025)';
    var sy;
    for (sy = 0; sy < H; sy += 26) {
      ctx.fillRect(0, sy, W, 2);
    }

    /* Outer brass lacquer frame */
    roundRect(ctx, 28, 28, W - 56, H - 56, 26);
    ctx.strokeStyle = '#d9a444';
    ctx.lineWidth = 4;
    ctx.stroke();
    roundRect(ctx, 42, 42, W - 84, H - 84, 18);
    ctx.strokeStyle = 'rgba(209,69,43,0.65)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawCornerOrnament(ctx, 52, 52, 1, 1);
    drawCornerOrnament(ctx, W - 52, 52, -1, 1);
    drawCornerOrnament(ctx, 52, H - 52, 1, -1);
    drawCornerOrnament(ctx, W - 52, H - 52, -1, -1);

    /* Header lanterns + Title */
    drawLantern(ctx, 118, 122, 26);
    drawLantern(ctx, W - 118, 122, 26);

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff2d6';
    ctx.font = '800 42px ' + fontFam;
    ctx.fillText(pText.brand || loc.TITLE || 'Cleaver vs. Demon Fish', W * 0.5, 112);

    /* Mode / UTC+8 Date Pill */
    var dateKey = summary.dailyDateKey || '';
    if (!dateKey && root.DFCSim && typeof root.DFCSim.getDailyDateKey === 'function') {
      dateKey = root.DFCSim.getDailyDateKey();
    }
    var subTag = '';
    if (opts.modeLabel) {
      subTag = opts.modeLabel + (dateKey ? ('  |  #' + dateKey) : '');
    } else if (dateKey) {
      subTag = (pText.dateLabel || 'DATE') + '  #' + dateKey;
    }
    ctx.font = '700 21px ' + fontFam;
    var tagW = Math.min(620, Math.max(260, ctx.measureText(subTag).width + 44));
    roundRect(ctx, W * 0.5 - tagW * 0.5, 146, tagW, 38, 19);
    ctx.fillStyle = 'rgba(209,69,43,0.28)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(242,188,82,0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#f2bc52';
    ctx.fillText(subTag, W * 0.5, 166);

    /* Live 3D Board Snapshot Window */
    var imgX = 72;
    var imgY = 208;
    var imgW = W - 144;
    var imgH = 490;
    ctx.save();
    roundRect(ctx, imgX, imgY, imgW, imgH, 20);
    ctx.clip();
    ctx.fillStyle = '#18110c';
    ctx.fillRect(imgX, imgY, imgW, imgH);
    if (snapshot && snapshot.width > 0 && snapshot.height > 0) {
      var sr = snapshot.width / snapshot.height;
      var dr = imgW / imgH;
      var sx = 0;
      var syc = 0;
      var sw = snapshot.width;
      var sh = snapshot.height;
      if (sr > dr) {
        sw = snapshot.height * dr;
        sx = (snapshot.width - sw) * 0.5;
      } else {
        sh = snapshot.width / dr;
        syc = Math.max(0, (snapshot.height - sh) * 0.56);
      }
      try {
        ctx.drawImage(snapshot, sx, syc, sw, sh, imgX, imgY, imgW, imgH);
      } catch (e) {}
    } else {
      var ph = ctx.createRadialGradient(W * 0.5, imgY + imgH * 0.5, 20, W * 0.5, imgY + imgH * 0.5, 360);
      ph.addColorStop(0, '#5d341c');
      ph.addColorStop(1, '#1a0e08');
      ctx.fillStyle = ph;
      ctx.fillRect(imgX, imgY, imgW, imgH);
    }
    /* Subtle top edge vignette so seal stamp pops cleanly without obscuring fish face */
    var vigTop = ctx.createLinearGradient(0, imgY, 0, imgY + 90);
    vigTop.addColorStop(0, 'rgba(18,9,5,0.42)');
    vigTop.addColorStop(1, 'rgba(18,9,5,0)');
    ctx.fillStyle = vigTop;
    ctx.fillRect(imgX, imgY, imgW, 90);
    /* Bottom warm vignette inside snapshot */
    var vig = ctx.createLinearGradient(0, imgY + imgH - 140, 0, imgY + imgH);
    vig.addColorStop(0, 'rgba(18,9,5,0)');
    vig.addColorStop(1, 'rgba(18,9,5,0.86)');
    ctx.fillStyle = vig;
    ctx.fillRect(imgX, imgY + imgH - 140, imgW, 140);
    ctx.restore();

    /* Gold border around snapshot */
    roundRect(ctx, imgX, imgY, imgW, imgH, 20);
    ctx.strokeStyle = '#f2bc52';
    ctx.lineWidth = 3;
    ctx.stroke();

    /* Subject / Fish label inside snapshot lower-left */
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f2bc52';
    ctx.font = '700 20px ' + fontFam;
    ctx.fillText(pText.stageLabel || 'SUBJECT', imgX + 26, imgY + imgH - 72);
    ctx.fillStyle = '#fff5e1';
    ctx.font = '900 32px ' + fontFam;
    ctx.fillText(opts.stageLabel || summary.stageId || '-', imgX + 26, imgY + imgH - 36);

    /* Score readout bottom-right inside snapshot */
    ctx.textAlign = 'right';
    ctx.fillStyle = '#e8c88c';
    ctx.font = '700 20px ' + fontFam;
    ctx.fillText((loc.HUD && loc.HUD.score) || 'SCORE', imgX + imgW - 26, imgY + imgH - 72);
    ctx.fillStyle = '#ffda78';
    ctx.font = '900 38px ' + fontFam;
    ctx.fillText(String(Math.round(summary.score || 0)), imgX + imgW - 26, imgY + imgH - 35);

    /* Cinnabar / Jade Seal Stamp overlapping top-right of snapshot */
    ctx.save();
    ctx.translate(imgX + imgW - 88, imgY + 80);
    ctx.rotate(-0.14);
    roundRect(ctx, -64, -64, 128, 128, 16);
    ctx.fillStyle = isTamed ? '#1f6f66' : '#b82e20';
    ctx.fill();
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 4;
    ctx.stroke();
    roundRect(ctx, -56, -56, 112, 112, 12);
    ctx.strokeStyle = 'rgba(255,235,190,0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fff5df';
    ctx.font = (String(verdict.rank).length > 2 ? '900 30px ' : '900 50px ') + fontFam;
    ctx.fillText(String(verdict.rank || rankKey), 0, -10);
    ctx.font = '700 15px ' + fontFam;
    ctx.fillStyle = '#ffe5ab';
    ctx.fillText(isTamed ? (pText.stampTamed || 'TAMED') : (pText.stampBlade || 'STAMP'), 0, 32);
    ctx.restore();

    /* 3-Column Metrics Strip */
    var statY = 724;
    var statH = 116;
    var gap = 18;
    var cardW = (imgW - gap * 2) / 3;
    var metrics = [
      { label: pText.chopLabel || 'CHOPS', val: String(summary.chops || 0) },
      { label: pText.sliceLabel || 'SLICES', val: String(summary.feverPieces || 0) },
      { label: pText.tameLabel || 'TAMED', val: String(opts.tamedTotal || 0) + ' / 12' }
    ];
    var mi;
    for (mi = 0; mi < 3; mi++) {
      var mx = imgX + mi * (cardW + gap);
      roundRect(ctx, mx, statY, cardW, statH, 16);
      ctx.fillStyle = 'rgba(242,188,82,0.09)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(242,188,82,0.34)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#e5cba0';
      ctx.font = '700 19px ' + fontFam;
      ctx.fillText(metrics[mi].label, mx + cardW * 0.5, statY + 34);
      ctx.fillStyle = '#fff3dc';
      ctx.font = '900 38px ' + fontFam;
      ctx.fillText(metrics[mi].val, mx + cardW * 0.5, statY + 78);
    }

    /* Fish Verdict Parchment Panel */
    var vY = 868;
    var vH = 200;
    roundRect(ctx, imgX, vY, imgW, vH, 18);
    var parch = ctx.createLinearGradient(0, vY, 0, vY + vH);
    parch.addColorStop(0, '#f8ebd0');
    parch.addColorStop(1, '#ead2a4');
    ctx.fillStyle = parch;
    ctx.fill();
    ctx.strokeStyle = isTamed ? '#2d8278' : '#b83d25';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = isTamed ? '#1f6f66' : '#a82d1c';
    ctx.font = '800 20px ' + fontFam;
    ctx.fillText(pText.verdictLabel || 'FISH VERDICT', imgX + 28, vY + 36);

    ctx.fillStyle = '#2d160b';
    ctx.font = '900 32px ' + fontFam;
    ctx.fillText(String(verdict.title || rankKey), imgX + 28, vY + 76);

    ctx.fillStyle = '#4e2c1a';
    ctx.font = '700 23px ' + fontFam;
    wrapText(ctx, String(verdict.roast || ''), imgX + 28, vY + 124, imgW - 56, 32, 2);

    /* Footer */
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f2bc52';
    ctx.font = '800 22px ' + fontFam;
    ctx.fillText(pText.footerNote || '', W * 0.5, 1110);

    ctx.fillStyle = 'rgba(232,205,160,0.72)';
    ctx.font = '600 18px ' + fontFam;
    ctx.fillText(pText.saveHint || '', W * 0.5, 1144);

    try {
      return canvas.toDataURL('image/jpeg', 0.88);
    } catch (e) {
      return '';
    }
  }

  root.DFCPoster = {
    WIDTH: W,
    HEIGHT: H,
    render: renderPoster
  };
})(window);

/**
 * 墨羽AI工作室 · 企业级 AI 原生转型馆
 * Dual-Plane X-Ray Interactive Cinema Theater Engine (`solutions-theater.js`)
 *
 * Exposes `window.YumoSolutions.Theater = {
 *   init, open, close, destroy, refreshLang, seekToStep, seekToMs, seekToFinale,
 *   getTotalDurationMs, setRateMode, toggleAudio, getState
 * }`
 *
 * - Classic IIFE (zero ES import/export, works on GitHub Pages, file://, and Node vm)
 * - 8 Bespoke Domain Stage Renderers (Left 62%)
 * - 4-Layer Engine X-Ray + Live Scrolling Terminal + DeepSeek-Flash Real-Time Odometer (Right 38%)
 * - 60fps rAF Cinema Timeline Player with Chapter Markers, Speed, Keyboard & Opt-in Web Audio SFX
 * - Grand Finale ROI & Accuracy Receipt Overlay with Interactive Boss Volume Slider & Dynamic Period Math
 * - Deterministic ?capture=1 Full-Bleed Mode & seekToMs(ms) for 100%-exact MP4 frame capture
 * - Pure inline SVG micro-icons (zero raw system emoji), strictly OKLCH palette, no pure black/white hex,
 *   no clipped-text gradients, no catch-all transitions, full prefers-reduced-motion, XSS-safe escaping.
 */
(function (root) {
  "use strict";

  var NS = (root.YumoSolutions = root.YumoSolutions || {});

  /* --------------------------------------------------------------------------
   * 1. Inline 14x14 Monochrome / Tinted SVG Micro-Icons (Zero Raw Emoji)
   * -------------------------------------------------------------------------- */
  var ICONS = {
    human:
      '<circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    bolt:
      '<path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z"/>',
    brain:
      '<path d="M9.5 4a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 5 15a3.5 3.5 0 0 0 4.5 4.8V4z"/><path d="M14.5 4a3.5 3.5 0 0 1 3.4 4.3A3.5 3.5 0 0 1 19 15a3.5 3.5 0 0 1-4.5 4.8V4z"/><path d="M9.5 9.5h5M9.5 14.5h5"/>',
    intercept:
      '<polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><line x1="12" y1="8" x2="12" y2="12.5"/><circle cx="12" cy="16" r="0.9" fill="currentColor"/>',
    shield:
      '<path d="M12 2.5l7.5 3v6.2c0 4.6-3.2 8.4-7.5 9.8-4.3-1.4-7.5-5.2-7.5-9.8V5.5L12 2.5z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
    action:
      '<circle cx="12" cy="12" r="2.2"/><path d="M7.5 7.5a6.4 6.4 0 0 0 0 9"/><path d="M16.5 7.5a6.4 6.4 0 0 1 0 9"/><path d="M4.5 4.5a10.6 10.6 0 0 0 0 15"/><path d="M19.5 4.5a10.6 10.6 0 0 1 0 15"/>',
    check:
      '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.2l2.4 2.4 4.8-5.1"/>',
    pointer:
      '<path d="M5 3l13 7.5-5.8 1.7-2.2 5.8L5 3z"/><path d="M12.5 12.5L18 18"/>',
    play:
      '<polygon points="7 4.5 19.5 12 7 19.5 7 4.5" fill="currentColor" stroke="none"/>',
    pause:
      '<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
    prev:
      '<rect x="5" y="5" width="2.2" height="14" rx="0.8" fill="currentColor" stroke="none"/><polygon points="18.5 5 9 12 18.5 19 18.5 5" fill="currentColor" stroke="none"/>',
    next:
      '<rect x="16.8" y="5" width="2.2" height="14" rx="0.8" fill="currentColor" stroke="none"/><polygon points="5.5 5 15 12 5.5 19 5.5 5" fill="currentColor" stroke="none"/>',
    replay:
      '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"/><polyline points="4 4 4 8.7 8.7 8.7"/>',
    mute:
      '<polygon points="4 9 8.5 9 13 5 13 19 8.5 15 4 15 4 9"/><line x1="16.5" y1="9.5" x2="21" y2="14.5"/><line x1="21" y1="9.5" x2="16.5" y2="14.5"/>',
    sound:
      '<polygon points="4 9 8.5 9 13 5 13 19 8.5 15 4 15 4 9"/><path d="M16.5 9a4.5 4.5 0 0 1 0 6"/><path d="M19.2 6.5a8 8 0 0 1 0 11"/>',
    chart:
      '<rect x="4" y="13" width="3.5" height="7" rx="0.8"/><rect x="10.25" y="8.5" width="3.5" height="11.5" rx="0.8"/><rect x="16.5" y="4" width="3.5" height="16" rx="0.8"/>',
    close:
      '<line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/>',
    arrowRight:
      '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="13 6 19 12 13 18"/>',
    chevLeft:
      '<polyline points="15 18 9 12 15 6"/>',
    chevRight:
      '<polyline points="9 18 15 12 9 6"/>',
    link:
      '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    plus:
      '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    diamond:
      '<polygon points="12 3 21 12 12 21 3 12 12 3"/>',
    doc:
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8.5" y1="13" x2="15.5" y2="13"/><line x1="8.5" y1="17" x2="13" y2="17"/>'
  };

  function iconSvg(name, size) {
    var s = size || 14;
    var body = ICONS[name] || ICONS.bolt;
    return (
      '<svg class="th-ico" width="' +
      s +
      '" height="' +
      s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  /* --------------------------------------------------------------------------
   * 2. Utilities, Dynamic Period Inference & Safe Helpers
   * -------------------------------------------------------------------------- */
  var DEFAULT_RATES = {
    off_peak: {
      id: "off_peak",
      label_zh: "空闲最低价（50%折扣）",
      label_en: "Off-Peak Floor (-50%)",
      short_zh: "空闲最低价",
      short_en: "Off-Peak",
      spec: "¥0.02 / ¥1 / ¥4",
      hit_per_m: 0.02,
      miss_per_m: 1.0,
      out_per_m: 4.0
    },
    peak: {
      id: "peak",
      label_zh: "工作日高峰价",
      label_en: "Peak Hours",
      short_zh: "工作日高峰价",
      short_en: "Peak Rate",
      spec: "¥0.04 / ¥2 / ¥8",
      hit_per_m: 0.04,
      miss_per_m: 2.0,
      out_per_m: 8.0
    }
  };

  var SPEEDS = [0.75, 1, 1.5, 2];
  var RATE_STORAGE_KEY = "yumo_solutions_rate_v2";

  function readStoredRateMode() {
    try {
      if (root.localStorage) {
        var saved = root.localStorage.getItem(RATE_STORAGE_KEY);
        if (saved === "peak" || saved === "off_peak") return saved;
      }
    } catch (_) {
      /* ignore */
    }
    return "off_peak";
  }

  function saveStoredRateMode(mode) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(RATE_STORAGE_KEY, mode === "peak" ? "peak" : "off_peak");
      }
    } catch (_) {
      /* ignore */
    }
  }

  function esc(val) {
    if (val === null || val === undefined) return "";
    return String(val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escNoOrphan(val) {
    var safe = esc(val);
    return safe.replace(
      /(?:¥[\d,]+(?:\.\d+)?(?:万|萬)?(?:\/(?:年|月|日|周|週|季|yr|mo|wk|day))?|\d+(?:\.\d+)?\s*(?:万|萬)(?:\/年)?)/g,
      function (m) {
        return '<span class="th-nowrap">' + m + "</span>";
      }
    );
  }

  function clamp(n, min, max) {
    return n < min ? min : n > max ? max : n;
  }

  function getLang() {
    try {
      if (NS.I18N && typeof NS.I18N.getLang === "function") {
        return NS.I18N.getLang() || "zh-Hans";
      }
    } catch (_) {
      /* ignore */
    }
    return "zh-Hans";
  }

  function isNonZh() {
    var l = getLang();
    return l !== "zh-Hans" && l !== "zh-Hant";
  }

  function isZhHant() {
    return getLang() === "zh-Hant";
  }

  function isCaptureMode() {
    try {
      var s = root.location && root.location.search ? String(root.location.search) : "";
      return /(?:^|[?&])capture=1(?:&|$)/.test(s);
    } catch (_) {
      return false;
    }
  }

  function tr(key, fallbackZh, fallbackEn) {
    try {
      if (NS.I18N && typeof NS.I18N.t === "function") {
        var val = NS.I18N.t(key);
        if (val && val !== key) return val;
      }
    } catch (_) {
      /* ignore */
    }
    return isNonZh() ? fallbackEn || fallbackZh || key : fallbackZh || key;
  }

  function trVars(key, vars, fallbackZh, fallbackEn) {
    try {
      if (NS.I18N && typeof NS.I18N.t === "function") {
        var val = NS.I18N.t(key, vars);
        if (val && val !== key) return val;
      }
    } catch (_) {
      /* ignore */
    }
    var tpl = isNonZh() ? fallbackEn || fallbackZh || key : fallbackZh || key;
    if (vars && typeof vars === "object") {
      Object.keys(vars).forEach(function (k) {
        tpl = tpl.replace(new RegExp("\\{" + k + "\\}", "g"), function () {
          return String(vars[k]);
        });
      });
    }
    return tpl;
  }

  function stripDecor(str) {
    return String(str || "")
      .replace(/^[\s+\u21bb\u2192\u2190\u2713]+/, "")
      .replace(/[\s\u2192\u2190]+$/, "");
  }

  function getLangPack(lang) {
    var l = lang || getLang();
    return (NS.I18N_MODULES && NS.I18N_MODULES[l]) || null;
  }

  function hasTheaterPack(modId, lang) {
    var l = lang || getLang();
    if (l === "zh-Hans") return false;
    var pack = getLangPack(l);
    return !!(pack && pack.theaters && modId && pack.theaters[modId]);
  }

  function getLocalizedUnit(unitStr) {
    var raw = String(unitStr || "单/天");
    var lang = getLang();
    if (lang === "zh-Hans") return raw;
    var core = getCore();
    if (core && typeof core.getLocalizedUnit === "function") {
      try {
        var u = core.getLocalizedUnit(raw, lang);
        if (u) return u;
      } catch (_) {
        /* fallback below */
      }
    }
    var pack = getLangPack(lang);
    if (pack && pack.units && pack.units[raw]) {
      return pack.units[raw];
    }
    return raw;
  }

  function getLocalizedCard(mod) {
    if (!mod) return { name: "", pain: "", capability: "", customization: "", hook: "", accuracy: "" };
    var lang = getLang();
    var core = getCore();
    if (core && typeof core.getLocalizedModule === "function") {
      try {
        var loc = core.getLocalizedModule(mod, lang);
        if (loc && loc.name) return loc;
      } catch (_) {
        /* fallback below */
      }
    }
    var pack = getLangPack(lang);
    var c = pack && pack.cards && pack.cards[mod.id];
    var nonZh = isNonZh();
    return {
      name: (c && c.n) || (nonZh ? mod.en_name || mod.name : mod.name),
      pain: (c && c.p) || (nonZh ? mod.en_tagline || "" : ""),
      capability: (c && c.c) || "",
      customization: (c && c.u) || "",
      hook: (c && c.h) || (nonZh ? mod.en_tagline || mod.stage_type : mod.hook_badge || mod.value_type),
      accuracy: (c && c.a) || mod.accuracy_proof || ""
    };
  }

  function getLocalizedModView(rawMod) {
    if (!rawMod) return null;
    var lang = getLang();
    var card = getLocalizedCard(rawMod);
    var pack = lang !== "zh-Hans" ? getLangPack(lang) : null;
    var thPack = pack && pack.theaters && pack.theaters[rawMod.id] ? pack.theaters[rawMod.id] : null;
    var sd = rawMod.stage_data || {};
    var nextSd = {
      app_title: (thPack && thPack.app) || sd.app_title,
      doc_id: sd.doc_id,
      header_pills:
        thPack && Array.isArray(thPack.pills) && thPack.pills.length
          ? thPack.pills.slice()
          : Array.isArray(sd.header_pills)
          ? sd.header_pills.slice()
          : [],
      rows: [],
      highlight_box: sd.highlight_box ? Object.assign({}, sd.highlight_box) : null,
      verdict_banner: (thPack && thPack.vd) || sd.verdict_banner || ""
    };
    if (thPack && thPack.hb) {
      var hbSrc = sd.highlight_box || {};
      nextSd.highlight_box = {
        title: thPack.hb.t || hbSrc.title || "",
        before_label: thPack.hb.bl || hbSrc.before_label || "",
        before_text: thPack.hb.bt || hbSrc.before_text || "",
        after_label: thPack.hb.al || hbSrc.after_label || "",
        after_text: thPack.hb.at || hbSrc.after_text || ""
      };
    }
    var srcRows = Array.isArray(sd.rows) ? sd.rows : [];
    for (var r = 0; r < srcRows.length; r++) {
      var row = srcRows[r];
      var ov = thPack && thPack.rows && row && row.id ? thPack.rows[row.id] : null;
      if (Array.isArray(ov)) {
        nextSd.rows.push(
          Object.assign({}, row, {
            col1: ov[0] !== undefined ? ov[0] : row.col1,
            col2: ov[1] !== undefined ? ov[1] : row.col2,
            col3: ov[2] !== undefined ? ov[2] : row.col3,
            amount: ov[3] !== undefined ? ov[3] : row.amount
          })
        );
      } else if (ov && typeof ov === "object") {
        nextSd.rows.push(Object.assign({}, row, ov));
      } else {
        nextSd.rows.push(Object.assign({}, row));
      }
    }
    var srcSteps = Array.isArray(rawMod.steps) ? rawMod.steps : [];
    var nextSteps = [];
    for (var s = 0; s < srcSteps.length; s++) {
      var st = srcSteps[s];
      var stOv = thPack && Array.isArray(thPack.steps) ? thPack.steps[s] : null;
      if (stOv && typeof stOv === "object") {
        nextSteps.push(
          Object.assign({}, st, {
            title: stOv.t || st.title,
            subtitle: stOv.s || st.subtitle,
            catch_title: stOv.cb || st.catch_title,
            catch_detail: stOv.cd || st.catch_detail
          })
        );
      } else {
        nextSteps.push(Object.assign({}, st));
      }
    }
    return Object.assign({}, rawMod, {
      display_name: card.name || (isNonZh() ? rawMod.en_name : rawMod.name),
      display_hook: card.hook || (isNonZh() ? rawMod.en_tagline : rawMod.hook_badge),
      accuracy_proof: card.accuracy || rawMod.accuracy_proof || "",
      case_title: (thPack && thPack.ct) || rawMod.case_title,
      human_touch_summary: (thPack && thPack.ht) || rawMod.human_touch_summary,
      stage_data: nextSd,
      steps: nextSteps,
      _hasTheaterPack: !!thPack
    });
  }

  function prefersReducedMotion() {
    try {
      return !!(
        root.matchMedia &&
        root.matchMedia("(prefers-reduced-motion: reduce)").matches
      );
    } catch (_) {
      return false;
    }
  }

  function getCore() {
    return NS.Core || null;
  }

  function inferPeriodSpec(volumeUnit) {
    var u = String(volumeUnit || "");
    if (u.indexOf("/月") !== -1 || u.indexOf("每月") !== -1 || u.indexOf("月") !== -1) {
      return {
        periodKey: "month",
        periodsPerYear: 12,
        compareLabelZh: "每月运行成本对比（AI 每月费 vs 原预计每月成本）",
        compareLabelHant: "每月運行成本對比（AI 每月費 vs 原預計每月成本）",
        compareLabelEn: "Monthly Cost (AI vs Manual)",
        sliderLabelKey: "th_finale_vol_label_month",
        sliderLabelZh: "拖动模拟贵司月均业务量：",
        sliderLabelHant: "拖曳模擬貴司月均業務量：",
        sliderLabelEn: "Simulate Monthly Volume:",
        basisNoteZh: "按 12 个月/年测算",
        basisNoteHant: "按 12 個月/年測算",
        basisNoteEn: "Based on 12 months/yr"
      };
    }
    if (u.indexOf("/周") !== -1 || u.indexOf("每周") !== -1 || u.indexOf("周") !== -1 || u.indexOf("週") !== -1) {
      return {
        periodKey: "week",
        periodsPerYear: 52,
        compareLabelZh: "每周运行成本对比（AI 每周费 vs 原预计每周成本）",
        compareLabelHant: "每週運行成本對比（AI 每週費 vs 原預計每週成本）",
        compareLabelEn: "Weekly Cost (AI vs Manual)",
        sliderLabelKey: "th_finale_vol_label_week",
        sliderLabelZh: "拖动模拟贵司周均业务量：",
        sliderLabelHant: "拖曳模擬貴司週均業務量：",
        sliderLabelEn: "Simulate Weekly Volume:",
        basisNoteZh: "按 52 周/年测算",
        basisNoteHant: "按 52 週/年測算",
        basisNoteEn: "Based on 52 weeks/yr"
      };
    }
    if (u.indexOf("/季") !== -1 || u.indexOf("每季") !== -1 || u.indexOf("季") !== -1) {
      return {
        periodKey: "quarter",
        periodsPerYear: 4,
        compareLabelZh: "每季运行成本对比（AI 每季费 vs 原预计每季成本）",
        compareLabelHant: "每季運行成本對比（AI 每季費 vs 原預計每季成本）",
        compareLabelEn: "Quarterly Cost (AI vs Manual)",
        sliderLabelKey: "th_finale_vol_label_quarter",
        sliderLabelZh: "拖动模拟贵司季均业务量：",
        sliderLabelHant: "拖曳模擬貴司季均業務量：",
        sliderLabelEn: "Simulate Quarterly Volume:",
        basisNoteZh: "按 4 季度/年测算",
        basisNoteHant: "按 4 季度/年測算",
        basisNoteEn: "Based on 4 quarters/yr"
      };
    }
    return {
      periodKey: "day",
      periodsPerYear: 250,
      compareLabelZh: "每日运行成本对比（AI 每日费 vs 原预计每日成本）",
      compareLabelHant: "每日運行成本對比（AI 每日費 vs 原預計每日成本）",
      compareLabelEn: "Daily Cost (AI vs Manual)",
      sliderLabelKey: "th_finale_vol_label_day",
      sliderLabelZh: "拖动模拟贵司日均业务量：",
      sliderLabelHant: "拖曳模擬貴司日均業務量：",
      sliderLabelEn: "Simulate Daily Volume:",
      basisNoteZh: "按 250 工作日/年测算",
      basisNoteHant: "按 250 工作日/年測算",
      basisNoteEn: "Based on 250 working days/yr"
    };
  }

  function calcTokenCost(hit, miss, out, rateMode) {
    var core = getCore();
    if (core && typeof core.calcTokenCostRMB === "function") {
      return core.calcTokenCostRMB(hit, miss, out, rateMode);
    }
    var r = DEFAULT_RATES[rateMode === "peak" ? "peak" : "off_peak"];
    var cost =
      (Math.max(0, Number(hit) || 0) / 1e6) * r.hit_per_m +
      (Math.max(0, Number(miss) || 0) / 1e6) * r.miss_per_m +
      (Math.max(0, Number(out) || 0) / 1e6) * r.out_per_m;
    return isFinite(cost) && cost >= 0 ? cost : 0;
  }

  function fmtRmb(val) {
    var lang = getLang();
    var core = getCore();
    if (core && typeof core.fmtRmbExact === "function") {
      return core.fmtRmbExact(val, lang);
    }
    var n = Number(val) || 0;
    if (!isFinite(n) || n <= 0) return "¥0.0000";
    if (n < 0.01) return "¥" + n.toFixed(4);
    if (n < 1) return "¥" + n.toFixed(3);
    if (n < 100) return "¥" + n.toFixed(2);
    var rounded = Math.round(n);
    if (isNonZh()) {
      return "¥" + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    if (rounded < 10000) {
      return "¥" + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    var unit = lang === "zh-Hant" ? "萬" : "万";
    return "¥" + Number((n / 10000).toFixed(2)) + unit;
  }

  function fmtInt(n) {
    var v = Math.round(Number(n) || 0);
    return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  function fmtTimecode(ms) {
    var totalSec = Math.max(0, ms / 1000);
    var m = Math.floor(totalSec / 60);
    var s = Math.floor(totalSec % 60);
    var tenths = Math.floor((totalSec * 10) % 10);
    return (
      (m < 10 ? "0" : "") +
      m +
      ":" +
      (s < 10 ? "0" : "") +
      s +
      "." +
      tenths
    );
  }

  function fmtLogTimestamp(ms) {
    var totalSec = Math.max(0, ms / 1000);
    var s = Math.floor(totalSec);
    var rem = Math.floor(ms % 1000);
    var padS = s < 10 ? "0" + s : String(s);
    var padMs = rem < 10 ? "00" + rem : rem < 100 ? "0" + rem : String(rem);
    return "+00:" + padS + "." + padMs;
  }

  function normalizeModule(raw, fallbackId) {
    if (!raw) return null;
    var meta = raw.module_meta || {
      id: raw.id || fallbackId || "M01",
      name: raw.name || raw.case_title || raw.id || "AI Module",
      family: raw.family || "F1",
      value_type: raw.value_type || "提效降本",
      setup_min: raw.setup_min || 18000,
      setup_max: raw.setup_max || 38000,
      mrr_min: raw.mrr_min || 2000,
      mrr_max: raw.mrr_max || 4000,
      delivery_days: raw.delivery_days || "5–10天"
    };
    var baseline = raw.baseline || {
      volume_unit: "单/天",
      default_daily_volume: 30,
      min_daily_volume: 5,
      max_daily_volume: 200,
      manual_minutes_per_run: 12,
      ai_seconds_per_run: 8,
      hourly_labor_rmb: 85,
      legacy_saas_annual_rmb: 0,
      annual_risk_loss_rmb: 45000
    };
    var steps = Array.isArray(raw.steps) && raw.steps.length ? raw.steps : [];
    var stageData = raw.stage_data || {
      app_title: meta.name,
      doc_id: (raw.id || "MOD") + "-2026-LIVE",
      header_pills: [],
      rows: [],
      highlight_box: null,
      verdict_banner: raw.accuracy_proof || ""
    };
    return {
      id: raw.id || meta.id || fallbackId,
      name: raw.name || meta.name,
      en_name: raw.en_name || raw.name || meta.name,
      en_tagline: raw.en_tagline || raw.hook_badge || "",
      family: raw.family || meta.family || "F1",
      value_type: raw.value_type || meta.value_type || "",
      stage_type: raw.stage_type || "finance-xray",
      featured: !!raw.featured,
      hook_badge: raw.hook_badge || "",
      case_title: raw.case_title || raw.name || meta.name,
      human_touch_summary: raw.human_touch_summary || "",
      accuracy_proof: raw.accuracy_proof || "",
      baseline: baseline,
      stage_data: stageData,
      steps: steps,
      module_meta: meta
    };
  }

  function resolveModule(moduleId) {
    var core = getCore();
    var raw = null;
    if (core && typeof core.getModuleById === "function") {
      raw = core.getModuleById(moduleId);
    }
    if (!raw && core && typeof core.getAllModules === "function") {
      var list = core.getAllModules();
      for (var i = 0; i < list.length; i++) {
        if (list[i] && list[i].id === moduleId) {
          raw = list[i];
          break;
        }
      }
    }
    if (!raw && NS.SCENARIOS_A && NS.SCENARIOS_A[moduleId]) {
      raw = NS.SCENARIOS_A[moduleId];
    }
    if (!raw && NS.SCENARIOS_B && NS.SCENARIOS_B[moduleId]) {
      raw = NS.SCENARIOS_B[moduleId];
    }
    return normalizeModule(raw, moduleId);
  }

  function calcEconomics(mod, dailyVolume, rateMode) {
    var lang = getLang();
    var pSpec = inferPeriodSpec(mod && mod.baseline && mod.baseline.volume_unit);
    var core = getCore();
    if (core && typeof core.calcScenarioEconomics === "function") {
      try {
        var res = core.calcScenarioEconomics(mod, {
          dailyVolume: dailyVolume,
          rateMode: rateMode,
          workingDays: 250,
          lang: lang
        });
        if (res && isFinite(res.aiCostPerRun)) {
          if (!isFinite(res.aiCostPerPeriod)) {
            res.aiCostPerPeriod = res.aiCostPerRun * Math.max(1, Number(dailyVolume) || 1);
          }
          if (!isFinite(res.manualCostPerPeriod)) {
            res.manualCostPerPeriod = res.manualCostPerRun * Math.max(1, Number(dailyVolume) || 1);
          }
          if (!res.periodsPerYear) res.periodsPerYear = pSpec.periodsPerYear;
          if (!res.periodCompareLabel) {
            res.periodCompareLabel = isNonZh()
              ? pSpec.compareLabelEn
              : isZhHant()
              ? pSpec.compareLabelHant
              : pSpec.compareLabelZh;
          }
          if (!res.periodSliderLabel) {
            res.periodSliderLabel = isNonZh()
              ? pSpec.sliderLabelEn
              : isZhHant()
              ? pSpec.sliderLabelHant
              : pSpec.sliderLabelZh;
          }
          if (!res.basisNote) {
            res.basisNote = isNonZh()
              ? pSpec.basisNoteEn
              : isZhHant()
              ? pSpec.basisNoteHant
              : pSpec.basisNoteZh;
          }
          return res;
        }
      } catch (_) {
        /* fallback below */
      }
    }
    var steps = mod.steps || [];
    var totalHit = 0;
    var totalMiss = 0;
    var totalOut = 0;
    var zeroTokenSteps = 0;
    var humanSteps = 0;
    var aiSteps = 0;
    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      totalHit += Number(st.tokens_hit) || 0;
      totalMiss += Number(st.tokens_miss) || 0;
      totalOut += Number(st.tokens_out) || 0;
      if (st.engine === "rule_0tok") zeroTokenSteps++;
      if (st.engine === "human_trigger" || st.actor === "human") humanSteps++;
      else aiSteps++;
    }
    var workingDays = 250;
    var periodsPerYear = pSpec.periodsPerYear;
    var b = mod.baseline;
    var vol = Math.max(1, Number(dailyVolume) || b.default_daily_volume || 30);
    var aiCostPerRun = calcTokenCost(totalHit, totalMiss, totalOut, rateMode);
    var aiCostPerPeriod = aiCostPerRun * vol;
    var aiCostPerYear = aiCostPerPeriod * periodsPerYear;
    var aiCostPerDay = aiCostPerYear / workingDays;
    var manualCostPerRun =
      ((Number(b.manual_minutes_per_run) || 10) / 60) *
      (Number(b.hourly_labor_rmb) || 85);
    var manualCostPerPeriod = manualCostPerRun * vol;
    var manualCostPerYear = manualCostPerPeriod * periodsPerYear;
    var manualCostPerDay = manualCostPerYear / workingDays;
    var legacySaasPerYear = Number(b.legacy_saas_annual_rmb) || 0;
    var annualOpsRmb = (Number(mod.module_meta.mrr_min) || 0) * 12;
    var grossAnnualBaseline = manualCostPerYear + legacySaasPerYear;
    var annualLaborSavings = Math.max(0, grossAnnualBaseline - aiCostPerYear);
    var annualNetSavings = Math.max(
      0,
      grossAnnualBaseline - aiCostPerYear - annualOpsRmb
    );
    var riskLossPreventedPerYear =
      (Number(b.annual_risk_loss_rmb) || 0) *
      (vol / Math.max(1, Number(b.default_daily_volume) || 1));
    var speedupRatio = Math.max(
      1,
      ((Number(b.manual_minutes_per_run) || 10) * 60) /
        Math.max(1, Number(b.ai_seconds_per_run) || 8)
    );
    var cacheHitRate = totalHit / Math.max(1, totalHit + totalMiss);
    var paybackBasis = Math.max(1, annualNetSavings + riskLossPreventedPerYear);
    var paybackDays = Math.max(
      1,
      Math.round((Number(mod.module_meta.setup_min) || 15000) / (paybackBasis / workingDays))
    );
    return {
      totalHit: totalHit,
      totalMiss: totalMiss,
      totalOut: totalOut,
      zeroTokenSteps: zeroTokenSteps,
      humanSteps: humanSteps,
      aiSteps: aiSteps,
      periodsPerYear: periodsPerYear,
      periodCompareLabel: isNonZh()
        ? pSpec.compareLabelEn
        : isZhHant()
        ? pSpec.compareLabelHant
        : pSpec.compareLabelZh,
      periodSliderLabel: isNonZh()
        ? pSpec.sliderLabelEn
        : isZhHant()
        ? pSpec.sliderLabelHant
        : pSpec.sliderLabelZh,
      basisNote: isNonZh()
        ? pSpec.basisNoteEn
        : isZhHant()
        ? pSpec.basisNoteHant
        : pSpec.basisNoteZh,
      aiCostPerRun: aiCostPerRun,
      aiCostPerPeriod: aiCostPerPeriod,
      aiCostPerDay: aiCostPerDay,
      aiCostPerYear: aiCostPerYear,
      manualCostPerRun: manualCostPerRun,
      manualCostPerPeriod: manualCostPerPeriod,
      manualCostPerDay: manualCostPerDay,
      manualCostPerYear: manualCostPerYear,
      legacySaasPerYear: legacySaasPerYear,
      annualOpsRmb: annualOpsRmb,
      grossAnnualBaseline: grossAnnualBaseline,
      annualLaborSavings: annualLaborSavings,
      annualNetSavings: annualNetSavings,
      riskLossPreventedPerYear: riskLossPreventedPerYear,
      speedupRatio: speedupRatio,
      cacheHitRate: cacheHitRate,
      paybackDays: paybackDays
    };
  }

  /* --------------------------------------------------------------------------
   * 3. Web Audio Precision Synth SFX (Opt-In, Muted by Default, Zero Assets)
   * -------------------------------------------------------------------------- */
  var AudioFX = (function () {
    var ctx = null;
    var enabled = false;

    function ensureCtx() {
      if (!ctx) {
        var AC = root.AudioContext || root.webkitAudioContext;
        if (!AC) return null;
        try {
          ctx = new AC();
        } catch (_) {
          return null;
        }
      }
      if (ctx && ctx.state === "suspended") {
        try {
          var rp = ctx.resume();
          if (rp && typeof rp.catch === "function") {
            rp.catch(function () {});
          }
        } catch (_) {
          /* ignore */
        }
      }
      return ctx;
    }

    function suspendCtx() {
      if (ctx && ctx.state === "running") {
        try {
          var sp = ctx.suspend();
          if (sp && typeof sp.catch === "function") {
            sp.catch(function () {});
          }
        } catch (_) {
          /* ignore */
        }
      }
    }

    function tone(freq, freqEnd, durSec, type, gainVal, delaySec) {
      if (!enabled) return;
      var c = ensureCtx();
      if (!c) return;
      try {
        var now = c.currentTime + (delaySec || 0);
        var osc = c.createOscillator();
        var g = c.createGain();
        osc.type = type || "sine";
        osc.frequency.setValueAtTime(freq, now);
        if (freqEnd && freqEnd !== freq) {
          osc.frequency.exponentialRampToValueAtTime(
            Math.max(20, freqEnd),
            now + durSec
          );
        }
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(gainVal || 0.05, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(now);
        osc.stop(now + durSec + 0.02);
      } catch (_) {
        /* ignore */
      }
    }

    return {
      isEnabled: function () {
        return enabled;
      },
      setEnabled: function (flag) {
        enabled = !!flag;
        if (enabled) {
          ensureCtx();
          tone(660, 880, 0.09, "sine", 0.04, 0);
        } else {
          suspendCtx();
        }
        return enabled;
      },
      suspend: function () {
        suspendCtx();
      },
      playStepCue: function (step) {
        if (!enabled || !step) return;
        if (step.visual_effect === "intercept" || step.engine === "guard_verify") {
          tone(155, 118, 0.22, "sawtooth", 0.055, 0);
          tone(310, 236, 0.16, "triangle", 0.045, 0.04);
          tone(132, 110, 0.26, "sawtooth", 0.05, 0.16);
        } else if (step.engine === "rule_0tok") {
          tone(1950, 920, 0.032, "triangle", 0.042, 0);
          tone(1420, 1420, 0.028, "sine", 0.03, 0.045);
        } else if (step.engine === "deepseek_flash") {
          tone(880, 1174, 0.16, "sine", 0.04, 0);
          tone(1318, 1760, 0.22, "sine", 0.028, 0.05);
        } else if (step.engine === "auto_action") {
          tone(587.33, 587.33, 0.11, "sine", 0.042, 0);
          tone(880, 880, 0.2, "sine", 0.045, 0.08);
        } else {
          tone(493.88, 659.25, 0.11, "sine", 0.038, 0);
        }
      },
      playLogTick: function () {
        if (!enabled) return;
        tone(2400, 1800, 0.015, "sine", 0.014, 0);
      },
      playFinale: function () {
        if (!enabled) return;
        tone(523.25, 523.25, 0.42, "sine", 0.042, 0);
        tone(659.25, 659.25, 0.44, "sine", 0.036, 0.06);
        tone(783.99, 783.99, 0.48, "sine", 0.036, 0.12);
        tone(987.77, 987.77, 0.54, "triangle", 0.028, 0.18);
      }
    };
  })();

  /* --------------------------------------------------------------------------
   * 4. Step Role Classification & Semantics
   * -------------------------------------------------------------------------- */
  function getStepKind(step) {
    if (!step) return "rule";
    if (
      step.visual_effect === "intercept" ||
      step.engine === "guard_verify" ||
      step.actor === "ai_guard"
    ) {
      return "intercept";
    }
    if (step.engine === "human_trigger" || step.actor === "human") {
      return "human";
    }
    if (step.engine === "deepseek_flash" || step.actor === "ai_flash") {
      return "flash";
    }
    if (step.engine === "auto_action" || step.actor === "ai_action") {
      return "action";
    }
    return "rule";
  }

  function getStepMeta(kind) {
    switch (kind) {
      case "human":
        return {
          kind: "human",
          badge: tr("th_human_badge", "人工节点", "Human Step"),
          icon: "human",
          layerIdx: -1
        };
      case "rule":
        return {
          kind: "rule",
          badge: tr("th_rule_badge", "0-Token 硬规则", "0-Token Rule"),
          icon: "bolt",
          layerIdx: 0
        };
      case "flash":
        return {
          kind: "flash",
          badge: tr("th_flash_badge", "DeepSeek-Flash 推理", "DeepSeek-Flash"),
          icon: "brain",
          layerIdx: 1
        };
      case "intercept":
        return {
          kind: "intercept",
          badge: tr("th_intercept_label", "精准风控拦截", "Risk Intercepted"),
          icon: "intercept",
          layerIdx: 2
        };
      case "action":
      default:
        return {
          kind: "action",
          badge: tr("th_action_badge", "自动闭环", "Auto-Close"),
          icon: "action",
          layerIdx: 3
        };
    }
  }

  function isRowHighlighted(row, step) {
    if (!row || !step) return false;
    var list = step.highlight_rows;
    if (Array.isArray(list) && list.length) {
      return list.indexOf(row.id) !== -1;
    }
    if (step.visual_effect === "intercept" && row.status === "block") {
      return true;
    }
    if (step.engine === "auto_action" && row.status === "pass") {
      return true;
    }
    return false;
  }

  function statusBadgeLabel(status) {
    var hant = isZhHant();
    if (status === "block") return tr("th_status_block", hant ? "精準攔截" : "精准拦截", "BLOCKED");
    if (status === "warn") return tr("th_status_warn", hant ? "異常預警" : "异常预警", "ALERT");
    if (status === "pass") return tr("th_status_pass", hant ? "合規通過" : "合规通过", "VERIFIED");
    if (status === "info") return tr("th_status_info", hant ? "狀態參考" : "状态参考", "INFO");
    return tr("th_status_info", hant ? "核驗中" : "核验中", "ACTIVE");
  }

  /* --------------------------------------------------------------------------
   * 5. Scoped OKLCH Cinema Stylesheet Injection (Strict Aesthetic Craft)
   * -------------------------------------------------------------------------- */
  function injectStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("yumo-theater-styles")) return;
    var style = document.createElement("style");
    style.id = "yumo-theater-styles";
    style.textContent = [
      ".th-ico { display: inline-block; vertical-align: -0.15em; flex-shrink: 0; }",
      ".th-nowrap { white-space: nowrap; }",
      ".th-mob-tabs { display: none; align-items: center; padding: 2px; border-radius: 8px; background: oklch(12.2% 0.010 258); border: 1px solid oklch(28% 0.014 254); flex-shrink: 0; }",
      ".th-mob-tab {",
      "  border: none; background: transparent; cursor: pointer; padding: 4px 8px; border-radius: 6px;",
      "  font-family: inherit; font-size: 11px; font-weight: 700; white-space: nowrap;",
      "  color: var(--color-muted, oklch(74% 0.014 248));",
      "  transition: background-color 160ms cubic-bezier(0.16, 1, 0.3, 1), color 160ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-mob-tab.is-on { background: oklch(76.5% 0.105 212 / 0.24); color: var(--color-cyan, oklch(88% 0.10 212)); }",
      "dialog#demo-theater-dialog {",
      "  color-scheme: dark;",
      "  padding: 0; border: none; background: transparent; color: var(--color-ink, oklch(94.8% 0.006 240));",
      "  max-width: min(1400px, 96vw); width: min(1400px, 96vw);",
      "  max-height: min(880px, 94dvh); height: min(880px, 94dvh);",
      "  margin: auto; overflow: visible; font-family: var(--font-sans, 'Switzer', 'HarmonyOS Sans SC', 'PingFang SC', 'Noto Sans SC', sans-serif);",
      "}",
      "dialog#demo-theater-dialog::backdrop {",
      "  background: oklch(7.5% 0.012 258 / 0.84);",
      "  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);",
      "}",
      ".th-shell {",
      "  color-scheme: dark;",
      "  position: relative; display: flex; flex-direction: column; width: 100%; height: 100%;",
      "  background: var(--color-paper, oklch(11.8% 0.010 258));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  border-radius: 18px; overflow: hidden;",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.10), 0 32px 84px oklch(6% 0.015 258 / 0.72);",
      "}",
      ".th-shell:focus, .th-shell:focus-visible { outline: none; }",
      "dialog#demo-theater-dialog.th-capture-mode {",
      "  max-width: 100vw; width: 100vw; max-height: 100vh; height: 100vh; margin: 0; padding: 0;",
      "}",
      "dialog#demo-theater-dialog.th-capture-mode .th-shell {",
      "  border-radius: 0; border: none; box-shadow: none;",
      "}",
      "dialog#demo-theater-dialog.th-capture-mode [data-action='close'],",
      "dialog#demo-theater-dialog.th-capture-mode [data-action='audio'],",
      "dialog#demo-theater-dialog.th-capture-mode [data-action='mod-prev'],",
      "dialog#demo-theater-dialog.th-capture-mode [data-action='mod-next'],",
      "dialog#demo-theater-dialog.th-capture-mode [data-action='share-link'] {",
      "  display: none !important;",
      "}",
      ".th-bilingual-bar {",
      "  display: none; align-items: center; gap: 7px; padding: 5px 18px; flex-shrink: 0;",
      "  font-size: 11px; line-height: 1.4; color: oklch(80% 0.04 232);",
      "  background: oklch(16.5% 0.020 232 / 0.88);",
      "  border-bottom: 1px solid oklch(30% 0.032 232 / 0.55);",
      "}",
      ".th-bilingual-bar.is-visible { display: flex; }",
      ".th-toast {",
      "  position: absolute; left: 50%; bottom: 76px; z-index: 40; pointer-events: none;",
      "  transform: translate(-50%, 8px); opacity: 0;",
      "  padding: 8px 14px; border-radius: 999px;",
      "  font-size: 12px; font-weight: 600; white-space: nowrap; max-width: calc(100% - 32px);",
      "  overflow: hidden; text-overflow: ellipsis;",
      "  background: oklch(20% 0.035 162 / 0.96); color: oklch(93% 0.04 162);",
      "  border: 1px solid oklch(74% 0.135 162 / 0.72);",
      "  box-shadow: 0 12px 28px oklch(6% 0.015 258 / 0.65);",
      "  transition: opacity 200ms cubic-bezier(0.16, 1, 0.3, 1), transform 200ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-toast.is-visible { opacity: 1; transform: translate(-50%, 0); }",
      ".th-top-odo {",
      "  display: none; align-items: center; padding: 3px 8px; border-radius: 999px;",
      "  font-family: var(--font-mono, monospace); font-size: 11px; font-weight: 700; font-variant-numeric: tabular-nums;",
      "  background: oklch(18% 0.025 74 / 0.9); color: var(--color-accent, oklch(82% 0.10 74));",
      "  border: 1px solid oklch(77.5% 0.095 74 / 0.42); white-space: nowrap;",
      "}",
      ".th-nav-pair { display: inline-flex; align-items: center; gap: 4px; }",
      ".th-nav-pair .th-icon-btn { min-width: 32px; padding: 0 7px; }",
      ".th-shell, .th-body, .th-stage-pane, .th-xray-pane, .th-win-body, .th-term-body, .th-trace-body, .th-finale, .th-receipt {",
      "  color-scheme: dark;",
      "  scrollbar-width: thin;",
      "  scrollbar-color: oklch(38% 0.016 250 / 0.55) transparent;",
      "}",
      ".th-shell::-webkit-scrollbar, .th-body::-webkit-scrollbar, .th-stage-pane::-webkit-scrollbar, .th-xray-pane::-webkit-scrollbar, .th-win-body::-webkit-scrollbar, .th-term-body::-webkit-scrollbar, .th-trace-body::-webkit-scrollbar, .th-finale::-webkit-scrollbar, .th-receipt::-webkit-scrollbar {",
      "  width: 6px; height: 6px;",
      "}",
      ".th-shell::-webkit-scrollbar-track, .th-body::-webkit-scrollbar-track, .th-stage-pane::-webkit-scrollbar-track, .th-xray-pane::-webkit-scrollbar-track, .th-win-body::-webkit-scrollbar-track, .th-term-body::-webkit-scrollbar-track, .th-trace-body::-webkit-scrollbar-track, .th-finale::-webkit-scrollbar-track, .th-receipt::-webkit-scrollbar-track {",
      "  background: transparent;",
      "}",
      ".th-shell::-webkit-scrollbar-thumb, .th-body::-webkit-scrollbar-thumb, .th-stage-pane::-webkit-scrollbar-thumb, .th-xray-pane::-webkit-scrollbar-thumb, .th-win-body::-webkit-scrollbar-thumb, .th-term-body::-webkit-scrollbar-thumb, .th-trace-body::-webkit-scrollbar-thumb, .th-finale::-webkit-scrollbar-thumb, .th-receipt::-webkit-scrollbar-thumb {",
      "  background: oklch(38% 0.016 250 / 0.50); border-radius: 999px;",
      "}",
      ".th-shell::-webkit-scrollbar-thumb:hover, .th-body::-webkit-scrollbar-thumb:hover, .th-stage-pane::-webkit-scrollbar-thumb:hover, .th-xray-pane::-webkit-scrollbar-thumb:hover, .th-win-body::-webkit-scrollbar-thumb:hover, .th-term-body::-webkit-scrollbar-thumb:hover, .th-trace-body::-webkit-scrollbar-thumb:hover, .th-finale::-webkit-scrollbar-thumb:hover, .th-receipt::-webkit-scrollbar-thumb:hover {",
      "  background: oklch(52% 0.02 250 / 0.72);",
      "}",
      ".th-shell::-webkit-scrollbar-corner, .th-body::-webkit-scrollbar-corner, .th-win-body::-webkit-scrollbar-corner, .th-term-body::-webkit-scrollbar-corner, .th-trace-body::-webkit-scrollbar-corner, .th-finale::-webkit-scrollbar-corner {",
      "  background: transparent;",
      "}",
      ".th-topbar {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 12px;",
      "  padding: 11px 18px; flex-shrink: 0;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border-bottom: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.08);",
      "}",
      ".th-top-left { display: flex; align-items: center; gap: 10px; min-width: 0; flex: 1; }",
      ".th-mod-id {",
      "  font-family: var(--font-mono, 'Geist Mono', 'JetBrains Mono', ui-monospace, monospace);",
      "  font-size: 12px; font-weight: 700; padding: 3px 8px; border-radius: 6px; flex-shrink: 0;",
      "  background: oklch(77.5% 0.095 74 / 0.14); color: var(--color-accent, oklch(77.5% 0.095 74));",
      "  border: 1px solid oklch(77.5% 0.095 74 / 0.34); font-variant-numeric: tabular-nums;",
      "}",
      ".th-top-titles { min-width: 0; flex: 1; }",
      ".th-mod-name {",
      "  margin: 0; font-family: var(--font-display, 'Instrument Serif', 'Source Han Serif SC', 'Noto Serif SC', serif);",
      "  font-size: clamp(16px, 1.5vw, 20px); font-weight: 600; line-height: 1.25;",
      "  color: var(--color-ink, oklch(94.8% 0.006 240));",
      "  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
      "}",
      ".th-mod-sub {",
      "  margin: 2px 0 0; font-size: 12px; line-height: 1.4; color: var(--color-muted, oklch(72.0% 0.014 248));",
      "  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
      "}",
      ".th-top-right { display: flex; align-items: center; gap: 10px; flex-shrink: 0; }",
      ".th-hook-pill {",
      "  display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;",
      "  font-size: 12px; font-weight: 600; white-space: nowrap;",
      "  background: oklch(76.5% 0.105 212 / 0.12); color: var(--color-cyan, oklch(76.5% 0.105 212));",
      "  border: 1px solid oklch(76.5% 0.105 212 / 0.30);",
      "}",
      ".th-icon-btn {",
      "  display: inline-flex; align-items: center; justify-content: center; gap: 6px;",
      "  min-width: 36px; height: 36px; padding: 0 11px; border-radius: 10px; cursor: pointer;",
      "  font-family: inherit; font-size: 12px; font-weight: 600;",
      "  background: var(--color-surface-elev, oklch(19.5% 0.014 254));",
      "  color: var(--color-ink, oklch(94.8% 0.006 240));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  transition: transform 80ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-icon-btn:hover { background: oklch(24.5% 0.016 254); border-color: oklch(45% 0.02 252); }",
      ".th-icon-btn:active { transform: scale(0.97); }",
      ".th-icon-btn:focus-visible { outline: 2px solid var(--color-cyan, oklch(76.5% 0.105 212)); outline-offset: 2px; }",
      ".th-icon-btn.is-active { background: oklch(76.5% 0.105 212 / 0.18); border-color: oklch(76.5% 0.105 212 / 0.55); color: var(--color-cyan, oklch(76.5% 0.105 212)); }",
      ".th-icon-btn.is-accent { background: oklch(77.5% 0.095 74 / 0.18); border-color: oklch(77.5% 0.095 74 / 0.55); color: var(--color-accent, oklch(77.5% 0.095 74)); }",

      /* Main Dual-Plane Body: 62% Left / 38% Right */
      ".th-body {",
      "  position: relative; flex: 1; min-height: 0; display: grid;",
      "  grid-template-columns: minmax(0, 62fr) minmax(0, 38fr);",
      "  overflow: hidden;",
      "}",
      ".th-stage-pane {",
      "  position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0;",
      "  padding: 12px 16px; gap: 9px; overflow-y: auto; overflow-x: hidden;",
      "  background: radial-gradient(ellipse 90% 60% at 30% 0%, oklch(18.5% 0.022 254 / 0.7), var(--color-paper, oklch(11.8% 0.010 258)) 72%);",
      "  border-right: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "}",
      ".th-xray-pane {",
      "  position: relative; display: flex; flex-direction: column; min-width: 0; min-height: 0;",
      "  padding: 12px 14px; gap: 9px; overflow-y: auto; overflow-x: hidden;",
      "  background: oklch(13.2% 0.011 258);",
      "}",

      /* Top Choreography Strip */
      ".th-choreo-bar {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;",
      "}",
      ".th-boundary-chip {",
      "  display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;",
      "  font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  color: var(--color-muted, oklch(72.0% 0.014 248));",
      "}",
      ".th-b-human { display: inline-flex; align-items: center; gap: 4px; color: oklch(80% 0.135 76); }",
      ".th-b-ai { display: inline-flex; align-items: center; gap: 4px; color: var(--color-emerald, oklch(74.0% 0.135 162)); }",
      ".th-step-pills { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }",
      ".th-step-dot {",
      "  display: inline-flex; align-items: center; justify-content: center; gap: 4px;",
      "  height: 24px; padding: 0 8px; border-radius: 999px; cursor: pointer;",
      "  font-family: var(--font-mono, monospace); font-size: 11px; font-weight: 600;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  color: var(--color-muted, oklch(72.0% 0.014 248));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  transition: transform 80ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), border-color 180ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-step-dot:active { transform: scale(0.95); }",
      ".th-step-dot.is-done { border-color: oklch(74% 0.135 162 / 0.38); color: oklch(84% 0.06 162); }",
      ".th-step-dot.is-active[data-kind='human'] { background: oklch(78% 0.14 76 / 0.2); border-color: oklch(78% 0.14 76 / 0.72); color: oklch(88% 0.12 76); }",
      ".th-step-dot.is-active[data-kind='rule'] { background: oklch(74% 0.135 162 / 0.2); border-color: oklch(74% 0.135 162 / 0.72); color: oklch(86% 0.11 162); }",
      ".th-step-dot.is-active[data-kind='flash'] { background: oklch(76.5% 0.105 212 / 0.2); border-color: oklch(76.5% 0.105 212 / 0.75); color: oklch(88% 0.09 212); }",
      ".th-step-dot.is-active[data-kind='intercept'] { background: oklch(64.5% 0.195 24 / 0.24); border-color: oklch(64.5% 0.195 24 / 0.85); color: oklch(90% 0.11 24); }",
      ".th-step-dot.is-active[data-kind='action'] { background: oklch(74% 0.135 162 / 0.22); border-color: oklch(74% 0.135 162 / 0.75); color: oklch(88% 0.11 162); }",

      /* Active Step Narrative Banner */
      ".th-step-banner {",
      "  display: flex; align-items: flex-start; gap: 10px; padding: 9px 12px; border-radius: 12px;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.07);",
      "  transition: border-color 260ms cubic-bezier(0.16, 1, 0.3, 1), background-color 260ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-step-banner[data-kind='human'] { border-color: oklch(78% 0.14 76 / 0.52); background: oklch(18% 0.022 76 / 0.55); }",
      ".th-step-banner[data-kind='rule'] { border-color: oklch(74% 0.135 162 / 0.48); background: oklch(17% 0.022 162 / 0.42); }",
      ".th-step-banner[data-kind='flash'] { border-color: oklch(76.5% 0.105 212 / 0.54); background: oklch(17.5% 0.024 212 / 0.48); }",
      ".th-step-banner[data-kind='intercept'] { border-color: oklch(64.5% 0.195 24 / 0.78); background: oklch(19% 0.045 24 / 0.56); }",
      ".th-step-banner[data-kind='action'] { border-color: oklch(74% 0.135 162 / 0.58); background: oklch(17.5% 0.024 162 / 0.5); }",
      ".th-actor-badge {",
      "  display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px; border-radius: 8px;",
      "  font-size: 11px; font-weight: 700; white-space: nowrap; flex-shrink: 0;",
      "  background: oklch(22% 0.015 256); color: var(--color-ink, oklch(94.8% 0.006 240));",
      "}",
      ".th-step-banner[data-kind='human'] .th-actor-badge { background: oklch(78% 0.14 76 / 0.22); color: oklch(88% 0.12 76); }",
      ".th-step-banner[data-kind='rule'] .th-actor-badge { background: oklch(74% 0.135 162 / 0.2); color: oklch(86% 0.12 162); }",
      ".th-step-banner[data-kind='flash'] .th-actor-badge { background: oklch(76.5% 0.105 212 / 0.22); color: oklch(88% 0.10 212); }",
      ".th-step-banner[data-kind='intercept'] .th-actor-badge { background: oklch(64.5% 0.195 24 / 0.30); color: oklch(93% 0.08 24); }",
      ".th-step-banner[data-kind='action'] .th-actor-badge { background: oklch(74% 0.135 162 / 0.24); color: oklch(88% 0.12 162); }",
      ".th-step-copy { min-width: 0; flex: 1; }",
      ".th-step-title { margin: 0; font-size: 13.5px; font-weight: 700; line-height: 1.38; color: var(--color-ink, oklch(94.8% 0.006 240)); }",
      ".th-step-sub { margin: 2px 0 0; font-size: 12px; line-height: 1.5; color: var(--color-muted, oklch(76.0% 0.012 248)); }",
      ".th-step-t { font-family: var(--font-mono, monospace); font-size: 11px; color: var(--color-muted, oklch(72.0% 0.014 248)); font-variant-numeric: tabular-nums; flex-shrink: 0; }",

      /* Simulated Enterprise Software Window Frame */
      ".th-app-window {",
      "  position: relative; flex: 1; min-height: 260px; display: flex; flex-direction: column;",
      "  background: oklch(14.2% 0.011 258); border-radius: 14px; overflow: hidden;",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.08), 0 12px 30px oklch(7% 0.014 258 / 0.55);",
      "  transition: border-color 280ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 280ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-app-window.fx-intercept {",
      "  border-color: oklch(64.5% 0.195 24 / 0.90);",
      "  box-shadow: inset 0 0 0 1px oklch(64.5% 0.195 24 / 0.45), 0 0 32px oklch(64.5% 0.195 24 / 0.28);",
      "}",
      ".th-app-window.fx-flash {",
      "  border-color: oklch(76.5% 0.105 212 / 0.65);",
      "  box-shadow: inset 0 0 0 1px oklch(76.5% 0.105 212 / 0.25), 0 0 24px oklch(76.5% 0.105 212 / 0.18);",
      "}",
      ".th-app-window.fx-rule { border-color: oklch(74.0% 0.135 162 / 0.62); }",
      ".th-app-window.fx-human { border-color: oklch(78.0% 0.140 76 / 0.55); }",
      ".th-win-chrome, .th-win-bar {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 8px;",
      "  padding: 8px 12px; flex-shrink: 0;",
      "  background: oklch(17.2% 0.013 256);",
      "  border-bottom: 1px solid oklch(26.5% 0.014 254);",
      "}",
      ".th-win-chrome-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }",
      ".th-win-chrome-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }",
      ".th-win-dots { display: inline-flex; gap: 5px; align-items: center; flex-shrink: 0; }",
      ".th-win-dots i { width: 8px; height: 8px; border-radius: 50%; display: block; }",
      ".th-win-dots i:nth-child(1) { background: oklch(64.5% 0.175 24 / 0.78); }",
      ".th-win-dots i:nth-child(2) { background: oklch(78.5% 0.135 78 / 0.78); }",
      ".th-win-dots i:nth-child(3) { background: oklch(74.0% 0.135 162 / 0.78); }",
      ".th-win-title { font-size: 12px; font-weight: 700; color: var(--color-ink, oklch(94.8% 0.006 240)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".th-win-docid { font-family: var(--font-mono, monospace); font-size: 11px; color: var(--color-accent, oklch(77.5% 0.095 74)); padding: 2px 7px; border-radius: 5px; background: oklch(77.5% 0.095 74 / 0.12); flex-shrink: 0; font-variant-numeric: tabular-nums; }",
      ".th-win-intercept-pill {",
      "  display: none; align-items: center; gap: 5px; padding: 2px 8px; border-radius: 6px;",
      "  font-family: var(--font-mono, monospace); font-size: 10.5px; font-weight: 800; letter-spacing: 0.04em;",
      "  color: oklch(96% 0.03 24); background: oklch(45% 0.20 24 / 0.96);",
      "  border: 1px solid oklch(76% 0.16 24); white-space: nowrap;",
      "  animation: yt-stamp-pop 280ms cubic-bezier(0.22, 1, 0.36, 1) both;",
      "}",
      ".th-app-window.fx-intercept .th-win-intercept-pill { display: inline-flex; }",
      "@keyframes yt-stamp-pop {",
      "  0% { opacity: 0; transform: scale(1.18); }",
      "  100% { opacity: 1; transform: scale(1); }",
      "}",
      ".th-win-pills { display: flex; flex-wrap: wrap; gap: 5px; padding: 7px 12px 0; flex-shrink: 0; }",
      ".th-pill { font-size: 11px; font-weight: 600; padding: 2px 7px; border-radius: 6px; background: oklch(20.5% 0.014 254); border: 1px solid oklch(29% 0.014 254); color: oklch(86% 0.012 246); font-variant-numeric: tabular-nums; }",
      ".th-win-pinned { flex-shrink: 0; padding: 7px 12px 0; display: flex; flex-direction: column; gap: 6px; }",
      ".th-win-pinned:empty { display: none; }",
      ".th-win-body { position: relative; flex: 1; padding: 7px 12px 8px; display: flex; flex-direction: column; gap: 6px; min-height: 0; overflow-y: auto; }",
      ".th-win-dock { flex-shrink: 0; padding: 0 12px 9px; display: flex; flex-direction: column; gap: 6px; }",
      ".th-win-dock:empty { display: none; }",

      /* Laser Scan & Neural Beam Overlays */
      ".th-laser-beam { position: absolute; left: 0; right: 0; height: 3px; top: 0; pointer-events: none; z-index: 6; opacity: 0; }",
      ".th-app-window.fx-rule .th-laser-beam {",
      "  opacity: 1; background: linear-gradient(90deg, transparent, oklch(74% 0.14 162), transparent);",
      "  box-shadow: 0 0 18px oklch(74% 0.14 162 / 0.85);",
      "  animation: yt-scan-sweep 2.1s cubic-bezier(0.22, 1, 0.36, 1) infinite;",
      "}",
      ".th-app-window.fx-flash .th-laser-beam {",
      "  opacity: 1; background: linear-gradient(90deg, transparent, oklch(76.5% 0.12 212), transparent);",
      "  box-shadow: 0 0 22px oklch(76.5% 0.12 212 / 0.90);",
      "  animation: yt-scan-sweep 1.85s cubic-bezier(0.22, 1, 0.36, 1) infinite;",
      "}",
      "@keyframes yt-scan-sweep {",
      "  0% { transform: translateY(0); opacity: 0.15; }",
      "  18% { opacity: 1; }",
      "  82% { opacity: 1; }",
      "  100% { transform: translateY(250px); opacity: 0.12; }",
      "}",

      /* Human Pointer Cue */
      ".th-human-cue {",
      "  display: inline-flex; align-items: center; gap: 6px; padding: 3px 9px; border-radius: 999px;",
      "  font-size: 11px; font-weight: 700; width: fit-content;",
      "  background: oklch(78% 0.14 76 / 0.18); color: oklch(88% 0.12 76);",
      "  border: 1px solid oklch(78% 0.14 76 / 0.48);",
      "  animation: yt-gentle-pulse 1.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;",
      "}",
      "@keyframes yt-gentle-pulse {",
      "  0%, 100% { opacity: 0.86; transform: translateY(0); }",
      "  50% { opacity: 1; transform: translateY(-1px); }",
      "}",

      /* Pinned High-Contrast Interception Callout Card (Zero Floating Overlap) */
      ".th-catch-card, .th-catch-banner {",
      "  position: relative; z-index: 7; padding: 9px 11px; border-radius: 10px; flex-shrink: 0;",
      "  background: oklch(20% 0.055 24 / 0.94);",
      "  border: 1.5px solid oklch(64.5% 0.195 24 / 0.92);",
      "  box-shadow: 0 10px 24px oklch(10% 0.04 24 / 0.60), inset 0 1px 0 oklch(85% 0.10 24 / 0.22);",
      "  animation: yt-card-rise 260ms cubic-bezier(0.16, 1, 0.3, 1) both;",
      "}",
      "@keyframes yt-card-rise {",
      "  0% { opacity: 0; transform: translateY(6px); }",
      "  100% { opacity: 1; transform: translateY(0); }",
      "}",
      ".th-catch-head { display: flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 800; color: oklch(93% 0.06 24); }",
      ".th-catch-body { margin: 3px 0 0; font-size: 12px; line-height: 1.5; color: oklch(88% 0.03 24); }",

      /* Closed-loop Verdict Banner */
      ".th-verdict-bar {",
      "  display: flex; align-items: center; gap: 7px; padding: 8px 11px; border-radius: 9px; flex-shrink: 0;",
      "  background: oklch(20% 0.045 162 / 0.85); border: 1px solid oklch(74% 0.135 162 / 0.62);",
      "  color: oklch(92% 0.05 162); font-size: 12px; font-weight: 600; line-height: 1.45;",
      "}",

      /* Highlight Comparison Box (Before vs After) */
      ".th-diff-box {",
      "  display: grid; grid-template-columns: 1fr 1fr; gap: 7px; padding: 8px 9px; border-radius: 9px; flex-shrink: 0;",
      "  background: oklch(16.8% 0.013 256); border: 1px solid oklch(27% 0.015 254);",
      "}",
      ".th-diff-title { grid-column: 1 / -1; display: inline-flex; align-items: center; gap: 5px; font-size: 11px; font-weight: 700; color: var(--color-accent, oklch(77.5% 0.095 74)); }",
      ".th-diff-col { padding: 6px 8px; border-radius: 7px; font-size: 11.5px; line-height: 1.46; }",
      ".th-diff-before { background: oklch(19% 0.016 254); color: var(--color-muted, oklch(74% 0.014 248)); border: 1px solid oklch(27% 0.014 254); }",
      ".th-diff-after { background: oklch(19% 0.032 162 / 0.55); color: oklch(90% 0.04 162); border: 1px solid oklch(74% 0.135 162 / 0.38); }",
      ".th-diff-lbl { display: block; font-size: 10.5px; font-weight: 700; margin-bottom: 2px; opacity: 0.9; }",

      /* Shared Status Chips & Compact Row Styling */
      ".th-tag { display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 5px; font-size: 10.5px; font-weight: 700; white-space: nowrap; }",
      ".th-tag-block { background: oklch(64.5% 0.195 24 / 0.22); color: oklch(88% 0.11 24); border: 1px solid oklch(64.5% 0.195 24 / 0.52); }",
      ".th-tag-warn { background: oklch(78% 0.14 76 / 0.20); color: oklch(88% 0.11 76); border: 1px solid oklch(78% 0.14 76 / 0.48); }",
      ".th-tag-pass { background: oklch(74% 0.135 162 / 0.18); color: oklch(86% 0.11 162); border: 1px solid oklch(74% 0.135 162 / 0.45); }",
      ".th-tag-info { background: oklch(72% 0.085 232 / 0.18); color: oklch(86% 0.07 232); border: 1px solid oklch(72% 0.085 232 / 0.46); }",
      ".th-amt { font-family: var(--font-mono, monospace); font-size: 11.5px; font-weight: 700; font-variant-numeric: tabular-nums; white-space: nowrap; }",
      ".th-amt-block { color: oklch(82% 0.15 24); }",
      ".th-amt-warn { color: oklch(84% 0.13 76); }",
      ".th-amt-pass { color: oklch(82% 0.13 162); }",
      ".th-amt-info { color: oklch(82% 0.08 232); }",

      /* === STAGE 1: ATS Funnel === */
      ".th-ats-funnel { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 5px; flex-shrink: 0; }",
      ".th-ats-node {",
      "  padding: 5px 7px; border-radius: 8px; background: oklch(18% 0.013 256); border: 1px solid oklch(27% 0.014 254);",
      "  transition: border-color 240ms cubic-bezier(0.16, 1, 0.3, 1), background-color 240ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-ats-node.is-lit { background: oklch(21% 0.032 212 / 0.55); border-color: oklch(76.5% 0.105 212 / 0.65); }",
      ".th-ats-node.is-alert { background: oklch(22% 0.05 24 / 0.6); border-color: oklch(64.5% 0.195 24 / 0.78); }",
      ".th-ats-code { font-family: var(--font-mono, monospace); font-size: 10px; font-weight: 700; color: var(--color-cyan, oklch(76.5% 0.105 212)); }",
      ".th-ats-lbl { font-size: 10.5px; font-weight: 600; color: var(--color-ink, oklch(94.8% 0.006 240)); margin-top: 1px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".th-ats-bar { height: 4px; border-radius: 99px; background: oklch(26% 0.014 254); margin-top: 4px; overflow: hidden; }",
      ".th-ats-fill { height: 100%; border-radius: 99px; background: var(--color-cyan, oklch(76.5% 0.105 212)); transition: width 420ms cubic-bezier(0.16, 1, 0.3, 1); }",
      ".th-ats-list { display: flex; flex-direction: column; gap: 4px; }",
      ".th-ats-card, .th-row {",
      "  display: grid; grid-template-columns: 30px minmax(0, 1fr) auto auto; align-items: center; gap: 8px;",
      "  padding: 5px 9px; border-radius: 8px; background: oklch(17.5% 0.013 256); border: 1px solid oklch(26.5% 0.014 254);",
      "}",
      ".th-ats-card.is-hl-block { background: oklch(21% 0.055 24 / 0.68); border-color: oklch(64.5% 0.195 24 / 0.85); box-shadow: 0 0 0 1px oklch(64.5% 0.195 24 / 0.35); }",
      ".th-ats-card.is-hl-pass { background: oklch(19% 0.036 162 / 0.55); border-color: oklch(74% 0.135 162 / 0.62); }",
      ".th-ats-card.is-hl-flash { background: oklch(19% 0.032 212 / 0.55); border-color: oklch(76.5% 0.105 212 / 0.65); }",
      ".th-avatar { width: 30px; height: 30px; border-radius: 7px; display: grid; place-items: center; font-size: 11px; font-weight: 700; background: oklch(24% 0.02 252); color: var(--color-accent, oklch(77.5% 0.095 74)); border: 1px solid oklch(33% 0.02 252); }",
      ".th-avatar.is-ico-block { background: oklch(22% 0.055 24 / 0.75); color: oklch(88% 0.12 24); border-color: oklch(64.5% 0.195 24 / 0.6); }",
      ".th-avatar.is-ico-warn { background: oklch(22% 0.045 76 / 0.72); color: oklch(88% 0.12 76); border-color: oklch(78% 0.14 76 / 0.55); }",
      ".th-avatar.is-ico-pass { background: oklch(20% 0.04 162 / 0.65); color: oklch(86% 0.11 162); border-color: oklch(74% 0.135 162 / 0.5); }",
      ".th-row-main { min-width: 0; }",
      ".th-row-c1 { font-size: 12px; font-weight: 700; color: var(--color-ink, oklch(94.8% 0.006 240)); }",
      ".th-row-c2 { font-size: 11.5px; color: var(--color-muted, oklch(73% 0.014 248)); margin-top: 1px; line-height: 1.40; }",

      /* === STAGE 2: Finance X-Ray === */
      ".th-fin-voucher {",
      "  display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;",
      "  padding: 6px 10px; border-radius: 9px; flex-shrink: 0;",
      "  background: oklch(18% 0.016 256); border: 1px dashed oklch(42% 0.025 252);",
      "}",
      ".th-fin-bridge { display: inline-flex; align-items: center; gap: 5px; font-family: var(--font-mono, monospace); font-size: 10.5px; color: var(--color-emerald, oklch(74% 0.135 162)); }",
      ".th-fin-rows { display: flex; flex-direction: column; gap: 4px; }",
      ".th-fin-row {",
      "  display: grid; grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.6fr) auto auto; align-items: center; gap: 8px;",
      "  padding: 5px 9px; border-radius: 8px; background: oklch(17.2% 0.012 256); border: 1px solid oklch(26% 0.014 254);",
      "}",
      ".th-fin-row.is-hl-block { background: oklch(21.5% 0.058 24 / 0.72); border-color: oklch(64.5% 0.195 24 / 0.88); }",
      ".th-fin-row.is-hl-rule { background: oklch(19% 0.032 162 / 0.50); border-color: oklch(74% 0.135 162 / 0.62); }",
      ".th-fin-row.is-hl-flash { background: oklch(19% 0.032 212 / 0.50); border-color: oklch(76.5% 0.105 212 / 0.62); }",

      /* === STAGE 3: Contract Redline === */
      ".th-doc-split { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 8px; }",
      ".th-doc-sheet { display: flex; flex-direction: column; gap: 5px; padding: 7px; border-radius: 9px; background: oklch(16.5% 0.011 258); border: 1px solid oklch(27% 0.014 254); }",
      ".th-clause { padding: 5px 8px; border-radius: 7px; border-left: 3px solid oklch(36% 0.016 254); background: oklch(18.5% 0.012 256); }",
      ".th-clause.is-hl-block { border-left-color: oklch(64.5% 0.195 24); background: oklch(21% 0.048 24 / 0.58); }",
      ".th-clause.is-hl-flash { border-left-color: oklch(76.5% 0.105 212); background: oklch(19.5% 0.03 212 / 0.5); }",
      ".th-clause.is-hl-pass { border-left-color: oklch(74% 0.135 162); }",
      ".th-clause-num { font-family: var(--font-mono, monospace); font-size: 10.5px; color: var(--color-accent, oklch(77.5% 0.095 74)); margin-right: 6px; }",
      ".th-strike { text-decoration: line-through; text-decoration-color: oklch(64.5% 0.195 24); opacity: 0.90; }",
      ".th-redline-rail { display: flex; flex-direction: column; gap: 5px; }",
      ".th-margin-bubble { padding: 5px 9px; border-radius: 8px; background: oklch(18.2% 0.014 256); border: 1px solid oklch(29% 0.015 254); }",
      ".th-margin-bubble.is-hl-block { border-color: oklch(64.5% 0.195 24 / 0.85); background: oklch(21% 0.052 24 / 0.65); }",
      ".th-margin-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 3px; }",
      ".th-redline-action { display: flex; align-items: flex-start; gap: 5px; font-size: 11px; line-height: 1.42; color: oklch(86% 0.02 246); }",
      ".th-redline-action.is-block { color: oklch(91% 0.06 24); }",
      ".th-redline-action.is-warn { color: oklch(90% 0.07 76); }",
      ".th-redline-action.is-pass { color: oklch(88% 0.06 162); }",

      /* === BESPOKE MICRO-SVG STAGE HEADERS (M22, M60, M40, M32, M30) === */
      ".th-svg-stage-card { padding: 7px 10px; border-radius: 9px; background: oklch(16.8% 0.013 256); border: 1px solid oklch(28% 0.016 254); flex-shrink: 0; }",
      ".th-svg-stage-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 5px; font-size: 11px; font-weight: 700; color: var(--color-muted, oklch(78% 0.014 248)); }",
      ".th-cad-svg { width: 100%; height: 84px; display: block; }",
      ".th-cold-svg { width: 100%; height: 74px; display: block; }",
      ".th-rag-svg { width: 100%; height: 64px; display: block; }",
      ".th-risk-strip { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 5px; }",
      ".th-risk-node { padding: 5px 6px; border-radius: 7px; background: oklch(18.5% 0.013 256); border: 1px solid oklch(28% 0.014 254); transition: border-color 220ms cubic-bezier(0.16, 1, 0.3, 1), background-color 220ms cubic-bezier(0.16, 1, 0.3, 1); }",
      ".th-risk-node.is-scan { background: oklch(19.5% 0.032 212 / 0.55); border-color: oklch(76.5% 0.105 212 / 0.65); }",
      ".th-risk-node.is-alert { background: oklch(22% 0.06 24 / 0.72); border-color: oklch(64.5% 0.195 24 / 0.88); }",
      ".th-risk-node.is-warn { background: oklch(21% 0.045 76 / 0.62); border-color: oklch(78% 0.14 76 / 0.72); }",
      ".th-risk-lbl { font-size: 10px; font-weight: 700; color: var(--color-ink, oklch(94.8% 0.006 240)); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
      ".th-risk-val { font-family: var(--font-mono, monospace); font-size: 9.5px; font-weight: 700; margin-top: 2px; color: var(--color-muted, oklch(74% 0.014 248)); font-variant-numeric: tabular-nums; }",
      ".th-risk-node.is-alert .th-risk-val { color: oklch(88% 0.13 24); }",
      ".th-risk-node.is-warn .th-risk-val { color: oklch(88% 0.12 76); }",
      ".th-risk-node.is-scan .th-risk-val { color: oklch(86% 0.10 212); }",
      ".th-pulse-beacon { animation: yt-beacon-pulse 1.3s cubic-bezier(0.22, 1, 0.36, 1) infinite; }",
      "@keyframes yt-beacon-pulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }",

      /* === STAGE 4: Ledger & Payroll === */
      ".th-fx-bar { display: flex; align-items: center; gap: 8px; padding: 5px 9px; border-radius: 8px; background: oklch(17.5% 0.014 256); border: 1px solid oklch(28% 0.015 254); font-family: var(--font-mono, monospace); font-size: 11px; color: var(--color-emerald, oklch(74% 0.135 162)); overflow: hidden; flex-shrink: 0; }",
      ".th-fx-tag { padding: 1px 6px; border-radius: 4px; background: oklch(74% 0.135 162 / 0.18); font-weight: 700; flex-shrink: 0; }",
      ".th-ledger-grid { display: flex; flex-direction: column; gap: 4px; }",
      ".th-ledger-row { display: grid; grid-template-columns: 6px 24px minmax(0, 1fr) minmax(0, 1.3fr) auto auto; align-items: center; gap: 7px; padding: 5px 8px; border-radius: 7px; background: oklch(17% 0.012 256); border: 1px solid oklch(25.5% 0.014 254); }",
      ".th-ledger-row.is-hl-block { background: oklch(21% 0.055 24 / 0.68); border-color: oklch(64.5% 0.195 24 / 0.85); }",
      ".th-ledger-row.is-hl-rule { background: oklch(19% 0.032 162 / 0.48); border-color: oklch(74% 0.135 162 / 0.58); }",
      ".th-heat { width: 4px; height: 20px; border-radius: 99px; }",
      ".th-heat-block { background: oklch(64.5% 0.195 24); box-shadow: 0 0 8px oklch(64.5% 0.195 24 / 0.8); }",
      ".th-heat-warn { background: oklch(78% 0.14 76); }",
      ".th-heat-pass { background: oklch(74% 0.135 162); }",
      ".th-heat-info { background: oklch(72% 0.085 232); }",
      ".th-rownum { font-family: var(--font-mono, monospace); font-size: 10.5px; color: var(--color-muted, oklch(68% 0.014 248)); font-variant-numeric: tabular-nums; }",

      /* === STAGE 5: AI Gateway Topology + Sparkline === */
      ".th-gw-top { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 8px; flex-shrink: 0; }",
      ".th-gw-card { padding: 7px 9px; border-radius: 9px; background: oklch(17% 0.013 256); border: 1px solid oklch(27% 0.015 254); }",
      ".th-gw-lbl { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 700; color: var(--color-muted, oklch(75% 0.014 248)); margin-bottom: 4px; }",
      ".th-gw-svg { width: 100%; height: 78px; display: block; }",
      ".th-dash-flow { stroke-dasharray: 5 5; animation: yt-dash-run 1.4s linear infinite; }",
      "@keyframes yt-dash-run { to { stroke-dashoffset: -20; } }",

      /* === STAGE 6: Growth CRM + Waveform === */
      ".th-wave-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 7px 11px; border-radius: 9px; background: oklch(17.5% 0.015 256); border: 1px solid oklch(28% 0.016 254); flex-shrink: 0; }",
      ".th-wave-bars { display: flex; align-items: center; gap: 3px; height: 26px; }",
      ".th-wave-bars span { width: 3px; border-radius: 99px; background: var(--color-cyan, oklch(76.5% 0.105 212)); animation: yt-wave-pulse 1.1s cubic-bezier(0.22, 1, 0.36, 1) infinite alternate; }",
      "@keyframes yt-wave-pulse { 0% { transform: scaleY(0.35); opacity: 0.6; } 100% { transform: scaleY(1); opacity: 1; } }",
      ".th-crm-feed { display: flex; flex-direction: column; gap: 4px; }",
      ".th-crm-item { display: grid; grid-template-columns: 30px minmax(0, 1fr) auto auto; align-items: center; gap: 8px; padding: 5px 9px; border-radius: 8px; background: oklch(17.2% 0.013 256); border: 1px solid oklch(26.5% 0.014 254); }",
      ".th-crm-item.is-hl-block { background: oklch(21% 0.055 24 / 0.68); border-color: oklch(64.5% 0.195 24 / 0.85); }",
      ".th-crm-item.is-hl-flash { background: oklch(19% 0.032 212 / 0.52); border-color: oklch(76.5% 0.105 212 / 0.65); }",

      /* === STAGE 7: QA Loop === */
      ".th-qa-split { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.95fr); gap: 8px; }",
      ".th-im-thread { display: flex; flex-direction: column; gap: 5px; }",
      ".th-im-msg { padding: 6px 9px; border-radius: 9px; background: oklch(18% 0.014 256); border: 1px solid oklch(27% 0.015 254); }",
      ".th-im-msg.is-hl-block { background: oklch(21.5% 0.055 24 / 0.68); border-color: oklch(64.5% 0.195 24 / 0.85); }",
      ".th-im-msg.is-hl-pass { background: oklch(19% 0.032 162 / 0.52); border-color: oklch(74% 0.135 162 / 0.58); }",
      ".th-im-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; margin-bottom: 3px; }",
      ".th-rule-panel { display: flex; flex-direction: column; gap: 7px; padding: 9px; border-radius: 9px; background: oklch(17% 0.016 256); border: 1px solid oklch(29% 0.018 254); }",
      ".th-rule-badge { font-family: var(--font-mono, monospace); font-size: 10.5px; color: var(--color-emerald, oklch(74% 0.135 162)); padding: 2px 7px; border-radius: 5px; background: oklch(74% 0.135 162 / 0.14); width: fit-content; }",

      /* === STAGE 8: Exec Cockpit === */
      ".th-kpi-deck { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 7px; flex-shrink: 0; }",
      ".th-kpi-tile { padding: 7px 9px; border-radius: 9px; background: oklch(17.8% 0.014 256); border: 1px solid oklch(28% 0.015 254); box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.07); }",
      ".th-kpi-tile.is-single { display: flex; align-items: center; }",
      ".th-kpi-tile.is-beacon { border-color: oklch(64.5% 0.195 24 / 0.82); background: oklch(21% 0.05 24 / 0.6); }",
      ".th-kpi-k { font-size: 10.5px; color: var(--color-muted, oklch(74% 0.014 248)); }",
      ".th-kpi-v { font-family: var(--font-mono, monospace); font-size: 13.5px; font-weight: 800; margin-top: 2px; color: var(--color-ink, oklch(94.8% 0.006 240)); font-variant-numeric: tabular-nums; }",
      ".th-causal-tree { position: relative; display: flex; flex-direction: column; gap: 5px; padding-left: 14px; border-left: 2px solid oklch(30% 0.02 252); }",
      ".th-causal-node { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; align-items: center; gap: 8px; padding: 6px 9px; border-radius: 8px; background: oklch(17.5% 0.013 256); border: 1px solid oklch(27% 0.014 254); }",
      ".th-causal-node::before { content: ''; position: absolute; left: -16px; top: 50%; width: 14px; height: 2px; background: oklch(34% 0.02 252); }",
      ".th-causal-node.is-hl-block { border-color: oklch(64.5% 0.195 24 / 0.85); background: oklch(21% 0.052 24 / 0.68); }",

      /* === RIGHT 38% X-RAY PANE === */
      ".th-xray-section-title { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; color: var(--color-muted, oklch(72% 0.014 248)); }",
      ".th-engine-pill { display: inline-flex; align-items: center; gap: 4px; color: var(--color-ink, oklch(92% 0.01 240)); }",
      ".th-pipeline-card { padding: 10px; border-radius: 12px; background: var(--color-surface, oklch(15.8% 0.012 256)); border: 1px solid var(--color-border, oklch(30.5% 0.014 254)); box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.07); }",
      ".th-layers-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; margin-top: 8px; }",
      ".th-layer-node {",
      "  position: relative; padding: 7px 6px; border-radius: 9px; text-align: center;",
      "  background: oklch(18.5% 0.012 256); border: 1px solid oklch(27% 0.014 254);",
      "  color: var(--color-muted, oklch(74% 0.014 248));",
      "  transition: border-color 240ms cubic-bezier(0.16, 1, 0.3, 1), background-color 240ms cubic-bezier(0.16, 1, 0.3, 1), transform 240ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-layer-ico { display: inline-flex; align-items: center; justify-content: center; }",
      ".th-layer-name { font-size: 10.5px; font-weight: 700; margin-top: 4px; line-height: 1.25; color: inherit; }",
      ".th-layer-node.is-on-0 { background: oklch(20% 0.042 162 / 0.72); border-color: oklch(74% 0.135 162 / 0.85); color: oklch(90% 0.08 162); transform: translateY(-1px); }",
      ".th-layer-node.is-on-1 { background: oklch(20% 0.042 212 / 0.72); border-color: oklch(76.5% 0.105 212 / 0.88); color: oklch(91% 0.07 212); transform: translateY(-1px); }",
      ".th-layer-node.is-on-2 { background: oklch(22% 0.062 24 / 0.78); border-color: oklch(64.5% 0.195 24 / 0.92); color: oklch(93% 0.07 24); transform: translateY(-1px); }",
      ".th-layer-node.is-on-3 { background: oklch(21% 0.042 74 / 0.72); border-color: oklch(77.5% 0.095 74 / 0.88); color: oklch(92% 0.07 74); transform: translateY(-1px); }",
      ".th-pipe-svg { width: 100%; height: 14px; display: block; margin-top: 6px; }",

      /* Live Execution Terminal */
      ".th-term-card {",
      "  flex: 1; min-height: 135px; display: flex; flex-direction: column;",
      "  border-radius: 12px; overflow: hidden;",
      "  background: oklch(10.5% 0.011 258); border: 1px solid oklch(26% 0.014 254);",
      "}",
      ".th-term-head {",
      "  display: flex; align-items: center; justify-content: space-between; padding: 6px 10px;",
      "  background: oklch(14.5% 0.012 256); border-bottom: 1px solid oklch(24% 0.014 254);",
      "  font-family: var(--font-mono, monospace); font-size: 10.5px; color: var(--color-muted, oklch(72% 0.014 248));",
      "}",
      ".th-term-body {",
      "  flex: 1; padding: 14px 10px 8px; overflow-y: auto; font-family: var(--font-mono, monospace);",
      "  font-size: 11px; line-height: 1.56; color: oklch(84% 0.012 246);",
      "  font-variant-numeric: tabular-nums;",
      "  -webkit-mask-image: linear-gradient(to bottom, transparent 0, oklch(12% 0.01 258) 18px, oklch(12% 0.01 258) 100%);",
      "  mask-image: linear-gradient(to bottom, transparent 0, oklch(12% 0.01 258) 18px, oklch(12% 0.01 258) 100%);",
      "}",
      ".th-log-line { display: flex; gap: 7px; margin-bottom: 3px; word-break: break-word; }",
      ".th-log-line.is-past { opacity: 0.70; }",
      ".th-log-ts { color: oklch(69% 0.015 248); flex-shrink: 0; }",
      ".th-log-txt { flex: 1; }",
      ".th-log-tag-rule { color: var(--color-emerald, oklch(74% 0.135 162)); font-weight: 700; }",
      ".th-log-tag-flash { color: var(--color-cyan, oklch(76.5% 0.105 212)); font-weight: 700; }",
      ".th-log-tag-block { color: oklch(78% 0.17 24); font-weight: 700; }",
      ".th-log-tag-human { color: oklch(82% 0.13 76); font-weight: 700; }",

      /* DeepSeek-Flash Live Odometer */
      ".th-odo-card {",
      "  padding: 10px 12px; border-radius: 12px; flex-shrink: 0;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.08);",
      "}",
      ".th-odo-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }",
      ".th-rate-toggle {",
      "  display: inline-flex; padding: 2px; border-radius: 8px;",
      "  background: oklch(12.2% 0.010 258); border: 1px solid oklch(27% 0.014 254);",
      "}",
      ".th-rate-btn {",
      "  border: none; background: transparent; cursor: pointer; padding: 4px 8px; border-radius: 6px;",
      "  font-family: inherit; font-size: 11px; font-weight: 600;",
      "  color: var(--color-muted, oklch(72% 0.014 248));",
      "  transition: background-color 180ms cubic-bezier(0.16, 1, 0.3, 1), color 180ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-rate-btn.is-on { background: oklch(76.5% 0.105 212 / 0.22); color: var(--color-cyan, oklch(84% 0.10 212)); }",
      ".th-odo-hero {",
      "  display: flex; align-items: baseline; justify-content: space-between; gap: 8px;",
      "  padding: 8px 11px; border-radius: 10px; margin-bottom: 8px;",
      "  background: oklch(12.5% 0.012 258); border: 1px solid oklch(28% 0.016 254);",
      "}",
      ".th-odo-hero-lbl { font-size: 11.5px; color: var(--color-muted, oklch(74% 0.014 248)); }",
      ".th-odo-hero-val { font-family: var(--font-mono, monospace); font-size: 23px; font-weight: 800; color: var(--color-accent, oklch(82% 0.10 74)); font-variant-numeric: tabular-nums; }",
      ".th-odo-delta { font-family: var(--font-mono, monospace); font-size: 11px; font-weight: 700; padding: 2px 7px; border-radius: 999px; font-variant-numeric: tabular-nums; }",
      ".th-odo-delta.is-zero { background: oklch(74% 0.135 162 / 0.18); color: oklch(86% 0.12 162); }",
      ".th-odo-delta.is-live { background: oklch(76.5% 0.105 212 / 0.2); color: oklch(88% 0.10 212); }",
      ".th-odo-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; }",
      ".th-odo-cell { padding: 6px 8px; border-radius: 8px; background: oklch(18.5% 0.012 256); border: 1px solid oklch(26% 0.014 254); }",
      ".th-odo-k { font-size: 10.5px; color: var(--color-muted, oklch(72% 0.014 248)); }",
      ".th-odo-v { font-family: var(--font-mono, monospace); font-size: 12.5px; font-weight: 700; color: var(--color-ink, oklch(94.8% 0.006 240)); margin-top: 2px; font-variant-numeric: tabular-nums; }",
      ".th-odo-v.is-em { color: var(--color-emerald, oklch(78% 0.13 162)); }",

      /* === BOTTOM CINEMA PLAYER CONTROLS (6px Crisp Full-Width Chapter Timeline) === */
      ".th-controls {",
      "  flex-shrink: 0; padding: 10px 18px 12px; display: flex; flex-direction: column; align-items: stretch; gap: 8px;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border-top: 1px solid var(--color-border, oklch(30.5% 0.014 254));",
      "}",
      ".th-timeline-wrap { position: relative; width: 100%; align-self: stretch; padding: 7px 0; cursor: pointer; touch-action: none; }",
      ".th-timeline-track {",
      "  position: relative; width: 100%; height: 6px; border-radius: 999px; overflow: visible;",
      "  background: oklch(22% 0.014 256); display: flex; gap: 3px;",
      "}",
      ".th-tl-seg { position: relative; height: 100%; border-radius: 999px; overflow: hidden; background: oklch(26% 0.014 256); }",
      ".th-tl-seg[data-kind='human'] { background: oklch(78% 0.14 76 / 0.22); }",
      ".th-tl-seg[data-kind='rule'] { background: oklch(74% 0.135 162 / 0.22); }",
      ".th-tl-seg[data-kind='flash'] { background: oklch(76.5% 0.105 212 / 0.22); }",
      ".th-tl-seg[data-kind='intercept'] { background: oklch(64.5% 0.195 24 / 0.28); }",
      ".th-tl-seg[data-kind='action'] { background: oklch(74% 0.135 162 / 0.22); }",
      ".th-tl-seg-fill { height: 100%; width: 0%; border-radius: 999px; }",
      ".th-tl-seg[data-kind='human'] .th-tl-seg-fill { background: oklch(78% 0.14 76); }",
      ".th-tl-seg[data-kind='rule'] .th-tl-seg-fill { background: var(--color-emerald, oklch(74.0% 0.135 162)); }",
      ".th-tl-seg[data-kind='flash'] .th-tl-seg-fill { background: var(--color-cyan, oklch(76.5% 0.105 212)); }",
      ".th-tl-seg[data-kind='intercept'] .th-tl-seg-fill { background: var(--color-crimson, oklch(64.5% 0.195 24)); }",
      ".th-tl-seg[data-kind='action'] .th-tl-seg-fill { background: var(--color-emerald, oklch(74.0% 0.135 162)); }",
      ".th-tl-marker {",
      "  position: absolute; top: 50%; width: 10px; height: 10px; border-radius: 50%;",
      "  transform: translate(-50%, -50%); border: 2px solid oklch(14% 0.012 258);",
      "  pointer-events: none; z-index: 3;",
      "}",
      ".th-tl-marker[data-kind='human'] { background: oklch(78% 0.14 76); }",
      ".th-tl-marker[data-kind='rule'] { background: var(--color-emerald, oklch(74.0% 0.135 162)); }",
      ".th-tl-marker[data-kind='flash'] { background: var(--color-cyan, oklch(76.5% 0.105 212)); }",
      ".th-tl-marker[data-kind='intercept'] { width: 12px; height: 12px; background: var(--color-crimson, oklch(64.5% 0.195 24)); box-shadow: 0 0 10px oklch(64.5% 0.195 24 / 0.85); }",
      ".th-tl-marker[data-kind='action'] { background: var(--color-accent, oklch(77.5% 0.095 74)); }",
      ".th-tl-thumb {",
      "  position: absolute; top: 50%; left: 0%; width: 14px; height: 14px; border-radius: 50%;",
      "  transform: translate(-50%, -50%); z-index: 4; pointer-events: none;",
      "  background: var(--color-ink, oklch(94.8% 0.006 240));",
      "  box-shadow: 0 0 0 3px oklch(76.5% 0.105 212 / 0.35);",
      "}",
      ".th-ctrl-row { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }",
      ".th-ctrl-group { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }",
      ".th-timecode { font-family: var(--font-mono, monospace); font-size: 12px; color: var(--color-muted, oklch(76% 0.012 248)); font-variant-numeric: tabular-nums; padding: 0 4px; }",

      /* === GRAND FINALE ROI & ACCURACY RECEIPT OVERLAY === */
      ".th-finale {",
      "  position: absolute; inset: 0; z-index: 20; display: flex; align-items: center; justify-content: center;",
      "  padding: 18px; overflow-y: auto;",
      "  background: oklch(9.5% 0.012 258 / 0.90);",
      "  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);",
      "  opacity: 0; pointer-events: none;",
      "  transition: opacity 280ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-finale.is-open { opacity: 1; pointer-events: auto; }",
      ".th-receipt {",
      "  width: min(940px, 100%); max-height: 100%; overflow-y: auto;",
      "  padding: 20px 22px; border-radius: 16px;",
      "  background: var(--color-surface, oklch(15.8% 0.012 256));",
      "  border: 1px solid oklch(77.5% 0.095 74 / 0.42);",
      "  box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.10), 0 28px 64px oklch(5% 0.015 258 / 0.78);",
      "  display: flex; flex-direction: column; gap: 14px;",
      "}",
      ".th-rc-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }",
      ".th-rc-kicker { font-family: var(--font-mono, monospace); font-size: 11px; font-weight: 700; color: var(--color-accent, oklch(77.5% 0.095 74)); letter-spacing: 0.06em; }",
      ".th-rc-title { margin: 3px 0 0; font-family: var(--font-display, 'Instrument Serif', 'Source Han Serif SC', serif); font-size: clamp(20px, 2.2vw, 26px); font-weight: 600; color: var(--color-ink, oklch(94.8% 0.006 240)); }",
      ".th-rc-proof { display: flex; align-items: flex-start; gap: 8px; padding: 8px 11px; border-radius: 10px; background: oklch(19.5% 0.036 162 / 0.55); border: 1px solid oklch(74% 0.135 162 / 0.45); color: oklch(91% 0.05 162); font-size: 12.5px; line-height: 1.5; }",
      ".th-rc-compare { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }",
      ".th-rc-box { padding: 12px 14px; border-radius: 12px; background: oklch(13% 0.011 258); border: 1px solid oklch(27% 0.014 254); }",
      ".th-rc-box-lbl { font-size: 11.5px; color: var(--color-muted, oklch(74% 0.014 248)); margin-bottom: 6px; }",
      ".th-rc-pair { display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap; }",
      ".th-rc-ai { font-family: var(--font-mono, monospace); font-size: 24px; font-weight: 800; color: var(--color-cyan, oklch(80% 0.11 212)); font-variant-numeric: tabular-nums; }",
      ".th-rc-vs { font-size: 12px; color: var(--color-muted, oklch(68% 0.014 248)); }",
      ".th-rc-manual { font-family: var(--font-mono, monospace); font-size: 16px; font-weight: 700; color: oklch(72% 0.02 248); text-decoration: line-through; text-decoration-color: oklch(64.5% 0.195 24 / 0.8); font-variant-numeric: tabular-nums; }",
      ".th-rc-kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }",
      ".th-rc-kpi { padding: 11px 12px; border-radius: 12px; background: oklch(18.5% 0.013 256); border: 1px solid oklch(29% 0.015 254); box-shadow: inset 0 1px 0 oklch(96% 0.008 240 / 0.06); }",
      ".th-rc-kpi.is-hero { background: oklch(20% 0.04 162 / 0.62); border-color: oklch(74% 0.135 162 / 0.68); }",
      ".th-rc-kpi.is-risk { background: oklch(20% 0.042 24 / 0.52); border-color: oklch(64.5% 0.195 24 / 0.58); }",
      ".th-rc-kpi-k { font-size: 11px; color: var(--color-muted, oklch(75% 0.014 248)); }",
      ".th-rc-kpi-v { font-family: var(--font-mono, monospace); font-size: clamp(18px, 1.9vw, 23px); font-weight: 800; margin-top: 4px; color: var(--color-ink, oklch(94.8% 0.006 240)); font-variant-numeric: tabular-nums; }",
      ".th-rc-kpi.is-hero .th-rc-kpi-v { color: oklch(88% 0.13 162); }",
      ".th-rc-kpi.is-risk .th-rc-kpi-v { color: oklch(88% 0.11 24); }",
      ".th-slider-box { padding: 12px 14px; border-radius: 12px; background: oklch(13.2% 0.011 258); border: 1px solid oklch(28% 0.015 254); display: flex; flex-direction: column; gap: 8px; }",
      ".th-slider-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }",
      ".th-slider-val { font-family: var(--font-mono, monospace); font-size: 16px; font-weight: 800; color: var(--color-accent, oklch(82% 0.10 74)); font-variant-numeric: tabular-nums; }",
      ".th-presets { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }",
      ".th-preset-chip {",
      "  display: inline-flex; align-items: center; gap: 4px; padding: 4px 10px; border-radius: 999px; cursor: pointer;",
      "  font-family: inherit; font-size: 11px; font-weight: 600;",
      "  background: oklch(18.5% 0.013 256); color: var(--color-muted, oklch(76% 0.014 248));",
      "  border: 1px solid oklch(30% 0.015 254);",
      "  transition: background-color 160ms cubic-bezier(0.16, 1, 0.3, 1), border-color 160ms cubic-bezier(0.16, 1, 0.3, 1), color 160ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-preset-chip:hover { background: oklch(23% 0.016 254); color: var(--color-ink, oklch(94.8% 0.006 240)); }",
      ".th-preset-chip.is-active { background: oklch(77.5% 0.095 74 / 0.20); border-color: oklch(77.5% 0.095 74 / 0.65); color: var(--color-accent, oklch(84% 0.10 74)); }",
      ".th-range { width: 100%; height: 6px; accent-color: oklch(77.5% 0.095 74); cursor: pointer; }",
      ".th-slider-note { font-size: 11.5px; color: var(--color-muted, oklch(70% 0.014 248)); line-height: 1.5; }",
      ".th-rc-actions { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }",
      ".th-cta-primary {",
      "  display: inline-flex; align-items: center; justify-content: center; gap: 7px;",
      "  min-height: 44px; padding: 0 18px; border-radius: 11px; cursor: pointer;",
      "  font-family: inherit; font-size: 13.5px; font-weight: 700;",
      "  background: var(--color-accent, oklch(77.5% 0.095 74)); color: oklch(14% 0.015 258);",
      "  border: 1px solid oklch(86% 0.08 74);",
      "  transition: transform 80ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-cta-primary:hover { background: oklch(83% 0.095 74); }",
      ".th-cta-primary:active { transform: scale(0.97); }",
      ".th-cta-secondary {",
      "  display: inline-flex; align-items: center; justify-content: center; gap: 6px;",
      "  min-height: 44px; padding: 0 14px; border-radius: 11px; cursor: pointer;",
      "  font-family: inherit; font-size: 13px; font-weight: 600;",
      "  background: var(--color-surface-elev, oklch(19.5% 0.014 254)); color: var(--color-ink, oklch(94.8% 0.006 240));",
      "  border: 1px solid var(--color-border, oklch(32% 0.015 254));",
      "  transition: transform 80ms cubic-bezier(0.16, 1, 0.3, 1), background-color 180ms cubic-bezier(0.16, 1, 0.3, 1);",
      "}",
      ".th-cta-secondary:hover { background: oklch(24% 0.016 254); }",
      ".th-cta-secondary:active { transform: scale(0.97); }",

      /* === RESPONSIVE: TABLET & MOBILE (<= 900px cleanly stacked scrollable) === */
      "@media (max-width: 1040px) {",
      "  dialog#demo-theater-dialog { width: 98vw; max-width: 98vw; height: 95dvh; max-height: 95dvh; }",
      "  .th-hook-pill { display: none; }",
      "}",
      "@media (max-width: 900px) {",
      "  .th-top-odo { display: inline-flex; }",
      "  .th-body { display: flex; flex-direction: column; overflow-y: auto; overflow-x: hidden; }",
      "  .th-stage-pane { flex: 0 0 auto; overflow: visible; border-right: none; border-bottom: 1px solid var(--color-border, oklch(30.5% 0.014 254)); }",
      "  .th-xray-pane { flex: 0 0 auto; overflow: visible; }",
      "  .th-app-window { min-height: 240px; }",
      "  .th-win-body { overflow: visible; }",
      "  .th-term-card { min-height: 150px; max-height: 220px; }",
      "}",
      "@media (max-width: 640px) {",
      "  dialog#demo-theater-dialog { width: 100vw; max-width: 100vw; height: 100dvh; max-height: 100dvh; }",
      "  .th-shell { border-radius: 0; border-left: none; border-right: none; }",
      "  .th-topbar { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; padding: 8px 10px; gap: 6px 8px; }",
      "  .th-top-left { grid-column: 1; grid-row: 1; gap: 7px; }",
      "  .th-close-btn { grid-column: 2; grid-row: 1; min-width: 34px; height: 34px; padding: 0; }",
      "  .th-top-right { grid-column: 1 / -1; grid-row: 2; width: 100%; justify-content: flex-start; gap: 5px; }",
      "  .th-mod-name { font-size: 15px; }",
      "  .th-mod-sub { display: none; }",
      "  .th-mob-tabs { display: inline-flex; margin-left: auto; }",
      "  .th-share-lbl { display: none; }",
      "  .th-bilingual-bar { padding: 4px 10px; font-size: 10.5px; }",
      "  .th-body[data-mob-tab='stage'] .th-xray-pane { display: none; }",
      "  .th-body[data-mob-tab='xray'] .th-stage-pane { display: none; }",
      "  .th-stage-pane, .th-xray-pane { padding: 8px 10px; gap: 7px; border-bottom: none; }",
      "  .th-win-chrome { order: 1; }",
      "  .th-win-pills { order: 2; }",
      "  .th-win-dock { order: 3; padding: 6px 10px 0; }",
      "  .th-win-pinned { order: 4; padding: 6px 10px 0; }",
      "  .th-win-body { order: 5; padding: 6px 10px 8px; }",
      "  .th-controls { padding: 6px 10px 8px; gap: 5px; }",
      "  .th-timeline-wrap { padding: 5px 0; }",
      "  .th-ctrl-row { flex-wrap: nowrap; gap: 4px; }",
      "  .th-ctrl-group { flex-wrap: nowrap; gap: 4px; }",
      "  .th-ctrl-row .th-btn-lbl, .th-timecode { display: none; }",
      "  .th-icon-btn { min-width: 34px; height: 34px; padding: 0 8px; font-size: 11.5px; }",
      "  .th-top-right .th-icon-btn { min-width: 30px; height: 28px; padding: 0 6px; }",
      "  .th-nav-pair .th-icon-btn { min-width: 28px; height: 28px; padding: 0 5px; }",
      "  .th-ats-funnel { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .th-risk-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }",
      "  .th-doc-split, .th-gw-top, .th-qa-split, .th-diff-box, .th-rc-compare { grid-template-columns: 1fr; }",
      "  .th-fin-row { grid-template-columns: minmax(0, 1fr) auto; }",
      "  .th-fin-row .th-row-c2 { grid-column: 1 / -1; }",
      "  .th-ledger-row { grid-template-columns: 6px 22px minmax(0, 1fr) auto; }",
      "  .th-ledger-row .th-row-c2 { grid-column: 3 / -1; }",
      "  .th-ats-card, .th-crm-item { grid-template-columns: 30px minmax(0, 1fr) auto; }",
      "  .th-fin-row .th-tag, .th-ledger-row .th-tag, .th-ats-card .th-tag, .th-crm-item .th-tag { justify-self: start; width: fit-content; }",
      "  .th-ats-card .th-tag, .th-crm-item .th-tag { grid-column: 2 / 3; }",
      "  .th-ledger-row .th-tag { grid-column: 3 / 4; }",
      "  .th-kpi-deck { grid-template-columns: 1fr; }",
      "  .th-rc-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
      "  .th-layers-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }",
      "  .th-receipt { padding: 14px; }",
      "  .th-rc-actions { flex-direction: column; align-items: stretch; }",
      "}",
      "@media (pointer: coarse) {",
      "  .th-esc-lbl { display: none; }",
      "}",

      /* === PREFERS-REDUCED-MOTION === */
      "@media (prefers-reduced-motion: reduce) {",
      "  .th-laser-beam, .th-human-cue, .th-win-intercept-pill, .th-catch-card, .th-catch-banner, .th-dash-flow, .th-wave-bars span, .th-pulse-beacon {",
      "    animation: none !important;",
      "  }",
      "  .th-icon-btn, .th-step-dot, .th-step-banner, .th-app-window, .th-ats-node, .th-ats-fill, .th-layer-node, .th-finale, .th-cta-primary, .th-cta-secondary, .th-toast, .th-preset-chip, .th-mob-tab, .th-risk-node {",
      "    transition: none !important;",
      "  }",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  /* --------------------------------------------------------------------------
   * 6. Eight Bespoke Domain Stage Renderers (Left 62%, 100% Dynamic Data)
   * -------------------------------------------------------------------------- */
  function shouldShowDiffBox(mod, step, stepIdx, kind) {
    if (kind === "intercept") return false;
    var total = (mod && mod.steps && mod.steps.length) || 0;
    return (
      kind === "action" ||
      (step && (step.visual_effect === "close" || step.visual_effect === "dispatch")) ||
      (total > 0 && stepIdx >= total - 1)
    );
  }

  function renderDiffBox(stageData) {
    var hb = stageData && stageData.highlight_box;
    if (!hb) return "";
    var lang = getLang();
    var defBefore =
      lang === "zh-Hant"
        ? "傳統人工"
        : lang === "ja"
        ? "従来手作業"
        : lang === "ko"
        ? "기존 수작업"
        : lang === "en"
        ? "Legacy Manual"
        : "传统人工";
    var defAfter =
      lang === "zh-Hant"
        ? "AI 穿透校驗"
        : lang === "ja"
        ? "AI 自動検証"
        : lang === "ko"
        ? "AI 교차 검증"
        : lang === "en"
        ? "AI X-Ray Verification"
        : "AI 穿透校验";
    return (
      '<div class="th-diff-box">' +
      '<div class="th-diff-title">' + iconSvg("diamond", 11) + "<span>" + esc(hb.title || "") + "</span></div>" +
      '<div class="th-diff-col th-diff-before">' +
      '<span class="th-diff-lbl">' + esc(hb.before_label || defBefore) + "</span>" +
      escNoOrphan(hb.before_text || "") +
      "</div>" +
      '<div class="th-diff-col th-diff-after">' +
      '<span class="th-diff-lbl">' + esc(hb.after_label || defAfter) + "</span>" +
      escNoOrphan(hb.after_text || "") +
      "</div>" +
      "</div>"
    );
  }

  function renderCatchCallout(mod, step, kind) {
    if (kind !== "intercept") return "";
    var title =
      step.catch_title ||
      step.catch_banner ||
      tr("th_intercept_label", "精准风控拦截", "Precision Risk Interception");
    var detail = step.catch_detail || mod.accuracy_proof || step.subtitle || "";
    return (
      '<div class="th-catch-card th-catch-banner" role="status">' +
      '<div class="th-catch-head">' + iconSvg("intercept", 14) + "<span>" + esc(title) + "</span></div>" +
      '<p class="th-catch-body">' + escNoOrphan(detail) + "</p>" +
      "</div>"
    );
  }

  function renderVerdictBar(mod, step, kind) {
    if (
      kind !== "action" &&
      step.visual_effect !== "close" &&
      step.visual_effect !== "dispatch"
    ) {
      return "";
    }
    var msg = (mod.stage_data && mod.stage_data.verdict_banner) || mod.accuracy_proof || "";
    if (!msg) return "";
    return (
      '<div class="th-verdict-bar">' + iconSvg("check", 14) + "<span>" + escNoOrphan(msg) + "</span></div>"
    );
  }

  function renderDockSlot(mod, step, kind) {
    return renderCatchCallout(mod, step, kind) + renderVerdictBar(mod, step, kind);
  }

  function renderHumanCue(kind) {
    if (kind !== "human") return "";
    var lang = getLang();
    var msg =
      lang === "ja"
        ? "全工程で唯一の人手トリガー · 以降はAIが完全自動で完結"
        : lang === "ko"
        ? "전체 공정 유일한 수동 트리거 · 이후 AI가 완전 자동 종결"
        : lang === "en"
        ? "Only human trigger — AI takes over autonomously next"
        : lang === "zh-Hant"
        ? "全流程唯一人工觸發點 · 後續由 AI 全自動接管閉環"
        : "全流程唯一人工触发点 · 后续由 AI 全自动接管闭环";
    return (
      '<div class="th-human-cue">' +
      iconSvg("pointer", 13) +
      "<span>" +
      esc(msg) +
      "</span></div>"
    );
  }

  function rowHighlightClass(row, step, kind) {
    var hl = isRowHighlighted(row, step);
    if (!hl) return "";
    if (row.status === "block" || kind === "intercept") return " is-hl-block";
    if (kind === "flash") return " is-hl-flash";
    if (kind === "rule") return " is-hl-rule";
    return " is-hl-pass";
  }

  function isNonPersonRowLabel(col1) {
    var s = String(col1 || "");
    return /(#|其余|其餘|版权|版權|协议|協議|劳务|勞務|位|批次|Remaining|Batch|Copyright|Agreement|Contract|Tax|Active|Summary)/i.test(s);
  }

  function renderAtsAvatar(row, st) {
    if (isNonPersonRowLabel(row && row.col1)) {
      var ico = st === "block" ? "shield" : st === "warn" ? "doc" : st === "pass" ? "check" : "doc";
      var cls = st === "block" ? " is-ico-block" : st === "warn" ? " is-ico-warn" : " is-ico-pass";
      return '<div class="th-avatar' + cls + '">' + iconSvg(ico, 14) + "</div>";
    }
    var initials = String((row && row.col1) || "C").slice(0, 2);
    return '<div class="th-avatar">' + esc(initials) + "</div>";
  }

  function deriveStepFunnelNodes(mod) {
    var lang = getLang();
    var nonZh = isNonZh();
    if (mod.id === "M31") {
      if (lang === "ja") {
        return [
          { code: "A1", lbl: "要件集約", w: 100 },
          { code: "B1", lbl: "0-Tok硬選別", w: 72 },
          { code: "C1", lbl: "Flash評価", w: 46 },
          { code: "D1", lbl: "詐称・競業阻止", w: 28 },
          { code: "E1", lbl: "Top3面談確定", w: 16 }
        ];
      }
      if (lang === "ko") {
        return [
          { code: "A1", lbl: "채용 접수", w: 100 },
          { code: "B1", lbl: "0-Tok 1차필터", w: 72 },
          { code: "C1", lbl: "Flash 채점", w: 46 },
          { code: "D1", lbl: "허위·경업차단", w: 28 },
          { code: "E1", lbl: "Top3 면접확정", w: 16 }
        ];
      }
      if (lang === "zh-Hant") {
        return [
          { code: "A1", lbl: "需求匯聚", w: 100 },
          { code: "B1", lbl: "0-Token硬篩", w: 72 },
          { code: "C1", lbl: "Flash語意評", w: 46 },
          { code: "D1", lbl: "背調防偽攔截", w: 28 },
          { code: "E1", lbl: "約面與終審", w: 16 }
        ];
      }
      return [
        { code: "A1", lbl: nonZh ? "Intake" : "需求汇聚", w: 100 },
        { code: "B1", lbl: nonZh ? "0-Tok Sieve" : "0-Token硬筛", w: 72 },
        { code: "C1", lbl: nonZh ? "Flash Rubric" : "Flash语义评", w: 46 },
        { code: "D1", lbl: nonZh ? "Fraud Guard" : "背调防伪拦截", w: 28 },
        { code: "E1", lbl: nonZh ? "Top-3 Offer" : "约面与终审", w: 16 }
      ];
    }
    if (mod.id === "M30") {
      if (lang === "ja") {
        return [
          { code: "L1", lbl: "受入検証", w: 100, stepIndex: 0 },
          { code: "L2", lbl: "契約期限", w: 80, stepIndex: 1 },
          { code: "L3", lbl: "納品重複照合", w: 62, stepIndex: 2 },
          { code: "L4", lbl: "税務帯警告", w: 44, stepIndex: 3 },
          { code: "L5", lbl: "更新クロージング", w: 26, stepIndex: 4 }
        ];
      }
      if (lang === "ko") {
        return [
          { code: "L1", lbl: "온보딩 검증", w: 100, stepIndex: 0 },
          { code: "L2", lbl: "계약 만료 체크", w: 80, stepIndex: 1 },
          { code: "L3", lbl: "산출물 중복차단", w: 62, stepIndex: 2 },
          { code: "L4", lbl: "세무구간 경보", w: 44, stepIndex: 3 },
          { code: "L5", lbl: "갱신 자동종결", w: 26, stepIndex: 4 }
        ];
      }
      if (lang === "zh-Hant") {
        return [
          { code: "L1", lbl: "准入核驗", w: 100, stepIndex: 0 },
          { code: "L2", lbl: "協議效期", w: 80, stepIndex: 1 },
          { code: "L3", lbl: "交付查重", w: 62, stepIndex: 2 },
          { code: "L4", lbl: "稅檔預警", w: 44, stepIndex: 3 },
          { code: "L5", lbl: "續簽閉環", w: 26, stepIndex: 4 }
        ];
      }
      return [
        { code: "L1", lbl: nonZh ? "Onboarding" : "准入核验", w: 100, stepIndex: 0 },
        { code: "L2", lbl: nonZh ? "Contract Term" : "协议效期", w: 80, stepIndex: 1 },
        { code: "L3", lbl: nonZh ? "Deliverable Dedup" : "交付查重", w: 62, stepIndex: 2 },
        { code: "L4", lbl: nonZh ? "Tax Bracket Alert" : "税档预警", w: 44, stepIndex: 3 },
        { code: "L5", lbl: nonZh ? "Renewal Loop" : "续签闭环", w: 26, stepIndex: 4 }
      ];
    }
    var steps = mod.steps || [];
    var picked = [];
    if (steps.length <= 5) {
      for (var i = 0; i < steps.length; i++) picked.push({ idx: i, st: steps[i] });
    } else {
      var idxs = [0, 1, 2, 3, steps.length - 1];
      for (var j = 0; j < idxs.length; j++) picked.push({ idx: idxs[j], st: steps[idxs[j]] });
    }
    var widths = [100, 78, 56, 38, 22];
    var out = [];
    for (var k = 0; k < picked.length; k++) {
      var st = picked[k].st || {};
      var sKind = getStepKind(st);
      var lbl = "";
      if (nonZh) {
        lbl = getStepMeta(sKind).badge;
      } else {
        var raw = String(st.title || "")
          .replace(/^精准风控拦截[：:]\s*/, "")
          .replace(/^DeepSeek-Flash\s*/i, "Flash ")
          .replace(/^0-Token\s*/i, "0-Tok ")
          .replace(/（[^）]*）/g, "")
          .trim();
        lbl = raw.length > 9 ? raw.slice(0, 9) : raw || getStepMeta(sKind).badge;
      }
      out.push({
        code: "S" + (picked[k].idx + 1),
        lbl: lbl,
        w: widths[k] || 22,
        stepIndex: picked[k].idx
      });
    }
    return out;
  }

  function renderM32RiskRadar(mod, step, stepIdx, kind) {
    var lang = getLang();
    var names =
      lang === "zh-Hant"
        ? ["拜訪頻次", "週報時效", "商機停滯", "工單解決", "工時負荷", "線索響應"]
        : lang === "ja"
        ? ["訪問頻度", "週報遅延", "案件停滞", "一次解決", "残業負荷", "リード応答"]
        : lang === "ko"
        ? ["방문 빈도", "주간보고", "기회 정체", "티켓 해결", "근무 부하", "리드 응답"]
        : lang === "en"
        ? ["Visits", "Report SLA", "Stalled Ops", "Ticket Fix", "Overtime", "Lead SLA"]
        : ["拜访频次", "周报时效", "商机停滞", "工单解决", "工时负荷", "线索响应"];
    var triggeredVals = ["-42%", "+4d", "78%", "69%", "3w+", "19.5h"];
    var baseWeights = ["W 20%", "W 15%", "W 20%", "W 15%", "W 15%", "W 15%"];
    var alertMode = kind === "intercept" || stepIdx >= 3;
    var scanMode = stepIdx === 1 || stepIdx === 2;
    var statusTxt = alertMode ? "5/6 TRIGGERED" : scanMode ? "8W DRIFT SCAN" : "6-FACTOR MODEL";
    var statusCls = alertMode ? "th-amt-block" : "th-amt-pass";

    var nodesHtml = '<div class="th-risk-strip">';
    for (var i = 0; i < 6; i++) {
      var cls = "th-risk-node";
      if (alertMode) {
        cls += i < 5 ? " is-alert" : " is-warn";
      } else if (scanMode) {
        cls += " is-scan";
      }
      var barW = alertMode ? (i < 5 ? 92 : 68) : scanMode ? 55 + (i % 3) * 12 : 34;
      var barColor =
        alertMode && i < 5
          ? "oklch(64.5% 0.195 24)"
          : alertMode
          ? "oklch(78% 0.14 76)"
          : "oklch(76.5% 0.105 212)";
      nodesHtml +=
        '<div class="' + cls + '">' +
        '<div class="th-risk-lbl" title="' + esc(names[i]) + '">' + esc(names[i]) + "</div>" +
        '<div class="th-risk-val">' + esc(alertMode ? triggeredVals[i] : baseWeights[i]) + "</div>" +
        '<svg width="100%" height="5" viewBox="0 0 60 5" aria-hidden="true" style="display:block;margin-top:3px">' +
        '<rect x="0" y="1" width="60" height="3" rx="1.5" fill="oklch(26% 0.014 254)"/>' +
        '<rect x="0" y="1" width="' + Math.round((barW / 100) * 60) + '" height="3" rx="1.5" fill="' + barColor + '"/>' +
        "</svg>" +
        "</div>";
    }
    nodesHtml += "</div>";

    return (
      '<div class="th-svg-stage-card">' +
      '<div class="th-svg-stage-head"><span>' +
      esc(tr("th_stage_m32_title", "6 因子行为漂移风险权重雷达", "6-Factor Drift Risk Weight Radar")) +
      '</span><span class="th-amt ' + statusCls + '">' + esc(statusTxt) + "</span></div>" +
      nodesHtml +
      "</div>"
    );
  }

  function renderStageATS(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var pinnedHtml = "";

    if (mod.id === "M32") {
      pinnedHtml = renderM32RiskRadar(mod, step, stepIdx, kind);
    } else {
      var stages = deriveStepFunnelNodes(mod);
      var activeFunnel = clamp(stepIdx, 0, stages.length - 1);
      if (mod.id !== "M31") {
        for (var sf = 0; sf < stages.length; sf++) {
          if (stages[sf].stepIndex <= stepIdx) activeFunnel = sf;
        }
      }
      var funnelHtml = '<div class="th-ats-funnel">';
      for (var i = 0; i < stages.length; i++) {
        var cls = "th-ats-node";
        if (i <= activeFunnel) cls += " is-lit";
        if (i === activeFunnel && kind === "intercept") cls += " is-alert";
        funnelHtml +=
          '<div class="' + cls + '">' +
          '<div class="th-ats-code">' + esc(stages[i].code) + "</div>" +
          '<div class="th-ats-lbl" title="' + esc(stages[i].lbl) + '">' + esc(stages[i].lbl) + "</div>" +
          '<div class="th-ats-bar"><div class="th-ats-fill" style="width:' +
          (i <= activeFunnel ? stages[i].w : 12) +
          '%"></div></div>' +
          "</div>";
      }
      funnelHtml += "</div>";
      if (mod.id === "M30") {
        pinnedHtml =
          '<div class="th-svg-stage-card">' +
          '<div class="th-svg-stage-head"><span>' +
          esc(tr("th_stage_m30_title", "外聘专家全生命周期风控链路", "External Expert Lifecycle Risk Bar")) +
          '</span><span class="th-amt ' + (kind === "intercept" ? "th-amt-block" : "th-amt-pass") + '">' +
          esc(kind === "intercept" ? "FREEZE · ¥24,500" : "92 EXPERTS · LIVE") +
          "</span></div>" +
          funnelHtml +
          "</div>";
      } else {
        pinnedHtml = funnelHtml;
      }
    }

    var cardsHtml = '<div class="th-ats-list">';
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      var hCls = rowHighlightClass(row, step, kind);
      var st = row.status || "pass";
      cardsHtml +=
        '<div class="th-ats-card th-row' + hCls + '">' +
        renderAtsAvatar(row, st) +
        '<div class="th-row-main"><div class="th-row-c1">' + esc(row.col1) + '</div><div class="th-row-c2">' + escNoOrphan(row.col2) + "</div></div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    cardsHtml += "</div>";

    return {
      pinned: pinnedHtml,
      body:
        renderHumanCue(kind) +
        cardsHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderStageFinanceXray(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var docId = (sd && sd.doc_id) || mod.id;
    var subDesc =
      (sd.highlight_box && sd.highlight_box.title) ||
      mod.human_touch_summary ||
      (isNonZh() ? "Real-time cross-ledger penetration & voucher verification" : "单据附件与历史台账实时穿透校验");
    var bridgeStatus =
      kind === "intercept"
        ? "INTERCEPT · " + docId
        : kind === "rule"
        ? "0-TOK RULE · " + docId
        : kind === "flash"
        ? "FLASH X-RAY · " + docId
        : "LEDGER SYNC · " + docId;

    var voucherHtml =
      '<div class="th-fin-voucher">' +
      '<div><div class="th-row-c1">' + esc(mod.case_title) + '</div><div class="th-row-c2">' + esc(subDesc) + "</div></div>" +
      '<div class="th-fin-bridge">' + iconSvg(kind === "intercept" ? "intercept" : "bolt", 13) + "<span>" + esc(bridgeStatus) + "</span></div>" +
      "</div>";

    var rowsHtml = '<div class="th-fin-rows">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      rowsHtml +=
        '<div class="th-fin-row' + hCls + '">' +
        '<div class="th-row-c1">' + esc(row.col1) + "</div>" +
        '<div class="th-row-c2">' + escNoOrphan(row.col2) + "</div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    rowsHtml += "</div>";

    return {
      pinned: voucherHtml,
      body:
        renderHumanCue(kind) +
        rowsHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function buildRedlineActionGuidance(row, st, idx) {
    if (row && row.redline_fix) return String(row.redline_fix);
    var lang = getLang();
    var refTag = "#" + (idx + 1 < 10 ? "0" + (idx + 1) : String(idx + 1));
    var lbl = row && row.col3 ? String(row.col3) : "";
    if (st === "block") {
      if (lang === "zh-Hant") {
        return "阻斷簽章 · 已生成 Word 修訂批註 " + refTag + " 並標記高危紅線" + (lbl ? "（" + lbl + "）" : "");
      }
      if (lang === "ja") {
        return "署名ブロック · Word変更履歴コメント " + refTag + " と高リスク代替条項を生成済み" + (lbl ? "（" + lbl + "）" : "");
      }
      if (lang === "ko") {
        return "서명 차단 · Word 수정 주석 " + refTag + " 및 고위험 대체 조항 자동 생성" + (lbl ? " (" + lbl + ")" : "");
      }
      if (lang === "en") {
        return "Signing blocked · Word tracked comment " + refTag + " & redline replacement drafted" + (lbl ? " (" + lbl + ")" : "");
      }
      return "阻断签章 · 已生成 Word 修订批注 " + refTag + " 并标记高危红线" + (lbl ? "（" + lbl + "）" : "");
    }
    if (st === "warn") {
      if (lang === "zh-Hant") {
        return "需業務負責人覆核 · 已嵌入補充承諾與風險提示條款 " + refTag;
      }
      if (lang === "ja") {
        return "担当者レビュー要 · 補足誓約条項およびリスク注記 " + refTag + " を挿入済み";
      }
      if (lang === "ko") {
        return "업무 담당자 검토 필요 · 보완 확약 조항 및 리스크 주석 " + refTag + " 삽입 완료";
      }
      if (lang === "en") {
        return "Owner review required · Supplemental covenant & risk annotation " + refTag + " inserted";
      }
      return "需业务负责人复核 · 已嵌入补充承诺与风险提示条款 " + refTag;
    }
    if (st === "pass") {
      if (lang === "zh-Hant") {
        return "條款合規通過 · 已核驗留痕並歸檔至修訂對照稿 " + refTag;
      }
      if (lang === "ja") {
        return "条項適合確認済み · 監査証跡を改訂対照稿 " + refTag + " に記録完了";
      }
      if (lang === "ko") {
        return "조항 적합 확인 · 감사 이력 검증 및 수정 대조본 " + refTag + " 기록 완료";
      }
      if (lang === "en") {
        return "Clause verified · Audit trail archived in redline export " + refTag;
      }
      return "条款合规通过 · 已核验留痕并归档至修订对照稿 " + refTag;
    }
    if (lang === "zh-Hant") return "輔助風險提示 · 已同步收錄至合約摘要 " + refTag;
    if (lang === "ja") return "補助リスク注記 · 契約サマリー " + refTag + " に記録済み";
    if (lang === "ko") return "보조 리스크 주석 · 계약 요약 " + refTag + " 에 기록 완료";
    if (lang === "en") return "Advisory note · Logged in contract risk summary " + refTag;
    return "辅助风险提示 · 已同步收录至合同摘要 " + refTag;
  }

  function renderStageContractRedline(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var clausesHtml = '<div class="th-doc-sheet">';
    var bubblesHtml = '<div class="th-redline-rail">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      var idxStr = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      var hasOwnNum = /(?:第\s*\d+|#\w+|§\d+)/.test(String(row.col1 || ""));
      var prefixHtml = hasOwnNum
        ? ""
        : '<span class="th-clause-num">' + idxStr + "</span>";
      clausesHtml +=
        '<div class="th-clause' + hCls + '">' +
        '<div class="th-row-c1">' + prefixHtml + esc(row.col1) + "</div>" +
        '<div class="th-row-c2' + (st === "block" ? " th-strike" : "") + '">' + escNoOrphan(row.col2) + "</div>" +
        "</div>";

      var actionIcon = st === "block" ? "intercept" : st === "warn" ? "shield" : "check";
      var actionText = buildRedlineActionGuidance(row, st, i);
      bubblesHtml +=
        '<div class="th-margin-bubble' + hCls + '">' +
        '<div class="th-margin-head">' +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>" +
        '<div class="th-redline-action is-' + esc(st) + '">' +
        iconSvg(actionIcon, 12) +
        "<span>" + esc(actionText) + "</span>" +
        "</div>" +
        "</div>";
    }
    clausesHtml += "</div>";
    bubblesHtml += "</div>";

    return {
      pinned: "",
      body:
        renderHumanCue(kind) +
        '<div class="th-doc-split">' + clausesHtml + bubblesHtml + "</div>" +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderStageLedgerPayroll(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var fxText =
      step.trace_logs && step.trace_logs[0]
        ? step.trace_logs[0]
        : "RECONCILE(ERP_LEDGER, T+0_SETTLEMENT) == 0.00";
    var fxBar =
      '<div class="th-fx-bar"><span class="th-fx-tag">fx</span><span>' +
      esc(fxText) +
      "</span></div>";

    var gridHtml = '<div class="th-ledger-grid">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      var idxStr = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
      gridHtml +=
        '<div class="th-ledger-row' + hCls + '">' +
        '<span class="th-heat th-heat-' + esc(st) + '"></span>' +
        '<span class="th-rownum">' + idxStr + "</span>" +
        '<div class="th-row-c1">' + esc(row.col1) + "</div>" +
        '<div class="th-row-c2">' + escNoOrphan(row.col2) + "</div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    gridHtml += "</div>";

    return {
      pinned: fxBar,
      body:
        renderHumanCue(kind) +
        gridHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function deriveGatewayBadge(mod) {
    // Derive cost/efficiency callout strictly from THIS module's own data (never hardcoded across modules)
    var pool = [
      mod.hook_badge || "",
      mod.accuracy_proof || "",
      (mod.stage_data && mod.stage_data.header_pills && mod.stage_data.header_pills.join(" ")) || ""
    ].join(" ");
    var pctMatch = pool.match(/(?:降本|直降|省|压降|节省|降低|-)[\s]*(\d+(?:\.\d+)?%)/);
    if (pctMatch && pctMatch[1]) {
      return "-" + pctMatch[1];
    }
    var econ = calcEconomics(mod, state.dailyVolume, state.rateMode);
    if (econ && econ.cacheHitRate > 0) {
      return Math.round(econ.cacheHitRate * 100) + "% KV";
    }
    return Math.round((econ && econ.speedupRatio) || 10) + "×";
  }

  function renderM40RagCard(mod, step, stepIdx, kind) {
    var isBlocked = stepIdx >= 1;
    var isCited = stepIdx >= 2;
    var isPurged = stepIdx >= 4 || kind === "action";
    var badgeTxt = isPurged
      ? "CITED · TEMP PURGED"
      : kind === "intercept"
      ? "REVOKED BLOCKED"
      : "SCOPE LOCKED";
    var badgeCls = kind === "intercept" ? "th-amt-block" : "th-amt-pass";

    var ragSvg =
      '<svg class="th-rag-svg" viewBox="0 0 420 64" fill="none" aria-hidden="true">' +
      '<rect x="3" y="14" width="112" height="36" rx="7" fill="oklch(20% 0.036 212)" stroke="oklch(76.5% 0.105 212)"/>' +
      '<text x="59" y="29" text-anchor="middle" fill="oklch(93% 0.06 212)" font-size="8.5" font-weight="700">@工艺质量库</text>' +
      '<text x="59" y="42" text-anchor="middle" fill="oklch(82% 0.11 162)" font-size="7.5" font-weight="700">[LOCKED]</text>' +
      '<path d="M115 26 C132 26 134 15 152 15" stroke="oklch(64.5% 0.195 24 / ' + (isBlocked ? "0.9" : "0.45") + ')" stroke-width="1.8" stroke-dasharray="3 3"/>' +
      '<path d="M115 38 C132 38 134 49 152 49" stroke="oklch(74% 0.135 162)" stroke-width="2.2" class="th-dash-flow"/>' +
      '<rect x="152" y="3" width="166" height="24" rx="6" fill="' + (isBlocked ? "oklch(22% 0.058 24 / 0.85)" : "oklch(19% 0.02 256)") + '" stroke="oklch(64.5% 0.195 24)"/>' +
      '<text x="160" y="18" fill="oklch(90% 0.08 24)" font-size="8.2" font-weight="700">WI-SMT-2024-03 [REVOKED]</text>' +
      (isBlocked ? '<line x1="158" y1="15" x2="292" y2="15" stroke="oklch(64.5% 0.195 24)" stroke-width="1.6"/>' : "") +
      '<rect x="152" y="37" width="166" height="24" rx="6" fill="' + (isCited ? "oklch(20% 0.045 162 / 0.88)" : "oklch(19% 0.02 256)") + '" stroke="oklch(74% 0.135 162)"/>' +
      '<text x="160" y="52" fill="oklch(92% 0.08 162)" font-size="8.2" font-weight="700">WI-SMT-2026-09 p.14 §3.2 [CITED]</text>' +
      '<rect x="328" y="14" width="89" height="36" rx="7" fill="' + (isPurged ? "oklch(20% 0.04 162 / 0.72)" : "oklch(21% 0.03 74 / 0.6)") + '" stroke="' + (isPurged ? "oklch(74% 0.135 162)" : "oklch(77.5% 0.095 74)") + '"/>' +
      '<text x="372.5" y="29" text-anchor="middle" fill="oklch(92% 0.05 240)" font-size="8" font-weight="700">PDF Temp</text>' +
      '<text x="372.5" y="42" text-anchor="middle" fill="' + (isPurged ? "oklch(86% 0.12 162)" : "oklch(86% 0.11 74)") + '" font-size="7.5" font-weight="700">' + (isPurged ? "[AUTO-PURGED]" : "[AUTO-PURGE]") + "</text>" +
      "</svg>";

    return (
      '<div class="th-svg-stage-card">' +
      '<div class="th-svg-stage-head"><span>' +
      esc(tr("th_stage_m40_title", "本体知识库范围锁与原文引文锚点", "Ontology RAG Scope-Lock & Citation Anchor")) +
      '</span><span class="th-amt ' + badgeCls + '">' + esc(badgeTxt) + "</span></div>" +
      ragSvg +
      "</div>"
    );
  }

  function renderStageAIGateway(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var pinnedHtml = "";

    if (mod.id === "M40") {
      pinnedHtml = renderM40RagCard(mod, step, stepIdx, kind);
    } else {
      var isRerouted = stepIdx >= 2;
      var dynamicBadge = deriveGatewayBadge(mod);
      var docId = (sd && sd.doc_id) || mod.id;
      var lang = getLang();
      var routeLbl =
        lang === "ja"
          ? "マルチモデル最適ルーティング"
          : lang === "ko"
          ? "멀티모델 게이트웨이 라우팅"
          : lang === "en"
          ? "Live Traffic Routing"
          : lang === "zh-Hant"
          ? "多模型閘道智慧路由"
          : "多模型网关智能路由";
      var curveLbl =
        lang === "ja"
          ? "Token コスト・効率曲線"
          : lang === "ko"
          ? "Token 비용·효율 곡선"
          : lang === "en"
          ? "Efficiency & Cost Curve"
          : lang === "zh-Hant"
          ? "Token 成本與效率曲線"
          : "Token 成本与效率曲线";

      var topoSvg =
        '<svg class="th-gw-svg" viewBox="0 0 280 78" fill="none" aria-hidden="true">' +
        '<rect x="4" y="24" width="60" height="30" rx="7" fill="oklch(21% 0.015 256)" stroke="oklch(38% 0.02 252)"/>' +
        '<text x="34" y="42" text-anchor="middle" fill="oklch(90% 0.01 240)" font-size="9" font-weight="700">Enterprise</text>' +
        '<rect x="94" y="24" width="64" height="30" rx="7" fill="oklch(21% 0.03 212)" stroke="oklch(76.5% 0.105 212)"/>' +
        '<text x="126" y="42" text-anchor="middle" fill="oklch(92% 0.06 212)" font-size="9" font-weight="700">AI Router</text>' +
        '<rect x="188" y="3" width="88" height="21" rx="6" fill="' + (isRerouted ? "oklch(20% 0.04 24)" : "oklch(22% 0.02 256)") + '" stroke="' + (isRerouted ? "oklch(64.5% 0.195 24)" : "oklch(36% 0.02 252)") + '"/>' +
        '<text x="232" y="16.5" text-anchor="middle" fill="oklch(88% 0.06 24)" font-size="8.5" font-weight="700">Legacy LLM</text>' +
        '<rect x="188" y="28.5" width="88" height="21" rx="6" fill="oklch(20% 0.04 212)" stroke="oklch(76.5% 0.105 212)"/>' +
        '<text x="232" y="42" text-anchor="middle" fill="oklch(92% 0.08 212)" font-size="8.5" font-weight="700">Flash KV-Cache</text>' +
        '<rect x="188" y="54" width="88" height="21" rx="6" fill="oklch(19% 0.04 162)" stroke="oklch(74% 0.135 162)"/>' +
        '<text x="232" y="67.5" text-anchor="middle" fill="oklch(90% 0.08 162)" font-size="8.5" font-weight="700">0-Tok Rule</text>' +
        '<path d="M64 39 L94 39" stroke="oklch(77.5% 0.095 74)" stroke-width="2" class="th-dash-flow"/>' +
        '<path d="M158 33 C172 33 174 13.5 188 13.5" stroke="oklch(64.5% 0.195 24 / ' + (isRerouted ? "0.45" : "0.9") + ')" stroke-width="1.8" stroke-dasharray="3 3"/>' +
        '<path d="M158 39 L188 39" stroke="oklch(76.5% 0.105 212)" stroke-width="2.4" class="th-dash-flow"/>' +
        '<path d="M158 45 C172 45 174 64.5 188 64.5" stroke="oklch(74% 0.135 162)" stroke-width="2.2" class="th-dash-flow"/>' +
        "</svg>";

      var dropX = clamp(45 + stepIdx * 34, 45, 208);
      var dropY = stepIdx >= 3 ? 62 : stepIdx >= 2 ? 38 : 15;
      var sparkSvg =
        '<svg class="th-gw-svg" viewBox="0 0 220 78" fill="none" aria-hidden="true">' +
        '<defs><linearGradient id="ytCostGrad" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0%" stop-color="oklch(74% 0.135 162 / 0.36)"/><stop offset="100%" stop-color="oklch(74% 0.135 162 / 0.02)"/>' +
        "</linearGradient></defs>" +
        '<path d="M6 15 L66 17 L108 19 L138 60 L214 64 L214 74 L6 74 Z" fill="url(#ytCostGrad)"/>' +
        '<path d="M6 15 L66 17 L108 19 L138 60 L214 64" stroke="oklch(74% 0.135 162)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="' + dropX + '" cy="' + dropY + '" r="4.5" fill="oklch(77.5% 0.095 74)" stroke="oklch(14% 0.01 258)" stroke-width="2"/>' +
        '<text x="144" y="51" fill="oklch(86% 0.12 162)" font-size="10" font-weight="800">' + esc(dynamicBadge) + "</text>" +
        "</svg>";

      pinnedHtml =
        '<div class="th-gw-top">' +
        '<div class="th-gw-card"><div class="th-gw-lbl"><span>' + esc(routeLbl) + '</span><span class="th-amt th-amt-pass">' + esc(docId) + "</span></div>" + topoSvg + "</div>" +
        '<div class="th-gw-card"><div class="th-gw-lbl"><span>' + esc(curveLbl) + '</span><span class="th-amt th-amt-pass">' + esc(dynamicBadge) + "</span></div>" + sparkSvg + "</div>" +
        "</div>";
    }

    var rowsHtml = '<div class="th-fin-rows">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      rowsHtml +=
        '<div class="th-fin-row' + hCls + '">' +
        '<div class="th-row-c1">' + esc(row.col1) + "</div>" +
        '<div class="th-row-c2">' + escNoOrphan(row.col2) + "</div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    rowsHtml += "</div>";

    return {
      pinned: pinnedHtml,
      body:
        renderHumanCue(kind) +
        rowsHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderM22FloorplanSvg(mod, step, stepIdx, kind) {
    var isFixed = kind === "action" || stepIdx >= 4;
    var isAlert = !isFixed && stepIdx >= 1;
    var dimColor = isFixed ? "oklch(74% 0.135 162)" : isAlert ? "oklch(64.5% 0.195 24)" : "oklch(76.5% 0.105 212)";
    var dimText = isFixed ? "1.28m OK" : isAlert ? "0.92m < 1.2m!" : "0.92m SCAN";
    var islandX = isFixed ? 114 : 134;
    var c03Y = isFixed ? 20 : 12;
    var gapColor = isFixed ? "oklch(74% 0.135 162)" : "oklch(64.5% 0.195 24)";
    var gapLabel = isFixed ? "18cm OK" : "3cm!";

    var cadSvg =
      '<svg class="th-cad-svg" viewBox="0 0 360 88" fill="none" aria-hidden="true">' +
      '<rect x="8" y="6" width="344" height="76" rx="4" fill="oklch(13.5% 0.014 258)" stroke="oklch(44% 0.024 252)" stroke-width="2"/>' +
      '<path d="M8 30 H352 M8 56 H352 M96 6 V82 M184 6 V82 M272 6 V82" stroke="oklch(28% 0.018 252 / 0.35)" stroke-width="1"/>' +
      '<rect x="16" y="14" width="66" height="58" rx="4" fill="oklch(19% 0.024 212 / 0.65)" stroke="oklch(76.5% 0.105 212 / 0.7)"/>' +
      '<text x="49" y="40" text-anchor="middle" fill="oklch(90% 0.06 212)" font-size="8" font-weight="700">BAR 1.52m</text>' +
      '<path d="M86 24 C98 32 98 54 86 64" stroke="oklch(76.5% 0.105 212 / 0.6)" stroke-width="1.5" stroke-dasharray="3 2"/>' +
      '<rect x="' + islandX + '" y="26" width="64" height="44" rx="4" fill="oklch(22% 0.022 256)" stroke="oklch(77.5% 0.095 74 / 0.85)" stroke-width="1.5"/>' +
      '<text x="' + (islandX + 32) + '" y="51" text-anchor="middle" fill="oklch(92% 0.05 74)" font-size="8" font-weight="700">ISLAND RACK</text>' +
      '<rect x="242" y="' + c03Y + '" width="56" height="22" rx="3" fill="' + (isFixed ? "oklch(20% 0.04 162 / 0.7)" : "oklch(22% 0.06 24 / 0.82)") + '" stroke="' + gapColor + '" stroke-width="1.5"/>' +
      '<text x="270" y="' + (c03Y + 14) + '" text-anchor="middle" fill="oklch(94% 0.04 240)" font-size="8" font-weight="700">C-03 COLD</text>' +
      '<circle cx="298" cy="' + (c03Y + 2) + '" r="4" fill="' + gapColor + '" class="' + (isAlert ? "th-pulse-beacon" : "") + '"/>' +
      '<text x="307" y="' + (c03Y + 6) + '" fill="' + gapColor + '" font-size="7.5" font-weight="800">' + gapLabel + "</text>" +
      '<line x1="352" y1="42" x2="352" y2="72" stroke="oklch(74% 0.135 162)" stroke-width="3.5"/>' +
      '<path d="M352 42 A22 22 0 0 0 330 64" stroke="oklch(74% 0.135 162 / 0.75)" stroke-width="1.2" stroke-dasharray="2 2"/>' +
      '<text x="328" y="77" text-anchor="middle" fill="oklch(86% 0.12 162)" font-size="7.5" font-weight="700">FIRE EXIT</text>' +
      '<line x1="' + (islandX + 66) + '" y1="54" x2="326" y2="54" stroke="' + dimColor + '" stroke-width="2" class="' + (isAlert ? "th-dash-flow" : "") + '"/>' +
      '<rect x="' + (islandX + 76) + '" y="44" width="76" height="17" rx="4" fill="oklch(13% 0.015 258)" stroke="' + dimColor + '"/>' +
      '<text x="' + (islandX + 114) + '" y="55.5" text-anchor="middle" fill="' + dimColor + '" font-size="8.2" font-weight="800">' + dimText + "</text>" +
      '<text x="16" y="80" fill="oklch(72% 0.014 248)" font-size="7.5" font-weight="700">120㎡ CAD BLUEPRINT</text>' +
      "</svg>";

    return (
      '<div class="th-svg-stage-card">' +
      '<div class="th-svg-stage-head"><span>' +
      esc(tr("th_stage_m22_title", "120㎡ 门店 CAD 平面与消防净宽校验", "120㎡ Store CAD & Fire-Clearance Check")) +
      '</span><span class="th-amt ' + (isFixed ? "th-amt-pass" : isAlert ? "th-amt-block" : "th-amt-info") + '">' +
      esc(dimText) +
      "</span></div>" +
      cadSvg +
      "</div>"
    );
  }

  function renderM60ColdChainSvg(mod, step, stepIdx, kind) {
    var isBreach = stepIdx >= 1 && stepIdx < 5;
    var isReused = stepIdx >= 2;
    var tempSvg =
      '<svg class="th-cold-svg" viewBox="0 0 210 74" fill="none" aria-hidden="true">' +
      '<rect x="4" y="24" width="202" height="36" rx="3" fill="oklch(74% 0.135 162 / 0.14)"/>' +
      '<line x1="4" y1="24" x2="206" y2="24" stroke="oklch(64.5% 0.195 24 / 0.85)" stroke-width="1.2" stroke-dasharray="4 3"/>' +
      '<line x1="4" y1="60" x2="206" y2="60" stroke="oklch(74% 0.135 162 / 0.55)" stroke-width="1" stroke-dasharray="3 3"/>' +
      '<text x="8" y="20" fill="oklch(86% 0.12 24)" font-size="7.5" font-weight="700">8°C MAX</text>' +
      '<text x="8" y="57" fill="oklch(84% 0.11 162)" font-size="7.5" font-weight="700">2°C MIN</text>' +
      '<polyline points="8,46 38,44 68,42 96,34 126,11 154,18 180,38 204,42" stroke="' + (isBreach ? "oklch(64.5% 0.195 24)" : "oklch(74% 0.135 162)") + '" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="126" cy="11" r="4" fill="oklch(64.5% 0.195 24)" class="' + (isBreach ? "th-pulse-beacon" : "") + '"/>' +
      '<rect x="134" y="4" width="68" height="15" rx="4" fill="oklch(22% 0.058 24 / 0.92)" stroke="oklch(64.5% 0.195 24)"/>' +
      '<text x="168" y="14" text-anchor="middle" fill="oklch(93% 0.06 24)" font-size="7.8" font-weight="800">9.4°C · #418</text>' +
      "</svg>";

    var phashColor = isReused ? "oklch(64.5% 0.195 24)" : "oklch(76.5% 0.105 212)";
    var phashSvg =
      '<svg class="th-cold-svg" viewBox="0 0 210 74" fill="none" aria-hidden="true">' +
      '<rect x="6" y="6" width="76" height="44" rx="5" fill="oklch(19% 0.02 256)" stroke="' + phashColor + '" stroke-width="1.5"/>' +
      '<path d="M16 38 L32 22 L46 32 L58 20 L72 38" stroke="oklch(76% 0.04 240)" stroke-width="1.4"/>' +
      '<text x="44" y="17" text-anchor="middle" fill="oklch(92% 0.04 240)" font-size="7.8" font-weight="700">#CL-8824</text>' +
      '<rect x="128" y="6" width="76" height="44" rx="5" fill="oklch(19% 0.02 256)" stroke="' + phashColor + '" stroke-width="1.5"/>' +
      '<path d="M138 38 L154 22 L168 32 L180 20 L194 38" stroke="oklch(76% 0.04 240)" stroke-width="1.4"/>' +
      '<text x="166" y="17" text-anchor="middle" fill="oklch(92% 0.04 240)" font-size="7.8" font-weight="700">#CL-7910</text>' +
      '<line x1="82" y1="28" x2="128" y2="28" stroke="' + phashColor + '" stroke-width="2" class="th-dash-flow"/>' +
      '<rect x="26" y="54" width="158" height="17" rx="4" fill="' + (isReused ? "oklch(22% 0.06 24 / 0.92)" : "oklch(19% 0.03 212 / 0.85)") + '" stroke="' + phashColor + '"/>' +
      '<text x="105" y="65.5" text-anchor="middle" fill="' + (isReused ? "oklch(93% 0.07 24)" : "oklch(90% 0.08 212)") + '" font-size="8" font-weight="800">' +
      (isReused ? "sim 0.992 · REUSED PHOTO" : "pHash 64-bit SCANNING...") +
      "</text>" +
      "</svg>";

    return (
      '<div class="th-gw-top">' +
      '<div class="th-gw-card"><div class="th-gw-lbl"><span>' +
      esc(tr("th_stage_m60_title", "2–8°C 冷链温控曲线", "2–8°C Cold-Chain Telemetry")) +
      '</span><span class="th-amt ' + (isBreach ? "th-amt-block" : "th-amt-pass") + '">9.4°C</span></div>' + tempSvg + "</div>" +
      '<div class="th-gw-card"><div class="th-gw-lbl"><span>pHash Visual Match</span><span class="th-amt ' + (isReused ? "th-amt-block" : "th-amt-info") + '">' +
      (isReused ? "sim 0.992" : "SCAN") +
      "</span></div>" + phashSvg + "</div>" +
      "</div>"
    );
  }

  function renderStageGrowthCRM(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var isVoiceMod = mod.id === "M23" || mod.id === "M24";
    var pinnedHtml = "";

    if (mod.id === "M22") {
      pinnedHtml = renderM22FloorplanSvg(mod, step, stepIdx, kind);
    } else if (mod.id === "M60") {
      pinnedHtml = renderM60ColdChainSvg(mod, step, stepIdx, kind);
    } else if (isVoiceMod) {
      var heights = [8, 16, 24, 13, 22, 26, 15, 11, 23, 20, 10, 18, 25, 14, 18, 22, 12, 20];
      var barsHtml = '<div class="th-wave-bars" aria-hidden="true">';
      for (var b = 0; b < heights.length; b++) {
        barsHtml +=
          '<span style="height:' + heights[b] + "px;animation-delay:" + ((b * 65) % 450) + 'ms"></span>';
      }
      barsHtml += "</div>";
      var voiceTitle =
        getLang() === "ja"
          ? "AI音声発信波形・私域シグナル検証"
          : getLang() === "ko"
          ? "AI 음성 발신 파형 · 프라이빗 도메인 검증"
          : getLang() === "en"
          ? "AI Outbound Voice & Private-Domain Signal"
          : getLang() === "zh-Hant"
          ? "AI 語音外呼波形 / 企微私域與防偽查重引擎"
          : "AI 语音外呼波形 / 企微私域与防伪查重引擎";
      pinnedHtml =
        '<div class="th-wave-card">' +
        '<div><div class="th-row-c1">' + esc(voiceTitle) + "</div>" +
        '<div class="th-row-c2">' + esc(mod.case_title) + "</div></div>" +
        barsHtml +
        "</div>";
    } else {
      var statusBadge =
        kind === "intercept"
          ? "RISK LOCKED"
          : kind === "rule"
          ? "0-TOK CHECK"
          : kind === "flash"
          ? "FLASH AUDIT"
          : "LIVE GUARD";
      pinnedHtml =
        '<div class="th-wave-card">' +
        '<div><div class="th-row-c1">' + esc((sd && sd.app_title) || mod.display_name || mod.name) + "</div>" +
        '<div class="th-row-c2">' + esc(mod.case_title) + "</div></div>" +
        '<div class="th-fin-bridge">' + iconSvg(kind === "intercept" ? "intercept" : "shield", 13) + "<span>" + esc(statusBadge + " · " + ((sd && sd.doc_id) || mod.id)) + "</span></div>" +
        "</div>";
    }

    var feedHtml = '<div class="th-crm-feed">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      feedHtml +=
        '<div class="th-crm-item' + hCls + '">' +
        renderAtsAvatar(row, st) +
        '<div class="th-row-main"><div class="th-row-c1">' + esc(row.col1) + '</div><div class="th-row-c2">' + escNoOrphan(row.col2) + "</div></div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    feedHtml += "</div>";

    return {
      pinned: pinnedHtml,
      body:
        renderHumanCue(kind) +
        feedHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderStageQALoop(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var chatHtml = '<div class="th-im-thread">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      chatHtml +=
        '<div class="th-im-msg' + hCls + '">' +
        '<div class="th-im-head">' +
        '<span class="th-row-c1">' + esc(row.col1) + "</span>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        "</div>" +
        '<div class="th-row-c2">' + escNoOrphan(row.col2) + "</div>" +
        "</div>";
    }
    chatHtml += "</div>";

    var hb = sd.highlight_box;
    var lang = getLang();
    var defQaTitle =
      lang === "ja"
        ? "規程引用と自律ルール抽出"
        : lang === "ko"
        ? "규정 인용 및 자가 진화 규칙 추출"
        : lang === "en"
        ? "Policy Citation & Self-Evolving Rule Extraction"
        : lang === "zh-Hant"
        ? "制度引文與自進化規則提煉"
        : "制度引文与自进化规则提炼";
    var defQaBefore =
      lang === "ja"
        ? "従来の反復対応"
        : lang === "ko"
        ? "기존 반복 응대"
        : lang === "en"
        ? "Manual Repetitive Q&A"
        : lang === "zh-Hant"
        ? "人工重複答疑"
        : "人工重复答疑";
    var qaBadge =
      mod.id === "M05"
        ? "NIGHTLY RULE WRITEBACK · v2." + (stepIdx + 1)
        : ((sd && sd.doc_id) || mod.id) + " · STEP " + (stepIdx + 1) + "/" + Math.max(1, (mod.steps || []).length);
    var ruleCard =
      '<div class="th-rule-panel">' +
      '<span class="th-rule-badge">' + esc(qaBadge) + "</span>" +
      '<div class="th-row-c1">' + esc((hb && hb.title) || defQaTitle) + "</div>" +
      '<div class="th-row-c2">' + escNoOrphan((hb && hb.after_text) || mod.accuracy_proof || "") + "</div>" +
      '<div class="th-diff-col th-diff-before"><span class="th-diff-lbl">' +
      esc((hb && hb.before_label) || defQaBefore) + "</span>" +
      escNoOrphan((hb && hb.before_text) || "") + "</div>" +
      "</div>";

    return {
      pinned: "",
      body: renderHumanCue(kind) + '<div class="th-qa-split">' + chatHtml + ruleCard + "</div>",
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderStageExecCockpit(mod, step, stepIdx, kind) {
    var sd = mod.stage_data;
    var rows = sd.rows || [];
    var lang = getLang();
    var fallbackPills =
      lang === "ja"
        ? ["T+0 経営サマリー", "異常原因ドリルダウン", "自動レポート配信"]
        : lang === "ko"
        ? ["T+0 경영 요약", "이상 원인 드릴다운", "자동 브리핑 발송"]
        : lang === "en"
        ? ["T+0 Exec Overview", "Root-Cause Drilldown", "Auto Daily Brief"]
        : lang === "zh-Hant"
        ? ["T+0 經營總覽", "異常根因鑽取", "自動簡報推播"]
        : ["T+0 经营总览", "异常根因钻取", "自动简报推送"];
    var pills = (sd.header_pills && sd.header_pills.length ? sd.header_pills : fallbackPills).slice(0, 3);
    var kpiHtml = '<div class="th-kpi-deck">';
    for (var p = 0; p < pills.length; p++) {
      var rawPill = String(pills[p] || "").trim();
      var lbl = "";
      var val = rawPill;
      var colonIdx = rawPill.search(/[:：]/);
      if (colonIdx > 0 && colonIdx < rawPill.length - 1) {
        lbl = rawPill.slice(0, colonIdx).trim();
        val = rawPill.slice(colonIdx + 1).trim();
      } else {
        var parts = rawPill.split(/\s+/);
        if (parts.length > 1) {
          lbl = parts[0];
          val = parts.slice(1).join(" ");
        }
      }
      var beacon = kind === "intercept" && p === 0 ? " is-beacon" : "";
      var singleCls = !lbl ? " is-single" : "";
      kpiHtml +=
        '<div class="th-kpi-tile' + beacon + singleCls + '">' +
        (lbl ? '<div class="th-kpi-k">' + esc(lbl) + "</div>" : "") +
        '<div class="th-kpi-v">' + esc(val) + "</div>" +
        "</div>";
    }
    kpiHtml += "</div>";

    var treeHtml = '<div class="th-causal-tree">';
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var st = row.status || "pass";
      var hCls = rowHighlightClass(row, step, kind);
      treeHtml +=
        '<div class="th-causal-node' + hCls + '">' +
        '<div class="th-row-main"><div class="th-row-c1">' + esc(row.col1) + '</div><div class="th-row-c2">' + escNoOrphan(row.col2) + "</div></div>" +
        '<span class="th-tag th-tag-' + esc(st) + '">' + esc(row.col3 || statusBadgeLabel(st)) + "</span>" +
        '<span class="th-amt th-amt-' + esc(st) + '">' + esc(row.amount || "") + "</span>" +
        "</div>";
    }
    treeHtml += "</div>";

    return {
      pinned: kpiHtml,
      body:
        renderHumanCue(kind) +
        treeHtml +
        (shouldShowDiffBox(mod, step, stepIdx, kind) ? renderDiffBox(sd) : ""),
      dock: renderDockSlot(mod, step, kind)
    };
  }

  function renderDomainStage(mod, step, stepIdx, kind) {
    switch (mod.stage_type) {
      case "ats":
        return renderStageATS(mod, step, stepIdx, kind);
      case "contract-redline":
        return renderStageContractRedline(mod, step, stepIdx, kind);
      case "ledger-payroll":
        return renderStageLedgerPayroll(mod, step, stepIdx, kind);
      case "ai-gateway":
        return renderStageAIGateway(mod, step, stepIdx, kind);
      case "growth-crm":
        return renderStageGrowthCRM(mod, step, stepIdx, kind);
      case "qa-loop":
        return renderStageQALoop(mod, step, stepIdx, kind);
      case "exec-cockpit":
        return renderStageExecCockpit(mod, step, stepIdx, kind);
      case "finance-xray":
      default:
        return renderStageFinanceXray(mod, step, stepIdx, kind);
    }
  }

  /* --------------------------------------------------------------------------
   * 7. Theater State & Core Controller
   * -------------------------------------------------------------------------- */
  var state = {
    initialized: false,
    dialogEl: null,
    isOpen: false,
    moduleId: null,
    rawMod: null,
    mod: null,
    mobileTab: "stage",
    playing: false,
    atFinale: false,
    stepIdx: 0,
    stepElapsedMs: 0,
    totalElapsedMs: 0,
    totalDurationMs: 1,
    stepStarts: [],
    stepEnds: [],
    cumTokensBefore: [],
    rateMode: readStoredRateMode(),
    speed: 1,
    dailyVolume: 30,
    lastRafTs: 0,
    rafId: 0,
    lastRenderedStepIdx: -1,
    lastLogCount: 0,
    scrubbing: false,
    previousActiveElement: null,
    toastTimerId: 0,
    addedSet: Object.create(null),
    boundHandlers: null
  };

  var dom = {};

  function showTheaterToast(msg) {
    if (!dom.toast) return;
    dom.toast.textContent = String(msg || "");
    dom.toast.classList.add("is-visible");
    if (state.toastTimerId) {
      clearTimeout(state.toastTimerId);
      state.toastTimerId = 0;
    }
    state.toastTimerId = setTimeout(function () {
      state.toastTimerId = 0;
      if (dom.toast) dom.toast.classList.remove("is-visible");
    }, 2600);
  }

  function isModuleInCart(id) {
    if (!id) return false;
    try {
      if (typeof NS.isInCart === "function") {
        return !!NS.isInCart(id);
      }
    } catch (_) {
      /* ignore */
    }
    return !!state.addedSet[id];
  }

  function getAdjacentModuleId(currentId, dir) {
    var core = getCore();
    var all =
      core && typeof core.getAllModules === "function"
        ? core.getAllModules()
        : [];
    var ids = [];
    for (var i = 0; i < all.length; i++) {
      if (all[i] && all[i].id) ids.push(all[i].id);
    }
    if (!ids.length) {
      ids = ["M31", "M06", "M12", "M01", "M02", "M34"];
    }
    var idx = ids.indexOf(currentId);
    if (idx < 0) return ids[0];
    var step = dir < 0 ? -1 : 1;
    return ids[(idx + step + ids.length) % ids.length];
  }

  function copyShareLink(modId) {
    if (!modId) return;
    var url = "";
    try {
      var u = new URL(root.location.href);
      u.searchParams.set("demo", modId);
      u.searchParams.delete("capture");
      url = u.toString();
    } catch (_) {
      url = "?demo=" + modId;
    }
    var okMsg = trVars(
      "toast_link_copied",
      { id: modId },
      "已复制直达链接（?demo=" + modId + "）",
      "Direct demo link copied (?demo=" + modId + ")"
    );
    var failLang = getLang();
    var failMsg =
      failLang === "ja"
        ? "ブラウザ制限によりコピーできませんでした。URL欄から手動コピーしてください"
        : failLang === "ko"
        ? "브라우저 제한으로 복사에 실패했습니다. 주소창 링크를 직접 복사해 주세요"
        : failLang === "en"
        ? "Copy blocked by browser — copy URL manually"
        : failLang === "zh-Hant"
        ? "瀏覽器限制自動複製，請手動複製網址列連結"
        : "浏览器限制自动复制，请手动复制地址栏链接";
    var fallback = function () {
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        (state.dialogEl || document.body).appendChild(ta);
        ta.select();
        ok = !!document.execCommand("copy");
        ta.parentNode.removeChild(ta);
      } catch (_) {
        ok = false;
      }
      showTheaterToast(ok ? okMsg : failMsg);
    };
    if (
      typeof navigator !== "undefined" &&
      navigator.clipboard &&
      typeof navigator.clipboard.writeText === "function"
    ) {
      navigator.clipboard
        .writeText(url)
        .then(function () {
          showTheaterToast(okMsg);
        })
        .catch(fallback);
    } else {
      fallback();
    }
  }

  function buildTimelineMetrics(mod) {
    var steps = mod.steps || [];
    var starts = [];
    var ends = [];
    var cumBefore = [];
    var t = 0;
    var hit = 0;
    var miss = 0;
    var out = 0;
    var zeroCount = 0;

    for (var i = 0; i < steps.length; i++) {
      var st = steps[i];
      var dur = Math.max(1200, Number(st.duration_ms) || 4000);
      starts.push(t);
      t += dur;
      ends.push(t);
      cumBefore.push({ hit: hit, miss: miss, out: out, zeroCount: zeroCount });
      hit += Number(st.tokens_hit) || 0;
      miss += Number(st.tokens_miss) || 0;
      out += Number(st.tokens_out) || 0;
      if (st.engine === "rule_0tok") zeroCount++;
    }
    state.stepStarts = starts;
    state.stepEnds = ends;
    state.cumTokensBefore = cumBefore;
    state.totalDurationMs = Math.max(1, t);
  }

  function formatTraceLineHtml(text) {
    var safe = esc(text);
    return safe.replace(/^(\[[A-Z0-9_ -]+\])/, function (m) {
      var upper = m.toUpperCase();
      var cls = "th-log-tag-rule";
      if (
        upper.indexOf("BLOCK") !== -1 ||
        upper.indexOf("INTERCEPT") !== -1 ||
        upper.indexOf("GUARD") !== -1 ||
        upper.indexOf("RISK") !== -1 ||
        upper.indexOf("ALERT") !== -1
      ) {
        cls = "th-log-tag-block";
      } else if (
        upper.indexOf("FLASH") !== -1 ||
        upper.indexOf("LLM") !== -1 ||
        upper.indexOf("AI") !== -1 ||
        upper.indexOf("SEMANTIC") !== -1
      ) {
        cls = "th-log-tag-flash";
      } else if (
        upper.indexOf("EVENT") !== -1 ||
        upper.indexOf("HUMAN") !== -1 ||
        upper.indexOf("INPUT") !== -1
      ) {
        cls = "th-log-tag-human";
      }
      return '<span class="' + cls + '">' + m + "</span>";
    });
  }

  function buildSkeleton(dialogEl) {
    dialogEl.innerHTML =
      '<div class="th-shell" data-el="shell" tabindex="-1" role="region" aria-label="Enterprise AI Interactive Theater">' +
      '  <header class="th-topbar">' +
      '    <div class="th-top-left">' +
      '      <span class="th-mod-id" data-el="mod-id">M01</span>' +
      '      <div class="th-top-titles">' +
      '        <h2 class="th-mod-name" data-el="mod-name"></h2>' +
      '        <p class="th-mod-sub" data-el="mod-sub"></p>' +
      "      </div>" +
      "    </div>" +
      '    <div class="th-top-right">' +
      '      <span class="th-top-odo" data-el="top-odo" aria-label="Live AI Cost">¥0.0000</span>' +
      '      <span class="th-hook-pill" data-el="hook-pill"></span>' +
      '      <div class="th-nav-pair" role="group" aria-label="Switch Module">' +
      '        <button type="button" class="th-icon-btn" data-action="mod-prev" aria-label="Previous Module">' + iconSvg("chevLeft", 13) + "</button>" +
      '        <button type="button" class="th-icon-btn" data-action="mod-next" aria-label="Next Module">' + iconSvg("chevRight", 13) + "</button>" +
      "      </div>" +
      '      <button type="button" class="th-icon-btn" data-action="share-link" aria-label="' + esc(tr("btn_share_demo", "复制直达链接", "Copy Link")) + '">' + iconSvg("link", 13) + ' <span class="th-share-lbl" data-el="lbl-share">' + esc(tr("btn_share_demo", "复制直达链接", "Copy Link")) + "</span></button>" +
      '      <div class="th-mob-tabs" role="tablist" aria-label="Theater View">' +
      '        <button type="button" class="th-mob-tab is-on" role="tab" aria-selected="true" data-action="mob-tab" data-tab="stage" data-el="mob-tab-stage">' + esc(tr("th_tab_stage", "实景舞台", "Stage")) + "</button>" +
      '        <button type="button" class="th-mob-tab" role="tab" aria-selected="false" data-action="mob-tab" data-tab="xray" data-el="mob-tab-xray">' + esc(tr("th_tab_xray", "X光与算力", "X-Ray")) + "</button>" +
      "      </div>" +
      "    </div>" +
      '    <button type="button" class="th-icon-btn th-close-btn" data-action="close" aria-label="' + esc(tr("th_close", "关闭剧场 (ESC)", "Close Theater (ESC)")) + '">' + iconSvg("close", 13) + ' <span class="th-esc-lbl" data-el="lbl-esc">Esc</span></button>' +
      "  </header>" +
      '  <div class="th-bilingual-bar" data-el="bilingual-bar" role="note"></div>' +
      '  <div class="th-body" data-el="body" data-mob-tab="stage">' +
      '    <section class="th-stage-pane" aria-label="Live Enterprise Stage">' +
      '      <div class="th-choreo-bar">' +
      '        <div class="th-boundary-chip" data-el="boundary-chip"></div>' +
      '        <div class="th-step-pills" data-el="step-pills"></div>' +
      "      </div>" +
      '      <div class="th-step-banner" data-el="step-banner" data-kind="human">' +
      '        <span class="th-actor-badge" data-el="actor-badge"></span>' +
      '        <div class="th-step-copy">' +
      '          <p class="th-step-title" data-el="step-title"></p>' +
      '          <p class="th-step-sub" data-el="step-sub"></p>' +
      "        </div>" +
      '        <span class="th-step-t" data-el="step-t">00:00</span>' +
      "      </div>" +
      '      <div class="th-app-window" data-el="app-window">' +
      '        <div class="th-laser-beam" aria-hidden="true"></div>' +
      '        <div class="th-win-chrome th-win-bar">' +
      '          <div class="th-win-chrome-left">' +
      '            <div class="th-win-dots" aria-hidden="true"><i></i><i></i><i></i></div>' +
      '            <span class="th-win-title" data-el="win-title"></span>' +
      "          </div>" +
      '          <div class="th-win-chrome-right">' +
      '            <span class="th-win-intercept-pill" data-el="win-intercept-pill">' + iconSvg("intercept", 12) + ' <span data-el="lbl-intercept-pill">精准风控拦截 · 规则锁定</span></span>' +
      '            <span class="th-win-docid" data-el="win-docid"></span>' +
      "          </div>" +
      "        </div>" +
      '        <div class="th-win-pills" data-el="win-pills"></div>' +
      '        <div class="th-win-pinned" data-el="win-pinned"></div>' +
      '        <div class="th-win-body" data-el="win-body"></div>' +
      '        <div class="th-win-dock" data-el="win-dock"></div>' +
      "      </div>" +
      "    </section>" +
      '    <aside class="th-xray-pane" aria-label="Under-the-Hood Engine X-Ray">' +
      '      <div class="th-pipeline-card">' +
      '        <div class="th-xray-section-title"><span data-el="lbl-engine-title">4-LAYER ENGINE X-RAY</span><span class="th-engine-pill" data-el="engine-status-pill"></span></div>' +
      '        <div class="th-layers-grid" data-el="layers-grid">' +
      '          <div class="th-layer-node" data-layer="0"><div class="th-layer-ico">' + iconSvg("bolt", 15) + '</div><div class="th-layer-name" data-el="l0">0-Token 规则</div></div>' +
      '          <div class="th-layer-node" data-layer="1"><div class="th-layer-ico">' + iconSvg("brain", 15) + '</div><div class="th-layer-name" data-el="l1">DeepSeek-Flash</div></div>' +
      '          <div class="th-layer-node" data-layer="2"><div class="th-layer-ico">' + iconSvg("shield", 15) + '</div><div class="th-layer-name" data-el="l2">交叉防错闸门</div></div>' +
      '          <div class="th-layer-node" data-layer="3"><div class="th-layer-ico">' + iconSvg("action", 15) + '</div><div class="th-layer-name" data-el="l3">自动动作总线</div></div>' +
      "        </div>" +
      '        <svg class="th-pipe-svg" viewBox="0 0 320 14" fill="none" aria-hidden="true">' +
      '          <line x1="36" y1="7" x2="284" y2="7" stroke="oklch(30% 0.015 254)" stroke-width="2" stroke-dasharray="4 4"/>' +
      '          <circle data-el="pipe-pulse" cx="36" cy="7" r="4" fill="oklch(76.5% 0.105 212)"/>' +
      "        </svg>" +
      "      </div>" +
      '      <div class="th-term-card">' +
      '        <div class="th-term-head"><span data-el="lbl-term-title">X-RAY TRACE TERMINAL</span><span data-el="term-mode">LIVE</span></div>' +
      '        <div class="th-term-body th-trace-body" data-el="term-body"></div>' +
      "      </div>" +
      '      <div class="th-odo-card">' +
      '        <div class="th-odo-head">' +
      '          <span class="th-xray-section-title" data-el="lbl-odo-title">DeepSeek-Flash 实时计费</span>' +
      '          <div class="th-rate-toggle" role="group" aria-label="DeepSeek-Flash Rate Mode">' +
      '            <button type="button" class="th-rate-btn is-on" data-action="rate" data-rate="off_peak">空闲最低价</button>' +
      '            <button type="button" class="th-rate-btn" data-action="rate" data-rate="peak">工作日高峰价</button>' +
      "          </div>" +
      "        </div>" +
      '        <div class="th-odo-hero">' +
      '          <div><div class="th-odo-hero-lbl" data-el="lbl-cum-cost">本次实时累计 AI 费用</div><div class="th-odo-hero-val" data-el="odo-cost">¥0.0000</div></div>' +
      '          <span class="th-odo-delta is-zero" data-el="odo-delta">+¥0.0000</span>' +
      "        </div>" +
      '        <div class="th-odo-grid">' +
      '          <div class="th-odo-cell"><div class="th-odo-k" data-el="lbl-zero-steps">0-Token 拦截步数</div><div class="th-odo-v is-em" data-el="odo-zero">0 步 · ¥0</div></div>' +
      '          <div class="th-odo-cell"><div class="th-odo-k" data-el="lbl-cache-rate">KV Cache 命中率</div><div class="th-odo-v" data-el="odo-cache">0.0%</div></div>' +
      '          <div class="th-odo-cell"><div class="th-odo-k" data-el="lbl-tok-in">缓存命中 / 新输入</div><div class="th-odo-v" data-el="odo-in">0 / 0</div></div>' +
      '          <div class="th-odo-cell"><div class="th-odo-k" data-el="lbl-tok-out">输出 Tokens</div><div class="th-odo-v" data-el="odo-out">0</div></div>' +
      "        </div>" +
      "      </div>" +
      "    </aside>" +
      '    <div class="th-finale" data-el="finale" aria-hidden="true">' +
      '      <div class="th-receipt" data-el="receipt"></div>' +
      "    </div>" +
      "  </div>" +
      '  <footer class="th-controls">' +
      '    <div class="th-timeline-wrap" data-el="timeline-wrap" role="slider" tabindex="0" aria-label="Playback Timeline" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">' +
      '      <div class="th-timeline-track" data-el="timeline-track"></div>' +
      '      <div class="th-tl-thumb" data-el="timeline-thumb"></div>' +
      "    </div>" +
      '    <div class="th-ctrl-row">' +
      '      <div class="th-ctrl-group">' +
      '        <button type="button" class="th-icon-btn is-active" data-action="play" aria-label="Play or Pause"></button>' +
      '        <button type="button" class="th-icon-btn" data-action="prev" aria-label="Previous Step"></button>' +
      '        <button type="button" class="th-icon-btn" data-action="next" aria-label="Next Step"></button>' +
      '        <span class="th-timecode" data-el="timecode">00:00.0 / 00:24.0</span>' +
      "      </div>" +
      '      <div class="th-ctrl-group">' +
      '        <button type="button" class="th-icon-btn" data-action="speed" aria-label="Playback Speed">1×</button>' +
      '        <button type="button" class="th-icon-btn" data-action="audio" aria-label="Toggle Sound Effects"></button>' +
      '        <button type="button" class="th-icon-btn is-accent" data-action="finale"></button>' +
      "      </div>" +
      "    </div>" +
      "  </footer>" +
      '  <div class="th-toast" data-el="toast" role="status" aria-live="polite"></div>' +
      "</div>";

    var nodes = dialogEl.querySelectorAll("[data-el]");
    dom = { dialog: dialogEl };
    for (var i = 0; i < nodes.length; i++) {
      dom[nodes[i].getAttribute("data-el")] = nodes[i];
    }
    dom.playBtn = dialogEl.querySelector('[data-action="play"]');
    dom.prevBtn = dialogEl.querySelector('[data-action="prev"]');
    dom.nextBtn = dialogEl.querySelector('[data-action="next"]');
    dom.speedBtn = dialogEl.querySelector('[data-action="speed"]');
    dom.audioBtn = dialogEl.querySelector('[data-action="audio"]');
    dom.finaleBtn = dialogEl.querySelector('[data-action="finale"]');
    dom.rateBtns = dialogEl.querySelectorAll('[data-action="rate"]');
    dom.layerNodes = dialogEl.querySelectorAll("[data-layer]");
    dom.mobTabs = dialogEl.querySelectorAll('[data-action="mob-tab"]');
  }

  function syncMobileTab(tab) {
    state.mobileTab = tab === "xray" ? "xray" : "stage";
    if (dom.body) {
      dom.body.setAttribute("data-mob-tab", state.mobileTab);
    }
    if (dom.mobTabs) {
      for (var i = 0; i < dom.mobTabs.length; i++) {
        var isOn = dom.mobTabs[i].getAttribute("data-tab") === state.mobileTab;
        dom.mobTabs[i].classList.toggle("is-on", isOn);
        dom.mobTabs[i].setAttribute("aria-selected", isOn ? "true" : "false");
      }
    }
  }

  function updateChromeLocale() {
    if (!dom.dialog) return;
    if (dom["lbl-engine-title"]) {
      dom["lbl-engine-title"].textContent = tr("th_xray_title", "底层四层引擎 X 光透视", "4-Layer Engine X-Ray");
    }
    if (dom["lbl-intercept-pill"]) {
      dom["lbl-intercept-pill"].textContent =
        tr("th_intercept_label", "精准风控拦截", "Risk Intercepted") +
        " · " +
        tr("th_rule_locked", "规则锁定", "RULE-LOCKED");
    }
    if (dom["mob-tab-stage"]) {
      dom["mob-tab-stage"].textContent = tr("th_tab_stage", "实景舞台", "Stage");
    }
    if (dom["mob-tab-xray"]) {
      dom["mob-tab-xray"].textContent = tr("th_tab_xray", "X光与算力", "X-Ray");
    }
    if (dom["lbl-term-title"]) {
      dom["lbl-term-title"].textContent = tr("th_terminal_title", "实时执行日志 · X-Ray Trace", "Live Execution Trace");
    }
    if (dom["lbl-odo-title"]) {
      dom["lbl-odo-title"].textContent = tr("th_odo_title", "DeepSeek-Flash 实时算力跳表", "DeepSeek-Flash Live Odometer");
    }
    if (dom["lbl-cum-cost"]) {
      dom["lbl-cum-cost"].textContent = tr("th_odo_total_cost", "本次实时累计 AI 费用", "Cumulative Run AI Cost");
    }
    if (dom["lbl-zero-steps"]) {
      dom["lbl-zero-steps"].textContent = tr("th_odo_zero_steps", "0-Token 拦截步", "0-Token Steps");
    }
    if (dom["lbl-cache-rate"]) {
      dom["lbl-cache-rate"].textContent = tr("th_odo_cache_rate", "KV 缓存命中率", "KV Cache Hit Rate");
    }
    if (dom["lbl-tok-in"]) {
      dom["lbl-tok-in"].textContent =
        tr("th_odo_hit", "缓存命中输入", "Cache-Hit Input") +
        " / " +
        tr("th_odo_miss", "未命中新输入", "Uncached Input");
    }
    if (dom["lbl-tok-out"]) {
      dom["lbl-tok-out"].textContent = tr("th_odo_out", "结构化输出", "Output Tokens");
    }
    if (dom.l0) dom.l0.textContent = tr("th_engine_1", "0-Token 规则", "0-Token Rules");
    if (dom.l1) dom.l1.textContent = tr("th_engine_2", "DeepSeek-Flash", "DeepSeek-Flash");
    if (dom.l2) dom.l2.textContent = tr("th_engine_3", "交叉防错闸门", "Cross-Check Gate");
    if (dom.l3) dom.l3.textContent = tr("th_engine_4", "自动动作总线", "Action Bus");
    if (dom.prevBtn) {
      dom.prevBtn.innerHTML = iconSvg("prev", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_prev", "上一步", "Prev Step")) + "</span>";
    }
    if (dom.nextBtn) {
      dom.nextBtn.innerHTML = iconSvg("next", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_next", "下一步", "Next Step")) + "</span>";
    }
    if (dom["lbl-share"]) {
      dom["lbl-share"].textContent = tr("btn_share_demo", "复制直达链接", "Copy Link");
    }
    var shareBtn = dom.dialog.querySelector('[data-action="share-link"]');
    if (shareBtn) {
      shareBtn.setAttribute("aria-label", tr("btn_share_demo", "复制直达链接", "Copy Link"));
    }
    var closeBtn = dom.dialog.querySelector('[data-action="close"]');
    if (closeBtn) {
      closeBtn.setAttribute("aria-label", tr("th_close", "关闭剧场 (ESC)", "Close Theater (ESC)"));
    }
    if (dom["bilingual-bar"]) {
      var curLang = getLang();
      var hasNativePack = !!(state.mod && (state.mod._hasTheaterPack || hasTheaterPack(state.mod.id, curLang)));
      var showNote = curLang !== "zh-Hans" && !hasNativePack;
      dom["bilingual-bar"].classList.toggle("is-visible", showNote);
      dom["bilingual-bar"].textContent = showNote
        ? tr(
            "th_bilingual_note",
            "实时沙盒单据行与终端日志保留简体中文生产数据原貌；控制栏、算力遥测与 ROI 账单随当前语言实时切换。",
            "Live sandbox business rows & trace logs reflect original Chinese production data; controls, telemetry & ROI math follow your selected language."
          )
        : "";
    }
    syncRateButtons();
    syncTransportButtons();
  }

  function syncRateButtons() {
    var peakLbl = tr("rate_peak_short", "工作日高峰价", "Peak Hours");
    var offLbl = tr("rate_off_peak_short", "空闲最低价", "Off-Peak");
    if (dom.rateBtns) {
      for (var i = 0; i < dom.rateBtns.length; i++) {
        var btn = dom.rateBtns[i];
        var rm = btn.getAttribute("data-rate");
        btn.classList.toggle("is-on", rm === state.rateMode);
        btn.textContent = rm === "peak" ? peakLbl : offLbl;
      }
    }
    if (dom.receipt) {
      var fBtns = dom.receipt.querySelectorAll('[data-action="rate"]');
      for (var j = 0; j < fBtns.length; j++) {
        var frm = fBtns[j].getAttribute("data-rate");
        fBtns[j].classList.toggle("is-on", frm === state.rateMode);
        fBtns[j].textContent = frm === "peak" ? peakLbl : offLbl;
      }
    }
  }

  function syncTransportButtons() {
    if (dom.playBtn) {
      if (state.atFinale) {
        dom.playBtn.innerHTML = iconSvg("replay", 13) + ' <span class="th-btn-lbl">' + esc(stripDecor(tr("th_replay", "重播全流程", "Replay"))) + "</span>";
      } else if (state.playing) {
        dom.playBtn.innerHTML = iconSvg("pause", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_pause", "暂停", "Pause")) + "</span>";
      } else {
        dom.playBtn.innerHTML = iconSvg("play", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_play", "播放", "Play")) + "</span>";
      }
      dom.playBtn.classList.toggle("is-active", state.playing && !state.atFinale);
    }
    if (dom.speedBtn) {
      dom.speedBtn.textContent = state.speed + "×";
    }
    if (dom.audioBtn) {
      var on = AudioFX.isEnabled();
      dom.audioBtn.innerHTML = on
        ? iconSvg("sound", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_audio_on", "音效已开", "SFX On")) + "</span>"
        : iconSvg("mute", 13) + ' <span class="th-btn-lbl">' + esc(tr("th_audio_off", "开启音效", "SFX Off")) + "</span>";
      dom.audioBtn.classList.toggle("is-active", on);
    }
    if (dom.finaleBtn) {
      if (state.atFinale) {
        var backTxt = stripDecor(tr("th_back_to_stage", "← 返回演示舞台", "← Back to Stage"));
        dom.finaleBtn.innerHTML = iconSvg("chevLeft", 13) + " <span>" + esc(backTxt) + "</span>";
      } else {
        dom.finaleBtn.innerHTML = iconSvg("chart", 13) + " <span>" + esc(tr("th_jump_roi", "直达 ROI 账单", "ROI Receipt")) + "</span>";
      }
    }
  }

  function renderModuleShell(mod) {
    var nonZh = isNonZh();
    dom["mod-id"].textContent = mod.id;
    dom["mod-name"].textContent = mod.display_name || (nonZh ? mod.en_name : mod.name);
    dom["mod-sub"].textContent = mod._hasTheaterPack
      ? mod.case_title
      : nonZh
      ? mod.en_tagline || mod.case_title
      : mod.case_title;
    dom["hook-pill"].textContent =
      mod.display_hook ||
      (nonZh ? mod.en_tagline || mod.stage_type || "AI Native" : mod.hook_badge || mod.value_type || "AI Native");
    dom["win-title"].textContent =
      (mod.stage_data && mod.stage_data.app_title) || mod.display_name || (nonZh ? mod.en_name : mod.name);
    dom["win-docid"].textContent = (mod.stage_data && mod.stage_data.doc_id) || mod.id;

    var pills = (mod.stage_data && mod.stage_data.header_pills) || [];
    var pillHtml = "";
    for (var p = 0; p < pills.length; p++) {
      pillHtml += '<span class="th-pill">' + esc(pills[p]) + "</span>";
    }
    dom["win-pills"].innerHTML = pillHtml;

    var humanCnt = 0;
    var aiCnt = 0;
    for (var s = 0; s < mod.steps.length; s++) {
      if (getStepKind(mod.steps[s]) === "human") humanCnt++;
      else aiCnt++;
    }
    dom["boundary-chip"].innerHTML =
      '<span class="th-b-human">' +
      iconSvg("human", 13) +
      " " +
      esc(tr("th_stage_human_one", "人工触发", "Human Trigger") + " " + humanCnt) +
      "</span><span>→</span>" +
      '<span class="th-b-ai">' +
      iconSvg("bolt", 13) +
      " " +
      esc(tr("th_stage_ai_loop", "AI 全自动闭环", "Autonomous AI Loop") + " " + aiCnt) +
      "</span>";

    var dotsHtml = "";
    for (var i = 0; i < mod.steps.length; i++) {
      var k = getStepKind(mod.steps[i]);
      var meta = getStepMeta(k);
      dotsHtml +=
        '<button type="button" class="th-step-dot" data-jump-step="' + i + '" data-kind="' + k + '" title="' + esc(mod.steps[i].title || "") + '">' +
        iconSvg(meta.icon, 11) +
        " " +
        (i + 1) +
        "</button>";
    }
    dom["step-pills"].innerHTML = dotsHtml;

    // 6px scrubbable chapter timeline with colored segments and markers on every step boundary
    var trackHtml = "";
    for (var j = 0; j < mod.steps.length; j++) {
      var dur = Math.max(1, state.stepEnds[j] - state.stepStarts[j]);
      var leftPct = (state.stepStarts[j] / state.totalDurationMs) * 100;
      var sk = getStepKind(mod.steps[j]);
      trackHtml +=
        '<div class="th-tl-seg" data-seg="' + j + '" data-kind="' + sk + '" style="flex:' + dur + ' 1 0%">' +
        '<div class="th-tl-seg-fill" data-seg-fill="' + j + '"></div>' +
        "</div>";
      trackHtml +=
        '<span class="th-tl-marker" data-kind="' + sk + '" style="left:' + leftPct.toFixed(3) + '%" title="' + esc(mod.steps[j].title || "") + '"></span>';
    }
    dom["timeline-track"].innerHTML = trackHtml;
    dom.segFills = dom["timeline-track"].querySelectorAll("[data-seg-fill]");
    dom.stepDots = dom["step-pills"].querySelectorAll("[data-jump-step]");
  }

  function renderActiveStep(stepIdx, playAudioCue) {
    var mod = state.mod;
    if (!mod || !mod.steps.length) return;
    var idx = clamp(stepIdx, 0, mod.steps.length - 1);
    var step = mod.steps[idx];
    var kind = getStepKind(step);
    var meta = getStepMeta(kind);

    state.lastRenderedStepIdx = idx;
    state.lastLogCount = -1;

    if (dom.stepDots) {
      for (var i = 0; i < dom.stepDots.length; i++) {
        dom.stepDots[i].classList.toggle("is-active", i === idx);
        dom.stepDots[i].classList.toggle("is-done", i < idx);
      }
    }

    dom["step-banner"].setAttribute("data-kind", kind);
    dom["actor-badge"].innerHTML = iconSvg(meta.icon, 13) + " <span>" + esc(meta.badge) + "</span>";
    dom["step-title"].textContent = step.title || "";
    dom["step-sub"].textContent = step.subtitle || "";
    dom["step-t"].textContent = step.t_label || fmtTimecode(state.stepStarts[idx]);

    var win = dom["app-window"];
    win.classList.remove("fx-human", "fx-rule", "fx-flash", "fx-intercept", "fx-action");
    win.classList.add("fx-" + kind);

    // Pinned header at top, scrollable rows in middle, docked alert outside scroll (no auto-scroll hijack)
    var stageParts = renderDomainStage(mod, step, idx, kind);
    if (dom["win-pinned"]) {
      dom["win-pinned"].innerHTML = stageParts.pinned || "";
    }
    if (dom["win-body"]) {
      dom["win-body"].innerHTML = stageParts.body || "";
      dom["win-body"].scrollTop = 0;
    }
    if (dom["win-dock"]) {
      dom["win-dock"].innerHTML = stageParts.dock || "";
    }

    var layerPositions = [36, 118, 202, 284];
    for (var l = 0; l < dom.layerNodes.length; l++) {
      var node = dom.layerNodes[l];
      node.classList.remove("is-on-0", "is-on-1", "is-on-2", "is-on-3");
      if (l === meta.layerIdx) {
        node.classList.add("is-on-" + l);
      }
    }
    if (dom["pipe-pulse"]) {
      var cx = meta.layerIdx >= 0 ? layerPositions[meta.layerIdx] : 18;
      var pulseColor =
        kind === "intercept"
          ? "oklch(64.5% 0.195 24)"
          : kind === "flash"
          ? "oklch(76.5% 0.105 212)"
          : kind === "human"
          ? "oklch(78% 0.14 76)"
          : "oklch(74% 0.135 162)";
      dom["pipe-pulse"].setAttribute("cx", String(cx));
      dom["pipe-pulse"].setAttribute("fill", pulseColor);
    }
    if (dom["engine-status-pill"]) {
      dom["engine-status-pill"].innerHTML = iconSvg(meta.icon, 12) + " " + esc(meta.badge);
    }

    if (playAudioCue) {
      AudioFX.playStepCue(step);
    }
  }

  function updateTerminalLogs(stepIdx, stepRatio) {
    var mod = state.mod;
    if (!mod || !mod.steps.length) return;
    var step = mod.steps[stepIdx];
    var logs = Array.isArray(step.trace_logs) ? step.trace_logs : [];
    var visibleInStep = logs.length
      ? stepRatio >= 0.999
        ? logs.length
        : clamp(Math.floor(stepRatio * (logs.length + 0.35)) + 1, 1, logs.length)
      : 0;
    var key = stepIdx * 100 + visibleInStep;
    if (key === state.lastLogCount) return;

    var prevKey = state.lastLogCount;
    state.lastLogCount = key;
    if (
      prevKey >= 0 &&
      Math.floor(prevKey / 100) === stepIdx &&
      visibleInStep > prevKey % 100
    ) {
      AudioFX.playLogTick();
    }

    var html = "";
    for (var s = 0; s < stepIdx; s++) {
      var pLogs = mod.steps[s].trace_logs || [];
      var pStart = state.stepStarts[s] || 0;
      for (var p = 0; p < pLogs.length; p++) {
        html +=
          '<div class="th-log-line is-past"><span class="th-log-ts">' +
          fmtLogTimestamp(pStart + p * 310 + 90) +
          '</span><span class="th-log-txt">' +
          formatTraceLineHtml(pLogs[p]) +
          "</span></div>";
      }
    }
    var curStart = state.stepStarts[stepIdx] || 0;
    for (var i = 0; i < visibleInStep; i++) {
      html +=
        '<div class="th-log-line"><span class="th-log-ts">' +
        fmtLogTimestamp(curStart + i * 320 + 110) +
        '</span><span class="th-log-txt">' +
        formatTraceLineHtml(logs[i]) +
        "</span></div>";
    }
    dom["term-body"].innerHTML = html;
    dom["term-body"].scrollTop = dom["term-body"].scrollHeight;
  }

  function updateOdometerAndTimeline(stepIdx, stepRatio) {
    var mod = state.mod;
    if (!mod || !mod.steps.length) return;
    var step = mod.steps[stepIdx];
    var base = state.cumTokensBefore[stepIdx] || {
      hit: 0,
      miss: 0,
      out: 0,
      zeroCount: 0
    };

    // Snap exactly to 1.0 when paused/clamped at end of step; smooth ease-out during live playback & ?capture=1
    var clampedR = clamp(stepRatio, 0, 1);
    var meterRatio =
      clampedR >= 0.999 || (!isCaptureMode() && prefersReducedMotion())
        ? 1
        : 1 - Math.pow(1 - clampedR, 2);

    var sHit = (Number(step.tokens_hit) || 0) * meterRatio;
    var sMiss = (Number(step.tokens_miss) || 0) * meterRatio;
    var sOut = (Number(step.tokens_out) || 0) * meterRatio;

    var curHit = Math.round(base.hit + sHit);
    var curMiss = Math.round(base.miss + sMiss);
    var curOut = Math.round(base.out + sOut);
    var curZero = base.zeroCount + (step.engine === "rule_0tok" ? 1 : 0);

    var cumCost = calcTokenCost(curHit, curMiss, curOut, state.rateMode);
    var stepDeltaCost = calcTokenCost(sHit, sMiss, sOut, state.rateMode);
    var cacheRate =
      curHit + curMiss > 0 ? (curHit / (curHit + curMiss)) * 100 : 0;

    var cumText = fmtRmb(cumCost);
    dom["odo-cost"].textContent = cumText;
    if (dom["top-odo"]) {
      dom["top-odo"].textContent = cumText;
    }
    var isZeroStep =
      (Number(step.tokens_hit) || 0) === 0 &&
      (Number(step.tokens_miss) || 0) === 0 &&
      (Number(step.tokens_out) || 0) === 0;
    dom["odo-delta"].textContent = isZeroStep
      ? tr("th_odo_delta_zero", "本步 0-Token · +¥0.0000", "0-Token Step · +¥0.0000")
      : "+" + fmtRmb(stepDeltaCost);
    dom["odo-delta"].classList.toggle("is-zero", isZeroStep);
    dom["odo-delta"].classList.toggle("is-live", !isZeroStep);

    dom["odo-zero"].textContent = curZero + " / " + mod.steps.length + " · ¥0";
    dom["odo-cache"].textContent = cacheRate.toFixed(1) + "%";
    dom["odo-in"].textContent = fmtInt(curHit) + " / " + fmtInt(curMiss);
    dom["odo-out"].textContent = fmtInt(curOut);

    var totalPct = clamp(
      (state.totalElapsedMs / state.totalDurationMs) * 100,
      0,
      100
    );
    if (dom.segFills) {
      for (var i = 0; i < dom.segFills.length; i++) {
        var fillPct =
          i < stepIdx ? 100 : i > stepIdx ? 0 : clamp(clampedR * 100, 0, 100);
        dom.segFills[i].style.width = fillPct.toFixed(2) + "%";
      }
    }
    if (dom["timeline-thumb"]) {
      dom["timeline-thumb"].style.left = totalPct.toFixed(3) + "%";
    }
    if (dom["timeline-wrap"]) {
      dom["timeline-wrap"].setAttribute(
        "aria-valuenow",
        String(Math.round(totalPct))
      );
    }
    if (dom.timecode) {
      dom.timecode.textContent =
        fmtTimecode(state.totalElapsedMs) +
        " / " +
        fmtTimecode(state.totalDurationMs);
    }
  }

  /* --------------------------------------------------------------------------
   * 8. Grand Finale ROI & Accuracy Receipt Overlay (Period-Aware Math)
   * -------------------------------------------------------------------------- */
  function getNextFlagshipId(currentId) {
    var core = getCore();
    var featured =
      core && typeof core.getFeaturedIds === "function"
        ? core.getFeaturedIds()
        : ["M31", "M06", "M12", "M01", "M02", "M34"];
    var idx = featured.indexOf(currentId);
    if (idx >= 0) {
      return featured[(idx + 1) % featured.length];
    }
    return featured[0] || "M31";
  }

  function getPeriodSliderLabel(pSpec, econ) {
    try {
      if (NS.I18N && typeof NS.I18N.t === "function") {
        var val = NS.I18N.t(pSpec.sliderLabelKey);
        if (val && val !== pSpec.sliderLabelKey) return val;
      }
    } catch (_) {
      /* ignore */
    }
    if (econ && econ.periodSliderLabel) return econ.periodSliderLabel;
    return isNonZh()
      ? pSpec.sliderLabelEn
      : isZhHant()
      ? pSpec.sliderLabelHant
      : pSpec.sliderLabelZh;
  }

  function computeCompareRight(econ, pSpec, vol) {
    var lang = getLang();
    var nonZh = isNonZh();
    var hant = isZhHant();
    if (pSpec.periodKey === "day" && vol === 1) {
      var m21Label =
        lang === "ja"
          ? "月次運用コスト比較（21営業日換算）"
          : lang === "ko"
          ? "월간 운영 비용 비교 (21 영업일 기준)"
          : lang === "en"
          ? "Monthly Run Cost (×21 Working Days)"
          : hant
          ? "每月運行成本對比（按 21 工作日）"
          : "每月运行成本对比（按 21 工作日）";
      return {
        label: m21Label,
        ai: econ.aiCostPerRun * 21,
        manual: econ.manualCostPerRun * 21
      };
    }
    return {
      label:
        (econ && econ.periodCompareLabel) ||
        (nonZh ? pSpec.compareLabelEn : hant ? pSpec.compareLabelHant : pSpec.compareLabelZh),
      ai: econ.aiCostPerPeriod,
      manual: econ.manualCostPerPeriod
    };
  }

  function computeSliderSpec(baseline) {
    var b = baseline || {};
    var minV = Math.max(1, Number(b.min_daily_volume) || 1);
    var maxV = Math.max(minV + 1, Number(b.max_daily_volume) || 200);
    var defV = clamp(Math.max(1, Number(b.default_daily_volume) || 30), minV, maxV);
    var range = maxV - minV;
    var step = range >= 800 ? 10 : range >= 250 ? 5 : 1;
    var snap = function (raw) {
      var s = minV + Math.round((raw - minV) / step) * step;
      return clamp(s, minV, maxV);
    };
    var smallV = snap(Math.round(defV * 0.3));
    if (smallV >= defV) smallV = minV;
    var midV = defV;
    var largeV = snap(Math.round(defV * 2.5));
    if (largeV <= defV) largeV = maxV;

    var lang = getLang();
    var labels =
      lang === "zh-Hant"
        ? ["小團隊", "標準中型", "大集團"]
        : lang === "ko"
        ? ["소규모 팀", "중견 기업", "대기업 그룹"]
        : lang === "ja"
        ? ["小規模チーム", "中堅企業", "大企業グループ"]
        : lang === "en"
        ? ["Small Team", "Mid-Size", "Enterprise"]
        : ["小团队", "标准中型", "大集团"];

    return {
      min: minV,
      max: maxV,
      step: step,
      presets: [
        { key: "small", label: labels[0], val: smallV },
        { key: "mid", label: labels[1], val: midV },
        { key: "large", label: labels[2], val: largeV }
      ]
    };
  }

  function buildFootnoteHtml(mod, econ) {
    var lang = getLang();
    var nonZh = isNonZh();
    var hant = isZhHant();
    var pSpec = inferPeriodSpec(mod.baseline && mod.baseline.volume_unit);
    var basis =
      (econ && econ.basisNote) ||
      (nonZh ? pSpec.basisNoteEn : hant ? pSpec.basisNoteHant : pSpec.basisNoteZh);
    var saasVal = Number(econ.legacySaasPerYear) || 0;
    var rateSpec = DEFAULT_RATES[state.rateMode].spec;
    var nw = function (txt) {
      return '<span class="th-nowrap">' + esc(txt) + "</span>";
    };
    var saasPart = "";
    if (saasVal > 0) {
      if (lang === "ja") {
        saasPart = " · 既存SaaS/高価API置換分 " + nw(fmtRmb(saasVal) + "/年") + " を含む";
      } else if (lang === "ko") {
        saasPart = " · 기존 SaaS/고비용 API 대체분 " + nw(fmtRmb(saasVal) + "/년") + " 포함";
      } else if (nonZh) {
        saasPart = " · Includes " + nw(fmtRmb(saasVal) + "/yr") + " displaced legacy SaaS/API spend";
      } else if (hant) {
        saasPart = " · 含替代原有 SaaS/高價 API 年費 " + nw(fmtRmb(saasVal) + "/年");
      } else {
        saasPart = " · 含替代原有 SaaS/高价 API 年费 " + nw(fmtRmb(saasVal) + "/年");
      }
    }
    if (lang === "ja") {
      return (
        esc(basis) +
        " · DeepSeek-Flash 公式単価（" +
        esc(rateSpec) +
        " / 100万トークン）" +
        saasPart +
        " · 年間ライト保守費 " +
        nw(fmtRmb(econ.annualOpsRmb) + "/年") +
        " を透明控除済み。"
      );
    }
    if (lang === "ko") {
      return (
        esc(basis) +
        " · DeepSeek-Flash 공식 단가 (" +
        esc(rateSpec) +
        " / 1M 토큰)" +
        saasPart +
        " · 연간 경량 운영비 " +
        nw(fmtRmb(econ.annualOpsRmb) + "/년") +
        " 투명 차감 기준."
      );
    }
    if (nonZh) {
      return (
        esc(basis) +
        " · DeepSeek-Flash official rate (" +
        esc(rateSpec) +
        " / 1M tok)" +
        saasPart +
        " · Annual light-ops " +
        nw(fmtRmb(econ.annualOpsRmb) + "/yr") +
        " deducted honestly."
      );
    }
    if (hant) {
      return (
        esc(basis) +
        " · DeepSeek-Flash 官方價（" +
        esc(rateSpec) +
        " / 百萬Token）" +
        saasPart +
        " · 淨收益已透明扣除年度輕維運 " +
        nw(fmtRmb(econ.annualOpsRmb) + "/年") +
        " · 僅作企業內部提效參考。"
      );
    }
    return (
      esc(basis) +
      " · DeepSeek-Flash 官方价（" +
      esc(rateSpec) +
      " / 百万Token）" +
      saasPart +
      " · 净收益已透明扣除年度轻运维 " +
      nw(fmtRmb(econ.annualOpsRmb) + "/年") +
      " · 仅作企业内部提效参考。"
    );
  }

  function renderCartCtaInner(inCart) {
    if (inCart) {
      var inCartText = stripDecor(tr("th_in_cart_open", "已在方案单 · 打开清单", "In Proposal · Open Cart"));
      return iconSvg("check", 14) + " " + esc(inCartText);
    }
    var addLabel = stripDecor(tr("th_finale_cta_add", "加入企业方案单", "Add to Proposal"));
    return iconSvg("plus", 14) + " " + esc(addLabel);
  }

  function syncFinaleCartBtn() {
    if (!dom.receipt || !state.moduleId) return;
    var btn = dom.receipt.querySelector('[data-action="cart-add"]');
    if (!btn) return;
    var inCart = isModuleInCart(state.moduleId);
    btn.setAttribute("data-in-cart", inCart ? "1" : "0");
    btn.innerHTML = renderCartCtaInner(inCart);
  }

  function syncPresetChips() {
    if (!dom.receipt) return;
    var chips = dom.receipt.querySelectorAll("[data-preset-val]");
    for (var i = 0; i < chips.length; i++) {
      var pv = parseInt(chips[i].getAttribute("data-preset-val"), 10);
      chips[i].classList.toggle("is-active", pv === state.dailyVolume);
    }
  }

  function renderFinaleReceipt() {
    var mod = state.mod;
    if (!mod || !dom.receipt) return;
    var nonZh = isNonZh();
    var econ = calcEconomics(mod, state.dailyVolume, state.rateMode);
    var pSpec = inferPeriodSpec(mod.baseline && mod.baseline.volume_unit);
    var rightCmp = computeCompareRight(econ, pSpec, state.dailyVolume);
    var sliderSpec = computeSliderSpec(mod.baseline);
    var sliderLbl = getPeriodSliderLabel(pSpec, econ);
    var b = mod.baseline;
    var nextId = getNextFlagshipId(mod.id);
    var nextRaw = resolveModule(nextId);
    var nextCard = nextRaw ? getLocalizedCard(nextRaw) : null;
    var nextLabel = nextRaw
      ? nextId + " · " + ((nextCard && nextCard.name) || (nonZh ? nextRaw.en_name : nextRaw.name))
      : nextId;
    var unitLabel = getLocalizedUnit(b.volume_unit || "单/天");

    var daysUnit = tr("th_finale_days_unit", "天", "days");
    var replayLabel = stripDecor(tr("th_finale_cta_replay", "重播全流程", "Replay Flow"));
    var nextCtaLabel = stripDecor(tr("th_finale_cta_next", "查看下一个王牌场景", "Next Flagship"));
    var offLbl = tr("rate_off_peak_short", "空闲最低价", "Off-Peak");
    var peakLbl = tr("rate_peak_short", "工作日高峰价", "Peak Hours");
    var runCompareLbl =
      tr("th_finale_ai_run", "本次单次 AI 费", "AI Cost / Run") +
      " vs " +
      tr("th_finale_manual_run", "传统人工单次成本", "Legacy Manual / Run");
    var inCart = isModuleInCart(mod.id);

    var presetsHtml = '<div class="th-presets" role="group" aria-label="Enterprise Scale Presets">';
    for (var pi = 0; pi < sliderSpec.presets.length; pi++) {
      var pr = sliderSpec.presets[pi];
      var isAct = pr.val === state.dailyVolume ? " is-active" : "";
      presetsHtml +=
        '<button type="button" class="th-preset-chip' + isAct + '" data-action="preset-vol" data-preset-val="' + pr.val + '">' +
        esc(pr.label) + " (" + esc(pr.val) + ")</button>";
    }
    presetsHtml += "</div>";

    dom.receipt.innerHTML =
      '<div class="th-rc-head">' +
      "  <div>" +
      '    <div class="th-rc-kicker">' + esc(tr("th_finale_eyebrow", "EXECUTIVE ROI & ACCURACY RECEIPT", "EXECUTIVE ROI & ACCURACY RECEIPT")) + " · " + esc(mod.id) + "</div>" +
      '    <h3 class="th-rc-title">' + esc(mod.display_name || (nonZh ? mod.en_name : mod.name)) + "</h3>" +
      "  </div>" +
      '  <div class="th-rate-toggle" role="group" aria-label="Rate Mode">' +
      '    <button type="button" class="th-rate-btn' + (state.rateMode === "off_peak" ? " is-on" : "") + '" data-action="rate" data-rate="off_peak">' + esc(offLbl) + "</button>" +
      '    <button type="button" class="th-rate-btn' + (state.rateMode === "peak" ? " is-on" : "") + '" data-action="rate" data-rate="peak">' + esc(peakLbl) + "</button>" +
      "  </div>" +
      "</div>" +
      '<div class="th-rc-proof">' + iconSvg("shield", 15) + '<span><strong>' + esc(tr("th_intercept_label", "精准风控拦截", "Risk Intercepted") + " · ") + "</strong>" + esc(mod.accuracy_proof || mod.human_touch_summary) + "</span></div>" +
      '<div class="th-rc-compare">' +
      '  <div class="th-rc-box">' +
      '    <div class="th-rc-box-lbl">' + esc(runCompareLbl) + "</div>" +
      '    <div class="th-rc-pair">' +
      '      <span class="th-rc-ai" data-rc="ai-run">' + esc(fmtRmb(econ.aiCostPerRun)) + "</span>" +
      '      <span class="th-rc-vs">vs</span>' +
      '      <span class="th-rc-manual" data-rc="man-run">' + esc(fmtRmb(econ.manualCostPerRun)) + "</span>" +
      '      <span class="th-tag th-tag-pass" data-rc="speedup">' + esc(Math.round(econ.speedupRatio) + "×") + "</span>" +
      "    </div>" +
      "  </div>" +
      '  <div class="th-rc-box">' +
      '    <div class="th-rc-box-lbl" data-rc="period-lbl">' + esc(rightCmp.label) + "</div>" +
      '    <div class="th-rc-pair">' +
      '      <span class="th-rc-ai" data-rc="ai-period">' + esc(fmtRmb(rightCmp.ai)) + "</span>" +
      '      <span class="th-rc-vs">vs</span>' +
      '      <span class="th-rc-manual" data-rc="man-period">' + esc(fmtRmb(rightCmp.manual)) + "</span>" +
      "    </div>" +
      "  </div>" +
      "</div>" +
      '<div class="th-rc-kpis">' +
      '  <div class="th-rc-kpi is-hero">' +
      '    <div class="th-rc-kpi-k">' + esc(tr("th_finale_labor_saved", "全年含人工直接省下", "Annual Direct Savings")) + "</div>" +
      '    <div class="th-rc-kpi-v" data-rc="labor-yr">' + esc(fmtRmb(econ.annualLaborSavings)) + "</div>" +
      "  </div>" +
      '  <div class="th-rc-kpi">' +
      '    <div class="th-rc-kpi-k">' + esc(tr("th_finale_net_saved", "扣运维后年度净收益", "Net After Monthly Ops")) + "</div>" +
      '    <div class="th-rc-kpi-v" data-rc="net-yr">' + esc(fmtRmb(econ.annualNetSavings)) + "</div>" +
      "  </div>" +
      '  <div class="th-rc-kpi is-risk">' +
      '    <div class="th-rc-kpi-k">' + esc(tr("th_finale_risk_saved", "精准防错年止损参考", "Annual Risk Prevented")) + "</div>" +
      '    <div class="th-rc-kpi-v" data-rc="risk-yr">' + esc(fmtRmb(econ.riskLossPreventedPerYear)) + "</div>" +
      "  </div>" +
      '  <div class="th-rc-kpi">' +
      '    <div class="th-rc-kpi-k">' + esc(tr("th_finale_payback", "预计回本周期", "Est. Payback")) + "</div>" +
      '    <div class="th-rc-kpi-v" data-rc="payback">' + esc(econ.paybackDays + " " + daysUnit) + "</div>" +
      "  </div>" +
      "</div>" +
      '<div class="th-slider-box">' +
      '  <div class="th-slider-top">' +
      '    <label for="yt-boss-volume-slider" class="th-row-c1" data-rc="vol-lbl">' + esc(sliderLbl) + "</label>" +
      '    <span class="th-slider-val" data-rc="vol-val">' + esc(state.dailyVolume + " " + unitLabel) + "</span>" +
      "  </div>" +
      "  " + presetsHtml +
      '  <input id="yt-boss-volume-slider" class="th-range" type="range" min="' + esc(sliderSpec.min) + '" max="' + esc(sliderSpec.max) + '" value="' + esc(state.dailyVolume) + '" step="' + esc(sliderSpec.step) + '" />' +
      '  <div class="th-slider-note" data-rc="footnote">' + buildFootnoteHtml(mod, econ) + "</div>" +
      "</div>" +
      '<div class="th-rc-actions">' +
      '  <div class="th-ctrl-group">' +
      '    <button type="button" class="th-cta-primary" data-action="cart-add" data-in-cart="' + (inCart ? "1" : "0") + '">' + renderCartCtaInner(inCart) + "</button>" +
      '    <button type="button" class="th-cta-secondary" data-action="replay">' + iconSvg("replay", 13) + " " + esc(replayLabel) + "</button>" +
      "  </div>" +
      '  <button type="button" class="th-cta-secondary" data-action="next-flagship" data-next-id="' + esc(nextId) + '" title="' + esc(nextLabel) + '">' + esc(nextCtaLabel + " (" + nextId + ")") + " " + iconSvg("arrowRight", 13) + "</button>" +
      "</div>";
  }

  function updateFinaleNumbersOnly() {
    var mod = state.mod;
    if (!mod || !dom.receipt) return;
    var econ = calcEconomics(mod, state.dailyVolume, state.rateMode);
    var pSpec = inferPeriodSpec(mod.baseline && mod.baseline.volume_unit);
    var rightCmp = computeCompareRight(econ, pSpec, state.dailyVolume);
    var daysUnit = tr("th_finale_days_unit", "天", "days");
    var b = mod.baseline;
    var setText = function (sel, txt) {
      var el = dom.receipt.querySelector('[data-rc="' + sel + '"]');
      if (el) el.textContent = txt;
    };
    setText("ai-run", fmtRmb(econ.aiCostPerRun));
    setText("man-run", fmtRmb(econ.manualCostPerRun));
    setText("speedup", Math.round(econ.speedupRatio) + "×");
    setText("period-lbl", rightCmp.label);
    setText("ai-period", fmtRmb(rightCmp.ai));
    setText("man-period", fmtRmb(rightCmp.manual));
    setText("labor-yr", fmtRmb(econ.annualLaborSavings));
    setText("net-yr", fmtRmb(econ.annualNetSavings));
    setText("risk-yr", fmtRmb(econ.riskLossPreventedPerYear));
    setText("payback", econ.paybackDays + " " + daysUnit);
    setText("vol-lbl", getPeriodSliderLabel(pSpec, econ));
    setText("vol-val", state.dailyVolume + " " + getLocalizedUnit(b.volume_unit || "单/天"));
    var fnEl = dom.receipt.querySelector('[data-rc="footnote"]');
    if (fnEl) fnEl.innerHTML = buildFootnoteHtml(mod, econ);
    syncPresetChips();
  }

  function setFinaleVisible(visible) {
    state.atFinale = !!visible;
    if (!dom.finale) return;
    dom.finale.classList.toggle("is-open", state.atFinale);
    dom.finale.setAttribute("aria-hidden", state.atFinale ? "false" : "true");
    if (state.atFinale) {
      renderFinaleReceipt();
    }
    syncTransportButtons();
  }

  /* --------------------------------------------------------------------------
   * 9. 60fps Playback Loop & Deterministic Step Sync
   * -------------------------------------------------------------------------- */
  function stopRaf() {
    if (state.rafId) {
      cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    state.lastRafTs = 0;
  }

  function syncExactStep(idx, ratio, triggerCue) {
    var mod = state.mod;
    if (!mod || !mod.steps.length) return;
    var safeIdx = clamp(idx, 0, mod.steps.length - 1);
    var startMs = state.stepStarts[safeIdx] || 0;
    var dur = Math.max(1, (state.stepEnds[safeIdx] || 4000) - startMs);
    var r = clamp(ratio, 0, 1);

    state.stepIdx = safeIdx;
    state.stepElapsedMs = Math.round(dur * r);
    state.totalElapsedMs = clamp(startMs + state.stepElapsedMs, 0, state.totalDurationMs);

    if (safeIdx !== state.lastRenderedStepIdx) {
      renderActiveStep(safeIdx, !!triggerCue);
    }
    updateTerminalLogs(safeIdx, r);
    updateOdometerAndTimeline(safeIdx, r);
  }

  function syncFromTotalMs(totalMs, triggerCue) {
    var mod = state.mod;
    if (!mod || !mod.steps.length) return;
    var clamped = clamp(totalMs, 0, state.totalDurationMs);
    var idx = mod.steps.length - 1;
    for (var i = 0; i < mod.steps.length; i++) {
      if (clamped < state.stepEnds[i]) {
        idx = i;
        break;
      }
    }
    var dur = Math.max(1, state.stepEnds[idx] - state.stepStarts[idx]);
    var ratio = clamp((clamped - state.stepStarts[idx]) / dur, 0, 1);
    syncExactStep(idx, ratio, triggerCue);
  }

  function tick(ts) {
    if (!state.isOpen || !state.playing || state.atFinale) {
      state.rafId = 0;
      return;
    }
    if (!state.lastRafTs) state.lastRafTs = ts;
    var dt = Math.min(100, Math.max(0, ts - state.lastRafTs));
    state.lastRafTs = ts;

    if (!state.scrubbing) {
      var nextMs = state.totalElapsedMs + dt * state.speed;
      if (nextMs >= state.totalDurationMs) {
        syncExactStep(state.mod.steps.length - 1, 1, false);
        state.playing = false;
        stopRaf();
        setFinaleVisible(true);
        AudioFX.playFinale();
        return;
      }
      syncFromTotalMs(nextMs, true);
    }
    state.rafId = requestAnimationFrame(tick);
  }

  function startRaf() {
    if (state.rafId || !state.isOpen || !state.playing || state.atFinale) return;
    state.lastRafTs = 0;
    state.rafId = requestAnimationFrame(tick);
  }

  /* --------------------------------------------------------------------------
   * 10. Event Delegation & Keyboard Shortcuts
   * -------------------------------------------------------------------------- */
  function scrubAtClientX(clientX) {
    if (!dom["timeline-track"]) return;
    var rect = dom["timeline-track"].getBoundingClientRect();
    if (!rect.width) return;
    var ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    if (state.atFinale && ratio < 0.995) {
      setFinaleVisible(false);
    }
    syncFromTotalMs(ratio * state.totalDurationMs, false);
  }

  function pauseForManualInspect() {
    state.playing = false;
    stopRaf();
    syncTransportButtons();
  }

  function navigateModule(dialogEl, dir) {
    if (!state.moduleId) return;
    var prevId = state.moduleId;
    var navEv = new CustomEvent("yumo:theater-nav", {
      bubbles: true,
      composed: true,
      cancelable: true,
      detail: { dir: dir, currentId: prevId }
    });
    dialogEl.dispatchEvent(navEv);
    if (!navEv.defaultPrevented && state.moduleId === prevId) {
      var nextModId = getAdjacentModuleId(prevId, dir);
      if (nextModId && nextModId !== prevId) {
        open(nextModId, {
          autoplay: !prefersReducedMotion() || isCaptureMode(),
          rateMode: state.rateMode
        });
      }
    }
  }

  function unbindEvents() {
    var h = state.boundHandlers;
    if (!h) return;
    if (h.dialogEl) {
      h.dialogEl.removeEventListener("click", h.onDialogClick);
      h.dialogEl.removeEventListener("input", h.onDialogInput);
      h.dialogEl.removeEventListener("cancel", h.onDialogCancel);
    }
    if (h.tl) {
      h.tl.removeEventListener("pointerdown", h.onPointerDown);
      h.tl.removeEventListener("pointermove", h.onPointerMove);
      h.tl.removeEventListener("pointerup", h.onEndScrub);
      h.tl.removeEventListener("pointercancel", h.onEndScrub);
    }
    if (typeof document !== "undefined") {
      document.removeEventListener("keydown", h.onDocKeydown);
      document.removeEventListener("visibilitychange", h.onDocVisibility);
    }
    if (h.onLangPackReady && typeof root.removeEventListener === "function") {
      root.removeEventListener("yumo:lang-pack-ready", h.onLangPackReady);
    }
    state.boundHandlers = null;
  }

  function bindEvents(dialogEl) {
    unbindEvents();

    var onDialogClick = function (ev) {
      if (ev.target === dialogEl) {
        close();
        return;
      }
      var target = ev.target.closest("[data-action], [data-jump-step]");
      if (!target) return;

      var jumpAttr = target.getAttribute("data-jump-step");
      if (jumpAttr !== null) {
        pauseForManualInspect();
        seekToStep(parseInt(jumpAttr, 10));
        return;
      }

      var action = target.getAttribute("data-action");
      if (action === "close") {
        close();
      } else if (action === "mod-prev") {
        navigateModule(dialogEl, -1);
      } else if (action === "mod-next") {
        navigateModule(dialogEl, 1);
      } else if (action === "share-link") {
        copyShareLink(state.moduleId);
      } else if (action === "play") {
        if (state.atFinale) {
          open(state.moduleId, { autoplay: true, rateMode: state.rateMode });
        } else {
          state.playing = !state.playing;
          syncTransportButtons();
          if (state.playing) startRaf();
          else stopRaf();
        }
      } else if (action === "prev") {
        pauseForManualInspect();
        if (state.atFinale && state.mod) {
          seekToStep(state.mod.steps.length - 1);
        } else {
          seekToStep(Math.max(0, state.stepIdx - 1));
        }
      } else if (action === "next") {
        pauseForManualInspect();
        if (!state.atFinale && state.mod) {
          if (state.stepIdx + 1 >= state.mod.steps.length) {
            seekToFinale();
          } else {
            seekToStep(state.stepIdx + 1);
          }
        }
      } else if (action === "speed") {
        var curI = SPEEDS.indexOf(state.speed);
        state.speed = SPEEDS[(curI + 1) % SPEEDS.length];
        syncTransportButtons();
      } else if (action === "audio") {
        toggleAudio();
      } else if (action === "finale") {
        if (state.atFinale) {
          setFinaleVisible(false);
          seekToStep(state.stepIdx);
        } else {
          seekToFinale();
        }
      } else if (action === "rate") {
        setRateMode(target.getAttribute("data-rate"));
      } else if (action === "preset-vol") {
        var pv = parseInt(target.getAttribute("data-preset-val"), 10);
        if (isFinite(pv) && pv > 0) {
          state.dailyVolume = pv;
          var sliderEl = dom.receipt && dom.receipt.querySelector("#yt-boss-volume-slider");
          if (sliderEl) sliderEl.value = String(pv);
          updateFinaleNumbersOnly();
        }
      } else if (action === "mob-tab") {
        syncMobileTab(target.getAttribute("data-tab"));
      } else if (action === "replay") {
        open(state.moduleId, { autoplay: true, rateMode: state.rateMode });
      } else if (action === "next-flagship") {
        var prevId = state.moduleId;
        var nextId = target.getAttribute("data-next-id") || getNextFlagshipId(prevId);
        var nextEv = new CustomEvent("yumo:theater-nav", {
          bubbles: true,
          composed: true,
          cancelable: true,
          detail: { dir: 1, currentId: prevId, id: nextId, nextId: nextId }
        });
        dialogEl.dispatchEvent(nextEv);
        if (!nextEv.defaultPrevented && state.moduleId === prevId) {
          open(nextId, { autoplay: true, rateMode: state.rateMode });
        }
      } else if (action === "cart-add") {
        if (state.moduleId) {
          if (isModuleInCart(state.moduleId)) {
            var openEv = new CustomEvent("yumo:cart-open", {
              bubbles: true,
              composed: true,
              detail: { id: state.moduleId }
            });
            dialogEl.dispatchEvent(openEv);
            if (state.isOpen) {
              close();
            }
          } else {
            var ce = new CustomEvent("yumo:cart-add", {
              bubbles: true,
              composed: true,
              detail: { id: state.moduleId }
            });
            dialogEl.dispatchEvent(ce);
            state.addedSet[state.moduleId] = true;
            syncFinaleCartBtn();
            showTheaterToast(
              trVars(
                "cart_added_toast",
                { id: state.moduleId },
                "已加入方案单：" + state.moduleId,
                "Added to proposal: " + state.moduleId
              )
            );
          }
        }
      }
    };

    var onDialogInput = function (ev) {
      if (ev.target && ev.target.id === "yt-boss-volume-slider") {
        state.dailyVolume = Math.max(1, parseInt(ev.target.value, 10) || 1);
        updateFinaleNumbersOnly();
      }
    };

    var onDialogCancel = function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      close();
    };

    var tl = dom["timeline-wrap"];
    var onPointerDown = function (ev) {
      state.scrubbing = true;
      try {
        tl.setPointerCapture(ev.pointerId);
      } catch (_) {
        /* ignore */
      }
      scrubAtClientX(ev.clientX);
    };
    var onPointerMove = function (ev) {
      if (!state.scrubbing) return;
      scrubAtClientX(ev.clientX);
    };
    var onEndScrub = function () {
      state.scrubbing = false;
    };

    var onDocKeydown = function (ev) {
      if (!state.isOpen) return;
      if (ev.key === "Escape") {
        ev.preventDefault();
        ev.stopPropagation();
        close();
        return;
      }
      var targetEl = ev.target;
      var tag = targetEl && targetEl.tagName ? targetEl.tagName.toUpperCase() : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (ev.code === "Space" || ev.key === " ") {
        if (
          targetEl &&
          typeof targetEl.closest === "function" &&
          targetEl.closest("button, a, input, textarea, select, [role='slider']")
        ) {
          return;
        }
        ev.preventDefault();
        if (state.atFinale) {
          open(state.moduleId, { autoplay: true, rateMode: state.rateMode });
        } else {
          state.playing = !state.playing;
          syncTransportButtons();
          if (state.playing) startRaf();
          else stopRaf();
        }
      } else if (ev.key === "ArrowRight") {
        if (targetEl && typeof targetEl.closest === "function" && targetEl.closest("[role='slider']")) {
          ev.preventDefault();
          pauseForManualInspect();
          syncFromTotalMs(state.totalElapsedMs + state.totalDurationMs * 0.05, false);
          return;
        }
        ev.preventDefault();
        pauseForManualInspect();
        if (!state.atFinale && state.mod) {
          if (state.stepIdx + 1 >= state.mod.steps.length) seekToFinale();
          else seekToStep(state.stepIdx + 1);
        }
      } else if (ev.key === "ArrowLeft") {
        if (targetEl && typeof targetEl.closest === "function" && targetEl.closest("[role='slider']")) {
          ev.preventDefault();
          pauseForManualInspect();
          syncFromTotalMs(state.totalElapsedMs - state.totalDurationMs * 0.05, false);
          return;
        }
        ev.preventDefault();
        pauseForManualInspect();
        if (state.atFinale && state.mod) seekToStep(state.mod.steps.length - 1);
        else seekToStep(Math.max(0, state.stepIdx - 1));
      } else if (ev.key === "m" || ev.key === "M") {
        ev.preventDefault();
        toggleAudio();
      } else if (ev.key === "f" || ev.key === "F") {
        ev.preventDefault();
        seekToFinale();
      }
    };

    var onDocVisibility = function () {
      if (document.hidden) {
        state.lastRafTs = 0;
      }
    };

    var onLangPackReady = function () {
      if (state.initialized && (state.rawMod || state.mod)) {
        refreshLang();
      }
    };

    dialogEl.addEventListener("click", onDialogClick);
    dialogEl.addEventListener("input", onDialogInput);
    dialogEl.addEventListener("cancel", onDialogCancel);
    if (tl) {
      tl.addEventListener("pointerdown", onPointerDown);
      tl.addEventListener("pointermove", onPointerMove);
      tl.addEventListener("pointerup", onEndScrub);
      tl.addEventListener("pointercancel", onEndScrub);
    }
    document.addEventListener("keydown", onDocKeydown);
    document.addEventListener("visibilitychange", onDocVisibility);
    if (typeof root.addEventListener === "function") {
      root.addEventListener("yumo:lang-pack-ready", onLangPackReady);
    }

    state.boundHandlers = {
      dialogEl: dialogEl,
      tl: tl,
      onDialogClick: onDialogClick,
      onDialogInput: onDialogInput,
      onDialogCancel: onDialogCancel,
      onPointerDown: onPointerDown,
      onPointerMove: onPointerMove,
      onEndScrub: onEndScrub,
      onDocKeydown: onDocKeydown,
      onDocVisibility: onDocVisibility,
      onLangPackReady: onLangPackReady
    };
  }

  /* --------------------------------------------------------------------------
   * 11. Public API (`window.YumoSolutions.Theater`)
   * -------------------------------------------------------------------------- */
  function init(mountDialogEl) {
    if (typeof document === "undefined") return;
    var el = mountDialogEl || document.getElementById("demo-theater-dialog");
    if (!el) {
      el = document.createElement("dialog");
      el.id = "demo-theater-dialog";
      document.body.appendChild(el);
    }
    if (state.initialized && state.dialogEl === el) {
      updateChromeLocale();
      return;
    }
    injectStyles();
    buildSkeleton(el);
    bindEvents(el);
    state.dialogEl = el;
    state.initialized = true;
    updateChromeLocale();
  }

  function open(moduleId, opts) {
    var options = opts || {};
    if (!state.initialized) {
      init(null);
    }
    var rawMod = resolveModule(moduleId);
    if (!rawMod || !rawMod.steps.length) {
      return false;
    }
    var mod = getLocalizedModView(rawMod);

    if (!state.isOpen && typeof document !== "undefined") {
      state.previousActiveElement = document.activeElement || null;
    }

    stopRaf();
    state.moduleId = mod.id;
    state.rawMod = rawMod;
    state.mod = mod;
    state.rateMode =
      options.rateMode === "peak"
        ? "peak"
        : options.rateMode === "off_peak"
        ? "off_peak"
        : state.rateMode || readStoredRateMode();
    state.dailyVolume = Math.max(1, Number(mod.baseline.default_daily_volume) || 30);
    state.lastRenderedStepIdx = -1;
    state.lastLogCount = -1;
    state.atFinale = false;

    buildTimelineMetrics(mod);
    syncMobileTab("stage");
    updateChromeLocale();
    renderModuleShell(mod);
    setFinaleVisible(false);

    var capture = isCaptureMode();
    if (state.dialogEl) {
      state.dialogEl.classList.toggle("th-capture-mode", capture);
    }

    var reduced = !capture && prefersReducedMotion();
    state.playing = options.autoplay !== false && !reduced;
    state.isOpen = true;

    if (state.dialogEl) {
      try {
        if (!state.dialogEl.open && typeof state.dialogEl.showModal === "function") {
          state.dialogEl.showModal();
        } else {
          state.dialogEl.setAttribute("open", "");
        }
      } catch (_) {
        state.dialogEl.setAttribute("open", "");
      }
      if (dom.shell && typeof dom.shell.focus === "function") {
        try {
          dom.shell.focus({ preventScroll: true });
        } catch (_) {
          dom.shell.focus();
        }
      }
    }

    // When paused (or reduced-motion), snap step 0 to 100%; when playing, start at 0%
    syncExactStep(0, state.playing ? 0 : 1, state.playing);
    syncTransportButtons();

    if (state.playing) {
      startRaf();
    }
    return true;
  }

  function close() {
    var wasOpen = state.isOpen || !!(state.dialogEl && state.dialogEl.open);
    stopRaf();
    AudioFX.suspend();
    if (state.toastTimerId) {
      clearTimeout(state.toastTimerId);
      state.toastTimerId = 0;
    }
    if (dom.toast) {
      dom.toast.classList.remove("is-visible");
    }
    state.playing = false;
    state.isOpen = false;
    if (state.dialogEl) {
      try {
        if (state.dialogEl.open && typeof state.dialogEl.close === "function") {
          state.dialogEl.close();
        } else {
          state.dialogEl.removeAttribute("open");
        }
      } catch (_) {
        state.dialogEl.removeAttribute("open");
      }
    }
    syncTransportButtons();
    if (!wasOpen) return;
    var prevEl = state.previousActiveElement;
    state.previousActiveElement = null;
    if (prevEl && prevEl.isConnected && typeof prevEl.focus === "function") {
      try {
        prevEl.focus({ preventScroll: true });
      } catch (_) {
        try {
          prevEl.focus();
        } catch (__) {
          /* ignore */
        }
      }
    }
  }

  function destroy() {
    close();
    unbindEvents();
    if (state.dialogEl) {
      state.dialogEl.classList.remove("th-capture-mode");
      state.dialogEl.innerHTML = "";
    }
    dom = {};
    state.dialogEl = null;
    state.rawMod = null;
    state.mod = null;
    state.moduleId = null;
    state.initialized = false;
  }

  function refreshLang() {
    if (!state.initialized) return;
    if (state.rawMod) {
      state.mod = getLocalizedModView(state.rawMod);
    }
    updateChromeLocale();
    if (state.mod) {
      renderModuleShell(state.mod);
      state.lastRenderedStepIdx = -1;
      var dur = Math.max(
        1,
        (state.stepEnds[state.stepIdx] || 1) - (state.stepStarts[state.stepIdx] || 0)
      );
      var ratio = state.atFinale || !state.playing ? 1 : clamp(state.stepElapsedMs / dur, 0, 1);
      renderActiveStep(state.stepIdx, false);
      updateTerminalLogs(state.stepIdx, ratio);
      updateOdometerAndTimeline(state.stepIdx, ratio);
      if (state.atFinale) {
        renderFinaleReceipt();
      }
    }
  }

  function seekToStep(stepIdx) {
    if (!state.mod || !state.mod.steps.length) return;
    var idx = clamp(Number(stepIdx) || 0, 0, state.mod.steps.length - 1);
    setFinaleVisible(false);
    state.lastRenderedStepIdx = -1;
    // Exact 100% odometer & log snap when paused; live 0% start when playing
    syncExactStep(idx, state.playing ? 0 : 1, state.playing);
    if (state.playing) {
      startRaf();
    }
  }

  function seekToMs(ms) {
    if (!state.mod || !state.mod.steps.length) return;
    stopRaf();
    state.playing = false;
    var t = Math.max(0, Number(ms) || 0);
    if (t >= state.totalDurationMs) {
      state.lastRenderedStepIdx = -1;
      syncExactStep(state.mod.steps.length - 1, 1, false);
      if (!state.atFinale) {
        setFinaleVisible(true);
      } else {
        updateFinaleNumbersOnly();
      }
      syncTransportButtons();
      return;
    }
    if (state.atFinale) {
      setFinaleVisible(false);
    }
    syncFromTotalMs(t, false);
    syncTransportButtons();
  }

  function getTotalDurationMs() {
    return state.totalDurationMs;
  }

  function seekToFinale() {
    if (!state.mod || !state.mod.steps.length) return;
    stopRaf();
    state.playing = false;
    state.lastRenderedStepIdx = -1;
    syncExactStep(state.mod.steps.length - 1, 1, false);
    setFinaleVisible(true);
    AudioFX.playFinale();
  }

  function setRateMode(mode) {
    state.rateMode = mode === "peak" ? "peak" : "off_peak";
    saveStoredRateMode(state.rateMode);
    if (typeof root.dispatchEvent === "function" && typeof CustomEvent === "function") {
      try {
        root.dispatchEvent(
          new CustomEvent("yumo:rate-change", {
            detail: { rateMode: state.rateMode }
          })
        );
      } catch (_) {
        /* ignore */
      }
    }
    syncRateButtons();
    if (state.mod && state.mod.steps.length) {
      var dur = Math.max(
        1,
        (state.stepEnds[state.stepIdx] || 1) - (state.stepStarts[state.stepIdx] || 0)
      );
      var ratio = state.atFinale || !state.playing ? 1 : clamp(state.stepElapsedMs / dur, 0, 1);
      updateOdometerAndTimeline(state.stepIdx, ratio);
      if (state.atFinale) {
        updateFinaleNumbersOnly();
      }
    }
  }

  function toggleAudio(forceState) {
    var next = typeof forceState === "boolean" ? forceState : !AudioFX.isEnabled();
    AudioFX.setEnabled(next);
    syncTransportButtons();
    return AudioFX.isEnabled();
  }

  function getState() {
    var prog = state.atFinale
      ? 1
      : clamp(state.totalElapsedMs / Math.max(1, state.totalDurationMs), 0, 1);
    return {
      isOpen: state.isOpen,
      moduleId: state.moduleId,
      playing: state.playing,
      stepIdx: state.stepIdx,
      progress: Number(prog.toFixed(4)),
      totalElapsedMs: state.totalElapsedMs,
      totalDurationMs: state.totalDurationMs,
      atFinale: state.atFinale,
      rateMode: state.rateMode,
      dailyVolume: state.dailyVolume,
      speed: state.speed,
      audioEnabled: AudioFX.isEnabled(),
      captureMode: isCaptureMode()
    };
  }

  NS.Theater = {
    init: init,
    open: open,
    close: close,
    destroy: destroy,
    refreshLang: refreshLang,
    seekToStep: seekToStep,
    seekToMs: seekToMs,
    seekToFinale: seekToFinale,
    getTotalDurationMs: getTotalDurationMs,
    setRateMode: setRateMode,
    toggleAudio: toggleAudio,
    getState: getState
  };
})(typeof window !== "undefined" ? window : globalThis);

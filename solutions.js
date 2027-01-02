/* 墨羽AI工作室 · YU MO AI LAB — Enterprise AI-Native Transformation Showroom Controller
 * Classic IIFE (zero ES module syntax) orchestrating:
 * - I18N (5-lang auto-detect + switcher synced with yumo_hub_lang_manual + Theater refreshLang)
 * - Stage3D (Three.js neural constellation + F1-F7 spatial callouts + compact HUD sync)
 * - Theater (Dual-Plane X-Ray Cinema Theater for all 60 modules + bidirectional ?demo=Mxx + rateMode persistence)
 * - 6-Flagship Instant Cinema Strip + 60-Module Matrix (Top-12 default + expand all + annual savings)
 * - ⌘K Fuzzy Command Palette (<dialog>, focus restore, aria-activedescendant, scrollIntoView)
 * - Right-Edge Slide-Over Cart & Proposal Drawer (dialog A11y, focus trap, 5s Undo toast, ?cart= share link)
 * - Act 4 NDA Case Filter & High-Res Lightbox (<dialog>, focus restore)
 * - Act 5 Bundles + Persisted 1-Minute Inquiry Brief Composer + Cart<->Act 5 Bridge + Safe mailto: cap
 * - VFIRST-R7 Hover-Grace / Focus / Tap Edge-Flipping Popover Controller (CLS = 0)
 * - Wayfinding: IntersectionObserver Nav Scrollspy + Floating Back-to-Top
 */
(function () {
  "use strict";

  var CART_STORAGE_KEY = "yumo_solutions_cart_v2";
  var BRIEF_STORAGE_KEY = "yumo_solutions_brief_v2";
  var VIEW_STORAGE_KEY = "yumo_solutions_view_v2";
  var RATE_STORAGE_KEY = "yumo_solutions_rate_v2";
  var MAILTO_MAX_ENCODED_LEN = 1600;
  var DEFAULT_MATRIX_LIMIT = 12;

  var VALUE_TYPES = [
    { id: "ALL", key: "cat_filter_val_all" },
    { id: "节流止血", key: "vt_bleed" },
    { id: "节流防雷", key: "vt_risk" },
    { id: "开源增收", key: "vt_growth" },
    { id: "提效降本", key: "vt_eff" },
    { id: "AI 底座", key: "vt_infra" },
    { id: "管理增效", key: "vt_mgmt" },
    { id: "行业重器", key: "vt_heavy" }
  ];

  var VALUE_TYPE_KEY_MAP = {
    "节流止血": "vt_bleed",
    "节流防雷": "vt_risk",
    "开源增收": "vt_growth",
    "提效降本": "vt_eff",
    "AI 底座": "vt_infra",
    "管理增效": "vt_mgmt",
    "行业重器": "vt_heavy"
  };

  var SHORT_DOMAIN_LABELS = {
    "zh-Hans": { F1: "财务", F2: "法务", F3: "增长", F4: "算薪招聘", F5: "AI底座", F6: "驾驶舱", F7: "供应链" },
    "zh-Hant": { F1: "財務", F2: "法務", F3: "增長", F4: "算薪招聘", F5: "AI底座", F6: "駕駛艙", F7: "供應鏈" },
    "en":      { F1: "Finance", F2: "Legal", F3: "Growth", F4: "HR & Pay", F5: "AI Infra", F6: "Cockpit", F7: "Ops Hub" },
    "ko":      { F1: "재무", F2: "법무", F3: "성장", F4: "인사·급여", F5: "AI기반", F6: "경영보드", F7: "공급망" },
    "ja":      { F1: "財務", F2: "法務", F3: "成長", F4: "人事給与", F5: "AI基盤", F6: "経営盤", F7: "供給網" }
  };

  var DOMAIN_DOT_COLORS = {
    F1: "oklch(77.5% 0.095 74)",
    F2: "oklch(68.0% 0.170 24)",
    F3: "oklch(76.5% 0.105 212)",
    F4: "oklch(74.0% 0.135 162)",
    F5: "oklch(84.5% 0.098 76)",
    F6: "oklch(76.0% 0.115 240)",
    F7: "oklch(78.0% 0.120 172)"
  };

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bootstrap() {
    var NS = window.YumoSolutions || {};
    var I18N = NS.I18N;
    var Core = NS.Core;
    var Stage3D = NS.Stage3D;
    var Theater = NS.Theater;

    if (!Core || !I18N) return;

    var persistedBrief = loadBriefState();

    var state = {
      family: "ALL",
      valueType: "ALL",
      query: "",
      sortBy: "default",
      viewMode: loadViewMode(),
      matrixExpanded: false,
      rateMode: loadRateMode(),
      cart: loadCart(),
      selectedTracks: persistedBrief.tracks,
      selectedTime: persistedBrief.time,
      notes: persistedBrief.notes,
      cmdkItems: [],
      cmdkIndex: 0
    };

    var stage3dCtrl = null;
    var stage3dLabelNodes = {};
    var hoveredDomain3d = null;
    var toastTimer = null;
    var cartLastFocus = null;
    var cmdkLastFocus = null;
    var lightboxLastFocus = null;
    var consultLastFocus = null;

    function getLang() {
      return I18N.getLang ? I18N.getLang() : "zh-Hans";
    }

    function t(key, vars) {
      return I18N.t(key, vars);
    }

    function tOr(key, fallback, vars) {
      var val = I18N.t(key, vars);
      if (!val || val === key) return fallback;
      return val;
    }

    function isZh() {
      var l = getLang();
      return l === "zh-Hans" || l === "zh-Hant";
    }

    function getColon() {
      var l = getLang();
      return (l === "en" || l === "ko") ? ": " : "：";
    }

    function hasLoadedLangPack(modId) {
      var l = getLang();
      if (l === "zh-Hans") return true;
      var packs = window.YumoSolutions && window.YumoSolutions.I18N_MODULES;
      var pack = packs && packs[l];
      if (!pack || !pack.cards) return false;
      return modId ? Boolean(pack.cards[modId]) : true;
    }

    function locMod(mod) {
      if (!mod) return { name: "", pain: "", capability: "", customization: "", hook: "", accuracy: "" };
      var lang = getLang();
      if (typeof Core.getLocalizedModule === "function") {
        return Core.getLocalizedModule(mod, lang);
      }
      var sc = mod.scenario || {};
      return {
        name: (!isZh() && sc.en_name) || mod.name || "",
        pain: (!isZh() && sc.en_tagline) || mod.pain || "",
        capability: mod.capability || "",
        customization: mod.client_customization || "",
        hook: (!isZh() && sc.en_tagline) || sc.hook_badge || "",
        accuracy: sc.accuracy_proof || mod.capability || ""
      };
    }

    function loadViewMode() {
      try {
        var v = window.localStorage && window.localStorage.getItem(VIEW_STORAGE_KEY);
        return v === "table" ? "table" : "grid";
      } catch (_e) {
        return "grid";
      }
    }

    function saveViewMode(mode) {
      try {
        if (window.localStorage) {
          window.localStorage.setItem(VIEW_STORAGE_KEY, mode === "table" ? "table" : "grid");
        }
      } catch (_e) {}
    }

    function loadRateMode() {
      try {
        var rm = window.localStorage && window.localStorage.getItem(RATE_STORAGE_KEY);
        return rm === "peak" ? "peak" : "off_peak";
      } catch (_e) {
        return "off_peak";
      }
    }

    function saveRateMode(rm) {
      if (rm !== "peak" && rm !== "off_peak") return;
      try {
        if (window.localStorage) {
          window.localStorage.setItem(RATE_STORAGE_KEY, rm);
        }
      } catch (_e) {}
    }

    function fmtRmb(val) {
      return Core.fmtRmbExact(val, getLang());
    }

    function fmtRange(minVal, maxVal) {
      if (minVal === maxVal) return fmtRmb(minVal);
      return fmtRmb(minVal) + "–" + fmtRmb(maxVal);
    }

    function valueTypeDisplay(vtype) {
      var key = VALUE_TYPE_KEY_MAP[vtype];
      return key ? t(key) : vtype;
    }

    function fmtDeliveryDays(mod) {
      if (!mod) return "";
      var lang = getLang();
      var raw = String(mod.delivery_days || "");
      var isPhased = /分期/.test(raw);
      var minD = Number(mod.min_days);
      var maxD = Number(mod.max_days);
      if (!Number.isFinite(minD) || !Number.isFinite(maxD) || minD <= 0) {
        return raw;
      }
      var range = minD === maxD ? String(minD) : minD + "–" + maxD;
      if (lang === "en") return range + "d" + (isPhased ? " (phased)" : "");
      if (lang === "ko") return range + "일" + (isPhased ? " (단계)" : "");
      if (lang === "ja") return range + "日" + (isPhased ? "（段階）" : "");
      if (lang === "zh-Hant") return range + "天" + (isPhased ? "（分期）" : "");
      return range + "天" + (isPhased ? "（分期）" : "");
    }

    function loadCart() {
      try {
        var raw = window.localStorage && window.localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];
        var parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) return [];
        var seen = Object.create(null);
        var out = [];
        for (var i = 0; i < parsed.length; i++) {
          var id = String(parsed[i] || "").trim().toUpperCase();
          if (id && !seen[id] && Core.getModuleById(id)) {
            seen[id] = true;
            out.push(id);
          }
        }
        return out;
      } catch (_e) {
        return [];
      }
    }

    function saveCart() {
      try {
        if (window.localStorage) {
          window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
        }
      } catch (_e) {}
    }

    function loadBriefState() {
      var defaults = { tracks: ["transform"], time: "fast", notes: "" };
      try {
        var raw = window.localStorage && window.localStorage.getItem(BRIEF_STORAGE_KEY);
        if (!raw) return defaults;
        var parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== "object") return defaults;
        var tracks = Array.isArray(parsed.tracks) && parsed.tracks.length ? parsed.tracks.filter(Boolean) : defaults.tracks;
        var time = typeof parsed.time === "string" && parsed.time ? parsed.time : defaults.time;
        var notes = typeof parsed.notes === "string" ? parsed.notes.slice(0, 1200) : "";
        return { tracks: tracks, time: time, notes: notes };
      } catch (_e) {
        return defaults;
      }
    }

    function saveBriefState() {
      try {
        if (window.localStorage) {
          window.localStorage.setItem(
            BRIEF_STORAGE_KEY,
            JSON.stringify({
              tracks: state.selectedTracks,
              time: state.selectedTime,
              notes: state.notes
            })
          );
        }
      } catch (_e) {}
    }

    function isInCart(id) {
      if (!id) return false;
      return state.cart.indexOf(String(id).trim().toUpperCase()) !== -1;
    }

    /* ========================================================================
     * TOAST (supports 5s Undo Action) & HONEST CLIPBOARD COPY
     * ======================================================================== */
    function showToast(msg, opts) {
      var el = document.getElementById("sol-toast");
      if (!el) return;
      var options = opts || {};
      var duration = options.duration || 2800;

      clearTimeout(toastTimer);
      el.innerHTML = "";
      el.classList.remove("has-action");

      var span = document.createElement("span");
      span.textContent = msg;
      el.appendChild(span);

      if (options.actionLabel && typeof options.onAction === "function") {
        el.classList.add("has-action");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "toast-undo-btn";
        btn.textContent = options.actionLabel;
        btn.addEventListener("click", function () {
          clearTimeout(toastTimer);
          el.classList.remove("is-visible", "has-action");
          options.onAction();
        });
        el.appendChild(btn);
      }

      el.classList.add("is-visible");
      toastTimer = setTimeout(function () {
        el.classList.remove("is-visible", "has-action");
      }, duration);
    }

    function getCopyFailMsg() {
      var lang = getLang();
      if (lang === "en") return "Clipboard blocked — please copy manually with Ctrl/⌘+C";
      if (lang === "ko") return "클립보드 접근이 차단되었습니다. Ctrl/⌘+C로 복사해 주세요";
      if (lang === "ja") return "自動コピーが制限されています。Ctrl/⌘+C で手動コピーしてください";
      if (lang === "zh-Hant") return "瀏覽器限制自動複製，請手動按 ⌘C / Ctrl+C 複製";
      return "浏览器限制自动复制，请手动按 ⌘C / Ctrl+C 复制";
    }

    function copyText(text, successMsg, silentFail) {
      var onSuccess = function () {
        if (successMsg) showToast(successMsg);
      };
      var onFail = function () {
        if (!silentFail) showToast(getCopyFailMsg(), { duration: 4000 });
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
          fallbackCopy(text, onSuccess, onFail);
        });
      } else {
        fallbackCopy(text, onSuccess, onFail);
      }
    }

    function fallbackCopy(text, onSuccess, onFail) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      var ok = false;
      try {
        ok = Boolean(document.execCommand("copy"));
      } catch (_e) {
        ok = false;
      }
      document.body.removeChild(ta);
      if (ok) {
        if (typeof onSuccess === "function") onSuccess();
      } else {
        if (typeof onFail === "function") onFail();
      }
    }

    /* ========================================================================
     * SAFE MAILTO URI (<= 1,600 encoded chars with auto-copy fallback toast)
     * ======================================================================== */
    function buildSafeMailto(fullText) {
      var subject = t("brief_subject");
      var prefix = "mailto:moyuziya@163.com?subject=" + encodeURIComponent(subject) + "&body=";
      var fullEnc = encodeURIComponent(fullText);
      if (prefix.length + fullEnc.length <= MAILTO_MAX_ENCODED_LEN) {
        return { href: prefix + fullEnc, truncated: false, fullText: fullText };
      }

      var pricing = Core.computeCartPricing(state.cart);
      var note = tOr(
        "mailto_truncated_note",
        isZh()
          ? "（完整方案单内容较长，已为您自动复制全文，请直接粘贴至邮件正文。）"
          : "(Full proposal auto-copied to clipboard — please paste into email body.)"
      );
      var summaryLines = [
        fullText.split("\n")[0] || subject,
        pricing.selectedCount
          ? ("Modules (" + pricing.selectedCount + "): " + pricing.selectedIds.join(", "))
          : "",
        pricing.selectedCount
          ? ("Setup: " + fmtRange(pricing.setupMin, pricing.setupMax) + " | Ops: " + fmtRange(pricing.mrrMin, pricing.mrrMax))
          : "",
        "",
        note
      ].filter(function (l, idx) {
        return l !== "" || idx === 3;
      });
      var compactBody = summaryLines.join("\n");
      var budget = Math.max(120, MAILTO_MAX_ENCODED_LEN - prefix.length);
      var compactEnc = encodeURIComponent(compactBody);
      while (compactEnc.length > budget && compactBody.length > 40) {
        compactBody = compactBody.slice(0, Math.floor(compactBody.length * 0.85));
        compactEnc = encodeURIComponent(compactBody);
      }
      return { href: prefix + compactEnc, truncated: true, fullText: fullText };
    }

    function wireSafeMailtoLink(anchorEl, fullText) {
      if (!anchorEl) return;
      var info = buildSafeMailto(fullText);
      anchorEl.href = info.href;
      anchorEl.dataset.mailtoTruncated = info.truncated ? "true" : "false";
    }

    function modDisplayName(mod) {
      return locMod(mod).name || (mod && mod.name) || "";
    }

    function modDisplaySummary(mod) {
      return locMod(mod).pain || (mod && mod.pain) || "";
    }

    function famDisplayName(fid) {
      return t("fam_" + fid + "_name");
    }

    function shortDomainLabel(fid) {
      var lang = getLang();
      var map = SHORT_DOMAIN_LABELS[lang] || SHORT_DOMAIN_LABELS["zh-Hans"];
      return map[fid] || famDisplayName(fid);
    }

    /* ========================================================================
     * URL SYNC (?demo=Mxx & ?cart=M01,M02) & THEATER ORCHESTRATION
     * ======================================================================== */
    function syncDemoQueryParam(moduleId) {
      try {
        if (!window.history || typeof window.history.replaceState !== "function") return;
        var url = new URL(window.location.href);
        if (moduleId) {
          url.searchParams.set("demo", moduleId);
        } else {
          url.searchParams.delete("demo");
        }
        window.history.replaceState(null, "", url.pathname + url.search + url.hash);
      } catch (_e) {}
    }

    function getCurrentRateMode() {
      if (Theater && typeof Theater.getState === "function") {
        var st = Theater.getState();
        if (st && (st.rateMode === "peak" || st.rateMode === "off_peak")) {
          state.rateMode = st.rateMode;
        }
      }
      return state.rateMode;
    }

    function openTheater(moduleId, opts) {
      if (!Theater || typeof Theater.open !== "function") return;
      var normId = String(moduleId || "").trim().toUpperCase();
      if (!Core.getModuleById(normId)) return;
      hidePopover();

      var mergedOpts = {};
      if (opts && typeof opts === "object") {
        for (var k in opts) {
          if (Object.prototype.hasOwnProperty.call(opts, k)) mergedOpts[k] = opts[k];
        }
      }
      if (mergedOpts.autoplay === undefined) mergedOpts.autoplay = true;
      if (!mergedOpts.rateMode) mergedOpts.rateMode = getCurrentRateMode();

      syncDemoQueryParam(normId);
      Theater.open(normId, mergedOpts);
    }

    function buildCartShareUrl() {
      try {
        var url = new URL(window.location.href);
        url.searchParams.delete("demo");
        if (state.cart.length) {
          url.searchParams.set("cart", state.cart.join(","));
        } else {
          url.searchParams.delete("cart");
        }
        var lang = getLang();
        if (lang && lang !== "zh-Hans") {
          url.searchParams.set("lang", lang);
        }
        return url.protocol === "file:" ? url.toString() : url.origin + url.pathname + url.search;
      } catch (_e) {
        return window.location.href.split("?")[0] + (state.cart.length ? "?cart=" + state.cart.join(",") : "");
      }
    }

    /* ========================================================================
     * CART MANAGEMENT & RIGHT-EDGE SLIDE-OVER DRAWER (Dialog A11y + Focus Trap)
     * ======================================================================== */
    var cartDrawer = document.getElementById("cart-drawer");
    var cartBackdrop = document.getElementById("cart-backdrop");
    var cartTriggerBtn = document.getElementById("btn-open-cart");

    function restoreCartSnapshot(snapshot) {
      state.cart = snapshot.slice();
      saveCart();
      syncCartUI();
    }

    function toggleCartItem(id, silent) {
      var normId = String(id || "").trim().toUpperCase();
      if (!Core.getModuleById(normId)) return;
      var idx = state.cart.indexOf(normId);
      if (idx === -1) {
        state.cart.push(normId);
        saveCart();
        syncCartUI();
        if (!silent) showToast(t("cart_added_toast", { id: normId }));
      } else {
        var snapshot = state.cart.slice();
        state.cart.splice(idx, 1);
        saveCart();
        syncCartUI();
        showToast(tOr("toast_cart_removed", "已移除 " + normId, { id: normId }), {
          duration: 5000,
          actionLabel: tOr("btn_undo", isZh() ? "撤销" : "Undo"),
          onAction: function () {
            restoreCartSnapshot(snapshot);
          }
        });
      }
    }

    function addCartItem(id, opts) {
      var options = opts || {};
      var normId = String(id || "").trim().toUpperCase();
      if (!Core.getModuleById(normId)) return;
      if (state.cart.indexOf(normId) === -1) {
        state.cart.push(normId);
        saveCart();
      }
      if (!options.silentToast) {
        showToast(t("cart_added_toast", { id: normId }));
      }
      syncCartUI();
    }

    function addBundleToCart(bundleId) {
      var bundles = Core.getBundles();
      var bnd = null;
      for (var i = 0; i < bundles.length; i++) {
        if (bundles[i].id === bundleId) {
          bnd = bundles[i];
          break;
        }
      }
      if (!bnd) return;
      for (var j = 0; j < bnd.items.length; j++) {
        if (state.cart.indexOf(bnd.items[j]) === -1) {
          state.cart.push(bnd.items[j]);
        }
      }
      saveCart();
      syncCartUI();
      openCartDrawer();
      showToast(t("bnd_btn_added") + " · " + bnd.id);
    }

    function getFocusableIn(container) {
      if (!container) return [];
      var nodes = container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      var out = [];
      for (var i = 0; i < nodes.length; i++) {
        if (!nodes[i].hidden && nodes[i].offsetParent !== null) {
          out.push(nodes[i]);
        }
      }
      return out;
    }

    function openCartDrawer() {
      if (!cartDrawer || !cartBackdrop) return;
      hidePopover();
      if (!cartDrawer.classList.contains("is-open")) {
        cartLastFocus = document.activeElement;
      }
      cartBackdrop.hidden = false;
      document.body.classList.add("has-drawer-open");
      requestAnimationFrame(function () {
        cartBackdrop.classList.add("is-open");
        cartDrawer.classList.add("is-open");
      });
      cartDrawer.setAttribute("aria-hidden", "false");
      if (cartTriggerBtn) cartTriggerBtn.setAttribute("aria-expanded", "true");
      renderCartDrawer();
      var closeBtn = document.getElementById("btn-close-cart");
      if (closeBtn) {
        setTimeout(function () {
          closeBtn.focus();
        }, 40);
      }
    }

    function closeCartDrawer() {
      if (!cartDrawer || !cartBackdrop) return;
      var wasOpen = cartDrawer.classList.contains("is-open");
      cartBackdrop.classList.remove("is-open");
      cartDrawer.classList.remove("is-open");
      cartDrawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("has-drawer-open");
      if (cartTriggerBtn) cartTriggerBtn.setAttribute("aria-expanded", "false");
      setTimeout(function () {
        if (!cartDrawer.classList.contains("is-open")) {
          cartBackdrop.hidden = true;
        }
      }, 280);
      if (wasOpen && cartLastFocus && typeof cartLastFocus.focus === "function" && document.contains(cartLastFocus)) {
        cartLastFocus.focus();
      }
      cartLastFocus = null;
    }

    function getBriefOptions() {
      var trackLabels = [];
      var trackNodes = document.querySelectorAll("#brief-tracks .brief-chip.active");
      for (var i = 0; i < trackNodes.length; i++) {
        trackLabels.push(trackNodes[i].textContent.trim());
      }
      var activeTimeEl = document.querySelector("#brief-timelines .brief-chip.active");
      var timelineLabel = activeTimeEl ? activeTimeEl.textContent.trim() : "";
      return {
        lang: getLang(),
        tracks: trackLabels,
        timeline: timelineLabel,
        notes: state.notes
      };
    }

    function renderCartDrawer() {
      var body = document.getElementById("cart-drawer-body");
      var countBadge = document.getElementById("hdr-cart-count");
      if (countBadge) countBadge.textContent = String(state.cart.length);
      if (!body) return;

      var pricing = Core.computeCartPricing(state.cart);
      var briefOpts = getBriefOptions();

      if (!pricing.selectedCount) {
        body.innerHTML =
          '<div class="cart-empty">' +
          "<strong>" + escHtml(t("cart_empty_title")) + "</strong>" +
          "<p>" + escHtml(t("cart_empty_sub")) + "</p>" +
          '<button type="button" class="btn-secondary" id="btn-cart-go-bundles">' + escHtml(t("cart_empty_cta")) + "</button>" +
          "</div>";
        var goBtn = document.getElementById("btn-cart-go-bundles");
        if (goBtn) {
          goBtn.addEventListener("click", function () {
            closeCartDrawer();
            var sec = document.getElementById("bundles");
            if (sec) sec.scrollIntoView({ behavior: "smooth" });
          });
        }
      } else {
        var parts = [];
        if (pricing.matchedBundles.length) {
          parts.push('<div class="cart-bundle-banner"><strong>' + escHtml(t("cart_bundles_matched")) + "</strong>");
          for (var b = 0; b < pricing.matchedBundles.length; b++) {
            var mb = pricing.matchedBundles[b];
            var saveText = fmtRange(mb.save_min, mb.save_max);
            parts.push(
              '<div style="margin-top:6px;">' +
              escHtml(t("bnd_" + mb.id + "_name")) +
              ' <span class="mono-num">[' + escHtml(mb.items.join(", ")) + "]</span> · " +
              escHtml(t("bnd_save_tpl", { amount: saveText })) +
              "</div>"
            );
          }
          parts.push("</div>");
        }

        parts.push('<div class="cart-item-list">');
        for (var i = 0; i < pricing.selectedIds.length; i++) {
          var mod = Core.getModuleById(pricing.selectedIds[i]);
          if (!mod) continue;
          parts.push(
            '<div class="cart-item">' +
            '<div class="cart-item-info">' +
            '<span class="cart-item-name"><span class="mono-num">' + escHtml(mod.id) + "</span> · " + escHtml(modDisplayName(mod)) + "</span>" +
            '<span class="cart-item-meta">' + escHtml(fmtRange(mod.setup_min, mod.setup_max)) + " · " + escHtml(fmtDeliveryDays(mod)) + "</span>" +
            "</div>" +
            '<button type="button" class="cart-item-rm" data-cart-remove="' + escHtml(mod.id) + '" aria-label="' + escHtml(t("cart_remove") + " " + mod.id) + '">×</button>' +
            "</div>"
          );
        }
        parts.push("</div>");

        parts.push('<div class="cart-summary-box">');
        if (pricing.bundleDiscountMin > 0 || pricing.bundleDiscountMax > 0) {
          parts.push(
            '<div class="cart-sum-row"><span>' + escHtml(t("cart_subtotal_raw")) + '</span><span class="mono-num">' + escHtml(fmtRange(pricing.rawSetupMin, pricing.rawSetupMax)) + "</span></div>" +
            '<div class="cart-sum-row is-discount"><span>' + escHtml(t("cart_bundle_save")) + '</span><strong>-' + escHtml(fmtRange(pricing.bundleDiscountMin, pricing.bundleDiscountMax)) + "</strong></div>"
          );
        }
        parts.push(
          '<div class="cart-sum-row"><span>' + escHtml(t("cart_total_setup")) + "</span><strong>" + escHtml(fmtRange(pricing.setupMin, pricing.setupMax)) + "</strong></div>" +
          '<div class="cart-sum-row"><span>' + escHtml(t("cart_total_mrr")) + '</span><span class="mono-num">' + escHtml(fmtRange(pricing.mrrMin, pricing.mrrMax)) + escHtml(t("lbl_per_month")) + "</span></div>" +
          "</div>"
        );

        var COLON = getColon();
        // Transparent clickable Cart <-> Act 5 Brief linkage readout
        parts.push(
          '<button type="button" class="cart-brief-bridge" id="btn-cart-bridge-jump">' +
          '<div class="cart-brief-bridge-meta">' +
          "<span><strong>" + escHtml(t("inq_preview_badge")) + escHtml(COLON) + "</strong>" + escHtml(briefOpts.tracks.join(" / ") || "—") + "</span>" +
          (briefOpts.timeline ? "<span>" + escHtml(briefOpts.timeline) + "</span>" : "") +
          "</div>" +
          '<span class="cart-brief-bridge-arrow" aria-hidden="true">→</span>' +
          "</button>"
        );

        var discLbl = t("cart_disclaimer_lbl");
        var discTxt = t("disclaimer_text") || "";
        if (discLbl && discTxt.indexOf(discLbl) === 0) {
          discTxt = discTxt.slice(discLbl.length).replace(/^[\s:：—-]+/, "");
        } else if (/^[^:：]{2,26}[:：]\s*/.test(discTxt)) {
          discTxt = discTxt.replace(/^[^:：]{2,26}[:：]\s*/, "");
        }
        parts.push(
          '<div class="compliance-disclaimer" style="margin-top:0;"><strong>' +
          escHtml(discLbl) +
          "</strong>" + escHtml(COLON) +
          escHtml(discTxt) +
          "</div>"
        );

        body.innerHTML = parts.join("");

        var bridgeBtn = document.getElementById("btn-cart-bridge-jump");
        if (bridgeBtn) {
          bridgeBtn.addEventListener("click", function () {
            closeCartDrawer();
            var sec = document.getElementById("inquiry");
            if (sec) sec.scrollIntoView({ behavior: "smooth" });
          });
        }

        var rmBtns = body.querySelectorAll("[data-cart-remove]");
        for (var r = 0; r < rmBtns.length; r++) {
          rmBtns[r].addEventListener("click", function (e) {
            toggleCartItem(e.currentTarget.getAttribute("data-cart-remove"), false);
          });
        }
      }

      var shareBtn = document.getElementById("btn-cart-share-link");
      if (shareBtn) {
        shareBtn.disabled = pricing.selectedCount === 0;
      }

      var proposal = Core.buildProposalText(state.cart, briefOpts);
      wireSafeMailtoLink(document.getElementById("btn-cart-mailto"), proposal);
    }

    function syncCartUI() {
      renderCartDrawer();
      renderFlagshipStrip();
      renderMatrix();
      renderBundles();
      updateBriefPreview();
    }

    /* ========================================================================
     * ACT 1: 3D DOMAIN HUD PILLS + SPATIAL F1-F7 CALLOUT LABELS + STAGE3D SYNC
     * ======================================================================== */
    function initStage3dLabels() {
      var container = document.getElementById("stage3d-labels");
      if (!container) return;
      var families = Core.getFamilies();
      container.innerHTML = "";
      stage3dLabelNodes = {};

      for (var i = 0; i < families.length; i++) {
        var fid = families[i].id;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "stage3d-node-tag";
        btn.setAttribute("data-s3d-fid", fid);
        btn.style.setProperty("--tag-dot", DOMAIN_DOT_COLORS[fid] || "var(--color-accent)");
        btn.innerHTML =
          '<span class="s3d-tag-dot" aria-hidden="true"></span>' +
          '<span class="s3d-tag-code">' + escHtml(fid) + "</span>" +
          '<span class="s3d-tag-name">' + escHtml(shortDomainLabel(fid)) + "</span>";
        btn.setAttribute("aria-label", fid + " · " + famDisplayName(fid));

        (function (familyId) {
          btn.addEventListener("click", function () {
            selectFamilyDomain(familyId, false);
          });
          btn.addEventListener("pointerenter", function () {
            hoveredDomain3d = familyId;
            if (stage3dCtrl) stage3dCtrl.setHoveredFamily(familyId);
            updateStage3dReadout(familyId);
            syncStage3dLabelStates();
          });
          btn.addEventListener("pointerleave", function () {
            hoveredDomain3d = null;
            if (stage3dCtrl) stage3dCtrl.setHoveredFamily(null);
            updateStage3dReadout(null);
            syncStage3dLabelStates();
          });
        })(fid);

        container.appendChild(btn);
        stage3dLabelNodes[fid] = btn;
      }
      syncStage3dLabelStates();
    }

    function refreshStage3dLabelText() {
      var ids = Object.keys(stage3dLabelNodes);
      for (var i = 0; i < ids.length; i++) {
        var fid = ids[i];
        var el = stage3dLabelNodes[fid];
        if (!el) continue;
        var nameSpan = el.querySelector(".s3d-tag-name");
        if (nameSpan) nameSpan.textContent = shortDomainLabel(fid);
        el.setAttribute("aria-label", fid + " · " + famDisplayName(fid));
      }
      syncStage3dLabelStates();
    }

    function syncStage3dLabelStates() {
      var ids = Object.keys(stage3dLabelNodes);
      for (var i = 0; i < ids.length; i++) {
        var fid = ids[i];
        var el = stage3dLabelNodes[fid];
        if (!el) continue;
        el.classList.toggle("is-active", state.family === fid);
        el.classList.toggle("is-hovered", hoveredDomain3d === fid);
      }
    }

    function updateStage3dProjectedLabels(projected) {
      var container = document.getElementById("stage3d-labels");
      if (!container || !projected) return;
      var w = container.clientWidth || 0;
      var h = container.clientHeight || 0;
      if (!w || !h) return;

      var hudTopEl = container.parentElement ? container.parentElement.querySelector(".stage3d-hud-top") : null;
      var hudBotEl = container.parentElement ? container.parentElement.querySelector(".stage3d-hud-bottom") : null;
      var minY = hudTopEl ? hudTopEl.offsetHeight + 24 : 56;
      var maxY = h - (hudBotEl ? hudBotEl.offsetHeight + 16 : 144);
      var minX = 42;
      var maxX = w - 42;
      var minSep = w < 440 ? 24 : 28;
      var xOverlap = 96;
      var visible = [];
      var ids = Object.keys(stage3dLabelNodes);

      for (var i = 0; i < ids.length; i++) {
        var fid = ids[i];
        var el = stage3dLabelNodes[fid];
        var pt = projected[fid];
        if (!el || !pt) continue;
        var cx = Math.max(minX, Math.min(maxX, pt.x));
        var cy = Math.max(minY, Math.min(maxY, pt.y));
        var inBounds = pt.visible && w >= 240 && h >= 260;
        if (!inBounds) {
          el.classList.remove("is-visible");
          continue;
        }
        visible.push({
          fid: fid,
          el: el,
          x: cx,
          y: cy,
          opacity: typeof pt.opacity === "number" ? pt.opacity : 0.9,
          zIndex: typeof pt.zIndex === "number" ? pt.zIndex : 10
        });
      }

      // Lightweight 2D screen-space vertical separation pass (prevents label collisions while orbiting)
      visible.sort(function (a, b) { return a.y - b.y; });
      for (var pass = 0; pass < 3; pass++) {
        for (var a = 0; a < visible.length; a++) {
          for (var b = a + 1; b < visible.length; b++) {
            var itemA = visible[a];
            var itemB = visible[b];
            if (Math.abs(itemA.x - itemB.x) >= xOverlap) continue;
            var dy = itemB.y - itemA.y;
            if (dy < minSep) {
              var push = (minSep - dy) * 0.52;
              itemA.y = Math.max(minY, itemA.y - push);
              itemB.y = Math.min(maxY, itemB.y + push);
            }
          }
        }
      }

      for (var v = 0; v < visible.length; v++) {
        var item = visible[v];
        item.el.style.transform = "translate3d(" + item.x.toFixed(1) + "px, " + item.y.toFixed(1) + "px, 0) translate(-50%, -100%)";
        item.el.style.opacity = item.opacity.toFixed(2);
        item.el.style.zIndex = String(item.zIndex);
        item.el.classList.add("is-visible");
      }
    }

    function renderStage3dPills() {
      var container = document.getElementById("stage3d-domain-pills");
      if (!container) return;
      var families = Core.getFamilies();
      var allModules = Core.getAllModules();
      var counts = {};
      for (var i = 0; i < allModules.length; i++) {
        var f = allModules[i].family;
        counts[f] = (counts[f] || 0) + 1;
      }

      var html = [
        '<button type="button" class="domain-orb-pill' + (state.family === "ALL" ? " is-active" : "") + '" data-orb-family="ALL">' +
        '<span class="orb-code">ALL</span><span>(' + allModules.length + ")</span></button>"
      ];

      for (var j = 0; j < families.length; j++) {
        var fam = families[j];
        var active = state.family === fam.id ? " is-active" : "";
        html.push(
          '<button type="button" class="domain-orb-pill' + active + '" data-orb-family="' + escHtml(fam.id) + '" title="' + escHtml(fam.id + " · " + famDisplayName(fam.id) + " (" + (counts[fam.id] || 0) + ")") + '">' +
          '<span class="orb-code">' + escHtml(fam.id) + "</span>" +
          "<span>" + escHtml(shortDomainLabel(fam.id)) + "</span>" +
          "</button>"
        );
      }

      container.innerHTML = html.join("");

      var pills = container.querySelectorAll("[data-orb-family]");
      for (var k = 0; k < pills.length; k++) {
        pills[k].addEventListener("click", function (e) {
          var fid = e.currentTarget.getAttribute("data-orb-family");
          selectFamilyDomain(fid, false);
        });
        pills[k].addEventListener("pointerenter", function (e) {
          var fid = e.currentTarget.getAttribute("data-orb-family");
          hoveredDomain3d = fid === "ALL" ? null : fid;
          if (stage3dCtrl) stage3dCtrl.setHoveredFamily(hoveredDomain3d);
          updateStage3dReadout(hoveredDomain3d);
          syncStage3dLabelStates();
        });
        pills[k].addEventListener("pointerleave", function () {
          hoveredDomain3d = null;
          if (stage3dCtrl) stage3dCtrl.setHoveredFamily(null);
          updateStage3dReadout(null);
          syncStage3dLabelStates();
        });
      }
      updateStage3dReadout(null);
      syncStage3dLabelStates();
    }

    var DOMAIN_SPOTLIGHT_ORDER = ["F1", "F2", "F4", "F5", "F7", "F3", "F6"];
    var DOMAIN_SPOTLIGHT_MOD = {
      F1: "M06",
      F2: "M12",
      F3: "M23",
      F4: "M31",
      F5: "M34",
      F6: "M44",
      F7: "M60"
    };
    var spotlightAutoIdx = 0;
    var spotlightActiveModId = "M06";
    var spotlightTimer = null;

    function renderStageSpotlight(hoveredFid) {
      var badgeEl = document.getElementById("stage3d-spot-badge");
      var textEl = document.getElementById("stage3d-spot-text");
      var costEl = document.getElementById("stage3d-spot-cost");
      if (!badgeEl || !textEl || !costEl) return;

      var fid = hoveredFid || (state.family !== "ALL" ? state.family : DOMAIN_SPOTLIGHT_ORDER[spotlightAutoIdx % DOMAIN_SPOTLIGHT_ORDER.length]);
      var mid = DOMAIN_SPOTLIGHT_MOD[fid] || "M06";
      var mod = Core.getModuleById(mid);
      if (!mod) return;
      var sc = mod.scenario || {};

      spotlightActiveModId = mid;
      var lang = getLang();
      var loc = locMod(mod);
      var packReady = hasLoadedLangPack(mod.id);
      var snippet = packReady
        ? (loc.hook || loc.accuracy || sc.hook_badge || sc.accuracy_proof || mod.name)
        : (loc.name || sc.en_name || mod.name);
      var econ = mod.economics || {};
      var costTxt = typeof econ.aiCostPerRun === "number" ? fmtRmb(econ.aiCostPerRun) : "";

      badgeEl.textContent = mid;
      textEl.textContent = snippet;
      textEl.title = snippet;
      costEl.textContent = mid === "M34" ? "-88.9%" : costTxt;
    }

    function startSpotlightAutoCycle() {
      if (spotlightTimer) clearInterval(spotlightTimer);
      var rm = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (rm) return;
      spotlightTimer = setInterval(function () {
        if (document.hidden || hoveredDomain3d || state.family !== "ALL") return;
        spotlightAutoIdx = (spotlightAutoIdx + 1) % DOMAIN_SPOTLIGHT_ORDER.length;
        renderStageSpotlight(null);
      }, 4800);
    }

    function updateStage3dReadout(hoveredFid) {
      var nameEl = document.getElementById("stage3d-readout-name");
      var hintEl = document.getElementById("stage3d-readout-hint");
      if (!nameEl || !hintEl) return;
      var target = hoveredFid || (state.family !== "ALL" ? state.family : null);
      if (!target) {
        nameEl.textContent = t("hero_hud_all");
        hintEl.textContent = t("hero_hud_hint");
      } else {
        nameEl.textContent = target + " · " + famDisplayName(target);
        hintEl.textContent = t("fam_" + target + "_tag");
      }
      renderStageSpotlight(hoveredFid);
    }

    function selectFamilyDomain(fid, scrollToMatrix) {
      state.family = !fid || fid === "ALL" ? "ALL" : fid;
      if (stage3dCtrl) {
        stage3dCtrl.focusFamily(state.family);
      }
      renderStage3dPills();
      renderFamilyTabs();
      renderMatrix();
      if (scrollToMatrix) {
        var cat = document.getElementById("catalog");
        if (cat) cat.scrollIntoView({ behavior: "smooth" });
      }
    }

    /* ========================================================================
     * ACT 2: 6-FLAGSHIP INSTANT CINEMA STRIP
     * ======================================================================== */
    function renderFlagshipStrip() {
      var grid = document.getElementById("flagship-grid");
      if (!grid) return;
      var ids = Core.getFeaturedIds();
      var html = [];

      for (var i = 0; i < ids.length; i++) {
        var mod = Core.getModuleById(ids[i]);
        if (!mod) continue;
        var sc = mod.scenario || {};
        var loc = locMod(mod);
        var econ = mod.economics || {};
        var inCart = isInCart(mod.id);
        var costStr = typeof econ.aiCostPerRun === "number" ? fmtRmb(econ.aiCostPerRun) : "¥0.012";
        var speedupStr = typeof econ.speedupRatio === "number" ? Math.round(econ.speedupRatio) + "×" : "24×";
        var paybackStr = typeof econ.paybackDays === "number" ? econ.paybackDays + t("th_finale_days_unit") : "32" + t("th_finale_days_unit");
        var packReady = hasLoadedLangPack(mod.id);
        var hookText = packReady
          ? (loc.hook || sc.hook_badge || t("lbl_flagship_badge"))
          : (t("lbl_flagship_badge") + " · " + costStr + t("lbl_per_run") + " · " + speedupStr);
        var proofText = packReady
          ? (loc.accuracy || loc.capability || sc.accuracy_proof || mod.capability)
          : (loc.pain || sc.en_tagline || mod.capability);
        var cartAria = inCart
          ? tOr("matrix_added_aria", mod.id + " added", { id: mod.id })
          : tOr("matrix_add_aria", "Add " + mod.id, { id: mod.id });

        html.push(
          '<article class="flagship-card" data-spotlight-card data-card-demo="' + escHtml(mod.id) + '">' +
          '<div class="flagship-top">' +
          '<span class="flagship-id-badge">' + escHtml(mod.id) + " · " + escHtml(mod.family) + "</span>" +
          '<span class="flagship-hook" title="' + escHtml(hookText) + '">' + escHtml(hookText) + "</span>" +
          "</div>" +
          '<h3 class="flagship-title">' + escHtml(loc.name || mod.name) + "</h3>" +
          '<p class="flagship-proof">' + escHtml(proofText) + "</p>" +
          '<div class="flagship-metrics">' +
          '<div class="fm-cell"><span class="fm-label">' + escHtml(t("lbl_ai_cost_run")) + '</span><strong class="fm-val is-emerald tabular">' + escHtml(costStr) + "</strong></div>" +
          '<div class="fm-cell"><span class="fm-label">' + escHtml(t("lbl_speedup")) + '</span><strong class="fm-val is-cyan tabular">' + escHtml(speedupStr) + "</strong></div>" +
          '<div class="fm-cell"><span class="fm-label">' + escHtml(t("lbl_payback")) + '</span><strong class="fm-val is-gold tabular">' + escHtml(paybackStr) + "</strong></div>" +
          "</div>" +
          '<div class="flagship-actions">' +
          '<button type="button" class="btn-play-cinema" data-play-demo="' + escHtml(mod.id) + '"><span aria-hidden="true">▶</span><span>' + escHtml(t("btn_watch_demo")) + "</span></button>" +
          '<button type="button" class="btn-add-mini' + (inCart ? " in-cart" : "") + '" data-toggle-cart="' + escHtml(mod.id) + '" aria-label="' + escHtml(cartAria) + '" title="' + escHtml(cartAria) + '">' + escHtml(inCart ? t("btn_in_cart") : t("btn_add_cart")) + "</button>" +
          "</div>" +
          "</article>"
        );
      }

      grid.innerHTML = html.join("");
      bindCardEvents(grid);
    }

    /* ========================================================================
     * ACT 3: 60-MODULE FILTERABLE DEEP-FUSION MATRIX (Top-12 Default + Annual Save)
     * ======================================================================== */
    function renderValuePills() {
      var wrap = document.getElementById("value-filter-pills");
      if (!wrap) return;
      var html = [];
      for (var i = 0; i < VALUE_TYPES.length; i++) {
        var vt = VALUE_TYPES[i];
        var active = state.valueType === vt.id ? " is-active" : "";
        html.push(
          '<button type="button" class="filter-pill' + active + '" data-value-filter="' + escHtml(vt.id) + '" aria-pressed="' + (state.valueType === vt.id ? "true" : "false") + '">' +
          escHtml(t(vt.key)) +
          "</button>"
        );
      }
      wrap.innerHTML = html.join("");
      var btns = wrap.querySelectorAll("[data-value-filter]");
      for (var j = 0; j < btns.length; j++) {
        btns[j].addEventListener("click", function (e) {
          state.valueType = e.currentTarget.getAttribute("data-value-filter");
          renderValuePills();
          renderMatrix();
        });
      }
    }

    function renderFamilyTabs() {
      var wrap = document.getElementById("family-tabs");
      if (!wrap) return;
      var families = Core.getFamilies();
      var allModules = Core.getAllModules();
      var counts = {};
      for (var i = 0; i < allModules.length; i++) {
        counts[allModules[i].family] = (counts[allModules[i].family] || 0) + 1;
      }

      var html = [
        '<button type="button" role="tab" class="family-tab' + (state.family === "ALL" ? " is-active" : "") + '" aria-selected="' + (state.family === "ALL" ? "true" : "false") + '" data-fam-tab="ALL" title="' + escHtml(t("cat_filter_all") + " (" + allModules.length + ")") + '">' +
        "<span>" + escHtml(t("cat_filter_all")) + '</span><span class="tab-count">' + allModules.length + "</span></button>"
      ];

      for (var j = 0; j < families.length; j++) {
        var fam = families[j];
        var isAct = state.family === fam.id;
        var fullFamTitle = fam.id + " · " + famDisplayName(fam.id) + " (" + (counts[fam.id] || 0) + ")";
        html.push(
          '<button type="button" role="tab" class="family-tab' + (isAct ? " is-active" : "") + '" aria-selected="' + (isAct ? "true" : "false") + '" data-fam-tab="' + escHtml(fam.id) + '" title="' + escHtml(fullFamTitle) + '">' +
          '<span class="mono-num">' + escHtml(fam.id) + "</span>" +
          "<span>" + escHtml(shortDomainLabel(fam.id)) + "</span>" +
          '<span class="tab-count">' + (counts[fam.id] || 0) + "</span>" +
          "</button>"
        );
      }

      wrap.innerHTML = html.join("");
      var tabs = wrap.querySelectorAll("[data-fam-tab]");
      for (var k = 0; k < tabs.length; k++) {
        tabs[k].addEventListener("click", function (e) {
          selectFamilyDomain(e.currentTarget.getAttribute("data-fam-tab"), false);
        });
      }
    }

    function getFilteredModules() {
      var all = Core.getAllModules();
      var q = state.query.trim().toLowerCase();
      return all.filter(function (mod) {
        if (state.family !== "ALL" && mod.family !== state.family) return false;
        if (state.valueType !== "ALL" && mod.value_type !== state.valueType) return false;
        if (q) {
          var loc = locMod(mod);
          var haystack = [
            mod.id,
            mod.family,
            mod.name,
            loc.name,
            mod.value_type,
            valueTypeDisplay(mod.value_type),
            mod.pain,
            loc.pain,
            mod.capability,
            loc.capability,
            mod.scenario && mod.scenario.en_name,
            mod.scenario && mod.scenario.en_tagline,
            mod.scenario && mod.scenario.case_title
          ].join(" ").toLowerCase();
          if (haystack.indexOf(q) === -1) return false;
        }
        return true;
      });
    }

    function getAnnualSavingsVal(mod) {
      var econ = (mod && mod.economics) || {};
      if (typeof econ.annualNetSavings === "number" && econ.annualNetSavings > 0) return econ.annualNetSavings;
      if (typeof econ.annualLaborSavings === "number" && econ.annualLaborSavings > 0) return econ.annualLaborSavings;
      return 0;
    }

    function sortModules(list) {
      var out = list.slice();
      if (state.sortBy === "payback") {
        out.sort(function (a, b) {
          var pa = a.economics && typeof a.economics.paybackDays === "number" ? a.economics.paybackDays : 99999;
          var pb = b.economics && typeof b.economics.paybackDays === "number" ? b.economics.paybackDays : 99999;
          if (pa !== pb) return pa - pb;
          return getAnnualSavingsVal(b) - getAnnualSavingsVal(a);
        });
      } else if (state.sortBy === "savings") {
        out.sort(function (a, b) {
          var diff = getAnnualSavingsVal(b) - getAnnualSavingsVal(a);
          if (diff !== 0) return diff;
          var pa = a.economics && typeof a.economics.paybackDays === "number" ? a.economics.paybackDays : 99999;
          var pb = b.economics && typeof b.economics.paybackDays === "number" ? b.economics.paybackDays : 99999;
          return pa - pb;
        });
      } else if (state.sortBy === "setup_asc") {
        out.sort(function (a, b) {
          var sa = Number(a.setup_min) || 0;
          var sb = Number(b.setup_min) || 0;
          if (sa !== sb) return sa - sb;
          return (Number(a.setup_max) || 0) - (Number(b.setup_max) || 0);
        });
      } else if (state.sortBy === "ai_asc") {
        out.sort(function (a, b) {
          var ca = a.economics && typeof a.economics.aiCostPerRun === "number" ? a.economics.aiCostPerRun : 999;
          var cb = b.economics && typeof b.economics.aiCostPerRun === "number" ? b.economics.aiCostPerRun : 999;
          if (ca !== cb) return ca - cb;
          return getAnnualSavingsVal(b) - getAnnualSavingsVal(a);
        });
      }
      return out;
    }

    function pickTop12HighImpact(allList) {
      var featuredIds = Core.getFeaturedIds();
      var byId = Object.create(null);
      for (var i = 0; i < allList.length; i++) {
        byId[allList[i].id] = allList[i];
      }
      var picked = [];
      var pickedSet = Object.create(null);

      // 6 Flagships first
      for (var f = 0; f < featuredIds.length; f++) {
        var fm = byId[featuredIds[f]];
        if (fm) {
          picked.push(fm);
          pickedSet[fm.id] = true;
        }
      }

      // Top 6 fast-cash wedges (fastest payback, then highest annual savings)
      var remaining = allList.filter(function (m) {
        return !pickedSet[m.id];
      });
      remaining.sort(function (a, b) {
        var pa = a.economics && typeof a.economics.paybackDays === "number" ? a.economics.paybackDays : 999;
        var pb = b.economics && typeof b.economics.paybackDays === "number" ? b.economics.paybackDays : 999;
        if (pa !== pb) return pa - pb;
        return getAnnualSavingsVal(b) - getAnnualSavingsVal(a);
      });

      var need = Math.max(0, DEFAULT_MATRIX_LIMIT - picked.length);
      for (var r = 0; r < need && r < remaining.length; r++) {
        picked.push(remaining[r]);
      }
      return picked;
    }

    function syncViewToggleUI() {
      var gridBtn = document.getElementById("btn-view-grid");
      var tableBtn = document.getElementById("btn-view-table");
      var isTable = state.viewMode === "table";
      if (gridBtn) {
        gridBtn.classList.toggle("is-active", !isTable);
        gridBtn.setAttribute("aria-pressed", !isTable ? "true" : "false");
      }
      if (tableBtn) {
        tableBtn.classList.toggle("is-active", isTable);
        tableBtn.setAttribute("aria-pressed", isTable ? "true" : "false");
      }
    }

    function renderCfoTableDock() {
      var dock = document.getElementById("cfo-table-dock");
      if (!dock) return;
      if (state.viewMode !== "table" || !state.cart.length) {
        dock.hidden = true;
        dock.innerHTML = "";
        return;
      }
      var pricing = Core.computeCartPricing(state.cart);
      var summaryStr = tOr(
        "tbl_summary_fmt",
        "已选 " + pricing.selectedCount + " 项 · 预估 " + fmtRange(pricing.setupMin, pricing.setupMax),
        { count: pricing.selectedCount, setup: fmtRange(pricing.setupMin, pricing.setupMax) }
      );
      dock.hidden = false;
      dock.innerHTML =
        '<span class="cfo-dock-summary tabular">' + escHtml(summaryStr) + "</span>" +
        '<div class="cfo-dock-actions">' +
        '<button type="button" id="btn-dock-open-cart" class="btn-secondary">' + escHtml(t("nav_cart") + " (" + pricing.selectedCount + ")") + "</button>" +
        '<button type="button" id="btn-dock-consult" class="btn-primary">' + escHtml(t("btn_direct_consult")) + "</button>" +
        "</div>";
      var openBtn = document.getElementById("btn-dock-open-cart");
      if (openBtn) openBtn.addEventListener("click", openCartDrawer);
      var consultBtn = document.getElementById("btn-dock-consult");
      if (consultBtn) consultBtn.addEventListener("click", openConsultModal);
    }

    function renderCfoTable(visibleList) {
      var rows = [];
      for (var i = 0; i < visibleList.length; i++) {
        var mod = visibleList[i];
        var econ = mod.economics || {};
        var inCart = isInCart(mod.id);
        var aiRun = typeof econ.aiCostPerRun === "number" ? fmtRmb(econ.aiCostPerRun) + t("lbl_per_run") : "¥0.01" + t("lbl_per_run");
        var annualSaveVal = getAnnualSavingsVal(mod);
        var saveStr = annualSaveVal > 0 ? fmtRmb(annualSaveVal) : "—";
        var paybackStr = typeof econ.paybackDays === "number" ? econ.paybackDays + t("th_finale_days_unit") : "—";
        var setupRange = fmtRange(mod.setup_min, mod.setup_max);
        var deliveryStr = fmtDeliveryDays(mod);
        var vtLabel = valueTypeDisplay(mod.value_type);
        var cartAria = inCart
          ? tOr("matrix_added_aria", mod.id + " added", { id: mod.id })
          : tOr("matrix_add_aria", "Add " + mod.id, { id: mod.id });

        rows.push(
          '<tr class="' + (inCart ? "is-in-cart" : "") + '">' +
          '<td class="cfo-id-cell"><span class="cfo-id-stack"><span class="mod-id">' + escHtml(mod.id) + '</span><span class="cfo-fam-chip">' + escHtml(mod.family) + "</span></span></td>" +
          '<td class="cfo-mod-cell">' +
            '<div class="cfo-mod-head">' +
              '<button type="button" class="cfo-mod-title-btn" data-play-demo="' + escHtml(mod.id) + '">' + escHtml(modDisplayName(mod)) + "</button>" +
              '<button type="button" class="info-tip-btn" data-tip-mod="' + escHtml(mod.id) + '" aria-controls="vfirst-popover" aria-label="' + escHtml(t("cat_popover_btn") + " " + mod.id) + '" aria-expanded="false">?</button>' +
            "</div>" +
            '<p class="cfo-mod-pain">' + escHtml(modDisplaySummary(mod)) + "</p>" +
          "</td>" +
          '<td><span class="mod-val-tag" data-vtype="' + escHtml(mod.value_type) + '">' + escHtml(vtLabel) + "</span></td>" +
          '<td class="is-num"><span class="cfo-num-ai">' + escHtml(aiRun) + "</span></td>" +
          '<td class="is-num"><span class="cfo-num-save">' + escHtml(saveStr) + "</span></td>" +
          '<td class="is-num"><span class="cfo-num-payback">' + escHtml(paybackStr) + "</span></td>" +
          '<td class="cfo-setup-cell"><span>' + escHtml(setupRange) + '</span><span class="cfo-setup-days">' + escHtml(deliveryStr) + "</span></td>" +
          '<td class="cfo-actions-cell"><div class="cfo-act-group">' +
            '<button type="button" class="cfo-play-btn" data-play-demo="' + escHtml(mod.id) + '">' + escHtml(t("btn_watch_demo_short")) + "</button>" +
            '<button type="button" class="btn-add-mini cfo-cart-btn' + (inCart ? " in-cart" : "") + '" data-toggle-cart="' + escHtml(mod.id) + '" aria-label="' + escHtml(cartAria) + '" title="' + escHtml(cartAria) + '">' + escHtml(inCart ? "✓" : "+") + "</button>" +
          "</div></td>" +
          "</tr>"
        );
      }

      return (
        '<div class="cfo-table-wrap">' +
        '<table class="cfo-quote-table">' +
        "<thead><tr>" +
        "<th>" + escHtml(t("tbl_col_id")) + "</th>" +
        "<th>" + escHtml(t("tbl_col_module")) + "</th>" +
        "<th>" + escHtml(t("tbl_col_value")) + "</th>" +
        '<th class="is-num">' + escHtml(t("tbl_col_ai")) + "</th>" +
        '<th class="is-num">' + escHtml(t("tbl_col_savings")) + "</th>" +
        '<th class="is-num">' + escHtml(t("tbl_col_payback")) + "</th>" +
        "<th>" + escHtml(t("tbl_col_setup")) + "</th>" +
        '<th class="is-num">' + escHtml(t("tbl_col_action")) + "</th>" +
        "</tr></thead>" +
        "<tbody>" + rows.join("") + "</tbody>" +
        "</table></div>"
      );
    }

    function renderMatrix() {
      var grid = document.getElementById("matrix-grid");
      var countEl = document.getElementById("matrix-count");
      var resetBtn = document.getElementById("btn-reset-filters");
      var expandWrap = document.getElementById("matrix-expand-wrap");
      var mobileDot = document.getElementById("mobile-facets-dot");
      if (!grid) return;

      syncViewToggleUI();

      var all = Core.getAllModules();
      var list = sortModules(getFilteredModules());
      var hasFilter = state.family !== "ALL" || state.valueType !== "ALL" || Boolean(state.query.trim());
      var hasSort = state.sortBy !== "default";
      var isTableMode = state.viewMode === "table";

      if (mobileDot) {
        mobileDot.hidden = !(state.family !== "ALL" || state.valueType !== "ALL");
      }

      var visibleList = list;
      var canCollapseOrExpand = !isTableMode && !hasFilter && !hasSort && list.length > DEFAULT_MATRIX_LIMIT;
      if (canCollapseOrExpand && !state.matrixExpanded) {
        visibleList = pickTop12HighImpact(list);
      }

      if (countEl) {
        countEl.textContent = t("cat_count_tpl", { shown: visibleList.length, total: all.length });
      }
      if (resetBtn) {
        resetBtn.hidden = !(hasFilter || hasSort);
      }

      grid.classList.toggle("is-table-mode", isTableMode);

      if (!visibleList.length) {
        grid.innerHTML = '<div class="matrix-empty">' + escHtml(t("cat_empty")) + "</div>";
        if (expandWrap) expandWrap.hidden = true;
        renderCfoTableDock();
        return;
      }

      if (isTableMode) {
        grid.innerHTML = renderCfoTable(visibleList);
        bindCardEvents(grid);
        if (expandWrap) {
          expandWrap.hidden = true;
          expandWrap.innerHTML = "";
        }
        renderCfoTableDock();
        return;
      }

      var savePrefix = tOr("lbl_year_save", isZh() ? "年省" : "Save/yr");
      var html = [];
      for (var i = 0; i < visibleList.length; i++) {
        var mod = visibleList[i];
        var econ = mod.economics || {};
        var inCart = isInCart(mod.id);
        var aiRun = typeof econ.aiCostPerRun === "number" ? fmtRmb(econ.aiCostPerRun) + t("lbl_per_run") : "¥0.01" + t("lbl_per_run");
        var annualSaveVal = getAnnualSavingsVal(mod);
        var saveStr = annualSaveVal > 0 ? savePrefix + " " + fmtRmb(annualSaveVal) : "";
        var setupRange = fmtRange(mod.setup_min, mod.setup_max);
        var deliveryStr = fmtDeliveryDays(mod);
        var vtLabel = valueTypeDisplay(mod.value_type);
        var cartAria = inCart
          ? tOr("matrix_added_aria", mod.id + " added", { id: mod.id })
          : tOr("matrix_add_aria", "Add " + mod.id, { id: mod.id });

        html.push(
          '<article class="mod-card' + (inCart ? " is-in-cart" : "") + '" data-spotlight-card data-card-demo="' + escHtml(mod.id) + '">' +
          '<div class="mod-card-head">' +
          '<div class="mod-id-row">' +
          '<span class="mod-id">' + escHtml(mod.id) + "</span>" +
          '<span class="mod-val-tag" data-vtype="' + escHtml(mod.value_type) + '">' + escHtml(vtLabel) + "</span>" +
          "</div>" +
          '<button type="button" class="info-tip-btn" data-tip-mod="' + escHtml(mod.id) + '" aria-controls="vfirst-popover" aria-label="' + escHtml(t("cat_popover_btn") + " " + mod.id) + '" aria-expanded="false">?</button>' +
          "</div>" +
          '<h3 class="mod-title">' + escHtml(modDisplayName(mod)) + "</h3>" +
          '<p class="mod-pain">' + escHtml(modDisplaySummary(mod)) + "</p>" +
          '<div class="mod-econ-strip">' +
          '<div class="mod-econ-top">' +
          '<span class="mod-econ-ai tabular">AI ' + escHtml(aiRun) + "</span>" +
          (saveStr ? '<span class="mod-econ-save tabular">' + escHtml(saveStr) + "</span>" : "") +
          "</div>" +
          '<span class="mod-econ-setup tabular">' + escHtml(setupRange) + " · " + escHtml(deliveryStr) + "</span>" +
          "</div>" +
          '<div class="mod-foot">' +
          '<button type="button" class="mod-play-btn" data-play-demo="' + escHtml(mod.id) + '">' + escHtml(t("btn_watch_demo_short")) + "</button>" +
          '<button type="button" class="btn-add-mini' + (inCart ? " in-cart" : "") + '" data-toggle-cart="' + escHtml(mod.id) + '" aria-label="' + escHtml(cartAria) + '" title="' + escHtml(cartAria) + '">' + escHtml(inCart ? "✓" : "+") + "</button>" +
          "</div>" +
          "</article>"
        );
      }

      grid.innerHTML = html.join("");
      bindCardEvents(grid);
      renderCfoTableDock();

      if (expandWrap) {
        if (canCollapseOrExpand) {
          var expandLbl = state.matrixExpanded
            ? tOr("matrix_collapse_fmt", tOr("btn_collapse_all", "收起"))
            : tOr("matrix_expand_fmt", tOr("btn_expand_all", "展开全部"), { total: list.length, shown: visibleList.length });
          expandWrap.hidden = false;
          expandWrap.innerHTML =
            '<button type="button" id="btn-matrix-toggle-expand" class="matrix-expand-btn" aria-expanded="' + (state.matrixExpanded ? "true" : "false") + '">' +
            escHtml(expandLbl) +
            "</button>";
          var toggleBtn = document.getElementById("btn-matrix-toggle-expand");
          if (toggleBtn) {
            toggleBtn.addEventListener("click", function () {
              state.matrixExpanded = !state.matrixExpanded;
              renderMatrix();
            });
          }
        } else {
          expandWrap.hidden = true;
          expandWrap.innerHTML = "";
        }
      }
    }

    function bindCardEvents(root) {
      var playBtns = root.querySelectorAll("[data-play-demo]");
      for (var i = 0; i < playBtns.length; i++) {
        playBtns[i].addEventListener("click", function (e) {
          e.stopPropagation();
          openTheater(e.currentTarget.getAttribute("data-play-demo"));
        });
      }

      var cartBtns = root.querySelectorAll("[data-toggle-cart]");
      for (var j = 0; j < cartBtns.length; j++) {
        cartBtns[j].addEventListener("click", function (e) {
          e.stopPropagation();
          toggleCartItem(e.currentTarget.getAttribute("data-toggle-cart"), false);
        });
      }

      var cards = root.querySelectorAll("[data-spotlight-card]");
      for (var k = 0; k < cards.length; k++) {
        cards[k].addEventListener("pointermove", function (e) {
          var card = e.currentTarget;
          var rect = card.getBoundingClientRect();
          card.style.setProperty("--mx", Math.round(e.clientX - rect.left) + "px");
          card.style.setProperty("--my", Math.round(e.clientY - rect.top) + "px");
        });
        cards[k].addEventListener("click", function (e) {
          if (e.target.closest("button, a, input")) return;
          var id = e.currentTarget.getAttribute("data-card-demo");
          if (id) openTheater(id);
        });
      }
    }

    /* ========================================================================
     * ACT 5A: 4 LANDING BUNDLES (CSS Ellipsis Chips — Zero slice(0,12))
     * ======================================================================== */
    function renderBundles() {
      var grid = document.getElementById("bundles-grid");
      if (!grid) return;
      var bundles = Core.getBundles();
      var html = [];

      for (var i = 0; i < bundles.length; i++) {
        var bnd = bundles[i];
        var allInCart = bnd.items.every(function (id) {
          return isInCart(id);
        });
        var chips = bnd.items.map(function (id) {
          var m = Core.getModuleById(id);
          var fullName = m ? modDisplayName(m) : id;
          return (
            '<button type="button" class="bundle-mod-chip" data-play-demo="' + escHtml(id) + '" title="' + escHtml(id + " · " + fullName) + '">▶ ' +
            escHtml(id) + (m ? " " + escHtml(fullName) : "") +
            "</button>"
          );
        }).join("");

        html.push(
          '<article class="bundle-card">' +
          '<div class="bundle-head">' +
          '<span class="bundle-id">' + escHtml(bnd.id) + "</span>" +
          '<span class="bundle-delivery">' + escHtml(t("bnd_" + bnd.id + "_delivery")) + "</span>" +
          "</div>" +
          '<h3 class="bundle-title">' + escHtml(t("bnd_" + bnd.id + "_name")) + "</h3>" +
          '<p class="bundle-target">' + escHtml(t("bnd_target_lbl")) + escHtml(getColon()) + escHtml(t("bnd_" + bnd.id + "_target")) + "</p>" +
          '<p class="bundle-pitch">' + escHtml(t("bnd_" + bnd.id + "_pitch")) + "</p>" +
          '<div class="bundle-modules">' + chips + "</div>" +
          '<div class="bundle-foot">' +
          '<div class="bundle-price">' +
          '<strong class="tabular">' + escHtml(fmtRange(bnd.setup_min, bnd.setup_max)) + "</strong>" +
          '<small class="tabular">' + escHtml(t("bnd_mrr_lbl")) + " " + escHtml(fmtRange(bnd.mrr_min, bnd.mrr_max)) + escHtml(t("lbl_per_month")) + "</small>" +
          "</div>" +
          '<button type="button" class="' + (allInCart ? "btn-emerald" : "btn-primary") + '" data-add-bundle="' + escHtml(bnd.id) + '">' +
          escHtml(allInCart ? t("bnd_btn_added") : t("bnd_btn_add")) +
          "</button>" +
          "</div>" +
          "</article>"
        );
      }

      grid.innerHTML = html.join("");
      bindCardEvents(grid);

      var addBtns = grid.querySelectorAll("[data-add-bundle]");
      for (var k = 0; k < addBtns.length; k++) {
        addBtns[k].addEventListener("click", function (e) {
          addBundleToCart(e.currentTarget.getAttribute("data-add-bundle"));
        });
      }
    }

    /* ========================================================================
     * ACT 5B: PERSISTED 1-MINUTE INQUIRY BRIEF COMPOSER + CART BRIDGE
     * ======================================================================== */
    function hydrateBriefDomFromState() {
      var trackChips = document.querySelectorAll("#brief-tracks .brief-chip");
      var anyActive = false;
      for (var i = 0; i < trackChips.length; i++) {
        var key = trackChips[i].getAttribute("data-track");
        var isAct = state.selectedTracks.indexOf(key) !== -1;
        if (isAct) anyActive = true;
        trackChips[i].classList.toggle("active", isAct);
        trackChips[i].setAttribute("aria-pressed", isAct ? "true" : "false");
      }
      if (!anyActive && trackChips.length) {
        trackChips[0].classList.add("active");
        trackChips[0].setAttribute("aria-pressed", "true");
        state.selectedTracks = [trackChips[0].getAttribute("data-track") || "transform"];
      }

      var timeChips = document.querySelectorAll("#brief-timelines .brief-chip");
      var matchedTime = false;
      for (var j = 0; j < timeChips.length; j++) {
        var tKey = timeChips[j].getAttribute("data-time");
        var isThis = tKey === state.selectedTime;
        if (isThis) matchedTime = true;
        timeChips[j].classList.toggle("active", isThis);
        timeChips[j].setAttribute("aria-pressed", isThis ? "true" : "false");
      }
      if (!matchedTime && timeChips.length) {
        timeChips[0].classList.add("active");
        timeChips[0].setAttribute("aria-pressed", "true");
        state.selectedTime = timeChips[0].getAttribute("data-time") || "fast";
      }

      var notesEl = document.getElementById("brief-notes");
      if (notesEl && notesEl.value !== state.notes) {
        notesEl.value = state.notes;
      }
    }

    function updateBriefPreview() {
      var pre = document.getElementById("brief-preview");
      var mailto = document.getElementById("brief-mailto");
      var cartSummaryEl = document.getElementById("brief-cart-summary");
      if (cartSummaryEl) {
        cartSummaryEl.textContent =
          t("nav_cart") + " (" + state.cart.length + ")" +
          (state.cart.length ? " · " + state.cart.slice(0, 4).join(", ") + (state.cart.length > 4 ? "…" : "") : "");
      }
      if (!pre) return;
      var text = Core.buildProposalText(state.cart, getBriefOptions());
      pre.textContent = text;
      wireSafeMailtoLink(mailto, text);
    }

    function bindBriefComposer() {
      hydrateBriefDomFromState();

      var trackWrap = document.getElementById("brief-tracks");
      if (trackWrap) {
        trackWrap.addEventListener("click", function (e) {
          var btn = e.target.closest(".brief-chip");
          if (!btn) return;
          btn.classList.toggle("active");
          var activeNodes = trackWrap.querySelectorAll(".brief-chip.active");
          if (activeNodes.length === 0) {
            btn.classList.add("active");
            activeNodes = trackWrap.querySelectorAll(".brief-chip.active");
          }
          btn.setAttribute("aria-pressed", btn.classList.contains("active") ? "true" : "false");
          var nextTracks = [];
          for (var i = 0; i < activeNodes.length; i++) {
            var dk = activeNodes[i].getAttribute("data-track");
            if (dk) nextTracks.push(dk);
          }
          state.selectedTracks = nextTracks;
          saveBriefState();
          updateBriefPreview();
          renderCartDrawer();
        });
      }

      var timeWrap = document.getElementById("brief-timelines");
      if (timeWrap) {
        timeWrap.addEventListener("click", function (e) {
          var btn = e.target.closest(".brief-chip");
          if (!btn) return;
          var all = timeWrap.querySelectorAll(".brief-chip");
          for (var i = 0; i < all.length; i++) {
            var isThis = all[i] === btn;
            all[i].classList.toggle("active", isThis);
            all[i].setAttribute("aria-pressed", isThis ? "true" : "false");
          }
          state.selectedTime = btn.getAttribute("data-time") || "fast";
          saveBriefState();
          updateBriefPreview();
          renderCartDrawer();
        });
      }

      var notesEl = document.getElementById("brief-notes");
      if (notesEl) {
        notesEl.addEventListener("input", function () {
          state.notes = notesEl.value;
          saveBriefState();
          updateBriefPreview();
        });
      }

      var copyBtn = document.getElementById("brief-copy-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          var text = Core.buildProposalText(state.cart, getBriefOptions());
          copyText(text, t("toast_copied_brief"));
        });
      }

      var briefEditCartBtn = document.getElementById("btn-brief-edit-cart");
      if (briefEditCartBtn) {
        briefEditCartBtn.addEventListener("click", openCartDrawer);
      }

      function attachMailtoCopyGuard(anchorId) {
        var el = document.getElementById(anchorId);
        if (!el) return;
        el.addEventListener("click", function () {
          if (el.dataset.mailtoTruncated === "true") {
            var text = Core.buildProposalText(state.cart, getBriefOptions());
            copyText(text, tOr("toast_copied_brief", "完整提案已自动复制到剪贴板，请直接粘贴进邮件正文"), true);
          }
        });
      }
      attachMailtoCopyGuard("brief-mailto");
      attachMailtoCopyGuard("btn-cart-mailto");

      var directPills = document.querySelectorAll("[data-copy-val]");
      for (var i = 0; i < directPills.length; i++) {
        directPills[i].addEventListener("click", function (e) {
          var val = e.currentTarget.getAttribute("data-copy-val");
          if (val) copyText(val, t("toast_copied_val") + val);
        });
      }
    }

    /* ========================================================================
     * ⌘K FUZZY COMMAND PALETTE (<dialog id="cmdk-dialog">, A11y Focus & Scroll)
     * ======================================================================== */
    var cmdkDialog = document.getElementById("cmdk-dialog");
    var cmdkInput = document.getElementById("cmdk-input");
    var cmdkList = document.getElementById("cmdk-list");

    function buildCmdkCatalog() {
      var entries = [];
      var featured = Core.getFeaturedIds();
      var families = Core.getFamilies();
      var bundles = Core.getBundles();
      var modules = Core.getAllModules();

      for (var f = 0; f < featured.length; f++) {
        var fm = Core.getModuleById(featured[f]);
        if (!fm) continue;
        var fLoc = locMod(fm);
        entries.push({
          type: "module",
          id: fm.id,
          title: "▶ " + fm.id + " · " + (fLoc.name || fm.name),
          sub: (hasLoadedLangPack(fm.id) && fLoc.hook) || fLoc.pain || ((fm.scenario && fm.scenario.hook_badge) || fm.pain),
          tag: t("lbl_flagship_badge"),
          search: (fm.id + " " + fm.name + " " + fLoc.name + " " + (fm.scenario && fm.scenario.en_name || "") + " " + fm.pain + " " + fLoc.pain + " flagship 王牌").toLowerCase(),
          run: (function (mid) {
            return function () { openTheater(mid); };
          })(fm.id)
        });
      }

      for (var d = 0; d < families.length; d++) {
        var fam = families[d];
        entries.push({
          type: "family",
          id: fam.id,
          title: fam.id + " · " + famDisplayName(fam.id),
          sub: t("fam_" + fam.id + "_tag"),
          tag: t("cmdk_group_domains"),
          search: (fam.id + " " + fam.name + " " + famDisplayName(fam.id) + " " + shortDomainLabel(fam.id) + " " + fam.tagline + " " + t("fam_" + fam.id + "_tag")).toLowerCase(),
          run: (function (fid) {
            return function () { selectFamilyDomain(fid, true); };
          })(fam.id)
        });
      }

      for (var b = 0; b < bundles.length; b++) {
        var bnd = bundles[b];
        var bndLocName = t("bnd_" + bnd.id + "_name");
        var bndLocPitch = t("bnd_" + bnd.id + "_pitch");
        entries.push({
          type: "bundle",
          id: bnd.id,
          title: bnd.id + " · " + bndLocName,
          sub: bnd.items.join(" + ") + " · " + fmtRange(bnd.setup_min, bnd.setup_max),
          tag: t("cmdk_group_bundles"),
          search: (bnd.id + " " + bnd.name + " " + bndLocName + " " + bnd.items.join(" ") + " " + bnd.pitch + " " + bndLocPitch).toLowerCase(),
          run: (function (bid) {
            return function () { addBundleToCart(bid); };
          })(bnd.id)
        });
      }

      for (var m = 0; m < modules.length; m++) {
        var mod = modules[m];
        if (featured.indexOf(mod.id) !== -1) continue;
        var mLoc = locMod(mod);
        var vtLbl = valueTypeDisplay(mod.value_type);
        entries.push({
          type: "module",
          id: mod.id,
          title: mod.id + " · " + (mLoc.name || mod.name),
          sub: mLoc.pain || mod.pain,
          tag: mod.family + " · " + vtLbl,
          search: (mod.id + " " + mod.family + " " + mod.name + " " + mLoc.name + " " + mod.value_type + " " + vtLbl + " " + mod.pain + " " + mLoc.pain + " " + (mod.scenario && mod.scenario.en_name || "")).toLowerCase(),
          run: (function (mid) {
            return function () { openTheater(mid); };
          })(mod.id)
        });
      }

      return entries;
    }

    function renderCmdkList() {
      if (!cmdkList || !cmdkInput) return;
      var q = cmdkInput.value.trim().toLowerCase();
      var all = buildCmdkCatalog();
      state.cmdkItems = all.filter(function (it) {
        if (!q) return true;
        return it.search.indexOf(q) !== -1;
      }).slice(0, 24);

      state.cmdkIndex = Math.min(state.cmdkIndex, Math.max(0, state.cmdkItems.length - 1));

      if (!state.cmdkItems.length) {
        cmdkList.innerHTML = '<div class="cart-empty">' + escHtml(t("cmdk_empty")) + "</div>";
        cmdkInput.removeAttribute("aria-activedescendant");
        return;
      }

      var html = [];
      for (var i = 0; i < state.cmdkItems.length; i++) {
        var item = state.cmdkItems[i];
        var sel = i === state.cmdkIndex ? " is-selected" : "";
        html.push(
          '<button type="button" id="cmdk-opt-' + i + '" role="option" aria-selected="' + (i === state.cmdkIndex ? "true" : "false") + '" class="cmdk-item' + sel + '" data-cmdk-idx="' + i + '">' +
          '<span class="cmdk-item-main">' +
          '<span class="cmdk-item-title">' + escHtml(item.title) + "</span>" +
          '<span class="cmdk-item-sub">' + escHtml(item.sub) + "</span>" +
          "</span>" +
          '<span class="cmdk-item-tag">' + escHtml(item.tag) + "</span>" +
          "</button>"
        );
      }

      cmdkList.innerHTML = html.join("");
      var activeOptId = "cmdk-opt-" + state.cmdkIndex;
      cmdkInput.setAttribute("aria-activedescendant", activeOptId);

      var selectedEl = document.getElementById(activeOptId);
      if (selectedEl && typeof selectedEl.scrollIntoView === "function") {
        selectedEl.scrollIntoView({ block: "nearest" });
      }

      var btns = cmdkList.querySelectorAll("[data-cmdk-idx]");
      for (var k = 0; k < btns.length; k++) {
        btns[k].addEventListener("click", function (e) {
          var idx = Number(e.currentTarget.getAttribute("data-cmdk-idx"));
          var target = state.cmdkItems[idx];
          closeCmdk(true);
          if (target) target.run();
        });
      }
    }

    function openCmdk() {
      if (!cmdkDialog) return;
      hidePopover();
      cmdkLastFocus = document.activeElement;
      if (typeof cmdkDialog.showModal === "function") {
        if (!cmdkDialog.open) cmdkDialog.showModal();
      } else {
        cmdkDialog.setAttribute("open", "");
      }
      if (cmdkInput) {
        cmdkInput.value = "";
        state.cmdkIndex = 0;
        renderCmdkList();
        setTimeout(function () {
          cmdkInput.focus();
        }, 20);
      }
    }

    function closeCmdk(skipRestore) {
      if (!cmdkDialog) return;
      if (skipRestore) cmdkLastFocus = null;
      if (typeof cmdkDialog.close === "function" && cmdkDialog.open) {
        cmdkDialog.close();
      } else {
        cmdkDialog.removeAttribute("open");
        if (!skipRestore && cmdkLastFocus && typeof cmdkLastFocus.focus === "function" && document.contains(cmdkLastFocus)) {
          cmdkLastFocus.focus();
        }
        cmdkLastFocus = null;
      }
    }

    if (cmdkDialog) {
      cmdkDialog.addEventListener("close", function () {
        if (cmdkLastFocus && typeof cmdkLastFocus.focus === "function" && document.contains(cmdkLastFocus)) {
          cmdkLastFocus.focus();
        }
        cmdkLastFocus = null;
      });
    }

    /* ========================================================================
     * ACT 4: NDA CASE FILTERS & HIGH-RES LIGHTBOX (<dialog id="shot-lightbox">)
     * ======================================================================== */
    function bindCasesAndLightbox() {
      var filterBtns = document.querySelectorAll("[data-case-filter]");
      var dossiers = document.querySelectorAll("#dossier-list .dossier-card");
      for (var i = 0; i < filterBtns.length; i++) {
        filterBtns[i].addEventListener("click", function (e) {
          var cat = e.currentTarget.getAttribute("data-case-filter");
          for (var j = 0; j < filterBtns.length; j++) {
            var active = filterBtns[j] === e.currentTarget;
            filterBtns[j].classList.toggle("is-active", active);
            filterBtns[j].setAttribute("aria-pressed", active ? "true" : "false");
          }
          for (var k = 0; k < dossiers.length; k++) {
            var dcat = dossiers[k].getAttribute("data-cat");
            dossiers[k].hidden = cat !== "all" && dcat !== cat;
          }
        });
      }

      var dossierPlayBtns = document.querySelectorAll("#cases [data-play-demo]");
      for (var p = 0; p < dossierPlayBtns.length; p++) {
        dossierPlayBtns[p].addEventListener("click", function (e) {
          openTheater(e.currentTarget.getAttribute("data-play-demo"));
        });
      }

      var lightbox = document.getElementById("shot-lightbox");
      var lbImg = document.getElementById("lightbox-img");
      var lbTitle = document.getElementById("lightbox-title");
      var lbCap = document.getElementById("lightbox-caption");
      var lbClose = document.getElementById("lightbox-close");

      function closeLightbox() {
        if (!lightbox) return;
        if (typeof lightbox.close === "function" && lightbox.open) lightbox.close();
        else {
          lightbox.removeAttribute("open");
          if (lightboxLastFocus && typeof lightboxLastFocus.focus === "function" && document.contains(lightboxLastFocus)) {
            lightboxLastFocus.focus();
          }
          lightboxLastFocus = null;
        }
      }

      var triggers = document.querySelectorAll(".shot-trigger");
      for (var tIdx = 0; tIdx < triggers.length; tIdx++) {
        triggers[tIdx].addEventListener("click", function (e) {
          var btn = e.currentTarget;
          lightboxLastFocus = btn;
          var src = btn.getAttribute("data-zoom-src");
          var titleKey = btn.getAttribute("data-zoom-title");
          var capKey = btn.getAttribute("data-zoom-caption");
          if (lbImg) {
            lbImg.src = src || "";
            lbImg.alt = titleKey ? t(titleKey) : "";
          }
          if (lbTitle) lbTitle.textContent = titleKey ? t(titleKey) : "";
          if (lbCap) lbCap.textContent = capKey ? t(capKey) : "";
          if (lightbox) {
            if (typeof lightbox.showModal === "function" && !lightbox.open) lightbox.showModal();
            else lightbox.setAttribute("open", "");
          }
        });
      }

      if (lbClose) lbClose.addEventListener("click", closeLightbox);
      if (lightbox) {
        lightbox.addEventListener("click", function (e) {
          if (e.target === lightbox) closeLightbox();
        });
        lightbox.addEventListener("close", function () {
          if (lightboxLastFocus && typeof lightboxLastFocus.focus === "function" && document.contains(lightboxLastFocus)) {
            lightboxLastFocus.focus();
          }
          lightboxLastFocus = null;
        });
      }
    }

    /* ========================================================================
     * VFIRST-R7 HOVER-GRACE / FOCUS / TAP EDGE-FLIPPING POPOVER (CLS = 0)
     * ======================================================================== */
    var popoverEl = document.getElementById("vfirst-popover");
    var popoverTitle = document.getElementById("vfirst-popover-title");
    var popoverBody = document.getElementById("vfirst-popover-body");
    var activeTipTrigger = null;
    var tipPinned = false;
    var hideTipTimer = null;

    function cancelHidePopover() {
      if (hideTipTimer) {
        clearTimeout(hideTipTimer);
        hideTipTimer = null;
      }
    }

    function scheduleHidePopover() {
      cancelHidePopover();
      hideTipTimer = setTimeout(function () {
        if (!tipPinned) hidePopover();
      }, 120);
    }

    function getPopoverContent(triggerEl) {
      var COLON = getColon();
      var tipKey = triggerEl.getAttribute("data-tip-key");
      if (tipKey === "rate") {
        var rOff = Core.DEEPSEEK_FLASH_RATES.off_peak;
        var rPeak = Core.DEEPSEEK_FLASH_RATES.peak;
        return {
          title: t("rate_title"),
          body:
            t("rate_explainer_body") + "\n" +
            t("rate_off_peak_short") + COLON + "¥" + rOff.hit_per_m.toFixed(2) + " / ¥" + rOff.miss_per_m.toFixed(2) + " / ¥" + rOff.out_per_m.toFixed(2) + " · " +
            t("rate_peak_short") + COLON + "¥" + rPeak.hit_per_m.toFixed(2) + " / ¥" + rPeak.miss_per_m.toFixed(2) + " / ¥" + rPeak.out_per_m.toFixed(2)
        };
      }
      var modId = triggerEl.getAttribute("data-tip-mod");
      if (modId) {
        var mod = Core.getModuleById(modId);
        if (mod) {
          var loc = locMod(mod);
          if (hasLoadedLangPack(mod.id)) {
            return {
              title: mod.id + " · " + (loc.name || mod.name),
              body:
                t("cat_popover_cap_title") + COLON + (loc.capability || mod.capability) + "\n" +
                t("cat_popover_custom_title") + COLON + (loc.customization || mod.client_customization)
            };
          }
          var econ = mod.economics || {};
          var annualSave = typeof econ.annualNetSavings === "number" ? fmtRmb(econ.annualNetSavings) : "";
          var lines = [
            loc.pain || mod.pain,
            t("cat_setup_lbl") + COLON + fmtRange(mod.setup_min, mod.setup_max) + " · " + t("cat_delivery_lbl") + COLON + fmtDeliveryDays(mod)
          ];
          if (annualSave) {
            lines.push(tOr("lbl_year_save", "Est. Annual Savings") + COLON + annualSave);
          }
          lines.push(tOr("th_bilingual_note", "Live sandbox demo data is in Chinese; full deployment is customized to your language and stack."));
          return {
            title: mod.id + " · " + (loc.name || mod.name),
            body: lines.join("\n")
          };
        }
      }
      return null;
    }

    function positionPopover(triggerEl) {
      if (!popoverEl || !triggerEl) return;
      var tr = triggerEl.getBoundingClientRect();
      var pw = Math.min(330, window.innerWidth - 24);
      popoverEl.style.width = pw + "px";
      var ph = popoverEl.offsetHeight || 120;

      var left = tr.left + tr.width / 2 - pw / 2;
      left = Math.max(12, Math.min(window.innerWidth - pw - 12, left));

      var top = tr.bottom + 10;
      if (top + ph > window.innerHeight - 12) {
        top = Math.max(12, tr.top - ph - 10);
      }

      popoverEl.style.left = Math.round(left) + "px";
      popoverEl.style.top = Math.round(top) + "px";
    }

    function showPopover(triggerEl, pin) {
      if (!popoverEl || !triggerEl) return;
      cancelHidePopover();
      var content = getPopoverContent(triggerEl);
      if (!content) return;

      if (activeTipTrigger && activeTipTrigger !== triggerEl) {
        activeTipTrigger.setAttribute("aria-expanded", "false");
      }
      activeTipTrigger = triggerEl;
      tipPinned = Boolean(pin);
      triggerEl.setAttribute("aria-expanded", "true");

      if (popoverTitle) popoverTitle.textContent = content.title;
      if (popoverBody) popoverBody.textContent = content.body;

      popoverEl.hidden = false;
      positionPopover(triggerEl);
      requestAnimationFrame(function () {
        if (popoverEl) popoverEl.classList.add("is-open");
      });
    }

    function hidePopover() {
      cancelHidePopover();
      if (!popoverEl) return;
      if (activeTipTrigger) {
        activeTipTrigger.setAttribute("aria-expanded", "false");
        activeTipTrigger = null;
      }
      tipPinned = false;
      popoverEl.classList.remove("is-open");
      popoverEl.hidden = true;
    }

    function bindPopoverDelegation() {
      document.addEventListener("pointerenter", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest(".info-tip-btn") : null;
        if (!btn || e.pointerType === "touch") return;
        cancelHidePopover();
        showPopover(btn, false);
      }, true);

      document.addEventListener("pointerleave", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest(".info-tip-btn") : null;
        if (!btn || tipPinned) return;
        scheduleHidePopover();
      }, true);

      if (popoverEl) {
        popoverEl.addEventListener("pointerenter", function () {
          cancelHidePopover();
        });
        popoverEl.addEventListener("pointerleave", function () {
          if (!tipPinned) scheduleHidePopover();
        });
      }

      document.addEventListener("focusin", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest(".info-tip-btn") : null;
        if (btn) showPopover(btn, false);
      });

      document.addEventListener("focusout", function () {
        if (!activeTipTrigger) return;
        setTimeout(function () {
          if (!activeTipTrigger) return;
          var cur = document.activeElement;
          var insideTrigger = cur === activeTipTrigger || (activeTipTrigger.contains && activeTipTrigger.contains(cur));
          var insidePopover = popoverEl && cur && popoverEl.contains(cur);
          if (!insideTrigger && !insidePopover) {
            hidePopover();
          }
        }, 0);
      });

      document.addEventListener("click", function (e) {
        var btn = e.target && e.target.closest ? e.target.closest(".info-tip-btn") : null;
        if (btn) {
          e.stopPropagation();
          if (activeTipTrigger === btn && tipPinned) hidePopover();
          else showPopover(btn, true);
          return;
        }
        if (activeTipTrigger && (!popoverEl || !popoverEl.contains(e.target))) {
          hidePopover();
        }
      });

      window.addEventListener("scroll", function () {
        if (activeTipTrigger) positionPopover(activeTipTrigger);
      }, { passive: true });

      window.addEventListener("resize", function () {
        if (activeTipTrigger) positionPopover(activeTipTrigger);
      }, { passive: true });
    }

    /* ========================================================================
     * ZERO-PII DIRECT CONSULT / WECHAT COPY-BRIEF MODAL (<dialog id="consult-modal">)
     * ======================================================================== */
    var consultModal = document.getElementById("consult-modal");
    var consultTextarea = document.getElementById("consult-brief-textarea");

    function populateConsultModal() {
      var text = Core.buildProposalText(state.cart, getBriefOptions());
      if (consultTextarea) consultTextarea.value = text;
      wireSafeMailtoLink(document.getElementById("btn-consult-mailto"), text);
    }

    function openConsultModal() {
      if (!consultModal) return;
      hidePopover();
      if (cartDrawer && cartDrawer.classList.contains("is-open")) {
        closeCartDrawer();
      }
      consultLastFocus = document.activeElement;
      populateConsultModal();
      if (typeof consultModal.showModal === "function") {
        if (!consultModal.open) consultModal.showModal();
      } else {
        consultModal.setAttribute("open", "");
      }
      var copyBtn = document.getElementById("btn-consult-copy-brief");
      if (copyBtn) {
        setTimeout(function () {
          copyBtn.focus();
        }, 30);
      }
    }

    function closeConsultModal() {
      if (!consultModal) return;
      if (typeof consultModal.close === "function" && consultModal.open) {
        consultModal.close();
      } else {
        consultModal.removeAttribute("open");
        if (consultLastFocus && typeof consultLastFocus.focus === "function" && document.contains(consultLastFocus)) {
          consultLastFocus.focus();
        }
        consultLastFocus = null;
      }
    }

    function bindConsultModal() {
      if (!consultModal) return;
      var closeBtn = document.getElementById("btn-close-consult");
      if (closeBtn) closeBtn.addEventListener("click", closeConsultModal);

      consultModal.addEventListener("click", function (e) {
        if (e.target === consultModal) closeConsultModal();
      });
      consultModal.addEventListener("close", function () {
        if (consultLastFocus && typeof consultLastFocus.focus === "function" && document.contains(consultLastFocus)) {
          consultLastFocus.focus();
        }
        consultLastFocus = null;
      });

      // Focus trap inside consult modal
      consultModal.addEventListener("keydown", function (e) {
        if (e.key !== "Tab" || !consultModal.open) return;
        var focusables = getFocusableIn(consultModal);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !consultModal.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !consultModal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      });

      var copyBriefBtn = document.getElementById("btn-consult-copy-brief");
      if (copyBriefBtn) {
        copyBriefBtn.addEventListener("click", function () {
          var text = Core.buildProposalText(state.cart, getBriefOptions());
          if (consultTextarea) consultTextarea.value = text;
          copyText(text, t("consult_copied_brief"));
        });
      }

      var chCopyBtns = consultModal.querySelectorAll("[data-consult-copy]");
      for (var i = 0; i < chCopyBtns.length; i++) {
        chCopyBtns[i].addEventListener("click", function (e) {
          var val = e.currentTarget.getAttribute("data-consult-copy");
          if (val) copyText(val, t("consult_copied_id", { val: val }));
        });
      }

      var consultMailto = document.getElementById("btn-consult-mailto");
      if (consultMailto) {
        consultMailto.addEventListener("click", function () {
          if (consultMailto.dataset.mailtoTruncated === "true") {
            var text = Core.buildProposalText(state.cart, getBriefOptions());
            copyText(text, t("consult_copied_brief"), true);
          }
        });
      }

      var cartConsultBtn = document.getElementById("btn-cart-consult");
      if (cartConsultBtn) cartConsultBtn.addEventListener("click", openConsultModal);
      var briefConsultBtn = document.getElementById("btn-brief-consult");
      if (briefConsultBtn) briefConsultBtn.addEventListener("click", openConsultModal);
    }

    /* ========================================================================
     * WAYFINDING: INTERSECTION OBSERVER NAV SCROLLSPY + FLOATING BACK-TO-TOP
     * ======================================================================== */
    function bindScrollspyAndBackTop() {
      var sectionIds = ["flagship", "catalog", "cases", "bundles", "inquiry"];
      var navLinks = document.querySelectorAll('.hub-nav a[href^="#"], .hub-mobile-spokes a[href^="#"]');

      function setActiveNavHash(hash) {
        for (var i = 0; i < navLinks.length; i++) {
          var isMatch = navLinks[i].getAttribute("href") === hash;
          navLinks[i].classList.toggle("is-active", isMatch);
          if (isMatch) navLinks[i].setAttribute("aria-current", "location");
          else navLinks[i].removeAttribute("aria-current");
        }
      }

      if (typeof IntersectionObserver === "function" && navLinks.length) {
        var ratios = {};
        var spy = new IntersectionObserver(
          function (entries) {
            for (var i = 0; i < entries.length; i++) {
              ratios[entries[i].target.id] = entries[i].isIntersecting ? entries[i].intersectionRatio : 0;
            }
            var bestId = null;
            var bestRatio = 0;
            for (var j = 0; j < sectionIds.length; j++) {
              var sid = sectionIds[j];
              if ((ratios[sid] || 0) > bestRatio) {
                bestRatio = ratios[sid];
                bestId = sid;
              }
            }
            if (bestId) {
              var mapped = bestId === "inquiry" ? "#bundles" : "#" + bestId;
              setActiveNavHash(mapped);
            }
          },
          { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] }
        );

        for (var s = 0; s < sectionIds.length; s++) {
          var secEl = document.getElementById(sectionIds[s]);
          if (secEl) spy.observe(secEl);
        }
      }

      var backTopBtn = document.getElementById("btn-back-top");
      if (backTopBtn) {
        var syncBackTop = function () {
          var show = (window.scrollY || window.pageYOffset || 0) > 720;
          if (show) {
            backTopBtn.hidden = false;
            requestAnimationFrame(function () {
              backTopBtn.classList.add("is-visible");
            });
          } else {
            backTopBtn.classList.remove("is-visible");
            setTimeout(function () {
              if (!backTopBtn.classList.contains("is-visible")) backTopBtn.hidden = true;
            }, 220);
          }
        };
        window.addEventListener("scroll", syncBackTop, { passive: true });
        syncBackTop();
        backTopBtn.addEventListener("click", function () {
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
      }
    }

    /* ========================================================================
     * GLOBAL EVENT WIRING
     * ======================================================================== */
    // Language switcher + Wave-1 lazy lang pack refresh
    function refreshAllLocalizedUI(syncTheater) {
      renderStage3dPills();
      refreshStage3dLabelText();
      renderFlagshipStrip();
      renderValuePills();
      renderFamilyTabs();
      renderMatrix();
      renderBundles();
      renderCartDrawer();
      updateBriefPreview();
      if (consultModal && consultModal.open) {
        populateConsultModal();
      }
      if (cmdkDialog && cmdkDialog.open) {
        renderCmdkList();
      }
      if (activeTipTrigger) {
        showPopover(activeTipTrigger, tipPinned);
      }
      if (syncTheater && Theater && typeof Theater.refreshLang === "function") {
        Theater.refreshLang();
      }
    }

    var langBtns = document.querySelectorAll("[data-sol-lang]");
    for (var lb = 0; lb < langBtns.length; lb++) {
      langBtns[lb].addEventListener("click", function (e) {
        I18N.setLang(e.currentTarget.getAttribute("data-sol-lang"));
      });
    }
    window.addEventListener("yumo:lang-change", function () {
      refreshAllLocalizedUI(true);
    });
    window.addEventListener("yumo:lang-pack-ready", function () {
      refreshAllLocalizedUI(true);
    });

    // Hero primary CTA -> open Flagship M31 Cinema Theater immediately
    var heroPlayBtn = document.getElementById("btn-hero-play-flagship");
    if (heroPlayBtn) {
      heroPlayBtn.addEventListener("click", function () {
        var featured = Core.getFeaturedIds();
        openTheater(featured[0] || "M31");
      });
    }

    // 3D Reset button & Spotlight play trigger
    var reset3dBtn = document.getElementById("btn-stage3d-reset");
    if (reset3dBtn) {
      reset3dBtn.addEventListener("click", function () {
        selectFamilyDomain("ALL", false);
      });
    }
    var spotPlayBtn = document.getElementById("btn-stage3d-spot-play");
    if (spotPlayBtn) {
      spotPlayBtn.addEventListener("click", function () {
        openTheater(spotlightActiveModId || "M06");
      });
    }

    // Search input & filter reset
    var searchInput = document.getElementById("matrix-search");
    var searchClear = document.getElementById("matrix-search-clear");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        if (searchClear) searchClear.classList.toggle("is-visible", Boolean(state.query.trim()));
        renderMatrix();
      });
    }
    if (searchClear) {
      searchClear.addEventListener("click", function () {
        state.query = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        searchClear.classList.remove("is-visible");
        renderMatrix();
      });
    }
    var resetFiltersBtn = document.getElementById("btn-reset-filters");
    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        state.family = "ALL";
        state.valueType = "ALL";
        state.query = "";
        state.sortBy = "default";
        if (searchInput) searchInput.value = "";
        if (searchClear) searchClear.classList.remove("is-visible");
        var sortSel = document.getElementById("matrix-sort");
        if (sortSel) sortSel.value = "default";
        if (stage3dCtrl) stage3dCtrl.resetView();
        renderStage3dPills();
        renderValuePills();
        renderFamilyTabs();
        renderMatrix();
      });
    }

    // Matrix Sort + View Toggle + Mobile Facets Drawer
    var sortSelect = document.getElementById("matrix-sort");
    if (sortSelect) {
      sortSelect.value = state.sortBy;
      sortSelect.addEventListener("change", function () {
        state.sortBy = sortSelect.value || "default";
        renderMatrix();
      });
    }

    var viewBtns = document.querySelectorAll("[data-view-mode]");
    for (var vb = 0; vb < viewBtns.length; vb++) {
      viewBtns[vb].addEventListener("click", function (e) {
        var nextMode = e.currentTarget.getAttribute("data-view-mode") === "table" ? "table" : "grid";
        if (state.viewMode === nextMode) return;
        state.viewMode = nextMode;
        saveViewMode(nextMode);
        renderMatrix();
      });
    }

    var mobileFacetsBtn = document.getElementById("btn-mobile-facets");
    var matrixToolbarEl = document.getElementById("matrix-toolbar");
    if (mobileFacetsBtn && matrixToolbarEl) {
      mobileFacetsBtn.addEventListener("click", function () {
        var isOpen = matrixToolbarEl.classList.toggle("is-facets-open");
        mobileFacetsBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // Cart controls
    if (cartTriggerBtn) cartTriggerBtn.addEventListener("click", openCartDrawer);
    var closeCartBtn = document.getElementById("btn-close-cart");
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener("click", closeCartDrawer);

    var cartCopyBtn = document.getElementById("btn-cart-copy");
    if (cartCopyBtn) {
      cartCopyBtn.addEventListener("click", function () {
        var text = Core.buildProposalText(state.cart, getBriefOptions());
        copyText(text, t("cart_copied_toast"));
      });
    }

    var cartShareBtn = document.getElementById("btn-cart-share-link");
    if (cartShareBtn) {
      cartShareBtn.addEventListener("click", function () {
        if (!state.cart.length) return;
        var shareUrl = buildCartShareUrl();
        copyText(shareUrl, tOr("toast_cart_link_copied", "方案单分享链接已复制"));
      });
    }

    var cartGoBriefBtn = document.getElementById("btn-cart-go-brief");
    if (cartGoBriefBtn) {
      cartGoBriefBtn.addEventListener("click", function () {
        closeCartDrawer();
        var sec = document.getElementById("inquiry");
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      });
    }

    var cartClearBtn = document.getElementById("btn-cart-clear");
    if (cartClearBtn) {
      cartClearBtn.addEventListener("click", function () {
        if (!state.cart.length) return;
        var snapshot = state.cart.slice();
        state.cart = [];
        saveCart();
        syncCartUI();
        showToast(tOr("toast_cart_cleared", "已清空方案单"), {
          duration: 5000,
          actionLabel: tOr("btn_undo", isZh() ? "撤销" : "Undo"),
          onAction: function () {
            restoreCartSnapshot(snapshot);
          }
        });
      });
    }

    // Cart Drawer Focus Trap
    if (cartDrawer) {
      cartDrawer.addEventListener("keydown", function (e) {
        if (e.key !== "Tab" || !cartDrawer.classList.contains("is-open")) return;
        var focusables = getFocusableIn(cartDrawer);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first || !cartDrawer.contains(document.activeElement)) {
            e.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !cartDrawer.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      });
    }

    // Theater <-> Controller custom event bridges
    window.addEventListener("yumo:cart-add", function (e) {
      var id = e && e.detail && e.detail.id;
      if (!id) return;
      var td = document.getElementById("demo-theater-dialog");
      var theaterOpen = Boolean(td && td.open);
      addCartItem(id, { silentToast: theaterOpen });
    });

    window.addEventListener("yumo:cart-open", function () {
      if (Theater && typeof Theater.close === "function") {
        var td = document.getElementById("demo-theater-dialog");
        if (td && td.open) Theater.close();
      }
      openCartDrawer();
    });

    window.addEventListener("yumo:theater-nav", function (e) {
      if (e && typeof e.preventDefault === "function") e.preventDefault();
      var detail = (e && e.detail) || {};
      var explicitId = detail.nextId || detail.id;
      if (explicitId && Core.getModuleById(explicitId)) {
        openTheater(explicitId);
        return;
      }
      var currentId = detail.currentId || detail.moduleId || (Theater && Theater.getState && Theater.getState().moduleId);
      var pool = getFilteredModules();
      var idx = -1;
      for (var i = 0; i < pool.length; i++) {
        if (pool[i].id === currentId) {
          idx = i;
          break;
        }
      }
      if (idx === -1) {
        pool = Core.getAllModules();
        for (var j = 0; j < pool.length; j++) {
          if (pool[j].id === currentId) {
            idx = j;
            break;
          }
        }
      }
      if (!pool.length) return;
      var step = detail.direction === "prev" || detail.dir === -1 || detail.delta === -1 ? -1 : 1;
      var nextIdx = idx === -1 ? 0 : (idx + step + pool.length) % pool.length;
      openTheater(pool[nextIdx].id);
    });

    window.addEventListener("yumo:rate-change", function (e) {
      var rm = e && e.detail && e.detail.rateMode;
      if (rm === "peak" || rm === "off_peak") {
        state.rateMode = rm;
        saveRateMode(rm);
      }
    });

    // ⌘K Command Palette triggers & keyboard navigation
    var cmdkOpenBtn = document.getElementById("btn-open-cmdk");
    if (cmdkOpenBtn) cmdkOpenBtn.addEventListener("click", openCmdk);
    var cmdkCloseBtn = document.getElementById("cmdk-close-btn");
    if (cmdkCloseBtn) cmdkCloseBtn.addEventListener("click", function () { closeCmdk(false); });
    if (cmdkDialog) {
      cmdkDialog.addEventListener("click", function (e) {
        if (e.target === cmdkDialog) closeCmdk(false);
      });
    }
    if (cmdkInput) {
      cmdkInput.addEventListener("input", function () {
        state.cmdkIndex = 0;
        renderCmdkList();
      });
      cmdkInput.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (state.cmdkItems.length) {
            state.cmdkIndex = (state.cmdkIndex + 1) % state.cmdkItems.length;
            renderCmdkList();
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (state.cmdkItems.length) {
            state.cmdkIndex = (state.cmdkIndex - 1 + state.cmdkItems.length) % state.cmdkItems.length;
            renderCmdkList();
          }
        } else if (e.key === "Enter" && state.cmdkItems[state.cmdkIndex]) {
          e.preventDefault();
          var picked = state.cmdkItems[state.cmdkIndex];
          closeCmdk(true);
          picked.run();
        }
      });
    }

    window.addEventListener("keydown", function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (cmdkDialog && cmdkDialog.open) closeCmdk(false);
        else openCmdk();
      } else if (e.key === "Escape") {
        var td = document.getElementById("demo-theater-dialog");
        if (td && td.open) return;
        if (activeTipTrigger) hidePopover();
        if (cartDrawer && cartDrawer.classList.contains("is-open")) closeCartDrawer();
      }
    });

    // Expose live helpers on window.YumoSolutions for Theater & peer interop
    window.YumoSolutions = window.YumoSolutions || {};
    window.YumoSolutions.isInCart = isInCart;
    window.YumoSolutions.openCartDrawer = openCartDrawer;
    window.YumoSolutions.openTheater = openTheater;

    /* ========================================================================
     * INITIALIZE ALL SUBSYSTEMS
     * ======================================================================== */
    I18N.applyDom();

    // Initialize Dual-Plane X-Ray Cinema Theater & sync ?demo=Mxx on close/internal open
    var theaterDialog = document.getElementById("demo-theater-dialog");
    if (Theater && typeof Theater.init === "function" && theaterDialog) {
      Theater.init(theaterDialog);
      theaterDialog.addEventListener("close", function () {
        saveRateMode(getCurrentRateMode());
        syncDemoQueryParam(null);
      });
    }

    // Initialize Three.js 3D Neural Constellation Hero Stage + Spatial Labels
    initStage3dLabels();
    var canvasEl = document.getElementById("constellation-canvas");
    if (Stage3D && typeof Stage3D.init === "function" && canvasEl) {
      stage3dCtrl = Stage3D.init(canvasEl, {
        onSelectFamily: function (fid) {
          selectFamilyDomain(fid, false);
        },
        onHoverFamily: function (fid) {
          hoveredDomain3d = fid || null;
          updateStage3dReadout(fid);
          syncStage3dLabelStates();
        },
        onProjectNodes: updateStage3dProjectedLabels
      });
    }

    // Hydrate ?cart=M01,M02 shared proposal link non-destructively before initial renders
    var hydratedCartCount = 0;
    try {
      var initParams = new URLSearchParams(window.location.search);
      var cartParam = initParams.get("cart");
      if (cartParam) {
        var rawIds = cartParam.split(",");
        for (var ci = 0; ci < rawIds.length; ci++) {
          var cid = rawIds[ci].trim().toUpperCase();
          if (cid && Core.getModuleById(cid) && state.cart.indexOf(cid) === -1) {
            state.cart.push(cid);
            hydratedCartCount++;
          }
        }
        if (hydratedCartCount > 0) {
          saveCart();
        }
      }
    } catch (_cartUrlErr) {}

    renderStage3dPills();
    renderStageSpotlight(null);
    startSpotlightAutoCycle();
    renderFlagshipStrip();
    renderValuePills();
    renderFamilyTabs();
    renderMatrix();
    renderBundles();
    renderCartDrawer();
    bindCasesAndLightbox();
    bindBriefComposer();
    bindConsultModal();
    bindPopoverDelegation();
    bindScrollspyAndBackTop();
    updateBriefPreview();

    if (hydratedCartCount > 0) {
      showToast(t("nav_cart") + " +" + hydratedCartCount + " (" + state.cart.join(", ") + ")");
    }

    // URL Deep-Link: ?demo=M31 / ?demo=M06 (also drives automated 1080p MP4 recorder!)
    try {
      var params = new URLSearchParams(window.location.search);
      var demoParam = params.get("demo");
      if (demoParam) {
        var cleanId = demoParam.trim().toUpperCase();
        if (Core.getModuleById(cleanId)) {
          setTimeout(function () {
            openTheater(cleanId, { autoplay: true });
          }, 80);
        }
      }
    } catch (_urlErr) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();

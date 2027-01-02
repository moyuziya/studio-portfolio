/**
 * YU MO AI LAB · Unified First-Party Cookie-Free Website Telemetry SDK (WEBSITE-TELEMETRY-01)
 *
 * Privacy Contract:
 * - Zero cookies, zero localStorage tracking IDs, zero personal data, zero cross-site tracking.
 * - Sends only normalized path (no query/hash), referrer hostname, active UI locale, and CTA type.
 * - Collector computes daily-rotating salted hash in RAM and immediately discards raw IP/UA.
 * - When DEFAULT_ENDPOINT is not yet configured, silently no-ops with zero console/network errors.
 */
(function () {
  "use strict";

  if (window.__YUMO_TELEMETRY_INIT__) return;
  window.__YUMO_TELEMETRY_INIT__ = true;

  // Populated automatically by opc-marketing-hub/telemetry_worker/deploy_worker.sh
  const DEFAULT_ENDPOINT = "https://yumo-site-telemetry.yumo-site-telemetry.workers.dev/collect";

  const NOTICE_COPY = {
    en: {
      title: "Website Anonymous Visit Statistics (Cookie-Free)",
      body: "While the app/game itself contains zero analytics SDKs and collects zero personal data (NSPrivacyTracking = false), this official website uses a first-party, cookie-free counter to measure aggregate page views, daily unique visits (via a daily-rotating in-memory hash with raw IP immediately discarded), referrer domain, display language, and store-link clicks. No cookies, no cross-site tracking, and no personal data are stored.",
    },
    "zh-Hans": {
      title: "官网匿名访问统计说明（无 Cookie）",
      body: "应用 / 游戏本体依然保持零第三方分析 SDK、零个人数据收集（NSPrivacyTracking = false）。仅本官方网站使用自建第一方无 Cookie 匿名计数，用于聚合统计页面浏览次数、按日去重独立访客（仅在内存中做每日轮换哈希并立即丢弃原始 IP）、来源域名、语言分布及商店按钮点击，不写入任何 Cookie，不进行跨站追踪，不保存任何个人身份信息。",
    },
    "zh-Hant": {
      title: "官網匿名造訪統計說明（無 Cookie）",
      body: "應用程式／遊戲本體維持零第三方分析 SDK、零個人資料蒐集（NSPrivacyTracking = false）。僅本官方網站採用第一方無 Cookie 匿名統計，用於彙整頁面瀏覽次數、每日不重複訪客（僅於記憶體中進行每日輪換雜湊並立即捨棄原始 IP）、來源網域、介面語系與商店連結點擊，絕不寫入 Cookie、不跨站追蹤，也不保存任何個人識別資訊。",
    },
    ja: {
      title: "公式サイトの匿名アクセス統計について（Cookie 不使用）",
      body: "アプリ／ゲーム本体には分析 SDK を一切組み込んでおらず、個人データも収集しません（NSPrivacyTracking = false）。本公式サイトに限り、ページ閲覧数・日次ユニーク訪問数（メモリ上で日次ソルト付きハッシュ化し生 IP は即時破棄）・参照元ドメイン・表示言語・ストアリンクのクリック数のみを Cookie 不使用の自社集計で記録します。個人識別情報やクロスサイト追跡データは一切保存しません。",
    },
    ko: {
      title: "공식 웹사이트 익명 방문 통계 안내 (쿠키 미사용)",
      body: "앱·게임 본체에는 분석 SDK가 전혀 포함되어 있지 않으며 개인 데이터를 수집하지 않습니다(NSPrivacyTracking = false). 본 공식 웹사이트에 한해 쿠키 없는 자체 익명 카운터로 페이지 조회수, 일별 순방문자(메모리 내 일일 회전 해시 계산 후 원본 IP 즉시 폐기), 유입 도메인, 표시 언어 및 스토어 버튼 클릭 수만 집계하며, 쿠키나 개인 식별 정보는 일절 저장하지 않습니다.",
    },
  };

  function normalizeLocale(raw) {
    const s = String(raw || "").trim();
    if (!s) return "en";
    const lower = s.toLowerCase();
    if (lower === "zh-hant" || lower === "zh-tw" || lower === "zh-hk" || lower === "zh-mo") return "zh-Hant";
    if (lower.startsWith("zh")) return "zh-Hans";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("en")) return "en";
    return "en";
  }

  function renderPrivacyNotices() {
    const nodes = document.querySelectorAll("[data-yumo-telemetry-notice]");
    if (!nodes.length) return;
    const loc = normalizeLocale(document.documentElement.lang || navigator.language);
    const pack = NOTICE_COPY[loc] || NOTICE_COPY.en;
    nodes.forEach(function (el) {
      const titleEl = el.querySelector("[data-yumo-tn-title]");
      const bodyEl = el.querySelector("[data-yumo-tn-body]");
      if (titleEl) titleEl.textContent = pack.title;
      if (bodyEl) bodyEl.textContent = pack.body;
    });
  }

  function observeLocaleChanges() {
    renderPrivacyNotices();
    if (typeof MutationObserver !== "function" || !document.documentElement) return;
    const obs = new MutationObserver(function () {
      renderPrivacyNotices();
    });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  function currentScriptEl() {
    if (document.currentScript) return document.currentScript;
    const list = document.querySelectorAll('script[src*="telemetry.js"]');
    return list.length ? list[list.length - 1] : null;
  }

  const scriptEl = currentScriptEl();
  const endpoint = String(
    window.__YUMO_TELEMETRY_ENDPOINT__ ||
      (scriptEl && scriptEl.dataset && scriptEl.dataset.endpoint) ||
      DEFAULT_ENDPOINT ||
      ""
  ).trim();

  function inferSiteId() {
    const attr = scriptEl && scriptEl.dataset && scriptEl.dataset.site;
    if (attr) return String(attr).trim().toLowerCase();
    const seg = String(location.pathname || "/").split("/").filter(Boolean)[0] || "studio-portfolio";
    return seg.toLowerCase().replace(/[^a-z0-9-]/g, "");
  }

  function normalizePath(siteId) {
    let p = String(location.pathname || "/");
    p = p.replace(/\/{2,}/g, "/");
    if (p.endsWith("/index.html")) {
      p = p.slice(0, -10) || "/";
    } else if (/\/(press|support|privacy|invite|solutions)\.html$/i.test(p)) {
      p = p.replace(/\.html$/i, "/");
    }
    if (!p.endsWith("/") && !/\.[a-z0-9]{1,6}$/i.test(p)) {
      p += "/";
    }
    if (p === "/" && siteId) {
      p = "/" + siteId + "/";
    }
    return p.slice(0, 180);
  }

  function safeReferrerHost() {
    try {
      if (!document.referrer) return "";
      const u = new URL(document.referrer);
      return u.hostname || "";
    } catch {
      return "";
    }
  }

  function sendPayload(payload) {
    if (!endpoint || !endpoint.startsWith("https://")) return;
    const body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        const ok = navigator.sendBeacon(endpoint, new Blob([body], { type: "text/plain;charset=UTF-8" }));
        if (ok) return;
      }
    } catch {
      // fall through to fetch keepalive
    }
    try {
      fetch(endpoint, {
        method: "POST",
        mode: "cors",
        credentials: "omit",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body: body,
      }).catch(function () {});
    } catch {
      // silent fail
    }
  }

  function classifyLink(anchor, siteId) {
    const rawHref = anchor.getAttribute("href") || "";
    if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("javascript:")) return null;
    let url;
    try {
      url = new URL(rawHref, location.href);
    } catch {
      return null;
    }
    const host = (url.hostname || "").toLowerCase();
    const path = (url.pathname || "").toLowerCase();
    const label = (anchor.dataset.ctaLabel || anchor.textContent || "").trim().replace(/\s+/g, " ").slice(0, 48);

    if (host === "apps.apple.com" || host === "itunes.apple.com") {
      return { cta_type: "app_store", cta_label: label || "App Store", cta_target: host + path.slice(0, 120) };
    }
    if (host === "store.steampowered.com") {
      return { cta_type: "steam", cta_label: label || "Steam", cta_target: host + path.slice(0, 120) };
    }
    if (/\/press(\/|\.html)?$/.test(path)) {
      return { cta_type: "press", cta_label: label || "Press Kit", cta_target: path.slice(0, 120) };
    }
    if (/\/support(\/|\.html)?$/.test(path)) {
      return { cta_type: "support", cta_label: label || "Support", cta_target: path.slice(0, 120) };
    }
    if (host === "moyuziya.github.io") {
      const targetSeg = (url.pathname.split("/").filter(Boolean)[0] || "").toLowerCase();
      if (targetSeg && targetSeg !== siteId) {
        return { cta_type: "cross_promo", cta_label: targetSeg, cta_target: url.pathname.slice(0, 120) };
      }
      return null;
    }
    if (/(^|\.)(youtube\.com|youtu\.be|bilibili\.com|xiaohongshu\.com|tiktok\.com|x\.com|twitter\.com|github\.com)$/.test(host)) {
      return { cta_type: "social", cta_label: host.replace(/^www\./, ""), cta_target: host + path.slice(0, 100) };
    }
    return null;
  }

  function startTelemetry() {
    observeLocaleChanges();
    if (
      location.protocol === "file:" ||
      /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(location.hostname)
    ) {
      return;
    }
    if (!endpoint || !endpoint.startsWith("https://")) return;

    const siteId = inferSiteId();
    const sendPageview = function () {
      if (window.__YUMO_TELEMETRY_PV_SENT__) return;
      window.__YUMO_TELEMETRY_PV_SENT__ = true;
      sendPayload({
        site_id: siteId,
        event_type: "pageview",
        path: normalizePath(siteId),
        referrer: safeReferrerHost(),
        locale: normalizeLocale(document.documentElement.lang || navigator.language),
      });
    };

    // Wait briefly for site i18n.js to apply <html lang="..."> cleanly
    window.setTimeout(sendPageview, 220);

    document.addEventListener(
      "click",
      function (ev) {
        const anchor = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
        if (!anchor) return;
        const hit = classifyLink(anchor, siteId);
        if (!hit) return;
        sendPayload({
          site_id: siteId,
          event_type: "cta_click",
          path: normalizePath(siteId),
          referrer: safeReferrerHost(),
          locale: normalizeLocale(document.documentElement.lang || navigator.language),
          cta_type: hit.cta_type,
          cta_label: hit.cta_label,
          cta_target: hit.cta_target,
        });
      },
      { passive: true, capture: true }
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startTelemetry, { once: true });
  } else {
    startTelemetry();
  }
})();

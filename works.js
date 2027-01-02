(function () {
  "use strict";

  var STORAGE_KEY = "yumo_hub_lang_manual";
  var SUPPORTED = ["zh-Hans", "en", "ko", "ja", "zh-Hant"];
  var PLAY_ORIGIN = "../play/";

  var I18N = {
    "zh-Hans": {
      page_title: "游戏与原创作品专题 — 墨羽AI工作室 · YU MO AI LAB",
      nav_home: "← 返回总览",
      nav_home_short: "← 总览",
      nav_works: "游戏与作品",
      nav_playables: "互动游乐场",
      nav_playables_ext: "互动游乐场 ↗",
      nav_solutions: "企业 AI 转型",
      hero_eyebrow: "YU MO AI LAB · Steam & iOS 原创游戏 · 苹果原生应用 · 每日互动小游戏",
      hero_title: "在墨羽工坊亲手打磨的全部游戏与原创应用。",
      hero_lead: "从 341 张油画卡牌荒野生存、深夜假外卖剧场、克制反冲动消费记账，到零下载即玩的 9 款全平台互动小游戏——每一款都坚持五语原生、手工视觉、零广告抽卡与真机实测。",
      cta_catalog: "浏览全部旗舰作品",
      cta_playables: "直达 9 款免费互动小游戏",
      flt_all: "全部作品",
      flt_games: "Steam & iOS 游戏",
      flt_apps: "苹果原生应用",
      flt_tools: "开源效率工具",
      btn_site: "访问作品官网",
      btn_ios: "App Store 下载",
      btn_github: "GitHub 开源仓库",
      btn_press: "媒体包",
      btn_steam_planned: "Steam 筹备中",
      btn_ios_planned: "iOS 筹备中",
      btn_play_now: "立即免费开玩 →",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 每日互动小游戏游乐场",
      play_title: "零下载 60 秒即点即玩 — 全平台互动小游戏",
      play_desc: "专为 B站、小红书、抖音、TikTok 与网页打造的纯离线 HTML5 互动神作：带真实物理声效、面对面/在线双人对战与可晒战绩小票，持续上新。",
      play_cta_primary: "进入完整互动游乐场",
      play_live_heading: "LIVE INSTANT PLAYABLES · 全部在线即玩",
      play_live_count: "{n} 款在线即玩",
      cross_badge: "墨羽工作室另一核心板块 · 企业级 AI 原生转型",
      cross_title: "想了解我们的企业级 AI 原生转型与真实脱敏系统案例？",
      cross_desc: "点击进入独立「企业 AI 原生转型」专题页，体验 60 个可组合 AI 模块、6 大实时交互剧场与 6 套真实脱敏架构大图，并 1 分钟生成定制需求。",
      cross_cta_primary: "进入企业 AI 转型专题页 →",
      cross_cta_home: "← 返回个人总站",
      footer_motto: "Steam & iOS 独立游戏 · 苹果原生应用 · 每日互动小游戏。",
      tool_hud_name: "Gemini 四季伴侣窗 (Composer HUD)",
      tool_hud_genre: "开源 macOS 原生悬浮 AI 伴侣",
      tool_hud_tagline: "专为高频 AI 创作者打造的轻量原生悬浮窗：16 季手工主题、快捷提示词流与不打断桌面的静谧伴写体验，已在 GitHub 完全开源。",
      tool_hud_caption: "零订阅费、原生极速启动、欢迎开发者自由下载与二次扩展。",
      tool_hud_pill: "macOS 免费开源"
    },
    "en": {
      page_title: "Original Games, Apple Apps & Instant Playables — YU MO AI LAB",
      nav_home: "← Overview",
      nav_home_short: "← Overview",
      nav_works: "Games & Apps",
      nav_playables: "Playables",
      nav_playables_ext: "Playables ↗",
      nav_solutions: "Enterprise AI",
      hero_eyebrow: "YU MO AI LAB · Steam & iOS Indie Games · Apple-Native Apps · Instant Playables",
      hero_title: "Worlds & Tools Crafted Inside Our Atelier.",
      hero_lead: "Every title below is independently designed, illustrated, scored, and engineered across five native languages—zero ads, zero gacha, real device polish. Pick a flagship title or jump into our instant playables arcade.",
      cta_catalog: "Browse Flagship Titles",
      cta_playables: "Jump to 9 Instant Mini-Games",
      flt_all: "All Works",
      flt_games: "Steam & iOS Games",
      flt_apps: "Apple-Native Apps",
      flt_tools: "Open-Source Tools",
      btn_site: "Official Site",
      btn_ios: "App Store",
      btn_github: "GitHub Repo",
      btn_press: "Press Kit",
      btn_steam_planned: "Steam (Planned)",
      btn_ios_planned: "iOS (Planned)",
      btn_play_now: "Play Now →",
      play_eyebrow: "DAILY INSTANT PLAYABLES · ZERO DOWNLOAD ARCADE",
      play_title: "Free 60-Second Micro-Games — Play Instantly in Your Browser",
      play_desc: "Original zero-download HTML5 mini-games built for Bilibili, RedNote, Douyin, TikTok & Web—packed with procedural Web Audio, 2P battles, and shareable score receipts.",
      play_cta_primary: "Enter Full Playables Arcade",
      play_live_heading: "LIVE INSTANT PLAYABLES · TAP TO PLAY",
      play_live_count: "{n} Playables Live",
      cross_badge: "Also From YU MO AI LAB · Enterprise AI-Native Transformation",
      cross_title: "Looking for enterprise AI-native workflow refactoring or custom software engineering?",
      cross_desc: "Visit our dedicated Enterprise AI Transformation showcase to explore 60 composable AI modules, 6 flagship live theaters, 6 NDA-redacted production interfaces, and start a 1-minute brief.",
      cross_cta_primary: "Visit Enterprise AI Page →",
      cross_cta_home: "← Back to Studio Overview",
      footer_motto: "Original Steam & iOS Games, Apple-Native Apps & Instant Playables.",
      tool_hud_name: "Gemini Composer HUD",
      tool_hud_genre: "Open-Source Native macOS AI Companion",
      tool_hud_tagline: "A featherweight floating macOS companion for daily AI creators featuring 16 seasonal themes, instant prompt flows, and zero desktop clutter—open-sourced on GitHub.",
      tool_hud_caption: "Free, native macOS speed, and open for anyone to run or extend.",
      tool_hud_pill: "macOS · Open Source"
    },
    "ko": {
      page_title: "오리지널 게임 & 애플 앱 — YU MO AI LAB",
      nav_home: "← 스튜디오 홈",
      nav_home_short: "← 홈",
      nav_works: "게임 & 앱",
      nav_playables: "미니게임",
      nav_playables_ext: "미니게임 ↗",
      nav_solutions: "기업 AI 전환",
      hero_eyebrow: "YU MO AI LAB · Steam·iOS 인디 게임 · 애플 네이티브 앱 · 즉석 미니게임",
      hero_title: "스튜디오에서 직접 빚어낸 모든 게임과 오리지널 앱.",
      hero_lead: "유화 카드 생존 게임, 심야 힐링 가짜 배달 극장, 충동구매 억제 가계부, 그리고 설치 없이 바로 즐기는 9종의 미니게임까지—광고·뽑기 없이 5개 국어로 정성껏 완성했습니다.",
      cta_catalog: "대표 작품 둘러보기",
      cta_playables: "무료 미니게임 9종 바로가기",
      flt_all: "전체 작품",
      flt_games: "Steam & iOS 게임",
      flt_apps: "애플 네이티브 앱",
      flt_tools: "오픈소스 도구",
      btn_site: "공식 사이트",
      btn_ios: "App Store",
      btn_github: "GitHub",
      btn_press: "프레스 킷",
      btn_steam_planned: "Steam 준비 중",
      btn_ios_planned: "iOS 준비 중",
      btn_play_now: "지금 바로 플레이 →",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 설치 없는 웹 아케이드",
      play_title: "설치 없이 1초 만에 즐기는 무료 60초 미니게임",
      play_desc: "프로시저럴 사운드, 2인 대전, 공유 가능한 영수증 결과표까지 갖춘 순수 HTML5 미니게임 컬렉션입니다.",
      play_cta_primary: "전체 미니게임 아케이드 열기",
      play_live_heading: "LIVE INSTANT PLAYABLES · 즉시 플레이",
      play_live_count: "{n}종 라이브 중",
      cross_badge: "YU MO AI LAB · 기업급 AI 네이티브 전환",
      cross_title: "기업용 AI 네이티브 업무 재구축 및 맞춤 시스템 개발이 필요하신가요?",
      cross_desc: "전용 기업 AI 전환 페이지에서 60개 AI 모듈, 6개 라이브 극장, NDA 마스킹 실화면 6종과 4차원 ROI 성과를 확인하세요.",
      cross_cta_primary: "기업 AI 전환 페이지로 →",
      cross_cta_home: "← 스튜디오 홈으로",
      footer_motto: "Steam·iOS 인디 게임, 애플 네이티브 앱, 그리고 즉석 미니게임.",
      tool_hud_name: "Gemini Composer HUD",
      tool_hud_genre: "오픈소스 macOS 네이티브 AI 동반자",
      tool_hud_tagline: "16가지 사계절 테마와 가벼운 플로팅 프롬프트 워크플로를 제공하는 무료 오픈소스 macOS 도구입니다.",
      tool_hud_caption: "GitHub에서 누구나 무료로 다운로드하고 확장할 수 있습니다.",
      tool_hud_pill: "macOS 무료 오픈소스"
    },
    "ja": {
      page_title: "オリジナルゲーム＆アプリ一覧 — YU MO AI LAB",
      nav_home: "← 総合トップ",
      nav_home_short: "← TOP",
      nav_works: "ゲーム＆アプリ",
      nav_playables: "ミニゲーム",
      nav_playables_ext: "ミニゲーム ↗",
      nav_solutions: "企業AI変革",
      hero_eyebrow: "YU MO AI LAB · Steam・iOS ゲーム · Appleネイティブアプリ · 即遊べるミニゲーム",
      hero_title: "アトリエから生まれたゲームとアプリの全作品。",
      hero_lead: "油彩カード開拓サバイバル、深夜のごっこデリバリー劇場、衝動買いを防ぐ静かな家計簿、そしてダウンロード不要のブラウザミニゲーム9作まで、すべて5言語ネイティブで制作。",
      cta_catalog: "フラッグシップ作品を見る",
      cta_playables: "無料ミニゲーム9作へ",
      flt_all: "すべて",
      flt_games: "Steam・iOS ゲーム",
      flt_apps: "Appleアプリ",
      flt_tools: "オープンソース",
      btn_site: "公式サイト",
      btn_ios: "App Store",
      btn_github: "GitHub",
      btn_press: "プレスキット",
      btn_steam_planned: "Steam 準備中",
      btn_ios_planned: "iOS 準備中",
      btn_play_now: "今すぐ遊ぶ →",
      play_eyebrow: "DAILY INSTANT PLAYABLES · ダウンロード不要アーケード",
      play_title: "1秒で遊べる無料ブラウザ・ミニゲーム広場",
      play_desc: "リアルタイム音響、2人対戦、シェアしたくなるレシート結果表を備えたHTML5ミニゲームを随時公開中。",
      play_cta_primary: "ミニゲーム広場へ",
      play_live_heading: "LIVE INSTANT PLAYABLES · ワンタップで即プレイ",
      play_live_count: "全{n}作 公開中",
      cross_badge: "YU MO AI LAB · 企業向けAIネイティブ変革",
      cross_title: "企業規模のAIネイティブ業務刷新やカスタム開発をご検討中ですか？",
      cross_desc: "専用の企業AI変革ページで、60個のAIモジュール、6つのライブ劇場、機密保護済み実画面6事例をご確認いただけます。",
      cross_cta_primary: "企業AI変革ページへ →",
      cross_cta_home: "← スタジオ総合TOPへ",
      footer_motto: "Steam・iOSインディゲーム、Appleアプリ、即遊べるミニゲーム。",
      tool_hud_name: "Gemini Composer HUD",
      tool_hud_genre: "オープンソース macOS 常駐AIコンパニオン",
      tool_hud_tagline: "16種の四季テーマと軽快なフローティングUIで日々のAI作業を支える無料オープンソースmacOSツール。",
      tool_hud_caption: "GitHubで全ソースコードを公開中。",
      tool_hud_pill: "macOS オープンソース"
    },
    "zh-Hant": {
      page_title: "遊戲與原創作品專題 — 墨羽AI工作室 · YU MO AI LAB",
      nav_home: "← 返回總覽",
      nav_home_short: "← 總覽",
      nav_works: "遊戲與作品",
      nav_playables: "互動遊樂場",
      nav_playables_ext: "互動遊樂場 ↗",
      nav_solutions: "企業 AI 轉型",
      hero_eyebrow: "YU MO AI LAB · Steam & iOS 原創遊戲 · 蘋果原生應用 · 每日互動小遊戲",
      hero_title: "在墨羽工坊親手打磨的全部遊戲與原創應用。",
      hero_lead: "從 341 張油畫卡牌荒野生存、深夜假外送劇場、克制反衝動消費記帳，到免下載即玩的 9 款全平台互動小遊戲——每一款都堅持五語原生、手工視覺、零廣告抽卡與實機實測。",
      cta_catalog: "瀏覽全部旗艦作品",
      cta_playables: "直達 9 款免費互動小遊戲",
      flt_all: "全部作品",
      flt_games: "Steam & iOS 遊戲",
      flt_apps: "蘋果原生應用",
      flt_tools: "開源效率工具",
      btn_site: "造訪作品官網",
      btn_ios: "App Store 下載",
      btn_github: "GitHub 開源倉庫",
      btn_press: "媒體包",
      btn_steam_planned: "Steam 籌備中",
      btn_ios_planned: "iOS 籌備中",
      btn_play_now: "立即免費開玩 →",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 每日互動小遊戲遊樂場",
      play_title: "免下載 60 秒即點即玩 — 全平台互動小遊戲",
      play_desc: "專為 B站、小紅書、抖音、TikTok 與網頁打造的純離線 HTML5 互動神作：帶真實物理音效、雙人對戰與可分享戰績小票。",
      play_cta_primary: "進入完整互動遊樂場",
      play_live_heading: "LIVE INSTANT PLAYABLES · 全部線上即玩",
      play_live_count: "{n} 款線上即玩",
      cross_badge: "墨羽工作室另一核心板塊 · 企業級 AI 原生轉型",
      cross_title: "想了解我們的企業級 AI 原生轉型與真實脫敏系統案例？",
      cross_desc: "點擊進入獨立「企業 AI 原生轉型」專題頁，體驗 60 個可組合 AI 模組、6 大即時互動劇場與 6 套真實脫敏架構大圖。",
      cross_cta_primary: "進入企業 AI 轉型專題頁 →",
      cross_cta_home: "← 返回個人總站",
      footer_motto: "Steam & iOS 獨立遊戲 · 蘋果原生應用 · 每日互動小遊戲。",
      tool_hud_name: "Gemini 四季伴侶窗 (Composer HUD)",
      tool_hud_genre: "開源 macOS 原生懸浮 AI 伴侶",
      tool_hud_tagline: "專為高頻 AI 創作者打造的輕量原生懸浮窗：16 季手工主題與靜謐伴寫體驗，已於 GitHub 完全開源。",
      tool_hud_caption: "零訂閱費、原生極速啟動、歡迎自由下載與二次擴展。",
      tool_hud_pill: "macOS 免費開源"
    }
  };

  var FALLBACK_PLAYABLES = [
  {
    "slug": "20270102-midnight-hotpot",
    "date": "2027-01-02",
    "slot": "20:00",
    "title_cn": "抢毛肚！深夜九宫格",
    "title_en": "Midnight Hotpot: Chopstick Clash",
    "hook_cn": "深夜大雪老铜锅，七上八下 7 秒抢绝脆毛肚！中心 1.6x 猛火、边角 0.55x 藏菜防抢，拼筷 QTE 互坑 + 漏勺/冰酸梅/暴沸辣/塞烂蒜四大绝活！含 100 夜雪夜食客暖心故事与第 100 夜大团圆壁画、12 位筷圣、4 大名锅 48 道食材 20 件上桌装潢、无尽波次、每日全服同锅、同屏双人与实时在线 1v1 联机！",
    "hook_en": "Snowy midnight Chongqing copper hotpot with 7-Second Crunch tripe timing! Master the 1.6x roaring center & 0.55x hideout corners, win chopstick clashes, and sling Ladle, Plum Ice, Chili Boil & Soggy Garlic! Features 100-Night Hearth Story & Grand Reunion Mural, 12 Rivals, 4 Broths, 48 Ingredients, 20 Live Shop Decors, Endless Boil, Daily Global Pot, 2P Split & Live Online 1v1!",
    "tag_cn": "抢毛肚·百夜暖心·实时1v1",
    "tag_en": "7s Crunch · 100 Nights · 1v1",
    "cover": "./assets/midnight-hotpot-cover.webp",
    "gradient": "linear-gradient(135deg,#8f2518,#162238)",
    "url_cn": "./play/20270102-midnight-hotpot-cn/index.html",
    "url_en": "./play/20270102-midnight-hotpot-en/index.html"
  },
  {
    "slug": "20261225-aqua-rings",
    "version": "5.2.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2027-01-02",
    "slot": "20:00",
    "title_cn": "童年水机套圈：在线1v1 · 30关锦鲤",
    "title_en": "Aqua Rings: Online 1v1 & Koi Pond",
    "hook_cn": "v5.2重磅升级！实时在线1v1联机房（同物理种子竞速/一键秒匹/表情互动）、30关5大海底世界（90★）、7款典藏外壳含春节锦鲤池与游动锦鲤+古筝五声音阶，更有同屏面对面双人水柱互坑与全服榜一攻擂！",
    "hook_en": "v5.2 Major Update! Live Online 1v1 Rooms (fair same-seed race, Quick Match & emotes), 30 stages across 5 underwater worlds (90★), Lunar Koi Pond with reactive koi & pentatonic chimes, face-to-face 2P Water-Jet Brawl & #1 Champion Boss Arena!",
    "tag_cn": "在线1v1·30关5界·锦鲤池",
    "tag_en": "Online 1v1 · 30 Stages · Koi",
    "cover": "./assets/aqua-rings-cover.webp",
    "cover_en": "./assets/aqua-rings-cover-en.webp",
    "gradient": "linear-gradient(135deg,#261c58,#101c3a)",
    "url_cn": "./play/20261225-aqua-rings-cn/index.html",
    "url_en": "./play/20261225-aqua-rings-en/index.html"
  },
  {
    "slug": "20261227-demon-fish-cleaver",
    "version": "1.4.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2026-12-27",
    "slot": "20:00",
    "title_cn": "这鱼成精了：深夜刀客",
    "title_en": "Cleaver vs. Demon Fish",
    "hook_cn": "v1.4.0全新升级！12 魔鱼躲刀（第6关起多血条+破段反击）+ 红裙热舞嘲讽 + 后院玻璃缸撒葱花养鱼 + 段位对比战报海报！含 9 味配菜刀法、8 把名刀大师锻造、4 块案板、36 秘籍无尽肉鸽、每日全服同题与实时在线 1v1 厨师 vs 魔鱼！",
    "hook_en": "v1.4.0 Update! 12 dodging Demon Fish (multi-HP bosses from Stage 6) + crimson-skirt disco taunts + Backyard Glass Aquarium scallion feeding + Rank-Compare Scorecard Posters! Includes 9-flavor kitchen traps, 8 forgeable knives with Mastery upgrades, 4 boards, 36-perk Roguelike, Daily Global Sync & Live Online 1v1 Chef vs. Fish!",
    "tag_cn": "v1.4·12魔鱼·养缸撒葱花",
    "tag_en": "v1.4 · 12 Fish · Aquarium",
    "tag_pos": "bottom-right",
    "cover": "./assets/demon-fish-cleaver-cover.webp",
    "cover_en": "./assets/demon-fish-cleaver-cover-en.webp",
    "gradient": "linear-gradient(135deg,#9a4218,#1d1410)",
    "url_cn": "./play/20261227-demon-fish-cleaver-cn/index.html",
    "url_en": "./play/20261227-demon-fish-cleaver-en/index.html"
  },
  {
    "slug": "20261227-zero-gap-sausage",
    "version": "2.0.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2026-12-27",
    "slot": "20:00",
    "title_cn": "这根肠不对劲：零工差大厨",
    "title_en": "Sausage Zero Tolerance",
    "hook_cn": "煎嫩挂信封、煎脆穿红砖缝！72关软体物理、无尽肉鸽词缀、互选食材双人与每日总分展卡。",
    "hook_en": "Sear tender to drape an envelope or crispy to spear a brick gap! 72 soft-body stages, Endless Roguelite perks, Pick-a-Dish 2P & Daily Total Poster.",
    "tag_cn": "软体物理·72关零工差",
    "tag_en": "Soft-Body · 72 Wild Stages",
    "cover": "./assets/zero-gap-sausage-cover.webp",
    "gradient": "linear-gradient(135deg,#8c3b1e,#231511)",
    "url_cn": "./play/20261227-zero-gap-sausage-cn/index.html",
    "url_en": "./play/20261227-zero-gap-sausage-en/index.html"
  },
  {
    "slug": "20261226-life-simulator",
    "date": "2026-12-26",
    "slot": "20:00",
    "title_cn": "逆天改命：开局三抽定百年",
    "title_en": "Defy Fate: 3 Draws to Legend",
    "hook_cn": "开局十抽锁三张天命神卡！凡人逆袭修仙飞升、商界称王、星海执剑、殿堂乐圣与秘境寻龙，五代封神族谱 + 2-4人在线同命竞速 + 12大异地同命局 + 44款高清封神画卷！",
    "hook_en": "Draw 3 Mythic Fate Cards & defy destiny! Rise from zero to Arcane Ascension, Mars Starship, Symphony Legend, or Relic Emperor across 5 generations, 2P Same-Seed Duel & 44 endings!",
    "tag_cn": "爽文抽卡人生",
    "tag_en": "Fate Draw Sim",
    "cover": "./assets/life-simulator-cover.webp",
    "gradient": "linear-gradient(135deg,#5a1622,#0c0814)",
    "url_cn": "./play/20261226-life-simulator-cn/index.html",
    "url_en": "./play/20261226-life-simulator-en/index.html"
  },
  {
    "slug": "20261225-l4-arcane-gomoku",
    "date": "2026-12-26",
    "slot": "20:00",
    "title_cn": "技能五子棋：双人乱斗 · 棋圣破局",
    "title_en": "Arcane Gomoku: 8-Skill Brawl & Live 1v1",
    "hook_cn": "v4.2全新升级！8选4秘籍卡组（移形换影/斗转星移反制夺气/阴阳乾坤/时光倒流）、面对面180°翻转、离线挑战码与好友实时1v1联机房！更有全服榜一攻擂、12重擂台与50残局塔！",
    "hook_en": "v4.2 Major Update! 8-Choose-4 Secret Deck (Phantom Step, Counter Ward, Swap, Time Rewind), 180° Tabletop Flip, Offline Challenge Codes & Live 1v1 Online Rooms + 12 Trials & 50-Stage Tower!",
    "tag_cn": "8选4卡组·实时1v1",
    "tag_en": "8-Skill Deck · Live 1v1",
    "cover": "./assets/l4-gomoku-cover.webp",
    "gradient": "linear-gradient(135deg,#2c1e14,#b68342)",
    "url_cn": "./play/20261225-l4-arcane-gomoku-cn/index.html",
    "url_en": "./play/20261225-l4-arcane-gomoku-en/index.html"
  },
  {
    "slug": "20261225-l3-bladefall-xianxia",
    "version": "5.0.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2026-12-26",
    "slot": "20:00",
    "title_cn": "剑匣渡劫 · 万界飞升",
    "title_en": "Bladefall: 5 Realms",
    "hook_cn": "v5.0全新升级！全服共斗世界魔尊、实时在线1v1竞速、10h+水墨仙侠肉鸽！瞬闪弹反碎护体罡气、蓄势万剑归宗锁敌齐射、回炉锻仙品红武，五界25重天与百层魔塔等你登顶天榜！",
    "hook_en": "v5.0 Update! Co-op World Raid, live 1v1 Race & 10h+ Xianxia ink-wash roguelike! Dash-parry to shatter Overlord Poise, unleash locked-on Myriad Blades, forge Immortal Red gear, and conquer 25 Ascensions + 100F Abyss!",
    "tag_cn": "全服共斗·1v1竞速·10h+水墨肉鸽",
    "tag_en": "Co-op Raid · 1v1 Race · 10h+ Xianxia Roguelike",
    "cover": "./assets/l3-bladefall-cover.webp",
    "gradient": "linear-gradient(135deg,#17363e,#061117)",
    "url_cn": "./play/20261225-l3-bladefall-xianxia-cn/index.html",
    "url_en": "./play/20261225-l3-bladefall-xianxia-en/index.html"
  },
  {
    "slug": "20261225-viral-piano",
    "date": "2026-12-26",
    "slot": "20:00",
    "title_cn": "热歌秒弹琴：殿堂巡演",
    "title_en": "Viral Piano: Grand Tour",
    "hook_cn": "40首抖音爆火热歌副歌、120套三档谱面（标准/1.25x疾风/幽灵盲弹）、6种全乐队8分音符实时伴奏、无尽串烧、5款琴音与4座音乐厅实景舞台！短音轻点、长条按住真实延音！",
    "hook_en": "40 viral piano hooks across 120 mastery charts (Beat 1.0x, Turbo 1.25x, Ghost Pro fade), 6 real-time full-band backing styles, Endless Medley Marathon, 5 acoustic sustain timbres, and 4 live concert stages!",
    "tag_cn": "40热歌·全乐队伴奏",
    "tag_en": "40 Hits · Full Band",
    "cover": "./assets/viral-piano-cover.webp",
    "gradient": "linear-gradient(135deg,#2d1e4a,#10142a)",
    "url_cn": "./play/20261225-viral-piano-cn/index.html",
    "url_en": "./play/20261225-viral-piano-en/index.html"
  },
  {
    "slug": "20261226-blind-typing",
    "version": "5.2.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2026-12-26",
    "slot": "20:00",
    "title_cn": "无字母盲打键盘：客制化大师",
    "title_en": "Blind Keycaps: Custom Lab",
    "hook_cn": "v5.2全新升级！把26键和9键字母全擦掉！新增实时在线1v1主动技能对战（黑屏干扰/护盾净化）、每日补给金库与薄弱键位特训，更有11大章节330热梗词（66★）、同屏双人PK、全服榜一攻擂、自由试轴解压台，以及12款键帽×12轴体×3定位板36种物理合成机械键音与26键生涯热力图！",
    "hook_en": "v5.2 Major Update! Every letter erased! Now featuring Online 1v1 Active Skill Duels (Blackout/Cleanse), Daily Supply Vault & Weak-Key Drill, 11 chapters (330 viral prompts, 66★), Face-to-Face & Relay 2P Duels, #1 Champion Arena, Free ASMR Sound Test, Lifetime 26-Key Heatmap, 12 keycap themes & 36 split-physics switch/plate acoustic combos!",
    "tag_cn": "在线1v1·330词36声学",
    "tag_en": "Online 1v1 · 330 Words",
    "cover": "./assets/blind-typing-cover.webp",
    "gradient": "linear-gradient(135deg,#192334,#0b1018)",
    "url_cn": "./play/20261226-blind-typing-cn/index.html",
    "url_en": "./play/20261226-blind-typing-en/index.html"
  },
  {
    "slug": "20261225-split-5050",
    "version": "5.0.0",
    "supports_2p": true,
    "online_multiplayer": true,
    "date": "2027-01-02",
    "slot": "20:00",
    "title_cn": "一刀分一半：三星刀神",
    "title_en": "50/50 Cut: Grand Chef",
    "hook_cn": "v5.0冬日烘焙大升级！国内直连在线1v1实时抢切（首屏联机大厅/一键秒匹/表情互动）、UTC+8每日全服同题（第1-5刀直比）、30道美食图鉴（90★+30👑皇冠大师）、8把传奇名刀Lv.1-5锻造、7块主题联动砧板与历代节庆荣誉馆，0.01%真实面积实测出热敏请客欠条！",
    "hook_en": "v5.0 Winter Bakery Overhaul! Live Online 1v1 Slice Arena (First-Screen Lobby, Quick Match & emotes), UTC+8 Daily Worldwide Same-Dish Sync, 30 gourmet dishes (90★ + 30👑 Crown Mastery), 8 Forged Blades (Lv.1-5), 7 auto-matched studio boards, Seasonal Museum & 0.01% area-scanned Thermal IOU Receipts!",
    "tag_cn": "在线1v1·名刀锻造",
    "tag_en": "Online 1v1 · Blade Forge",
    "cover": "./assets/split-5050-cover.webp",
    "gradient": "linear-gradient(135deg,#6b3a22,#241510)",
    "url_cn": "./play/20261225-split-5050-cn/index.html",
    "url_en": "./play/20261225-split-5050-en/index.html"
  }
];

  var currentLang = "en";
  var currentFilter = "all";
  var worksData = [];
  var livePlayables = FALLBACK_PLAYABLES.slice();
  var toastTimer = null;

  function normalizeLang(raw) {
    if (!raw) return null;
    var s = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (s === "zh-hans" || s === "zh-cn" || s === "zh-sg" || s === "zh") return "zh-Hans";
    if (s === "zh-hant" || s === "zh-tw" || s === "zh-hk" || s === "zh-mo") return "zh-Hant";
    if (s.indexOf("ko") === 0) return "ko";
    if (s.indexOf("ja") === 0) return "ja";
    if (s.indexOf("en") === 0) return "en";
    return null;
  }

  function detectLang() {
    try {
      var q = normalizeLang(new URLSearchParams(window.location.search).get("lang"));
      if (q) return q;
    } catch (_) {}
    try {
      var saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
    for (var i = 0; i < langs.length; i++) {
      var n = normalizeLang(langs[i]);
      if (n) return n;
    }
    return "en";
  }

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  function showToast(msg) {
    var t = document.getElementById("hub-toast");
    if (!t || !msg) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  function resolvePlayUrl(rel) {
    if (!rel) return PLAY_ORIGIN;
    if (/^https?:\/\//i.test(rel)) return rel;
    return PLAY_ORIGIN + rel.replace(/^\.\//, "");
  }

  function propagateLangLinks() {
    var q = "?lang=" + encodeURIComponent(currentLang);
    document.querySelectorAll('a[data-base-href], a[href="../"], a[href="../play/"], a[href="../solutions/"]').forEach(function (a) {
      var base = a.getAttribute("data-base-href") || (a.getAttribute("href") || "").split("?")[0];
      if (!base) return;
      a.setAttribute("data-base-href", base);
      a.setAttribute("href", base + q);
    });
  }

  function renderWorksCatalog() {
    var grid = document.getElementById("works-cards-grid");
    if (!grid) return;
    var d = dict();
    grid.innerHTML = "";

    var items = worksData.filter(function (w) { return w.slug !== "yumo-playables"; });

    // Append open-source macOS Gemini Composer HUD card
    items.push({
      slug: "gemini-composer-hud",
      kind: "tool",
      official_site_url: "https://github.com/moyuziya/gemini-composer-hud",
      media: {
        icon: "assets/gemini-hud-icon.webp",
        banner_primary: "assets/gemini-hud-banner.webp"
      },
      channels: {
        github: { status: "live", url: "https://github.com/moyuziya/gemini-composer-hud" }
      },
      _is_tool: true
    });

    var visibleItems = items.filter(function (w) {
      return currentFilter === "all" || w.kind === currentFilter;
    });

    items.forEach(function (w) {
      var card = document.createElement("article");
      card.className = "work-feature-card tilt-card";
      card.setAttribute("data-kind", w.kind || "game");
      if (currentFilter !== "all" && w.kind !== currentFilter) {
        card.classList.add("is-hidden");
      } else if (visibleItems.length % 2 === 1 && w === visibleItems[visibleItems.length - 1]) {
        card.classList.add("work-feature-card--wide");
      }

      var loc = w._is_tool
        ? {
            name: d.tool_hud_name,
            genre: d.tool_hud_genre,
            tagline: d.tool_hud_tagline,
            scene_caption: d.tool_hud_caption,
            platform_pill: d.tool_hud_pill
          }
        : ((w.locales && (w.locales[currentLang] || w.locales.en)) || {});

      var media = document.createElement("div");
      media.className = "wf-media";
      var img = document.createElement("img");
      img.src = "../" + ((w.media && (w.media.banner_primary || w.media.banner_secondary)) || "assets/brand/studio-banner-platform.webp");
      img.alt = loc.name || w.slug;
      img.loading = "eager";
      img.decoding = "async";
      media.appendChild(img);

      var veil = document.createElement("div");
      veil.className = "wf-media-veil";
      media.appendChild(veil);

      if (loc.platform_pill) {
        var pill = document.createElement("span");
        pill.className = "wf-pill";
        pill.textContent = loc.platform_pill;
        media.appendChild(pill);
      }

      if (w.media && w.media.icon) {
        var iconWrap = document.createElement("div");
        iconWrap.className = "wf-icon-wrap";
        var ic = document.createElement("img");
        ic.className = "wf-icon";
        ic.src = "../" + w.media.icon;
        ic.alt = "";
        ic.loading = "eager";
        iconWrap.appendChild(ic);
        media.appendChild(iconWrap);
      }

      var body = document.createElement("div");
      body.className = "wf-body";

      var genre = document.createElement("span");
      genre.className = "wf-genre";
      genre.textContent = loc.genre || "";
      body.appendChild(genre);

      var h3 = document.createElement("h3");
      h3.className = "wf-title";
      h3.textContent = loc.name || w.slug;
      body.appendChild(h3);

      var p = document.createElement("p");
      p.className = "wf-tagline";
      p.textContent = loc.tagline || "";
      body.appendChild(p);

      if (loc.scene_caption) {
        var cap = document.createElement("p");
        cap.className = "wf-caption";
        cap.textContent = loc.scene_caption;
        body.appendChild(cap);
      }

      var chRow = document.createElement("div");
      chRow.className = "wf-channels";

      var ch = w.channels || {};
      if (ch.ios && ch.ios.status === "live") {
        var iosUrl = (currentLang === "zh-Hans" && ch.ios.cn_url) ? ch.ios.cn_url : (ch.ios.global_url || ch.ios.cn_url);
        if (iosUrl) {
          var aIos = document.createElement("a");
          aIos.className = "wf-ch-btn wf-ch-live";
          aIos.href = iosUrl;
          aIos.target = "_blank";
          aIos.rel = "noopener noreferrer";
          aIos.textContent = d.btn_ios + " ↗";
          chRow.appendChild(aIos);
        }
      }

      if (ch.github && ch.github.url) {
        var aGh = document.createElement("a");
        aGh.className = "wf-ch-btn wf-ch-live";
        aGh.href = ch.github.url;
        aGh.target = "_blank";
        aGh.rel = "noopener noreferrer";
        aGh.textContent = d.btn_github + " ↗";
        chRow.appendChild(aGh);
      }

      if (w.official_site_url && !w._is_tool) {
        var aSite = document.createElement("a");
        aSite.className = "wf-ch-btn wf-ch-site";
        aSite.href = w.official_site_url;
        aSite.target = "_blank";
        aSite.rel = "noopener noreferrer";
        aSite.textContent = d.btn_site + " ↗";
        chRow.appendChild(aSite);
      }

      if (ch.ios && ch.ios.status === "planned") {
        var iosNote = (ch.ios.note && (ch.ios.note[currentLang] || ch.ios.note.en)) || d.btn_ios_planned;
        var bIos = document.createElement("button");
        bIos.type = "button";
        bIos.className = "wf-ch-btn wf-ch-planned";
        bIos.title = iosNote;
        bIos.textContent = d.btn_ios_planned || "iOS (Planned)";
        bIos.addEventListener("click", function () { showToast(iosNote); });
        chRow.appendChild(bIos);
      }

      if (ch.steam && ch.steam.status === "planned") {
        var note = (ch.steam.note && (ch.steam.note[currentLang] || ch.steam.note.en)) || d.btn_steam_planned;
        var bSteam = document.createElement("button");
        bSteam.type = "button";
        bSteam.className = "wf-ch-btn wf-ch-planned";
        bSteam.title = note;
        bSteam.textContent = d.btn_steam_planned;
        bSteam.addEventListener("click", function () { showToast(note); });
        chRow.appendChild(bSteam);
      }

      if (w.press_kit_url) {
        var aPr = document.createElement("a");
        aPr.className = "wf-ch-btn wf-press-link";
        aPr.href = w.press_kit_url;
        aPr.target = "_blank";
        aPr.rel = "noopener noreferrer";
        aPr.textContent = d.btn_press;
        chRow.appendChild(aPr);
      }

      body.appendChild(chRow);
      card.appendChild(media);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function renderLivePlayables() {
    var grid = document.getElementById("live-playables-grid");
    if (!grid) return;
    var d = dict();
    var useCn = currentLang === "zh-Hans" || currentLang === "zh-Hant";
    var list = (Array.isArray(livePlayables) && livePlayables.length) ? livePlayables : FALLBACK_PLAYABLES;

    var countEl = document.getElementById("playables-live-count");
    if (countEl && d.play_live_count) {
      countEl.textContent = d.play_live_count.replace("{n}", String(list.length));
    }

    var latest = list[0];
    var featBtn = document.getElementById("play-cta-featured");
    if (featBtn && latest) {
      var latestTitle = useCn ? (latest.title_cn || latest.title_en) : (latest.title_en || latest.title_cn);
      featBtn.href = resolvePlayUrl(useCn ? latest.url_cn : latest.url_en);
      featBtn.target = "_blank";
      featBtn.rel = "noopener noreferrer";
      if (useCn) {
        featBtn.textContent = (currentLang === "zh-Hant" ? "立即試玩最新《" : "立即试玩最新《") + latestTitle + "》";
      } else if (currentLang === "ja") {
        featBtn.textContent = "最新作『" + latestTitle + "』を遊ぶ";
      } else if (currentLang === "ko") {
        featBtn.textContent = "최신작 " + latestTitle + " 플레이";
      } else {
        featBtn.textContent = "Play Latest: " + latestTitle;
      }
    }

    grid.innerHTML = "";
    list.slice(0, 12).forEach(function (g) {
      var a = document.createElement("a");
      a.className = "playable-mini-card";
      a.href = resolvePlayUrl(useCn ? g.url_cn : g.url_en);
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      var cover = document.createElement("div");
      cover.className = "playable-mini-cover";
      if (g.gradient) cover.style.background = g.gradient;
      if (g.cover) {
        var img = document.createElement("img");
        var baseName = g.cover.split("/").pop();
        var remoteSrc = resolvePlayUrl(g.cover);
        img.src = "../assets/playables/" + baseName;
        img.onerror = function () {
          if (img.src !== remoteSrc) img.src = remoteSrc;
        };
        img.alt = useCn ? (g.title_cn || g.title_en) : (g.title_en || g.title_cn);
        img.loading = "eager";
        img.decoding = "async";
        cover.appendChild(img);
      }
      var badge = document.createElement("span");
      badge.className = "playable-mini-badge";
      badge.textContent = useCn ? (g.tag_cn || g.tag_en || "互动游戏") : (g.tag_en || g.tag_cn || "Playable");
      cover.appendChild(badge);

      var body = document.createElement("div");
      body.className = "playable-mini-body";
      var h3 = document.createElement("h3");
      h3.className = "playable-mini-title";
      h3.textContent = useCn ? (g.title_cn || g.title_en) : (g.title_en || g.title_cn);
      var p = document.createElement("p");
      p.className = "playable-mini-hook";
      p.textContent = useCn ? (g.hook_cn || g.hook_en || "") : (g.hook_en || g.hook_cn || "");
      var cta = document.createElement("span");
      cta.className = "playable-mini-cta";
      cta.textContent = d.btn_play_now || "Play Now →";

      body.appendChild(h3);
      body.appendChild(p);
      body.appendChild(cta);
      a.appendChild(cover);
      a.appendChild(body);
      grid.appendChild(a);
    });
  }

  function applyLanguage(lang, persist) {
    currentLang = SUPPORTED.indexOf(lang) >= 0 ? lang : "en";
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    }
    var d = dict();
    document.documentElement.lang = currentLang;
    if (d.page_title) document.title = d.page_title;

    document.querySelectorAll("[data-wk-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-wk-i18n");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-wk-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-wk-lang") === currentLang);
    });

    propagateLangLinks();
    renderWorksCatalog();
    renderLivePlayables();
  }

  function boot() {
    applyLanguage(detectLang(), false);

    document.querySelectorAll("[data-wk-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-wk-lang"), true);
      });
    });

    document.querySelectorAll("[data-wk-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-wk-filter") || "all";
        document.querySelectorAll("[data-wk-filter]").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
        });
        renderWorksCatalog();
      });
    });

    var reveals = document.querySelectorAll(".reveal");
    if (typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    fetch("../portfolio.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (json) {
        if (json && Array.isArray(json.works)) {
          worksData = json.works;
          renderWorksCatalog();
        }
      })
      .catch(function () {});

    if (Array.isArray(window.YUMO_GAMES) && window.YUMO_GAMES.length) {
      livePlayables = window.YUMO_GAMES.slice();
      renderLivePlayables();
    } else {
      var s = document.createElement("script");
      s.src = PLAY_ORIGIN + "games-manifest.js?t=" + Math.floor(Date.now() / 60000);
      s.async = true;
      s.onload = function () {
        if (Array.isArray(window.YUMO_GAMES) && window.YUMO_GAMES.length) {
          livePlayables = window.YUMO_GAMES.slice();
          renderLivePlayables();
        }
      };
      document.head.appendChild(s);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

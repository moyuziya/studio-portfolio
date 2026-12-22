/* 墨羽AI工作室 · YU MO AI LAB — Interactive Studio Flagship Engine
 * - 5-Language Native Transcreation (zh-Hans, en, ko, ja, zh-Hant) + BCP-47 OS auto-detect (en fallback)
 * - Full Studio Panorama: Steam & iOS Games × Apple-Native Apps × Custom Enterprise AI Engineering
 * - Interactive Gold-Ink & Emerald Particle Constellation + Click Shockwave Ripples (Canvas2D, reduced-motion safe)
 * - Atelier Soundscape Jukebox (muted by default, 4 studio tracks, tactile SFX)
 * - 3D Monument Tilt, Cursor Radial Gold Spotlight, Scroll Reveals, Dynamic Portfolio Sync
 */
(function () {
  "use strict";

  var STORAGE_KEY = "yumo_hub_lang_manual";

  var TRACKS = [
    { src: "./assets/audio/atelier-harp.mp3", vol: 0.42 },
    { src: "./assets/audio/midnight-rain.mp3", vol: 0.44 },
    { src: "./assets/audio/frontier-night.mp3", vol: 0.42 },
    { src: "./assets/audio/old-oak-waltz.m4a", vol: 0.40 }
  ];

  var SFX_FILES = {
    click: "./assets/audio/sfx-click.mp3",
    vinyl: "./assets/audio/sfx-vinyl.mp3",
    bell: "./assets/audio/sfx-bell.m4a",
    reveal: "./assets/audio/sfx-reveal.mp3"
  };

  var I18N = {
    "zh-Hans": {
      page_title: "墨羽AI工作室 · YU MO AI LAB — Steam / iOS 独立游戏、苹果应用与企业 AI 项目定制",
      seal_title: "墨羽随形草书印",
      emblem_alt: "墨羽AI工作室鎏金青釉立体徽章",
      nav_studio: "关于工作室",
      nav_capabilities: "能力全图景",
      nav_works: "原创作品",
      nav_solutions: "定制案例",
      nav_audio: "工坊原声",
      nav_hire: "项目定制",
      audio_off: "工坊原声 · 静音",
      audio_on: "工坊原声 · 播放中",
      hero_eyebrow: "Steam · iOS 独立游戏 × 苹果原生应用 × 企业级 AI 项目定制",
      hero_headline: "自研 Steam / iOS 独立精品，亦承接企业级 AI 与全栈项目定制。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）不把自己框在单一赛道——我们亲手打磨跨端独立游戏与静谧苹果原生工具，也面向企业与团队承接 AI 智能体、业务指挥台、审批自动化与旗舰多语种官网定制。",
      cta_explore_works: "探索原创作品",
      cta_solutions: "定制案例与接单",
      cta_listen_ost: "聆听工坊原声",
      cta_pause_ost: "暂停工坊原声",
      stat_works_lbl: "自研作品矩阵",
      stat_cases_lbl: "企业 AI 落地案例",
      stat_platforms_lbl: "全栈跨端交付",
      stat_langs_lbl: "五语种原生创作",
      story_eyebrow: "ABOUT THE STUDIO · 关于墨羽AI工作室",
      story_title: "不止做游戏——一座能把复杂想法做成真成品的 AI 创作与工程工坊。",
      story_sub: "我们不追流水线快餐，也不兜售空壳 PPT。无论是面向全球玩家的 Steam / iOS 作品，还是跑在真实业务一线的 AI 系统，都坚持用同一套不妥协的标准落地交付。",
      plate_cn_badge: "中文官方品牌标识 · CHINESE IDENTITY",
      plate_cn_motto: "Steam / iOS 独立游戏 × 苹果原生应用 × 企业 AI 定制",
      spec_scope_lbl: "业务版图",
      spec_scope_val: "Steam · iOS · macOS · 企业 AI",
      spec_dna_lbl: "视觉基因",
      spec_dna_val: "曜石青釉 × 拉丝香槟金",
      plate_en_badge: "英文官方视觉展板 · GLOBAL IDENTITY",
      plate_en_caption: "拉丝香槟金与深青釉交织的立体「YM」丝带主徽章——贯穿墨羽AI工作室 Steam / iOS 游戏、苹果应用与商业定制交付的统一印记。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）诞生于一个纯粹的信念：AI 正为梦想插上翅膀，让小而精的团队也能把脑海里的世界与构想，打磨成有温度、有手感、经得起长期使用的真成品。",
      story_p2: "我们从不给自己设限：一边持续原创 Steam 与 iOS 双端独立游戏、Swift 原生苹果应用与 macOS 效率工具；一边开放承接企业 AI 智能体、风控审批、数据作战台与商业官网全栈定制，把一线实战经验带给每个合作方。",
      track_games_h: "Steam & iOS 双端独立游戏",
      track_games_p: "从 1897 油画荒野卡牌生存、手绘哥特童话喜剧潜行，到会呼吸的城市外卖剧场——原生适配 iPhone / iPad 与 Steam PC / Mac / Deck，坚持良心免费试玩切片与一次买断制。",
      track_apps_h: "苹果生态原生应用 & macOS 工具",
      track_apps_p: "坚持 Swift / SwiftUI 苹果原生工艺，打造理性消费伴侣、小组件、灵动岛体验以及轻量桌面 AI 悬浮伴侣，核心好用、零广告追踪。",
      track_ai_h: "企业级 AI 智能体与全栈项目定制",
      track_ai_p: "开放承接商业定制：多岗位 AI 招聘系统、仓储调度与价值核算指挥台、财务审批自动核查、连锁门店运营中台与高管指标驾驶舱，跑在真实业务里拿结果。",
      track_lab_h: "五语种旗舰官网与开放实验日志",
      track_lab_p: "提供博物馆级 5 语种产品官网、第一方无 Cookie 统计与增长基建，并在 YouTube、B站、小红书、TikTok 与 GitHub 持续公开创作幕后与开源工具。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 工作室能力全图景",
      pano_title: "我们能设计、架构并亲手交付的全部能力版图",
      pano_sub: "把独立游戏的交互手感与一线企业 AI 工程深度揉在一起——让消费产品让人爱不释手，让企业系统真正省人省心、上线就能跑起来。",
      cap1_tag: "Steam · iOS · Godot 4",
      cap1_h: "Steam & iOS 跨端独立游戏全链路",
      cap1_p: "从核心上头循环、原创 2D/2.5D 美术管线、上百首动态音景，到移动端触控与 PC 键鼠/手柄双端独立打磨，以及 App Store 与 Steamworks 全球发版。",
      cap1_b1: "Godot 4 跨端实装：iPhone / iPad / Steam PC & Mac",
      cap1_b2: "风格统一的原创视觉、Shader 动效与音频交互系统",
      cap1_b3: "免费试玩转化设计、商店多语种本地化与发版排障",
      cap2_tag: "iOS · iPadOS · macOS",
      cap2_h: "苹果生态原生应用与桌面效率工具",
      cap2_p: "围绕真实生活与工作痛点打造顺手、克制的 Apple 原生软件：本地优先、丝滑触感、清晰付费体系，以及能贴合 AI 工作流的 macOS 桌面伴侣。",
      cap2_b1: "Swift / SwiftUI 原生开发，拒绝粗糙套壳体验",
      cap2_b2: "灵动岛、桌面小组件、StoreKit 2 订阅与 iCloud 同步",
      cap2_b3: "macOS 轻量悬浮 HUD、菜单栏工具与效率插件",
      cap3_tag: "开放定制 · Enterprise AI",
      cap3_h: "企业级 AI 智能体与定制业务系统",
      cap3_p: "专注把大语言模型与确定性业务规则结合起来，交付能真正接入企业 IM 协同平台、财务审批、BI 看板与内部中台的生产级系统，不做只能看不能用的玩具 Demo。",
      cap3_b1: "多角色 AI 智能体编排、硬规则校验、额度防线与审计留痕",
      cap3_b2: "招聘操作系统、任务派单指挥塔、报销/里程核查与门店代运营",
      cap3_b3: "目标全景作战台、实时 BI 指标联调与自动复盘汇报引擎",
      cap4_tag: "Web · 5 语种 · Growth",
      cap4_h: "博物馆级五语种官网与增长工程",
      cap4_p: "为游戏、独立软件与出海品牌定制过目难忘的官方独立站：中英日韩繁原生母语撰稿、沉浸式动效、无 Cookie 边缘统计与转化归因闭环。",
      cap4_b1: "简中 / 英 / 韩 / 日 / 繁中五语原生文案，零生硬机翻",
      cap4_b2: "电脑与手机双端独立排版、媒体素材包与互动声景",
      cap4_b3: "Cloudflare Worker + D1 第一方统计与全局营销指挥舱",
      ds1_h: "摸透痛点与快出原型",
      ds1_p: "先拆清业务真卡点，用可交互原型快速对齐方向",
      ds2_h: "审美与架构双定调",
      ds2_p: "统一视觉界面、干净数据结构与防误操作护栏",
      ds3_h: "真机与真实场景压测",
      ds3_p: "把边界情况、权限与双端手感全部实测跑通",
      ds4_h: "干净源码与文档交付",
      ds4_p: "可自主运维的代码仓库、交接手册与后续迭代支持",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大创作准则",
      craft_title: "每一款作品与交付项目背后的硬标准",
      craft_sub: "无论是 341 张油画卡牌构筑、3 秒算清工时的水彩沙漏，还是每天跑真实单据的企业 AI 中台，都守住同一条不妥协的底线。",
      p1_h: "零套壳手工视觉",
      p1_p: "拒绝系统默认图标、Emoji 糊弄与廉价 AI 塑料感；每款游戏、应用与业务驾驶舱都建立一眼辨识的清晰界面语言。",
      p2_h: "会呼吸的声景与手感",
      p2_p: "为作品量身配置多首原声音乐、昼夜电台、黑胶氛围与细腻触感音效，让每一次点击都有真实的物理回响。",
      p3_h: "五语种独立创作",
      p3_p: "简中、英文、韩文、日文、繁中全部按各母语年轻语感分别撰稿，拒绝生硬机翻与繁简机转，做到自然说人话。",
      p4_h: "真双端原生适配",
      p4_p: "手机拇指热区、灵动岛安全区与桌面键鼠/手柄界面各自独立排布，绝不拿移动端界面简单拉伸敷衍大屏。",
      p5_h: "克制可靠与保密底线",
      p5_p: "消费产品坚持零广告零抽卡；商业项目坚持硬规则兜底、严格脱敏保密协议与全过程可核查交付。",
      p6_h: "全站动态作品同步",
      p6_p: "新作只需在墨羽中央注册表登记一次，全工作室所有官网的双层交替走马灯即自动同步登场，信息永远精准统一。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽原创作品陈列馆",
      works_heading: "同一座工坊雕琢的 Steam / iOS 游戏与苹果应用",
      works_pill_games: "{g} 款双端独立游戏",
      works_pill_apps: "{a} 款苹果原生应用",
      sol_eyebrow: "CUSTOM ENGINEERING & AI SOLUTIONS · 脱敏商业项目与 AI 落地案例",
      sol_title: "一线实战验证，开放企业 AI 与全栈项目定制",
      sol_sub: "除了自研游戏与软件，我们深度实战过连锁零售、大型仓储、财务合规与出海增长等多类复杂 AI 系统。以下 6 个代表案例均已完成严格脱敏，仅展示真实架构与落地能力。",
      sol_view_all: "进入定制案例专馆 & 发起需求",
      c1_badge: "案例 01",
      c2_badge: "案例 02",
      c3_badge: "案例 03",
      c4_badge: "案例 04",
      c5_badge: "案例 05",
      c6_badge: "案例 06",
      c1_sector: "连锁零售 · 多门店招聘协同",
      c1_h: "多岗位 AI 原生招聘操作系统",
      c1_p: "打通多区域门店用工需求、简历智能初筛、面试协同排期与实时招聘漏斗驾驶舱，把分散表格收拢为一套高节奏招聘中台。",
      c1_pill: "AI 智能初筛 · 漏斗驾驶舱",
      c2_sector: "大型供应链 · 中心仓多岗调度",
      c2_h: "多岗位任务派单与价值核算指挥塔",
      c2_p: "面向高吞吐仓储班次的实时派单、质检异常预警与多岗工作量透明核算，把现场调度和绩效结算做成一屏掌控的指挥中台。",
      c2_pill: "实时派单 · 透明价值台账",
      c3_sector: "企业财务合规 · 智能审批风控",
      c3_h: "审批资料与差旅里程 AI 核查中台",
      c3_p: "将共享预算池硬规则、里程路线核验与 AI 票据异常识别融为一体，在人工终审前自动拦住漏缺与超额风险。",
      c3_pill: "预算池防线 · AI 预审核查",
      c4_sector: "连锁加盟 · 合作门店代运营",
      c4_h: "合作门店 AI 运营助手与智能订货引擎",
      c4_p: "汇聚门店日常销售与库存异动，提供智能补货下单建议、滞销缺货诊断与周期自动汇报，让运营从救火转向主动增长。",
      c4_pill: "智能补货 · 经营诊断汇报",
      c5_sector: "高管治理 · 目标与 BI 联调",
      c5_h: "组织目标全景作战台与实时指标驾驶舱",
      c5_p: "把年度目标、季度里程碑、实时 BI 经营指标与结构化周复盘串联在同一张动态视图，告别手工拼 PPT 的信息滞后。",
      c5_pill: "实时 BI 联动 · 自动复盘引擎",
      c6_sector: "一人公司 · 出海团队与桌面效率",
      c6_h: "全局自动化营销中枢 & macOS AI 悬浮伴侣",
      c6_p: "自研无 Cookie 边缘访问统计、多平台规则合规守门、自动外联追踪，以及已在 GitHub 开源的 macOS 原生桌面 AI 悬浮伴侣。",
      c6_pill: "边缘统计 · 原生桌面伴侣",
      case_detail: "查看脱敏架构与方案 →",
      cb_badge: "开放商业合作 · 承接定制项目",
      cb_title: "想定制一套企业 AI 自动化中台、数据驾驶舱、苹果应用或 Steam / iOS 作品？",
      cb_nda: "默认签署严格保密协议（NDA）：以上展示案例均已做彻底去客户化与行业抽象处理，绝不泄露任何合作方商业机密与真实业务数据。",
      cb_cta_primary: "填写需求 & 预约沟通",
      cb_cta_secondary: "浏览完整案例专馆",
      sound_eyebrow: "ATELIER SOUNDSCAPE · 工坊原声试听室",
      sound_title: "听听每一座世界的专属氛围",
      sound_sub: "默认静音打扰为零；点击任意曲目即可淡入播放来自四款真实作品的精选配乐，同时同步顶部播放器。",
      track_0: "工坊竖琴 · Atelier Harp",
      track_0_sub: "值得么 Worthii · 京都瓷釉静谧序曲",
      track_1: "雨夜电台 · Midnight Rain",
      track_1_sub: "外卖呢 Takeout Odyssey · 深夜烟火 Lo-Fi",
      track_2: "荒野炉火 · Frontier Twilight",
      track_2_sub: "堆叠传说 Stacking Legends · 1897 拓荒夜曲",
      track_3: "老橡树圆舞曲 · Old Oak Waltz",
      track_3_sub: "扒手奶爸 Pickpocket Papa · 哥特童话室内乐",
      st_play: "试听",
      st_playing: "播放中",
      ch_eyebrow: "OFFICIAL CHANNELS & COMMISSIONS · 官方频道与合作联络",
      ch_title: "追更自研作品幕后，或直接来聊你的定制项目",
      ch_sub: "关注官方频道看 Steam / iOS 游戏开发日志与视觉实验；企业 AI 定制、全栈开发合作、媒体评测与 Key 申请欢迎直接发邮件。",
      ch_yt: "海外开发日志、无缝 3D 渲染实验与实机短片",
      ch_bili: "中文开发日志、游玩讲解与创作幕后全过程",
      ch_xhs_tag: "小红书 · 点击一键复制账号",
      ch_xhs: "小红书号 495286617 · 轻点复制，看开发日记与项目幕后",
      ch_tt: "高光实机片段与视觉细节短视频",
      ch_dy_tag: "抖音 · 点击一键复制账号",
      ch_dy: "抖音号 990588775 · 轻点复制，看最新实机短片",
      ch_gh: "全系独立网站、macOS 开源工具与实时作品源",
      ch_mail_tag: "定制接单与媒体合作邮箱",
      ch_mail: "企业 AI / 软件项目定制咨询、测评兑换码与 Steam Key",
      footer_motto: "小实验，真作品 · Steam / iOS 独立游戏、苹果原生应用与企业 AI 定制工坊。",
      footer_solutions: "定制案例与合作",
      footer_rights: "全部作品与工程方案均为独立原创打磨。",
      ft_feed_sol: "定制专馆",
      ft_feed_json: "实时数据源",
      ft_feed_widget: "动态走马灯组件",
      toast_copied: "已复制抖音号：990588775",
      toast_copied_xhs: "已复制小红书号：495286617（墨羽AI工作室）",
      toast_emblem: "墨羽AI工作室 · YU MO AI LAB",
      toast_audio_on: "已开启工坊原声："
    },
    "en": {
      page_title: "YU MO AI LAB · 墨羽AI工作室 — Steam & iOS Games, Apple Apps & Custom AI Systems",
      seal_title: "YU MO Ink Seal",
      emblem_alt: "YU MO AI LAB Brushed-Gold Emblem",
      nav_studio: "Studio",
      nav_capabilities: "Capabilities",
      nav_works: "Works",
      nav_solutions: "Solutions",
      nav_audio: "OST",
      nav_hire: "Hire Us",
      audio_off: "Sound Off",
      audio_on: "Playing OST",
      hero_eyebrow: "Steam & iOS Games · Apple-Native Apps · Custom AI Engineering",
      hero_headline: "Original Steam & iOS Worlds — Plus Bespoke Enterprise AI Builds.",
      hero_lead: "YU MO AI LAB refuses to stay boxed into one lane: we craft original Steam & iOS indie games and serene Apple-native tools, and take on select custom commissions—from multi-agent AI platforms and operational cockpits to flagship multilingual websites.",
      cta_explore_works: "Explore Original Works",
      cta_solutions: "Custom Cases & Hire Us",
      cta_listen_ost: "Play Studio Soundscape",
      cta_pause_ost: "Pause Soundscape",
      stat_works_lbl: "Original Titles",
      stat_cases_lbl: "Enterprise AI Cases",
      stat_platforms_lbl: "Full-Stack Delivery",
      stat_langs_lbl: "Authored Locales",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "Not Just Games — A Full-Spectrum Creative & AI Engineering Atelier.",
      story_sub: "We skip disposable templates and slideware. Whether shipping an original Steam & iOS world or a live operational AI system for a business team, every build clears the exact same craft bar.",
      plate_cn_badge: "OFFICIAL CHINESE IDENTITY · 中文标识",
      plate_cn_motto: "Steam & iOS Games × Apple-Native Apps × Custom AI Systems",
      spec_scope_lbl: "Scope",
      spec_scope_val: "Steam · iOS · macOS · Enterprise AI",
      spec_dna_lbl: "Palette",
      spec_dna_val: "Obsidian Teal × Brushed Gold",
      plate_en_badge: "OFFICIAL GLOBAL IDENTITY · 英文主视觉",
      plate_en_caption: "Our sculptural brushed-gold & deep-teal YM ribbon—the shared studio mark across Steam & iOS titles, Apple tools, and commercial engineering work.",
      story_p1: "YU MO AI LAB (墨羽AI工作室) was born from a heartfelt belief: AI gives wings to creative dreams, empowering a focused independent studio to turn ambitious ideas into soulful, reliable products worth sharing everywhere.",
      story_p2: "We never limit what our atelier can build. Alongside our own Steam & iOS games and Swift/SwiftUI tools, we partner directly with founders and operational teams to architect production AI workflows, approval hubs, live KPI cockpits, and custom web products.",
      track_games_h: "Steam & iOS Indie Games",
      track_games_p: "Oil-painted frontier card builders, hand-inked gothic comedy stealth, and living cozy worlds—crafted natively for iPhone, iPad, and Steam PC/Mac/Deck with original scores and fair one-time buyouts.",
      track_apps_h: "Apple-Native Apps & macOS Tools",
      track_apps_p: "Built natively in Swift & SwiftUI for iPhone, iPad, and macOS—from mindful-spending companions and widgets to lightweight floating macOS AI HUDs with zero tracking.",
      track_ai_h: "Enterprise AI & Custom Project Delivery",
      track_ai_p: "Open for select commercial commissions: multi-agent business ops, recruiting OS, fulfillment dispatch towers, automated compliance auditing, and live executive KPI cockpits.",
      track_lab_h: "5-Locale Brand Craft & Open Lab",
      track_lab_p: "Museum-grade 5-language product websites, cookie-free analytics, open-source macOS tools, and transparent devlogs across YouTube, Bilibili, RedNote, TikTok, and GitHub.",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · STUDIO SCOPE",
      pano_title: "Everything We Design, Architect, and Ship End-to-End.",
      pano_sub: "Pairing game-studio visual craft with production enterprise AI engineering—so consumer worlds feel unforgettable and business tools actually get used every day.",
      cap1_tag: "Steam · iOS · Godot 4",
      cap1_h: "Cross-Platform Indie Games",
      cap1_p: "Full-cycle game production from core loops, custom 2D/2.5D art pipelines, and 100+ track audio design to dual touch/controller UX and App Store + Steamworks launches.",
      cap1_b1: "Godot 4 & native builds across iOS, iPadOS & Steam PC/Mac",
      cap1_b2: "Bespoke illustration, custom shaders & tactile audio systems",
      cap1_b3: "Free Demo conversion design & 5-locale global store launch",
      cap2_tag: "iOS · iPadOS · macOS",
      cap2_h: "Apple Ecosystem & Desktop Tools",
      cap2_p: "Fast, calm, local-first Apple utilities and macOS developer/AI companions designed with StoreKit 2 monetization, private CloudKit sync, and crisp native motion.",
      cap2_b1: "Pure Swift / SwiftUI engineering—zero sluggish web wrappers",
      cap2_b2: "Dynamic Island, Live Activities, Widgets & macOS floating HUDs",
      cap2_b3: "Zero-tracking privacy architecture & transparent PRO upgrades",
      cap3_tag: "Open for Commissions · B2B",
      cap3_h: "Enterprise AI Agents & Custom Systems",
      cap3_p: "Production multi-agent workflows paired with deterministic business guardrails—integrated directly with IM workspaces, approval chains, ERP/BI connectors, and audit logs.",
      cap3_b1: "Multi-role AI orchestration with hard rule checks & audit trails",
      cap3_b2: "Recruiting OS, dispatch towers, expense auditing & partner ops",
      cap3_b3: "Executive OKR/KPI cockpits & automated management briefings",
      cap4_tag: "Web · 5-Locale · Growth",
      cap4_h: "Flagship Websites & Growth Engines",
      cap4_p: "Editorial-grade 5-language product sites, interactive case galleries, Cloudflare Worker + D1 cookie-free telemetry, and automated multi-platform growth hubs.",
      cap4_b1: "5 natively authored locales (EN / CN / KO / JA / TW) with zero MT",
      cap4_b2: "Dual desktop & mobile UX, press kits & opt-in audio lounges",
      cap4_b3: "First-party edge telemetry & attributed conversion funnels",
      ds1_h: "Scope & Fast Proof",
      ds1_p: "Pinpoint real bottlenecks and validate a clickable proof early",
      ds2_h: "Craft & System Design",
      ds2_p: "Lock visual polish, clean data models & deterministic guardrails",
      ds3_h: "Real-World Hardening",
      ds3_p: "Stress-test edge cases, roles & dual-end ergonomics on hardware",
      ds4_h: "Ownable Handover",
      ds4_p: "Clean source code, clear docs & optional ongoing iteration",
      craft_eyebrow: "ATELIER DISCIPLINE · HOW WE BUILD",
      craft_title: "Six Standards Behind Every Release & Client Build",
      craft_sub: "Whether a 341-card frontier world, a 3-second hourglass companion, or a production enterprise AI hub, every project clears the exact same craft bar.",
      p1_h: "Bespoke Craft, Zero Slop",
      p1_p: "No stock icons, no Emoji UI, no recycled boilerplate. Every game, app, and business cockpit gets a cohesive visual system engineered for instant clarity.",
      p2_h: "Living Sound & Tactile Weight",
      p2_p: "Custom multi-track scores, circadian Lo-Fi radio, vinyl crackle, and physical audio feedback make every interaction feel alive.",
      p3_h: "Five Authored Languages",
      p3_p: "English, Simplified & Traditional Chinese, Korean, and Japanese are written natively for each audience—zero stiff machine translation.",
      p4_h: "True Dual-End Ergonomics",
      p4_p: "Thumb arcs and Dynamic Island safe zones on mobile, mouse hover and controller ergonomics on desktop—never stretched ports.",
      p5_h: "Reliability, Ethics & Strict NDA",
      p5_p: "Zero ads or gacha in our games and apps; deterministic guardrails, auditable trails, and strict confidentiality in every client engagement.",
      p6_h: "Live Central Portfolio Sync",
      p6_p: "Every new release registers once in our central studio hub and propagates dynamically across every product site's dual-row marquee.",
      works_kicker: "LIVE STUDIO CATALOG · ORIGINAL WORKS",
      works_heading: "Steam & iOS Worlds Crafted Inside Our Atelier",
      works_pill_games: "{g} Indie Games",
      works_pill_apps: "{a} Apple-Native Apps",
      sol_eyebrow: "CUSTOM ENGINEERING & AI SOLUTIONS · ANONYMIZED CASE STUDIES",
      sol_title: "Battle-Tested AI & Full-Stack Builds — Open for Select Commissions.",
      sol_sub: "Beyond our games and apps, we architect real production AI workflows across chain retail, central logistics, finance compliance, and solo-company growth. All 6 cases below are strictly anonymized under NDA.",
      sol_view_all: "Explore Full Solutions Gallery",
      c1_badge: "CASE 01",
      c2_badge: "CASE 02",
      c3_badge: "CASE 03",
      c4_badge: "CASE 04",
      c5_badge: "CASE 05",
      c6_badge: "CASE 06",
      c1_sector: "Chain Retail · Multi-Branch Hiring",
      c1_h: "AI-Native Recruiting Operating System",
      c1_p: "Unifies multi-store requisitions, automated AI candidate screening, interview scheduling, and real-time hiring funnel telemetry into one crisp cockpit.",
      c1_pill: "AI Screening · Funnel Cockpit",
      c2_sector: "Supply Chain · Central Hub Ops",
      c2_h: "Multi-Role Dispatch & Value Accounting Tower",
      c2_p: "Real-time task routing across warehouse shifts with live anomaly escalation and transparent workload-to-payout accounting.",
      c2_pill: "Smart Dispatch · Value Ledger",
      c3_sector: "Finance & Compliance · Approval Ops",
      c3_h: "AI Expense, Mileage & Approval Audit Hub",
      c3_p: "Pairs shared budget-pool guardrails and route/receipt verification with AI document checks to catch issues before human sign-off.",
      c3_pill: "Quota Guardrail · AI Pre-Audit",
      c4_sector: "Franchise & Partner Retail Ops",
      c4_h: "Partner Store AI Co-Pilot & Smart Ordering",
      c4_p: "Converts daily store telemetry into guided replenishment suggestions, overstock alerts, and automated partner review briefings.",
      c4_pill: "Assisted Ordering · Store Pulse",
      c5_sector: "Management · Strategy & BI Governance",
      c5_h: "Panoramic OKR & Live KPI Relay Cockpit",
      c5_p: "Links annual objectives, quarterly milestones, live BI metrics, and structured weekly reviews—replacing static slides with live execution.",
      c5_pill: "Live BI Sync · Review Engine",
      c6_sector: "Solo Companies · Indie & SaaS Teams",
      c6_h: "Autonomous Growth Hub & macOS AI HUD",
      c6_p: "Cookie-free Cloudflare edge telemetry, multi-platform compliance gates, and native macOS floating AI companions open-sourced on GitHub.",
      c6_pill: "Edge Analytics · Native HUD",
      case_detail: "Inspect Blueprint →",
      cb_badge: "Accepting Select Projects · Commission Us",
      cb_title: "Need an enterprise AI workflow, live KPI cockpit, Apple app, or Steam/iOS build?",
      cb_nda: "Strict NDA protection by default: every commercial case above is thoroughly anonymized to showcase real architectural depth without revealing confidential client data.",
      cb_cta_primary: "Start a Project Brief",
      cb_cta_secondary: "Browse Full Solutions Page",
      sound_eyebrow: "ATELIER SOUNDSCAPE · STUDIO JUKEBOX",
      sound_title: "Hear the Signature Mood of Every World",
      sound_sub: "Muted by default for peaceful browsing—click any track below to fade in real music lifted directly from our shipping releases.",
      track_0: "Atelier Harp",
      track_0_sub: "Worthii · Kyoto Ceramic Calm",
      track_1: "Midnight Rain",
      track_1_sub: "Takeout Odyssey · Nocturnal Lo-Fi Radio",
      track_2: "Frontier Twilight",
      track_2_sub: "Stacking Legends · 1897 Campfire Strings",
      track_3: "Old Oak Waltz",
      track_3_sub: "Pickpocket Papa · Gothic Storybook Chamber",
      st_play: "Play",
      st_playing: "Playing",
      ch_eyebrow: "OFFICIAL CHANNELS & COMMISSIONS · CONNECT",
      ch_title: "Follow Our Works. Commission Your Next Build.",
      ch_sub: "Watch real build logs and visual craft studies—or reach out directly for custom AI/software projects, press kits, Offer Codes, and Steam keys.",
      ch_yt: "Devlogs, seamless 3D loops & real gameplay reels",
      ch_bili: "Chinese devlogs, gameplay walkthroughs & studio stories",
      ch_xhs_tag: "RedNote / 小红书 · Tap to Copy ID",
      ch_xhs: "RedNote ID: 495286617 · Tap to copy & follow daily dev diaries",
      ch_tt: "Short visual craft showcases & real-device clips",
      ch_dy_tag: "Douyin · Tap to Copy ID",
      ch_dy: "Douyin ID: 990588775 · Tap to copy with one click",
      ch_gh: "Product sites, open-source macOS tools & live portfolio feed",
      ch_mail_tag: "Commissions, Press & Direct Email",
      ch_mail: "Custom AI/software inquiries, Offer Codes, Steam keys & press kits",
      footer_motto: "Small Experiments. Real Builds. Steam & iOS Games, Apple-Native Apps & Custom AI Engineering.",
      footer_solutions: "Solutions & Cases",
      footer_rights: "Every work crafted independently.",
      ft_feed_sol: "Solutions",
      ft_feed_json: "Live Feed",
      ft_feed_widget: "Dynamic Marquee",
      toast_copied: "Copied Douyin ID: 990588775",
      toast_copied_xhs: "Copied RedNote ID: 495286617 (墨羽AI工作室)",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "Now playing: "
    },
    "ko": {
      page_title: "YU MO AI LAB · 모우 AI 스튜디오 — Steam·iOS 게임, Apple 앱 & 맞춤형 AI 개발",
      seal_title: "모우 스튜디오 낙관 인장",
      emblem_alt: "YU MO AI LAB 입체 골드 엠블럼",
      nav_studio: "스튜디오",
      nav_capabilities: "역량 맵",
      nav_works: "오리지널 작품",
      nav_solutions: "맞춤 개발",
      nav_audio: "OST",
      nav_hire: "프로젝트 의뢰",
      audio_off: "사운드 꺼짐",
      audio_on: "OST 재생 중",
      hero_eyebrow: "Steam·iOS 인디 게임 × Apple 네이티브 앱 × 맞춤형 AI 솔루션",
      hero_headline: "직접 빚는 Steam·iOS 인디 세계, 그리고 실전 기업용 AI 맞춤 개발.",
      hero_lead: "YU MO AI LAB(墨羽AI工作室)은 한 분야에 갇히지 않습니다. 완성도 높은 Steam·iOS 게임과 차분한 Apple 네이티브 앱을 직접 만들며, 기업용 멀티 에이전트 AI와 운영 대시보드·풀스택 외주 프로젝트도 함께 수행합니다.",
      cta_explore_works: "오리지널 작품 보기",
      cta_solutions: "맞춤 사례 & 의뢰하기",
      cta_listen_ost: "공방 OST 듣기",
      cta_pause_ost: "OST 일시정지",
      stat_works_lbl: "오리지널 작품",
      stat_cases_lbl: "기업 AI 구축 사례",
      stat_platforms_lbl: "멀티플랫폼 납품",
      stat_langs_lbl: "5개국어 현지 창작",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "게임 그 이상 — 아이디어를 실전 완성품으로 빚어내는 AI 엔지니어링 스튜디오.",
      story_sub: "형식적인 데모나 슬라이드는 만들지 않습니다. 전 세계 유저가 즐기는 Steam·iOS 게임부터 매일 실무에 쓰이는 기업 AI 시스템까지 같은 기준으로 끝까지 완성합니다.",
      plate_cn_badge: "중문 공식 브랜드 로고 · CHINESE IDENTITY",
      plate_cn_motto: "Steam·iOS 인디 게임 × Apple 네이티브 앱 × 맞춤형 AI 개발",
      spec_scope_lbl: "영역",
      spec_scope_val: "Steam · iOS · macOS · 기업 AI",
      spec_dna_lbl: "컬러",
      spec_dna_val: "옵시디언 틸 × 브러시드 골드",
      plate_en_badge: "글로벌 공식 비주얼 · GLOBAL IDENTITY",
      plate_en_caption: "브러시드 샴페인 골드와 깊은 청록 에나멜이 교차하는 입체 YM 리본—Steam·iOS 게임, Apple 앱, 맞춤형 엔지니어링 납품을 잇는 스튜디오 인장입니다.",
      story_p1: "YU MO AI LAB(墨羽AI工作室)은 순수한 믿음에서 출발했습니다. AI가 꿈에 날개를 달아 주는 시대, 소수 정예 스튜디오도 마음속 아이디어와 시스템을 따뜻하고 견고한 진짜 제품으로 완성할 수 있다고 믿습니다.",
      story_p2: "스스로 한계를 긋지 않습니다. Steam·iOS 인디 게임과 Swift 네이티브 도구 제작은 물론, 실전 현장에서 검증된 멀티 에이전트 AI, 결재 감사, 경영 KPI 콕핏 등 선별된 상업 프로젝트 의뢰도 직접 설계·납품합니다.",
      track_games_h: "Steam & iOS 크로스플랫폼 인디 게임",
      track_games_p: "유화풍 서부 카드 생존, 손그림 고딕 코미디 잠입, 감성 가상 배달 극장까지—iPhone·iPad와 Steam PC·Mac·Deck 환경에 맞춰 정직한 1회 구매로 선보입니다.",
      track_apps_h: "Apple 네이티브 앱 & macOS 도구",
      track_apps_p: "Swift·SwiftUI로 빚어낸 iPhone·iPad·macOS 네이티브 도구. 소비 쿨다운 앱부터 가벼운 데스크톱 AI HUD까지 광고·추적 없이 만듭니다.",
      track_ai_h: "기업용 AI 에이전트 & 맞춤 시스템 수주",
      track_ai_p: "채용 AI 운영체제, 물류 배차·성과 정산 타워, 비용·결재 자동 감사, 가맹점 발주 코파일럿, 실시간 KPI 대시보드까지 현업 맞춤형으로 구축합니다.",
      track_lab_h: "5개국어 플래그십 웹사이트 & 오픈 랩",
      track_lab_p: "5개국어 공식 사이트, 쿠키리스 엣지 분석, macOS 오픈소스 툴과 제작 로그를 YouTube·Bilibili·샤오홍슈·TikTok·GitHub에 공유합니다.",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 스튜디오 전체 역량",
      pano_title: "설계부터 아키텍처, 실제 출시까지 직접 책임지는 4대 역량",
      pano_sub: "게임 스튜디오의 미적 감각과 실전 기업 AI 엔지니어링을 결합해, 소비자는 반하고 실무자는 매일 쓰는 완성품을 만듭니다.",
      cap1_tag: "Steam · iOS · Godot 4",
      cap1_h: "Steam & iOS 크로스플랫폼 게임 개발",
      cap1_p: "핵심 재미 루프, 독자 2D/2.5D 아트 파이프라인, 오리지널 사운드, 모바일·PC 듀얼 조작계부터 App Store·Steamworks 글로벌 출시까지 일괄 수행합니다.",
      cap1_b1: "Godot 4 기반 iPhone · iPad · Steam PC/Mac 네이티브 빌드",
      cap1_b2: "맞춤 일러스트, 셰이더 연출 및 인터랙티브 오디오 시스템",
      cap1_b3: "무료 데모 전환 설계 및 5개국어 글로벌 스토어 론칭",
      cap2_tag: "iOS · iPadOS · macOS",
      cap2_h: "Apple 생태계 앱 & macOS 유틸리티",
      cap2_p: "로컬 우선·프라이버시 중심의 Apple 네이티브 앱과 AI 워크플로에 자연스럽게 녹아드는 macOS 데스크톱 유틸리티를 제작합니다.",
      cap2_b1: "웹뷰 래핑 없는 순수 Swift / SwiftUI 네이티브 구현",
      cap2_b2: "다이나믹 아일랜드, 위젯, StoreKit 2 및 macOS 플로팅 HUD",
      cap2_b3: "무추적 보안 설계와 투명한 PRO 멤버십·인앱 결제 구조",
      cap3_tag: "수주 가능 · Enterprise AI",
      cap3_h: "기업용 AI 에이전트 & 맞춤형 업무 시스템",
      cap3_p: "LLM의 유연함과 명확한 비즈니스 규칙 가드레일을 결합해 메신저·결재·ERP·BI와 연동되는 실무형 AI 시스템을 납품합니다.",
      cap3_b1: "멀티 역할 AI 오케스트레이션, 규칙 검증 및 감사 로그",
      cap3_b2: "AI 채용 OS, 물류 배차 타워, 경비·마일리지 감사 및 가맹 운영",
      cap3_b3: "경영 OKR/KPI 콕핏 및 자동 주간 리포트 생성 엔진",
      cap4_tag: "Web · 5개국어 · Growth",
      cap4_h: "5개국어 플래그십 웹사이트 & 그로스 엔진",
      cap4_p: "게임·앱·글로벌 브랜드를 위한 에디토리얼급 다국어 공식 사이트, Cloudflare 기반 쿠키리스 통계 및 자동화 그로스 허브를 구축합니다.",
      cap4_b1: "기계 번역 없는 5개국어(한·영·일·간체·번체) 현지 창작",
      cap4_b2: "데스크톱·모바일 맞춤 UX, 프레스킷 및 사운드 라운지",
      cap4_b3: "퍼스트파티 엣지 애널리틱스 및 전환 어트리뷰션 설계",
      ds1_h: "문제 정의 & 빠른 프로토타입",
      ds1_p: "핵심 병목을 먼저 짚고 클릭 가능한 초안으로 방향 합의",
      ds2_h: "디자인 & 아키텍처 확정",
      ds2_p: "통일된 UI, 견고한 데이터 구조와 안전 가드레일 설계",
      ds3_h: "실기기·실무 엣지케이스 검증",
      ds3_p: "권한·예외 상황과 모바일/데스크톱 조작감 끝까지 점검",
      ds4_h: "깔끔한 소스·문서 인수인계",
      ds4_p: "자체 운영 가능한 코드·가이드 제공 및 지속 고도화 지원",
      craft_eyebrow: "ATELIER DISCIPLINE · 6가지 제작 원칙",
      craft_title: "모든 자체 작품과 수주 프로젝트 뒤에 놓인 6가지 기준",
      craft_sub: "341장의 카드 세계든 3초 모래시계 앱이든, 매일 실무를 돌리는 기업 AI 허브든 동일한 품질 기준을 지킵니다.",
      p1_h: "템플릿 없는 독자 디자인",
      p1_p: "기본 아이콘이나 뻔한 템플릿을 배제하고, 게임·앱·비즈니스 콘솔 모두 한눈에 읽히는 고유 비주얼을 설계합니다.",
      p2_h: "살아 숨 쉬는 사운드와 손맛",
      p2_p: "직접 구성한 멀티 트랙 OST, 시간대별 Lo-Fi 라디오, 바이닐 질감과 섬세한 효과음으로 클릭마다 생동감을 더합니다.",
      p3_h: "5개국어 독립 현지화",
      p3_p: "한국어, 영어, 일본어, 중국어 간체·번체 모두 번역투 없는 자연스럽고 생생한 현지 표현으로 직접 다듬습니다.",
      p4_h: "모바일·데스크톱 맞춤 설계",
      p4_p: "폰의 엄지 동선·다이나믹 아일랜드와 PC 마우스·컨트롤러 UI를 각각 별도로 설계합니다.",
      p5_h: "신뢰성·정직함·철저한 비밀유지",
      p5_p: "자체 작품은 광고·가챠 제로, 기업 수주 프로젝트는 결정론적 가드레일과 엄격한 NDA 비밀유지를 기본으로 지킵니다.",
      p6_h: "중앙 실시간 포트폴리오 연동",
      p6_p: "새 작품이 공식 등록되면 스튜디오 모든 사이트의 양방향 마키에 자동으로 함께 소개됩니다.",
      works_kicker: "LIVE STUDIO CATALOG · 오리지널 작품관",
      works_heading: "직접 빚어낸 Steam·iOS 게임과 Apple 네이티브 앱",
      works_pill_games: "인디 게임 {g}종",
      works_pill_apps: "Apple 네이티브 앱 {a}종",
      sol_eyebrow: "CUSTOM ENGINEERING & AI SOLUTIONS · 비식별 기업 AI 구축 사례",
      sol_title: "실전에서 검증된 AI·풀스택 역량, 이제 귀사의 프로젝트로",
      sol_sub: "체인 리테일, 중앙 물류, 재무 감사, 그로스 자동화까지 실제 업무에 투입된 6대 엔지니어링 사례를 NDA 기준에 맞춰 완전 비식별화해 공개합니다.",
      sol_view_all: "전체 사례관 & 프로젝트 의뢰",
      c1_badge: "사례 01",
      c2_badge: "사례 02",
      c3_badge: "사례 03",
      c4_badge: "사례 04",
      c5_badge: "사례 05",
      c6_badge: "사례 06",
      c1_sector: "체인 리테일 · 다점포 채용 운영",
      c1_h: "AI 네이티브 채용 운영체제",
      c1_p: "다지역 매장 채용 요청, AI 이력서 스크리닝, 면접 일정 조율과 실시간 채용 퍼널 대시보드를 하나로 통합했습니다.",
      c1_pill: "AI 스크리닝 · 채용 콕핏",
      c2_sector: "물류 공급망 · 중앙 허브 운영",
      c2_h: "다직군 스마트 배차 & 성과 정산 타워",
      c2_p: "분류·검수·물류 교대 작업을 실시간 배정하고, 이상 경보와 투명한 작업량-보상 정산 원장을 한 화면에 구현했습니다.",
      c2_pill: "실시간 배차 · 가치 정산",
      c3_sector: "재무·컴플라이언스 · 결재 자동화",
      c3_h: "AI 경비·마일리지·결재 자료 감사 허브",
      c3_p: "공유 예산 한도 규칙, 영수증·이동거리 검증과 AI 문서 이상 탐지를 결합해 최종 승인 전 리스크를 사전 차단합니다.",
      c3_pill: "예산 가드레일 · AI 사전감사",
      c4_sector: "프랜차이즈 · 가맹점 운영 코파일럿",
      c4_h: "파트너 매장 AI 코파일럿 & 스마트 발주 엔진",
      c4_p: "일일 매출·재고 신호를 바탕으로 맞춤 발주 추천, 재고 과잉 경보와 정기 리포트를 자동 생성합니다.",
      c4_pill: "스마트 발주 · 매장 진단",
      c5_sector: "경영 관리 · 전략 & BI 거버넌스",
      c5_h: "전사 OKR 파노라마 & 실시간 KPI 콕핏",
      c5_p: "연간 목표, 분기별 마일스톤, 실시간 BI 지표와 구조화된 주간 회고를 하나의 살아있는 화면으로 연결했습니다.",
      c5_pill: "실시간 BI 연동 · 자동 회고",
      c6_sector: "1인 기업 · 인디 & SaaS 팀",
      c6_h: "자율 그로스 허브 & macOS AI 플로팅 HUD",
      c6_p: "Cloudflare 쿠키리스 엣지 통계, 플랫폼 규정 가드레일과 GitHub 오픈소스 macOS AI 데스크톱 컴패니언을 결합했습니다.",
      c6_pill: "엣지 애널리틱스 · macOS HUD",
      case_detail: "아키텍처 자세히 보기 →",
      cb_badge: "프로젝트 수주 접수 중 · Commission Us",
      cb_title: "기업용 AI 워크플로, KPI 콕핏, Apple 앱 또는 Steam·iOS 게임 개발이 필요하신가요?",
      cb_nda: "기본 NDA 비밀유지 적용: 위 기업 사례는 고객사 식별 정보와 실제 데이터를 완전히 제거하고 아키텍처와 구축 역량만 투명하게 정리했습니다.",
      cb_cta_primary: "프로젝트 브리프 작성하기",
      cb_cta_secondary: "전체 사례 페이지 보기",
      sound_eyebrow: "ATELIER SOUNDSCAPE · 사운드 라운지",
      sound_title: "각 작품의 분위기를 소리로 먼저 만나보세요",
      sound_sub: "기본은 조용한 무음 상태입니다. 원하는 트랙을 누르면 출시작 실제 OST가 부드럽게 흘러나옵니다.",
      track_0: "아틀리에 하프 · Atelier Harp",
      track_0_sub: "Worthii · 교토 도자기 공방의 고요함",
      track_1: "미드나잇 레인 · Midnight Rain",
      track_1_sub: "Takeout Odyssey · 심야 Lo-Fi 라디오",
      track_2: "프론티어 황혼 · Frontier Twilight",
      track_2_sub: "Stacking Legends · 1897 개척지 모닥불 선율",
      track_3: "올드 오크 왈츠 · Old Oak Waltz",
      track_3_sub: "Pickpocket Papa · 고딕 동화 실내악",
      st_play: "재생",
      st_playing: "재생 중",
      ch_eyebrow: "OFFICIAL CHANNELS & COMMISSIONS · 공식 채널 & 의뢰",
      ch_title: "작품 비하인드를 팔로우하고 다음 프로젝트를 함께하세요",
      ch_sub: "개발 로그와 비주얼 실험을 확인하거나, 맞춤 AI·소프트웨어 개발, 리뷰 코드·Steam 키 문의를 메일로 바로 보내실 수 있어요.",
      ch_yt: "글로벌 데브로그, 3D 심리스 루프 & 실기 영상",
      ch_bili: "중문 개발 로그, 플레이 해설 & 비하인드 스토리",
      ch_xhs_tag: "샤오홍슈(RedNote) · 클릭해 ID 복사",
      ch_xhs: "ID: 495286617 · 클릭해 복사하고 개발 일지 만나기",
      ch_tt: "짧은 비주얼 크래프트 & 실기 하이라이트",
      ch_dy_tag: "Douyin · 클릭해 ID 복사",
      ch_dy: "Douyin ID: 990588775 · 원클릭 복사",
      ch_gh: "공식 웹사이트, macOS 오픈소스 도구 & 실시간 피드",
      ch_mail_tag: "외주 의뢰 & 프레스 이메일",
      ch_mail: "맞춤 AI·소프트웨어 수주 상담, 리뷰 코드 및 Steam 키",
      footer_motto: "Small Experiments. Real Builds. Steam·iOS 게임, Apple 앱 & 맞춤형 AI 스튜디오.",
      footer_solutions: "맞춤 사례 & 의뢰",
      footer_rights: "모든 작품과 솔루션은 독립적으로 직접 제작합니다.",
      ft_feed_sol: "솔루션",
      ft_feed_json: "실시간 피드",
      ft_feed_widget: "동적 마키 위젯",
      toast_copied: "Douyin ID 복사 완료: 990588775",
      toast_copied_xhs: "샤오홍슈 ID 복사 완료: 495286617 (墨羽AI工作室)",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "재생 중: "
    },
    "ja": {
      page_title: "YU MO AI LAB · 墨羽AIスタジオ — Steam・iOSゲーム、Appleアプリ＆AIシステム受託開発",
      seal_title: "墨羽スタジオ落款印",
      emblem_alt: "YU MO AI LAB 立体ゴールド紋章",
      nav_studio: "スタジオ",
      nav_capabilities: "対応領域",
      nav_works: "自社作品",
      nav_solutions: "受託事例",
      nav_audio: "サウンド",
      nav_hire: "開発相談",
      audio_off: "サウンドOFF",
      audio_on: "BGM再生中",
      hero_eyebrow: "Steam・iOS ゲーム × Appleネイティブ × 企業向けAI受託開発",
      hero_headline: "Steam・iOSの独自ゲームから、現場で動く企業向けAIシステム受託まで。",
      hero_lead: "YU MO AI LAB（墨羽AI工作室）は一つの枠に閉じこもりません。手触り豊かなSteam・iOSインディーゲームやAppleネイティブ道具を自社制作する一方、マルチエージェントAI・業務コックピット・多言語公式サイトの受託開発も手がけています。",
      cta_explore_works: "自社作品を見る",
      cta_solutions: "受託事例・開発相談",
      cta_listen_ost: "工房サウンドを聴く",
      cta_pause_ost: "サウンドを止める",
      stat_works_lbl: "自社タイトル",
      stat_cases_lbl: "企業AI導入事例",
      stat_platforms_lbl: "マルチ環境実装",
      stat_langs_lbl: "5言語ネイティブ",
      story_eyebrow: "ABOUT THE STUDIO · 墨羽AIスタジオ",
      story_title: "ゲームだけに留まらない——構想を実稼働プロダクトへ磨き上げるAI開発工房。",
      story_sub: "見栄えだけの試作や量産テンプレートは作りません。世界中のプレイヤーに届くSteam・iOS作品も、日々の現場を支える企業AIシステムも同じ基準で仕上げます。",
      plate_cn_badge: "中国語公式ロゴ · CHINESE IDENTITY",
      plate_cn_motto: "Steam・iOS ゲーム × Appleネイティブ × AIシステム受託開発",
      spec_scope_lbl: "領域",
      spec_scope_val: "Steam · iOS · macOS · 企業AI",
      spec_dna_lbl: "配色",
      spec_dna_val: "深青釉 × ヘアラインゴールド",
      plate_en_badge: "グローバル公式ビジュアル · GLOBAL IDENTITY",
      plate_en_caption: "ヘアライン金と深い青釉が織りなす立体YMリボン。Steam・iOS作品、Appleツール、受託開発のすべてを貫くスタジオの紋章です。",
      story_p1: "YU MO AI LAB（墨羽AI工作室）の原点は、ひとつの真っ直ぐな想いです。AIが夢に翼を授けてくれる時代だからこそ、少数精鋭のスタジオでも頭の中の構想を手触り豊かな本物のプロダクトへ仕上げられると信じています。",
      story_p2: "私たちは自らの可能性を狭めません。Steam・iOS両対応のインディーゲームやSwift製ネイティブツールの制作と並行し、マルチエージェントAI、審査自動化、経営KPIコックピットなどの受託プロジェクトも厳選してお引き受けしています。",
      track_games_h: "Steam & iOS インディーゲーム",
      track_games_p: "油彩の開拓カード生存、手描きゴシック潜入コメディ、癒やしの仮想出前劇場まで。iPhone・iPadとSteam（PC/Mac/Deck）それぞれに最適化し、誠実な買い切りで届けます。",
      track_apps_h: "Appleネイティブアプリ & macOSツール",
      track_apps_p: "Swift / SwiftUIで組んだiPhone・iPad・macOS向け実用ツール。買い物クールダウンアプリから軽量デスクトップAI常駐HUDまで、広告・追跡ゼロで設計します。",
      track_ai_h: "企業向けAIエージェント＆業務システム受託",
      track_ai_p: "AI採用OS、倉庫タスク配車・価値精算タワー、経費・承認の自動監査、加盟店発注コパイロット、リアルタイムKPIコックピットまで実務直結で構築します。",
      track_lab_h: "5言語公式サイト＆オープン実験室",
      track_lab_p: "美術館クオリティの5言語Webサイト、Cookieレス解析、macOSオープンソースツール、制作ログをYouTube・Bilibili・RED・TikTok・GitHubで公開しています。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · スタジオ対応領域",
      pano_title: "企画・デザイン・設計から本番リリースまで一貫対応する4つの柱",
      pano_sub: "ゲーム制作で培った心地よいUI・演出と、現場で鍛えた企業AIエンジニアリングを融合。触れて楽しく、業務で確実に効くプロダクトを届けます。",
      cap1_tag: "Steam · iOS · Godot 4",
      cap1_h: "Steam・iOS クロスプラットフォームゲーム",
      cap1_p: "中毒性のあるコア体験、独自2D/2.5Dアート、100曲規模の音響設計、スマホ／PCそれぞれの操作最適化からApp Store・Steamworks配信まで完結します。",
      cap1_b1: "Godot 4 & ネイティブ実装（iOS / iPadOS / Steam PC・Mac）",
      cap1_b2: "独自イラスト、カスタムシェーダー、心地よいSE・BGM統合",
      cap1_b3: "無料体験版からの転換設計と5言語グローバル公開",
      cap2_tag: "iOS · iPadOS · macOS",
      cap2_h: "Appleエコシステム＆macOS実用ツール",
      cap2_p: "ローカル優先・プライバシー重視のAppleネイティブアプリと、日々のAI活用を支える軽量macOSオーバーレイ／常駐ツールを設計します。",
      cap2_b1: "Webラップに頼らない純粋なSwift / SwiftUIネイティブ実装",
      cap2_b2: "Dynamic Island・ウィジェット・StoreKit 2・macOS HUD",
      cap2_b3: "追跡ゼロのプライバシー設計と明朗なPRO課金体験",
      cap3_tag: "受託相談可 · Enterprise AI",
      cap3_h: "企業向けAIエージェント＆カスタム業務基盤",
      cap3_p: "生成AIの判断力と確定的な業務ルール制御を組み合わせ、チャット基盤・承認フロー・ERP・BIと連携する実運用システムを構築します。",
      cap3_b1: "複数役割のAI連携、厳格なルール検証と監査ログ設計",
      cap3_b2: "AI採用OS・倉庫配車タワー・経費監査・加盟店支援基盤",
      cap3_b3: "経営OKR/KPIコックピットと週次振り返りの自動生成",
      cap4_tag: "Web · 5言語 · Growth",
      cap4_h: "5言語フラッグシップ公式サイト＆成長基盤",
      cap4_p: "ゲーム・アプリ・海外展開ブランド向けに、5言語ネイティブ執筆の公式サイト、Cloudflareエッジ解析、運用自動化ハブを一括制作します。",
      cap4_b1: "機械翻訳ゼロの5言語（日・英・韓・簡体・繁体）独立執筆",
      cap4_b2: "PC／スマホ個別最適化、プレスキット＆BGM試聴ラウンジ",
      cap4_b3: "Cookieレス第一者解析と導線別の効果計測",
      ds1_h: "課題整理＆高速試作",
      ds1_p: "現場の詰まりを見極め、触れる試作で素早く方向を合意",
      ds2_h: "UIデザイン＆堅牢設計",
      ds2_p: "迷わない画面設計、クリーンなデータ構造と安全ガードレール",
      ds3_h: "実機＆実業務シナリオ検証",
      ds3_p: "権限・例外処理・モバイル／PC双方の手触りを徹底検証",
      ds4_h: "自走できる引き渡し",
      ds4_p: "保守しやすいソースコード・手順書一式と継続伴走に対応",
      craft_eyebrow: "ATELIER DISCIPLINE · 6つの制作信条",
      craft_title: "自社作品にも受託開発にも貫く6つの約束",
      craft_sub: "341枚のカード世界でも、3秒で時給換算する砂時計でも、現場を支える企業AIハブでも、妥協のない同じ品質基準を貫きます。",
      p1_h: "テンプレートなしの独自設計",
      p1_p: "汎用アイコンや絵文字頼みを排し、ゲームもアプリも業務コンソールも一目で理解できる固有のビジュアルを組み上げます。",
      p2_h: "息づくサウンドと操作の手応え",
      p2_p: "専用マルチトラック楽曲、時間帯別Lo-Fiラジオ、レコードの質感と繊細な効果音で、触れるたびに心地よい手応えを届けます。",
      p3_h: "5言語それぞれの独立ライティング",
      p3_p: "日本語・英語・韓国語・簡体字・繁体字を機械翻訳に頼らず、各地域の自然なリズムと言葉選びで書き起こします。",
      p4_h: "スマホとPC、それぞれの最適設計",
      p4_p: "親指の動線やDynamic Island対応と、マウス・コントローラー操作を別々に設計。単なる引き伸ばし移植は行いません。",
      p5_h: "誠実な設計と厳格な機密保持",
      p5_p: "自社作品は広告・ガチャゼロ。受託開発では確定的ガードレール、監査性、そして厳格なNDA機密保持を徹底します。",
      p6_h: "全サイト連動のリアルタイム展示",
      p6_p: "新作を中央レジストリへ登録するだけで、既存すべての公式サイトの2段マーキーへ自動反映されます。",
      works_kicker: "LIVE STUDIO CATALOG · 自社作品ラインナップ",
      works_heading: "アトリエから生まれたSteam・iOSゲーム＆Appleアプリ",
      works_pill_games: "インディーゲーム {g}作",
      works_pill_apps: "Appleネイティブアプリ {a}作",
      sol_eyebrow: "CUSTOM ENGINEERING & AI SOLUTIONS · 匿名化済みAI受託事例",
      sol_title: "実運用で鍛えたAI・フルスタック設計力を、次のプロジェクトへ",
      sol_sub: "自社作品に加え、チェーン小売・中央物流・財務審査・グロース自動化の現場で実稼働してきた6つの代表事例を、NDAに準拠し完全匿名化してご紹介します。",
      sol_view_all: "事例ギャラリー＆開発を相談",
      c1_badge: "事例 01",
      c2_badge: "事例 02",
      c3_badge: "事例 03",
      c4_badge: "事例 04",
      c5_badge: "事例 05",
      c6_badge: "事例 06",
      c1_sector: "チェーン小売 · 多店舗採用",
      c1_h: "AIネイティブ採用オペレーティングシステム",
      c1_p: "複数拠点の求人依頼、AI書類スクリーニング、面接調整と採用ファネルの可視化をひとつのコックピットに統合しました。",
      c1_pill: "AI一次選考 · 採用コックピット",
      c2_sector: "サプライチェーン · 中央倉庫運営",
      c2_h: "多職種タスク配車＆価値精算コマンドタワー",
      c2_p: "仕分け・検品・出荷シフトのリアルタイム配車、異常アラート、透明な作業量と報酬の価値台帳を一画面で運用します。",
      c2_pill: "最適配車 · 価値精算台帳",
      c3_sector: "財務・コンプライアンス · 審査自動化",
      c3_h: "AI経費・移動距離・承認資料チェック基盤",
      c3_p: "共有予算枠の自動制御、証憑・ルート検証、AI異常検知を統合し、最終承認前の見落としと超過を防ぎます。",
      c3_pill: "予算枠ガード · AI事前審査",
      c4_sector: "フランチャイズ · 加盟店支援",
      c4_h: "パートナー店舗AIコパイロット＆自動発注支援",
      c4_p: "日々の売上・在庫データから補充提案、過剰在庫アラート、定期レポートを自動生成し、攻めの店舗運営へ切り替えます。",
      c4_pill: "発注アシスト · 店舗ヘルス診断",
      c5_sector: "経営管理 · 目標＆BI連携",
      c5_h: "組織OKRパノラマ＆リアルタイムKPIコックピット",
      c5_p: "年間目標、四半期マイルストーン、実稼働BI指標、週次振り返りを直結させ、手作業スライドの遅延を解消しました。",
      c5_pill: "BI自動連携 · 振り返り生成",
      c6_sector: "ソロ企業 · インディー＆SaaS",
      c6_h: "自律グロース指揮室＆macOS常駐AI HUD",
      c6_p: "CookieレスのCloudflare解析、各媒体ルール検証ゲート、GitHub公開中のネイティブmacOS AIコンパニオンを統合しました。",
      c6_pill: "エッジ解析 · macOS常駐HUD",
      case_detail: "設計ブループリントを見る →",
      cb_badge: "受託開発のご相談受付中 · Commission Us",
      cb_title: "AI業務基盤、KPIコックピット、Appleアプリ、Steam・iOS開発をご検討中ですか？",
      cb_nda: "厳格なNDAを標準対応：上記すべての企業事例は顧客名・実数値・機密情報を完全に除外し、設計思想と実装力のみをご紹介しています。",
      cb_cta_primary: "要件ブリーフを作成して相談",
      cb_cta_secondary: "全事例ページを詳しく見る",
      sound_eyebrow: "ATELIER SOUNDSCAPE · サウンド試聴室",
      sound_title: "各世界の空気を、音から味わう",
      sound_sub: "静かに閲覧できるよう初期はミュートです。気になる曲を押すと、各作品のオリジナルBGMが穏やかにフェードインします。",
      track_0: "アトリエ・ハープ · Atelier Harp",
      track_0_sub: "Worthii · 京都セラミックの静寂",
      track_1: "ミッドナイト・レイン · Midnight Rain",
      track_1_sub: "Takeout Odyssey · 深夜のLo-Fiラジオ",
      track_2: "フロンティアの黄昏 · Frontier Twilight",
      track_2_sub: "Stacking Legends · 1897年焚き火の弦楽",
      track_3: "古樫のワルツ · Old Oak Waltz",
      track_3_sub: "Pickpocket Papa · ゴシック童話の室内楽",
      st_play: "試聴",
      st_playing: "再生中",
      ch_eyebrow: "OFFICIAL CHANNELS & COMMISSIONS · 公式SNS＆お問い合わせ",
      ch_title: "作品の舞台裏をフォロー、または開発のご相談へ",
      ch_sub: "開発ログや実験のフォローはもちろん、AI・ソフトウェア受託開発、レビュー用コード・Steamキーのご相談もメールでお気軽にどうぞ。",
      ch_yt: "開発ログ、3Dシームレスループ＆実機映像",
      ch_bili: "中国語開発ログ、実機プレイ解説＆制作の舞台裏",
      ch_xhs_tag: "RED / 小紅書 · タップでIDをコピー",
      ch_xhs: "ID：495286617 · ワンタップでコピーして開発日記をチェック",
      ch_tt: "短尺ビジュアル＆実機ハイライト",
      ch_dy_tag: "Douyin · タップでIDをコピー",
      ch_dy: "Douyin ID：990588775 · ワンタップコピー",
      ch_gh: "公式Webサイト群、macOSツール＆作品フィード",
      ch_mail_tag: "受託開発・広報お問い合わせメール",
      ch_mail: "AI／アプリ受託のご相談、レビューコード・Steamキー申請",
      footer_motto: "Small Experiments. Real Builds. Steam・iOSゲーム、Appleアプリ＆AI受託工房。",
      footer_solutions: "受託事例・ご相談",
      footer_rights: "すべての作品とソリューションを独立して制作しています。",
      ft_feed_sol: "受託事例",
      ft_feed_json: "配信JSON",
      ft_feed_widget: "連動マーキー",
      toast_copied: "Douyin IDをコピーしました：990588775",
      toast_copied_xhs: "RED(小紅書) IDをコピーしました：495286617（墨羽AI工作室）",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "再生中："
    },
    "zh-Hant": {
      page_title: "墨羽AI工作室 · YU MO AI LAB — Steam / iOS 獨立遊戲、蘋果應用與企業 AI 客製開發",
      seal_title: "墨羽隨形草書印",
      emblem_alt: "墨羽AI工作室鎏金青釉立體徽章",
      nav_studio: "關於工作室",
      nav_capabilities: "能力全圖景",
      nav_works: "原創作品",
      nav_solutions: "客製案例",
      nav_audio: "工坊原聲",
      nav_hire: "專案委託",
      audio_off: "工坊原聲 · 靜音",
      audio_on: "工坊原聲 · 播放中",
      hero_eyebrow: "Steam · iOS 獨立遊戲 × 蘋果原生應用 × 企業級 AI 專案客製",
      hero_headline: "原創 Steam / iOS 獨立精品，亦承接企業級 AI 與全端專案客製。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）不把自己侷限在單一領域——我們一手打造跨平台獨立遊戲與溫潤蘋果原生工具，同時開放承接企業 AI 代理人、營運指揮台、簽核自動化與旗艦多語官網客製交付。",
      cta_explore_works: "探索原創作品",
      cta_solutions: "客製案例與合作",
      cta_listen_ost: "聆聽工坊原聲",
      cta_pause_ost: "暫停工坊原聲",
      stat_works_lbl: "自研作品矩陣",
      stat_cases_lbl: "企業 AI 落地案例",
      stat_platforms_lbl: "全端跨平台交付",
      stat_langs_lbl: "五語種獨立撰稿",
      story_eyebrow: "ABOUT THE STUDIO · 關於墨羽AI工作室",
      story_title: "不只做遊戲——一間能把複雜構想落實成真成品的 AI 創作與工程工坊。",
      story_sub: "我們不做換皮快餐，也不兜售空泛簡報。不論是給全球玩家的 Steam / iOS 作品，還是跑在真實營運現場的企業 AI 系統，都以同一套高標準親手交付。",
      plate_cn_badge: "中文官方品牌識別 · CHINESE IDENTITY",
      plate_cn_motto: "Steam / iOS 獨立遊戲 × 蘋果原生應用 × 企業 AI 客製",
      spec_scope_lbl: "服務範疇",
      spec_scope_val: "Steam · iOS · macOS · 企業 AI",
      spec_dna_lbl: "品牌色系",
      spec_dna_val: "曜石青釉 × 髮絲紋香檳金",
      plate_en_badge: "英文官方視覺展板 · GLOBAL IDENTITY",
      plate_en_caption: "髮絲紋香檳金與深青釉交織的立體「YM」絲帶主徽章——貫穿墨羽AI工作室 Steam / iOS 遊戲、蘋果工具與商業客製交付的統一印記。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）源自一個純粹的信念：AI 正為夢想插上翅膀，讓小而精的團隊也能把心裡的構想與系統，打磨成有溫度、有手感、值得長期使用的真實作品。",
      story_p2: "我們從不替自己設限：一邊持續原創 Steam 與 iOS 雙端獨立遊戲、Swift 原生蘋果軟體與 macOS 效率工具；一邊承接精選商業客製，涵蓋企業 AI 代理人、風控簽核、即時資料儀表板與旗艦官網全端開發。",
      track_games_h: "Steam & iOS 雙端獨立遊戲",
      track_games_p: "從 1897 油畫荒野卡牌生存、手繪哥德童話喜劇潛行，到會呼吸的城市外送劇場——獨立適配 iPhone / iPad 與 Steam PC / Mac / Deck，堅持誠意免費試玩與一次買斷制。",
      track_apps_h: "蘋果生態原生應用 & macOS 工具",
      track_apps_p: "堅持 Swift / SwiftUI 蘋果原生工藝，打造理性消費小工具、動態島體驗與輕量 macOS 桌面 AI 懸浮伴侶，核心好用、零廣告追蹤。",
      track_ai_h: "企業級 AI 代理人與全端專案客製",
      track_ai_p: "開放承接商業委託：多門市 AI 招募系統、倉儲派單與價值核算指揮塔、費用核銷自動審查、加盟門市營運助手與即時 KPI 儀表板，真正跑在實務裡產出成效。",
      track_lab_h: "五語種旗艦官網與開放實驗室",
      track_lab_p: "提供博物館級 5 語種官方網站、第一方無 Cookie 流量統計與自動化成長基建，並於 YouTube、B站、小紅書、TikTok 與 GitHub 分享幕後與開源工具。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 工作室能力全圖景",
      pano_title: "我們能設計、架構並親手交付的完整能力版圖",
      pano_sub: "把獨立遊戲的互動手感與一線企業 AI 工程實力合而為一——讓消費作品讓人愛不釋手，讓企業系統上線就能減負提效。",
      cap1_tag: "Steam · iOS · Godot 4",
      cap1_h: "Steam & iOS 跨平台獨立遊戲全流程",
      cap1_p: "從核心上癮循環、原創 2D/2.5D 美術管線、百首動態原聲，到手機觸控與 PC 鍵鼠／手把雙端獨立調校，以及 App Store 與 Steamworks 全球上架。",
      cap1_b1: "Godot 4 跨端實作：iPhone / iPad / Steam PC & Mac",
      cap1_b2: "風格統一的原創視覺、Shader 動效與觸感音效系統",
      cap1_b3: "免費試玩轉換設計、五語商店在地化與上架排障",
      cap2_tag: "iOS · iPadOS · macOS",
      cap2_h: "蘋果生態原生軟體與桌面效率工具",
      cap2_p: "圍繞真實生活與工作痛點打造順手、克制的 Apple 原生工具：本地優先、流暢手感、透明付費機制，以及貼合 AI 工作流的 macOS 桌面伴侶。",
      cap2_b1: "純 Swift / SwiftUI 原生開發，拒絕粗糙網頁封裝手感",
      cap2_b2: "動態島、桌面小工具、StoreKit 2 訂閱與 iCloud 同步",
      cap2_b3: "macOS 輕量懸浮 HUD、選單列工具與開發效率外掛",
      cap3_tag: "開放委託 · Enterprise AI",
      cap3_h: "企業級 AI 代理人與客製營運系統",
      cap3_p: "把大型語言模型的判斷力與確定的業務規則護欄結合，交付能真正串接企業通訊、簽核流程、ERP 與 BI 看板的實戰系統，絕不做華而不實的玩具原型。",
      cap3_b1: "多角色 AI 編排、硬規則檢核、額度防線與稽核留痕",
      cap3_b2: "AI 招募系統、倉儲派單塔台、費用里程審查與門市營運平台",
      cap3_b3: "策略目標全景作戰台、即時 BI 聯動與自動週回顧報告引擎",
      cap4_tag: "Web · 5 語種 · Growth",
      cap4_h: "博物館級五語官網與自動化成長工程",
      cap4_p: "為遊戲、軟體與出海品牌客製過目難忘的獨立官網：五語母語撰稿、細膩互動動效、無 Cookie 邊緣統計與轉換歸因追蹤。",
      cap4_b1: "繁中 / 簡中 / 英 / 韓 / 日五語獨立撰寫，零生硬機翻",
      cap4_b2: "桌機與手機雙端獨立介面、媒體素材包與沉浸原聲室",
      cap4_b3: "Cloudflare Worker + D1 第一方統計與全域行銷指揮艙",
      ds1_h: "拆解痛點與快速原型",
      ds1_p: "先找準真正卡點，用可互動原型迅速對齊方向",
      ds2_h: "視覺與架構雙定調",
      ds2_p: "鎖定質感介面、乾淨資料模型與防呆安全護欄",
      ds3_h: "實機與真實場景壓測",
      ds3_p: "權限、例外狀況與雙端操作手感全數實測驗證完成",
      ds4_h: "乾淨原始碼與交接文件",
      ds4_p: "提供可自主維運的程式碼、手冊與彈性後續迭代",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大創作準則",
      craft_title: "每款作品與客製專案背後的硬標準",
      craft_sub: "無論是 341 張油畫卡牌構築、3 秒換算工時的水彩沙漏，還是天天處理實務單據的企業 AI 核心平台，都守住同一條不妥協的底線。",
      p1_h: "零套版手工視覺",
      p1_p: "拒絕系統預設圖示、Emoji 充數與廉價塑膠感；每款遊戲、軟體與營運儀表板皆建立一眼辨識的清晰介面語言。",
      p2_h: "會呼吸的聲景與手感",
      p2_p: "量身打造多首原聲音樂、晝夜電台、黑膠氛圍與細膩觸感音效，讓每次點選都有真實物理回饋。",
      p3_h: "五語種獨立撰稿",
      p3_p: "繁中、簡中、英文、韓文、日文全數依在地年輕母語語感分別撰寫，嚴禁生硬機翻與簡轉繁直套。",
      p4_h: "真雙端原生適配",
      p4_p: "手機拇指熱區、動態島安全區與桌面鍵鼠／手把介面各自獨立編排，絕不把手機版直接拉伸硬塞大螢幕。",
      p5_h: "可靠工程與保密底線",
      p5_p: "消費作品堅持零廣告零抽卡；商業客製堅持硬規則防線、完整稽核紀錄與嚴格保密協議。",
      p6_h: "全站動態作品同步",
      p6_p: "新作只需於墨羽中央註冊表登記一次，全工作室所有官網的雙層交替走馬燈即自動同步登場。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽原創作品陳列館",
      works_heading: "同一座工坊雕琢的 Steam / iOS 遊戲與蘋果應用",
      works_pill_games: "{g} 款雙端獨立遊戲",
      works_pill_apps: "{a} 款蘋果原生應用",
      sol_eyebrow: "CUSTOM ENGINEERING & AI SOLUTIONS · 去識別商業專案與 AI 落地案例",
      sol_title: "一線實戰驗證，開放企業 AI 與全端專案客製",
      sol_sub: "除了自研遊戲與應用，我們實戰過連鎖零售、大型倉儲、財務合規與出海自動化等多類複雜 AI 系統。以下 6 個代表案例皆已徹底去識別處理，僅呈現真實架構與落地能力。",
      sol_view_all: "進入客製案例專館 & 聯絡合作",
      c1_badge: "案例 01",
      c2_badge: "案例 02",
      c3_badge: "案例 03",
      c4_badge: "案例 04",
      c5_badge: "案例 05",
      c6_badge: "案例 06",
      c1_sector: "連鎖零售 · 多門市招募協作",
      c1_h: "多職缺 AI 原生招募作業系統",
      c1_p: "整合跨區門市職缺需求、AI 履歷初篩、面試排程協調與即時招募漏斗儀表板，將零散表單收斂為高效率招募平台。",
      c1_pill: "AI 初篩 · 招募儀表板",
      c2_sector: "大型供應鏈 · 中心倉多崗調度",
      c2_h: "多工種智慧派單與價值核算指揮塔",
      c2_p: "針對高吞吐倉儲班次提供即時派單、品檢異常預警與透明工作量核算帳本，單一畫面掌控現場節奏與績效結算。",
      c2_pill: "即時派單 · 透明價值帳本",
      c3_sector: "企業財務合規 · 智慧簽核風控",
      c3_h: "費用核銷與差旅里程 AI 審查平台",
      c3_p: "結合共享預算池硬控、路線票據比對與 AI 檔案異常偵測，在人工終審前自動擋下缺漏與超額風險。",
      c3_pill: "預算池防線 · AI 預審核查",
      c4_sector: "連鎖加盟 · 合作門市營運支援",
      c4_h: "合作門市 AI 副駕與智慧補貨下單引擎",
      c4_p: "串聯門市每日銷售與庫存異常，產出輔助補貨建議、庫存積壓提醒與定期自動簡報，讓營運從救火轉向主動成長。",
      c4_pill: "智慧補貨 · 門市健檢報告",
      c5_sector: "高階治理 · 目標與 BI 聯動",
      c5_h: "組織目標全景作戰台與即時指標儀表板",
      c5_p: "將年度目標、季度里程碑、即時 BI 指標與結構化週回顧串在同一畫面，徹底擺脫手工拼簡報的資訊落差。",
      c5_pill: "即時 BI 連動 · 自動回顧引擎",
      c6_sector: "一人公司 · 獨立與 SaaS 團隊",
      c6_h: "全域自動化行銷中樞 & macOS AI 懸浮伴侶",
      c6_p: "自研無 Cookie 邊緣流量統計、多平台合規守門與已在 GitHub 開源的 macOS 原生桌面 AI 懸浮伴侶。",
      c6_pill: "邊緣統計 · 原生桌面伴侶",
      case_detail: "檢視去識別架構與方案 →",
      cb_badge: "開放商業合作 · 承接客製專案",
      cb_title: "想客製一套企業 AI 自動化核心平台、資料儀表板、蘋果應用或 Steam / iOS 作品？",
      cb_nda: "預設簽署嚴格保密協議（NDA）：以上展示案例皆已完成徹底去客戶化與產業抽象處理，絕不外洩任何合作方商業機密與實務資料。",
      cb_cta_primary: "填寫需求 & 預約洽談",
      cb_cta_secondary: "瀏覽完整案例專館",
      sound_eyebrow: "ATELIER SOUNDSCAPE · 工坊原聲試聽室",
      sound_title: "先聽聽每座世界的專屬氛圍",
      sound_sub: "預設靜音零干擾；點選任一曲目即可淡入播放來自四款真實作品的精選原聲，並與頂部播放器連動。",
      track_0: "工坊豎琴 · Atelier Harp",
      track_0_sub: "值得麼 Worthii · 京都瓷釉靜謐序曲",
      track_1: "雨夜電台 · Midnight Rain",
      track_1_sub: "外賣呢 Takeout Odyssey · 深夜煙火 Lo-Fi",
      track_2: "荒野爐火 · Frontier Twilight",
      track_2_sub: "堆疊傳說 Stacking Legends · 1897 拓荒夜曲",
      track_3: "老橡樹圓舞曲 · Old Oak Waltz",
      track_3_sub: "扒手奶爸 Pickpocket Papa · 哥德童話室內樂",
      st_play: "試聽",
      st_playing: "播放中",
      ch_eyebrow: "OFFICIAL CHANNELS & COMMISSIONS · 官方頻道與合作聯絡",
      ch_title: "追蹤自研作品幕後，或直接來聊你的客製專案",
      ch_sub: "追蹤官方頻道收看 Steam / iOS 開發紀錄與實驗短片；企業 AI 客製、全端開發委託、媒體評測與 Key 申請歡迎來信。",
      ch_yt: "全球開發日誌、無縫 3D 實驗與實機影片",
      ch_bili: "中文開發紀錄、遊玩講解與創作幕後解析",
      ch_xhs_tag: "小紅書 · 點選一鍵複製帳號",
      ch_xhs: "小紅書號 495286617 · 輕點複製，收看開發日記與幕後",
      ch_tt: "高光實機片段與視覺細節短影音",
      ch_dy_tag: "抖音 · 點選一鍵複製帳號",
      ch_dy: "抖音號 990588775 · 輕點一鍵複製",
      ch_gh: "全系列官網、macOS 開源工具與即時作品源",
      ch_mail_tag: "客製委託與媒體合作信箱",
      ch_mail: "企業 AI / 軟體專案客製洽談、評測兌換碼與 Steam Key",
      footer_motto: "小實驗，真作品 · Steam / iOS 獨立遊戲、蘋果原生應用與企業 AI 客製工坊。",
      footer_solutions: "客製案例與合作",
      footer_rights: "所有作品與工程方案皆為獨立原創手工打磨。",
      ft_feed_sol: "客製專館",
      ft_feed_json: "即時資料源",
      ft_feed_widget: "動態走馬燈元件",
      toast_copied: "已複製抖音號：990588775",
      toast_copied_xhs: "已複製小紅書號：495286617（墨羽AI工作室）",
      toast_emblem: "墨羽AI工作室 · YU MO AI LAB",
      toast_audio_on: "已開啟工坊原聲："
    }
  };

  var currentLang = "en";
  var bgm = null;
  var currentTrack = 0;
  var isPlaying = false;
  var sfxPool = {};
  var worksMeta = { total: 4, games: 2, apps: 2 };
  var burstFn = null;

  function copyTextSafe(val) {
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).catch(function () { fallbackCopy(val); });
      return;
    }
    fallbackCopy(val);
  }

  function fallbackCopy(val) {
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (_) {}
  }

  function normalizeLang(raw) {
    if (!raw) return null;
    var s = String(raw).trim().toLowerCase().replace(/_/g, "-");
    if (!s) return null;
    if (s === "hant" || s === "tw" || s === "hk" || s === "mo") return "zh-Hant";
    if (s === "hans" || s === "cn" || s === "sg") return "zh-Hans";
    if (s === "jp") return "ja";
    if (s === "kr") return "ko";
    if (s === "zh" || s.indexOf("zh-") === 0) {
      var p = s.split("-");
      return (p.indexOf("hant") !== -1 || p.indexOf("tw") !== -1 || p.indexOf("hk") !== -1 || p.indexOf("mo") !== -1)
        ? "zh-Hant" : "zh-Hans";
    }
    if (s === "ko" || s.indexOf("ko-") === 0) return "ko";
    if (s === "ja" || s.indexOf("ja-") === 0) return "ja";
    if (s === "en" || s.indexOf("en-") === 0) return "en";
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
    var list = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages : [navigator.language];
    for (var i = 0; i < list.length; i++) {
      var hit = normalizeLang(list[i]);
      if (hit) return hit;
    }
    return "en";
  }

  function dict() {
    return I18N[currentLang] || I18N.en;
  }

  function playSfx(name) {
    if (!SFX_FILES[name]) return;
    try {
      if (!sfxPool[name]) {
        sfxPool[name] = new Audio(SFX_FILES[name]);
        sfxPool[name].volume = name === "bell" ? 0.34 : 0.28;
      }
      var a = sfxPool[name];
      a.currentTime = 0;
      var p = a.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    } catch (_) {}
  }

  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("hub-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2200);
  }

  function updateAudioUi() {
    var d = dict();
    var btn = document.getElementById("audio-toggle");
    var label = btn && btn.querySelector(".audio-btn-label");
    var heroBtn = document.getElementById("hero-audio-cta");
    var heroSpan = heroBtn && heroBtn.querySelector("span");
    var disc = document.getElementById("vinyl-disc");
    var sel = document.getElementById("track-select");

    if (btn) btn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    if (label) label.textContent = isPlaying ? d.audio_on : d.audio_off;
    if (heroBtn) heroBtn.classList.toggle("playing", isPlaying);
    if (heroSpan) heroSpan.textContent = isPlaying ? d.cta_pause_ost : d.cta_listen_ost;
    if (disc) disc.classList.toggle("spinning", isPlaying);
    if (sel) sel.value = String(currentTrack);

    document.querySelectorAll(".sound-track-btn").forEach(function (b) {
      var idx = Number(b.getAttribute("data-track-idx"));
      var active = isPlaying && idx === currentTrack;
      b.classList.toggle("active", active);
      var badge = b.querySelector(".st-play-badge");
      if (badge) badge.textContent = active ? d.st_playing : d.st_play;
    });
  }

  function startTrack(idx, notify) {
    var target = TRACKS[idx] || TRACKS[0];
    currentTrack = idx;
    if (!bgm) {
      bgm = new Audio();
      bgm.loop = true;
      bgm.preload = "none";
    }
    if (bgm.getAttribute("data-src") !== target.src) {
      bgm.src = target.src;
      bgm.setAttribute("data-src", target.src);
    }
    bgm.volume = 0.02;
    var p = bgm.play();
    if (p && typeof p.then === "function") {
      p.then(function () {
        isPlaying = true;
        updateAudioUi();
        var step = 0;
        var fade = setInterval(function () {
          step++;
          if (!bgm || !isPlaying) { clearInterval(fade); return; }
          bgm.volume = Math.min(target.vol, (step / 14) * target.vol);
          if (step >= 14) clearInterval(fade);
        }, 40);
        if (notify) {
          showToast(dict().toast_audio_on + dict()["track_" + idx]);
        }
      }).catch(function () {
        isPlaying = false;
        updateAudioUi();
      });
    }
  }

  function stopTrack() {
    isPlaying = false;
    if (bgm) {
      try { bgm.pause(); } catch (_) {}
    }
    updateAudioUi();
  }

  function updateDynamicCounts() {
    var d = dict();
    var statEl = document.getElementById("stat-works-count");
    if (statEl) statEl.textContent = String(worksMeta.total);
    var gEl = document.querySelector("[data-i18n='works_pill_games']");
    var aEl = document.querySelector("[data-i18n='works_pill_apps']");
    if (gEl) gEl.textContent = d.works_pill_games.replace("{g}", String(worksMeta.games));
    if (aEl) aEl.textContent = d.works_pill_apps.replace("{a}", String(worksMeta.apps));
  }

  function applyLanguage(lang, persist) {
    currentLang = I18N[lang] ? lang : "en";
    var d = dict();
    document.documentElement.lang = currentLang;
    document.title = d.page_title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (d[key]) el.textContent = d[key];
    });

    document.querySelectorAll("[data-i18n-title]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-title");
      if (d[key]) el.setAttribute("title", d[key]);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (d[key]) el.setAttribute("alt", d[key]);
    });

    document.querySelectorAll("[data-hub-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-hub-lang") === currentLang);
    });

    updateDynamicCounts();
    updateAudioUi();

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    }
    window.dispatchEvent(new CustomEvent("studio-portfolio:lang", { detail: currentLang }));
  }

  /* ==================== INTERACTIVE GOLD-INK PARTICLE CANVAS ==================== */
  function initAtelierCanvas() {
    var canvas = document.getElementById("atelier-canvas");
    if (!canvas) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0;
    var pointer = { x: -9999, y: -9999, active: false };
    var particles = [];
    var ripples = [];
    var sparks = [];

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = W < 720 ? 28 : 54;
      while (particles.length < target) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -0.14 - Math.random() * 0.26,
          r: 0.9 + Math.random() * 2.1,
          gold: Math.random() > 0.28,
          phase: Math.random() * Math.PI * 2
        });
      }
      if (particles.length > target) particles.length = target;
    }

    burstFn = function (cx, cy) {
      ripples.push({ x: cx, y: cy, r: 8, maxR: 170, alpha: 0.72 });
      for (var i = 0; i < 18; i++) {
        var ang = (Math.PI * 2 * i) / 18 + Math.random() * 0.25;
        var spd = 1.6 + Math.random() * 3.1;
        sparks.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          r: 1.4 + Math.random() * 2.0,
          alpha: 0.95,
          gold: i % 3 !== 0
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", function (ev) {
      pointer.x = ev.clientX;
      pointer.y = ev.clientY;
      pointer.active = true;
    }, { passive: true });
    window.addEventListener("pointerleave", function () { pointer.active = false; });

    var paused = false;
    document.addEventListener("visibilitychange", function () { paused = document.hidden; });

    function tick(now) {
      requestAnimationFrame(tick);
      if (paused) return;
      ctx.clearRect(0, 0, W, H);

      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx + Math.sin(now * 0.0005 + p.phase) * 0.12;
        p.y += p.vy;

        if (pointer.active) {
          var dx = pointer.x - p.x;
          var dy = pointer.y - p.y;
          var dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = "rgba(232, 196, 122," + ((1 - dist / 140) * 0.14).toFixed(3) + ")";
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
        if (p.x < -12) p.x = W + 12;
        if (p.x > W + 12) p.x = -12;

        var pulse = 0.42 + 0.45 * Math.sin(now * 0.0018 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? "rgba(242, 209, 138," + pulse.toFixed(3) + ")"
          : "rgba(32, 182, 192," + (pulse * 0.75).toFixed(3) + ")";
        ctx.fill();
      }

      for (var r = ripples.length - 1; r >= 0; r--) {
        var rp = ripples[r];
        rp.r += 3.8;
        rp.alpha *= 0.955;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(242, 209, 138," + rp.alpha.toFixed(3) + ")";
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (rp.alpha < 0.02 || rp.r >= rp.maxR) ripples.splice(r, 1);
      }

      for (var s = sparks.length - 1; s >= 0; s--) {
        var sp = sparks[s];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        sp.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fillStyle = sp.gold
          ? "rgba(248, 224, 165," + sp.alpha.toFixed(3) + ")"
          : "rgba(42, 200, 208," + sp.alpha.toFixed(3) + ")";
        ctx.fill();
        if (sp.alpha < 0.03) sparks.splice(s, 1);
      }
    }
    requestAnimationFrame(tick);
  }

  /* ==================== INTERACTIVE POLISH (TILT, SPOTLIGHT, REVEAL) ==================== */
  function initInteractions() {
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll(".tilt-card").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (ev.clientX - rect.left) + "px");
        card.style.setProperty("--my", (ev.clientY - rect.top) + "px");
      });
    });

    var monument = document.getElementById("brand-monument");
    if (monument && !reduced && window.matchMedia("(pointer: fine)").matches) {
      monument.addEventListener("pointermove", function (ev) {
        var rect = monument.getBoundingClientRect();
        var rx = ((ev.clientY - rect.top) / rect.height - 0.5) * -6;
        var ry = ((ev.clientX - rect.left) / rect.width - 0.5) * 6;
        monument.style.transform = "perspective(900px) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
      });
      monument.addEventListener("pointerleave", function () {
        monument.style.transform = "";
      });
    }

    var emblemBtn = document.getElementById("emblem-trigger");
    if (emblemBtn) {
      emblemBtn.addEventListener("click", function () {
        playSfx("bell");
        var rect = emblemBtn.getBoundingClientRect();
        if (burstFn) burstFn(rect.left + rect.width / 2, rect.top + rect.height / 2);
        showToast(dict().toast_emblem);
      });
    }

    var audioBtn = document.getElementById("audio-toggle");
    if (audioBtn) {
      audioBtn.addEventListener("click", function () {
        playSfx("vinyl");
        if (isPlaying) stopTrack(); else startTrack(currentTrack, true);
      });
    }

    var heroAudioBtn = document.getElementById("hero-audio-cta");
    if (heroAudioBtn) {
      heroAudioBtn.addEventListener("click", function () {
        playSfx("vinyl");
        if (isPlaying) stopTrack(); else startTrack(currentTrack, true);
      });
    }

    var sel = document.getElementById("track-select");
    if (sel) {
      sel.addEventListener("change", function () {
        var idx = Number(sel.value) || 0;
        playSfx("vinyl");
        startTrack(idx, true);
      });
    }

    document.querySelectorAll(".sound-track-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        var idx = Number(b.getAttribute("data-track-idx")) || 0;
        if (isPlaying && idx === currentTrack) {
          playSfx("click");
          stopTrack();
        } else {
          playSfx("vinyl");
          startTrack(idx, true);
        }
      });
    });

    document.querySelectorAll("[data-hub-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        playSfx("click");
        applyLanguage(btn.getAttribute("data-hub-lang"), true);
      });
    });

    document.querySelectorAll(".channel-card-copy[data-copy]").forEach(function (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var val = copyBtn.getAttribute("data-copy") || "";
        var toastKey = copyBtn.getAttribute("data-toast-key") || "toast_copied";
        playSfx("reveal");
        copyTextSafe(val);
        var rect = copyBtn.getBoundingClientRect();
        if (burstFn) burstFn(rect.left + rect.width / 2, rect.top + rect.height / 2);
        copyBtn.classList.add("copied");
        showToast(dict()[toastKey] || dict().toast_copied);
        setTimeout(function () { copyBtn.classList.remove("copied"); }, 1800);
      });
    });

    document.querySelectorAll("[data-sfx]").forEach(function (el) {
      el.addEventListener("click", function () { playSfx(el.getAttribute("data-sfx")); });
    });

    window.addEventListener("languagechange", function () {
      var hasQ = false, hasSaved = false;
      try { hasQ = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
      try { hasSaved = Boolean(normalizeLang(localStorage.getItem(STORAGE_KEY))); } catch (_) {}
      if (!hasQ && !hasSaved) applyLanguage(detectLang(), false);
    });

    var reveals = document.querySelectorAll(".reveal");
    if (!reduced && typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -30px 0px" });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    if (typeof window.fetch === "function") {
      fetch("./portfolio.json", { cache: "no-cache" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (json) {
          if (!json || !Array.isArray(json.works)) return;
          var games = 0, apps = 0;
          json.works.forEach(function (w) {
            if (w.kind === "app") apps++; else games++;
          });
          worksMeta = { total: json.works.length, games: games, apps: apps };
          updateDynamicCounts();
        })
        .catch(function () {});
    }
  }

  function boot() {
    applyLanguage(detectLang(), false);
    initInteractions();
    initAtelierCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

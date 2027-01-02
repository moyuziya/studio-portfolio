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
      page_title: "墨羽AI工作室 · YU MO AI LAB — Steam / iOS 独立游戏、苹果应用与企业级 AI 原生转型",
      seal_title: "墨羽随形草书印",
      emblem_alt: "墨羽AI工作室鎏金青釉立体徽章",
      nav_studio: "关于工作室",
      nav_capabilities: "能力全图景",
      nav_works: "原创作品",
      nav_playables: "互动游乐场",
      nav_solutions: "AI 转型案例",
      nav_audio: "工坊原声",
      nav_hire: "承接转型",
      audio_off: "工坊原声 · 静音",
      audio_on: "工坊原声 · 播放中",
      hero_eyebrow: "Steam · iOS 独立游戏 × 苹果原生应用 × 企业级 AI 原生转型与系统重构",
      hero_headline: "自研 Steam / iOS 独立精品，亦承接企业级 AI 原生转型与系统重构。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）不把自己框在单一赛道——我们亲手打磨跨端独立游戏与静谧苹果原生工具，更具备承接完整「企业级 AI 原生转型与系统重构」的全栈工程能力：从业务流程再造、硬规则风控护栏、多智能体生产系统到数字员工治理台，一套交付拿结果。",
      cta_explore_works: "探索原创作品",
      cta_solutions: "AI 原生转型案例与成效",
      cta_listen_ost: "聆听工坊原声",
      cta_pause_ost: "暂停工坊原声",
      stat_works_lbl: "自研作品矩阵",
      stat_cases_lbl: "AI 原生转型域",
      stat_platforms_lbl: "实证降本区间*",
      stat_langs_lbl: "五语种原生创作",
      story_eyebrow: "ABOUT THE STUDIO · 关于墨羽AI工作室",
      story_title: "不止做游戏——一座能完成整个企业级 AI 原生转型与重构的工程工坊。",
      story_sub: "我们不追流水线快餐，也不兜售空壳 PPT。无论是面向全球玩家的 Steam / iOS 作品，还是重构企业核心运营流、法务财务风控与组织治理的 AI 原生系统，都坚持用同一套不妥协的标准落地交付。",
      plate_cn_badge: "中文官方品牌标识 · CHINESE IDENTITY",
      plate_cn_motto: "Steam / iOS 独立游戏 × 苹果原生应用 × 企业级 AI 原生转型",
      spec_scope_lbl: "业务版图",
      spec_scope_val: "Steam · iOS · macOS · 企业 AI 转型",
      spec_dna_lbl: "视觉基因",
      spec_dna_val: "曜石青釉 × 拉丝香槟金",
      plate_en_badge: "英文官方视觉展板 · GLOBAL IDENTITY",
      plate_en_caption: "拉丝香槟金与深青釉交织的立体「YM」丝带主徽章——贯穿墨羽AI工作室 Steam / iOS 游戏、苹果应用与企业 AI 原生重构交付的统一印记。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）诞生于一个纯粹的信念：AI 正为梦想插上翅膀，让小而精的团队也能把脑海里的世界与复杂系统，打磨成有温度、有手感、经得起长期实战的真成品。",
      story_p2: "我们从不给自己设限：一边持续原创 Steam 与 iOS 双端独立游戏、Swift 原生苹果应用与 macOS 效率工具；一边开放承接企业级 AI 原生转型与系统重构，把一线验证过的降本、提速、风控止损与数字员工治理能力完整带给合作企业。",
      track_games_h: "Steam & iOS 双端独立游戏",
      track_games_p: "从 1897 油画荒野卡牌生存、手绘哥特童话喜剧潜行，到会呼吸的城市外卖剧场——原生适配 iPhone / iPad 与 Steam PC / Mac / Deck，坚持良心免费试玩切片与一次买断制。",
      track_apps_h: "苹果生态原生应用 & macOS 工具",
      track_apps_p: "坚持 Swift / SwiftUI 苹果原生工艺，打造理性消费伴侣、小组件、灵动岛体验以及轻量桌面 AI 悬浮伴侣，核心好用、零广告追踪。",
      track_ai_h: "企业级 AI 原生转型与系统重构",
      track_ai_p: "面向企业承接全链路 AI 原生改造：重构招聘操作系统、法务合同与财务审批风控、供应链智能派单核算、连锁门店运营副驾及数字员工治理作战台，帮企业真金白银省成本、提时效、堵损失。",
      track_lab_h: "五语种旗舰官网与开放实验日志",
      track_lab_p: "提供博物馆级 5 语种产品官网、第一方无 Cookie 统计与增长基建，并在 YouTube、B站、小红书、TikTok 与 GitHub 持续公开创作幕后与开源工具。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 工作室能力全图景",
      pano_title: "我们能设计、架构并亲手交付的全部能力版图",
      pano_sub: "把独立游戏的交互手感与一线企业级 AI 原生重构能力深度揉在一起——让消费产品让人爱不释手，让企业系统真正替老板省成本、提时效、守底线。",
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
      cap3_tag: "核心承接 · 企业级 AI 原生转型",
      cap3_h: "企业级 AI 原生转型与全链路系统重构",
      cap3_p: "从底层流程、硬规则防线、数据结构、多智能体协同到数字员工治理台整体重构企业操作系统——真正实现降本、提速与 100% 全量风控预审。",
      cap3_b1: "招聘 / 供应链 / 法务财务 / 门店运营四大核心业务流 AI 原生再造",
      cap3_b2: "确定性硬规则 0-Token 前置 + 预算池刚性防线 + 人工终审门禁",
      cap3_b3: "企业级数字员工上岗管控、实时 BI 联调驾驶舱与完整源码自主归属",
      cap4_tag: "Web · 5 语种 · Growth",
      cap4_h: "博物馆级五语种官网与增长工程",
      cap4_p: "为游戏、独立软件与出海品牌定制过目难忘的官方独立站：中英日韩繁原生母语撰稿、沉浸式动效、无 Cookie 边缘统计与转化归因闭环。",
      cap4_b1: "简中 / 英 / 韩 / 日 / 繁中五语原生文案，零生硬机翻",
      cap4_b2: "电脑与手机双端独立排版、媒体素材包与互动声景",
      cap4_b3: "Cloudflare Worker + D1 第一方统计与全局营销指挥舱",
      ds1_h: "业务诊断与流程再造",
      ds1_p: "先拆清人力黑洞、风控漏点与成本大头，快速出可交互原型",
      ds2_h: "硬规则防线与 AI 架构",
      ds2_p: "把确定性规则下沉前置，兼顾高准确率、零幻觉与极低算力成本",
      ds3_h: "全链压测与灰度上岗",
      ds3_p: "真业务场景实盘压测，配置分权隔离、审计日志与一键熔断",
      ds4_h: "源码归属与组织赋能",
      ds4_p: "完整代码仓库与 SOP 手册全部归企业自主可控，零厂商锁定",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大创作准则",
      craft_title: "每一款作品与转型项目背后的硬标准",
      craft_sub: "无论是 341 张油画卡牌构筑、3 秒算清工时的水彩沙漏，还是每天跑真实单据的企业 AI 重构系统，都守住同一条不妥协的底线。",
      p1_h: "零套壳手工视觉",
      p1_p: "拒绝系统默认图标、Emoji 糊弄与廉价 AI 塑料感；每款游戏、应用与业务驾驶舱都建立一眼辨识的清晰界面语言。",
      p2_h: "会呼吸的声景与手感",
      p2_p: "为作品量身配置多首原声音乐、昼夜电台、黑胶氛围与细腻触感音效，让每一次点击都有真实的物理回响。",
      p3_h: "五语种独立创作",
      p3_p: "简中、英文、韩文、日文、繁中全部按各母语年轻语感分别撰稿，拒绝生硬机翻与繁简机转，做到自然说人话。",
      p4_h: "真双端原生适配",
      p4_p: "手机拇指热区、灵动岛安全区与桌面键鼠/手柄界面各自独立排布，绝不拿移动端界面简单拉伸敷衍大屏。",
      p5_h: "克制可靠与保密底线",
      p5_p: "消费产品坚持零广告零抽卡；企业转型项目坚持硬规则兜底、严格脱敏保密协议与全过程可核查交付。",
      p6_h: "全站动态作品同步",
      p6_p: "新作只需在墨羽中央注册表登记一次，全工作室所有官网的双层交替走马灯即自动同步登场，信息永远精准统一。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽原创作品陈列馆",
      works_heading: "同一座工坊雕琢的 Steam / iOS 游戏与苹果应用",
      works_pill_games: "{g} 款双端独立游戏",
      works_pill_apps: "{a} 款苹果原生应用",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 每日原创互动小游戏大厅",
      play_title: "点开即玩的 60 秒指尖游乐场——每日上新、节庆限定",
      play_desc: "除了大型 Steam / iOS 独立游戏与苹果原生应用，墨羽AI工作室每天持续打造零下载、1秒上手的轻互动网页小游戏，同步上线抖音、小红书、B站与全球网页试玩大厅。自带真实音效、随机关卡池与可晒图成绩单。",
      play_tag1: "免下载点开即玩",
      play_tag2: "每日更新 · 节庆自动轮换",
      play_cta_primary: "进入免费互动试玩大厅",
      play_cta_featured: "立即试玩最新《热歌秒弹琴》",
      play_live_heading: "在线互动小游戏列表 · 与游乐场实时同步",
      play_live_count: "{n} 款在线即玩",
      play_card_cta: "点开即玩 →",
      sol_eyebrow: "ENTERPRISE AI-NATIVE TRANSFORMATION · 企业级 AI 原生转型与系统重构",
      sol_title: "承接完整企业级 AI 原生转型——六大核心改造实景与量化成果",
      sol_sub: "我们能主导完成整个企业级的 AI 原生转型与业务系统重构：覆盖人才招聘、供应链调度结算、法务合同与财务审批风控、渠道门店运营、数字员工治理与出海增长。下方为真实落地架构的脱敏实景界面（客户与敏感字段已按 NDA 局部模糊），并附各维度可量化改造成效。",
      sol_view_all: "体验 60 模块剧场与 6 大实景图解",
      imp1_k: "综合成本节省",
      imp1_v: "50%–85%+",
      imp1_s: "替代高价外部 SaaS + 释放 60%–80% 机械工时 + 确定性前置压降算力消耗",
      imp2_k: "处理时效提速",
      imp2_v: "5×–30×",
      imp2_s: "合同审阅、财务预审、月结核算与经营复盘从天级/小时级压缩至分钟级/秒级",
      imp3_k: "准确率与风控止损",
      imp3_v: "100% 全量预审",
      imp3_s: "告别 10% 人工抽检盲区，自动拦住超预算、错付漏件、重复申报与高危合同条款",
      imp4_k: "治理安全与归属",
      imp4_v: "全栈自主可控",
      imp4_s: "数字员工分权上岗、全链路留痕与一键熔断，完整源码归企业，零供应商绑定",
      shot_nda_badge: "脱敏架构界面",
      shot_live_badge: "真实运行实拍",
      c1_img_alt: "AI 原生全链路招聘操作系统脱敏实景界面",
      c2_img_alt: "多岗位智能派单与价值核算指挥塔脱敏实景界面",
      c3_img_alt: "法务合同巡检与财务审批 AI 风控核查中台脱敏实景界面",
      c4_img_alt: "渠道与合作门店 AI 运营副驾脱敏实景界面",
      c5_img_alt: "企业数字员工治理台与高管全景 OKR 作战室脱敏实景界面",
      c6_img_alt: "全局自动化营销中枢与原生 macOS AI 悬浮伴侣实拍图",
      c1_badge: "转型 01",
      c2_badge: "转型 02",
      c3_badge: "转型 03",
      c4_badge: "转型 04",
      c5_badge: "转型 05",
      c6_badge: "转型 06",
      c1_sector: "人力与招聘 AI 原生重构 · 多门店",
      c1_h: "AI 原生全链路招聘操作系统",
      c1_p: "从风险背调、编制审批、AI 简历评分到异步初面与入职漏斗全链重构，94% 硬性筛选零 Token 前置拦截。",
      c1_m1: "综合降本 82%+",
      c1_m2: "到岗 24天→9.4天",
      c1_m3: "HR 减负 -78%",
      c1_pill: "规则前置 · 招聘漏斗驾驶舱",
      c2_sector: "供应链调度与核算重构 · 中心枢纽",
      c2_h: "多岗位智能派单与价值核算指挥塔",
      c2_p: "跨 6 岗位实时负载均衡派单、SLA 提前 35 分钟预警与 T+0 透明价值结算账本，彻底终结口头派活与月底核薪扯皮。",
      c2_m1: "月结 3天→5分钟",
      c2_m2: "准时率 98.4%",
      c2_m3: "结算误差 <0.1%",
      c2_pill: "智能派单 · T+0 价值账本",
      c3_sector: "法务合同 × 财务审批风控重构",
      c3_h: "法务合同巡检与财务审批 AI 风控中台",
      c3_p: "三阶段合同红线扫描、付款合同交叉稽核、差旅里程预审与共享预算池刚性卡控，把 10% 抽检升级为 100% 全量自动把关。",
      c3_m1: "单据 14秒预审",
      c3_m2: "100% 全量预审",
      c3_m3: "预算池硬锁",
      c3_pill: "合同红线 · 预算池硬防线",
      c4_sector: "连锁渠道与门店运营 AI 重构",
      c4_h: "合作门店 AI 运营副驾与智能补货引擎",
      c4_p: "汇聚多门店经营雷达，提前 48 小时预警畅销品断货与慢动积压，自动起草补货单、巡检服务合规并 30 秒产出经营简报。",
      c4_m1: "人效承载 3.2×",
      c4_m2: "断货压降 -46%",
      c4_m3: "简报 2h→30s",
      c4_pill: "智能补货 · 合规守护台",
      c5_sector: "组织治理 × 数字员工与高管作战台",
      c5_h: "企业数字员工治理台与全景 OKR 驾驶舱",
      c5_p: "建立数字员工上岗审批、最小权限沙箱、月度熔断与全景 OKR × 实时 BI 作战室，告别手工拼 PPT 与越权失控风险。",
      c5_m1: "备会耗时 -85%",
      c5_m2: "18席分权受控",
      c5_m3: "越权事故 0 次",
      c5_pill: "数字员工治理 · 实时 BI",
      c6_sector: "出海增长自主化 & 原生桌面 AI 工具",
      c6_h: "全局自动化营销中枢 & macOS AI 悬浮伴侣",
      c6_p: "自研无 Cookie 边缘统计、18 平台合规字数守门、外联自动化指挥舱，以及已在 GitHub 开源的原生 macOS 桌面 AI 悬浮伴侣。",
      c6_m1: "近零云成本",
      c6_m2: "18平台合规守门",
      c6_m3: "GitHub 开源可验",
      c6_pill: "边缘统计 · 原生桌面伴侣",
      case_detail: "看大图 & 四维成效 →",
      cb_badge: "承接企业级 AI 原生转型 · 商业项目合作",
      cb_title: "需要整套企业级 AI 原生转型、核心业务系统重构、苹果原生应用或 Steam / iOS 作品？",
      cb_nda: "严格保密承诺（NDA）：以上界面均为经彻底去客户化与敏感字段模糊处理的实景架构展示；*量化成效基于真实落地项目区间，具体收益依企业规模与基线评估。",
      cb_cta_primary: "1 分钟填写转型/定制需求",
      cb_cta_secondary: "进入完整转型案例专馆",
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
      page_title: "YU MO AI LAB · 墨羽AI工作室 — Steam & iOS Games, Apple Apps & Enterprise AI-Native Transformation",
      seal_title: "YU MO Ink Seal",
      emblem_alt: "YU MO AI LAB Brushed-Gold Emblem",
      nav_studio: "Studio",
      nav_capabilities: "Capabilities",
      nav_works: "Works",
      nav_playables: "Playables",
      nav_solutions: "AI Transformation",
      nav_audio: "OST",
      nav_hire: "Transform",
      audio_off: "Sound Off",
      audio_on: "Playing OST",
      hero_eyebrow: "Steam & iOS Games · Apple-Native Apps · Enterprise AI-Native Transformation",
      hero_headline: "Original Steam & iOS Worlds — Plus Full Enterprise AI-Native Transformation.",
      hero_lead: "YU MO AI LAB refuses to stay boxed into one lane: we craft original Steam & iOS indie games and Apple-native tools, and lead full enterprise AI-native transformations—refactoring core business workflows, deterministic risk guardrails, multi-agent systems, and digital-employee governance end to end.",
      cta_explore_works: "Explore Original Works",
      cta_solutions: "AI Transformation Cases & ROI",
      cta_listen_ost: "Play Studio Soundscape",
      cta_pause_ost: "Pause Soundscape",
      stat_works_lbl: "Original Titles",
      stat_cases_lbl: "AI Transformation Domains",
      stat_platforms_lbl: "Benchmark Cost Cut*",
      stat_langs_lbl: "Authored Locales",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "Not Just Games — An Engineering Atelier Built for Full Enterprise AI-Native Refactoring.",
      story_sub: "We skip disposable templates and slideware. Whether shipping an original Steam & iOS world or refactoring an entire enterprise's HR, finance, legal, supply chain, and executive governance onto AI-native systems, every build clears the exact same craft bar.",
      plate_cn_badge: "OFFICIAL CHINESE IDENTITY · 中文标识",
      plate_cn_motto: "Steam & iOS Games × Apple-Native Apps × Enterprise AI Transformation",
      spec_scope_lbl: "Scope",
      spec_scope_val: "Steam · iOS · macOS · AI Transformation",
      spec_dna_lbl: "Palette",
      spec_dna_val: "Obsidian Teal × Brushed Gold",
      plate_en_badge: "OFFICIAL GLOBAL IDENTITY · 英文主视觉",
      plate_en_caption: "Our sculptural brushed-gold & deep-teal YM ribbon—the shared studio mark across Steam & iOS titles, Apple tools, and enterprise AI-native refactoring deliveries.",
      story_p1: "YU MO AI LAB (墨羽AI工作室) was born from a heartfelt belief: AI gives wings to creative dreams, empowering a focused independent studio to turn ambitious ideas into soulful, reliable products worth sharing everywhere.",
      story_p2: "We never limit what our atelier can build. Alongside our own Steam & iOS games and Swift/SwiftUI tools, we partner directly with executives and operational teams to execute complete enterprise AI-native transformations with measurable cost savings, speedups, and loss prevention.",
      track_games_h: "Steam & iOS Indie Games",
      track_games_p: "Oil-painted frontier card builders, hand-inked gothic comedy stealth, and living cozy worlds—crafted natively for iPhone, iPad, and Steam PC/Mac/Deck with original scores and fair one-time buyouts.",
      track_apps_h: "Apple-Native Apps & macOS Tools",
      track_apps_p: "Built natively in Swift & SwiftUI for iPhone, iPad, and macOS—from mindful-spending companions and widgets to lightweight floating macOS AI HUDs with zero tracking.",
      track_ai_h: "Enterprise AI-Native Transformation & Refactoring",
      track_ai_p: "End-to-end corporate AI refactoring: recruiting OS, legal contract & finance risk auditing, warehouse dispatch & settlement towers, partner retail co-pilots, and digital-employee governance war rooms.",
      track_lab_h: "5-Locale Brand Craft & Open Lab",
      track_lab_p: "Museum-grade 5-language product websites, cookie-free analytics, open-source macOS tools, and transparent devlogs across YouTube, Bilibili, RedNote, TikTok, and GitHub.",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · STUDIO SCOPE",
      pano_title: "Everything We Design, Architect, and Ship End-to-End.",
      pano_sub: "Pairing game-studio visual craft with production enterprise AI-native refactoring—so consumer worlds feel unforgettable and business systems deliver real savings, speed, and zero-leakage control.",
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
      cap3_tag: "Core Practice · Enterprise AI Refactor",
      cap3_h: "Enterprise AI-Native Transformation & System Refactoring",
      cap3_p: "Never bolt-on chatbot toys—we redesign legacy enterprise workflows from the ground up with deterministic zero-token rules, hard risk guardrails, multi-agent systems, and full executive visibility.",
      cap3_b1: "Full workflow refactoring across HR, Legal/Finance, Supply Chain & Retail",
      cap3_b2: "Rule-first zero-token pre-filtering, budget-pool locks & human sign-off gates",
      cap3_b3: "Digital-employee onboarding, kill-switches, live BI sync & 100% ownable source",
      cap4_tag: "Web · 5-Locale · Growth",
      cap4_h: "Flagship Websites & Growth Engines",
      cap4_p: "Editorial-grade 5-language product sites, interactive case galleries, Cloudflare Worker + D1 cookie-free telemetry, and automated multi-platform growth hubs.",
      cap4_b1: "5 natively authored locales (EN / CN / KO / JA / TW) with zero MT",
      cap4_b2: "Dual desktop & mobile UX, press kits & opt-in audio lounges",
      cap4_b3: "First-party edge telemetry & attributed conversion funnels",
      ds1_h: "Workflow Audit & Rapid Proof",
      ds1_p: "Expose real cost sinks and risk blind spots; validate an interactive proof fast",
      ds2_h: "Guardrails & AI Architecture",
      ds2_p: "Push deterministic checks ahead of LLMs for high accuracy and ultra-low token burn",
      ds3_h: "Production Stress & Staged Rollout",
      ds3_p: "Harden roles, edge cases, audit trails & instant kill-switches on real operations",
      ds4_h: "100% Ownable Handover",
      ds4_p: "Clean source code, SOP runbooks & zero vendor lock-in for your internal team",
      craft_eyebrow: "ATELIER DISCIPLINE · HOW WE BUILD",
      craft_title: "Six Standards Behind Every Release & Transformation",
      craft_sub: "Whether a 341-card frontier world, a 3-second hourglass companion, or a full enterprise AI transformation, every project clears the exact same craft bar.",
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
      play_eyebrow: "DAILY INSTANT PLAYABLES · ZERO-DOWNLOAD ARCADE",
      play_title: "Free 60-Second Micro-Games — Play Instantly in Your Browser",
      play_desc: "Beyond our flagship Steam/iOS titles and Apple apps, YU MO AI LAB ships handcrafted daily HTML5 micro-games across Douyin, Xiaohongshu, Bilibili, TikTok & Web — featuring tactile procedural audio, randomized festive pools, and instant shareable receipts.",
      play_tag1: "Zero Downloads · Instant Play",
      play_tag2: "Daily Drops · Seasonal Editions",
      play_cta_primary: "Enter Playables Arcade",
      play_cta_featured: "Play Latest: Viral Piano Rush",
      play_live_heading: "LIVE INSTANT PLAYABLES · AUTO-SYNCED",
      play_live_count: "{n} Playables Live",
      play_card_cta: "Play Now →",
      sol_eyebrow: "ENTERPRISE AI-NATIVE TRANSFORMATION · PROVEN REFACTORING CASES",
      sol_title: "Full Enterprise AI-Native Transformation — Real Interfaces, Quantified Impact.",
      sol_sub: "We architect and ship end-to-end corporate AI-native transformations across talent, supply chain, legal & finance compliance, retail channels, and executive governance. Every UI capture below is an NDA-redacted architectural interface protecting client identity while showcasing real system depth and multi-dimensional ROI.",
      sol_view_all: "Explore 60 Modules, 6 Theaters & ROI",
      imp1_k: "Cost Reduction",
      imp1_v: "50%–85%+",
      imp1_s: "Replace expensive SaaS + free 60%–80% manual effort + rule-first token savings",
      imp2_k: "Cycle Compression",
      imp2_v: "5×–30×",
      imp2_s: "Compress contract reviews, shift settlements & executive prep from days to minutes",
      imp3_k: "Accuracy & Loss Prevention",
      imp3_v: "100% Pre-Audit",
      imp3_s: "Upgrade 10% spot checks to 100% full scan—blocking over-budget & risky clauses",
      imp4_k: "Governance & Ownership",
      imp4_v: "100% Ownable",
      imp4_s: "Scoped digital employees, kill-switches, audit logs & full source without lock-in",
      shot_nda_badge: "NDA-Redacted UI",
      shot_live_badge: "Live Running UI",
      c1_img_alt: "AI-Native Recruiting Operating System NDA-redacted interface capture",
      c2_img_alt: "Multi-Role Dispatch and Value Accounting Command Tower NDA-redacted interface capture",
      c3_img_alt: "Legal Contract Review and Finance Approval AI Guard NDA-redacted interface capture",
      c4_img_alt: "Partner Store AI Co-Pilot and Smart Replenishment Platform NDA-redacted interface capture",
      c5_img_alt: "Digital-Employee Governance and Panoramic OKR Cockpit NDA-redacted interface capture",
      c6_img_alt: "Autonomous Growth Command Center and Native macOS AI HUD real capture",
      c1_badge: "CASE 01",
      c2_badge: "CASE 02",
      c3_badge: "CASE 03",
      c4_badge: "CASE 04",
      c5_badge: "CASE 05",
      c6_badge: "CASE 06",
      c1_sector: "HR & Talent Refactor · Multi-Branch",
      c1_h: "AI-Native Recruiting Operating System",
      c1_p: "Refactors multi-store hiring end to end with 94% rule-first zero-token filtering, AI candidate scoring, async interviews, and bottleneck alerts.",
      c1_m1: "Cost -82%+",
      c1_m2: "24d → 9.4d Hire",
      c1_m3: "-78% Manual Ops",
      c1_pill: "Rule-First · Funnel Cockpit",
      c2_sector: "Supply Chain Refactor · Central Hub",
      c2_h: "Multi-Role Dispatch & Value Accounting Tower",
      c2_p: "Dynamic task routing across 6 fulfillment roles with 35-minute early SLA alerts and T+0 transparent workload-to-payout settlement ledgers.",
      c2_m1: "3d → 5m Tally",
      c2_m2: "98.4% On-Time",
      c2_m3: "<0.1% Error Rate",
      c2_pill: "Smart Dispatch · T+0 Ledger",
      c3_sector: "Legal & Finance Risk Refactor",
      c3_h: "Legal Contract, Expense & Approval AI Guard",
      c3_p: "Combines 3-stage redline contract review, payment-to-contract cross-checks, mileage audits, and hard shared budget pools before sign-off.",
      c3_m1: "14s Pre-Audit",
      c3_m2: "100% Pre-Audit",
      c3_m3: "Hard Quota Lock",
      c3_pill: "Redline Audit · Quota Guard",
      c4_sector: "Retail & Channel Ops Refactor",
      c4_h: "Partner Store AI Co-Pilot & Smart Ordering",
      c4_p: "Multi-store health radar predicting stockouts 48 hours early, drafting replenishment orders, patrolling compliance, and generating 30-second briefings.",
      c4_m1: "3.2× Store Capacity",
      c4_m2: "-46% Stockouts",
      c4_m3: "2h → 30s Briefs",
      c4_pill: "Assisted Ordering · Patrol",
      c5_sector: "AI Governance & Executive War Room",
      c5_h: "Digital-Employee Governance & Live OKR Cockpit",
      c5_p: "Combines RBAC digital-employee onboarding, monthly cost caps, kill-switches, and live BI-synced OKR reviews with zero manual slide decks.",
      c5_m1: "-85% Prep Time",
      c5_m2: "RBAC + Kill-Switch",
      c5_m3: "0 Unauth Writes",
      c5_pill: "Agent Governance · Live BI",
      c6_sector: "Growth Automation & Desktop AI",
      c6_h: "Autonomous Growth Hub & macOS AI HUD",
      c6_p: "Cookie-free Cloudflare edge telemetry, 18-platform compliance gates, and native macOS floating AI companions open-sourced on GitHub.",
      c6_m1: "~$0 Cloud Ops",
      c6_m2: "18-Platform Guard",
      c6_m3: "Open Source",
      c6_pill: "Edge Analytics · Native HUD",
      case_detail: "Zoom UI & 4D ROI →",
      cb_badge: "Enterprise AI-Native Transformation · Commissions Open",
      cb_title: "Ready for full enterprise AI-native refactoring, a live cockpit, Apple app, or Steam/iOS build?",
      cb_nda: "Strict NDA protection by default: all enterprise screens are client-redacted architectural UI captures with selective privacy blurring; *outcome ranges reflect anonymized real-deployment benchmarks.",
      cb_cta_primary: "Start a Transformation Brief",
      cb_cta_secondary: "Explore Full Case Dossiers",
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
      page_title: "YU MO AI LAB · 모우 AI 스튜디오 — Steam·iOS 게임, Apple 앱 & 기업 AI 네이티브 전환",
      seal_title: "모우 스튜디오 낙관 인장",
      emblem_alt: "YU MO AI LAB 입체 골드 엠블럼",
      nav_studio: "스튜디오",
      nav_capabilities: "역량 맵",
      nav_works: "오리지널 작품",
      nav_playables: "미니게임",
      nav_solutions: "AI 전환 사례",
      nav_audio: "OST",
      nav_hire: "전환 의뢰",
      audio_off: "사운드 꺼짐",
      audio_on: "OST 재생 중",
      hero_eyebrow: "Steam·iOS 인디 게임 × Apple 네이티브 앱 × 기업급 AI 네이티브 전환·시스템 재구축",
      hero_headline: "직접 빚는 Steam·iOS 인디 세계, 그리고 기업급 AI 네이티브 전면 전환·재구축.",
      hero_lead: "YU MO AI LAB(墨羽AI工作室)은 한 분야에 갇히지 않습니다. Steam·iOS 인디 게임과 Apple 네이티브 앱 제작은 물론, 기업의 핵심 업무 흐름·리스크 가드레일·멀티 에이전트·디지털 직원 거버넌스까지 통째로 재설계하는 기업급 AI 네이티브 전환을 직접 수행합니다.",
      cta_explore_works: "오리지널 작품 보기",
      cta_solutions: "AI 전환 사례 & 성과",
      cta_listen_ost: "공방 OST 듣기",
      cta_pause_ost: "OST 일시정지",
      stat_works_lbl: "오리지널 작품",
      stat_cases_lbl: "AI 전환 핵심 영역",
      stat_platforms_lbl: "실증 비용 절감*",
      stat_langs_lbl: "5개국어 현지 창작",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "게임 그 이상 — 기업급 AI 네이티브 전환과 전면 재구축을 완수하는 엔지니어링 공방.",
      story_sub: "형식적인 데모나 슬라이드는 만들지 않습니다. 글로벌 Steam·iOS 작품부터 채용·법무·재무·물류·경영 거버넌스를 통째로 바꾸는 기업 AI 전환까지 동일한 기준으로 완수합니다.",
      plate_cn_badge: "중문 공식 브랜드 로고 · CHINESE IDENTITY",
      plate_cn_motto: "Steam·iOS 인디 게임 × Apple 네이티브 앱 × 기업 AI 네이티브 전환",
      spec_scope_lbl: "영역",
      spec_scope_val: "Steam · iOS · macOS · 기업 AI 전환",
      spec_dna_lbl: "컬러",
      spec_dna_val: "옵시디언 틸 × 브러시드 골드",
      plate_en_badge: "글로벌 공식 비주얼 · GLOBAL IDENTITY",
      plate_en_caption: "브러시드 샴페인 골드와 깊은 청록 에나멜이 교차하는 입체 YM 리본—Steam·iOS 게임, Apple 앱, 기업 AI 네이티브 전환 납품을 잇는 스튜디오 인장입니다.",
      story_p1: "YU MO AI LAB(墨羽AI工作室)은 순수한 믿음에서 출발했습니다. AI가 꿈에 날개를 달아 주는 시대, 소수 정예 스튜디오도 마음속 아이디어와 시스템을 따뜻하고 견고한 진짜 제품으로 완성할 수 있다고 믿습니다.",
      story_p2: "스스로 한계를 긋지 않습니다. Steam·iOS 게임과 Swift 네이티브 도구 제작은 물론, 비용 절감·처리 속도 단축·리스크 손실 차단을 수치로 입증하는 기업급 AI 네이티브 전환 프로젝트를 직접 설계·구축합니다.",
      track_games_h: "Steam & iOS 크로스플랫폼 인디 게임",
      track_games_p: "유화풍 서부 카드 생존, 손그림 고딕 코미디 잠입, 감성 가상 배달 극장까지—iPhone·iPad와 Steam PC·Mac·Deck 환경에 맞춰 정직한 1회 구매로 선보입니다.",
      track_apps_h: "Apple 네이티브 앱 & macOS 도구",
      track_apps_p: "Swift·SwiftUI로 빚어낸 iPhone·iPad·macOS 네이티브 도구. 소비 쿨다운 앱부터 가벼운 데스크톱 AI HUD까지 광고·추적 없이 만듭니다.",
      track_ai_h: "기업급 AI 네이티브 전환 & 시스템 전면 재구축",
      track_ai_p: "단순 챗봇이 아닌 전사 프로세스 재설계: AI 채용 OS, 법무 계약·재무 결재 감사, 물류 배차·정산 타워, 가맹점 AI 코파일럿 및 디지털 직원 거버넌스 콕핏을 일괄 구축합니다.",
      track_lab_h: "5개국어 플래그십 웹사이트 & 오픈 랩",
      track_lab_p: "5개국어 공식 사이트, 쿠키리스 엣지 분석, macOS 오픈소스 툴과 제작 로그를 YouTube·Bilibili·샤오홍슈·TikTok·GitHub에 공유합니다.",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 스튜디오 전체 역량",
      pano_title: "설계부터 아키텍처, 실제 출시까지 직접 책임지는 4대 역량",
      pano_sub: "게임 스튜디오의 미적 감각과 기업급 AI 네이티브 전환 역량을 결합해, 소비자는 반하고 기업은 실제 비용 절감과 손실 방지 효과를 얻습니다.",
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
      cap3_tag: "핵심 수주 · 기업급 AI 전환",
      cap3_h: "기업급 AI 네이티브 전환 & 시스템 전면 재구축",
      cap3_p: "기존 업무에 챗봇만 덧붙이지 않고, 확정 규칙 가드레일·데이터 파이프라인·멀티 에이전트·디지털 직원 거버넌스까지 기업 운영체제를 근본부터 재구축합니다.",
      cap3_b1: "채용·물류·법무/재무·가맹 운영 등 핵심 업무 전 영역 AI 재설계",
      cap3_b2: "0-토큰 규칙 사전 필터링, 공유 예산 한도 잠금 & 사람 최종 승인 게이트",
      cap3_b3: "디지털 직원 권한·킬스위치 통제, 실시간 BI 콕핏 및 100% 자체 소스 귀속",
      cap4_tag: "Web · 5개국어 · Growth",
      cap4_h: "5개국어 플래그십 웹사이트 & 그로스 엔진",
      cap4_p: "게임·앱·글로벌 브랜드를 위한 에디토리얼급 다국어 공식 사이트, Cloudflare 기반 쿠키리스 통계 및 자동화 그로스 허브를 구축합니다.",
      cap4_b1: "기계 번역 없는 5개국어(한·영·일·간체·번체) 현지 창작",
      cap4_b2: "데스크톱·모바일 맞춤 UX, 프레스킷 및 사운드 라운지",
      cap4_b3: "퍼스트파티 엣지 애널리틱스 및 전환 어트리뷰션 설계",
      ds1_h: "업무 진단 & 빠른 실증",
      ds1_p: "비용 누수와 리스크 사각지대를 먼저 짚고 실행형 프로토타입 검증",
      ds2_h: "규칙 가드레일 & AI 설계",
      ds2_p: "확정 규칙을 LLM 앞에 배치해 높은 정확도와 초저비용 달성",
      ds3_h: "실전 압박 검증 & 단계 도입",
      ds3_p: "권한 격리·감사 로그·원클릭 킬스위치까지 현업 환경에서 완전 검증",
      ds4_h: "100% 소스 귀속 & 자립 운영",
      ds4_p: "벤더 종속 없이 사내 팀이 직접 운용 가능한 코드와 SOP 인수인계",
      craft_eyebrow: "ATELIER DISCIPLINE · 6가지 제작 원칙",
      craft_title: "모든 자체 작품과 기업 전환 프로젝트 뒤에 놓인 6가지 기준",
      craft_sub: "341장의 카드 세계든 3초 모래시계 앱이든, 매일 실무를 돌리는 기업 AI 전환 시스템이든 동일한 품질 기준을 지킵니다.",
      p1_h: "템플릿 없는 독자 디자인",
      p1_p: "기본 아이콘이나 뻔한 템플릿을 배제하고, 게임·앱·비즈니스 콘솔 모두 한눈에 읽히는 고유 비주얼을 설계합니다.",
      p2_h: "살아 숨 쉬는 사운드와 손맛",
      p2_p: "직접 구성한 멀티 트랙 OST, 시간대별 Lo-Fi 라디오, 바이닐 질감과 섬세한 효과음으로 클릭마다 생동감을 더합니다.",
      p3_h: "5개국어 독립 현지화",
      p3_p: "한국어, 영어, 일본어, 중국어 간체·번체 모두 번역투 없는 자연스럽고 생생한 현지 표현으로 직접 다듬습니다.",
      p4_h: "모바일·데스크톱 맞춤 설계",
      p4_p: "폰의 엄지 동선·다이나믹 아일랜드와 PC 마우스·컨트롤러 UI를 각각 별도로 설계합니다.",
      p5_h: "신뢰성·정직함·철저한 비밀유지",
      p5_p: "자체 작품은 광고·가챠 제로, 기업 전환 프로젝트는 결정론적 가드레일과 엄격한 NDA 비밀유지를 기본으로 지킵니다.",
      p6_h: "중앙 실시간 포트폴리오 연동",
      p6_p: "새 작품이 공식 등록되면 스튜디오 모든 사이트의 양방향 마키에 자동으로 함께 소개됩니다.",
      works_kicker: "LIVE STUDIO CATALOG · 오리지널 작품관",
      works_heading: "직접 빚어낸 Steam·iOS 게임과 Apple 네이티브 앱",
      works_pill_games: "인디 게임 {g}종",
      works_pill_apps: "Apple 네이티브 앱 {a}종",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 일일 즉석 미니게임 아케이드",
      play_title: "설치 없이 바로 즐기는 60초 브라우저 미니게임",
      play_desc: "대형 Steam·iOS 타이틀 외에도 YU MO AI LAB은 매일 가볍고 중독성 있는 웹 미니게임을 제작해 무료 아케이드로 공개합니다. 촉각 사운드, 시즌 한정 랜덤 풀, 공유 가능한 결과 영수증까지 브라우저에서 바로 즐겨보세요.",
      play_tag1: "설치 제로 · 즉시 플레이",
      play_tag2: "매일 신작 · 시즌 자동 교체",
      play_cta_primary: "무료 미니게임 아케이드 입장",
      play_cta_featured: "최신작 Viral Piano Rush 플레이",
      play_live_heading: "실시간 브라우저 미니게임 · 자동 동기화",
      play_live_count: "{n}종 바로 플레이",
      play_card_cta: "바로 플레이 →",
      sol_eyebrow: "ENTERPRISE AI-NATIVE TRANSFORMATION · 기업급 AI 네이티브 전환 사례",
      sol_title: "기업급 AI 네이티브 전면 전환 — 실화면 증거와 다차원 성과",
      sol_sub: "채용·물류 정산·법무 계약 및 재무 결재 감사·가맹 운영·디지털 직원 거버넌스까지 기업 핵심 영역을 통째로 AI 네이티브로 재구축합니다. 아래 화면은 고객사 민감 항목만 NDA 기준에 맞춰 부분 블러 처리한 실전 UI와 정량 성과입니다.",
      sol_view_all: "60 모듈 · 6 라이브 극장 & ROI 보기",
      imp1_k: "종합 비용 절감",
      imp1_v: "50%–85%+",
      imp1_s: "고가 SaaS 대체 + 반복 업무 60~80% 해소 + 규칙 사전 차단으로 토큰 비용 최소화",
      imp2_k: "업무 속도 단축",
      imp2_v: "5×–30×",
      imp2_s: "계약 검토·정산·경영 회고를 며칠·수시간 단위에서 분·초 단위로 압축",
      imp3_k: "정확도 & 손실 예방",
      imp3_v: "100% 전수 사전감사",
      imp3_s: "10% 표본 검사를 100% 전수 사전감사로 전환해 예산 초과·중복 청구·독소 조항 방지",
      imp4_k: "거버넌스 & 자립 소유",
      imp4_v: "100% 자체 소스",
      imp4_s: "디지털 직원 권한 격리·감사 로그·즉시 킬스위치 및 종속 없는 코드 인수인계",
      shot_nda_badge: "비식별 실화면",
      shot_live_badge: "실시간 가동 화면",
      c1_img_alt: "AI 네이티브 채용 운영체제 비식별 실화면 캡처",
      c2_img_alt: "다직군 스마트 배차 및 가치 정산 커맨드 타워 비식별 실화면 캡처",
      c3_img_alt: "법무 계약·재무 결재 AI 리스크 감사 허브 비식별 실화면 캡처",
      c4_img_alt: "파트너 매장 AI 코파일럿 및 스마트 발주 플랫폼 비식별 실화면 캡처",
      c5_img_alt: "디지털 직원 거버넌스 및 전사 OKR 콕핏 비식별 실화면 캡처",
      c6_img_alt: "자율 그로스 커맨드 허브 및 네이티브 macOS AI HUD 실제 캡처",
      c1_badge: "전환 01",
      c2_badge: "전환 02",
      c3_badge: "전환 03",
      c4_badge: "전환 04",
      c5_badge: "전환 05",
      c6_badge: "전환 06",
      c1_sector: "인사·채용 AI 전환 · 다점포",
      c1_h: "AI 네이티브 풀체인 채용 운영체제",
      c1_p: "94% 0-토큰 규칙 사전 필터링, AI 서류 평가, 비동기 1차 면접과 병목 경보로 채용 전 과정을 하나로 재구축했습니다.",
      c1_m1: "비용 -82%+",
      c1_m2: "채용 24일→9.4일",
      c1_m3: "단순업무 -78%",
      c1_pill: "규칙 선행 · 채용 콕핏",
      c2_sector: "물류 배차·정산 전환 · 중앙 허브",
      c2_h: "다직군 스마트 배차 & 가치 정산 타워",
      c2_p: "6개 현장 직군의 실시간 부하 균형 배차, 35분 사전 SLA 경보와 T+0 투명 성과 정산 원장을 통합 구현했습니다.",
      c2_m1: "정산 3일→5분",
      c2_m2: "정시율 98.4%",
      c2_m3: "오차율 <0.1%",
      c2_pill: "실시간 배차 · T+0 정산",
      c3_sector: "법무 계약 × 재무 결재 리스크 전환",
      c3_h: "법무 계약·경비·결재 AI 리스크 감사 허브",
      c3_p: "3단계 계약 독소조항 레드라인 검토, 지급-계약 교차 대조, 마일리지 감사와 공유 예산 풀 차단을 전수 자동화했습니다.",
      c3_m1: "14초 사전감사",
      c3_m2: "100% 전수 점검",
      c3_m3: "예산 풀 하드락",
      c3_pill: "계약 레드라인 · 예산 방패",
      c4_sector: "가맹·채널 운영 AI 전환",
      c4_h: "파트너 매장 AI 코파일럿 & 스마트 발주 엔진",
      c4_p: "48시간 전 품절·과재고 조기 경보, 발주 초안 생성, 서비스 컴플라이언스 순찰 및 30초 정기 브리핑을 자동화합니다.",
      c4_m1: "담당 효율 3.2×",
      c4_m2: "결품 -46%",
      c4_m3: "브리핑 2h→30s",
      c4_pill: "스마트 발주 · 매장 순찰",
      c5_sector: "AI 거버넌스 & 경영 워룸 전환",
      c5_h: "디지털 직원 거버넌스 & 전사 OKR 콕핏",
      c5_p: "디지털 직원 권한 승인·월 한도·킬스위치 통제와 실시간 BI 연동 OKR 회고를 통합해 수기 슬라이드를 없앴습니다.",
      c5_m1: "회의준비 -85%",
      c5_m2: "18석 권한 통제",
      c5_m3: "무단쓰기 0건",
      c5_pill: "에이전트 통제 · BI 연동",
      c6_sector: "그로스 자동화 & macOS AI 도구",
      c6_h: "자율 그로스 허브 & macOS AI 플로팅 HUD",
      c6_p: "Cloudflare 쿠키리스 엣지 통계, 18개 플랫폼 규정 가드레일과 GitHub 오픈소스 macOS AI 데스크톱 컴패니언을 결합했습니다.",
      c6_m1: "클라우드 비용 ~0",
      c6_m2: "18개 플랫폼 가드",
      c6_m3: "GitHub 오픈소스",
      c6_pill: "엣지 분석 · macOS HUD",
      case_detail: "실화면 & 4차원 성과 →",
      cb_badge: "기업급 AI 네이티브 전환 수주 · Commission Us",
      cb_title: "기업급 AI 네이티브 전면 전환, 핵심 업무 재구축, Apple 앱 또는 Steam·iOS 개발이 필요하신가요?",
      cb_nda: "기본 NDA 적용: 위 모든 기업 화면은 민감 정보를 부분 블러 처리한 비식별 아키텍처 실화면이며, *성과 지표는 실전 구축 사례 기준 범위입니다.",
      cb_cta_primary: "전환·의뢰 브리프 작성",
      cb_cta_secondary: "전체 전환 아카이브 보기",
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
      page_title: "YU MO AI LAB · 墨羽AIスタジオ — Steam・iOSゲーム、Appleアプリ＆企業AIネイティブ変革",
      seal_title: "墨羽スタジオ落款印",
      emblem_alt: "YU MO AI LAB 立体ゴールド紋章",
      nav_studio: "スタジオ",
      nav_capabilities: "対応領域",
      nav_works: "自社作品",
      nav_playables: "ミニゲーム",
      nav_solutions: "AI変革事例",
      nav_audio: "サウンド",
      nav_hire: "変革相談",
      audio_off: "サウンドOFF",
      audio_on: "BGM再生中",
      hero_eyebrow: "Steam・iOS ゲーム × Appleネイティブ × 企業向けAIネイティブ変革＆全面刷新",
      hero_headline: "Steam・iOSの独自ゲームから、企業規模のAIネイティブ変革・全面刷新まで。",
      hero_lead: "YU MO AI LAB（墨羽AI工作室）は一つの枠に閉じこもりません。Steam・iOSインディーゲームやAppleネイティブ道具の自社制作に加え、業務フロー再設計・確定ルール防壁・マルチエージェント・デジタル社員統制まで一貫して担う「企業AIネイティブ変革」を受託実行します。",
      cta_explore_works: "自社作品を見る",
      cta_solutions: "AI変革事例＆導入効果",
      cta_listen_ost: "工房サウンドを聴く",
      cta_pause_ost: "サウンドを止める",
      stat_works_lbl: "自社タイトル",
      stat_cases_lbl: "AI変革対応領域",
      stat_platforms_lbl: "実証コスト削減*",
      stat_langs_lbl: "5言語ネイティブ",
      story_eyebrow: "ABOUT THE STUDIO · 墨羽AIスタジオ",
      story_title: "ゲームだけに留まらない——企業規模のAIネイティブ変革と刷新を担う開発工房。",
      story_sub: "見栄えだけの試作や量産テンプレートは作りません。世界へ届けるSteam・iOS作品から、採用・法務・財務・物流・経営統制を丸ごとAIネイティブへ刷新する企業変革まで、同じ高基準でやり切ります。",
      plate_cn_badge: "中国語公式ロゴ · CHINESE IDENTITY",
      plate_cn_motto: "Steam・iOSゲーム × Appleネイティブ × 企業AIネイティブ変革",
      spec_scope_lbl: "対応領域",
      spec_scope_val: "Steam · iOS · macOS · 企業AI変革",
      spec_dna_lbl: "配色DNA",
      spec_dna_val: "曜石ティール × ブラッシュドゴールド",
      plate_en_badge: "グローバル公式ビジュアル · GLOBAL IDENTITY",
      plate_en_caption: "ブラッシュドシャンパンゴールドと深い青釉が交差する立体YMリボン——Steam・iOS作品、Appleツール、企業AI変革納品すべてを貫く印です。",
      story_p1: "YU MO AI LAB（墨羽AI工作室）の原点は、ひとつの真っ直ぐな想いです。AIが夢に翼を授けてくれる時代だからこそ、少数精鋭のスタジオでも頭の中の構想を手触り豊かな本物のプロダクトへ仕上げられると信じています。",
      story_p2: "私たちは自らの可能性を狭めません。Steam・iOSゲームやSwiftネイティブツールの制作と並行し、コスト削減・大幅時短・リスク損失防止を確かな数値で届ける企業向けAIネイティブ変革とシステム刷新を直接手がけています。",
      track_games_h: "Steam & iOS インディーゲーム",
      track_games_p: "油彩の開拓カード生存、手描きゴシック潜入コメディ、癒やしの仮想出前劇場まで。iPhone・iPadとSteam（PC/Mac/Deck）それぞれに最適化し、誠実な買い切りで届けます。",
      track_apps_h: "Appleネイティブアプリ & macOSツール",
      track_apps_p: "Swift / SwiftUIで組んだiPhone・iPad・macOS向け実用ツール。買い物クールダウンアプリから軽量デスクトップAI常駐HUDまで、広告・追跡ゼロで設計します。",
      track_ai_h: "企業向けAIネイティブ変革＆全面刷新",
      track_ai_p: "単発チャットボットではなく業務全体を再設計：AI採用OS、法務契約・財務審査ガード、物流配車・価値精算タワー、加盟店AIコパイロット、デジタル社員統制室を一貫構築します。",
      track_lab_h: "5言語公式サイト＆オープン実験室",
      track_lab_p: "美術館クオリティの5言語Webサイト、Cookieレス解析、macOSオープンソースツール、制作ログをYouTube・Bilibili・RED・TikTok・GitHubで公開しています。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · スタジオ対応領域",
      pano_title: "企画・デザイン・設計から本番リリースまで一貫対応する4つの柱",
      pano_sub: "ゲーム制作で培った心地よいUI・演出と、現場で鍛えた企業AIネイティブ変革力を融合。触れて楽しく、企業に確実なコスト削減とリスク防止をもたらします。",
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
      cap3_tag: "主力受託 · 企業AIネイティブ変革",
      cap3_h: "企業向けAIネイティブ変革＆基幹フロー刷新",
      cap3_p: "既存業務にチャットを貼るだけでは終わらせず、確定ルール防壁・データ基盤・マルチエージェント・デジタル社員統制まで企業運営を根底からAIネイティブ化します。",
      cap3_b1: "採用・物流・法務財務・加盟店運営の4大領域をまるごとAI再設計",
      cap3_b2: "0トークン確定ルール先行、共有予算枠ロック＆人による最終承認ゲート",
      cap3_b3: "デジタル社員の権限・緊急停止統制、リアルタイムBI連動＆ソース完全帰属",
      cap4_tag: "Web · 5言語 · Growth",
      cap4_h: "5言語フラッグシップ公式サイト＆成長基盤",
      cap4_p: "ゲーム・アプリ・海外展開ブランド向けに、5言語ネイティブ執筆の公式サイト、Cloudflareエッジ解析、運用自動化ハブを一括制作します。",
      cap4_b1: "機械翻訳ゼロの5言語（日・英・韓・簡体・繁体）独立執筆",
      cap4_b2: "PC／スマホ個別最適化、プレスキット＆BGM試聴ラウンジ",
      cap4_b3: "Cookieレス第一者解析と導線別の効果計測",
      ds1_h: "業務診断＆高速実証",
      ds1_p: "コスト漏れとリスク死角を可視化し、動く試作で最速合意",
      ds2_h: "防壁ルール＆AIアーキ設計",
      ds2_p: "確定ルールをLLM手前に配置し、高精度・ゼロ暴走・超低コストを実現",
      ds3_h: "実業務圧測＆段階ロールアウト",
      ds3_p: "権限分離・監査ログ・即時停止スイッチまで本番相当で検証",
      ds4_h: "ソース完全引き渡し＆自走化",
      ds4_p: "ベンダーロックインなしのコード・運用手順書一式を納品",
      craft_eyebrow: "ATELIER DISCIPLINE · 6つの制作信条",
      craft_title: "自社作品にも企業変革にも貫く6つの約束",
      craft_sub: "341枚のカード世界でも、3秒で時給換算する砂時計でも、現場を支える企業AI変革システムでも、妥協のない同じ品質基準を貫きます。",
      p1_h: "テンプレートなしの独自設計",
      p1_p: "汎用アイコンや絵文字頼みを排し、ゲームもアプリも業務コンソールも一目で理解できる固有のビジュアルを組み上げます。",
      p2_h: "息づくサウンドと操作の手応え",
      p2_p: "専用マルチトラック楽曲、時間帯別Lo-Fiラジオ、レコードの質感と繊細な効果音で、触れるたびに心地よい手応えを届けます。",
      p3_h: "5言語それぞれの独立ライティング",
      p3_p: "日本語・英語・韓国語・簡体字・繁体字を機械翻訳に頼らず、各地域の自然なリズムと言葉選びで書き起こします。",
      p4_h: "スマホとPC、それぞれの最適設計",
      p4_p: "親指の動線やDynamic Island対応と、マウス・コントローラー操作を別々に設計。単なる引き伸ばし移植は行いません。",
      p5_h: "誠実な設計と厳格な機密保持",
      p5_p: "自社作品は広告・ガチャゼロ。企業変革では確定的ガードレール、監査性、そして厳格なNDA機密保持を徹底します。",
      p6_h: "全サイト連動のリアルタイム展示",
      p6_p: "新作を中央レジストリへ登録するだけで、既存すべての公式サイトの2段マーキーへ自動反映されます。",
      works_kicker: "LIVE STUDIO CATALOG · 自社作品ラインナップ",
      works_heading: "アトリエから生まれたSteam・iOSゲーム＆Appleアプリ",
      works_pill_games: "インディーゲーム {g}作",
      works_pill_apps: "Appleネイティブアプリ {a}作",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 毎日新作ブラウザミニゲーム",
      play_title: "ダウンロード不要・1秒で遊べる60秒ミニゲーム広場",
      play_desc: "Steam・iOS主力作に加え、YU MO AI LABでは毎日新しいHTML5ミニゲームを制作・公開中。リアルな触覚サウンド、季節限定のランダム出題、SNSでシェアしたくなるスコアシートを今すぐ体験できます。",
      play_tag1: "ダウンロード不要・即プレイ",
      play_tag2: "毎日更新・季節限定パック",
      play_cta_primary: "無料ミニゲーム広場へ",
      play_cta_featured: "最新作『Viral Piano Rush』を遊ぶ",
      play_live_heading: "公開中ミニゲーム一覧・自動同期",
      play_live_count: "{n}作 公開中",
      play_card_cta: "今すぐ遊ぶ →",
      sol_eyebrow: "ENTERPRISE AI-NATIVE TRANSFORMATION · 企業AIネイティブ変革事例",
      sol_title: "企業規模のAIネイティブ変革——実画面と4次元の導入成果",
      sol_sub: "採用・物流精算・法務契約＆財務審査・店舗運営・デジタル社員統制まで、企業の中核業務を丸ごとAIネイティブへ刷新します。下記は機密項目のみNDA基準でぼかし処理した実画面と定量成果です。",
      sol_view_all: "60モジュール・6実画面＆詳細ROIを見る",
      imp1_k: "総合コスト削減",
      imp1_v: "50%–85%+",
      imp1_s: "高額SaaS置換＋反復工数60〜80%解放＋ルール先行で推論コストを極小化",
      imp2_k: "処理リードタイム短縮",
      imp2_v: "5×–30×",
      imp2_s: "契約審査・月次精算・経営振り返りを数日・数時間から数分・数秒へ圧縮",
      imp3_k: "精度向上＆損失防止",
      imp3_v: "100% 全件事前監査",
      imp3_s: "10%抜取検査から100%全件防壁へ刷新し、予算超過・誤払い・危険条項を遮断",
      imp4_k: "ガバナンス＆自社所有",
      imp4_v: "100% ソース帰属",
      imp4_s: "デジタル社員の権限分離・監査ログ・即時停止とベンダー非依存の引き渡し",
      shot_nda_badge: "実画面・匿名化済",
      shot_live_badge: "実稼働キャプチャ",
      c1_img_alt: "AIネイティブ採用OSの匿名化済み実画面キャプチャ",
      c2_img_alt: "多職種配車＆価値精算コマンドタワーの匿名化済み実画面キャプチャ",
      c3_img_alt: "法務契約＆財務審査AIガードの匿名化済み実画面キャプチャ",
      c4_img_alt: "パートナー店舗AIコパイロット＆自動発注支援の匿名化済み実画面キャプチャ",
      c5_img_alt: "デジタル社員統制＆全社OKRコックピットの匿名化済み実画面キャプチャ",
      c6_img_alt: "自律グロース指揮室＆ネイティブmacOS AI HUDの実稼働キャプチャ",
      c1_badge: "変革 01",
      c2_badge: "変革 02",
      c3_badge: "変革 03",
      c4_badge: "変革 04",
      c5_badge: "変革 05",
      c6_badge: "変革 06",
      c1_sector: "採用・人事AI刷新 · 多拠点",
      c1_h: "AIネイティブ全工程採用OS",
      c1_p: "94%の0トークン確定選別、AI履歴書評価、非同期一次面接、滞留アラートまで採用全体を一気通貫で再設計しました。",
      c1_m1: "コスト -82%+",
      c1_m2: "採用 24日→9.4日",
      c1_m3: "定型工数 -78%",
      c1_pill: "ルール先行 · 採用画面",
      c2_sector: "物流配車・精算刷新 · 中央ハブ",
      c2_h: "多職種スマート配車＆価値精算タワー",
      c2_p: "6職種の動的負荷配車、35分前のSLA警報、T+0透明価値台帳を統合し、口頭引き継ぎと月末手集計を根絶しました。",
      c2_m1: "精算 3日→5分",
      c2_m2: "定時率 98.4%",
      c2_m3: "誤差率 <0.1%",
      c2_pill: "動的配車 · T+0台帳",
      c3_sector: "法務契約 × 財務承認リスク刷新",
      c3_h: "法務契約・経費・承認AIリスク監査基盤",
      c3_p: "3段階の契約レッドライン診断、支払・契約突合、移動距離審査、共有予算枠ロックを全件100%自動化しました。",
      c3_m1: "14秒で事前監査",
      c3_m2: "100% 全件検査",
      c3_m3: "予算枠ハードロック",
      c3_pill: "契約監査 · 予算防壁",
      c4_sector: "店舗・チャネル運営AI刷新",
      c4_h: "パートナー店舗AIコパイロット＆発注支援",
      c4_p: "48時間前の欠品・滞留予兆検知、発注ドラフト生成、コンプライアンス巡回、30秒定期レポートを自動化します。",
      c4_m1: "担当効率 3.2×",
      c4_m2: "欠品 -46%",
      c4_m3: "報告 2h→30s",
      c4_pill: "発注支援 · 巡回監視",
      c5_sector: "AIガバナンス＆経営コックピット刷新",
      c5_h: "デジタル社員統制＆全社OKRコックピット",
      c5_p: "デジタル社員の権限承認・上限・緊急停止管理と、BI直結OKR振り返りを統合し手作業スライドをゼロにしました。",
      c5_m1: "準備工数 -85%",
      c5_m2: "18席を権限統制",
      c5_m3: "権限逸脱 0件",
      c5_pill: "AI統制 · BI自動同期",
      c6_sector: "グロース自動化＆macOS AI基盤",
      c6_h: "自律グロース指揮室＆macOS常駐AI HUD",
      c6_p: "CookieレスのCloudflare解析、18媒体ルール検証ゲート、GitHub公開中のネイティブmacOS AIコンパニオンを統合しました。",
      c6_m1: "クラウド費 ~0",
      c6_m2: "18媒体ガード",
      c6_m3: "GitHub公開済",
      c6_pill: "エッジ解析 · macOS HUD",
      case_detail: "実画面＆4次元効果 →",
      cb_badge: "企業AIネイティブ変革のご相談受付中",
      cb_title: "企業規模のAIネイティブ変革、基幹システム刷新、AppleアプリやSteam・iOS開発をご検討中ですか？",
      cb_nda: "厳格なNDAを標準対応：上記すべての企業画面は機密項目のみぼかし処理した匿名化アーキテクチャ画面で、*効果幅は実導入の参考レンジです。",
      cb_cta_primary: "変革・開発ブリーフを作成",
      cb_cta_secondary: "全事例アーカイブを見る",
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
      page_title: "墨羽AI工作室 · YU MO AI LAB — Steam / iOS 獨立遊戲、蘋果應用與企業級 AI 原生轉型",
      seal_title: "墨羽隨形草書印",
      emblem_alt: "墨羽AI工作室鎏金青釉立體徽章",
      nav_studio: "關於工作室",
      nav_capabilities: "能力全圖景",
      nav_works: "原創作品",
      nav_playables: "互動遊樂場",
      nav_solutions: "AI 轉型案例",
      nav_audio: "工坊原聲",
      nav_hire: "承接轉型",
      audio_off: "工坊原聲 · 靜音",
      audio_on: "工坊原聲 · 播放中",
      hero_eyebrow: "Steam · iOS 獨立遊戲 × 蘋果原生應用 × 企業級 AI 原生轉型與系統重構",
      hero_headline: "原創 Steam / iOS 獨立精品，亦承接企業級 AI 原生轉型與系統重構。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）不把自己侷限在單一領域——我們一手打造跨平台獨立遊戲與溫潤蘋果原生工具，更具備主導完整「企業級 AI 原生轉型與系統重構」的全端工程實力：從流程再造、硬規則風控防線、多代理人系統到數位員工治理台，一次交付拿成效。",
      cta_explore_works: "探索原創作品",
      cta_solutions: "AI 原生轉型案例與成效",
      cta_listen_ost: "聆聽工坊原聲",
      cta_pause_ost: "暫停工坊原聲",
      stat_works_lbl: "自研作品矩陣",
      stat_cases_lbl: "AI 原生轉型域",
      stat_platforms_lbl: "實證降本區間*",
      stat_langs_lbl: "五語種獨立撰稿",
      story_eyebrow: "ABOUT THE STUDIO · 關於墨羽AI工作室",
      story_title: "不只做遊戲——一間能主導完整企業級 AI 原生轉型與系統重構的工程工坊。",
      story_sub: "我們不做換皮快餐，也不兜售空泛簡報。不論是給全球玩家的 Steam / iOS 作品，還是重構企業核心招募、法務財務風控與組織治理的 AI 原生系統，都以同一套高標準親手交付。",
      plate_cn_badge: "中文官方品牌識別 · CHINESE IDENTITY",
      plate_cn_motto: "Steam / iOS 獨立遊戲 × 蘋果原生應用 × 企業級 AI 原生轉型",
      spec_scope_lbl: "服務範疇",
      spec_scope_val: "Steam · iOS · macOS · 企業 AI 轉型",
      spec_dna_lbl: "品牌色系",
      spec_dna_val: "曜石青釉 × 髮絲紋香檳金",
      plate_en_badge: "英文官方視覺展板 · GLOBAL IDENTITY",
      plate_en_caption: "髮絲紋香檳金與深青釉交織的立體「YM」絲帶主徽章——貫穿墨羽AI工作室 Steam / iOS 遊戲、蘋果工具與企業 AI 原生重構交付的統一印記。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）源自一個純粹的信念：AI 正為夢想插上翅膀，讓小而精的團隊也能把心裡的構想與複雜系統，打磨成有溫度、有手感、經得起長期實戰的真實作品。",
      story_p2: "我們從不替自己設限：一邊持續原創 Steam 與 iOS 雙端獨立遊戲、Swift 原生蘋果軟體與 macOS 效率工具；一邊開放承接企業級 AI 原生轉型與系統重構，把實戰驗證過的降本、提速、風控止損與數位員工治理能力完整交付給合作企業。",
      track_games_h: "Steam & iOS 雙端獨立遊戲",
      track_games_p: "從 1897 油畫荒野卡牌生存、手繪哥德童話喜劇潛行，到會呼吸的城市外送劇場——獨立適配 iPhone / iPad 與 Steam PC / Mac / Deck，堅持誠意免費試玩與一次買斷制。",
      track_apps_h: "蘋果生態原生應用 & macOS 工具",
      track_apps_p: "堅持 Swift / SwiftUI 蘋果原生工藝，打造理性消費小工具、動態島體驗與輕量 macOS 桌面 AI 懸浮伴侶，核心好用、零廣告追蹤。",
      track_ai_h: "企業級 AI 原生轉型與系統重構",
      track_ai_p: "面向企業承接全流程 AI 原生改造：重構招募作業系統、法務合約與財務簽核風控、供應鏈智慧派單核算、連鎖門市營運副駕及數位員工治理作戰台，幫企業真金白銀省成本、提時效、堵損失。",
      track_lab_h: "五語種旗艦官網與開放實驗室",
      track_lab_p: "提供博物館級 5 語種官方網站、第一方無 Cookie 流量統計與自動化成長基建，並於 YouTube、B站、小紅書、TikTok 與 GitHub 分享幕後與開源工具。",
      pano_eyebrow: "FULL CAPABILITY PANORAMA · 工作室能力全圖景",
      pano_title: "我們能設計、架構並親手交付的完整能力版圖",
      pano_sub: "把獨立遊戲的互動手感與一線企業級 AI 原生重構實力合而為一——讓消費作品讓人愛不釋手，讓企業系統真正幫組織省成本、提效率、守底線。",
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
      cap2_b3: "macOS 輕量懸浮 HUD、選單列工具與開發效率擴充工具",
      cap3_tag: "核心承接 · 企業級 AI 原生轉型",
      cap3_h: "企業級 AI 原生轉型與全流程系統重構",
      cap3_p: "從底層流程、硬規則防線、資料結構、多代理人協作到數位員工治理台整體重構企業作業系統——真正實現降本、提速與 100% 全量風控預審。",
      cap3_b1: "招募 / 供應鏈 / 法務財務 / 門市營運四大核心流程 AI 原生再造",
      cap3_b2: "確定性硬規則 0-Token 前置 + 預算池強制防線 + 人工終審門禁",
      cap3_b3: "企業級數位員工上線控管、即時 BI 聯動儀表板與完整原始碼歸屬",
      cap4_tag: "Web · 5 語種 · Growth",
      cap4_h: "博物館級五語官網與自動化成長工程",
      cap4_p: "為遊戲、軟體與出海品牌客製過目難忘的獨立官網：五語母語撰稿、細膩互動動效、無 Cookie 邊緣統計與轉換歸因追蹤。",
      cap4_b1: "繁中 / 簡中 / 英 / 韓 / 日五語獨立撰寫，零生硬機翻",
      cap4_b2: "桌機與手機雙端獨立介面、媒體素材包與沉浸原聲室",
      cap4_b3: "Cloudflare Worker + D1 第一方統計與全域行銷指揮艙",
      ds1_h: "營運診斷與流程再造",
      ds1_p: "先拆清人力黑洞、風控漏點與成本大頭，快速做出互動原型",
      ds2_h: "硬規則防線與 AI 架構",
      ds2_p: "將確定性規則下沉前置，兼顧高準確率、零幻覺與極低算力消耗",
      ds3_h: "實務壓測與分批試運行",
      ds3_p: "真實場景全面壓測，配齊權限隔離、稽核紀錄與一鍵熔斷",
      ds4_h: "原始碼歸屬與自主維運",
      ds4_p: "完整程式碼與 SOP 手冊全歸企業自主掌控，零廠商鎖定",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大創作準則",
      craft_title: "每款作品與轉型專案背後的硬標準",
      craft_sub: "無論是 341 張油畫卡牌構築、3 秒換算工時的水彩沙漏，還是天天處理實務單據的企業 AI 重構平台，都守住同一條不妥協的底線。",
      p1_h: "零套版手工視覺",
      p1_p: "拒絕系統預設圖示、Emoji 充數與廉價塑膠感；每款遊戲、軟體與營運儀表板皆建立一眼辨識的清晰介面語言。",
      p2_h: "會呼吸的聲景與手感",
      p2_p: "量身打造多首原聲音樂、晝夜電台、黑膠氛圍與細膩觸感音效，讓每次點選都有真實物理回饋。",
      p3_h: "五語種獨立撰稿",
      p3_p: "繁中、簡中、英文、韓文、日文全數依在地年輕母語語感分別撰寫，嚴禁生硬機翻與簡轉繁直套。",
      p4_h: "真雙端原生適配",
      p4_p: "手機拇指熱區、動態島安全區與桌面鍵鼠／手把介面各自獨立編排，絕不把手機版直接拉伸硬塞大螢幕。",
      p5_h: "可靠工程與保密底線",
      p5_p: "消費作品堅持零廣告零抽卡；企業轉型堅持硬規則防線、完整稽核紀錄與嚴格保密協議。",
      p6_h: "全站動態作品同步",
      p6_p: "新作只需於墨羽中央註冊表登記一次，全工作室所有官網的雙層交替走馬燈即自動同步登場。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽原創作品陳列館",
      works_heading: "同一座工坊雕琢的 Steam / iOS 遊戲與蘋果應用",
      works_pill_games: "{g} 款雙端獨立遊戲",
      works_pill_apps: "{a} 款蘋果原生應用",
      play_eyebrow: "DAILY INSTANT PLAYABLES · 每日原創互動小遊戲大廳",
      play_title: "點開即玩的 60 秒指尖遊樂場——每日上新、節慶限定",
      play_desc: "除了旗艦 Steam / iOS 獨立遊戲與蘋果原生應用，墨羽AI工作室每日持續推出免下載、1秒上手的輕互動網頁小遊戲，搭配真實解壓音效、隨機關卡池與可曬圖成績單。",
      play_tag1: "免下載點開即玩",
      play_tag2: "每日更新 · 節慶自動輪換",
      play_cta_primary: "進入免費互動試玩大廳",
      play_cta_featured: "立即試玩最新《熱歌秒彈琴》",
      play_live_heading: "線上互動小遊戲列表 · 與遊樂場即時同步",
      play_live_count: "{n} 款線上即玩",
      play_card_cta: "點開即玩 →",
      sol_eyebrow: "ENTERPRISE AI-NATIVE TRANSFORMATION · 企業級 AI 原生轉型與系統重構",
      sol_title: "承接完整企業級 AI 原生轉型——六大核心改造實景與量化成果",
      sol_sub: "我們能主導完成整個企業級的 AI 原生轉型與系統重構：涵蓋人才招募、供應鏈調度結算、法務合約與財務簽核風控、通路門市營運、數位員工治理與出海成長。下方皆為去識別實景架構介面（客戶與敏感欄位已依 NDA 局部模糊），並附各維度可量化改造成效。",
      sol_view_all: "體驗 60 模組劇場與 6 大實景圖解",
      imp1_k: "綜合成本節省",
      imp1_v: "50%–85%+",
      imp1_s: "替代高昂外部 SaaS + 釋放 60%–80% 機械工時 + 硬規則前置降低算力消耗",
      imp2_k: "處理時效提速",
      imp2_v: "5×–30×",
      imp2_s: "合約審閱、財務預審、月結核算與經營回顧從天級／小時級壓縮至分鐘／秒級",
      imp3_k: "準確率與風控止損",
      imp3_v: "100% 全量預審",
      imp3_s: "告別 10% 人工抽檢盲區，自動攔下超預算、錯付漏件、重複申報與高風險條款",
      imp4_k: "治理安全與歸屬",
      imp4_v: "全端自主可控",
      imp4_s: "數位員工分權上線運作、全流程稽核留痕與一鍵熔斷，完整原始碼歸企業所有",
      shot_nda_badge: "去識別架構介面",
      shot_live_badge: "真實運行實拍",
      c1_img_alt: "AI 原生全流程招募作業系統去識別實景介面",
      c2_img_alt: "多工種智慧派單與價值核算指揮塔去識別實景介面",
      c3_img_alt: "法務合約巡檢與財務簽核 AI 風控平台去識別實景介面",
      c4_img_alt: "合作門市 AI 營運副駕去識別實景介面",
      c5_img_alt: "企業數位員工治理台與高階全景 OKR 作戰室去識別實景介面",
      c6_img_alt: "全域自動化行銷中樞與原生 macOS AI 懸浮伴侶實拍圖",
      c1_badge: "轉型 01",
      c2_badge: "轉型 02",
      c3_badge: "轉型 03",
      c4_badge: "轉型 04",
      c5_badge: "轉型 05",
      c6_badge: "轉型 06",
      c1_sector: "人力與招募 AI 原生重構 · 多門市",
      c1_h: "AI 原生全流程招募作業系統",
      c1_p: "從風險查核、編制簽核、AI 履歷評分到非同步初面與入職漏斗全流程重構，94% 硬性篩選零 Token 前置攔截。",
      c1_m1: "綜合降本 82%+",
      c1_m2: "到職 24天→9.4天",
      c1_m3: "HR 減負 -78%",
      c1_pill: "規則前置 · 招募儀表板",
      c2_sector: "供應鏈調度與核算重構 · 中心樞紐",
      c2_h: "多工種智慧派單與價值核算指揮塔",
      c2_p: "跨 6 工種即時負載均衡派單、SLA 提前 35 分鐘預警與 T+0 透明價值結算帳本，終結口頭派工與月底核薪爭議。",
      c2_m1: "月結 3天→5分鐘",
      c2_m2: "準時率 98.4%",
      c2_m3: "結算誤差 <0.1%",
      c2_pill: "即時派單 · T+0 價值帳本",
      c3_sector: "法務合約 × 財務簽核風控重構",
      c3_h: "法務合約巡檢與財務簽核 AI 風控平台",
      c3_p: "三階段合約紅線掃描、付款合約交叉稽核、差旅里程預審與共享預算池強制控管，把 10% 抽檢升級為 100% 全量把關。",
      c3_m1: "單據 14秒預審",
      c3_m2: "100% 全量預審",
      c3_m3: "預算池硬鎖",
      c3_pill: "合約紅線 · 預算池防線",
      c4_sector: "連鎖通路與門市營運 AI 重構",
      c4_h: "合作門市 AI 營運副駕與智慧補貨引擎",
      c4_p: "匯聚多門市經營雷達，提前 48 小時預警暢銷品斷貨與慢動積壓，自動起草補貨單、巡檢服務合規並 30 秒產出簡報。",
      c4_m1: "人效承載 3.2×",
      c4_m2: "斷貨減少 -46%",
      c4_m3: "簡報 2h→30s",
      c4_pill: "智慧補貨 · 合規守護台",
      c5_sector: "組織治理 × 數位員工與高階作戰台",
      c5_h: "企業數位員工治理台與全景 OKR 儀表板",
      c5_p: "建立數位員工導入簽核、最小權限沙箱、月度熔斷與全景 OKR × 即時 BI 作戰室，告別手工拼簡報與越權失控風險。",
      c5_m1: "備會耗時 -85%",
      c5_m2: "18席分權受控",
      c5_m3: "越權事故 0 次",
      c5_pill: "數位員工治理 · 即時 BI",
      c6_sector: "出海成長自主化 & 原生桌面 AI 工具",
      c6_h: "全域自動化行銷中樞 & macOS AI 懸浮伴侶",
      c6_p: "自研無 Cookie 邊緣流量統計、18 平台合規守門、合作開發自動化指揮艙，以及已在 GitHub 開源的 macOS 原生桌面 AI 懸浮伴侶。",
      c6_m1: "近零雲端成本",
      c6_m2: "18平台合規守門",
      c6_m3: "GitHub 開源可驗",
      c6_pill: "邊緣統計 · 原生桌面伴侶",
      case_detail: "看大圖 & 四維成效 →",
      cb_badge: "承接企業級 AI 原生轉型 · 商業專案合作",
      cb_title: "需要整套企業級 AI 原生轉型、核心營運系統重構、蘋果原生應用或 Steam / iOS 作品？",
      cb_nda: "嚴格保密承諾（NDA）：以上介面皆為徹底去客戶化與敏感欄位模糊處理的實景架構展示；*量化成效基於實務落地專案區間，實際效益依企業規模評估。",
      cb_cta_primary: "1 分鐘填寫轉型／客製需求",
      cb_cta_secondary: "進入完整轉型案例專館",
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

  // Hub-and-Spoke (总分结构) 5-language portal & navigation extensions
  var HUB_SPOKE_I18N = {
    "zh-Hans": {
      nav_studio: "总览",
      nav_works: "游戏与作品",
      nav_playables: "互动游乐场",
      nav_solutions: "企业 AI 转型",
      nav_contact: "合作联络",
      hero_eyebrow: "独立创作者与工作室 · Steam & iOS 游戏 · 苹果应用 · 企业级 AI 原生转型",
      hero_lead: "这里是墨羽AI工作室的个人总站——先快速认识我们是谁、守什么标准；想玩自研游戏与苹果应用，或考察企业级 AI 原生重构真实案例，点击下方直接进入专属独立专题页。",
      cta_explore_works: "进入游戏与作品专题页",
      cta_solutions: "进入企业 AI 转型专题页",
      stat_works_lbl: "旗舰原创作品与工具",
      stat_playables_lbl: "零下载互动小游戏",
      stat_cases_lbl: "企业级 AI 模块",
      portals_eyebrow: "EXPLORE BY TRACK · 三大独立板块直达",
      portals_title: "按你的目的，直接进入专属专题页",
      portals_sub: "总站只做清爽整体介绍，游戏玩家、小游戏体验者与企业转型客户各自拥有独立、无干扰的专题空间。",
      pt1_badge: "板块 01 · 游戏与独立应用",
      pt1_pill: "Steam · iOS · macOS",
      pt1_kicker: "ORIGINAL WORLDS & APPLE-NATIVE CRAFT",
      pt1_title: "原创独立游戏 & 苹果原生应用",
      pt1_desc: "涵盖 1897 油画卡牌生存、深夜假外卖剧场、克制反冲动消费记账、哥特潜行喜剧与开源 macOS AI 伴侣——坚持手工视觉、零广告零抽卡。",
      pt1_c1: "堆叠传说",
      pt1_c2: "外卖呢",
      pt1_c3: "值得么",
      pt1_c4: "扒手奶爸",
      pt1_cta: "进入游戏与作品专题页",
      pt2_badge: "板块 02 · 每日互动小游戏",
      pt2_kicker: "ZERO DOWNLOAD · 点开即玩",
      pt2_title: "每日互动小游戏游乐场",
      pt2_desc: "无需下载、1 秒开玩的纯前端互动神作：带真实物理声效、面对面/在线双人对战与热敏战绩小票，同步上架 B站、小红书、抖音与网页游乐场。",
      pt2_c1: "逆天改命",
      pt2_c2: "技能五子棋 1v1",
      pt2_c3: "无字母盲打",
      pt2_c4: "一刀分一半",
      pt2_cta: "进入互动游乐场试玩",
      pt3_badge: "板块 03 · 企业级 AI 原生转型",
      pt3_pill: "60 模块 · 6 大剧场",
      pt3_kicker: "FULL ARCHITECTURE REFACTORING & ROI",
      pt3_title: "企业级 AI 原生转型与系统重构",
      pt3_desc: "从底层流程、硬规则防线、多智能体协同到数字员工治理台整体重构：涵盖 60 个可组合 AI 模块、6 大实时交互剧场与 6 套脱敏真实界面。",
      pt3_c1: "成本降 50–85%+",
      pt3_c2: "提速 5×–30×",
      pt3_c3: "100% 全量预审",
      pt3_c4: "源码完全自主",
      pt3_cta: "进入企业 AI 转型专题页",
      plate_cn_sub: "独立游戏 · 苹果原生应用 · 互动小游戏 · 企业级 AI 原生重构",
      manifesto_p2: "我们特意把个人官网整理成清晰的总分结构：在这里先了解我们的创作理念与硬标准，再按需一键跳转到「游戏与原创作品页」「互动游乐场」或「企业 AI 转型专题页」。"
    },
    "en": {
      nav_studio: "Overview",
      nav_works: "Games & Apps",
      nav_playables: "Playables",
      nav_solutions: "Enterprise AI",
      nav_contact: "Contact",
      hero_eyebrow: "Independent Creator & Studio · Games · Apple Apps · Enterprise AI-Native Transformation",
      hero_lead: "Welcome to YU MO AI LAB. This hub introduces who we are and how we craft—jump directly into our dedicated Games & Apps gallery, Instant Playables Arcade, or Enterprise AI Transformation showcase below.",
      cta_explore_works: "Enter Games & Apps Page",
      cta_solutions: "Enter Enterprise AI Page",
      stat_works_lbl: "Original Titles & Tools",
      stat_playables_lbl: "Instant Playable Games",
      stat_cases_lbl: "Enterprise AI Modules",
      portals_eyebrow: "EXPLORE BY TRACK · DEDICATED DESTINATIONS",
      portals_title: "Choose Your Destination — Zero Clutter, Dedicated Pages.",
      portals_sub: "Our studio home stays focused on the big picture; players, casual mini-game fans, and enterprise leaders each step into their own dedicated space.",
      pt1_badge: "TRACK 01 · GAMES & APPS",
      pt1_pill: "Steam · iOS · macOS",
      pt1_kicker: "ORIGINAL WORLDS & APPLE-NATIVE CRAFT",
      pt1_title: "Original Indie Games & Apple-Native Apps",
      pt1_desc: "Hand-painted frontier card builders, cozy midnight takeout theater, calm anti-impulse trackers, gothic stealth comedy, and open-source macOS AI tools—zero ads, zero gacha.",
      pt1_c1: "Stacking Legends",
      pt1_c2: "Takeout Odyssey",
      pt1_c3: "Worthii",
      pt1_c4: "Pickpocket Papa",
      pt1_cta: "Enter Games & Apps Page",
      pt2_badge: "TRACK 02 · INSTANT PLAYABLES",
      pt2_kicker: "ZERO DOWNLOAD · PLAY IN 1 SECOND",
      pt2_title: "Daily Instant Mini-Game Arcade",
      pt2_desc: "Free browser & social platform mini-games with procedural Web Audio, 2P battles, and shareable score receipts—live on Bilibili, RedNote, Douyin & Web.",
      pt2_c1: "Defy Fate Dynasty",
      pt2_c2: "Arcane Gomoku 1v1",
      pt2_c3: "Blind Keycaps",
      pt2_c4: "50/50 Cut",
      pt2_cta: "Enter Playables Arcade",
      pt3_badge: "TRACK 03 · ENTERPRISE AI",
      pt3_pill: "60 Modules · 6 Theaters",
      pt3_kicker: "FULL ARCHITECTURE REFACTORING & ROI",
      pt3_title: "Enterprise AI-Native Transformation",
      pt3_desc: "End-to-end AI-native business refactoring across HR, supply chain, legal/finance auditing, retail ops, and digital-employee governance—60 composable AI modules, 6 live interactive theaters, and 6 NDA-redacted UI dossiers.",
      pt3_c1: "Cost -50–85%+",
      pt3_c2: "5×–30× Faster",
      pt3_c3: "100% Pre-Audit",
      pt3_c4: "100% Ownable Code",
      pt3_cta: "Enter Enterprise AI Page",
      plate_cn_sub: "Indie Games · Apple-Native Apps · Playables · Enterprise AI Refactoring",
      manifesto_p2: "We organize our studio site as a clean hub-and-spoke portal: learn our craft here, then jump directly into dedicated pages for our games & apps or enterprise AI transformation work."
    },
    "ko": {
      nav_studio: "종합 소개",
      nav_works: "게임 & 앱",
      nav_playables: "미니게임",
      nav_solutions: "기업 AI 전환",
      nav_contact: "문의",
      hero_eyebrow: "독립 창작 스튜디오 · 게임 · 애플 네이티브 앱 · 기업급 AI 네이티브 전환",
      hero_lead: "YU MO AI LAB 공식 허브입니다. 스튜디오의 철학을 먼저 확인하시고, 게임·앱 전용 페이지, 즉석 미니게임 아케이드, 또는 기업 AI 전환 사례 페이지로 바로 이동하세요.",
      cta_explore_works: "게임 & 앱 페이지 보기",
      cta_solutions: "기업 AI 전환 페이지 보기",
      stat_works_lbl: "대표 오리지널 작품",
      stat_playables_lbl: "즉석 무료 미니게임",
      stat_cases_lbl: "기업 AI 모듈",
      portals_eyebrow: "EXPLORE BY TRACK · 3대 전용 페이지 바로가기",
      portals_title: "목적에 맞는 전용 페이지로 바로 이동하세요",
      portals_sub: "메인 홈은 스튜디오 전체 소개에 집중하고, 게임·미니게임·기업 AI 전환은 각각의 독립 페이지에서 깊이 있게 소개합니다.",
      pt1_badge: "트랙 01 · 게임 & 앱",
      pt1_pill: "Steam · iOS · macOS",
      pt1_kicker: "ORIGINAL WORLDS & APPLE-NATIVE CRAFT",
      pt1_title: "오리지널 인디 게임 & 애플 네이티브 앱",
      pt1_desc: "유화 카드 생존 게임, 심야 힐링 가짜 배달 극장, 충동소비 억제 가계부, 오픈소스 macOS 도구까지 광고·뽑기 없이 정성껏 만듭니다.",
      pt1_c1: "스태킹 레전드",
      pt1_c2: "테이크아웃 오디세이",
      pt1_c3: "Worthii",
      pt1_c4: "소매치기 파파",
      pt1_cta: "게임 & 앱 페이지 열기",
      pt2_badge: "트랙 02 · 즉석 미니게임",
      pt2_kicker: "ZERO DOWNLOAD · 1초 만에 플레이",
      pt2_title: "매일 즐기는 무료 미니게임 아케이드",
      pt2_desc: "설치 없이 1초 만에 즐기는 HTML5 인터랙티브 미니게임. 실시간 사운드와 2인 대전, 영수증 결과 공유까지 무료로 체험하세요.",
      pt2_c1: "운명 뽑기 인생",
      pt2_c2: "스킬 오목 1v1",
      pt2_c3: "무각인 블라인드 타자",
      pt2_c4: "칼각 50:50",
      pt2_cta: "미니게임 아케이드 열기",
      pt3_badge: "트랙 03 · 기업 AI 네이티브 전환",
      pt3_pill: "60 모듈 · 6 라이브 극장",
      pt3_kicker: "FULL ARCHITECTURE REFACTORING & ROI",
      pt3_title: "기업급 AI 네이티브 전면 전환·재구축",
      pt3_desc: "채용·물류·법무/재무 감사·리테일 운영·디지털 직원 거버넌스까지 60개 조합형 AI 모듈, 6개 라이브 인터랙티브 극장, NDA 마스킹 실화면 6종을 전용 페이지에서 확인하세요.",
      pt3_c1: "비용 50–85%+ 절감",
      pt3_c2: "처리 5×–30× 가속",
      pt3_c3: "100% 사전 감사",
      pt3_c4: "소스코드 완전 소유",
      pt3_cta: "기업 AI 전환 페이지 열기",
      plate_cn_sub: "인디 게임 · 애플 앱 · 미니게임 · 기업급 AI 네이티브 전환",
      manifesto_p2: "홈페이지는 스튜디오 전체 소개에 집중하고, 게임과 기업 AI 전환 사례는 각 독립 페이지로 깔끔하게 분리했습니다."
    },
    "ja": {
      nav_studio: "総合トップ",
      nav_works: "ゲーム＆アプリ",
      nav_playables: "ミニゲーム",
      nav_solutions: "企業AI変革",
      nav_contact: "連絡先",
      hero_eyebrow: "独立クリエイター＆スタジオ · ゲーム · Appleアプリ · 企業向けAIネイティブ変革",
      hero_lead: "YU MO AI LAB の総合ハブへようこそ。スタジオ全体の紹介をご覧いただいた後、自社ゲーム＆アプリ一覧、無料ミニゲーム広場、または企業AI変革ページへ直接お進みいただけます。",
      cta_explore_works: "ゲーム＆アプリ一覧へ",
      cta_solutions: "企業AI変革ページへ",
      stat_works_lbl: "オリジナル作品・ツール",
      stat_playables_lbl: "即遊べるミニゲーム",
      stat_cases_lbl: "企業AIモジュール",
      portals_eyebrow: "EXPLORE BY TRACK · 3つの専用ページへ直行",
      portals_title: "目的に合わせて、専用ページへ直接アクセス",
      portals_sub: "トップページはスタジオ全体の紹介に特化。ゲーム作品・ミニゲーム・企業AI変革はそれぞれ独立ページで詳しくご覧いただけます。",
      pt1_badge: "TRACK 01 · ゲーム＆アプリ",
      pt1_pill: "Steam · iOS · macOS",
      pt1_kicker: "ORIGINAL WORLDS & APPLE-NATIVE CRAFT",
      pt1_title: "オリジナルゲーム＆Appleネイティブアプリ",
      pt1_desc: "油彩カード開拓サバイバル、深夜のごっこデリバリー劇場、衝動買いを抑える静かな家計簿、macOSオープンソースツールまで広告・ガチャなしで制作。",
      pt1_c1: "スタッキング・レジェンズ",
      pt1_c2: "テイクアウト・オデッセイ",
      pt1_c3: "Worthii",
      pt1_c4: "ピックポケット・パパ",
      pt1_cta: "ゲーム＆アプリページへ",
      pt2_badge: "TRACK 02 · 即遊べるミニゲーム",
      pt2_kicker: "ZERO DOWNLOAD · 1秒でスタート",
      pt2_title: "毎日遊べるブラウザ・ミニゲーム広場",
      pt2_desc: "ダウンロード不要のHTML5ミニゲーム集。心地よい音響と2人対戦、シェアしたくなる結果レシートを無料で体験できます。",
      pt2_c1: "運命ドロー人生",
      pt2_c2: "スキル五目並べ",
      pt2_c3: "無刻印ブラインド打鍵",
      pt2_c4: "ぴったり50/50カット",
      pt2_cta: "ミニゲーム広場へ",
      pt3_badge: "TRACK 03 · 企業向けAIネイティブ変革",
      pt3_pill: "60モジュール・6劇場",
      pt3_kicker: "FULL ARCHITECTURE REFACTORING & ROI",
      pt3_title: "企業規模のAIネイティブ業務刷新",
      pt3_desc: "採用・物流配車・法務財務監査・店舗運営・デジタル社員統制まで、60個の組替可能AIモジュール、6つのライブ劇場、機密保護済みの実画面6事例を公開中。",
      pt3_c1: "コスト 50–85%+ 削減",
      pt3_c2: "処理 5×–30× 高速化",
      pt3_c3: "100% 事前監査",
      pt3_c4: "ソースコード完全帰属",
      pt3_cta: "企業AI変革ページへ",
      plate_cn_sub: "インディゲーム · Appleアプリ · ミニゲーム · 企業AIネイティブ変革",
      manifesto_p2: "トップはスタジオ全体の紹介に絞り、ゲーム作品と企業AI変革はそれぞれの専用ページへわかりやすく分離しています。"
    },
    "zh-Hant": {
      nav_studio: "總覽",
      nav_works: "遊戲與作品",
      nav_playables: "互動遊樂場",
      nav_solutions: "企業 AI 轉型",
      nav_contact: "合作聯絡",
      hero_eyebrow: "獨立創作者與工作室 · Steam & iOS 遊戲 · 蘋果應用 · 企業級 AI 原生轉型",
      hero_lead: "這裡是墨羽AI工作室的個人總站——先快速認識我們是誰、守什麼標準；想玩自研遊戲與蘋果應用，或考察企業級 AI 原生重構真實案例，點擊下方直接進入專屬獨立專題頁。",
      cta_explore_works: "進入遊戲與作品專題頁",
      cta_solutions: "進入企業 AI 轉型專題頁",
      stat_works_lbl: "旗艦原創作品與工具",
      stat_playables_lbl: "免下載互動小遊戲",
      stat_cases_lbl: "企業級 AI 模組",
      portals_eyebrow: "EXPLORE BY TRACK · 三大獨立板塊直達",
      portals_title: "按你的目的，直接進入專屬專題頁",
      portals_sub: "總站只做清爽整體介紹，遊戲玩家、小遊戲體驗者與企業轉型客戶各自擁有獨立、無干擾的專題空間。",
      pt1_badge: "板塊 01 · 遊戲與獨立應用",
      pt1_pill: "Steam · iOS · macOS",
      pt1_kicker: "ORIGINAL WORLDS & APPLE-NATIVE CRAFT",
      pt1_title: "原創獨立遊戲 & 蘋果原生應用",
      pt1_desc: "涵蓋 1897 油畫卡牌生存、深夜假外送劇場、克制反衝動消費記帳、哥德潛行喜劇與開源 macOS AI 伴侶——堅持手工視覺、零廣告零抽卡。",
      pt1_c1: "堆疊傳說",
      pt1_c2: "外賣呢",
      pt1_c3: "值得麼",
      pt1_c4: "扒手奶爸",
      pt1_cta: "進入遊戲與作品專題頁",
      pt2_badge: "板塊 02 · 每日互動小遊戲",
      pt2_kicker: "ZERO DOWNLOAD · 點開即玩",
      pt2_title: "每日互動小遊戲遊樂場",
      pt2_desc: "免下載、1 秒開玩的純前端互動神作：帶真實物理音效、雙人對戰與熱敏戰績小票，全平台免費開玩。",
      pt2_c1: "逆天改命",
      pt2_c2: "技能五子棋 1v1",
      pt2_c3: "無字母盲打",
      pt2_c4: "一刀分一半",
      pt2_cta: "進入互動遊樂場試玩",
      pt3_badge: "板塊 03 · 企業級 AI 原生轉型",
      pt3_pill: "60 模組 · 6 大劇場",
      pt3_kicker: "FULL ARCHITECTURE REFACTORING & ROI",
      pt3_title: "企業級 AI 原生轉型與系統重構",
      pt3_desc: "從底層流程、硬規則防線、多智能體協同到數位員工治理台整體重構：涵蓋 60 個可組合 AI 模組、6 大即時互動劇場與 6 套脫敏真實介面。",
      pt3_c1: "成本降 50–85%+",
      pt3_c2: "提速 5×–30×",
      pt3_c3: "100% 全量預審",
      pt3_c4: "源碼完全自主",
      pt3_cta: "進入企業 AI 轉型專題頁",
      plate_cn_sub: "獨立遊戲 · 蘋果原生應用 · 互動小遊戲 · 企業級 AI 原生重構",
      manifesto_p2: "我們特意把個人官網整理成清晰的總分結構：先在此了解我們的創作理念，再按需一鍵跳轉至遊戲專題頁、互動遊樂場或企業 AI 轉型專題頁。"
    }
  };
  Object.keys(HUB_SPOKE_I18N).forEach(function (lk) {
    if (I18N[lk]) {
      Object.keys(HUB_SPOKE_I18N[lk]).forEach(function (k) {
        I18N[lk][k] = HUB_SPOKE_I18N[lk][k];
      });
    }
  });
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
      var active = btn.getAttribute("data-hub-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Preserve explicit ?lang= query across internal ./works/ and ./solutions/ links
    var hasExplicitQuery = false;
    try { hasExplicitQuery = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
    document.querySelectorAll('a[href^="./solutions/"], a[href^="./works/"], a[href^="./play/"]').forEach(function (a) {
      var baseHref = a.getAttribute("data-base-href");
      if (!baseHref) {
        baseHref = a.getAttribute("href");
        a.setAttribute("data-base-href", baseHref);
      }
      if (hasExplicitQuery || persist) {
        var parts = baseHref.split("#");
        a.setAttribute("href", parts[0] + "?lang=" + encodeURIComponent(currentLang) + (parts[1] ? "#" + parts[1] : ""));
      }
    });

    updateDynamicCounts();
    updateAudioUi();
    renderLivePlayables();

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
          var flagship = json.works.filter(function (w) { return w.slug !== "yumo-playables"; });
          flagship.forEach(function (w) {
            if (w.kind === "app") apps++; else games++;
          });
          // Flagship games/apps + open-source Gemini Composer HUD (kept distinct from the Playables counter)
          worksMeta = { total: flagship.length + 1, games: games, apps: apps };
          updateDynamicCounts();
        })
        .catch(function () {});
    }
  }

  var PLAY_ORIGIN = "./play/";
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
  var livePlayables = FALLBACK_PLAYABLES.slice();

  function resolvePlayUrl(rel) {
    if (!rel) return PLAY_ORIGIN;
    if (/^https?:\/\//i.test(rel)) return rel;
    return PLAY_ORIGIN + rel.replace(/^\.\//, "");
  }

  function renderLivePlayables() {
    var d = dict();
    var useCn = currentLang === "zh-Hans" || currentLang === "zh-Hant";
    var list = (Array.isArray(livePlayables) && livePlayables.length) ? livePlayables : FALLBACK_PLAYABLES;

    var countEl = document.getElementById("playables-live-count");
    if (countEl && d.play_live_count) {
      countEl.textContent = d.play_live_count.replace("{n}", String(list.length));
    }
    var statPlayEl = document.getElementById("stat-playables-count");
    if (statPlayEl) {
      statPlayEl.textContent = String(list.length);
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

    var grid = document.getElementById("live-playables-grid");
    if (!grid) return;

    grid.innerHTML = "";
    list.slice(0, 12).forEach(function (g) {
      var a = document.createElement("a");
      a.className = "playable-mini-card";
      a.href = resolvePlayUrl(useCn ? g.url_cn : g.url_en);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("data-sfx", "click");

      var cover = document.createElement("div");
      cover.className = "playable-mini-cover";
      if (g.gradient) cover.style.background = g.gradient;
      if (g.cover) {
        var img = document.createElement("img");
        img.src = resolvePlayUrl(g.cover);
        img.alt = useCn ? (g.title_cn || g.title_en) : (g.title_en || g.title_cn);
        img.loading = "lazy";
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
      cta.textContent = d.play_card_cta || "Play Now →";

      body.appendChild(h3);
      body.appendChild(p);
      body.appendChild(cta);
      a.appendChild(cover);
      a.appendChild(body);
      grid.appendChild(a);
    });
  }

  function loadLivePlayablesManifest() {
    renderLivePlayables();
    if (Array.isArray(window.YUMO_GAMES) && window.YUMO_GAMES.length) {
      livePlayables = window.YUMO_GAMES.slice();
      renderLivePlayables();
      return;
    }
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

  function boot() {
    applyLanguage(detectLang(), false);
    loadLivePlayablesManifest();
    initInteractions();
    initAtelierCanvas();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

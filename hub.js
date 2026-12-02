/* 墨羽AI工作室 · YU MO AI LAB — Interactive Studio Flagship Engine
 * - 5-Language Native Transcreation (zh-Hans, en, ko, ja, zh-Hant) + BCP-47 OS auto-detect (en fallback)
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
      page_title: "墨羽AI工作室 · YU MO AI LAB — 独立游戏与苹果原生应用创作工坊",
      nav_studio: "关于工作室",
      nav_craft: "创作铁律",
      nav_works: "作品矩阵",
      nav_audio: "工坊原声",
      nav_channels: "官方频道",
      audio_off: "工坊原声 · 静音",
      audio_on: "工坊原声 · 播放中",
      hero_eyebrow: "独立游戏 × 苹果原生应用 · 小实验，真作品",
      hero_headline: "用手工匠心与 AI 协奏，雕琢每一座独立世界。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）是一家坚持全链路打磨的独立创作工坊——把鲜活的美术、会呼吸的声景和克制的交互做到极致，交付真正能长久陪伴你的游戏与应用。",
      cta_explore_works: "探索全部作品",
      cta_about_studio: "走进墨羽工坊",
      cta_listen_ost: "聆听工坊原声",
      cta_pause_ost: "暂停工坊原声",
      stat_works_lbl: "正式作品矩阵",
      stat_langs_lbl: "五语种原生创作",
      stat_platforms_lbl: "双端原生精雕",
      stat_noads_lbl: "广告与抽卡套路",
      story_eyebrow: "ABOUT THE STUDIO · 关于墨羽AI工作室",
      story_title: "小而真实的实验，打磨成能长久陪伴的作品。",
      story_sub: "我们不追流水线快餐，也不堆砌空洞概念——把每一个深夜灵光，做成真机上能玩、能用、耐得住细看与反复打开的成品。",
      plate_cn_badge: "中文官方品牌标识 · CHINESE IDENTITY",
      plate_cn_motto: "独立游戏 × 苹果原生应用",
      plate_en_badge: "英文官方视觉展板 · GLOBAL IDENTITY",
      plate_en_caption: "拉丝香槟金与深青釉交织的立体「YM」丝带主徽章——贯穿墨羽AI工作室全部游戏、应用与实验频道的统一视觉印记。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）诞生于一个纯粹的信念：AI 正为梦想插上翅膀，让独立创作者也能将心里的世界打磨成有温度、有手感的优质作品，分享给更多同频的人。",
      story_p2: "在这里，美术定调、声学混音、多语种文案与工程落地融为一体。每一款作品上线前都在真机上反复雕琢，拒绝半成品，也拒绝把用户当流量收割。",
      track_games_h: "高质感独立游戏",
      track_games_p: "从 1897 油画荒野卡牌生存、手绘哥特童话喜剧潜行，到会呼吸的城市外卖剧场——每一款都配完整世界观、原创配乐、良心免费试玩切片与一次买断制，覆盖 iOS 与 Steam。",
      track_apps_h: "静谧系苹果原生应用",
      track_apps_p: "坚持 Swift / SwiftUI 苹果原生工艺，把理性消费、生活习惯等日常工具做成温润解压的数字器物——核心功能免费好用，零广告追踪，支持 iPhone、iPad 与苹果生态组件。",
      track_lab_h: "开放实验与创作日志",
      track_lab_p: "在 YouTube、B站、小红书、TikTok 与抖音持续分享开发故事、实机游玩讲解与画面实验，让每一次灵光一闪都留下可复用的真实作品。",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大创作准则",
      craft_title: "每一款作品背后的硬标准",
      craft_sub: "无论是 326 张油画卡牌构筑，还是 3 秒算清工时的水彩沙漏，都守住同一条不妥协的审美与工程底线。",
      p1_h: "零模版手工美术",
      p1_p: "拒绝系统默认图标、Emoji 糊弄与廉价 AI 塑料感；每款作品都独立建立油画、手绘墨线或京都瓷釉水彩视觉语言。",
      p2_h: "会呼吸的声景与手感",
      p2_p: "为作品量身配置多首原声音乐、昼夜电台、黑胶氛围与细腻触感音效，让每一次点击都有真实的物理回响。",
      p3_h: "五语种独立创作",
      p3_p: "简中、英文、韩文、日文、繁中全部按各母语年轻语感分别撰稿，拒绝生硬机翻与繁简机转，做到自然说人话。",
      p4_h: "真双端原生适配",
      p4_p: "手机拇指热区、灵动岛安全区与桌面键鼠/手柄界面各自独立排布，绝不拿移动端界面简单拉伸敷衍大屏。",
      p5_h: "零广告零抽卡",
      p5_p: "远离强制弹窗与暗黑套路。游戏先痛快免费体验再一次买断，应用核心免费透明订阅，完整支持恢复购买与本地隐私。",
      p6_h: "全站动态作品同步",
      p6_p: "新作只需在墨羽中央注册表登记一次，全工作室所有官网的双层交替走马灯即自动同步登场，信息永远精准统一。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽作品陈列馆",
      works_heading: "同一座工坊雕琢的独立世界",
      works_pill_games: "{g} 款独立游戏",
      works_pill_apps: "{a} 款苹果原生应用",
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
      ch_eyebrow: "OFFICIAL CHANNELS · 官方频道与合作联络",
      ch_title: "追更实验幕后，或直接联系工作室",
      ch_sub: "关注我们的官方频道看实机开发与 3D 画面实验；媒体评测、博主合作与兑换码/Key 申请欢迎直接发邮件。",
      ch_yt: "海外开发日志、无缝 3D 渲染实验与实机短片",
      ch_bili: "中文开发日志、游玩讲解与创作幕后全过程",
      ch_xhs_tag: "小红书 · 点击一键复制账号",
      ch_xhs: "小红书号 495286617 · 轻点复制，看开发日记与作品幕后",
      ch_tt: "高光实机片段与视觉细节短视频",
      ch_dy_tag: "抖音 · 点击一键复制账号",
      ch_dy: "抖音号 990588775 · 轻点复制，看最新实机短片",
      ch_gh: "全系官方独立网站与实时作品数据源",
      ch_mail_tag: "媒体包与商务合作邮箱",
      ch_mail: "测评兑换码、Steam Key、媒体资料与合作洽谈",
      footer_motto: "小实验，真作品 · 墨羽AI工作室独立游戏与苹果原生应用矩阵。",
      footer_rights: "全部作品均为独立原创打磨。",
      toast_copied: "已复制抖音号：990588775",
      toast_copied_xhs: "已复制小红书号：495286617（墨羽AI工作室）",
      toast_emblem: "墨羽AI工作室 · YU MO AI LAB",
      toast_audio_on: "已开启工坊原声："
    },
    "en": {
      page_title: "YU MO AI LAB · 墨羽AI工作室 — Independent Game & App Craft Studio",
      nav_studio: "Studio",
      nav_craft: "Craft",
      nav_works: "Works",
      nav_audio: "OST",
      nav_channels: "Channels",
      audio_off: "Sound Off",
      audio_on: "Playing OST",
      hero_eyebrow: "INDEPENDENT CRAFT ATELIER · SMALL EXPERIMENTS, REAL BUILDS",
      hero_headline: "Handcrafted Indie Worlds & Quiet Apple-Native Tools.",
      hero_lead: "YU MO AI LAB (墨羽AI工作室) pairs human art direction, tactile soundscapes, and disciplined AI workflows to craft original games and calm everyday apps built to stay on your home screen.",
      cta_explore_works: "Explore Studio Works",
      cta_about_studio: "Inside the Atelier",
      cta_listen_ost: "Play Studio Soundscape",
      cta_pause_ost: "Pause Soundscape",
      stat_works_lbl: "Flagship Works",
      stat_langs_lbl: "Authored Locales",
      stat_platforms_lbl: "Dual-End Native",
      stat_noads_lbl: "Ads & Gacha",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "Small Experiments. Built to Endure.",
      story_sub: "We skip disposable templates and hype vaporware—turning sharp late-night prototypes into tactile, device-proven worlds you actually want to return to.",
      plate_cn_badge: "OFFICIAL CHINESE IDENTITY · 中文标识",
      plate_cn_motto: "Indie Games × Apple-Native Apps",
      plate_en_badge: "OFFICIAL GLOBAL IDENTITY · 英文主视觉",
      plate_en_caption: "Our sculptural brushed-gold & deep-teal YM ribbon—the shared craft mark unifying every game, app, and devlog channel.",
      story_p1: "YU MO AI LAB (墨羽AI工作室) was born from a heartfelt belief: AI gives wings to creative dreams, empowering an independent creator to turn imagined worlds into soulful, tactile works worth sharing with people everywhere.",
      story_p2: "Here, art direction, original sound, five-language craft, and native engineering move together as one—every title is refined on real hardware before release, never shipped half-baked and never built to exploit players.",
      track_games_h: "Handcrafted Indie Games",
      track_games_p: "Oil-painted frontier card builders, hand-inked gothic comedy stealth, and cozy circadian worlds—complete with original scores, generous free chapters, and honest one-time buyouts on iOS & Steam.",
      track_apps_h: "Quiet Apple-Native Apps",
      track_apps_p: "Engineered natively in Swift & SwiftUI for iPhone, iPad, and Apple widgets—transforming everyday decisions into ceramic-calm, zero-tracking companions with free core utility.",
      track_lab_h: "Open Craft Lab & Devlogs",
      track_lab_p: "We share devlogs, gameplay walkthroughs, and visual craft studies across YouTube, Bilibili, RedNote (Xiaohongshu), TikTok, and Douyin.",
      craft_eyebrow: "ATELIER DISCIPLINE · HOW WE BUILD",
      craft_title: "Six Standards Behind Every Release",
      craft_sub: "Whether a 326-card frontier world or a 3-second hourglass companion, every title clears the exact same craft bar.",
      p1_h: "Bespoke Art, Zero Slop",
      p1_p: "No stock icons, no Emoji UI, no recycled boilerplate. Each work invents its own painterly, hand-inked, or ceramic visual identity.",
      p2_h: "Living Sound & Tactile Weight",
      p2_p: "Custom multi-track scores, circadian Lo-Fi radio, vinyl crackle, and physical audio feedback make every interaction feel alive.",
      p3_h: "Five Authored Languages",
      p3_p: "English, Simplified & Traditional Chinese, Korean, and Japanese are written natively for each audience—zero stiff machine translation.",
      p4_h: "True Dual-End Ergonomics",
      p4_p: "Thumb arcs and Dynamic Island safe zones on mobile, mouse hover and controller ergonomics on desktop—never stretched ports.",
      p5_h: "Zero Ads, Zero Dark Patterns",
      p5_p: "Try generously for free, unlock once cleanly on games, or choose transparent PRO on apps—always with native Restore Purchases.",
      p6_h: "Live Central Portfolio Sync",
      p6_p: "Every new release registers once in our central studio hub and propagates dynamically across every product site's dual-row marquee.",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽作品陈列馆",
      works_heading: "Worlds Crafted Inside Our Atelier",
      works_pill_games: "{g} Indie Games",
      works_pill_apps: "{a} Apple-Native Apps",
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
      ch_eyebrow: "OFFICIAL CHANNELS · CONNECT",
      ch_title: "Follow the Experiments. Reach the Studio.",
      ch_sub: "Watch real build logs and seamless 3D loops—or email directly for press kits, creator Offer Codes, Steam keys, and collaborations.",
      ch_yt: "Devlogs, seamless 3D loops & real gameplay reels",
      ch_bili: "Chinese devlogs, gameplay walkthroughs & studio stories",
      ch_xhs_tag: "RedNote / 小红书 · Tap to Copy ID",
      ch_xhs: "RedNote ID: 495286617 · Tap to copy & follow daily dev diaries",
      ch_tt: "Short visual craft showcases & real-device clips",
      ch_dy_tag: "Douyin · Tap to Copy ID",
      ch_dy: "Douyin ID: 990588775 · Tap to copy with one click",
      ch_gh: "Official product websites & live studio portfolio feed",
      ch_mail_tag: "Press & Direct Email",
      ch_mail: "Review Offer Codes, Steam keys, press assets & inquiries",
      footer_motto: "Small Experiments. Real Builds. Handcrafted Indie Games & Apple-Native Apps.",
      footer_rights: "Every work crafted independently.",
      toast_copied: "Copied Douyin ID: 990588775",
      toast_copied_xhs: "Copied RedNote ID: 495286617 (墨羽AI工作室)",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "Now playing: "
    },
    "ko": {
      page_title: "YU MO AI LAB · 모우 AI 스튜디오 — 인디 게임 & Apple 네이티브 앱 공방",
      nav_studio: "스튜디오",
      nav_craft: "제작 철학",
      nav_works: "작품 라인업",
      nav_audio: "오리지널 OST",
      nav_channels: "공식 채널",
      audio_off: "사운드 꺼짐",
      audio_on: "OST 재생 중",
      hero_eyebrow: "인디 크래프트 스튜디오 · 작은 실험, 진짜 완성작",
      hero_headline: "손맛 살아있는 인디 세계와 차분한 Apple 네이티브 앱.",
      hero_lead: "YU MO AI LAB(墨羽AI工作室)은 아트 디렉션, 오리지널 사운드, 그리고 AI의 창의적 가능성을 더해 오래 곁에 두고 싶은 게임과 일상 앱을 빚어내는 독립 스튜디오입니다.",
      cta_explore_works: "작품 라인업 보기",
      cta_about_studio: "스튜디오 이야기",
      cta_listen_ost: "공방 OST 듣기",
      cta_pause_ost: "OST 일시정지",
      stat_works_lbl: "대표 작품",
      stat_langs_lbl: "5개국어 현지 창작",
      stat_platforms_lbl: "모바일·데스크톱 네이티브",
      stat_noads_lbl: "광고·가챠 없음",
      story_eyebrow: "ABOUT THE STUDIO · YU MO AI LAB",
      story_title: "작은 실험에서 시작해 오래 남는 작품으로.",
      story_sub: "찍어내는 템플릿 대신, 한밤중의 아이디어를 실제 기기에서 매끄럽게 숨 쉬는 완성품으로 끝까지 밀어붙입니다.",
      plate_cn_badge: "중문 공식 브랜드 로고 · CHINESE IDENTITY",
      plate_cn_motto: "인디 게임 × Apple 네이티브 앱",
      plate_en_badge: "글로벌 공식 비주얼 · GLOBAL IDENTITY",
      plate_en_caption: "브러시드 샴페인 골드와 깊은 청록 에나멜이 교차하는 입체 YM 리본 엠블럼—모든 게임과 앱, 개발 로그를 잇는 스튜디오 인장입니다.",
      story_p1: "YU MO AI LAB(墨羽AI工作室)은 순수한 믿음에서 출발했습니다. AI가 꿈에 날개를 달아 주는 시대, 독립 창작자도 마음속 세계를 따뜻하고 완성도 높은 작품으로 빚어 더 많은 사람과 나눌 수 있다고 믿습니다.",
      story_p2: "이곳에서는 아트 디렉션, 오리지널 사운드, 5개국어 현지화, 네이티브 개발이 하나로 이어집니다. 모든 작품은 실제 기기에서 끝까지 다듬어 내놓으며 미완성 타협을 거부합니다.",
      track_games_h: "손맛 살아있는 인디 게임",
      track_games_p: "유화풍 서부 카드 생존, 손그림 고딕 코미디 잠입, 시간대에 따라 숨 쉬는 배달 극장까지—충실한 무료 체험과 깔끔한 1회 구매로 iOS와 Steam에 선보입니다.",
      track_apps_h: "차분한 Apple 네이티브 앱",
      track_apps_p: "Swift·SwiftUI 네이티브로 빚어낸 iPhone·iPad 일상 도구. 핵심 기능은 무료로, 광고·추적 없이 투명하게 제공합니다.",
      track_lab_h: "오픈 크래프트 랩 & 데브로그",
      track_lab_p: "개발 이야기, 실기 플레이 해설과 비주얼 실험을 YouTube, Bilibili, 샤오홍슈(RedNote), TikTok, Douyin에 투명하게 공유합니다.",
      craft_eyebrow: "ATELIER DISCIPLINE · 6가지 제작 원칙",
      craft_title: "모든 출시작 뒤에 놓인 6가지 기준",
      craft_sub: "326장의 카드 세계든 3초 만에 계산하는 모래시계 앱이든, 타협 없는 동일한 품질 기준을 지킵니다.",
      p1_h: "템플릿 없는 독자 아트",
      p1_p: "기본 아이콘이나 흔한 템플릿 대신, 작품마다 유화·잉크 드로잉·교토 수채화 등 고유한 화풍을 처음부터 설계합니다.",
      p2_h: "살아 숨 쉬는 사운드와 타격감",
      p2_p: "직접 구성한 멀티 트랙 OST, 시간대별 Lo-Fi 라디오, 바이닐 질감과 섬세한 효과음으로 클릭마다 생동감을 더합니다.",
      p3_h: "5개국어 독립 현지화",
      p3_p: "한국어, 영어, 일본어, 중국어 간체·번체 모두 번역투 없는 자연스럽고 생생한 현지 표현으로 직접 다듬습니다.",
      p4_h: "모바일·데스크톱 맞춤 설계",
      p4_p: "폰의 엄지 동선·다이나믹 아일랜드와 PC 마우스·컨트롤러 UI를 각각 별도로 설계합니다.",
      p5_h: "광고·다크패턴 제로",
      p5_p: "강제 광고나 뽑기 유도 없이, 충분히 즐겨본 뒤 납득하고 선택할 수 있는 정직한 구매 구조를 지킵니다.",
      p6_h: "중앙 실시간 포트폴리오 연동",
      p6_p: "새 작품이 공식 등록되면 스튜디오 모든 사이트의 양방향 마키에 자동으로 함께 소개됩니다.",
      works_kicker: "LIVE STUDIO CATALOG · 스튜디오 작품관",
      works_heading: "같은 공방에서 빚어낸 독립 세계들",
      works_pill_games: "인디 게임 {g}종",
      works_pill_apps: "Apple 네이티브 앱 {a}종",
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
      ch_eyebrow: "OFFICIAL CHANNELS · 공식 채널 & 문의",
      ch_title: "제작 실험을 팔로우하고 스튜디오와 연결하세요",
      ch_sub: "개발 로그와 3D 비주얼 실험을 확인하거나, 리뷰 코드·Steam 키·협업 문의를 메일로 바로 보내실 수 있어요.",
      ch_yt: "글로벌 데브로그, 3D 심리스 루프 & 실기 영상",
      ch_bili: "중문 개발 로그, 플레이 해설 & 비하인드 스토리",
      ch_xhs_tag: "샤오홍슈(RedNote) · 클릭해 ID 복사",
      ch_xhs: "ID: 495286617 · 클릭해 복사하고 개발 일지 만나기",
      ch_tt: "짧은 비주얼 크래프트 & 실기 하이라이트",
      ch_dy_tag: "Douyin · 클릭해 ID 복사",
      ch_dy: "Douyin ID: 990588775 · 원클릭 복사",
      ch_gh: "공식 웹사이트 & 실시간 포트폴리오 피드",
      ch_mail_tag: "프레스 & 협업 이메일",
      ch_mail: "리뷰 코드, Steam 키, 프레스킷 및 비즈니스 문의",
      footer_motto: "Small Experiments. Real Builds. 인디 게임 & Apple 네이티브 앱 스튜디오.",
      footer_rights: "모든 작품은 독립적으로 직접 제작합니다.",
      toast_copied: "Douyin ID 복사 완료: 990588775",
      toast_copied_xhs: "샤오홍슈 ID 복사 완료: 495286617 (墨羽AI工作室)",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "재생 중: "
    },
    "ja": {
      page_title: "YU MO AI LAB · 墨羽AIスタジオ — インディーゲーム＆Appleネイティブアプリ工房",
      nav_studio: "スタジオ",
      nav_craft: "制作哲学",
      nav_works: "作品一覧",
      nav_audio: "サウンド",
      nav_channels: "公式SNS",
      audio_off: "サウンドOFF",
      audio_on: "BGM再生中",
      hero_eyebrow: "インディークラフト工房 · 小さな実験を、本物の作品へ",
      hero_headline: "手触りのあるインディー世界と、静かなAppleネイティブ道具。",
      hero_lead: "YU MO AI LAB（墨羽AI工作室）は、人の美意識とオリジナル音響、そしてAIがもたらす創造の翼を掛け合わせ、長く手元に置きたくなるゲームとアプリを創る独立スタジオです。",
      cta_explore_works: "作品ラインナップを見る",
      cta_about_studio: "スタジオについて",
      cta_listen_ost: "工房サウンドを聴く",
      cta_pause_ost: "サウンドを止める",
      stat_works_lbl: "代表作品",
      stat_langs_lbl: "5言語ネイティブ執筆",
      stat_platforms_lbl: "モバイル＆PC最適化",
      stat_noads_lbl: "広告・ガチャなし",
      story_eyebrow: "ABOUT THE STUDIO · 墨羽AIスタジオ",
      story_title: "小さな実験を、色褪せない作品へ磨き上げる。",
      story_sub: "量産テンプレートではなく、深夜のひらめきを実機で心地よく動く完成品まで徹底的に仕上げます。",
      plate_cn_badge: "中国語公式ロゴ · CHINESE IDENTITY",
      plate_cn_motto: "インディーゲーム × Appleネイティブアプリ",
      plate_en_badge: "グローバル公式ビジュアル · GLOBAL IDENTITY",
      plate_en_caption: "ヘアライン金と深い青釉が織りなす立体YMリボン。すべてのゲーム、アプリ、開発ログを貫くスタジオの紋章です。",
      story_p1: "YU MO AI LAB（墨羽AI工作室）の原点は、ひとつの真っ直ぐな想いです。AIが夢に翼を授けてくれる時代だからこそ、個人のクリエイターでも心の中にある世界を手触り豊かな良作へと仕上げ、より多くの人に届けられると信じています。",
      story_p2: "ここではアートディレクション、オリジナル音響、5言語の自然な言葉選び、ネイティブ実装が一体となって進みます。実機で納得いくまで磨き上げ、妥協のない作品だけを送り出します。",
      track_games_h: "手触りにこだわるインディーゲーム",
      track_games_p: "油彩の開拓カード生存、手描きゴシック潜入コメディ、時間とともに息づく出前シアターまで。たっぷり遊べる無料体験と買い切り設計でiOSとSteamへ展開します。",
      track_apps_h: "静謐なAppleネイティブアプリ",
      track_apps_p: "Swift / SwiftUIで組んだiPhone・iPad向け道具。買い物の迷いを解きほぐすような、広告・追跡ゼロの心地よい日常アプリを届けます。",
      track_lab_h: "オープン実験室＆開発ログ",
      track_lab_p: "開発ストーリーや実機プレイ解説、ビジュアル実験をYouTube・Bilibili・RED(小紅書)・TikTok・Douyinで継続発信しています。",
      craft_eyebrow: "ATELIER DISCIPLINE · 6つの制作信条",
      craft_title: "すべての作品を支える6つの約束",
      craft_sub: "326枚のカード世界でも、3秒で時給換算する砂時計でも、妥協のない同じ品質基準を貫きます。",
      p1_h: "テンプレートなしの独自アート",
      p1_p: "汎用アイコンや絵文字頼みを排し、作品ごとに油彩・ペン画・京都水彩といった固有のビジュアル世界をゼロから組み上げます。",
      p2_h: "息づくサウンドと操作の手応え",
      p2_p: "専用マルチトラック楽曲、時間帯別Lo-Fiラジオ、レコードの質感と繊細な効果音で、触れるたびに心地よい手応えを届けます。",
      p3_h: "5言語それぞれの独立ライティング",
      p3_p: "日本語・英語・韓国語・簡体字・繁体字を機械翻訳に頼らず、各地域の自然なリズムと言葉選びで書き起こします。",
      p4_h: "スマホとPC、それぞれの最適設計",
      p4_p: "親指の動線やDynamic Island対応と、マウス・コントローラー操作を別々に設計。単なる引き伸ばし移植は行いません。",
      p5_h: "広告ゼロ・誠実な買い切りと透明性",
      p5_p: "強制広告やガチャ誘導は一切なし。しっかり試してから納得して解放でき、購入の復元にも万全に対応します。",
      p6_h: "全サイト連動のリアルタイム展示",
      p6_p: "新作を中央レジストリへ登録するだけで、既存すべての公式サイトの2段マーキーへ自動反映されます。",
      works_kicker: "LIVE STUDIO CATALOG · スタジオ作品館",
      works_heading: "同じアトリエから生まれた世界たち",
      works_pill_games: "インディーゲーム {g}作",
      works_pill_apps: "Appleネイティブアプリ {a}作",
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
      ch_eyebrow: "OFFICIAL CHANNELS · 公式SNS＆お問い合わせ",
      ch_title: "制作の実験を追いかける、スタジオへ連絡する",
      ch_sub: "開発ログや3Dループ実験のフォローはもちろん、レビュー用コード・Steamキー・取材のご相談もメールでお気軽にどうぞ。",
      ch_yt: "開発ログ、3Dシームレスループ＆実機映像",
      ch_bili: "中国語開発ログ、実機プレイ解説＆制作の舞台裏",
      ch_xhs_tag: "RED / 小紅書 · タップでIDをコピー",
      ch_xhs: "ID：495286617 · ワンタップでコピーして開発日記をチェック",
      ch_tt: "短尺ビジュアル＆実機ハイライト",
      ch_dy_tag: "Douyin · タップでIDをコピー",
      ch_dy: "Douyin ID：990588775 · ワンタップコピー",
      ch_gh: "公式Webサイト群＆リアルタイム作品フィード",
      ch_mail_tag: "広報・お問い合わせメール",
      ch_mail: "レビューコード、Steamキー、取材・コラボのご相談",
      footer_motto: "Small Experiments. Real Builds. インディーゲーム＆Appleネイティブアプリ工房。",
      footer_rights: "すべての作品を独立して制作しています。",
      toast_copied: "Douyin IDをコピーしました：990588775",
      toast_copied_xhs: "RED(小紅書) IDをコピーしました：495286617（墨羽AI工作室）",
      toast_emblem: "YU MO AI LAB · 墨羽AI工作室",
      toast_audio_on: "再生中："
    },
    "zh-Hant": {
      page_title: "墨羽AI工作室 · YU MO AI LAB — 獨立遊戲與蘋果原生應用創作工坊",
      nav_studio: "關於工作室",
      nav_craft: "創作鐵律",
      nav_works: "作品矩陣",
      nav_audio: "工坊原聲",
      nav_channels: "官方頻道",
      audio_off: "工坊原聲 · 靜音",
      audio_on: "工坊原聲 · 播放中",
      hero_eyebrow: "獨立遊戲 × 蘋果原生應用 · 小實驗，真作品",
      hero_headline: "以手工匠心與 AI 協奏，雕琢每一座獨立世界。",
      hero_lead: "墨羽AI工作室（YU MO AI LAB）是一間堅持全流程手工打磨的獨立創作工坊——把鮮活美術、會呼吸的聲景與克制手感做到位，交出真正值得長久留存的遊戲與軟體。",
      cta_explore_works: "探索全部作品",
      cta_about_studio: "走進墨羽工坊",
      cta_listen_ost: "聆聽工坊原聲",
      cta_pause_ost: "暫停工坊原聲",
      stat_works_lbl: "正式作品矩陣",
      stat_langs_lbl: "五語種獨立撰稿",
      stat_platforms_lbl: "雙端原生精雕",
      stat_noads_lbl: "廣告與抽卡套路",
      story_eyebrow: "ABOUT THE STUDIO · 關於墨羽AI工作室",
      story_title: "小而真實的實驗，打磨成能長久陪伴的作品。",
      story_sub: "我們不做換皮快餐，也不兜售空殼概念——把每一個深夜靈感，做成實機上順手好玩、經得起細看與反覆開啟的成品。",
      plate_cn_badge: "中文官方品牌識別 · CHINESE IDENTITY",
      plate_cn_motto: "獨立遊戲 × 蘋果原生應用",
      plate_en_badge: "英文官方視覺展板 · GLOBAL IDENTITY",
      plate_en_caption: "拉絲香檳金與深青釉交織的立體「YM」絲帶主徽章——貫穿墨羽AI工作室所有遊戲、應用與實驗頻道的統一品牌印記。",
      story_p1: "墨羽AI工作室（YU MO AI LAB）源自一個純粹的信念：AI 正為夢想插上翅膀，讓獨立創作者也能把心裡的世界打磨成有溫度、有手感的優質作品，分享給更多同頻的人。",
      story_p2: "在這裡，美術定調、聲學混音、五語種文案與工程實作融為一體。每款作品上架前都在實機反覆打磨，拒絕半成品，也拒絕把玩家當流量收割。",
      track_games_h: "高質感獨立遊戲",
      track_games_p: "從 1897 油畫荒野卡牌生存、手繪哥德童話喜劇潛行，到會呼吸的城市外送劇場——每款都配有完整世界觀、原創配樂、誠意免費體驗與一次買斷制，橫跨 iOS 與 Steam。",
      track_apps_h: "靜謐系蘋果原生應用",
      track_apps_p: "堅持 Swift / SwiftUI 蘋果原生工藝，將理性消費等日常小工具化作溫潤解壓的數位器物——核心功能免費順手、零廣告追蹤，支援 iPhone、iPad 與小工具生態。",
      track_lab_h: "開放實驗與開發日誌",
      track_lab_p: "於 YouTube、B站、小紅書、TikTok 與抖音持續分享開發故事、實機遊玩講解與視覺實驗，讓每次靈光一閃都留下經得起細看的真實作品。",
      craft_eyebrow: "ATELIER DISCIPLINE · 工坊六大創作準則",
      craft_title: "每款作品背後的硬標準",
      craft_sub: "無論是 326 張油畫卡牌構築，還是 3 秒換算工時的水彩沙漏，都守住同一條不妥協的審美與品質底線。",
      p1_h: "零模板手工美術",
      p1_p: "拒絕系統預設圖示、Emoji 充數與廉價 AI 塑膠感；每款作品皆獨立建立油畫、手繪墨線或京都瓷釉水彩語彙。",
      p2_h: "會呼吸的聲景與手感",
      p2_p: "量身打造多首原聲音樂、晝夜電台、黑膠氛圍與細膩觸感音效，讓每次點擊都有真實物理回饋。",
      p3_h: "五語種獨立撰稿",
      p3_p: "繁中、簡中、英文、韓文、日文全數依在地年輕母語語感分別撰寫，嚴禁生硬機翻與簡轉繁直套。",
      p4_h: "真雙端原生適配",
      p4_p: "手機拇指熱區、動態島安全區與桌面鍵鼠／手把介面各自獨立編排，絕不把手機版直接拉伸硬塞大螢幕。",
      p5_h: "零廣告零抽卡",
      p5_p: "遠離強迫彈窗與暗黑套路。遊戲先痛快免費體驗再一次買斷，應用核心免費並提供透明訂閱與恢復購買。",
      p6_h: "全站動態作品同步",
      p6_p: "新作只需於墨羽中央註冊表登記一次，全工作室所有官網的雙層交替走馬燈即自動同步登場。",
      works_kicker: "LIVE STUDIO CATALOG · 墨羽作品陳列館",
      works_heading: "同一座工坊雕琢的獨立世界",
      works_pill_games: "{g} 款獨立遊戲",
      works_pill_apps: "{a} 款蘋果原生應用",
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
      ch_eyebrow: "OFFICIAL CHANNELS · 官方頻道與合作聯絡",
      ch_title: "追更實驗幕後，或直接聯絡工作室",
      ch_sub: "追蹤官方頻道收看開發紀錄與 3D 實驗短片；媒體評測、創作者合作與兌換碼／Key 申請歡迎來信。",
      ch_yt: "全球開發日誌、無縫 3D 實驗與實機影片",
      ch_bili: "中文開發紀錄、遊玩講解與創作幕後解析",
      ch_xhs_tag: "小紅書 · 點擊一鍵複製帳號",
      ch_xhs: "小紅書號 495286617 · 輕點複製，收看開發日記與幕後",
      ch_tt: "高光實機片段與視覺細節短影音",
      ch_dy_tag: "抖音 · 點擊一鍵複製帳號",
      ch_dy: "抖音號 990588775 · 輕點一鍵複製",
      ch_gh: "全系列官方網站與即時作品資料源",
      ch_mail_tag: "媒體包與商務合作信箱",
      ch_mail: "評測兌換碼、Steam Key、媒體素材與合作洽談",
      footer_motto: "小實驗，真作品 · 墨羽AI工作室獨立遊戲與蘋果原生應用矩陣。",
      footer_rights: "所有作品皆為獨立原創手工打磨。",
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
  var worksMeta = { total: 4, games: 3, apps: 1 };
  var burstFn = null;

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

      // Ambient gold & emerald-teal floating dust + delicate constellation threads near pointer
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

      // Click ripples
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

      // Sparks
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

    // Cursor radial spotlight on tilt cards
    document.querySelectorAll(".tilt-card").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (ev.clientX - rect.left) + "px");
        card.style.setProperty("--my", (ev.clientY - rect.top) + "px");
      });
    });

    // Subtle 3D tilt on Hero Brand Monument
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

    // Hero emblem chime + gold particle burst
    var emblemBtn = document.getElementById("emblem-trigger");
    if (emblemBtn) {
      emblemBtn.addEventListener("click", function () {
        playSfx("bell");
        var rect = emblemBtn.getBoundingClientRect();
        if (burstFn) burstFn(rect.left + rect.width / 2, rect.top + rect.height / 2);
        showToast(dict().toast_emblem);
      });
    }

    // Audio toggle & track selection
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

    // Language switchers
    document.querySelectorAll("[data-hub-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        playSfx("click");
        applyLanguage(btn.getAttribute("data-hub-lang"), true);
      });
    });

    // Social ID copy cards (Xiaohongshu 495286617 + Douyin 990588775) with burst + chime
    document.querySelectorAll(".channel-card-copy[data-copy]").forEach(function (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var val = copyBtn.getAttribute("data-copy") || "";
        var toastKey = copyBtn.getAttribute("data-toast-key") || "toast_copied";
        playSfx("reveal");
        if (val && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(val).catch(function () {});
        }
        var rect = copyBtn.getBoundingClientRect();
        if (burstFn) burstFn(rect.left + rect.width / 2, rect.top + rect.height / 2);
        copyBtn.classList.add("copied");
        showToast(dict()[toastKey] || dict().toast_copied);
        setTimeout(function () { copyBtn.classList.remove("copied"); }, 1800);
      });
    });

    // Subtle click SFX on primary links
    document.querySelectorAll("[data-sfx]").forEach(function (el) {
      el.addEventListener("click", function () { playSfx(el.getAttribute("data-sfx")); });
    });

    // Live OS language change when no explicit override exists
    window.addEventListener("languagechange", function () {
      var hasQ = false, hasSaved = false;
      try { hasQ = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
      try { hasSaved = Boolean(normalizeLang(localStorage.getItem(STORAGE_KEY))); } catch (_) {}
      if (!hasQ && !hasSaved) applyLanguage(detectLang(), false);
    });

    // Scroll reveal observer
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

    // Sync live works count dynamically from portfolio.json so adding a 5th/6th work updates counters automatically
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

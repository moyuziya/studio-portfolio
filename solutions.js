/* 墨羽AI工作室 · YU MO AI LAB — Dedicated Custom AI & Full-Stack Solutions Engine
 * - 5-Language Native Transcreation synced seamlessly with hub.js via yumo_hub_lang_manual
 * - Interactive Case Study Filtering + Localized 1-Click Brief Prefill + Live Mailto & Clipboard Composer
 */
(function () {
  "use strict";

  var STORAGE_KEY = "yumo_hub_lang_manual";

  var I18N = {
    "zh-Hans": {
      page_title: "定制案例与项目合作 — 墨羽AI工作室 · YU MO AI LAB",
      seal_title: "墨羽随形草书印",
      nav_home: "← 返回工作室主页",
      nav_home_short: "← 工作室主页",
      nav_cases: "脱敏案例",
      nav_engagement: "合作方式",
      nav_inquiry: "发起需求",
      hero_eyebrow: "墨羽AI工作室 · 企业级 AI 与全栈项目定制",
      hero_title: "经过真实一线验证的工程能力，为你交付真正能跑起来的成品。",
      hero_lead: "除了自研 Steam / iOS 独立游戏与苹果原生应用，墨羽AI工作室也承接精选商业项目——覆盖企业多智能体 AI 系统、审批风控核查、实时业务驾驶舱、macOS 工具与五语种旗舰官网。",
      cta_cases: "浏览 6 大脱敏案例",
      cta_brief: "1 分钟生成项目需求单",
      nda_strip: "严格保密承诺（NDA）：下方全部企业工程案例均已完成彻底去客户化与行业抽象处理，绝不透露任何合作方名称、内部地址或真实业务数据。",
      cases_eyebrow: "ANONYMIZED ENGINEERING PORTFOLIO · 精选脱敏项目档案",
      cases_title: "六套真实落地架构：覆盖企业运营、财务风控与增长基建",
      flt_all: "全部案例 (6)",
      flt_ops: "AI 运营与协同",
      flt_audit: "财务风控与审批",
      flt_bi: "BI 驾驶舱与增长",
      lbl_challenge: "业务痛点",
      lbl_arch: "架构解法",
      lbl_outcome: "交付价值",
      btn_similar: "按此方向定制同类方案 →",
      ref_prefix: "参考案例：",
      c1_badge: "案例 01 · AI 招聘运营",
      c2_badge: "案例 02 · 供应链调度塔",
      c3_badge: "案例 03 · 财务风控核查",
      c4_badge: "案例 04 · 连锁门店运营",
      c5_badge: "案例 05 · 目标与 BI 驾驶舱",
      c6_badge: "案例 06 · 增长基建与开源工具",
      c1_svg_aria: "多岗位 AI 原生招聘操作系统架构示意图",
      c2_svg_aria: "多岗位任务派单与价值核算指挥塔架构示意图",
      c3_svg_aria: "审批资料与差旅里程 AI 核查中台架构示意图",
      c4_svg_aria: "合作门店 AI 运营助手与智能订货架构示意图",
      c5_svg_aria: "组织目标全景作战台与实时指标驾驶舱架构示意图",
      c6_svg_aria: "全局自动化营销中枢与 macOS 原生 AI 悬浮伴侣架构示意图",
      c1_l1: "多门店需求接入",
      c1_l2: "AI 初筛与排期核心",
      c1_l3: "实时招聘漏斗驾驶舱",
      c1_sector: "连锁零售 · 多区域用工协同",
      c1_scope: "全栈 Web + AI 智能体 + IM 联动",
      c1_h: "多岗位 AI 原生招聘操作系统",
      c1_lead: "把分散在几十个门店表格和群聊里的招聘流程，收拢为带 AI 简历初筛、面试协同与漏斗看板的一体化招聘中台。",
      c1_chal: "跨区域门店高频招人靠人工传表格、刷聊天记录，筛选口径不一，管理者难以实时看清各环节流失卡点。",
      c1_arch: "搭建结构化用工需求入口、基于硬性条件与 AI 综合评分的初筛引擎、企业 IM 面试提醒机器人及分权限招聘驾驶舱。",
      c1_out: "各区域筛选标准统一可复核，缺口与进度一屏直达，整套源码与操作手册完全归合作方自主可控。",
      c1_t1: "AI 简历初筛",
      c1_t2: "实时漏斗看板",
      c1_t3: "企业 IM 联动",
      c1_t4: "分角色权限隔离",
      c2_l1: "班次任务池",
      c2_l2: "多岗智能派单",
      c2_l3: "透明价值核算台账",
      c2_sector: "大型供应链 · 中心仓现场调度",
      c2_scope: "实时指挥塔 + 透明核算台账",
      c2_h: "多岗位任务派单与价值核算指挥塔",
      c2_lead: "面向高吞吐仓储班次的实时智能派单、时效异常预警与透明工作量价值台账，一屏统筹现场调度与绩效结算。",
      c2_chal: "分拣、质检、出库多岗之间靠口头交接、月底手工算工分，容易出现忙闲不均、异常积压和结算争议。",
      c2_arch: "构建规则与负载双驱动的实时派单引擎、超时预警面板、岗位卡片执行流，以及每笔任务可溯源的价值核算台账。",
      c2_out: "班组长一屏看穿瓶颈并动态调配，一线员工当班就能看清自己的工作产出与价值认领，大幅减少核对扯皮。",
      c2_t1: "实时派单引擎",
      c2_t2: "超时异常预警",
      c2_t3: "可溯源价值台账",
      c2_t4: "班次效率分析",
      c3_l1: "报销与里程单据",
      c3_l2: "硬规则 + AI 双重防线",
      c3_l3: "人工终审异常队列",
      c3_sector: "企业财务合规 · 智能审批风控",
      c3_scope: "审批接口打通 + 预算池防线 + AI 核查",
      c3_h: "审批资料与差旅里程 AI 核查中台",
      c3_lead: "针对费用报销、差旅里程与共享预算额度，搭建自动预审核查中台，在人工终审前自动标出缺漏、路线偏差与超额风险。",
      c3_chal: "财务和审批人每天要人工翻大量发票、附件和路线记录，既容易看花眼漏审，又很难实时卡死跨表单的共享预算上限。",
      c3_arch: "采用「硬公式/共享预算池 + AI 附件与路线异常核查」双层架构，自动生成人话版风险摘要，把终审决定权稳稳留给人工。",
      c3_out: "把审核精力集中在真正有异常的单据上，预算上限数学级刚性兜底，每一条核查结论均可回溯留痕。",
      c3_t1: "共享预算池卡控",
      c3_t2: "附件与里程核查",
      c3_t3: "费控开放接口打通",
      c3_t4: "人工终审门禁",
      c4_l1: "门店日常经营信号",
      c4_l2: "辅助补货下单",
      c4_l3: "自动周期诊断简报",
      c4_sector: "连锁加盟 · 合作门店运营支持",
      c4_scope: "门店中台 + AI 运营副驾 + 下单流",
      c4_h: "合作门店 AI 运营助手与智能订货引擎",
      c4_lead: "面向多门店运营团队，把每日销量与库存异动直接转化为补货下单建议、滞销缺货诊断提示与周期复盘报告。",
      c4_chal: "运营同学同时照看多家合作门店，临近截单前很难靠人工逐一核对每个品类的断货、滞销积压与毛利异动。",
      c4_arch: "构建多店经营雷达、基于销量趋势的辅助订货草稿流、异常品类标红诊断，以及带人工确认把关的一键下发机制。",
      c4_out: "让经验型运营沉淀为可复制的数据驱动标准动作，减少突发断货与过量囤货，显著提速门店复盘沟通。",
      c4_t1: "智能补货建议",
      c4_t2: "滞销与缺货预警",
      c4_t3: "自动经营简报",
      c4_t4: "多门店统一工作台",
      c5_l1: "目标树全景雷达",
      c5_l2: "实时 BI 指标联调",
      c5_l3: "周复盘因果闭环",
      c5_sector: "高管治理 · 目标运营与 BI 看板",
      c5_scope: "全景作战台 + BI 联调 + 复盘引擎",
      c5_h: "组织目标全景作战台与实时指标攻坚驾驶舱",
      c5_lead: "把年度目标、季度里程碑、实时 BI 数据指标与结构化周复盘融进一张活的作战图，告别每周手工拼汇报材料。",
      c5_chal: "目标系统、BI 看板和复盘文档各自割裂，管理层开复盘会前要花大量时间核对口径和手工截图。",
      c5_arch: "通过只读鉴权接口实时拉通目标进度与看板数据，构建里程碑风险雷达、证据直达链接以及标准化因果复盘工作流。",
      c5_out: "进度、风险、责任与指标口径同屏实时可查，复盘真正聚焦找原因、拿动作，而不是花时间搬运数据。",
      c5_t1: "OKR 全景视图",
      c5_t2: "BI 指标实时同步",
      c5_t3: "延期风险雷达",
      c5_t4: "证据链可核查",
      c6_l1: "Cloudflare 边缘统计",
      c6_l2: "多平台合规守门",
      c6_l3: "macOS 悬浮伴侣",
      c6_sector: "一人公司 · 独立团队与出海增长",
      c6_scope: "边缘统计 + 增长中枢 + macOS 原生工具",
      c6_h: "全局自动化营销中枢 & macOS 原生 AI 悬浮伴侣",
      c6_lead: "我们自己每天都在用的公开实战体系：无 Cookie 的 Cloudflare Worker + D1 官网统计、18 平台合规字数守门，以及 GitHub 开源的 macOS AI 桌面伴侣。",
      c6_chal: "小团队和出海产品需要低成本、零追踪风险的官网归因统计，以及贴合日常 AI 工作的轻量桌面辅助工具。",
      c6_arch: "自研极轻边缘统计脚本（Cloudflare Worker + D1）、本地 SQLite 增长中枢与自动化规则校验，并搭配原生 macOS 灵动悬浮 HUD。",
      c6_out: "支撑墨羽全系官网近零云成本实时监控，macOS 工具已完整开源在 GitHub，代码质量公开可验。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18 平台规则守门",
      c6_t3: "macOS 原生悬浮 HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 透明灵活的合作模式",
      eng_title: "四种合作方式，按你的业务节奏精准切入",
      eng_sub: "不捆绑冗余人月、不堆砌空话概念——从 1 周快跑验证的 AI 工作流，到完整生产系统、苹果/Steam 作品与旗舰官网，按阶段清楚交付。",
      e1_pace: "1–3 周 · 快速见效",
      e1_h: "AI 智能体与工作流自动化",
      e1_p: "围绕审批核查、自动汇总、IM 机器人、跨表数据联动与硬规则护栏快速上线，直接替团队省下每天重复人工。",
      e2_pace: "2–6 周 · 完整落地",
      e2_h: "企业定制中台与高管驾驶舱",
      e2_p: "从原型、高审美界面到后端接口与权限台账全栈交付，覆盖招聘、派单调度、门店运营与 BI 指标作战台。",
      e3_pace: "按里程碑交付",
      e3_h: "苹果应用 / macOS 工具 / 独立游戏",
      e3_p: "Swift / SwiftUI 原生开发、macOS 桌面效率软件、Godot 4 独立游戏原型与 Steam / iOS 双端上架全链路合作。",
      e4_pace: "1–2 周 · 上线即转化",
      e4_h: "五语种博物馆级官网与增长站",
      e4_p: "中英日韩繁原生母语撰稿、双端定制视觉动效、第一方无 Cookie 流量统计与全渠道转化归因闭环。",
      inq_eyebrow: "COMMISSION & INQUIRY · 1 分钟发起定制需求",
      inq_title: "说说你的项目，快速为你出方案",
      inq_sub: "点选下方的合作方向与期望节奏，右侧会自动生成一份清晰的需求单——一键拉起邮件直发，或复制发小红书/微信沟通，零注册、零追踪。",
      inq_step1: "1. 你想定制什么方向？（可多选）",
      inq_step2: "2. 期望推进节奏",
      inq_step3: "3. 补充几句你的背景、目标或参考案例（选填）",
      tr_ai: "企业 AI 智能体与审批自动化",
      tr_sys: "定制业务中台 / 数据驾驶舱",
      tr_apple: "iOS / iPadOS / macOS 原生应用",
      tr_game: "Steam / iOS 独立游戏共研",
      tr_web: "五语种旗舰官网与增长站",
      tm_fast: "1–2 周快速出原型",
      tm_std: "1–2 个月完整生产交付",
      tm_part: "长期深度顾问/共研",
      tm_exp: "先聊思路评估可行性",
      inq_preview_badge: "实时生成需求单",
      g_nda: "默认签署严格 NDA 保密协议，绝不外泄任何业务细节",
      g_direct: "工作室主理人兼架构师直接对接，无中间商层层转包",
      g_source: "完整交付可自主运维的源码仓库、部署文档与后续支持",
      inq_send_mail: "一键打开邮件直发",
      inq_copy_btn: "一键复制需求单",
      pill_copy_email: "复制邮箱：moyuziya@163.com",
      pill_copy_xhs: "复制小红书号：495286617",
      placeholder_notes: "例如：我们希望做一套每月处理几百张单据的 AI 预审中台，或者一套面向海外市场的五语种产品官网……",
      brief_header: "【墨羽AI工作室 · 项目定制咨询单】",
      brief_lbl_tracks: "意向方向：",
      brief_lbl_time: "期望节奏：",
      brief_lbl_notes: "需求简述：",
      brief_default_note: "（暂未填写补充说明，欢迎先沟通需求细节与排期）",
      brief_subject: "项目定制咨询 — 墨羽AI工作室",
      toast_copied_brief: "需求单已复制！可直接粘贴到邮件、微信或小红书发给我",
      toast_copied_val: "已复制：",
      toast_prefilled: "已为你选中同类方案并定位到需求单",
      footer_motto: "小实验，真作品 · Steam / iOS 独立游戏、苹果原生应用与企业 AI 定制工坊。",
      footer_rights: "全部作品与商业定制方案均严守保密协议、独立原创交付。"
    },
    "en": {
      page_title: "Custom AI Solutions & Engineering Cases — YU MO AI LAB · 墨羽AI工作室",
      seal_title: "YU MO Ink Seal",
      nav_home: "← Studio Home",
      nav_home_short: "← Home",
      nav_cases: "Case Blueprints",
      nav_engagement: "Engagement",
      nav_inquiry: "Start Brief",
      hero_eyebrow: "YU MO AI LAB · Custom AI & Full-Stack Engineering",
      hero_title: "Real Production Systems — Architected to Ship & Scale.",
      hero_lead: "Beyond our own Steam & iOS games and Apple-native apps, YU MO AI LAB takes on select commercial projects: multi-agent AI platforms, enterprise operational cockpits, approval guardrails, macOS utilities, and 5-locale flagship sites.",
      cta_cases: "Explore 6 Anonymized Cases",
      cta_brief: "Build a 1-Minute Project Brief",
      nda_strip: "Strict NDA Discipline: every enterprise case below is fully anonymized and abstracted by industry—zero confidential client names, internal endpoints, or real operational numbers are ever disclosed.",
      cases_eyebrow: "ANONYMIZED ENGINEERING PORTFOLIO · SELECTED CASE DOSSIERS",
      cases_title: "Six Proven Architectures Across Operations, Finance & Growth",
      flt_all: "All Cases (6)",
      flt_ops: "AI Operations",
      flt_audit: "Finance & Audit",
      flt_bi: "BI & Growth",
      lbl_challenge: "Challenge",
      lbl_arch: "Architecture",
      lbl_outcome: "Delivered Value",
      btn_similar: "Commission Similar System →",
      ref_prefix: "Ref: ",
      c1_badge: "CASE 01 · AI OPERATIONS",
      c2_badge: "CASE 02 · SUPPLY CHAIN TOWER",
      c3_badge: "CASE 03 · FINANCE & COMPLIANCE",
      c4_badge: "CASE 04 · PARTNER STORE OPS",
      c5_badge: "CASE 05 · STRATEGY & BI COCKPIT",
      c6_badge: "CASE 06 · PUBLIC & OPEN-SOURCE",
      c1_svg_aria: "AI Recruiting Operating System architecture blueprint diagram",
      c2_svg_aria: "Multi-role warehouse dispatch and value accounting tower architecture diagram",
      c3_svg_aria: "AI expense, mileage, and approval compliance hub architecture diagram",
      c4_svg_aria: "Partner store AI co-pilot and smart ordering engine architecture diagram",
      c5_svg_aria: "Panoramic OKR and real-time KPI relay cockpit architecture diagram",
      c6_svg_aria: "Autonomous growth hub and native macOS AI HUD architecture diagram",
      c1_l1: "Multi-Branch Intake",
      c1_l2: "AI Screening Core",
      c1_l3: "Hiring Funnel Cockpit",
      c1_sector: "Chain Retail · Multi-Region Workforce Ops",
      c1_scope: "Full-Stack Web + AI Agents + IM Bot",
      c1_h: "AI-Native Recruiting & Talent Operating System",
      c1_lead: "Turned fragmented branch spreadsheets and manual resume triage into a single AI-assisted recruiting cockpit with live regional funnel transparency.",
      c1_chal: "High-frequency frontline & office hiring across dozens of branches relied on scattered chats and spreadsheets, leaving recruiters blind to bottlenecks.",
      c1_arch: "Structured requisition intake, AI rubric-based candidate screening, automated enterprise IM interview notifications, and role-scoped visual funnel dashboards.",
      c1_out: "Consistent screening standards across regions, live headcount-vs-pipeline visibility, and clean ownable source code handed directly to the client team.",
      c1_t1: "AI Candidate Scoring",
      c1_t2: "Live Funnel Cockpit",
      c1_t3: "IM Workspace Sync",
      c1_t4: "Role Access Control",
      c2_l1: "Shift Queue",
      c2_l2: "Multi-Role Routing",
      c2_l3: "Value & Payout Ledger",
      c2_sector: "Supply Chain · Central Warehouse Operations",
      c2_scope: "Real-Time Command Tower + Ledger",
      c2_h: "Multi-Role Dispatch & Value Accounting Command Tower",
      c2_lead: "Unified multi-role shift dispatching, exception alerts, and transparent workload-to-value accounting for high-throughput fulfillment hubs.",
      c2_chal: "Sorting, inspection, and outbound roles relied on verbal handoffs and end-of-month manual tallies, causing uneven workloads and disputed credit.",
      c2_arch: "Live command console combining rule-based dispatch queues, SLA countdown alerts, role-specific task flows, and an auditable task-to-value settlement ledger.",
      c2_out: "Supervisors spot bottlenecks in real time while frontline staff see clear, verifiable output credit each shift with zero end-of-month friction.",
      c2_t1: "Live Dispatch Console",
      c2_t2: "SLA Escalation",
      c2_t3: "Transparent Value Ledger",
      c2_t4: "Shift Analytics",
      c3_l1: "Claims & Receipts",
      c3_l2: "Rule + AI Shield",
      c3_l3: "Audit Decision Queue",
      c3_sector: "Corporate Finance & Admin Compliance",
      c3_scope: "Approval API + Quota Engine + AI Audit",
      c3_h: "AI Expense, Mileage & Approval Compliance Hub",
      c3_lead: "Automated pre-audit verification for travel mileage, reimbursement documents, and shared budget pools—catching missing evidence and over-quota claims before sign-off.",
      c3_chal: "Finance reviewers spent hours manually checking receipts, mileage logs, and shared departmental quotas across disconnected approval forms.",
      c3_arch: "Deterministic shared budget-pool math paired with AI document verification, route checks, plain-language anomaly summaries, and human final approval.",
      c3_out: "Focuses human attention strictly on genuine exceptions while enforcing mathematical budget ceilings with full auditability.",
      c3_t1: "Shared Quota Control",
      c3_t2: "Document & Mileage Check",
      c3_t3: "Expense API Bridge",
      c3_t4: "Human Sign-Off Gate",
      c4_l1: "Daily Store Signals",
      c4_l2: "Assisted Replenishment",
      c4_l3: "Partner Briefing",
      c4_sector: "Franchise Retail · Partner Store Operations",
      c4_scope: "Partner Portal + AI Co-Pilot + Ordering Flow",
      c4_h: "Partner Store AI Co-Pilot & Smart Ordering Platform",
      c4_lead: "Equips managed-operations teams with automated daily store diagnostics, replenishment order staging, and proactive partner performance briefings.",
      c4_chal: "Operators juggling multiple partner stores struggled to spot subtle stockouts, overstock drifts, and demand shifts ahead of daily ordering cutoffs.",
      c4_arch: "Unified multi-store radar combining sales anomaly alerts, guided SKU replenishment drafts, diagnostic scorecards, and human confirmation gates.",
      c4_out: "Turns intuition-heavy store ops into a repeatable data-backed workflow—reducing stockout surprises and accelerating partner reviews.",
      c4_t1: "Assisted Ordering",
      c4_t2: "Overstock & Stockout Alerts",
      c4_t3: "Auto Briefings",
      c4_t4: "Multi-Store Workbench",
      c5_l1: "Goal Tree Radar",
      c5_l2: "Live BI Telemetry",
      c5_l3: "Review Loop",
      c5_sector: "Executive Governance · Goal & BI Telemetry",
      c5_scope: "Panoramic Cockpit + BI Sync + Review Engine",
      c5_h: "Panoramic OKR & Real-Time KPI Relay Cockpit",
      c5_lead: "Connects annual objectives, quarterly milestones, live BI metric snapshots, and structured weekly retrospectives inside one live executive war room.",
      c5_chal: "Leadership reviews wasted hours reconciling stale spreadsheets, scattered cloud docs, and BI dashboards that rarely aligned with current OKRs.",
      c5_arch: "Read-verified API sync from goal and BI platforms into an interactive relay cockpit with deadline risk flags, evidence links, and causal review loops.",
      c5_out: "Zero manual slide stitching: managers inspect real milestone health, metric readiness, and root-cause blockers in seconds.",
      c5_t1: "Panoramic OKR Tree",
      c5_t2: "Live BI Connectors",
      c5_t3: "Risk Radar",
      c5_t4: "Audit-Ready Evidence",
      c6_l1: "Cloudflare Edge D1",
      c6_l2: "Compliance Gates",
      c6_l3: "macOS Floating HUD",
      c6_sector: "Indie Studios · Global SaaS & Creator Tools",
      c6_scope: "Edge Telemetry + Growth Hub + macOS App",
      c6_h: "Autonomous Growth Command Hub & Native macOS AI HUD",
      c6_lead: "Our own public engineering stack: cookie-free Cloudflare Worker + D1 site analytics, 18-platform compliance governance, and open-source macOS AI overlays.",
      c6_chal: "Lean global teams need clean first-party analytics, multi-platform publishing guardrails, and lightweight AI desktop visibility without bloated SaaS overhead.",
      c6_arch: "Zero-cookie edge collector on Cloudflare Workers + D1, SQLite local-first growth command center with strict validators, plus native macOS HUD overlay.",
      c6_out: "Powers all YU MO AI LAB sites daily at near-zero cloud cost—and our macOS companion is open-sourced on GitHub for transparent code inspection.",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18-Platform Guard",
      c6_t3: "Native macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · TRANSPARENT ENGAGEMENT",
      eng_title: "Four Ways to Commission YU MO AI LAB",
      eng_sub: "No bloated agency overhead—pick the exact scope for your stage, from a fast 1–3 week AI workflow sprint to a full production platform, Steam/iOS build, or flagship site.",
      e1_pace: "1–3 Weeks · Fast ROI",
      e1_h: "AI Agents & Workflow Automation",
      e1_p: "Automate document pre-audits, IM bots, multi-source reporting, and deterministic rule guardrails connected directly to your existing stack.",
      e2_pace: "2–6 Weeks · Production",
      e2_h: "Custom Business Systems & Cockpits",
      e2_p: "End-to-end internal portals, dispatch towers, recruiting OS, and executive KPI/OKR dashboards built with clean architecture and role controls.",
      e3_pace: "Milestone-Based",
      e3_h: "Apple Apps, macOS Tools & Indie Games",
      e3_p: "Swift/SwiftUI iOS & macOS engineering, Godot 4 game prototyping, dual-platform Steam/iOS porting, and global App Store / Steamworks release prep.",
      e4_pace: "1–2 Weeks · Launch-Ready",
      e4_h: "5-Locale Flagship Sites & Telemetry",
      e4_p: "Editorial-grade product websites across 5 natively authored languages, press kits, interactive motion, and first-party cookie-free Cloudflare analytics.",
      inq_eyebrow: "COMMISSION & INQUIRY · 1-MINUTE PROJECT BRIEF",
      inq_title: "Tell Us What You Want to Build.",
      inq_sub: "Pick your tracks and timeline below—we'll compose a crisp brief you can send via email in one click or copy into RedNote / WeChat. Zero logins or tracking forms.",
      inq_step1: "1. Project Tracks (select one or more)",
      inq_step2: "2. Target Timeline",
      inq_step3: "3. Brief Context or Reference Case (Optional)",
      tr_ai: "Enterprise AI Agents & Audit",
      tr_sys: "Business Cockpit / Internal Portal",
      tr_apple: "iOS / iPadOS / macOS Native App",
      tr_game: "Steam / iOS Game Co-Dev",
      tr_web: "5-Locale Flagship Website",
      tm_fast: "Fast Proof (1–2 Weeks)",
      tm_std: "Full Production (1–2 Months)",
      tm_part: "Long-Term Partner",
      tm_exp: "Exploratory Chat",
      inq_preview_badge: "LIVE INQUIRY BRIEF",
      g_nda: "Strict NDA confidentiality by default — zero client data disclosure",
      g_direct: "Direct founder-architect execution — zero agency middlemen",
      g_source: "Full ownable source code, clean runbooks & ongoing support",
      inq_send_mail: "Open Pre-Filled Email",
      inq_copy_btn: "Copy Brief Text",
      pill_copy_email: "Copy Email: moyuziya@163.com",
      pill_copy_xhs: "Copy RedNote ID: 495286617",
      placeholder_notes: "e.g. We need an AI pre-audit hub for monthly expense claims, or a 5-language Steam game launch site...",
      brief_header: "[YU MO AI LAB · Project Commission Brief]",
      brief_lbl_tracks: "Selected Tracks: ",
      brief_lbl_time: "Target Timeline: ",
      brief_lbl_notes: "Project Notes: ",
      brief_default_note: "(No extra notes yet — happy to discuss goals, scope, and schedule.)",
      brief_subject: "Project Commission Inquiry — YU MO AI LAB",
      toast_copied_brief: "Project brief copied! Ready to paste into email or chat.",
      toast_copied_val: "Copied: ",
      toast_prefilled: "Pre-selected matching track in the project brief below",
      footer_motto: "Small Experiments. Real Builds. Steam & iOS Games, Apple-Native Apps & Custom AI Engineering.",
      footer_rights: "All works & commercial deliveries crafted independently under strict confidentiality."
    },
    "ko": {
      page_title: "맞춤형 AI 솔루션 & 구축 사례 — YU MO AI LAB · 모우 AI 스튜디오",
      seal_title: "모우 스튜디오 낙관 인장",
      nav_home: "← 스튜디오 홈",
      nav_home_short: "← 홈으로",
      nav_cases: "구축 사례",
      nav_engagement: "협업 방식",
      nav_inquiry: "의뢰 작성",
      hero_eyebrow: "YU MO AI LAB · 맞춤형 AI & 풀스택 엔지니어링",
      hero_title: "실무 현장에서 검증된 아키텍처를 귀사의 프로젝트로 구현합니다.",
      hero_lead: "Steam·iOS 인디 게임과 Apple 네이티브 앱 제작에 더해, 기업용 멀티 에이전트 AI, 운영 커맨드 타워, 결재 자동 감사, macOS 도구 및 5개국어 공식 사이트 구축을 선별 수주합니다.",
      cta_cases: "비식별 사례 6선 보기",
      cta_brief: "1분 프로젝트 브리프 작성",
      nda_strip: "엄격한 NDA 원칙: 아래 기업 사례는 고객사 식별 정보, 내부 도메인, 실제 영업 수치를 모두 제거하고 설계 구조와 구현 역량만 투명하게 공개합니다.",
      cases_eyebrow: "ANONYMIZED ENGINEERING PORTFOLIO · 비식별 구축 아카이브",
      cases_title: "운영·재무·그로스 현장에서 검증된 6대 엔지니어링 아키텍처",
      flt_all: "전체 사례 (6)",
      flt_ops: "AI 운영·협업",
      flt_audit: "재무·결재 감사",
      flt_bi: "BI 콕핏·그로스",
      lbl_challenge: "핵심 과제",
      lbl_arch: "아키텍처 해법",
      lbl_outcome: "기대 효과",
      btn_similar: "유사 시스템 의뢰하기 →",
      ref_prefix: "참고 사례: ",
      c1_badge: "사례 01 · AI 채용 운영",
      c2_badge: "사례 02 · 물류 배차 타워",
      c3_badge: "사례 03 · 재무·결재 감사",
      c4_badge: "사례 04 · 가맹점 운영",
      c5_badge: "사례 05 · 전략·BI 콕핏",
      c6_badge: "사례 06 · 그로스·오픈소스",
      c1_svg_aria: "AI 네이티브 채용 운영체제 아키텍처 다이어그램",
      c2_svg_aria: "다직군 물류 배차 및 가치 정산 커맨드 타워 아키텍처 다이어그램",
      c3_svg_aria: "AI 경비·마일리지·결재 감사 허브 아키텍처 다이어그램",
      c4_svg_aria: "파트너 매장 AI 코파일럿 및 스마트 발주 엔진 아키텍처 다이어그램",
      c5_svg_aria: "전사 OKR 파노라마 및 실시간 KPI 콕핏 아키텍처 다이어그램",
      c6_svg_aria: "자율 그로스 허브 및 macOS AI 플로팅 HUD 아키텍처 다이어그램",
      c1_l1: "다점포 채용 접수",
      c1_l2: "AI 스크리닝 코어",
      c1_l3: "채용 퍼널 콕핏",
      c1_sector: "체인 리테일 · 다지역 인력 운영",
      c1_scope: "풀스택 웹 + AI 에이전트 + 메신저 봇",
      c1_h: "AI 네이티브 채용 & 인재 운영체제",
      c1_lead: "매장별 엑셀과 채팅에 흩어진 채용 과정을 AI 서류 스크리닝·면접 조율·실시간 퍼널 대시보드로 통합했습니다.",
      c1_chal: "다지역 매장 채용이 수기 시트에 의존해 심사 기준이 제각각이고 병목 구간을 실시간 파악하기 어려웠습니다.",
      c1_arch: "구조화된 채용 요청 접수, AI 기준표 기반 후보자 스크리닝, 사내 메신저 자동 알림 및 권한별 퍼널 콕핏을 구현했습니다.",
      c1_out: "전 지역 심사 기준을 일관되게 유지하고, 채용 공백과 진행 현황을 한눈에 파악하며 소스를 자체 보유할 수 있습니다.",
      c1_t1: "AI 후보자 스코어링",
      c1_t2: "실시간 퍼널 콕핏",
      c1_t3: "사내 메신저 연동",
      c1_t4: "역할 기반 권한",
      c2_l1: "교대 작업 큐",
      c2_l2: "다직군 자동 배차",
      c2_l3: "투명 가치 원장",
      c2_sector: "물류 공급망 · 중앙 물류 허브",
      c2_scope: "실시간 커맨드 타워 + 정산 원장",
      c2_h: "다직군 스마트 배차 & 가치 정산 커맨드 타워",
      c2_lead: "대규모 물류 교대 작업을 실시간 배차하고 SLA 이상 경보와 투명한 작업량-보상 정산 원장을 한 화면에 통합했습니다.",
      c2_chal: "분류·검수·출고 간 구두 인계와 월말 수기 집계로 업무 편중과 성과 인정 분쟁이 잦았습니다.",
      c2_arch: "규칙 기반 배차 큐, 지연 경보 보드, 직무별 실행 카드와 추적 가능한 작업-가치 정산 원장을 단일 콘솔로 묶었습니다.",
      c2_out: "관리자는 병목을 즉시 조정하고, 현장 인원은 당일 실적을 투명하게 확인해 월말 정산 갈등을 크게 줄입니다.",
      c2_t1: "실시간 배차 콘솔",
      c2_t2: "SLA 지연 경보",
      c2_t3: "투명 가치 정산",
      c2_t4: "교대 효율 분석",
      c3_l1: "증빙·마일리지 접수",
      c3_l2: "규칙 + AI 이중 방패",
      c3_l3: "최종 승인 예외 큐",
      c3_sector: "기업 재무·컴플라이언스 · 결재 운영",
      c3_scope: "결재 API + 예산 한도 엔진 + AI 감사",
      c3_h: "AI 경비·마일리지·결재 자료 감사 허브",
      c3_lead: "출장 마일리지, 영수증 첨부, 공유 예산 한도를 사전 자동 검증해 최종 결재 전 누락과 초과 리스크를 걸러냅니다.",
      c3_chal: "재무 담당자가 흩어진 결재 문서의 영수증·이동거리·예산 잔액을 일일이 대조하느라 피로도와 누락 위험이 높았습니다.",
      c3_arch: "수학적 공유 예산 풀 가드레일과 AI 문서·경로 이상 탐지를 결합하고, 쉬운 요약과 함께 최종 승인권은 사람에게 남겼습니다.",
      c3_out: "담당자가 실제 예외 건에만 집중할 수 있으며, 예산 초과를 원천 차단하고 모든 판단 근거를 기록합니다.",
      c3_t1: "공유 예산 풀 제어",
      c3_t2: "증빙·경로 검증",
      c3_t3: "경비 API 연동",
      c3_t4: "사람 최종 승인 게이트",
      c4_l1: "일일 매장 신호",
      c4_l2: "스마트 발주 추천",
      c4_l3: "정기 진단 브리핑",
      c4_sector: "프랜차이즈 리테일 · 파트너 매장 운영",
      c4_scope: "파트너 포털 + AI 코파일럿 + 발주 플로우",
      c4_h: "파트너 매장 AI 코파일럿 & 스마트 발주 엔진",
      c4_lead: "일일 매출·재고 이상 신호를 발주 초안 추천, 매장 헬스 진단, 정기 파트너 브리핑으로 자동 연결합니다.",
      c4_chal: "여러 가맹점을 맡은 운영자가 마감 전 품절 위험과 재고 과잉을 수동으로 모두 잡아내기 어려웠습니다.",
      c4_arch: "다점포 이상 탐지 레이더, 수요 추세 기반 발주 초안, 진단 스코어카드 및 운영자 확인 게이트를 구축했습니다.",
      c4_out: "감에 의존하던 매장 운영을 데이터 기반 표준 루틴으로 전환해 결품과 과잉 재고를 동시에 줄입니다.",
      c4_t1: "스마트 발주 초안",
      c4_t2: "재고 과잉·품절 경보",
      c4_t3: "자동 경영 브리핑",
      c4_t4: "다점포 통합 워크벤치",
      c5_l1: "목표 트리 레이더",
      c5_l2: "실시간 BI 연동",
      c5_l3: "주간 회고 루프",
      c5_sector: "경영 거버넌스 · OKR & BI 텔레메트리",
      c5_scope: "파노라마 콕핏 + BI 동기화 + 회고 엔진",
      c5_h: "전사 OKR 파노라마 & 실시간 KPI 릴레이 콕핏",
      c5_lead: "연간 목표, 분기별 마일스톤, 실시간 BI 수치와 주간 원인 분석을 하나의 경영 대시보드로 연결했습니다.",
      c5_chal: "목표 문서와 BI 대시보드가 따로 놀아 회의 때마다 수기 캡처와 수치 대조에 큰 시간이 소모됐습니다.",
      c5_arch: "읽기 검증 API로 목표와 BI 지표를 동기화하고, 마감 리스크 레이더·증거 링크·구조화 회고 흐름을 통합했습니다.",
      c5_out: "슬라이드 짜깁기 없이 실시간 진척도, 지표 누락 여부와 근본 원인을 몇 초 만에 점검합니다.",
      c5_t1: "OKR 파노라마 트리",
      c5_t2: "실시간 BI 커넥터",
      c5_t3: "리스크 레이더",
      c5_t4: "감사 가능한 증거 링크",
      c6_l1: "Cloudflare 엣지 D1",
      c6_l2: "플랫폼 규정 게이트",
      c6_l3: "macOS 플로팅 HUD",
      c6_sector: "인디 스튜디오 · 글로벌 SaaS & 크리에이터",
      c6_scope: "엣지 분석 + 그로스 허브 + macOS 앱",
      c6_h: "자율 그로스 커맨드 허브 & 네이티브 macOS AI HUD",
      c6_lead: "당사가 매일 실전 운용하는 공개 스택: 쿠키리스 Cloudflare Worker + D1 통계, 18개 플랫폼 규정 가드, GitHub 오픈소스 macOS AI HUD.",
      c6_chal: "소규모 글로벌 팀은 무거운 SaaS 비용 없이 깔끔한 자체 유입 통계와 가벼운 AI 데스크톱 도구가 필요합니다.",
      c6_arch: "Cloudflare Worker + D1 퍼스트파티 수집기, SQLite 로컬 그로스 허브와 네이티브 macOS 플로팅 오버레이를 결합했습니다.",
      c6_out: "스튜디오 전 사이트를 사실상 무료에 가까운 클라우드 비용으로 모니터링하며, macOS HUD는 GitHub에서 코드 품질을 직접 확인할 수 있습니다.",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18개 플랫폼 가드",
      c6_t3: "네이티브 macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 투명한 협업 방식",
      eng_title: "프로젝트 단계에 맞는 4가지 의뢰 옵션",
      eng_sub: "불필요한 거품 없이 1~3주 단기 AI 자동화부터 풀스택 사내 시스템, Apple/Steam 개발, 5개국어 공식 사이트까지 명확하게 납품합니다.",
      e1_pace: "1~3주 · 빠른 성과",
      e1_h: "AI 에이전트 & 워크플로 자동화",
      e1_p: "문서 사전 감사, 메신저 봇, 자동 리포트 및 규칙 가드레일을 기존 업무 도구에 직접 연결합니다.",
      e2_pace: "2~6주 · 실전 구축",
      e2_h: "맞춤형 업무 시스템 & 경영 콕핏",
      e2_p: "채용 OS, 배차 타워, 가맹 운영 포털, 실시간 KPI/OKR 대시보드를 권한 설계까지 풀스택으로 완성합니다.",
      e3_pace: "마일스톤 정산",
      e3_h: "Apple 앱, macOS 도구 & 인디 게임",
      e3_p: "Swift/SwiftUI 네이티브 앱, Godot 4 게임 프로토타입, Steam·iOS 듀얼 포팅 및 글로벌 스토어 출시 지원.",
      e4_pace: "1~2주 · 즉시 론칭",
      e4_h: "5개국어 플래그십 사이트 & 통계",
      e4_p: "5개국어 현지 창작 웹사이트, 프레스킷, 인터랙션 연출 및 쿠키리스 Cloudflare 엣지 애널리틱스 구축.",
      inq_eyebrow: "COMMISSION & INQUIRY · 1분 프로젝트 브리프",
      inq_title: "만들고 싶은 프로젝트를 간단히 알려주세요.",
      inq_sub: "원하는 분야와 일정을 고르면 깔끔한 의뢰서가 자동 완성됩니다. 원클릭 이메일 발송 또는 복사 후 메신저로 바로 보낼 수 있어요.",
      inq_step1: "1. 희망 프로젝트 분야 (복수 선택 가능)",
      inq_step2: "2. 목표 일정",
      inq_step3: "3. 간단한 배경이나 참고 사례 (선택)",
      tr_ai: "기업용 AI 에이전트 & 결재 자동화",
      tr_sys: "맞춤형 업무 포털 / KPI 콕핏",
      tr_apple: "iOS / iPadOS / macOS 네이티브 앱",
      tr_game: "Steam / iOS 인디 게임 공동 개발",
      tr_web: "5개국어 플래그십 웹사이트",
      tm_fast: "빠른 프로토타입 (1~2주)",
      tm_std: "본격 프로덕션 (1~2개월)",
      tm_part: "장기 기술 파트너십",
      tm_exp: "가벼운 사전 상담",
      inq_preview_badge: "실시간 의뢰서 미리보기",
      g_nda: "기본 NDA 비밀유지 계약 — 고객사 데이터·정보 외부 유출 제로",
      g_direct: "스튜디오 대표 겸 아키텍트가 직접 설계·개발 — 하청 없는 원팀 실행",
      g_source: "자체 운영 가능한 전체 소스코드, 매뉴얼 및 사후 유지보수 지원",
      inq_send_mail: "이메일 바로 열기",
      inq_copy_btn: "의뢰서 복사하기",
      pill_copy_email: "이메일 복사: moyuziya@163.com",
      pill_copy_xhs: "샤오홍슈 ID 복사: 495286617",
      placeholder_notes: "예: 월 수백 건의 경비 증빙을 사전 점검하는 AI 허브, 또는 5개국어 Steam 게임 공식 사이트가 필요합니다...",
      brief_header: "[YU MO AI LAB · 프로젝트 의뢰 브리프]",
      brief_lbl_tracks: "희망 분야: ",
      brief_lbl_time: "목표 일정: ",
      brief_lbl_notes: "상세 메모: ",
      brief_default_note: "(추가 메모 없음 — 먼저 방향과 일정부터 편하게 논의하고 싶습니다.)",
      brief_subject: "프로젝트 의뢰 문의 — YU MO AI LAB",
      toast_copied_brief: "의뢰서가 복사되었습니다! 이메일이나 메신저에 바로 붙여넣으세요.",
      toast_copied_val: "복사 완료: ",
      toast_prefilled: "유사한 분야를 아래 의뢰서에 자동으로 선택해 두었습니다",
      footer_motto: "Small Experiments. Real Builds. Steam·iOS 게임, Apple 앱 & 맞춤형 AI 스튜디오.",
      footer_rights: "모든 작품과 상업 납품은 철저한 비밀유지 아래 독립 제작합니다."
    },
    "ja": {
      page_title: "AI受託事例＆開発相談 — YU MO AI LAB · 墨羽AIスタジオ",
      seal_title: "墨羽スタジオ落款印",
      nav_home: "← スタジオTOP",
      nav_home_short: "← TOPへ",
      nav_cases: "匿名化事例",
      nav_engagement: "依頼プラン",
      nav_inquiry: "開発相談",
      hero_eyebrow: "YU MO AI LAB · AI＆フルスタック受託開発",
      hero_title: "現場で稼働し続けるAI・業務システムを、企画から本番実装まで。",
      hero_lead: "Steam・iOSゲームやAppleネイティブアプリの自社制作に加え、企業向けマルチエージェントAI、業務コックピット、経費審査自動化、macOSツール、5言語公式サイトの受託開発を厳選してお引き受けしています。",
      cta_cases: "6つの匿名化事例を見る",
      cta_brief: "1分で要件ブリーフを作成",
      nda_strip: "厳格なNDA遵守：下記の企業事例はすべて顧客名・内部URL・実数値を完全に除外し、設計思想と実装アーキテクチャのみを公開しています。",
      cases_eyebrow: "ANONYMIZED ENGINEERING PORTFOLIO · 匿名化済み事例集",
      cases_title: "業務・財務・グロースで実稼働してきた6つの設計アーキテクチャ",
      flt_all: "すべて (6)",
      flt_ops: "AI業務・運用",
      flt_audit: "財務・審査監査",
      flt_bi: "BI・グロース",
      lbl_challenge: "課題",
      lbl_arch: "アーキテクチャ",
      lbl_outcome: "導入価値",
      btn_similar: "同種の開発を相談する →",
      ref_prefix: "参考事例：",
      c1_badge: "事例 01 · AI採用運用",
      c2_badge: "事例 02 · 倉庫配車タワー",
      c3_badge: "事例 03 · 財務・審査監査",
      c4_badge: "事例 04 · 加盟店支援",
      c5_badge: "事例 05 · 戦略＆BIコックピット",
      c6_badge: "事例 06 · グロース＆公開ツール",
      c1_svg_aria: "AIネイティブ採用オペレーティングシステム構成図",
      c2_svg_aria: "多職種タスク配車および価値精算コマンドタワー構成図",
      c3_svg_aria: "AI経費・移動距離・承認資料チェック基盤構成図",
      c4_svg_aria: "パートナー店舗AIコパイロットおよび発注支援構成図",
      c5_svg_aria: "組織OKRパノラマおよびリアルタイムKPIコックピット構成図",
      c6_svg_aria: "自律グロース指揮室およびmacOS常駐AI HUD構成図",
      c1_l1: "多拠点求人受付",
      c1_l2: "AIスクリーニング核",
      c1_l3: "採用ファネル画面",
      c1_sector: "チェーン小売 · 多拠点採用オペレーション",
      c1_scope: "フルスタックWeb + AI + チャット連携",
      c1_h: "AIネイティブ採用オペレーティングシステム",
      c1_lead: "店舗ごとの表計算とチャットに分散していた採用工程を、AI一次選考・日程調整・リアルタイム可視化コックピットへ統合。",
      c1_chal: "複数拠点の高頻度採用が手作業シートに依存し、評価基準のばらつきと進捗のブラックボックス化が起きていました。",
      c1_arch: "構造化求人受付、明確な基準に沿うAI候補者スクリーニング、チャット通知ボット、権限別ファネル画面を一貫実装。",
      c1_out: "拠点間の選考基準を統一しつつ欠員と歩留まりを即座に把握。自社運用できるソース一式として引き渡します。",
      c1_t1: "AI候補者評価",
      c1_t2: "リアルタイムファネル",
      c1_t3: "社内チャット連携",
      c1_t4: "ロール権限管理",
      c2_l1: "シフト業務キュー",
      c2_l2: "多職種最適配車",
      c2_l3: "透明価値台帳",
      c2_sector: "サプライチェーン · 中央倉庫オペレーション",
      c2_scope: "リアルタイム指揮塔 + 価値台帳",
      c2_h: "多職種タスク配車＆価値精算コマンドタワー",
      c2_lead: "高負荷倉庫シフトのリアルタイム配車、遅延アラート、透明な作業量と報酬の価値台帳を一画面に統合しました。",
      c2_chal: "仕分け・検品・出荷の引き継ぎが口頭頼みで、月末の手集計により負荷偏りや評価のすれ違いが発生していました。",
      c2_arch: "ルール駆動の配車キュー、SLAカウントダウン警報、役割別タスクUI、改ざんしにくい作業価値台帳を構築。",
      c2_out: "管理者は詰まりを即座に平準化でき、現場スタッフも当日の成果を透明に確認できます。",
      c2_t1: "リアルタイム配車",
      c2_t2: "SLA遅延警報",
      c2_t3: "透明な価値台帳",
      c2_t4: "シフト効率分析",
      c3_l1: "証憑・移動データ",
      c3_l2: "ルール＋AI二重防護",
      c3_l3: "最終承認キュー",
      c3_sector: "財務・コンプライアンス · 承認オペレーション",
      c3_scope: "承認API + 予算枠制御 + AI事前審査",
      c3_h: "AI経費・移動距離・承認資料チェック基盤",
      c3_lead: "経費証憑、出張移動距離、共有予算枠の自動事前チェックを実装し、最終承認前に不備と超過リスクを確実に捕捉します。",
      c3_chal: "担当者が大量の領収書・ルート記録・部門予算枠を目視照合しており、見落としと審査遅延が課題でした。",
      c3_arch: "数理的な共有予算プール制御とAI書類・経路チェックを組み合わせ、人間が判断しやすい要約付きで最終承認へ回します。",
      c3_out: "定型確認の負担を大きく減らし、予算超過を仕組みで防ぎながら監査証跡を確実に残します。",
      c3_t1: "共有予算枠ガード",
      c3_t2: "証憑・ルート検証",
      c3_t3: "経費API連携",
      c3_t4: "人による最終承認",
      c4_l1: "日次店舗シグナル",
      c4_l2: "補充発注アシスト",
      c4_l3: "定期診断レポート",
      c4_sector: "フランチャイズ · パートナー店舗運営",
      c4_scope: "運営ポータル + AIコパイロット + 発注導線",
      c4_h: "パートナー店舗AIコパイロット＆スマート発注支援",
      c4_lead: "日次売上と在庫の揺らぎから補充発注案、異常診断、定期パートナー報告を自動組み立てする運営支援基盤。",
      c4_chal: "複数店舗を掛け持ちする運営担当が、発注締切前に欠品兆候や過剰在庫をすべて手作業で拾うのは困難でした。",
      c4_arch: "多店舗異常レーダー、需要推移に基づく発注ドラフト、診断スコアカード、担当者の確認承認フローを統合。",
      c4_out: "属人化していた店舗運営をデータ主導の再現可能な手順へ置き換え、欠品と過剰在庫を抑えます。",
      c4_t1: "スマート発注ドラフト",
      c4_t2: "過剰在庫・欠品アラート",
      c4_t3: "自動店舗ブリーフ",
      c4_t4: "多店舗統合画面",
      c5_l1: "目標ツリーレーダー",
      c5_l2: "BI指標リアルタイム連携",
      c5_l3: "週次振り返り循環",
      c5_sector: "経営ガバナンス · OKR＆BIテレメトリ",
      c5_scope: "パノラマコックピット + BI同期 + 振り返り",
      c5_h: "組織OKRパノラマ＆リアルタイムKPIコックピット",
      c5_lead: "年間目標、四半期マイルストーン、実稼働BI指標、構造化された週次振り返りを一枚のライブ画面に直結しました。",
      c5_chal: "目標管理とBIダッシュボードが分断され、会議のたびに手作業の集計とスライド貼り付けが発生していました。",
      c5_arch: "読み取り検証付きAPI同期で目標とBIを統合し、遅延リスクレーダー・根拠リンク・原因分析フローを実装。",
      c5_out: "手作業の資料作りをなくし、経営層が数秒で進捗・指標整備状況・ボトルネックを把握できます。",
      c5_t1: "OKRパノラマ表示",
      c5_t2: "BIライブ連携",
      c5_t3: "遅延リスクレーダー",
      c5_t4: "監査可能な根拠リンク",
      c6_l1: "Cloudflare エッジD1",
      c6_l2: "媒体ルール検査",
      c6_l3: "macOS常駐HUD",
      c6_sector: "インディー＆SaaS · 成長基盤＆ツール",
      c6_scope: "エッジ解析 + グロースハブ + macOSアプリ",
      c6_h: "自律グロース指揮室＆ネイティブmacOS AI HUD",
      c6_lead: "自社で毎日運用している公開スタック：CookieレスCloudflare Worker + D1解析、18媒体ルール検査、GitHub公開macOS AI常駐HUD。",
      c6_chal: "少人数チームが高額なSaaSに頼らず、正確な自社流入計測と軽快なAI作業補助を両立したい課題がありました。",
      c6_arch: "Cloudflare Workers + D1の第一者計測、SQLiteローカル主導の成長管理、ネイティブmacOSオーバーレイを統合。",
      c6_out: "極小クラウドコストで全公式サイトを日々計測。macOS HUDはGitHubでコードを公開検証いただけます。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18媒体ルールガード",
      c6_t3: "macOSネイティブHUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 明朗なご依頼スタイル",
      eng_title: "フェーズに合わせて選べる4つの開発メニュー",
      eng_sub: "1〜3週間のAI業務自動化から本番業務ポータル、Apple/Steam開発、5言語公式サイトまで、無駄なく実装してお届けします。",
      e1_pace: "1〜3週間 · 早期効果",
      e1_h: "AIエージェント＆業務自動化",
      e1_p: "証憑チェック、チャットボット、定例レポート自動化、確定的ルール制御を既存ツールへ組み込みます。",
      e2_pace: "2〜6週間 · 本番実装",
      e2_h: "業務システム＆経営コックピット",
      e2_p: "採用OS、配車タワー、店舗支援基盤、OKR/KPIダッシュボードを権限管理まで含めて一貫構築します。",
      e3_pace: "マイルストーン契約",
      e3_h: "Appleアプリ・macOSツール・ゲーム",
      e3_p: "Swift/SwiftUI開発、Godot 4試作、Steam・iOS両対応移植、グローバルストア配信準備まで伴走します。",
      e4_pace: "1〜2週間 · 公開即運用",
      e4_h: "5言語フラッグシップ公式サイト",
      e4_p: "5言語ネイティブ執筆、プレスキット、洗練された演出、CookieレスCloudflareエッジ解析を一式構築します。",
      inq_eyebrow: "COMMISSION & INQUIRY · 1分で要件ブリーフ作成",
      inq_title: "つくりたい構想を、まずは気軽に聞かせてください。",
      inq_sub: "領域と希望時期を選ぶだけで相談ブリーフが自動整形されます。ワンクリックでメール起動、またはコピーしてSNSから送れます。",
      inq_step1: "1. ご相談領域（複数選択可）",
      inq_step2: "2. 希望スケジュール",
      inq_step3: "3. 背景や参考事例のメモ（任意）",
      tr_ai: "企業AIエージェント・審査自動化",
      tr_sys: "カスタム業務画面・KPIコックピット",
      tr_apple: "iOS / iPadOS / macOS ネイティブ開発",
      tr_game: "Steam / iOS ゲーム共同開発",
      tr_web: "5言語フラッグシップ公式サイト",
      tm_fast: "短期試作（1〜2週間）",
      tm_std: "本番開発（1〜2か月）",
      tm_part: "継続パートナー相談",
      tm_exp: "まずは方向性を相談",
      inq_preview_badge: "相談ブリーフ自動生成",
      g_nda: "厳格なNDAを標準対応 — 機密情報・実データの外部公開ゼロ",
      g_direct: "スタジオ代表兼アーキテクトが直接設計・実装 — 再委託なし",
      g_source: "自社保守できるソース一式・運用手順書をクリーンに引き渡し",
      inq_send_mail: "メール作成画面を開く",
      inq_copy_btn: "ブリーフをコピー",
      pill_copy_email: "メールをコピー：moyuziya@163.com",
      pill_copy_xhs: "RED IDをコピー：495286617",
      placeholder_notes: "例：毎月の経費申請を事前チェックするAI基盤、または5言語対応のSteamゲーム公式サイトを作りたい…",
      brief_header: "【YU MO AI LAB · 開発相談ブリーフ】",
      brief_lbl_tracks: "ご相談領域：",
      brief_lbl_time: "希望時期：",
      brief_lbl_notes: "補足メモ：",
      brief_default_note: "（補足なし — まずは要件整理とスケジュール感からご相談したいです）",
      brief_subject: "開発・受託のご相談 — YU MO AI LAB",
      toast_copied_brief: "ブリーフをコピーしました！メールやメッセージに貼り付けてお送りください。",
      toast_copied_val: "コピーしました：",
      toast_prefilled: "下のブリーフに該当領域をセットしました",
      footer_motto: "Small Experiments. Real Builds. Steam・iOSゲーム、Appleアプリ＆AI受託工房。",
      footer_rights: "すべての作品・受託開発は厳格な守秘義務のもと独立制作しています。"
    },
    "zh-Hant": {
      page_title: "客製案例與專案委託 — 墨羽AI工作室 · YU MO AI LAB",
      seal_title: "墨羽隨形草書印",
      nav_home: "← 返回工作室主頁",
      nav_home_short: "← 工作室主頁",
      nav_cases: "去識別案例",
      nav_engagement: "合作模式",
      nav_inquiry: "發起需求",
      hero_eyebrow: "墨羽AI工作室 · 企業級 AI 與全端專案客製",
      hero_title: "經真實一線驗證的工程實力，為你交付真正跑得起來的成品。",
      hero_lead: "除了自研 Steam / iOS 獨立遊戲與蘋果原生軟體，墨羽AI工作室亦承接精選商業專案——涵蓋企業多代理人 AI 系統、簽核風控審查、即時營運儀表板、macOS 工具與五語旗艦官網。",
      cta_cases: "瀏覽 6 大去識別案例",
      cta_brief: "1 分鐘產生專案需求單",
      nda_strip: "嚴格保密承諾（NDA）：以下所有企業工程案例皆已完成徹底去客戶化與產業抽象處理，絕不外洩任何合作方名稱、內部網址或真實營運資料。",
      cases_eyebrow: "ANONYMIZED ENGINEERING PORTFOLIO · 精選去識別專案檔案",
      cases_title: "六套真實落地架構：橫跨企業營運、財務風控與成長基建",
      flt_all: "全部案例 (6)",
      flt_ops: "AI 營運與協作",
      flt_audit: "財務風控與簽核",
      flt_bi: "BI 儀表板與成長",
      lbl_challenge: "實務痛點",
      lbl_arch: "架構解法",
      lbl_outcome: "交付價值",
      btn_similar: "依此方向客製同類系統 →",
      ref_prefix: "參考案例：",
      c1_badge: "案例 01 · AI 招募營運",
      c2_badge: "案例 02 · 倉儲調度塔台",
      c3_badge: "案例 03 · 財務風控審查",
      c4_badge: "案例 04 · 門市營運支援",
      c5_badge: "案例 05 · 目標與 BI 儀表板",
      c6_badge: "案例 06 · 成長基建與開源工具",
      c1_svg_aria: "多職缺 AI 原生招募作業系統架構示意圖",
      c2_svg_aria: "多工種智慧派單與價值核算指揮塔架構示意圖",
      c3_svg_aria: "費用核銷與差旅里程 AI 審查平台架構示意圖",
      c4_svg_aria: "合作門市 AI 副駕與智慧補貨下單架構示意圖",
      c5_svg_aria: "組織目標全景作戰台與即時指標儀表板架構示意圖",
      c6_svg_aria: "全域自動化行銷中樞與 macOS 原生 AI 懸浮伴侶架構示意圖",
      c1_l1: "多門市需求接入",
      c1_l2: "AI 初篩與排程核心",
      c1_l3: "即時招募漏斗儀表板",
      c1_sector: "連鎖零售 · 跨區門市招募協作",
      c1_scope: "全端 Web + AI 代理人 + IM 串接",
      c1_h: "多職缺 AI 原生招募作業系統",
      c1_lead: "將散落在各門市試算表與群組對話中的招募流程，收斂為具備 AI 履歷初篩、面試協調與漏斗看板的一體化招募平台。",
      c1_chal: "跨區門市高頻招募仰賴人工傳檔，篩選標準不一，管理者難以即時掌握各階段流失瓶頸。",
      c1_arch: "建立結構化職缺入口、結合硬條件與 AI 評分的初篩引擎、企業通訊面試提醒機器人及分權漏斗儀表板。",
      c1_out: "各區篩選標準一致且可覆核，人力缺口與進度於單一畫面直達，原始碼與維運手冊完全歸屬合作方。",
      c1_t1: "AI 履歷初篩",
      c1_t2: "即時漏斗看板",
      c1_t3: "企業通訊串接",
      c1_t4: "分角色權限控管",
      c2_l1: "班次任務池",
      c2_l2: "多工種智慧派單",
      c2_l3: "透明價值核算帳本",
      c2_sector: "大型供應鏈 · 中心倉現場調度",
      c2_scope: "即時指揮塔 + 透明核算帳本",
      c2_h: "多工種智慧派單與價值核算指揮塔",
      c2_lead: "面向高吞吐倉儲班次的即時智慧派單、時效異常預警與透明工作量帳本，單一畫面統籌現場調度與績效結算。",
      c2_chal: "分揀、品檢、出貨各崗仰賴口頭交接與月底手工統計，容易忙閒不均並引發績效認列爭議。",
      c2_arch: "打造規則與負載雙驅動派單引擎、逾時預警面板、崗位執行卡片，以及每筆任務可回溯的價值帳本。",
      c2_out: "班組長在單一畫面即可看穿瓶頸並即時調配，現場人員當班便能看見清楚產出，大幅降低月底核對成本。",
      c2_t1: "即時派單引擎",
      c2_t2: "逾時異常預警",
      c2_t3: "可追溯價值帳本",
      c2_t4: "班次效率分析",
      c3_l1: "核銷與里程單據",
      c3_l2: "硬規則 + AI 雙防線",
      c3_l3: "人工終審異常佇列",
      c3_sector: "企業財務合規 · 智慧簽核風控",
      c3_scope: "簽核 API 串接 + 預算池防線 + AI 審查",
      c3_h: "費用核銷與差旅里程 AI 審查平台",
      c3_lead: "針對費用核銷、差旅里程與共享預算額度建立自動預審平台，在人工終審前先攔下缺漏、路線偏差與超額風險。",
      c3_chal: "財務與簽核主管每日需人工逐筆比對發票、附件與里程紀錄，耗時費眼且難以即時卡住跨表共享預算。",
      c3_arch: "採用「數學級共享預算池 + AI 附件與路線異常辨識」雙層設計，自動產出白話摘要，終審權限仍嚴格交由人工把關。",
      c3_out: "讓審核心力聚焦於真正異常的單據，預算上限嚴格把關，每條審查紀錄皆可追蹤稽核。",
      c3_t1: "共享預算池控管",
      c3_t2: "附件與里程核對",
      c3_t3: "費控開放介面串接",
      c3_t4: "人工終審把關",
      c4_l1: "門市每日營運訊號",
      c4_l2: "輔助補貨下單",
      c4_l3: "自動週期健檢簡報",
      c4_sector: "連鎖加盟 · 合作門市營運支援",
      c4_scope: "門市工作台 + AI 營運副駕 + 下單流",
      c4_h: "合作門市 AI 副駕與智慧補貨下單引擎",
      c4_lead: "將合作門市每日銷售與庫存異動轉為補貨下單草案、異常健檢提醒與定期自動簡報，助營運團隊主動提效。",
      c4_chal: "營運人員同時照看多家門市，截單前很難逐一品項人工排查缺貨風險、庫存積壓與毛利波動。",
      c4_arch: "整合多店異常雷達、趨勢驅動的輔助補貨草案、品類診斷卡及人工確認後才送出的安全門檻。",
      c4_out: "將仰賴經驗的門市營運沉澱成可複製的資料標準流程，減少突發斷貨與過度囤貨，大幅加快回顧效率。",
      c4_t1: "智慧補貨建議",
      c4_t2: "積壓與缺貨預警",
      c4_t3: "自動營運簡報",
      c4_t4: "多門市統一工作台",
      c5_l1: "目標樹全景雷達",
      c5_l2: "即時 BI 指標聯動",
      c5_l3: "週回顧追蹤迴圈",
      c5_sector: "高階治理 · 目標營運與 BI 看板",
      c5_scope: "全景作戰台 + BI 同步 + 回顧引擎",
      c5_h: "組織目標全景作戰台與即時指標儀表板",
      c5_lead: "將年度目標、季度里程碑、即時 BI 指標與結構化週回顧匯聚於單一動態作戰視圖，告別手工拼貼簡報。",
      c5_chal: "目標工具、BI 看板與回顧文件彼此割裂，每次主管例會前總得耗時對齊指標定義與手動截圖。",
      c5_arch: "透過唯讀驗證介面串聯目標進度與看板指標，提供逾期風險雷達、證據連結與標準週回顧節奏。",
      c5_out: "進度、風險、責任與指標定義在單一畫面即時透明，會議真正聚焦找原因與定行動。",
      c5_t1: "OKR 全景視圖",
      c5_t2: "BI 指標即時同步",
      c5_t3: "逾期風險雷達",
      c5_t4: "證據鏈可稽核",
      c6_l1: "Cloudflare 邊緣統計",
      c6_l2: "多平台合規守門",
      c6_l3: "macOS 懸浮伴侶",
      c6_sector: "一人公司 · 獨立團隊與出海成長",
      c6_scope: "邊緣統計 + 成長中樞 + macOS 原生工具",
      c6_h: "全域自動化行銷中樞 & macOS 原生 AI 懸浮伴侶",
      c6_lead: "我們每日實戰運作的公開工程架構：無 Cookie Cloudflare Worker + D1 官網流量統計、18 平台合規字數守門與 GitHub 開源 macOS 桌面伴侶。",
      c6_chal: "精實出海團隊需要極低成本、零追蹤風險的第一方流量統計，以及貼合 AI 工作流的輕量桌面效率工具。",
      c6_arch: "自研 Cloudflare Worker + D1 無 Cookie 邊緣統計、本地 SQLite 成長指揮艙與合規檢查，搭配原生 macOS 懸浮 HUD。",
      c6_out: "支撐墨羽全系官網近零雲端成本即時追蹤，macOS 工具已於 GitHub 公開原始碼可供檢視。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18 平台規則守門",
      c6_t3: "macOS 原生懸浮 HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 透明彈性的合作模式",
      eng_title: "四種合作方式，依你的專案節奏精準切入",
      eng_sub: "不綁冗餘人月、不講空泛術語——從 1–3 週快速見效的 AI 工作流，到完整營運平台、蘋果／Steam 開發與五語旗艦官網，清楚分段交付。",
      e1_pace: "1–3 週 · 快速見效",
      e1_h: "AI 代理人與工作流自動化",
      e1_p: "針對單據預審、企業通訊機器人、多源彙整報表與硬規則護欄迅速上線，直接釋放重複人力。",
      e2_pace: "2–6 週 · 完整落地",
      e2_h: "企業客製核心平台與高階儀表板",
      e2_p: "從原型、高質感介面到後端介面與權限帳本全端交付，涵蓋招募、派單調度、門市營運與 BI 作戰台。",
      e3_pace: "按里程碑交付",
      e3_h: "蘋果軟體 / macOS 工具 / 獨立遊戲",
      e3_p: "Swift / SwiftUI 原生開發、macOS 桌面效率工具、Godot 4 遊戲原型與 Steam / iOS 雙端上架全流程支援。",
      e4_pace: "1–2 週 · 上線即轉換",
      e4_h: "五語博物館級官網與流量統計",
      e4_p: "五語母語獨立撰稿、雙端細膩動效、媒體素材包與第一方無 Cookie 邊緣流量歸因追蹤。",
      inq_eyebrow: "COMMISSION & INQUIRY · 1 分鐘發起客製需求",
      inq_title: "說說你的專案，快速為你出藍圖",
      inq_sub: "點選下方合作方向與預期節奏，右側即時整理好需求單——一鍵開啟郵件直寄，或複製貼到小紅書／通訊軟體，零註冊、零追蹤。",
      inq_step1: "1. 想客製哪些方向？（可複選）",
      inq_step2: "2. 預期推進節奏",
      inq_step3: "3. 補充背景、目標或參考案例（選填）",
      tr_ai: "企業 AI 代理人與簽核自動化",
      tr_sys: "客製營運平台 / 資料儀表板",
      tr_apple: "iOS / iPadOS / macOS 原生應用",
      tr_game: "Steam / iOS 獨立遊戲共研",
      tr_web: "五語種旗艦官網與成長站",
      tm_fast: "1–2 週快速原型驗證",
      tm_std: "1–2 個月完整上線交付",
      tm_part: "長期深度顧問／共研",
      tm_exp: "先聊方向評估可行性",
      inq_preview_badge: "即時需求單預覽",
      g_nda: "預設簽署嚴格 NDA 保密協議，絕不外洩任何營運細節",
      g_direct: "工作室主理人兼架構師直接對接，無中間商層層轉包",
      g_source: "完整交付可自主維運的原始碼、交接手冊與後續支援",
      inq_send_mail: "一鍵開啟郵件直寄",
      inq_copy_btn: "一鍵複製需求單",
      pill_copy_email: "複製信箱：moyuziya@163.com",
      pill_copy_xhs: "複製小紅書號：495286617",
      placeholder_notes: "例如：我們想做一套每月處理數百筆核銷單的 AI 預審平台，或一套面向海外市場的五語產品官網……",
      brief_header: "【墨羽AI工作室 · 專案客製諮詢單】",
      brief_lbl_tracks: "意向方向：",
      brief_lbl_time: "預期節奏：",
      brief_lbl_notes: "需求簡述：",
      brief_default_note: "（尚未填寫補充說明，歡迎先交流目標與排期）",
      brief_subject: "專案客製洽談 — 墨羽AI工作室",
      toast_copied_brief: "需求單已複製！可直接貼到郵件或通訊軟體發給我",
      toast_copied_val: "已複製：",
      toast_prefilled: "已自動選取同類方向並移至下方需求單",
      footer_motto: "小實驗，真作品 · Steam / iOS 獨立遊戲、蘋果原生應用與企業 AI 客製工坊。",
      footer_rights: "所有作品與商業客製皆嚴守保密協議、獨立原創交付。"
    }
  };

  var currentLang = "en";
  var selectedTracks = { ai: true };
  var selectedTime = "fast";
  var toastTimer = null;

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

  function showToast(msg) {
    var el = document.getElementById("sol-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2300);
  }

  var TRACK_KEY_MAP = {
    ai: "tr_ai",
    system: "tr_sys",
    apple: "tr_apple",
    game: "tr_game",
    web: "tr_web"
  };

  var TIME_KEY_MAP = {
    fast: "tm_fast",
    standard: "tm_std",
    partner: "tm_part",
    explore: "tm_exp"
  };

  function renderBrief() {
    var d = dict();
    var tracks = [];
    Object.keys(TRACK_KEY_MAP).forEach(function (k) {
      if (selectedTracks[k]) tracks.push(d[TRACK_KEY_MAP[k]]);
    });
    if (!tracks.length) tracks.push(d.tr_ai);

    var timeText = d[TIME_KEY_MAP[selectedTime]] || d.tm_fast;
    var notesEl = document.getElementById("brief-notes");
    var notes = notesEl ? notesEl.value.trim() : "";

    var body =
      d.brief_header + "\n\n" +
      d.brief_lbl_tracks + tracks.join(" / ") + "\n" +
      d.brief_lbl_time + timeText + "\n" +
      d.brief_lbl_notes + (notes || d.brief_default_note);

    var pre = document.getElementById("brief-preview");
    if (pre) pre.textContent = body;

    var mailto = document.getElementById("brief-mailto");
    if (mailto) {
      mailto.href =
        "mailto:moyuziya@163.com?subject=" +
        encodeURIComponent(d.brief_subject) +
        "&body=" +
        encodeURIComponent(body);
    }
  }

  function applyLanguage(lang, persist) {
    currentLang = I18N[lang] ? lang : "en";
    var d = dict();
    document.documentElement.lang = currentLang;
    document.title = d.page_title;

    document.querySelectorAll("[data-sol-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-sol-i18n");
      if (d[key]) el.textContent = d[key];
    });

    document.querySelectorAll("[data-sol-title]").forEach(function (el) {
      var key = el.getAttribute("data-sol-title");
      if (d[key]) el.setAttribute("title", d[key]);
    });

    document.querySelectorAll("[data-sol-alt]").forEach(function (el) {
      var key = el.getAttribute("data-sol-alt");
      if (d[key]) el.setAttribute("alt", d[key]);
    });

    document.querySelectorAll("[data-sol-aria]").forEach(function (el) {
      var key = el.getAttribute("data-sol-aria");
      if (d[key]) el.setAttribute("aria-label", d[key]);
    });

    var notesEl = document.getElementById("brief-notes");
    if (notesEl && d.placeholder_notes) {
      notesEl.setAttribute("placeholder", d.placeholder_notes);
    }

    document.querySelectorAll("[data-sol-lang]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-sol-lang") === currentLang);
    });

    renderBrief();

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    }
  }

  function init() {
    document.querySelectorAll(".tilt-card").forEach(function (card) {
      card.addEventListener("pointermove", function (ev) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (ev.clientX - rect.left) + "px");
        card.style.setProperty("--my", (ev.clientY - rect.top) + "px");
      });
    });

    document.querySelectorAll("[data-sol-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-sol-lang"), true);
      });
    });

    document.querySelectorAll(".sol-filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-filter") || "all";
        document.querySelectorAll(".sol-filter-btn").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", active ? "true" : "false");
        });
        document.querySelectorAll(".dossier-card").forEach(function (card) {
          var match = cat === "all" || card.getAttribute("data-cat") === cat;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });

    document.querySelectorAll("#brief-tracks .brief-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var k = chip.getAttribute("data-track");
        if (!k) return;
        selectedTracks[k] = !selectedTracks[k];
        var anyOn = Object.keys(selectedTracks).some(function (tk) { return selectedTracks[tk]; });
        if (!anyOn) selectedTracks[k] = true;
        chip.classList.toggle("active", Boolean(selectedTracks[k]));
        renderBrief();
      });
    });

    document.querySelectorAll("#brief-timelines .brief-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var t = chip.getAttribute("data-time");
        if (!t) return;
        selectedTime = t;
        document.querySelectorAll("#brief-timelines .brief-chip").forEach(function (c) {
          c.classList.toggle("active", c === chip);
        });
        renderBrief();
      });
    });

    var notesEl = document.getElementById("brief-notes");
    if (notesEl) {
      notesEl.addEventListener("input", renderBrief);
    }

    document.querySelectorAll(".btn-dossier-cta").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var d = dict();
        var track = btn.getAttribute("data-prefill-track") || "ai";
        var caseKey = btn.getAttribute("data-prefill-case") || "";
        var caseLabel = d[caseKey] || caseKey;
        selectedTracks = {};
        selectedTracks[track] = true;
        document.querySelectorAll("#brief-tracks .brief-chip").forEach(function (c) {
          c.classList.toggle("active", c.getAttribute("data-track") === track);
        });
        if (notesEl && caseLabel) {
          var refToken = (d.ref_prefix || "Ref: ") + caseLabel;
          var existing = notesEl.value.trim();
          if (existing.indexOf(caseLabel) === -1) {
            notesEl.value = (existing ? existing + " | " : "") + refToken;
          }
        }
        renderBrief();
        var sec = document.getElementById("inquiry");
        if (sec && typeof sec.scrollIntoView === "function") {
          sec.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        showToast(d.toast_prefilled);
      });
    });

    var copyBriefBtn = document.getElementById("brief-copy-btn");
    if (copyBriefBtn) {
      copyBriefBtn.addEventListener("click", function () {
        var pre = document.getElementById("brief-preview");
        var text = pre ? pre.textContent : "";
        copyTextSafe(text);
        showToast(dict().toast_copied_brief);
      });
    }

    document.querySelectorAll(".mini-copy-pill[data-copy-val]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = btn.getAttribute("data-copy-val") || "";
        copyTextSafe(val);
        showToast(dict().toast_copied_val + val);
      });
    });

    window.addEventListener("languagechange", function () {
      var hasQ = false, hasSaved = false;
      try { hasQ = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
      try { hasSaved = Boolean(normalizeLang(localStorage.getItem(STORAGE_KEY))); } catch (_) {}
      if (!hasQ && !hasSaved) applyLanguage(detectLang(), false);
    });

    applyLanguage(detectLang(), false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* 墨羽AI工作室 · YU MO AI LAB — Enterprise AI-Native Transformation & Case Showcase Engine
 * - 5-Language Native Transcreation synced seamlessly with hub.js via yumo_hub_lang_manual
 * - Interactive Case Filtering + Full-Screen High-Res UI Lightbox + 1-Click Brief Composer
 */
(function () {
  "use strict";

  var STORAGE_KEY = "yumo_hub_lang_manual";

  var I18N = {
    "zh-Hans": {
      page_title: "企业级 AI 原生转型与实景案例 — 墨羽AI工作室 · YU MO AI LAB",
      seal_title: "墨羽随形草书印",
      nav_home: "← 返回工作室主页",
      nav_home_short: "← 总览",
      nav_works: "游戏与作品",
      nav_playables: "互动游乐场",
      nav_framework: "转型框架",
      nav_cases: "实景与成效",
      nav_engagement: "合作方式",
      nav_inquiry: "发起需求",
      hero_eyebrow: "墨羽AI工作室 · 承接企业级 AI 原生转型与全链路系统重构",
      hero_title: "承接企业级 AI 原生转型与全链路系统重构——看得见实景，算得清成效。",
      hero_lead: "面向真正想靠 AI 拿业务结果的企业与团队，墨羽AI工作室承接从底层流程再造、确定性风控护栏、多智能体生产系统到数字员工治理台的全链路 AI 原生重构。下面 6 套界面为真实落地架构的脱敏实景展示，看得见细节，也算得清成本、时效、准确率与止损账。",
      cta_cases: "查看 6 大实景截图与四维成效",
      cta_brief: "1 分钟生成企业转型需求单",
      imp1_k: "综合成本节省",
      imp1_v: "50%–85%+",
      imp1_s: "替代高价外部 SaaS 订阅、释放 60%–80% 机械重复工时，并把 90%+ 确定性校验前置做到 0-Token 消耗。",
      imp2_k: "业务时效提速",
      imp2_v: "5×–30×",
      imp2_s: "把合同红线审阅、费用预审、班次月结核算与经营复盘从几天/几小时压缩到几分钟甚至十几秒。",
      imp3_k: "准确率与风控止损",
      imp3_v: "100% 全量预审",
      imp3_s: "告别 10% 人工抽检盲区，每张合同、请款单、报销单过闸必审，提前标红并拦住超预算、错付漏件与高危条款。",
      imp4_k: "组织治理与源码归属",
      imp4_v: "零厂商锁定",
      imp4_s: "数字员工按最小权限分权上岗、全过程留痕审计并配一键熔断，完整代码仓库全部归企业自主掌控。",
      nda_strip: "严格保密承诺（NDA）：案例 01–05 为基于真实落地系统的脱敏实景架构界面（合作方名称、姓名、单号与具体金额已局部模糊），案例 06 为工作室自用实时运行工具；量化成果为真实落地项目的脱敏区间参考。",
      fw_eyebrow: "THE GRAND ARCHITECTURE · 企业级 AI 原生转型四层重构框架",
      fw_title: "在这个大框架下，我们如何把传统企业重构为 AI 原生组织",
      fw_sub: "下方 6 大业务改造并非零散拼凑，而是同一套四层架构在不同业务域的落地切片——你可以从一个痛点最痛的环节快速切入，也能按统一底座向全公司横向铺开。",
      fw1_h: "业务流程与数据再造层",
      fw1_p: "把散落在表格、群聊和口头交接里的黑盒环节重塑为结构化闭环，让每一步状态、时效和责任实时可见。",
      fw2_h: "零耗硬规则与风控防线层",
      fw2_p: "把 90%+ 确定性规则、共享预算池上限和法务财务红线下沉到代码前置拦截，既砍掉绝大部分算力账单，又彻底防住模型幻觉。",
      fw3_h: "多角色 AI 智能体执行层",
      fw3_p: "让大模型专注干最擅长的事：简历深度评分、合同条款比对、异常单据诊断、补货草稿起草，同时把最终拍板权稳稳留在人工手里。",
      fw4_h: "数字员工治理与高管驾驶舱层",
      fw4_p: "统一管理每一位数字员工的上岗审批、权限边界、月度预算熔断与紧急急停，并直连实时 BI 与全景 OKR 因果复盘作战室。",
      cases_eyebrow: "REAL PRODUCTION UI & OUTCOMES · 六大转型领域实景与量化成效",
      cases_title: "企业级 AI 原生转型大框架下的 6 类代表性改造（点击图片可放大细看）",
      flt_all: "全部转型案例 (6)",
      flt_ops: "核心运营与门店",
      flt_audit: "法务与财务风控",
      flt_bi: "AI 治理与增长",
      shot_nda_badge: "脱敏架构界面",
      shot_live_badge: "真实运行实拍",
      btn_zoom: "点击放大看清细节",
      zoom_aria: "放大查看高清实景界面截图",
      btn_close: "关闭大图 (ESC)",
      lbl_before: "改造前 · 传统人肉流",
      lbl_after: "改造后 · AI 原生重构态",
      roi_heading: "改造成效与四维量化结果（真实落地脱敏区间）",
      dim_cost: "成本节省",
      dim_speed: "时效提速",
      dim_risk: "准确与止损",
      dim_gov: "人效与治理",
      lbl_challenge: "改造前核心痛点",
      lbl_arch: "AI 原生重构方案",
      btn_similar: "按此方向咨询转型改造 →",
      ref_prefix: "参考转型案例：",
      roi_footnote: "成效口径说明：以上成本降幅、时效压缩与风控覆盖率均来自真实生产落地项目的脱敏成效基准；新项目启动前会先在第一阶段基于贵司实盘基线共同核定清晰可验的 ROI 目标。",
      c1_badge: "转型 01 · 招聘与人力 AI 重构",
      c1_img_alt: "AI 原生全链路招聘操作系统脱敏实景界面",
      c1_zoom_cap: "真实四效总览驾驶舱 + A1–E1 实时转化漏斗 + 成本拆解 + 超期督办队列（客户与个人字段已按 NDA 局部模糊）",
      c1_before: "多门店靠表格群聊传简历、高价外部招聘 SaaS 订阅吃预算、平均 24 天才能到岗且流失无预警。",
      c1_after: "A1–E1 全链统一驾驶舱 + 94% 硬性条件零 Token 前置拦截 + 异步 AI 初面 + 24h 超期自动催办。",
      c1_sector: "人力与招聘 AI 原生重构 · 多区域连锁",
      c1_scope: "全链招聘 OS + 规则前置引擎 + AI 初面",
      c1_h: "AI 原生全链路招聘操作系统",
      c1_lead: "从风险背调、编制审批、多渠道简历汇聚、AI 评分初筛到异步初面与入职闭环，把整条招聘业务重构为高透明四效驾驶舱。",
      c1_r1_v: "综合降本 82%+",
      c1_r1_d: "替代高价外部招聘 SaaS，94% 硬筛选零 Token 消耗",
      c1_r2_v: "到岗 24天 → 9.4天",
      c1_r2_d: "全链提速 2.6×，超期 24h 自动触发 IM 督办防流失",
      c1_r3_v: "精准命中率 +41%",
      c1_r3_d: "100% 前置风险核验，跨区域门店筛选口径完全统一",
      c1_r4_v: "HR 机械减负 -78%",
      c1_r4_d: "彻底退出表格搬运与重复约面，只聚焦核心复试与谈薪",
      c1_chal: "跨区域门店高频招人依赖多套外购软件和手工表格，招聘费用居高不下、筛选标准因人而异，优质候选人常因响应慢白白流失。",
      c1_arch: "构建硬规则 0-Token 前置过滤器 + 大模型深度语义评估 + 异步初面流转 + 实时 Token 熔断账本，并与企业 IM 深度联动催办。",
      c1_t1: "94% 零耗硬规则",
      c1_t2: "A1–E1 全链漏斗",
      c1_t3: "异步 AI 初面",
      c1_t4: "Token 熔断账本",
      c2_badge: "转型 02 · 供应链调度与自动结算",
      c2_img_alt: "多岗位智能派单与价值核算指挥塔脱敏实景界面",
      c2_zoom_cap: "中心枢纽 6 岗位智能派单队列 + SLA 提前预警 + 多岗饱和度监控 + T+0 自动核算账本（人员与金额已按 NDA 局部模糊）",
      c2_before: "分拣/质检/出库靠口头派活，忙闲极度不均，月底财务人工算工分要核对 3 天且频发结算争议。",
      c2_after: "6 岗位动态负载均衡派单 + SLA 提前 35 分钟提级告警 + 每笔任务 T+0 实时可见价值账本。",
      c2_sector: "供应链与现场营运重构 · 大型中心枢纽",
      c2_scope: "实时智能派单塔 + SLA 雷达 + T+0 价值账本",
      c2_h: "多岗位智能派单与价值核算指挥塔",
      c2_lead: "把高吞吐仓储班次的跨岗调度、超时预警与透明绩效核算融为一体，让班组长一屏控场、一线当班见账、财务一键出薪。",
      c2_r1_v: "核薪人力 -70%",
      c2_r1_d: "消除月底手工录表、交叉核对与跨部门成本分摊耗时",
      c2_r2_v: "月结 3天 → 5分钟",
      c2_r2_d: "T+0 实时出账，SLA 倒计时提前 35 分钟触发借调预警",
      c2_r3_v: "结算误差 <0.1%",
      c2_r3_d: "全链路不可篡改留痕，0 笔漏算错付、彻底平息扯皮",
      c2_r4_v: "履约准时率 98.4%",
      c2_r4_d: "跨岗交接准时率提升 24.6%，AI 自动给出临时支援建议",
      c2_chal: "现场 6 个作业岗位靠人工喊话交接，质检与出库易积压延误；月底全凭 Excel 手算计件与分摊，既费人力又容易引发薪资纠纷。",
      c2_arch: "规则与负载双驱动的实时派单引擎、多岗吞吐饱和度监控、AI 借调建议，以及按岗位权重和零差错规则实时验算的透明账本。",
      c2_t1: "6 岗负载均衡",
      c2_t2: "SLA 提前预警",
      c2_t3: "T+0 价值账本",
      c2_t4: "财务一键导出",
      c3_badge: "转型 03 · 法务合同与财务风控重构",
      c3_img_alt: "法务合同巡检与财务审批 AI 风控核查中台脱敏实景界面",
      c3_zoom_cap: "合同红线修订对比模式 + 风控健康分 + 付款交叉稽核 + 差旅里程预审 + 共享预算池刚性防线（主体与金额已按 NDA 局部模糊）",
      c3_before: "法务人工审长合同动辄数小时，财务靠 10% 人工抽检易漏掉重复报销、里程虚报与跨表单超预算。",
      c3_after: "14.2 秒三阶段合同红线扫描 + 100% 付款/差旅自动预审 + 数学级共享预算池硬锁止损。",
      c3_sector: "法务合规 × 财务审批 AI 风控重构",
      c3_scope: "合同红线 AI + 付款交叉稽核 + 共享预算池",
      c3_h: "法务合同巡检与财务审批 AI 风控核查中台",
      c3_lead: "打通合同条文审阅、请款与合同交叉核验、差旅里程稽核以及跨表共享预算池，把事后救火升级为事前 100% 自动预审把关。",
      c3_r1_v: "审单人工 -75%",
      c3_r1_d: "法务与财务只聚焦被标红的真异常，不再通读常规材料",
      c3_r2_v: "单据 14.2 秒预审",
      c3_r2_d: "长合同秒级出红线批注，并支持一键导出原生 Word 批注版",
      c3_r3_v: "100% 全量预审",
      c3_r3_d: "提前标红并拦住付款脱节陷阱、缺验收单请款与异常里程重复申报",
      c3_r4_v: "预算池硬锁止损",
      c3_r4_d: "共享预算池先填先占实时扣减，触红线硬阻断 + 人工终审",
      c3_chal: "企业单据与合同量激增后，人工只能低比例抽检，既存在大额预付漏洞和条款陷阱风险，又难防跨部门共享预算超支流失。",
      c3_arch: "构建三阶段合同红线引擎（高亮/修订对比/导出批注）、付款标的交叉比对、里程轨迹核验及数学级共享预算池硬防线，终审权留给人工。",
      c3_t1: "合同红线扫描",
      c3_t2: "付款合同交叉稽核",
      c3_t3: "差旅里程预审",
      c3_t4: "共享预算池硬控",
      c4_badge: "转型 04 · 渠道与合作门店 AI 副驾",
      c4_img_alt: "渠道与合作门店 AI 运营副驾脱敏实景界面",
      c4_zoom_cap: "多门店健康雷达 + 7 日趋势 + AI 智能补货队列 + 服务合规巡检 + 每日自动伙伴简报（门店名与营收已按 NDA 局部模糊）",
      c4_before: "资深运营靠经验和手工拉表盯店，截单前顾不过来，断货和囤货积压频发，准备复盘简报耗时 2 小时。",
      c4_after: "每日 07:30 自动诊断全网门店、提前 48h 预警断货、预生成补货草稿并 30 秒产出伙伴简报。",
      c4_sector: "连锁加盟与渠道运营 AI 重构 · 多门店网络",
      c4_scope: "门店健康雷达 + 辅助补货 + 合规巡检 + 自动简报",
      c4_h: "合作门店 AI 运营副驾与智能补货守护台",
      c4_lead: "把每日销售曲线、库存周转与顾问服务履约记录整合进同一工作台，让每一位运营都拥有数据驱动的 AI 副驾。",
      c4_r1_v: "过量积压 -31%",
      c4_r1_d: "提前锁定慢动 SKU 给出调拨促销建议，减少折价损失",
      c4_r2_v: "简报 2小时 → 30秒",
      c4_r2_d: "每日自动产出门店一页纸诊断要点，可直接转发伙伴沟通",
      c4_r3_v: "畅销断货 -46%",
      c4_r3_d: "提前 48h 预警缺口，服务与补贴合规巡检达 99.2%",
      c4_r4_v: "单人承载 3.2×",
      c4_r4_d: "单名运营可稳健托管 32+ 门店，AI 补货草稿采纳率 89%",
      c4_chal: "多门店运营严重依赖个人经验，临近截单难以逐品排查缺货与积压，且外勤拜访、赠品补贴等服务承诺缺少自动合规追踪。",
      c4_arch: "构建多门店健康评分与趋势监控、结合周期波动的补货草稿引擎（严守人工确认门禁）、服务合规自动巡检及周期简报生成器。",
      c4_t1: "48h 断货预警",
      c4_t2: "人工确认补货流",
      c4_t3: "服务履约巡检",
      c4_t4: "30秒自动简报",
      c5_badge: "转型 05 · 数字员工治理与高管驾驶舱",
      c5_img_alt: "企业数字员工治理台与高管全景 OKR 作战室脱敏实景界面",
      c5_zoom_cap: "18 席受控数字员工上岗权限与熔断矩阵 + 全景目标树实时 BI 联调 + 因果复盘证据链（部门与负责人已按 NDA 局部模糊）",
      c5_before: "各部门私建脚本权限混乱、算力费用无上限，高管周复盘前要花半天核对打架的数据口径和手拼 PPT。",
      c5_after: "数字员工四道门禁分权上岗 + 一键熔断急停 + 全景目标树直连实时 BI 与证据化因果复盘。",
      c5_sector: "企业 AI 安全治理 × 高管战略决策作战室",
      c5_scope: "数字员工上岗治理 + 全景 OKR + 实时 BI 同步",
      c5_h: "企业数字员工治理台与全景 OKR / BI 作战室",
      c5_lead: "解决企业规模化上 AI 后最怕的「管不住、算不清、越权误操作」难题，把安全治理和战略目标追踪合进同一张活作战图。",
      c5_r1_v: "备会耗时 -85%",
      c5_r1_d: "彻底告别每周手工截图拼 PPT，单席算力设硬上限防失控",
      c5_r2_v: "延期提前 5 天预警",
      c5_r2_d: "里程碑偏离与指标断档自动标红，秒级下钻证据链",
      c5_r3_v: "越权事故 0 次",
      c5_r3_d: "预览校验 → 人工确认 → 写入复核三重门禁 + 一键急停",
      c5_r4_v: "18+ 席位受控运行",
      c5_r4_d: "全员通过四道上岗门禁、最小权限隔离与一键紧急熔断",
      c5_chal: "企业推进 AI 转型常陷入「只管建、不敢放」的困局——担心智能体乱改生产数据或烧爆预算，同时高层复盘仍停留在滞后汇报。",
      c5_arch: "建立数字员工注册审批台账（权限范围、灰度沙箱、预算熔断、一键急停），并打通目标系统与实时 BI 只读同步，自动生成因果复盘视图。",
      c5_t1: "四门禁上岗审批",
      c5_t2: "一键紧急熔断",
      c5_t3: "实时 BI 口径同步",
      c5_t4: "证据链因果复盘",
      c6_badge: "转型 06 · 增长指挥舱与开源 macOS AI",
      c6_img_alt: "全局自动化营销中枢与原生 macOS AI 悬浮伴侣实拍图",
      c6_zoom_cap: "墨羽真实运行体系：左侧为全局增长中枢（Cloudflare D1 边缘统计与 18 平台合规守门），右侧为 GitHub 开源原生 macOS AI 悬浮伴侣",
      c6_before: "昂贵外部统计 SaaS、跨平台发帖因字数/重复踩坑限流、AI 工作流消耗多少 Token 与额度全凭盲猜。",
      c6_after: "Cloudflare Worker + D1 近零成本边缘统计、18 平台规则守门自动化指挥舱 + 开源 macOS 原生 AI 伴侣。",
      c6_sector: "增长运营自动化 & 原生桌面 AI 效率工具",
      c6_scope: "边缘统计 + 自动化增长中枢 + 开源 macOS 应用",
      c6_h: "全局自动化增长指挥舱 & macOS 原生 AI 悬浮伴侣",
      c6_lead: "我们自己每天都在真实运行的公开实战工程——没有花架子，代码与体验可直接上 GitHub 与官网现场检验。",
      c6_r1_v: "近零云端运维成本",
      c6_r1_d: "Cloudflare Worker + D1 无 Cookie 统计替代高价外部 SaaS",
      c6_r2_v: "每日 07:00 自动落盘",
      c6_r2_d: "多站流量归因、外联追踪与一键顺次发布流全自动协同",
      c6_r3_v: "18 平台合规守门",
      c6_r3_d: "发前硬拦截字数超限、内容重复与限流踩坑，保住账号权重",
      c6_r4_v: "GitHub 开源公开可验",
      c6_r4_d: "实时监控上下文、Token 速度与账号额度的原生 macOS HUD",
      c6_chal: "精干增长团队与一人公司既需要零追踪合规的第一方统计和防限流发布体系，也渴望一套顺手、可视化的桌面 AI 实时伴侣。",
      c6_arch: "极轻边缘埋点 + Cloudflare Worker/D1 存储 + SQLite 本地优先增长指挥舱 + 18 平台合规校验引擎 + 原生 macOS 悬浮伴侣。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18 平台合规门禁",
      c6_t3: "原生 macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 透明灵活的合作模式",
      eng_title: "四种合作切入方式，从单点见效到整套企业转型",
      eng_sub: "不堆砌冗余人月、不讲空壳概念——无论是整套企业级 AI 原生转型重构，还是先切一个 1–4 周见效的高 ROI 模块，或开发苹果/Steam 精品与旗舰官网，按阶段清晰交付。",
      e1_pace: "核心主打 · 最高 ROI",
      e1_h: "企业级 AI 原生全面转型与重构",
      e1_p: "围绕核心业务流完成诊断、流程再造、零耗硬规则护栏、多智能体上线、数字员工治理台与高管 BI 驾驶舱整体重构。",
      e2_pace: "1–4 周 · 单点快赢",
      e2_h: "高 ROI AI 专席与风控审批模块",
      e2_p: "快速切入最痛单点——如 AI 招聘、合同红线巡检、费用里程核查、智能派单或门店补货副驾，直接无缝接入现有办公体系。",
      e3_pace: "按里程碑交付",
      e3_h: "苹果应用 / macOS 工具 / 独立游戏",
      e3_p: "Swift / SwiftUI 原生开发、macOS 桌面效率软件、Godot 4 独立游戏原型与 Steam / iOS 双端上架全链路合作。",
      e4_pace: "1–2 周 · 上线即转化",
      e4_h: "五语种旗舰官网与边缘统计增长站",
      e4_p: "中英日韩繁原生母语撰稿、双端精致视觉动效、媒体素材包与第一方无 Cookie Cloudflare 归因统计闭环。",
      inq_eyebrow: "COMMISSION & TRANSFORMATION BRIEF · 1 分钟发起需求",
      inq_title: "聊聊你想重构的业务，或准备打造的产品",
      inq_sub: "点选下方的合作方向与期望节奏，右侧会自动生成一份清晰的需求单——一键拉起邮件直发，或复制发小红书/微信沟通，零注册、零追踪。",
      inq_step1: "1. 你希望推进哪些方向？（可多选）",
      inq_step2: "2. 期望推进节奏",
      inq_step3: "3. 补充几句企业规模、当前卡点或参考案例（选填）",
      tr_transform: "企业级 AI 原生全面转型与系统重构",
      tr_ai: "AI 智能体、合同/财务风控审核",
      tr_sys: "派单指挥塔 / 门店运营 / BI 驾驶舱",
      tr_apple: "iOS / iPadOS / macOS 原生应用",
      tr_game: "Steam / iOS 独立游戏共研",
      tr_web: "五语种旗舰官网与增长站",
      tm_fast: "1–2 周单点快速验证",
      tm_std: "1–3 个月完整重构交付",
      tm_part: "长期企业转型顾问/共研",
      tm_exp: "先聊现状做一次免费诊断",
      inq_preview_badge: "实时生成需求单",
      g_nda: "默认签署严格 NDA 保密协议，绝不外泄任何企业业务与数据",
      g_direct: "工作室主理人兼总架构师直接落地，拒绝中间商层层转包",
      g_source: "完整交付可自主运维的源码仓库、SOP 手册与后续演进支持",
      inq_send_mail: "一键打开邮件直发",
      inq_copy_btn: "一键复制需求单",
      pill_copy_email: "复制邮箱：moyuziya@163.com",
      pill_copy_xhs: "复制小红书号：495286617",
      placeholder_notes: "例如：我们是一家 200 人规模的连锁/制造/服务企业，希望围绕招聘、合同财务审批和经营看板做一套 AI 原生重构……",
      brief_header: "【墨羽AI工作室 · 企业 AI 原生转型 / 项目定制咨询单】",
      brief_lbl_tracks: "意向方向：",
      brief_lbl_time: "期望节奏：",
      brief_lbl_notes: "现状与需求：",
      brief_default_note: "（暂未填写补充说明，欢迎先沟通业务现状、痛点与 ROI 评估）",
      brief_subject: "企业 AI 原生转型 / 项目定制咨询 — 墨羽AI工作室",
      toast_copied_brief: "需求单已复制！可直接粘贴到邮件、微信或小红书发给我",
      toast_copied_val: "已复制：",
      toast_prefilled: "已为你选中同类转型方向并定位到需求单",
      footer_motto: "小实验，真作品 · Steam / iOS 独立游戏、苹果原生应用与企业级 AI 原生转型工坊。",
      footer_rights: "全部作品与企业级转型交付均严守保密协议、独立原创打磨。"
    },
    "en": {
      page_title: "Enterprise AI-Native Transformation & Real UI Showcase — YU MO AI LAB · 墨羽AI工作室",
      seal_title: "YU MO Ink Seal",
      nav_home: "← Studio Home",
      nav_home_short: "← Overview",
      nav_works: "Games & Apps",
      nav_playables: "Playables",
      nav_framework: "Framework",
      nav_cases: "UI & ROI Cases",
      nav_engagement: "Engagement",
      nav_inquiry: "Start Brief",
      hero_eyebrow: "YU MO AI LAB · Enterprise AI-Native Transformation & Architecture Refactoring",
      hero_title: "Full Enterprise AI-Native Transformation — Real Interfaces, Measurable ROI.",
      hero_lead: "We never bolt toy chatbots onto broken spreadsheets. YU MO AI LAB leads complete enterprise AI-native transformations—refactoring core recruiting, supply chain dispatch, legal/finance auditing, retail ops, and digital-employee governance from the ground up with real savings, speed, and zero-leakage control.",
      cta_cases: "Inspect 6 Real UI Captures & ROI",
      cta_brief: "Build a 1-Minute Transformation Brief",
      imp1_k: "Cost Reduction",
      imp1_v: "50%–85%+",
      imp1_s: "Replace high-fee external SaaS, free 60%–80% manual effort, and push 90%+ deterministic rules ahead of LLMs.",
      imp2_k: "Cycle Compression",
      imp2_v: "5×–30×",
      imp2_s: "Compress contract redlines, shift settlements, expense pre-audits, and executive reviews from days into minutes or seconds.",
      imp3_k: "Accuracy & Loss Prevention",
      imp3_v: "100% Pre-Audit",
      imp3_s: "Upgrade 10% spot-checking into 100% automated rule + AI gating—stopping over-budget payouts, errors, and risky clauses.",
      imp4_k: "Governance & Ownership",
      imp4_v: "Zero Lock-In",
      imp4_s: "Role-scoped digital employees, instant kill-switches, full audit logs, and 100% ownable source code handed to your team.",
      nda_strip: "Strict NDA Discipline: Cases 01–05 present NDA-redacted architectural UI captures reflecting our real deployed systems (client entities, people, and exact amounts are selectively blurred); Case 06 shows our own live running tools. Outcome metrics reflect anonymized real-deployment benchmarks.",
      fw_eyebrow: "THE GRAND ARCHITECTURE · 4-LAYER ENTERPRISE AI-NATIVE TRANSFORMATION",
      fw_title: "How We Refactor an Entire Enterprise from Manual Chaos to AI-Native Precision",
      fw_sub: "Each case below is a proven module inside one unified 4-layer blueprint—start with your single highest-pain bottleneck and expand seamlessly across every department.",
      fw1_h: "Workflow & Data Refactoring",
      fw1_p: "Turn fragmented spreadsheets, chat handoffs, and blind spots into structured closed-loop pipelines with real-time ownership and SLA visibility.",
      fw2_h: "Zero-Token Hard Rules & Guardrails",
      fw2_p: "Push 90%+ deterministic validations, shared budget ceilings, and compliance redlines into code ahead of any LLM—slashing token burn and eliminating hallucinations.",
      fw3_h: "Multi-Role AI Agents & Co-Pilots",
      fw3_p: "Focus LLMs where semantic judgment shines—candidate scoring, contract redlining, anomaly triage, and order drafting—always gated by human final sign-off.",
      fw4_h: "Digital-Employee Governance & BI",
      fw4_p: "Bind every digital employee to RBAC scopes, monthly spend caps, instant kill-switches, and live BI-synced executive OKR decision cockpits.",
      cases_eyebrow: "REAL PRODUCTION UI & OUTCOMES · SIX PROVEN TRANSFORMATION DOMAINS",
      cases_title: "Six Concrete Transformation Types Under One Enterprise AI-Native Framework",
      flt_all: "All Cases (6)",
      flt_ops: "Core Ops & Retail",
      flt_audit: "Legal & Finance Risk",
      flt_bi: "Governance & Growth",
      shot_nda_badge: "NDA-Redacted UI",
      shot_live_badge: "Live Running UI",
      btn_zoom: "Inspect High-Res UI",
      zoom_aria: "Expand full-resolution UI screenshot",
      btn_close: "Close (ESC)",
      lbl_before: "Before · Legacy Manual Flow",
      lbl_after: "After · AI-Native Refactor",
      roi_heading: "MEASURED TRANSFORMATION OUTCOMES (4 DIMENSIONS)",
      dim_cost: "Cost Saved",
      dim_speed: "Speed & Cycle",
      dim_risk: "Accuracy & Risk",
      dim_gov: "Org Leverage",
      lbl_challenge: "Legacy Pain Point",
      lbl_arch: "AI-Native Architecture",
      btn_similar: "Refactor This Domain →",
      ref_prefix: "Ref Case: ",
      roi_footnote: "Benchmark Note: Quantified savings, speedups, and risk-interception figures above reflect anonymized outcomes from real production deployments. Exact ROI for new engagements is baselined transparently during Phase 1 discovery.",
      c1_badge: "CASE 01 · HR & RECRUITING REFACTOR",
      c1_img_alt: "AI-Native Recruiting Operating System NDA-redacted UI capture",
      c1_zoom_cap: "4-Efficiency Executive Cockpit + A1–E1 Live Funnel + Cost Comparison + Overdue Queue (client & candidate fields NDA-blurred)",
      c1_before: "Scattered branch spreadsheets, pricey SaaS subscriptions, 24-day hiring lag, and unmonitored candidate drop-offs.",
      c1_after: "Unified A1–E1 funnel OS with 94% zero-token pre-filtering, async AI interviews, and 24h automatic IM nudges.",
      c1_sector: "Talent & HR Transformation · Multi-Branch Retail",
      c1_scope: "Full-Stack OS + Rule Engine + AI Interviews",
      c1_h: "AI-Native Full-Chain Recruiting Operating System",
      c1_lead: "Rebuilt multi-region hiring from risk screening and requisition intake to AI rubric evaluation, async interviews, and onboarding inside one 4-efficiency cockpit.",
      c1_r1_v: "-82%+ Total Cost",
      c1_r1_d: "Replaces pricey SaaS + 94% deterministic zero-token pre-screening",
      c1_r2_v: "24d → 9.4d Hire",
      c1_r2_d: "2.6× faster fill cycle with 24h automatic IM bottleneck alerts",
      c1_r3_v: "+41% Hit Rate",
      c1_r3_d: "100% pre-hire risk screening + unified criteria across regions",
      c1_r4_v: "-78% Manual Ops",
      c1_r4_d: "HRBP focuses purely on core interviews & offer negotiation",
      c1_chal: "High-frequency hiring across dozens of branches depended on fragmented chats and costly external tools, hiding pipeline leaks and burning recruiter hours.",
      c1_arch: "Zero-token deterministic rule pre-filter ahead of LLM semantic evaluation, async AI interviews, enterprise IM nudges, and live token circuit-breaker ledgers.",
      c1_t1: "94% Zero-Token Rules",
      c1_t2: "A1–E1 Live Funnel",
      c1_t3: "Async AI Interview",
      c1_t4: "Token Cost Ledger",
      c2_badge: "CASE 02 · SUPPLY CHAIN COMMAND TOWER",
      c2_img_alt: "Multi-Role Dispatch and Value Accounting Command Tower NDA-redacted UI capture",
      c2_zoom_cap: "6-Role Live Dispatch Queue + Early SLA Radar + Role Saturation Chart + T+0 Value Ledger (names & payouts NDA-blurred)",
      c2_before: "Verbal shift handoffs, uneven role workloads, and 3-day month-end manual payroll reconciliation disputes.",
      c2_after: "Live 6-role load-balanced dispatch, 35-min early SLA warnings, and T+0 auditable workload-to-payout ledger.",
      c2_sector: "Supply Chain Transformation · Central Hub Operations",
      c2_scope: "Real-Time Dispatch Tower + T+0 Settlement",
      c2_h: "Multi-Role Dispatch & Value Accounting Command Tower",
      c2_lead: "Refactored high-throughput warehouse shift dispatching, SLA exception alerts, and transparent workload-to-value settlement into one real-time precision ledger.",
      c2_r1_v: "-70% Recon Hours",
      c2_r1_d: "Eliminates manual shift tallying & cross-department cost splits",
      c2_r2_v: "3 Days → 5 Mins",
      c2_r2_d: "T+0 real-time payout visibility + 35-min advance SLA warnings",
      c2_r3_v: "<0.1% Error Rate",
      c2_r3_d: "Immutable audit trail prevents missed credits & payroll leaks",
      c2_r4_v: "98.4% On-Time",
      c2_r4_d: "+24.6% handoff punctuality & AI cross-role staffing prompts",
      c2_chal: "Six operational roles relied on verbal dispatch and paper tallies, producing uneven workloads, late handoffs, and recurring end-of-month settlement disputes.",
      c2_arch: "Load-balanced rule routing across 6 roles, real-time saturation charts, automatic cross-role reinforcement suggestions, and an immutable task-to-value ledger.",
      c2_t1: "6-Role Load Balancing",
      c2_t2: "SLA Countdown Radar",
      c2_t3: "T+0 Value Ledger",
      c2_t4: "1-Click Payroll Export",
      c3_badge: "CASE 03 · LEGAL & FINANCE RISK GUARD",
      c3_img_alt: "Legal Contract and Finance Approval AI Risk Audit Hub NDA-redacted UI capture",
      c3_zoom_cap: "Contract Redline Diff + Risk Health Gauge + Payment Cross-Audit + Mileage Check + Shared Budget Pool Lock (entities NDA-blurred)",
      c3_before: "10% manual spot-checking, hours per contract review, missed mileage inflation, and cross-form budget overruns.",
      c3_after: "14.2-second 100% pre-audit across contracts, payments & claims with mathematical shared budget-pool ceilings.",
      c3_sector: "Legal & Finance Risk Transformation",
      c3_scope: "Contract Redline AI + Payment Audit + Quota Pool",
      c3_h: "Legal Contract Patrol, Expense & Approval AI Risk Hub",
      c3_lead: "Unified 3-stage redline contract review, payment-to-contract cross-auditing, travel mileage checks, and hard shared budget pools into one compliance gate.",
      c3_r1_v: "-75% Audit Labor",
      c3_r1_d: "Reviewers inspect only pre-flagged exceptions with crisp summaries",
      c3_r2_v: "14.2s / Document",
      c3_r2_d: "Instant clause redlines & 1-click native Word comment export",
      c3_r3_v: "100% Full Pre-Audit",
      c3_r3_d: "Flags risky payment traps, missing proofs & duplicate claims",
      c3_r4_v: "Hard Quota Lock",
      c3_r4_d: "Hard math quota ceilings + human final approval + full audit log",
      c3_chal: "Legal and finance teams drowned in routine invoices, contracts, and mileage claims—leaving 90% unchecked under sampling and exposing capital to loopholes.",
      c3_arch: "Synchronized Highlight/Redline contract scanner, automated payment-vs-contract cross-verification, route reasonableness checks, and mathematical shared quota pools.",
      c3_t1: "Contract Redline AI",
      c3_t2: "Payment Cross-Audit",
      c3_t3: "Shared Quota Pool",
      c3_t4: "Word Comment Export",
      c4_badge: "CASE 04 · PARTNER STORE AI CO-PILOT",
      c4_img_alt: "Partner Store AI Co-Pilot and Smart Replenishment Platform NDA-redacted UI capture",
      c4_zoom_cap: "Multi-Store Health Matrix + 7-Day Sparklines + Guided Replenishment Queue + Compliance Patrol & Auto Briefings (stores NDA-blurred)",
      c4_before: "Intuition-based ordering, reactive firefighting after stockouts, and 2-hour manual partner review prep.",
      c4_after: "Daily 07:30 automated diagnostics, 48-hour early stockout alerts, guided order drafts, and 30-second partner briefs.",
      c4_sector: "Retail & Franchise Transformation · Partner Network",
      c4_scope: "Store Health Radar + AI Ordering + Compliance Patrol",
      c4_h: "Partner Store AI Co-Pilot & Smart Ordering Platform",
      c4_lead: "Turns daily multi-store sales velocity, inventory signals, and advisor service logs into predictive replenishment drafts, compliance patrolling, and executive briefings.",
      c4_r1_v: "-31% Dead Stock",
      c4_r1_d: "Catches slow-moving SKUs early to avoid end-of-month markdown loss",
      c4_r2_v: "2 Hours → 30 Secs",
      c4_r2_d: "Automated 07:30 diagnostics & ready-to-forward partner summaries",
      c4_r3_v: "-46% Stockouts",
      c4_r3_d: "48h advance hero-SKU alert + 99.2% service subsidy compliance",
      c4_r4_v: "3.2× Store Load",
      c4_r4_d: "One operator manages 32+ partner stores with 89% draft adoption",
      c4_chal: "Operators juggling dozens of partner stores missed subtle stockouts, overstock drifts, and off-policy verbal promises ahead of daily order cutoffs.",
      c4_arch: "Multi-store health scoring, 7-day trend sparklines, human-confirmed replenishment drafts, service-promise compliance patrols, and automated briefing generation.",
      c4_t1: "48h Stockout Radar",
      c4_t2: "Assisted Replenishment",
      c4_t3: "Service Compliance Guard",
      c4_t4: "Auto Briefings",
      c5_badge: "CASE 05 · AI GOVERNANCE & OKR COCKPIT",
      c5_img_alt: "Enterprise Digital-Employee Governance and Panoramic OKR Cockpit NDA-redacted UI capture",
      c5_zoom_cap: "Digital-Employee RBAC & Kill-Switch Matrix + Panoramic OKR Tree Synced with Live BI + Causal Review Loop (teams NDA-blurred)",
      c5_before: "Uncontrolled shadow AI scripts, conflicting BI definitions, and hours spent manually stitching weekly slides.",
      c5_after: "4-gate digital-employee onboarding with kill-switches + live BI-synced OKR war room and evidence-backed reviews.",
      c5_sector: "Organization & AI Governance · Executive War Room",
      c5_scope: "Agent Governance + Panoramic OKR + Live BI Sync",
      c5_h: "Digital-Employee Governance & Panoramic OKR / BI Cockpit",
      c5_lead: "Solves the hardest barrier to enterprise AI adoption—governance and accountability—by pairing RBAC agent control with a real-time executive OKR & BI cockpit.",
      c5_r1_v: "-85% Prep Time",
      c5_r1_d: "Zero manual slide stitching; per-agent monthly spend ceilings",
      c5_r2_v: "5 Days Earlier",
      c5_r2_d: "Automatic milestone drift radar flags delays before weekly review",
      c5_r3_v: "0 Security Leaks",
      c5_r3_d: "Preview → Human Approval → Write Verification + instant kill-switch",
      c5_r4_v: "18+ Agents Safe",
      c5_r4_d: "Every digital employee clears 4-gate onboarding & full audit log",
      c5_chal: "Scaling AI inside an enterprise stalls when leaders lack permission boundaries and cost caps—while executive reviews still lag behind manual slide decks.",
      c5_arch: "4-gate digital-employee admission workflow (scope, sandbox, fallback, kill-switch) paired with read-verified OKR & BI sync and causal review loops.",
      c5_t1: "Digital-Employee RBAC",
      c5_t2: "Instant Kill-Switch",
      c5_t3: "Live BI & OKR Tree",
      c5_t4: "Causal Review Loop",
      c6_badge: "CASE 06 · GROWTH HUB & OPEN-SOURCE HUD",
      c6_img_alt: "Autonomous Growth Command Center and Native macOS AI HUD real capture",
      c6_zoom_cap: "Live running architecture: left—Cloudflare D1 edge telemetry & 18-platform compliance guard; right—open-source native macOS AI HUD",
      c6_before: "Expensive analytics SaaS, accidental platform rule bans, and zero live visibility into AI token and quota burn.",
      c6_after: "Near-zero-cost Cloudflare edge telemetry, 18-platform compliance gating, and live open-source macOS AI HUD.",
      c6_sector: "Global Growth Automation & Native Desktop AI",
      c6_scope: "Cloudflare D1 + Growth Command + Open-Source macOS",
      c6_h: "Autonomous Growth Command Hub & Native macOS AI HUD",
      c6_lead: "Our own live, daily-running growth engine and publicly inspectable GitHub macOS companion—proving real visual craft, edge reliability, and compliance engineering.",
      c6_r1_v: "~$0 Cloud Ops",
      c6_r1_d: "Replaces paid analytics SaaS with cookie-free Cloudflare D1",
      c6_r2_v: "07:00 Daily Sync",
      c6_r2_d: "Automated multi-site attribution & 1-click launch workflow",
      c6_r3_v: "18-Platform Guard",
      c6_r3_d: "Blocks char-limit errors, duplicate copy & throttling traps",
      c6_r4_v: "Public GitHub Proof",
      c6_r4_d: "Live context, token speed & quota macOS HUD inspectable today",
      c6_chal: "Lean global teams face bloated analytics bills, cross-platform shadowbans from minor rule slips, and blind AI context and quota burn.",
      c6_arch: "Zero-cookie Cloudflare Worker + D1 collector, local-first SQLite command center with hard platform validators, and native macOS floating AI HUD.",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18-Platform Guard",
      c6_t3: "Native macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · TRANSPARENT ENGAGEMENT",
      eng_title: "Four Ways to Partner with YU MO AI LAB",
      eng_sub: "Start with full enterprise AI-native refactoring or one fast 1–4 week high-ROI module—or partner on Apple apps, Steam/iOS builds, and 5-locale flagship websites.",
      e1_pace: "Core Practice · Highest ROI",
      e1_h: "Enterprise AI-Native Transformation",
      e1_p: "End-to-end corporate refactoring: workflow redesign, zero-token guardrails, multi-agent systems, digital-employee governance, and executive BI cockpits.",
      e2_pace: "1–4 Weeks · Fast Proof",
      e2_h: "High-ROI AI Modules & Risk Auditing",
      e2_p: "Ship targeted wins fast—AI recruiting, contract/expense pre-audits, dispatch towers, or partner co-pilots integrated directly into your existing tools.",
      e3_pace: "Milestone-Based",
      e3_h: "Apple Apps, macOS Tools & Indie Games",
      e3_p: "Swift/SwiftUI iOS & macOS engineering, Godot 4 game prototyping, dual-platform Steam/iOS porting, and global App Store / Steamworks release prep.",
      e4_pace: "1–2 Weeks · Launch-Ready",
      e4_h: "5-Locale Flagship Sites & Growth Hubs",
      e4_p: "Editorial-grade product websites across 5 natively authored languages, interactive motion, and first-party cookie-free Cloudflare analytics.",
      inq_eyebrow: "COMMISSION & TRANSFORMATION BRIEF · 1-MINUTE BRIEF",
      inq_title: "Tell Us What You Want to Transform or Build.",
      inq_sub: "Pick your tracks and timeline below—we'll compose a crisp brief you can send via email in one click or copy into RedNote / WeChat. Zero logins or tracking forms.",
      inq_step1: "1. Transformation or Project Tracks (select one or more)",
      inq_step2: "2. Target Timeline",
      inq_step3: "3. Brief Context or Reference Case (Optional)",
      tr_transform: "Full Enterprise AI-Native Transformation",
      tr_ai: "AI Agents, Contract & Finance Audit",
      tr_sys: "Dispatch Tower / Store Ops / BI Cockpit",
      tr_apple: "iOS / iPadOS / macOS Native App",
      tr_game: "Steam / iOS Game Co-Dev",
      tr_web: "5-Locale Flagship Website",
      tm_fast: "Fast Proof (1–2 Weeks)",
      tm_std: "Full Refactor (1–3 Months)",
      tm_part: "Long-Term Transformation Partner",
      tm_exp: "Exploratory Diagnosis Chat",
      inq_preview_badge: "LIVE INQUIRY BRIEF",
      g_nda: "Strict NDA confidentiality by default — zero client data disclosure",
      g_direct: "Direct founder-architect execution — zero agency middlemen",
      g_source: "Full ownable source code, clean SOP runbooks & ongoing support",
      inq_send_mail: "Open Pre-Filled Email",
      inq_copy_btn: "Copy Brief Text",
      pill_copy_email: "Copy Email: moyuziya@163.com",
      pill_copy_xhs: "Copy RedNote ID: 495286617",
      placeholder_notes: "e.g. We want an enterprise AI-native refactoring across hiring + contract/expense auditing, or a 5-language Steam game site...",
      brief_header: "[YU MO AI LAB · Enterprise AI Transformation & Commission Brief]",
      brief_lbl_tracks: "Selected Tracks: ",
      brief_lbl_time: "Target Timeline: ",
      brief_lbl_notes: "Context & Goals: ",
      brief_default_note: "(No extra notes yet — happy to start with a quick workflow diagnosis and ROI scoping.)",
      brief_subject: "Enterprise AI Transformation / Project Brief — YU MO AI LAB",
      toast_copied_brief: "Project brief copied! Ready to paste into email or chat.",
      toast_copied_val: "Copied: ",
      toast_prefilled: "Pre-selected matching transformation track in the brief below",
      footer_motto: "Small Experiments. Real Builds. Steam & iOS Games, Apple Apps & Enterprise AI-Native Transformation.",
      footer_rights: "All works & enterprise transformations crafted independently under strict confidentiality."
    },
    "ko": {
      page_title: "기업급 AI 네이티브 전환 & 실화면 성과 — YU MO AI LAB · 모우 AI 스튜디오",
      seal_title: "모우 스튜디오 낙관 인장",
      nav_home: "← 스튜디오 홈",
      nav_home_short: "← 홈",
      nav_works: "게임 & 앱",
      nav_playables: "미니게임",
      nav_framework: "전환 프레임워크",
      nav_cases: "실화면 & 성과",
      nav_engagement: "협업 방식",
      nav_inquiry: "전환 의뢰",
      hero_eyebrow: "YU MO AI LAB · 기업급 AI 네이티브 전환 & 시스템 전면 재구축",
      hero_title: "단순 챗봇이 아닌, 기업 전체의 AI 네이티브 전환과 전면 재구축을 완수합니다.",
      hero_lead: "YU MO AI LAB은 낡은 시트에 AI를 덧붙이지 않습니다. 채용·물류 배차 정산·법무 계약 및 재무 감사·가맹 운영·디지털 직원 거버넌스까지 기업 핵심 운영체제를 밑바닥부터 AI 네이티브로 재구축해 비용 절감·속도 단축·리스크 손실 차단을 수치로 증명합니다.",
      cta_cases: "6대 실화면 & 4차원 성과 보기",
      cta_brief: "1분 전환 의뢰서 작성",
      imp1_k: "종합 비용 절감",
      imp1_v: "50%–85%+",
      imp1_s: "고가 외부 SaaS 대체 + 반복 업무 60~80% 해소 + 90% 이상 확정 규칙 선행으로 토큰 비용 최소화.",
      imp2_k: "업무 처리 가속",
      imp2_v: "5×–30×",
      imp2_s: "계약 검토·비용 사전감사·월말 정산·경영 회고를 며칠/수시간 단위에서 분/초 단위로 압축.",
      imp3_k: "정확도 & 손실 방지",
      imp3_v: "100% 전수 감사",
      imp3_s: "10% 표본 검사를 100% 자동 사전감사로 전환해 예산 초과·중복 청구·독소 조항 손실 원천 예방.",
      imp4_k: "거버넌스 & 자립 소유",
      imp4_v: "벤더 종속 제로",
      imp4_s: "디지털 직원 권한 격리·감사 로그·원클릭 킬스위치 적용, 전체 소스코드 100% 고객사 귀속.",
      nda_strip: "엄격한 NDA 원칙: 사례 01–05는 실제 구축 시스템을 기반으로 고객사·인명·금액 등 민감 항목을 부분 블러 처리한 비식별 아키텍처 실화면이며, 사례 06은 스튜디오 자체 가동 화면입니다. 성과 수치는 실전 구축 사례 기준 참고 범위입니다.",
      fw_eyebrow: "THE GRAND ARCHITECTURE · 기업급 AI 네이티브 전환 4계층 프레임워크",
      fw_title: "수작업 혼란에서 AI 네이티브 정밀 운영으로 바꾸는 4계층 재구축 설계",
      fw_sub: "아래 6대 사례는 하나의 통합 기업 전환 프레임워크 위에 구축된 실전 모듈입니다. 가장 아픈 병목 하나에서 시작해 전사로 매끄럽게 확장할 수 있습니다.",
      fw1_h: "업무 흐름 & 데이터 재설계층",
      fw1_p: "엑셀·메신저·구두 인계로 흩어진 업무를 구조화된 폐쇄 루프로 재편해 모든 단계의 상태와 책임을 실시간 가시화합니다.",
      fw2_h: "0-토큰 확정 규칙 & 리스크 방벽층",
      fw2_p: "90% 이상의 확정 검증·공유 예산 한도·법무 레드라인을 LLM 호출 전 코드로 먼저 차단해 환각과 과도한 API 비용을 막습니다.",
      fw3_h: "멀티 역할 AI 에이전트 실행층",
      fw3_p: "LLM은 후보자 심층 평가·계약 조항 대조·이상 진단·발주 초안 작성 등 고부가 판단에 집중하고 최종 승인권은 사람에게 남깁니다.",
      fw4_h: "디지털 직원 거버넌스 & BI 콕핏층",
      fw4_p: "디지털 직원 권한 승인·월 비용 한도·긴급 킬스위치를 통합 관리하고 실시간 BI·OKR 인과 회고 워룸에 직결합니다.",
      cases_eyebrow: "REAL PRODUCTION UI & OUTCOMES · 6대 전환 영역 실화면 & 정량 성과",
      cases_title: "하나의 기업 AI 네이티브 프레임워크 아래 검증된 6대 전환 유형 (클릭해 확대)",
      flt_all: "전체 사례 (6)",
      flt_ops: "핵심 운영·매장",
      flt_audit: "법무·재무 리스크",
      flt_bi: "AI 거버넌스·그로스",
      shot_nda_badge: "비식별 실화면",
      shot_live_badge: "실시간 가동 화면",
      btn_zoom: "고화질 실화면 확대",
      zoom_aria: "고해상도 UI 캡처 전체 화면 보기",
      btn_close: "닫기 (ESC)",
      lbl_before: "전환 전 · 수작업 흐름",
      lbl_after: "전환 후 · AI 네이티브 재구축",
      roi_heading: "전환 성과 & 4차원 정량 결과 (실전 비식별 기준)",
      dim_cost: "비용 절감",
      dim_speed: "속도·주기 단축",
      dim_risk: "정확도·손실 차단",
      dim_gov: "조직 효율·통제",
      lbl_challenge: "기존 핵심 병목",
      lbl_arch: "AI 네이티브 재구축 해법",
      btn_similar: "이 영역 전환 상담하기 →",
      ref_prefix: "참고 전환 사례: ",
      roi_footnote: "성과 기준 안내: 위 비용 절감·시간 단축·차단율 수치는 실제 프로덕션 구축 사례의 비식별 기준 범위이며, 신규 프로젝트는 1단계 진단에서 귀사 기준선에 맞춰 투명하게 ROI 목표를 산정합니다.",
      c1_badge: "전환 01 · 인사·채용 AI 재구축",
      c1_img_alt: "AI 네이티브 풀체인 채용 운영체제 비식별 실화면 캡처",
      c1_zoom_cap: "4대 효율 콕핏 + A1–E1 실시간 퍼널 + 비용 비교 + 지연 경보 큐 (고객·후보자 항목 NDA 블러 처리)",
      c1_before: "매장별 시트·고가 외부 SaaS 의존, 평균 24일 채용 지연과 지원자 이탈 무방비.",
      c1_after: "A1–E1 통합 OS + 94% 0-토큰 선행 필터 + 비동기 AI 면접 + 24시간 지연 자동 독촉.",
      c1_sector: "인사·채용 AI 전환 · 다지역 체인 리테일",
      c1_scope: "풀스택 채용 OS + 규칙 엔진 + AI 면접",
      c1_h: "AI 네이티브 풀체인 채용 운영체제",
      c1_lead: "리스크 사전 점검·채용 요청·AI 서류 스코어링·비동기 1차 면접·입사 전환까지 전 과정을 4대 효율 콕핏으로 재구축했습니다.",
      c1_r1_v: "종합 비용 -82%+",
      c1_r1_d: "고가 외부 SaaS 대체 + 94% 확정 선별 0-토큰 처리",
      c1_r2_v: "채용 24일 → 9.4일",
      c1_r2_d: "2.6× 속도 향상, 24h 지연 시 메신저 자동 독촉",
      c1_r3_v: "매칭 적중률 +41%",
      c1_r3_d: "100% 사전 리스크 점검 및 전 지역 평가 기준 통일",
      c1_r4_v: "HR 반복업무 -78%",
      c1_r4_d: "시트 정리·면접 조율 해방, 핵심 면접·처우 협상 집중",
      c1_chal: "다지역 매장 상시 채용이 채팅과 외산 툴에 흩어져 비용이 폭증하고 병목과 우수 인재 이탈을 제때 잡지 못했습니다.",
      c1_arch: "LLM 앞단에 0-토큰 확정 필터를 배치하고 AI 심층 평가·비동기 면접·사내 메신저 자동 독촉·토큰 한도 원장을 결합했습니다.",
      c1_t1: "94% 0-토큰 규칙",
      c1_t2: "A1–E1 실시간 퍼널",
      c1_t3: "비동기 AI 면접",
      c1_t4: "토큰 비용 원장",
      c2_badge: "전환 02 · 물류 배차 & 가치 정산 타워",
      c2_img_alt: "다직군 스마트 배차 및 가치 정산 커맨드 타워 비식별 실화면 캡처",
      c2_zoom_cap: "6개 직군 실시간 배차 큐 + 35분 사전 SLA 경보 + 포화도 차트 + T+0 정산 원장 (인명·금액 NDA 블러 처리)",
      c2_before: "구두 인계로 직군 간 업무 편중 심화, 월말 수기 급여 정산 3일 소요 및 분쟁 반복.",
      c2_after: "6개 직군 동적 부하 배차 + 35분 사전 SLA 경보 + T+0 투명 성과 정산 원장.",
      c2_sector: "공급망·물류 현장 전환 · 중앙 허브",
      c2_scope: "실시간 배차 타워 + SLA 레이더 + T+0 정산",
      c2_h: "다직군 스마트 배차 & 가치 정산 커맨드 타워",
      c2_lead: "대규모 물류 교대 작업의 실시간 배차·지연 경보·투명한 성과 정산 원장을 하나의 정밀 콘솔로 재구축했습니다.",
      c2_r1_v: "정산 공수 -70%",
      c2_r1_d: "월말 수기 집계와 부서별 원가 배분 작업 완전 제거",
      c2_r2_v: "정산 3일 → 5분",
      c2_r2_d: "T+0 당일 실적 가시화 + 35분 사전 지연 경보",
      c2_r3_v: "정산 오차 <0.1%",
      c2_r3_d: "변조 불가 이력으로 누락·과지급 차단 및 갈등 해소",
      c2_r4_v: "정시율 98.4%",
      c2_r4_d: "인계 정시율 +24.6% 향상, AI 직군 간 지원 인력 추천",
      c2_chal: "분류·검수·출고 6개 직군이 구두 배정과 수기 장부에 의존해 지연과 월말 정산 갈등이 반복됐습니다.",
      c2_arch: "규칙·부하 기반 실시간 배차, 직군별 포화도 차트, AI 임시 지원 제안 및 추적 가능한 작업-가치 정산 원장을 통합했습니다.",
      c2_t1: "6직군 부하 균형",
      c2_t2: "SLA 사전 경보",
      c2_t3: "T+0 가치 원장",
      c2_t4: "급여 원클릭 출력",
      c3_badge: "전환 03 · 법무 계약 & 재무 리스크 감사",
      c3_img_alt: "법무 계약·재무 결재 AI 리스크 감사 허브 비식별 실화면 캡처",
      c3_zoom_cap: "계약 레드라인 비교 + 리스크 건강 점수 + 지급 교차감사 + 마일리지 검증 + 공유 예산 풀 잠금 (상대방·금액 NDA 블러)",
      c3_before: "10% 표본 수기 검사, 계약 검토 수시간 소요, 마일리지 과다 청구 및 부서 예산 초과 누수.",
      c3_after: "14.2초 100% 전수 사전감사 + 계약·지급 교차 검증 + 수학적 공유 예산 풀 강제 차단.",
      c3_sector: "법무 컴플라이언스 × 재무 결재 AI 전환",
      c3_scope: "계약 레드라인 AI + 지급 감사 + 공유 예산 풀",
      c3_h: "법무 계약 순찰·경비·결재 AI 리스크 감사 허브",
      c3_lead: "3단계 계약 독소조항 스캔, 지급-계약 교차 대조, 출장 마일리지 검증과 공유 예산 한도 차단을 단일 관문으로 통합했습니다.",
      c3_r1_v: "심사 공수 -75%",
      c3_r1_d: "담당자가 실제 이상 건과 핵심 요약에만 집중",
      c3_r2_v: "건당 14.2초 감사",
      c3_r2_d: "즉시 레드라인 검출 및 Word 주석 파일 원클릭 출력",
      c3_r3_v: "100% 전수 사전감사",
      c3_r3_d: "선급금 함정·증빙 누락·중복 청구 리스크 사전 검출",
      c3_r4_v: "예산 풀 하드락",
      c3_r4_d: "공유 예산 풀 실시간 차감 잠금 + 사람 최종 승인 게이트",
      c3_chal: "계약과 영수증이 폭증하면서 10% 표본 검사에 그쳐 독소 조항과 예산 초과 누수를 놓치는 위험이 컸습니다.",
      c3_arch: "하이라이트/레드라인 계약 스캐너, 지급-계약 자동 교차 검증, 경로 타당성 분석 및 수학적 공유 예산 풀 제어 엔진을 결합했습니다.",
      c3_t1: "계약 레드라인 AI",
      c3_t2: "지급 교차 감사",
      c3_t3: "공유 예산 풀 제어",
      c3_t4: "Word 주석 내보내기",
      c4_badge: "전환 04 · 파트너 매장 AI 코파일럿",
      c4_img_alt: "파트너 매장 AI 코파일럿 및 스마트 발주 플랫폼 비식별 실화면 캡처",
      c4_zoom_cap: "다점포 건강 매트릭스 + 7일 추이 + 스마트 발주 초안 + 컴플라이언스 순찰 및 자동 브리핑 (매장·매출 NDA 블러)",
      c4_before: "감에 의존한 발주, 결품 발생 후 뒷수습, 파트너 리뷰 자료 수작업 2시간 소요.",
      c4_after: "매일 07:30 자동 매장 진단, 48시간 전 결품 경보, 발주 초안 생성 및 30초 자동 브리핑.",
      c4_sector: "리테일·가맹 채널 운영 AI 전환",
      c4_scope: "매장 건강 레이더 + AI 발주 + 컴플라이언스 순찰",
      c4_h: "파트너 매장 AI 코파일럿 & 스마트 발주 가드",
      c4_lead: "일일 매출·재고 회전·서비스 이행 로그를 예측형 발주 초안, 컴플라이언스 순찰 및 정기 파트너 브리핑으로 자동 전환합니다.",
      c4_r1_v: "악성 재고 -31%",
      c4_r1_d: "저회전 품목 조기 포착으로 월말 할인 손실 축소",
      c4_r2_v: "브리핑 2시간 → 30초",
      c4_r2_d: "07:30 자동 진단 및 파트너 즉시 공유용 핵심 요약 생성",
      c4_r3_v: "결품률 -46%",
      c4_r3_d: "48시간 전 주력 SKU 경보 + 서비스·지원 규정 99.2% 준수",
      c4_r4_v: "담당 효율 3.2×",
      c4_r4_d: "운영자 1명이 32+ 매장 안정 관리, 발주 초안 채택률 89%",
      c4_chal: "여러 가맹점을 맡은 운영자가 마감 전 품절·과재고와 현장 약속 이행 여부를 수작업으로 모두 챙기기 어려웠습니다.",
      c4_arch: "다점포 건강 점수·7일 추세선·인간 확인 게이트가 붙은 발주 초안·서비스 규정 순찰 및 자동 브리핑 생성기를 구축했습니다.",
      c4_t1: "48시간 결품 레이더",
      c4_t2: "스마트 발주 초안",
      c4_t3: "서비스 규정 순찰",
      c4_t4: "30초 자동 브리핑",
      c5_badge: "전환 05 · AI 거버넌스 & OKR 콕핏",
      c5_img_alt: "디지털 직원 거버넌스 및 전사 OKR 콕핏 비식별 실화면 캡처",
      c5_zoom_cap: "18석 디지털 직원 권한·킬스위치 통제 매트릭스 + 실시간 BI 연동 OKR 트리 + 인과 회고 루프 (부서·담당자 NDA 블러)",
      c5_before: "통제 없는 AI 스크립트 난립, BI 수치 불일치, 주간 회의 슬라이드 수기 취합에 반나절 소모.",
      c5_after: "4단계 심사 디지털 직원 권한 통제 + 원클릭 킬스위치 + 실시간 BI 직결 OKR 워룸.",
      c5_sector: "기업 AI 거버넌스 × 경영 전략 워룸",
      c5_scope: "에이전트 통제 + 파노라마 OKR + 실시간 BI",
      c5_h: "디지털 직원 거버넌스 & 전사 OKR / BI 콕핏",
      c5_lead: "전사 AI 도입의 최대 난제인 '권한 통제·예산 안전·경영 가시성'을 4관문 디지털 직원 관리와 실시간 BI 워룸으로 한 번에 해결했습니다.",
      c5_r1_v: "회의 준비 -85%",
      c5_r1_d: "수기 슬라이드 제거 + 에이전트별 월간 비용 상한 통제",
      c5_r2_v: "지연 5일 조기 경보",
      c5_r2_d: "마일스톤 이탈·지표 누락 자동 표시 및 증거 링크 추적",
      c5_r3_v: "보안·무단쓰기 0건",
      c5_r3_d: "사전미리보기→승인→재검증 잠금 + 즉시 킬스위치",
      c5_r4_v: "18+ 에이전트 안전가동",
      c5_r4_d: "모든 디지털 직원이 4관문 승인·최소권한·감사로그 통과",
      c5_chal: "AI를 조직 전반에 도입할 때 권한 오남용·비용 폭주 우려와 경영 지표 불일치가 발목을 잡았습니다.",
      c5_arch: "권한·샌드박스·대체안·킬스위치 4관문 등록 대장과 읽기 검증 OKR/BI 동기화 및 인과 회고 엔진을 통합했습니다.",
      c5_t1: "디지털 직원 RBAC",
      c5_t2: "즉시 킬스위치",
      c5_t3: "실시간 BI·OKR 트리",
      c5_t4: "인과 회고 루프",
      c6_badge: "전환 06 · 그로스 허브 & 오픈소스 HUD",
      c6_img_alt: "자율 그로스 커맨드 허브 및 네이티브 macOS AI HUD 실제 캡처",
      c6_zoom_cap: "실제 운용 스택: 좌측 Cloudflare D1 엣지 통계·18개 플랫폼 규정 가드, 우측 GitHub 오픈소스 네이티브 macOS AI HUD",
      c6_before: "비싼 분석 SaaS 비용, 플랫폼 글자수·규정 위반 노출 제한, AI 토큰·쿼터 소모 깜깜이 운영.",
      c6_after: "클라우드 비용 ~0원 Cloudflare 엣지 통계, 18개 플랫폼 규정 게이트 + 오픈소스 macOS AI HUD.",
      c6_sector: "글로벌 그로스 자동화 & 네이티브 데스크톱 AI",
      c6_scope: "Cloudflare D1 + 그로스 중추 + 오픈소스 macOS",
      c6_h: "자율 그로스 커맨드 허브 & 네이티브 macOS AI HUD",
      c6_lead: "스튜디오가 매일 실전 운용하는 공개 엔지니어링 스택—GitHub 코드와 라이브 사이트로 구현 품질을 직접 확인할 수 있습니다.",
      c6_r1_v: "클라우드 비용 ~0원",
      c6_r1_d: "쿠키리스 Cloudflare Worker + D1으로 유료 분석 SaaS 대체",
      c6_r2_v: "매일 07:00 자동 동기",
      c6_r2_d: "다사이트 유입 어트리뷰션 & 원클릭 발행 대기열 자동화",
      c6_r3_v: "18개 플랫폼 가드",
      c6_r3_d: "글자수 초과·중복 문구·노출 제한 리스크 발행 전 차단",
      c6_r4_v: "GitHub 오픈소스 실증",
      c6_r4_d: "컨텍스트·토큰 속도·쿼터를 실시간 감시하는 macOS HUD",
      c6_chal: "소규모 글로벌 팀은 무거운 SaaS 비용 없이 깔끔한 유입 분석·규정 차단·가벼운 AI 데스크톱 관제가 필요합니다.",
      c6_arch: "쿠키리스 Cloudflare Worker + D1 수집기, SQLite 로컬 그로스 허브, 18개 플랫폼 검증기 및 네이티브 macOS AI HUD를 결합했습니다.",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18개 플랫폼 가드",
      c6_t3: "네이티브 macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 투명한 협업 방식",
      eng_title: "단일 고효율 모듈부터 전사 AI 전환까지 4가지 협업 옵션",
      eng_sub: "불필요한 거품 없이 기업급 AI 네이티브 전면 전환, 1~4주 단기 핵심 모듈 구축, Apple/Steam 개발 및 5개국어 웹사이트까지 단계별로 투명하게 납품합니다.",
      e1_pace: "주력 수주 · 최고 ROI",
      e1_h: "기업급 AI 네이티브 전면 전환·재구축",
      e1_p: "업무 진단, 프로세스 재설계, 0-토큰 방벽, 멀티 에이전트, 디지털 직원 거버넌스와 경영 BI 콕핏까지 일괄 전환합니다.",
      e2_pace: "1~4주 · 빠른 실증",
      e2_h: "고효율 AI 모듈 & 리스크 사전감사",
      e2_p: "AI 채용·계약 레드라인·경비 감사·배차 타워·매장 코파일럿 등 가장 급한 영역부터 기존 시스템에 바로 연결합니다.",
      e3_pace: "마일스톤 정산",
      e3_h: "Apple 앱, macOS 도구 & 인디 게임",
      e3_p: "Swift/SwiftUI 네이티브 앱, Godot 4 게임 프로토타입, Steam·iOS 듀얼 포팅 및 글로벌 스토어 출시 지원.",
      e4_pace: "1~2주 · 즉시 론칭",
      e4_h: "5개국어 플래그십 사이트 & 엣지 통계",
      e4_p: "5개국어 현지 창작 공식 사이트, 인터랙션 연출 및 쿠키리스 Cloudflare 엣지 애널리틱스 구축.",
      inq_eyebrow: "COMMISSION & TRANSFORMATION BRIEF · 1분 의뢰서",
      inq_title: "전환하고 싶은 업무나 만들고 싶은 제품을 알려주세요.",
      inq_sub: "원하는 분야와 일정을 고르면 깔끔한 의뢰서가 자동 완성됩니다. 원클릭 이메일 발송 또는 복사 후 메신저로 바로 보낼 수 있어요.",
      inq_step1: "1. 희망 전환·개발 분야 (복수 선택 가능)",
      inq_step2: "2. 목표 일정",
      inq_step3: "3. 기업 규모, 핵심 병목 또는 참고 사례 (선택)",
      tr_transform: "기업급 AI 네이티브 전면 전환·재구축",
      tr_ai: "AI 에이전트, 계약·재무 리스크 감사",
      tr_sys: "배차 타워 / 매장 운영 / BI 콕핏",
      tr_apple: "iOS / iPadOS / macOS 네이티브 앱",
      tr_game: "Steam / iOS 인디 게임 공동 개발",
      tr_web: "5개국어 플래그십 웹사이트",
      tm_fast: "빠른 핵심 실증 (1~2주)",
      tm_std: "본격 시스템 재구축 (1~3개월)",
      tm_part: "장기 AI 전환 기술 파트너십",
      tm_exp: "현황 진단 사전 상담",
      inq_preview_badge: "실시간 의뢰서 미리보기",
      g_nda: "기본 NDA 비밀유지 계약 — 고객사 데이터·정보 외부 유출 제로",
      g_direct: "스튜디오 대표 겸 총괄 아키텍트가 직접 설계·구축 — 하청 없는 실행",
      g_source: "자체 운영 가능한 전체 소스코드, SOP 매뉴얼 및 사후 유지보수 지원",
      inq_send_mail: "이메일 바로 열기",
      inq_copy_btn: "의뢰서 복사하기",
      pill_copy_email: "이메일 복사: moyuziya@163.com",
      pill_copy_xhs: "샤오홍슈 ID 복사: 495286617",
      placeholder_notes: "예: 채용과 계약·경비 감사를 아우르는 기업 AI 네이티브 전환, 또는 5개국어 Steam 게임 공식 사이트를 검토 중입니다...",
      brief_header: "[YU MO AI LAB · 기업 AI 네이티브 전환 / 프로젝트 의뢰서]",
      brief_lbl_tracks: "희망 분야: ",
      brief_lbl_time: "목표 일정: ",
      brief_lbl_notes: "현황 및 메모: ",
      brief_default_note: "(추가 메모 없음 — 먼저 현재 업무 병목과 ROI 진단부터 편하게 논의하고 싶습니다.)",
      brief_subject: "기업 AI 네이티브 전환 / 프로젝트 의뢰 — YU MO AI LAB",
      toast_copied_brief: "의뢰서가 복사되었습니다! 이메일이나 메신저에 바로 붙여넣으세요.",
      toast_copied_val: "복사 완료: ",
      toast_prefilled: "유사한 전환 분야를 아래 의뢰서에 자동으로 선택해 두었습니다",
      footer_motto: "Small Experiments. Real Builds. Steam·iOS 게임, Apple 앱 & 기업 AI 네이티브 전환 스튜디오.",
      footer_rights: "모든 작품과 기업 전환 납품은 철저한 비밀유지 아래 독립 제작합니다."
    },
    "ja": {
      page_title: "企業AIネイティブ変革＆実画面成果 — YU MO AI LAB · 墨羽AIスタジオ",
      seal_title: "墨羽スタジオ落款印",
      nav_home: "← スタジオTOP",
      nav_home_short: "← TOP",
      nav_works: "ゲーム＆アプリ",
      nav_playables: "ミニゲーム",
      nav_framework: "変革フレーム",
      nav_cases: "実画面＆成果",
      nav_engagement: "依頼プラン",
      nav_inquiry: "変革相談",
      hero_eyebrow: "YU MO AI LAB · 企業規模のAIネイティブ変革＆基幹システム刷新",
      hero_title: "チャットを貼るだけではない——企業全体のAIネイティブ変革と全面刷新をやり切る。",
      hero_lead: "YU MO AI LABは既存シートに小手先のAIを足すのではなく、採用・物流配車精算・法務契約＆財務審査・店舗運営・デジタル社員統制まで企業運営を根底からAIネイティブへ刷新します。実画面とコスト削減・大幅時短・損失防止の4次元成果をご確認ください。",
      cta_cases: "6つの実画面＆4次元成果を見る",
      cta_brief: "1分で変革ブリーフを作成",
      imp1_k: "総合コスト削減",
      imp1_v: "50%–85%+",
      imp1_s: "高額SaaS置換＋反復工数60〜80%解放＋90%以上の確定ルール先行で推論費を極小化。",
      imp2_k: "処理リードタイム短縮",
      imp2_v: "5×–30×",
      imp2_s: "契約レッドライン、経費事前監査、月次精算、経営振り返りを数日・数時間から数分・数秒へ圧縮。",
      imp3_k: "精度向上＆損失防止",
      imp3_v: "100% 全件事前監査",
      imp3_s: "10%抜取検査を100%自動事前監査へ刷新し、予算超過・誤払い・危険条項による損失を未然防止。",
      imp4_k: "ガバナンス＆自社所有",
      imp4_v: "ロックインなし",
      imp4_s: "デジタル社員の権限分離・監査ログ・即時停止を標準装備し、ソース一式を企業へ完全帰属。",
      nda_strip: "厳格なNDA遵守：事例01〜05は実稼働システムに基づく匿名化アーキテクチャ画面（顧客名・氏名・金額は部分ぼかし済）、事例06は当工房の実稼働ツールです。定量成果は実導入の匿名化参考レンジです。",
      fw_eyebrow: "THE GRAND ARCHITECTURE · 企業AIネイティブ変革 4層フレームワーク",
      fw_title: "属人的な手作業を、AIネイティブな精密経営へ刷新する4層設計",
      fw_sub: "下記6つの事例はひとつの統合変革フレームワーク上の実証モジュールです。最も痛みの大きい業務1点から始め、全社へ無理なく横展開できます。",
      fw1_h: "業務フロー＆データ再設計層",
      fw1_p: "表計算・チャット・口頭引き継ぎに散らばる工程を構造化パイプラインへ再編し、進捗・SLA・責任を常時可視化します。",
      fw2_h: "0トークン確定ルール＆防壁層",
      fw2_p: "90%以上の確定検証・共有予算枠ロック・法務レッドラインをLLM手前のコードで遮断し、ハルシネーションと算力費を同時抑制します。",
      fw3_h: "多役割AIエージェント実行層",
      fw3_p: "候補者評価・契約条項照合・異常診断・発注案作成など高度な判断にLLMを集中させ、最終承認は必ず人間が握ります。",
      fw4_h: "デジタル社員統制＆BIコックピット層",
      fw4_p: "デジタル社員の着任承認・権限制限・月次上限・緊急停止を一元管理し、リアルタイムBIと全社OKR振り返りへ直結します。",
      cases_eyebrow: "REAL PRODUCTION UI & OUTCOMES · 6領域の実画面＆定量成果",
      cases_title: "ひとつの企業AIネイティブ変革枠組みで実証した6類型の刷新（クリックで拡大）",
      flt_all: "すべて (6)",
      flt_ops: "基幹業務・店舗",
      flt_audit: "法務・財務リスク",
      flt_bi: "AI統制・グロース",
      shot_nda_badge: "実画面・匿名化済",
      shot_live_badge: "実稼働キャプチャ",
      btn_zoom: "高解像度画面を拡大",
      zoom_aria: "高解像度UIキャプチャを拡大表示",
      btn_close: "閉じる (ESC)",
      lbl_before: "刷新前 · 手作業フロー",
      lbl_after: "刷新後 · AIネイティブ構成",
      roi_heading: "導入成果＆4次元の定量効果（匿名化済み実導入レンジ）",
      dim_cost: "コスト削減",
      dim_speed: "時短・高速化",
      dim_risk: "精度・損失防止",
      dim_gov: "組織レバレッジ",
      lbl_challenge: "刷新前の課題",
      lbl_arch: "AIネイティブ再設計",
      btn_similar: "この領域の刷新を相談 →",
      ref_prefix: "参考変革事例：",
      roi_footnote: "効果指標について：上記のコスト削減・時短・遮断率は実稼働プロジェクトの匿名化参考値です。新規ご相談時は第1段階の業務診断にて貴社実績に基づく明確なROI目標を策定します。",
      c1_badge: "変革 01 · 採用・人事AI刷新",
      c1_img_alt: "AIネイティブ全工程採用OSの匿名化済み実画面キャプチャ",
      c1_zoom_cap: "4効率コックピット＋A1〜E1リアルタイムファネル＋コスト比較＋滞留警報（顧客・候補者名はNDAぼかし済）",
      c1_before: "拠点別シートと高額外部SaaSに依存し、採用完了まで平均24日、途中離脱も把握不能。",
      c1_after: "A1〜E1統合OS＋94%の0トークン確定選別＋非同期AI面接＋24時間滞留の自動督促。",
      c1_sector: "採用・人事AI変革 · 多拠点チェーン小売",
      c1_scope: "フルスタック採用OS + ルール核 + AI面接",
      c1_h: "AIネイティブ全工程採用オペレーティングシステム",
      c1_lead: "リスク確認・求人起案・AI書類採点・非同期一次面接・入社までを一つの4効率コックピットへ完全刷新しました。",
      c1_r1_v: "総合コスト -82%+",
      c1_r1_d: "高額SaaSを置換し、94%の確定選別を0トークン処理",
      c1_r2_v: "採用 24日 → 9.4日",
      c1_r2_d: "2.6倍の高速化、24h滞留でチャット自動督促",
      c1_r3_v: "適合命中率 +41%",
      c1_r3_d: "100%事前リスク検査＋全拠点で統一された評価基準",
      c1_r4_v: "HR定型工数 -78%",
      c1_r4_d: "転記・日程調整から解放し最終面接と条件交渉へ集中",
      c1_chal: "多拠点の高頻度採用が手作業シートと高価な外部ツールに分断され、コスト膨張と優秀候補者の取りこぼしが起きていました。",
      c1_arch: "LLM手前に0トークン確定選別を置き、AI深掘り評価・非同期面接・チャット督促・トークン上限台帳を統合しました。",
      c1_t1: "94% 0トークン規則",
      c1_t2: "A1–E1ライブ歩留まり",
      c1_t3: "非同期AI面接",
      c1_t4: "トークン上限台帳",
      c2_badge: "変革 02 · 物流配車＆価値精算タワー",
      c2_img_alt: "多職種配車＆価値精算コマンドタワーの匿名化済み実画面キャプチャ",
      c2_zoom_cap: "6職種ライブ配車キュー＋35分前SLA警報＋負荷チャート＋T+0精算台帳（氏名・金額はNDAぼかし済）",
      c2_before: "口頭引き継ぎで負荷が偏り、月末の給与・出来高手集計に3日間かかり認識違いも多発。",
      c2_after: "6職種の動的負荷配車＋35分前SLA警報＋T+0で当日確認できる透明価値台帳。",
      c2_sector: "サプライチェーン刷新 · 中央倉庫ハブ",
      c2_scope: "リアルタイム配車塔 + SLA監視 + T+0精算",
      c2_h: "多職種スマート配車＆価値精算コマンドタワー",
      c2_lead: "高負荷倉庫シフトのリアルタイム配車・遅延警報・透明な作業価値精算を一つの精密コンソールへ刷新しました。",
      c2_r1_v: "精算工数 -70%",
      c2_r1_d: "月末の手集計と部門間コスト按分の手作業を撤廃",
      c2_r2_v: "精算 3日 → 5分",
      c2_r2_d: "T+0で当日実績を可視化＋35分前に遅延リスクを通知",
      c2_r3_v: "精算誤差 <0.1%",
      c2_r3_d: "改ざん耐性のある記録で計上漏れ・誤払いを根絶",
      c2_r4_v: "定時達成率 98.4%",
      c2_r4_d: "引き継ぎ定時率+24.6%、AIが応援配置を自動提案",
      c2_chal: "仕分け・検品・出荷の6職種が口頭配車と紙集計に頼り、遅延と月末評価の食い違いが常態化していました。",
      c2_arch: "ルール＋負荷駆動の動的配車、職種別稼働率チャート、AI応援配置提案、検証可能な作業価値台帳を一貫構築しました。",
      c2_t1: "6職種負荷平準化",
      c2_t2: "SLA事前警報",
      c2_t3: "T+0価値台帳",
      c2_t4: "給与ワンクリック出力",
      c3_badge: "変革 03 · 法務契約＆財務リスク監査",
      c3_img_alt: "法務契約＆財務審査AIガードの匿名化済み実画面キャプチャ",
      c3_zoom_cap: "契約レッドライン比較＋リスク健全スコア＋支払突合＋移動距離審査＋共有予算枠ロック（企業名・金額はNDAぼかし済）",
      c3_before: "10%の抜取目視チェック、契約レビューに数時間、移動距離水増しや部門横断の予算超過を見逃し。",
      c3_after: "14.2秒の100%全件事前監査＋契約・支払自動突合＋数理的な共有予算枠ハードロック。",
      c3_sector: "法務コンプライアンス × 財務承認AI刷新",
      c3_scope: "契約レッドラインAI + 支払突合 + 共有予算枠",
      c3_h: "法務契約巡回・経費・承認AIリスク監査基盤",
      c3_lead: "3段階の契約レッドライン診断、支払と契約のクロス監査、出張距離検証、共有予算枠制御を一つの防壁に統合しました。",
      c3_r1_v: "審査工数 -75%",
      c3_r1_d: "担当者は赤旗のついた真の例外案件のみを確認",
      c3_r2_v: "1件 14.2秒で監査",
      c3_r2_d: "長文契約も即座にリスク抽出しWordコメント付出力",
      c3_r3_v: "100% 全件事前監査",
      c3_r3_d: "危険な前払条件・証憑不備・重複申請を事前に検出",
      c3_r4_v: "共有予算枠ハードロック",
      c3_r4_d: "共有予算プールを即時減算ロック＋人間の最終承認",
      c3_chal: "契約と経費伝票の増加に対し抜取検査しかできず、不利条項や重複請求による資金流出リスクが残っていました。",
      c3_arch: "ハイライト／レッドライン契約スキャナー、支払・契約自動突合、移動経路妥当性判定、数理共有予算プールを統合実装しました。",
      c3_t1: "契約レッドラインAI",
      c3_t2: "支払クロス監査",
      c3_t3: "共有予算枠ロック",
      c3_t4: "Word注釈出力",
      c4_badge: "変革 04 · パートナー店舗AIコパイロット",
      c4_img_alt: "パートナー店舗AIコパイロット＆自動発注支援の匿名化済み実画面キャプチャ",
      c4_zoom_cap: "多店舗ヘルスマトリクス＋7日推移＋補充発注ドラフト＋規定巡回＆自動報告（店舗名・売上はNDAぼかし済）",
      c4_before: "勘頼みの発注で欠品と滞留が頻発し、パートナー向け振り返り資料作成に2時間を消費。",
      c4_after: "毎朝07:30に全店舗を自動診断、48時間前に欠品警報、発注ドラフトと30秒自動レポートを生成。",
      c4_sector: "フランチャイズ・店舗運営AI刷新",
      c4_scope: "店舗ヘルスレーダー + AI発注 + 巡回監視",
      c4_h: "パートナー店舗AIコパイロット＆スマート発注支援",
      c4_lead: "日次売上・在庫回転・サービス履行記録を予測発注ドラフト、コンプライアンス巡回、定期報告へ自動変換します。",
      c4_r1_v: "滞留在庫 -31%",
      c4_r1_d: "低回転SKUを早期検知し月末の値引き損失を圧縮",
      c4_r2_v: "報告 2時間 → 30秒",
      c4_r2_d: "毎朝07:30に共有可能な店舗診断サマリーを自動生成",
      c4_r3_v: "欠品発生 -46%",
      c4_r3_d: "48時間前に主力SKU警報＋サービス規定遵守率99.2%",
      c4_r4_v: "担当効率 3.2×",
      c4_r4_d: "1人で32店舗以上を安定支援、発注案採択率89%",
      c4_chal: "複数店舗を兼任する担当者が締切前に欠品・過剰在庫・現場サービスの規定逸脱をすべて手作業で拾うのは困難でした。",
      c4_arch: "多店舗ヘルススコア・7日推移ライン・人間確認付き補充ドラフト・サービス規定自動巡回・定期レポート生成を統合しました。",
      c4_t1: "48h欠品レーダー",
      c4_t2: "確認付スマート発注",
      c4_t3: "サービス規定巡回",
      c4_t4: "30秒自動レポート",
      c5_badge: "変革 05 · AIガバナンス＆OKRコックピット",
      c5_img_alt: "デジタル社員統制＆全社OKRコックピットの匿名化済み実画面キャプチャ",
      c5_zoom_cap: "18席デジタル社員の権限・緊急停止マトリクス＋BI直結OKRツリー＋因果振り返り（部門・担当者はNDAぼかし済）",
      c5_before: "野良AIスクリプトの権限乱立と予算無制限、週次会議前のスライド手作業に半日を浪費。",
      c5_after: "4関門承認のデジタル社員権限統制＋即時停止スイッチ＋BI直結OKR＆因果振り返り。",
      c5_sector: "組織AIガバナンス × 経営作戦室",
      c5_scope: "AI統制台帳 + パノラマOKR + リアルタイムBI",
      c5_h: "デジタル社員統制＆全社OKR / BIコックピット",
      c5_lead: "企業AI導入最大の壁である「権限・安全・費用統制」を4関門の着任管理とリアルタイム経営コックピットで解決しました。",
      c5_r1_v: "会議準備 -85%",
      c5_r1_d: "手作業スライドをゼロ化し、AI席ごとの月次上限を制御",
      c5_r2_v: "遅延を5日早く検知",
      c5_r2_d: "マイルストーン遅延や指標欠落を自動赤旗表示",
      c5_r3_v: "権限逸脱 0件",
      c5_r3_d: "事前プレビュー→承認→再検証ロック＋即時キルスイッチ",
      c5_r4_v: "18席以上を安全運用",
      c5_r4_d: "全デジタル社員が4関門審査・最小権限・監査ログに準拠",
      c5_chal: "AIの全社展開は「誤操作や予算暴走への不安」と「経営指標の不整合」によって止まりがちでした。",
      c5_arch: "範囲・サンドボックス・フォールバック・緊急停止の4関門登録台帳と、読取検証済みOKR/BI同期・因果分析ループを統合しました。",
      c5_t1: "デジタル社員RBAC",
      c5_t2: "即時キルスイッチ",
      c5_t3: "BI直結OKRツリー",
      c5_t4: "因果振り返りループ",
      c6_badge: "変革 06 · 自律グロース＆公開macOS HUD",
      c6_img_alt: "自律グロース指揮室＆ネイティブmacOS AI HUDの実稼働キャプチャ",
      c6_zoom_cap: "実稼働スタック：左がCloudflare D1エッジ解析＆18媒体ルールガード、右がGitHub公開中のネイティブmacOS AI HUD",
      c6_before: "高額な解析SaaS、媒体の文字数・規定違反による露出制限、AIトークン・枠消費の見えなさ。",
      c6_after: "ほぼ無料運用のCloudflareエッジ解析、18媒体ルールゲート＋GitHub公開macOS AI HUD。",
      c6_sector: "グローバル成長自動化＆ネイティブデスクトップAI",
      c6_scope: "Cloudflare D1 + グロース司令室 + 公開macOS",
      c6_h: "自律グロース指揮室＆ネイティブmacOS AI HUD",
      c6_lead: "当工房が毎日実運用している公開スタック。GitHubコードと本番サイトから実装品質をご自身の目で確認いただけます。",
      c6_r1_v: "クラウド費 ほぼ0円",
      c6_r1_d: "CookieレスのCloudflare Worker + D1で有料解析を置換",
      c6_r2_v: "毎朝07:00自動集計",
      c6_r2_d: "多サイト流入計測とワンクリック公開フローを自動化",
      c6_r3_v: "18媒体ルールガード",
      c6_r3_d: "文字数超過・重複表現・制限リスクを公開前に自動遮断",
      c6_r4_v: "GitHubでコード公開",
      c6_r4_d: "コンテキスト・生成速度・残枠を常時監視するmacOS HUD",
      c6_chal: "少人数グローバルチームは重いSaaS費用なしで正確な自社計測・媒体規定保護・軽量AI可視化を必要としています。",
      c6_arch: "CookieレスCloudflare Worker+D1収集、SQLiteローカル指令室、18媒体検証ゲート、ネイティブmacOS HUDを組み合わせました。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18媒体ガード",
      c6_t3: "ネイティブmacOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 透明な依頼プラン",
      eng_title: "1点突破から全社AI変革まで選べる4つの協業形態",
      eng_sub: "水増し人月なし——企業規模のAIネイティブ全面刷新、1〜4週の即効モジュール導入、Apple/Steam開発、5言語公式サイトまで明快に納品します。",
      e1_pace: "主力受託 · 最大ROI",
      e1_h: "企業AIネイティブ全面変革＆刷新",
      e1_p: "業務診断・フロー再設計・0トークン防壁・マルチエージェント・デジタル社員統制・経営BIコックピットまで一貫構築します。",
      e2_pace: "1〜4週 · 高速実証",
      e2_h: "即効AIモジュール＆リスク事前監査",
      e2_p: "AI採用・契約レッドライン・経費監査・配車タワー・店舗支援など最も効く領域から既存業務へ直結導入します。",
      e3_pace: "マイルストーン払",
      e3_h: "Appleアプリ、macOSツール＆ゲーム",
      e3_p: "Swift/SwiftUIネイティブ実装、Godot 4ゲーム試作、Steam・iOS両対応移植とグローバルストア配信支援。",
      e4_pace: "1〜2週 · 公開即稼働",
      e4_h: "5言語フラッグシップサイト＆解析基盤",
      e4_p: "5言語ネイティブ執筆の公式サイト、インタラクティブ演出、CookieレスCloudflareエッジ計測を構築します。",
      inq_eyebrow: "COMMISSION & TRANSFORMATION BRIEF · 1分ブリーフ",
      inq_title: "刷新したい業務、または作りたいプロダクトをお聞かせください。",
      inq_sub: "領域とスケジュールを選ぶだけで整った相談ブリーフが完成。ワンクリックでメール送信またはコピーしてそのまま送れます。",
      inq_step1: "1. ご希望の変革・開発領域（複数選択可）",
      inq_step2: "2. 目標スケジュール",
      inq_step3: "3. 組織規模・課題や参考事例（任意）",
      tr_transform: "企業AIネイティブ全面変革＆刷新",
      tr_ai: "AIエージェント・契約＆財務リスク監査",
      tr_sys: "配車タワー / 店舗運営 / BIコックピット",
      tr_apple: "iOS / iPadOS / macOS ネイティブアプリ",
      tr_game: "Steam / iOS インディーゲーム共同開発",
      tr_web: "5言語フラッグシップ公式サイト",
      tm_fast: "まず高速実証（1〜2週間）",
      tm_std: "本格システム刷新（1〜3ヶ月）",
      tm_part: "長期AI変革パートナー契約",
      tm_exp: "現状診断・方向性の相談",
      inq_preview_badge: "相談ブリーフ・プレビュー",
      g_nda: "厳格なNDAを標準対応 — 顧客データ・業務機密の流出ゼロ",
      g_direct: "代表兼チーフアーキテクトが直接設計・実装 — 丸投げ下請けなし",
      g_source: "自社運用できる全ソースコード、手順書一式と継続サポートを提供",
      inq_send_mail: "メール作成画面を開く",
      inq_copy_btn: "ブリーフをコピー",
      pill_copy_email: "メールをコピー：moyuziya@163.com",
      pill_copy_xhs: "RED IDをコピー：495286617",
      placeholder_notes: "例：採用と契約・経費審査を横断する企業AIネイティブ刷新、または5言語のSteamゲーム公式サイトを相談したいです…",
      brief_header: "【YU MO AI LAB · 企業AI変革／開発相談ブリーフ】",
      brief_lbl_tracks: "希望領域：",
      brief_lbl_time: "目標時期：",
      brief_lbl_notes: "現状・メモ：",
      brief_default_note: "（補足メモ未入力 — まずは現状のボトルネックとROI試算から相談希望）",
      brief_subject: "企業AI変革・開発のご相談 — YU MO AI LAB",
      toast_copied_brief: "ブリーフをコピーしました！メールやチャットにそのまま貼り付けられます。",
      toast_copied_val: "コピー完了：",
      toast_prefilled: "該当する変革領域を下の相談フォームに自動選択しました",
      footer_motto: "Small Experiments. Real Builds. Steam・iOSゲーム、Appleアプリ＆企業AI変革工房。",
      footer_rights: "すべての作品と企業変革納品は厳格な機密保持のもと独立制作します。"
    },
    "zh-Hant": {
      page_title: "企業級 AI 原生轉型與實景案例 — 墨羽AI工作室 · YU MO AI LAB",
      seal_title: "墨羽隨形草書印",
      nav_home: "← 返回工作室首頁",
      nav_home_short: "← 總覽",
      nav_works: "遊戲與作品",
      nav_playables: "互動遊樂場",
      nav_framework: "轉型框架",
      nav_cases: "實景與成效",
      nav_engagement: "合作方式",
      nav_inquiry: "發起需求",
      hero_eyebrow: "墨羽AI工作室 · 承接企業級 AI 原生轉型與全流程系統重構",
      hero_title: "承接企業級 AI 原生轉型與全流程系統重構——看得見實景，算得清成效。",
      hero_lead: "面向真正想靠 AI 產出營運成果的企業與團隊，墨羽AI工作室承接從底層流程再造、確定性風控護欄、多代理人實戰系統到數位員工治理台的全流程 AI 原生重構。下方 6 套介面為真實落地架構的去識別實景展示，看得見細節，也算得清成本、時效、準確率與止損帳。",
      cta_cases: "檢視 6 大實景截圖與四維成效",
      cta_brief: "1 分鐘產生企業轉型需求單",
      imp1_k: "綜合成本節省",
      imp1_v: "50%–85%+",
      imp1_s: "替代高昂外部 SaaS 訂閱、釋放 60%–80% 機械重複工時，並將 90%+ 確定性檢核前置做到 0-Token 消耗。",
      imp2_k: "作業時效提速",
      imp2_v: "5×–30×",
      imp2_s: "把合約紅線審閱、費用預審、班次月結核算與經營回顧從數天／數小時壓縮到數分鐘甚至十幾秒。",
      imp3_k: "準確率與風控止損",
      imp3_v: "100% 全量預審",
      imp3_s: "告別 10% 人工抽檢盲區，每張合約、請款單、核銷單過關必審，提前醒目標示並擋下超預算、錯付漏件與高風險條款。",
      imp4_k: "組織治理與原始碼歸屬",
      imp4_v: "零廠商鎖定",
      imp4_s: "數位員工依最小權限分權上線運作、全流程稽核留痕並配一鍵熔斷，完整程式碼全歸企業自主掌控。",
      nda_strip: "嚴格保密承諾（NDA）：案例 01–05 為基於真實落地系統的去識別實景架構介面（合作方名稱、姓名、單號與具體金額已局部模糊），案例 06 為工作室自用即時運行工具；量化成果為實務專案去識別區間參考。",
      fw_eyebrow: "THE GRAND ARCHITECTURE · 企業級 AI 原生轉型四層重構框架",
      fw_title: "在這個大框架下，我們如何把傳統企業重構為 AI 原生組織",
      fw_sub: "下方 6 大營運改造並非零散拼湊，而是同一套四層架構在不同領域的落地切片——你可以先從痛點最深的一個環節切入，也能沿統一底座向全公司橫向推展。",
      fw1_h: "作業流程與資料再造層",
      fw1_p: "將散落在表單、群組與口頭交接的黑箱環節重塑為結構化完整流程，讓每步狀態、時效與責任即時透明。",
      fw2_h: "零耗硬規則與風控防線層",
      fw2_p: "把 90%+ 確定性規則、共享預算池上限與法務財務紅線下沉至程式前置攔截，大幅降低算力費並防杜幻覺。",
      fw3_h: "多角色 AI 代理人執行層",
      fw3_p: "讓大型語言模型專注發揮語意優勢：履歷深度評分、合約條款比對、異常診斷與補貨草案，最終核准權始終交由人工。",
      fw4_h: "數位員工治理與高階儀表板層",
      fw4_p: "集中納管每位數位員工的導入簽核、權限邊界、月度熔斷與緊急急停，並直連即時 BI 與全景 OKR 因果回顧作戰室。",
      cases_eyebrow: "REAL PRODUCTION UI & OUTCOMES · 六大轉型領域實景與量化成效",
      cases_title: "企業級 AI 原生轉型大框架下的 6 類代表改造（點選圖片可放大細看）",
      flt_all: "全部轉型案例 (6)",
      flt_ops: "核心營運與門市",
      flt_audit: "法務與財務風控",
      flt_bi: "AI 治理與成長",
      shot_nda_badge: "去識別架構介面",
      shot_live_badge: "真實運行實拍",
      btn_zoom: "點選放大看清細節",
      zoom_aria: "放大檢視高解析實景介面截圖",
      btn_close: "關閉大圖 (ESC)",
      lbl_before: "改造前 · 傳統人工流",
      lbl_after: "改造後 · AI 原生重構態",
      roi_heading: "改造成效與四維量化結果（實務落地去識別區間）",
      dim_cost: "成本節省",
      dim_speed: "時效提速",
      dim_risk: "準確與止損",
      dim_gov: "人效與治理",
      lbl_challenge: "改造前核心痛點",
      lbl_arch: "AI 原生重構方案",
      btn_similar: "依此方向諮詢轉型改造 →",
      ref_prefix: "參考轉型案例：",
      roi_footnote: "成效說明：以上成本降幅、時效壓縮與風控覆蓋率均來自實務上線專案之去識別基準；新專案啟動前將於第一階段依貴司實況共同訂定清楚可驗的 ROI 目標。",
      c1_badge: "轉型 01 · 招募與人力 AI 重構",
      c1_img_alt: "AI 原生全流程招募作業系統去識別實景介面",
      c1_zoom_cap: "四效總覽儀表板 + A1–E1 即時轉換漏斗 + 成本拆解 + 逾期督辦佇列（客戶與個人欄位已依 NDA 局部模糊）",
      c1_before: "多門市仰賴表單群組傳履歷、高價外部招募 SaaS 吃預算、平均 24 天才到職且流失無預警。",
      c1_after: "A1–E1 全流程統一儀表板 + 94% 硬條件零 Token 前置攔截 + 非同步 AI 初面 + 24h 逾期自動提醒。",
      c1_sector: "人力與招募 AI 原生重構 · 多區連鎖",
      c1_scope: "全流程招募 OS + 規則前置引擎 + AI 初面",
      c1_h: "AI 原生全流程招募作業系統",
      c1_lead: "從風險查核、編制簽核、多管道履歷彙整、AI 評分初篩到非同步初面與入職完整流程，將整條招募作業重構為高透明四效儀表板。",
      c1_r1_v: "綜合降本 82%+",
      c1_r1_d: "替代高昂外部招募 SaaS，94% 硬篩選零 Token 消耗",
      c1_r2_v: "到職 24天 → 9.4天",
      c1_r2_d: "全流程提速 2.6×，逾 24h 自動觸發企業通訊督辦",
      c1_r3_v: "精準命中率 +41%",
      c1_r3_d: "100% 前置風險查核，跨區門市篩選標準完全一致",
      c1_r4_v: "HR 機械減負 -78%",
      c1_r4_d: "告別整理表單與重複約面，聚焦核心複試與核薪",
      c1_chal: "跨區門市高頻招募仰賴多套外購軟體與手工表單，費用高昂、篩選標準不一，優質候選人常因回覆慢流失。",
      c1_arch: "建立硬規則 0-Token 前置過濾器 + 模型深度語意評分 + 非同步初面 + 即時算力熔斷帳本，並與企業通訊深度連動。",
      c1_t1: "94% 零耗硬規則",
      c1_t2: "A1–E1 全流程漏斗",
      c1_t3: "非同步 AI 初面",
      c1_t4: "算力熔斷帳本",
      c2_badge: "轉型 02 · 供應鏈調度與自動結算",
      c2_img_alt: "多工種智慧派單與價值核算指揮塔去識別實景介面",
      c2_zoom_cap: "中心樞紐 6 工種智慧派單佇列 + SLA 提前預警 + 飽和度監控 + T+0 自動核算帳本（人名與金額已依 NDA 局部模糊）",
      c2_before: "分揀／品檢／出貨仰賴口頭派工，忙閒失衡，月底財務手工核對計件需 3 天且爭議頻傳。",
      c2_after: "6 工種動態負載均衡派單 + SLA 提前 35 分鐘提級預警 + 每筆任務 T+0 即時透明價值帳本。",
      c2_sector: "供應鏈與現場營運重構 · 大型中心樞紐",
      c2_scope: "即時智慧派單塔 + SLA 雷達 + T+0 價值帳本",
      c2_h: "多工種智慧派單與價值核算指揮塔",
      c2_lead: "將高吞吐倉儲班次的跨工種調度、逾時預警與透明績效核算合而為一，讓主管在單一畫面控場、現場當班見帳、財務一鍵結薪。",
      c2_r1_v: "核薪工時 -70%",
      c2_r1_d: "消除月底手工登打、交叉核對與跨部門成本分攤耗時",
      c2_r2_v: "月結 3天 → 5分鐘",
      c2_r2_d: "T+0 即時出帳，SLA 倒數提前 35 分鐘觸發借調提醒",
      c2_r3_v: "結算誤差 <0.1%",
      c2_r3_d: "全流程不可竄改留痕，0 筆漏算錯付並終結核薪爭議",
      c2_r4_v: "履約準時率 98.4%",
      c2_r4_d: "跨工種交接準時率提升 24.6%，AI 自動提出支援建議",
      c2_chal: "現場 6 個作業工種靠人工喊話交接，品檢與出貨易積壓延誤；月底仰賴試算表手算計件與分攤，費時又易起爭議。",
      c2_arch: "規則與負載雙驅動派單引擎、多工種吞吐飽和度監控、AI 調度建議，以及依權重與零差錯規則即時驗算的透明帳本。",
      c2_t1: "6 工種負載均衡",
      c2_t2: "SLA 提前預警",
      c2_t3: "T+0 價值帳本",
      c2_t4: "財務一鍵匯出",
      c3_badge: "轉型 03 · 法務合約與財務風控重構",
      c3_img_alt: "法務合約巡檢與財務簽核 AI 風控平台去識別實景介面",
      c3_zoom_cap: "合約紅線修訂對比模式 + 風控健康分 + 付款交叉稽核 + 差旅里程預審 + 共享預算池防線（主體與金額已依 NDA 局部模糊）",
      c3_before: "法務人工審閱長合約動輒數小時，財務僅靠 10% 人工抽檢易漏掉重複核銷、里程灌水與跨表超預算。",
      c3_after: "14.2 秒三階段合約紅線掃描 + 100% 付款／差旅自動預審 + 數學級共享預算池硬鎖止損。",
      c3_sector: "法務合規 × 財務簽核 AI 風控重構",
      c3_scope: "合約紅線 AI + 付款交叉稽核 + 共享預算池",
      c3_h: "法務合約巡檢與財務簽核 AI 風控核查平台",
      c3_lead: "串接整合合約條文審閱、請款與合約交叉核對、差旅里程稽核以及跨表共享預算池，把事後救火升級為事前 100% 自動預審把關。",
      c3_r1_v: "審單人工 -75%",
      c3_r1_d: "法務與財務只聚焦被醒目標示的真異常，不必通讀常規附件",
      c3_r2_v: "單據 14.2 秒預審",
      c3_r2_d: "長合約秒級產出紅線批註，支援一鍵匯出原生 Word 批註版",
      c3_r3_v: "100% 全量預審",
      c3_r3_d: "提前醒目標示並擋下付款脫節陷阱、缺驗收單請款與異常里程重複申報",
      c3_r4_v: "預算池硬鎖止損",
      c3_r4_d: "共享預算池先填先佔即時扣減，觸紅線硬阻斷 + 人工終審",
      c3_chal: "企業單據與合約量暴增後，人工僅能低比例抽檢，既潛藏大額預付漏洞與條款陷阱，也難防跨部門預算超支流失。",
      c3_arch: "建立三階段合約紅線引擎（標示／修訂對比／匯出批註）、付款標的交叉比對、里程軌跡核驗及數學級共享預算池防線。",
      c3_t1: "合約紅線掃描",
      c3_t2: "付款合約交叉稽核",
      c3_t3: "差旅里程預審",
      c3_t4: "共享預算池硬控",
      c4_badge: "轉型 04 · 通路與合作門市 AI 副駕",
      c4_img_alt: "合作門市 AI 營運副駕去識別實景介面",
      c4_zoom_cap: "多門市健康雷達 + 7 日走勢 + AI 智慧補貨佇列 + 服務合規巡檢 + 每日自動簡報（門市名與營收已依 NDA 局部模糊）",
      c4_before: "資深營運憑經驗與手工拉表盯店，截單前顧不及，斷貨與囤貨積壓頻發，準備回顧簡報需 2 小時。",
      c4_after: "每日 07:30 自動診斷全網門市、提前 48h 預警斷貨、預生成補貨草案並 30 秒產出夥伴簡報。",
      c4_sector: "連鎖加盟與通路營運 AI 重構 · 多門市網絡",
      c4_scope: "門市健康雷達 + 輔助補貨 + 合規巡檢 + 自動簡報",
      c4_h: "合作門市 AI 營運副駕與智慧補貨守護台",
      c4_lead: "將每日銷售曲線、庫存週轉與顧問服務履約紀錄匯聚於單一工作台，讓每位營運都具備資料驅動的 AI 副駕。",
      c4_r1_v: "過量積壓 -31%",
      c4_r1_d: "提前鎖定慢動品項並提供調撥促銷建議，降低折價損失",
      c4_r2_v: "簡報 2小時 → 30秒",
      c4_r2_d: "每日自動產出門市重點診斷，可直接轉發夥伴對齊",
      c4_r3_v: "暢銷斷貨 -46%",
      c4_r3_d: "提前 48h 預警缺口，服務與補貼合規巡檢達 99.2%",
      c4_r4_v: "單人承載 3.2×",
      c4_r4_d: "單名營運可穩健託管 32+ 門市，AI 補貨草案採納率 89%",
      c4_chal: "多門市營運高度仰賴個人經驗，臨近截單難以逐品排查缺貨與積壓，且外勤拜訪與補貼承諾缺乏自動合規追蹤。",
      c4_arch: "建立多門市健康評分與趨勢監控、結合週期波動的補貨草案引擎（嚴守人工確認門禁）、服務合規自動巡檢及簡報生成器。",
      c4_t1: "48h 斷貨預警",
      c4_t2: "人工確認補貨流",
      c4_t3: "服務履約巡檢",
      c4_t4: "30秒自動簡報",
      c5_badge: "轉型 05 · 數位員工治理與高階儀表板",
      c5_img_alt: "企業數位員工治理台與高階全景 OKR 作戰室去識別實景介面",
      c5_zoom_cap: "18 席受控數位員工權限與熔斷矩陣 + 全景目標樹即時 BI 聯動 + 因果回顧證據鏈（部門與負責人已依 NDA 局部模糊）",
      c5_before: "各部門私建腳本權限混亂、算力無上限，高階週會前要花半天核對衝突指標與手工拼簡報。",
      c5_after: "數位員工四道門禁分權導入啟用 + 一鍵熔斷急停 + 全景目標樹直連即時 BI 與證據化因果回顧。",
      c5_sector: "企業 AI 安全治理 × 高階策略決策作戰室",
      c5_scope: "數位員工治理 + 全景 OKR + 即時 BI 同步",
      c5_h: "企業數位員工治理台與全景 OKR / BI 作戰室",
      c5_lead: "解決企業規模化導入 AI 最怕的「管不住、算不清、越權誤操作」難題，把安全治理與目標追蹤融進同一動態作戰圖。",
      c5_r1_v: "備會耗時 -85%",
      c5_r1_d: "告別每週手工截圖拼簡報，單席算力設硬上限防失控",
      c5_r2_v: "延期提前 5 天預警",
      c5_r2_d: "里程碑偏離與指標缺漏自動醒目標示，秒級深入追查證據鏈",
      c5_r3_v: "越權事故 0 次",
      c5_r3_d: "預覽檢核 → 人工確認 → 寫入複核三重門禁 + 一鍵急停",
      c5_r4_v: "18+ 席位受控運行",
      c5_r4_d: "全員通過四道導入門禁、最小權限隔離與一鍵緊急熔斷",
      c5_chal: "企業推進 AI 轉型常卡在「只敢試、不敢放」——擔心代理人誤改生產資料或爆預算，同時高層回顧仍停留在滯後簡報。",
      c5_arch: "建立數位員工註冊簽核帳本（權限範圍、漸進式沙箱、預算熔斷、一鍵急停），並串接整合目標與即時 BI 唯讀同步及因果回顧視圖。",
      c5_t1: "四門禁導入核准",
      c5_t2: "一鍵緊急熔斷",
      c5_t3: "即時 BI 指標同步",
      c5_t4: "證據鏈因果回顧",
      c6_badge: "轉型 06 · 成長指揮艙與開源 macOS AI",
      c6_img_alt: "全域自動化行銷中樞與原生 macOS AI 懸浮伴侶實拍圖",
      c6_zoom_cap: "墨羽真實運行架構：左側為全域成長中樞（Cloudflare D1 邊緣統計與 18 平台合規守門），右側為 GitHub 開源原生 macOS AI 懸浮伴侶",
      c6_before: "昂貴外部統計 SaaS、跨平台發文因字數／重複踩雷限流、AI 工作流消耗多少 Token 與額度全憑盲猜。",
      c6_after: "Cloudflare Worker + D1 近零成本邊緣統計、18 平台規則守門自動化指揮艙 + 開源 macOS 原生 AI 伴侶。",
      c6_sector: "出海成長自動化 & 原生桌面 AI 效率工具",
      c6_scope: "邊緣統計 + 自動化成長中樞 + 開源 macOS 應用",
      c6_h: "全域自動化成長指揮艙 & macOS 原生 AI 懸浮伴侶",
      c6_lead: "我們自己每天都在真實運行的公開實戰工程——沒有花架子，原始碼與體驗可直接上 GitHub 與官網現場檢視。",
      c6_r1_v: "近零雲端維運成本",
      c6_r1_d: "Cloudflare Worker + D1 無 Cookie 統計替代高價外部 SaaS",
      c6_r2_v: "每日 07:00 自動彙整更新",
      c6_r2_d: "多站流量歸因、外部合作開發追蹤與一鍵依序發布流全自動協作",
      c6_r3_v: "18 平台合規守門",
      c6_r3_d: "發前硬攔截字數超限、內容重複與限流風險，穩住帳號權重",
      c6_r4_v: "GitHub 開源公開可驗",
      c6_r4_d: "即時監控上下文、Token 速度與帳號額度的原生 macOS HUD",
      c6_chal: "精實成長團隊與一人公司既需要零追蹤合規的第一方統計與防限流發布體系，也渴望順手、視覺化的桌面 AI 即時伴侶。",
      c6_arch: "極輕邊緣事件追蹤 + Cloudflare Worker/D1 儲存 + SQLite 本地優先成長指揮艙 + 18 平台合規檢查引擎 + 原生 macOS 懸浮伴侶。",
      c6_t1: "Cloudflare Worker + D1",
      c6_t2: "18 平台合規門禁",
      c6_t3: "原生 macOS HUD",
      eng_eyebrow: "HOW WE WORK TOGETHER · 透明彈性的合作模式",
      eng_title: "四種合作切入方式，從單點見效到整套企業轉型",
      eng_sub: "不綁冗餘人月、不講空泛術語——無論是整套企業級 AI 原生轉型重構，還是先切一個 1–4 週見效的高 ROI 模組，或開發蘋果／Steam 作品與旗艦官網，清楚分段交付。",
      e1_pace: "核心主打 · 最高 ROI",
      e1_h: "企業級 AI 原生全面轉型與重構",
      e1_p: "圍繞核心作業流完成診斷、流程再造、零耗硬規則護欄、多代理人上線、數位員工治理台與高階 BI 儀表板整體重構。",
      e2_pace: "1–4 週 · 單點快贏",
      e2_h: "高 ROI AI 專屬模組與風控簽核",
      e2_p: "快速切入最痛單點——如 AI 招募、合約紅線巡檢、費用里程核查、智慧派單或門市補貨副駕，直接無縫串接現有系統。",
      e3_pace: "按里程碑交付",
      e3_h: "蘋果軟體 / macOS 工具 / 獨立遊戲",
      e3_p: "Swift / SwiftUI 原生開發、macOS 桌面效率工具、Godot 4 遊戲原型與 Steam / iOS 雙端上架全流程支援。",
      e4_pace: "1–2 週 · 上線即轉換",
      e4_h: "五語旗艦官網與邊緣統計成長站",
      e4_p: "五語母語獨立撰稿、雙端細膩動效、媒體素材包與第一方無 Cookie Cloudflare 歸因統計流程。",
      inq_eyebrow: "COMMISSION & TRANSFORMATION BRIEF · 1 分鐘發起需求",
      inq_title: "聊聊你想重構的營運流程，或準備打造的產品",
      inq_sub: "點選下方合作方向與預期節奏，右側即時整理好需求單——一鍵開啟郵件直寄，或複製貼到小紅書／通訊軟體，零註冊、零追蹤。",
      inq_step1: "1. 你希望推進哪些方向？（可複選）",
      inq_step2: "2. 預期推進節奏",
      inq_step3: "3. 補充企業規模、當前瓶頸或參考案例（選填）",
      tr_transform: "企業級 AI 原生全面轉型與系統重構",
      tr_ai: "AI 代理人、合約／財務風控審核",
      tr_sys: "派單指揮塔 / 門市營運 / BI 儀表板",
      tr_apple: "iOS / iPadOS / macOS 原生應用",
      tr_game: "Steam / iOS 獨立遊戲共研",
      tr_web: "五語種旗艦官網與成長站",
      tm_fast: "1–2 週單點快速驗證",
      tm_std: "1–3 個月完整重構交付",
      tm_part: "長期企業轉型顧問／共研",
      tm_exp: "先聊現況做一次免費診斷",
      inq_preview_badge: "即時需求單預覽",
      g_nda: "預設簽署嚴格 NDA 保密協議，絕不外洩任何企業營運細節",
      g_direct: "工作室主理人兼總架構師直接落地，無中間商層層轉包",
      g_source: "完整交付可自主維運的原始碼、SOP 手冊與後續演進支援",
      inq_send_mail: "一鍵開啟郵件直寄",
      inq_copy_btn: "一鍵複製需求單",
      pill_copy_email: "複製信箱：moyuziya@163.com",
      pill_copy_xhs: "複製小紅書號：495286617",
      placeholder_notes: "例如：我們是一間 200 人規模的連鎖／製造／服務企業，希望圍繞招募、合約財務簽核與經營看板做一套 AI 原生重構……",
      brief_header: "【墨羽AI工作室 · 企業 AI 原生轉型／專案客製諮詢單】",
      brief_lbl_tracks: "意向方向：",
      brief_lbl_time: "預期節奏：",
      brief_lbl_notes: "現況與需求：",
      brief_default_note: "（尚未填寫補充說明，歡迎先交流營運現況、痛點與 ROI 評估）",
      brief_subject: "企業 AI 原生轉型／專案客製洽談 — 墨羽AI工作室",
      toast_copied_brief: "需求單已複製！可直接貼到郵件或通訊軟體發給我",
      toast_copied_val: "已複製：",
      toast_prefilled: "已為你自動選取同類轉型方向並移至下方需求單",
      footer_motto: "小實驗，真作品 · Steam / iOS 獨立遊戲、蘋果原生應用與企業級 AI 原生轉型工坊。",
      footer_rights: "所有作品與企業級轉型交付皆嚴守保密協議、獨立原創打磨。"
    }
  };

  var currentLang = "en";
  var selectedTracks = { transform: true };
  var selectedTime = "fast";
  var toastTimer = null;
  var activeZoomTrigger = null;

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
    transform: "tr_transform",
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
    if (!tracks.length) tracks.push(d.tr_transform);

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

  function setBackgroundInert(isInert) {
    document.querySelectorAll("header.hub-header, main, footer.hub-footer").forEach(function (el) {
      if (isInert) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    });
  }

  function openLightbox(trigger) {
    var lb = document.getElementById("shot-lightbox");
    var img = document.getElementById("lightbox-img");
    var titleEl = document.getElementById("lightbox-title");
    var capEl = document.getElementById("lightbox-caption");
    if (!lb || !img || !trigger) return;

    var d = dict();
    var src = trigger.getAttribute("data-zoom-src") || "";
    var titleKey = trigger.getAttribute("data-zoom-title") || "";
    var capKey = trigger.getAttribute("data-zoom-caption") || "";

    activeZoomTrigger = trigger;
    img.src = src;
    img.alt = d[titleKey] || "";
    if (titleEl) titleEl.textContent = d[titleKey] || "";
    if (capEl) capEl.textContent = d[capKey] || "";

    lb.hidden = false;
    setBackgroundInert(true);
    document.body.style.overflow = "hidden";
    var closeBtn = document.getElementById("lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lb = document.getElementById("shot-lightbox");
    if (!lb || lb.hidden) return;
    lb.hidden = true;
    setBackgroundInert(false);
    document.body.style.overflow = "";
    var img = document.getElementById("lightbox-img");
    if (img) {
      img.removeAttribute("src");
      img.alt = "";
    }
    if (activeZoomTrigger && typeof activeZoomTrigger.focus === "function") {
      activeZoomTrigger.focus();
    }
    activeZoomTrigger = null;
  }

  function applyFilter(cat) {
    var targetCat = cat || "all";
    document.querySelectorAll(".sol-filter-btn").forEach(function (b) {
      var active = (b.getAttribute("data-filter") || "all") === targetCat;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll(".dossier-card").forEach(function (card) {
      var match = targetCat === "all" || card.getAttribute("data-cat") === targetCat;
      card.classList.toggle("is-hidden", !match);
    });
  }

  function ensureHashCardVisible() {
    var hash = window.location.hash ? window.location.hash.slice(1) : "";
    if (!hash || hash.indexOf("case-") !== 0) return;
    var target = document.getElementById(hash);
    if (!target || !target.classList.contains("dossier-card")) return;
    if (target.classList.contains("is-hidden")) {
      applyFilter("all");
    }
  }

  function initAmbientCanvas() {
    var canvas = document.getElementById("atelier-canvas");
    if (!canvas) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, particles = [], paused = false;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var target = W < 720 ? 18 : 34;
      while (particles.length < target) {
        particles.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.1 - Math.random() * 0.2,
          r: 0.9 + Math.random() * 1.8,
          gold: Math.random() > 0.3,
          phase: Math.random() * Math.PI * 2
        });
      }
      if (particles.length > target) particles.length = target;
    }

    resize();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { paused = document.hidden; });

    function tick(now) {
      requestAnimationFrame(tick);
      if (paused) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < particles.length; i++) {
        var p = particles[i];
        p.x += p.vx + Math.sin(now * 0.00045 + p.phase) * 0.1;
        p.y += p.vy;
        if (p.y < -12) { p.y = H + 12; p.x = Math.random() * W; }
        if (p.x < -12) p.x = W + 12;
        if (p.x > W + 12) p.x = -12;
        var pulse = 0.28 + 0.36 * Math.sin(now * 0.0016 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold
          ? "rgba(242, 209, 138," + pulse.toFixed(3) + ")"
          : "rgba(32, 182, 192," + (pulse * 0.72).toFixed(3) + ")";
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  function syncOpenLightboxLang() {
    var lb = document.getElementById("shot-lightbox");
    if (!lb || lb.hidden || !activeZoomTrigger) return;
    var d = dict();
    var titleKey = activeZoomTrigger.getAttribute("data-zoom-title") || "";
    var capKey = activeZoomTrigger.getAttribute("data-zoom-caption") || "";
    var titleEl = document.getElementById("lightbox-title");
    var capEl = document.getElementById("lightbox-caption");
    if (titleEl) titleEl.textContent = d[titleKey] || "";
    if (capEl) capEl.textContent = d[capKey] || "";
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
      var active = btn.getAttribute("data-sol-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    // Preserve explicit ?lang= query on home navigation links
    var hasExplicitQuery = false;
    try { hasExplicitQuery = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
    document.querySelectorAll('a.hub-brand, a.sol-back-pill, a[data-sol-i18n="nav_home"], a[data-sol-i18n="nav_home_short"], a[data-sol-i18n="nav_works"], a[data-sol-i18n="nav_playables"]').forEach(function (a) {
      var baseHref = a.getAttribute("data-base-href");
      if (!baseHref) {
        baseHref = a.getAttribute("href");
        a.setAttribute("data-base-href", baseHref);
      }
      if (hasExplicitQuery || persist) {
        var clean = baseHref.split("?")[0].split("#")[0];
        a.setAttribute("href", clean + "?lang=" + encodeURIComponent(currentLang));
      }
    });

    renderBrief();
    syncOpenLightboxLang();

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
        applyFilter(btn.getAttribute("data-filter") || "all");
      });
    });

    document.querySelectorAll(".shot-trigger[data-zoom-src]").forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(trigger);
      });
    });

    document.querySelectorAll("[data-lightbox-close]").forEach(function (el) {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", function (ev) {
      var lb = document.getElementById("shot-lightbox");
      if (!lb || lb.hidden) return;
      if (ev.key === "Escape") {
        closeLightbox();
        return;
      }
      if (ev.key === "Tab") {
        var focusables = Array.prototype.slice.call(
          lb.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')
        );
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        } else if (!lb.contains(document.activeElement)) {
          ev.preventDefault();
          first.focus();
        }
      }
    });

    document.querySelectorAll("#brief-tracks .brief-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var k = chip.getAttribute("data-track");
        if (!k) return;
        selectedTracks[k] = !selectedTracks[k];
        var anyOn = Object.keys(selectedTracks).some(function (tk) { return selectedTracks[tk]; });
        if (!anyOn) selectedTracks[k] = true;
        var isOn = Boolean(selectedTracks[k]);
        chip.classList.toggle("active", isOn);
        chip.setAttribute("aria-pressed", isOn ? "true" : "false");
        renderBrief();
      });
    });

    document.querySelectorAll("#brief-timelines .brief-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var t = chip.getAttribute("data-time");
        if (!t) return;
        selectedTime = t;
        document.querySelectorAll("#brief-timelines .brief-chip").forEach(function (c) {
          var active = c === chip;
          c.classList.toggle("active", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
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
        var track = btn.getAttribute("data-prefill-track") || "transform";
        var caseKey = btn.getAttribute("data-prefill-case") || "";
        var caseLabel = d[caseKey] || caseKey;
        selectedTracks = {};
        selectedTracks[track] = true;
        document.querySelectorAll("#brief-tracks .brief-chip").forEach(function (c) {
          var active = c.getAttribute("data-track") === track;
          c.classList.toggle("active", active);
          c.setAttribute("aria-pressed", active ? "true" : "false");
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

    window.addEventListener("hashchange", ensureHashCardVisible);

    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var reveals = document.querySelectorAll(".reveal");
    if (!reduced && typeof IntersectionObserver === "function") {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    } else {
      reveals.forEach(function (el) { el.classList.add("is-visible"); });
    }

    window.addEventListener("languagechange", function () {
      var hasQ = false, hasSaved = false;
      try { hasQ = Boolean(normalizeLang(new URLSearchParams(window.location.search).get("lang"))); } catch (_) {}
      try { hasSaved = Boolean(normalizeLang(localStorage.getItem(STORAGE_KEY))); } catch (_) {}
      if (!hasQ && !hasSaved) applyLanguage(detectLang(), false);
    });

    initAmbientCanvas();
    ensureHashCardVisible();
    applyLanguage(detectLang(), false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* 墨羽AI工作室 · YU MO AI LAB — Enterprise 60-Module SSOT & DeepSeek-Flash ROI Core
 * Zero ES module syntax (classic IIFE). Exposes window.YumoSolutions.Core.
 * Pricing Source: DeepSeek API official 2026 RMB rates (deepseek-flash / V4.1-Flash-1214).
 */
(function (global) {
  "use strict";

  var ROOT = global.YumoSolutions = global.YumoSolutions || {};

  var DEEPSEEK_FLASH_RATES = {
    off_peak: {
      id: "off_peak",
      label_zh: "空闲最低价（50%折扣 · 占全周79%时段）",
      label_en: "Off-Peak Floor (50% off · ~79% of week)",
      hit_per_m: 0.02,
      miss_per_m: 1.00,
      out_per_m: 4.00
    },
    peak: {
      id: "peak",
      label_zh: "工作日高峰价（周一至五 9-12 / 14-18）",
      label_en: "Peak Hours (Mon-Fri 9-12 / 14-18 CST)",
      hit_per_m: 0.04,
      miss_per_m: 2.00,
      out_per_m: 8.00
    }
  };

  var FEATURED_IDS = ["M31", "M06", "M12", "M01", "M02", "M34"];

  /* SSOT_START */
  var PUBLIC_SSOT = {
  "version": "2027-01-02.2",
  "disclaimer": "合规与交付边界说明：本菜单全部合同/财务/法务 AI 工具均定位为企业内部提效与风险初筛辅助软件，不构成执业律师法律意见、注册会计师审计意见或强制资金划转指令；所有涉及客户隐私、外呼线路或第三方开放平台（企微/飞书/钉钉/电子签/报销系统）的模块，均由客户自备合规主体资质与官方授权凭据，100% 隔离部署于客户指定环境。",
  "families": [
    {
      "id": "F1",
      "name": "财务审批与风控止血",
      "value_type": "节流止血",
      "tagline": "直接帮老板拦住假合同、重复报销、超标费用与漏算账"
    },
    {
      "id": "F2",
      "name": "法务合同与采购合规",
      "value_type": "节流防雷",
      "tagline": "合同审查、催签归档、付款条款核验与供应商风控闭环"
    },
    {
      "id": "F3",
      "name": "开源增收与私域客户运营",
      "value_type": "开源增收",
      "tagline": "沉睡老客外呼唤醒、企微客户群推品、陪跑督导与渠道 ROI"
    },
    {
      "id": "F4",
      "name": "算薪结算与人力资源",
      "value_type": "提效降本",
      "tagline": "计件/提成/扣款自动算薪、外聘专家管理与 AI 招聘全链路"
    },
    {
      "id": "F5",
      "name": "企业 AI 底座与控费提效",
      "value_type": "AI 底座",
      "tagline": "大模型控费降本、全员一键装机、数字员工管控与 AI 研发管线"
    },
    {
      "id": "F6",
      "name": "老板驾驶舱与组织协同",
      "value_type": "管理增效",
      "tagline": "原生多租户运营 OS、经营大屏、OKR 驾驶舱与日/周复盘自动化"
    },
    {
      "id": "F7",
      "name": "行业供应链与重型中台",
      "value_type": "行业重器",
      "tagline": "商贸/快消代运营结算、多租户交易底座与交付排线工单"
    }
  ],
  "bundles": [
    {
      "id": "B1",
      "name": "套餐 A · 财务止血守门包（最易算清 ROI）",
      "items": [
        "M01",
        "M02",
        "M05",
        "M07"
      ],
      "target": "50–500 人有频繁报销、对公付款与快递月结的中小企业",
      "setup_min": 48000,
      "setup_max": 98000,
      "mrr_min": 4000,
      "mrr_max": 7500,
      "delivery": "4–5 周分阶段交付（首周先上线核心审单）",
      "pitch": "穿透审单据附件+自动拦重复/超标报销+7×24制度自动答疑+快递账单秒拆，按周分批上线，靠堵漏洞与省人工快速回本。"
    },
    {
      "id": "B2",
      "name": "套餐 B · 法务合同防雷包（演示最直观）",
      "items": [
        "M12",
        "M13",
        "M15"
      ],
      "target": "年签合同 200+ 份的商贸、制造、外贸、工程与服务公司",
      "setup_min": 28000,
      "setup_max": 58000,
      "mrr_min": 2500,
      "mrr_max": 4500,
      "delivery": "3–4 周分阶段交付（首周先上线合同智审）",
      "pitch": "上传 Word/PDF 合同自动出带批注修订稿 + 审批超时自动催办 + 付款单按合同条款交叉核验（附非执业律师辅助声明）。"
    },
    {
      "id": "B3",
      "name": "套餐 C · AI 降本控费底座包",
      "items": [
        "M34",
        "M35",
        "M36",
        "M40"
      ],
      "target": "已采购 AI 席位/工具但费用失控、员工用不起来的 50–500 人企业",
      "setup_min": 38000,
      "setup_max": 88000,
      "mrr_min": 3000,
      "mrr_max": 6000,
      "delivery": "4–6 周分阶段交付（首周先上线账单雷达）",
      "pitch": "多模型统一网关+用量账单预警雷达+全员 Win/Mac 一键装机包+私有知识库，把企业 AI 单次调用成本压降一个量级。"
    },
    {
      "id": "B4",
      "name": "套餐 D · 老板经营驾驶舱与开源增长包",
      "items": [
        "M47",
        "M19",
        "M20",
        "M51"
      ],
      "target": "连锁零售、区域商贸、教培/加盟总部及销售驱动型中小企业",
      "setup_min": 32000,
      "setup_max": 72000,
      "mrr_min": 3000,
      "mrr_max": 5500,
      "delivery": "3–4 周分阶段交付（首周先上线双端大屏）",
      "pitch": "Excel 一键出 PC+手机双端经营大屏 + 拜访成本 ROI 归因 + 18 天 AI 陪跑督导 + 高管会前简报与复盘闭环。"
    }
  ],
  "items": [
    {
      "id": "M01",
      "family": "F1",
      "name": "AI 财务报销与对公支付智审门神",
      "value_type": "节流止血",
      "pain": "财务人工翻对公付款、报销附件与扫描件耗时且极易漏查过期合同、未盖章、收款方不符与重复报销。",
      "capability": "穿透读取对公支付（到票/无票预付）、日常/差旅报销与退款附件正文及扫描件，按企业《费用报销手册》自动核验风险并支持对接财务系统余额与审核台账。",
      "client_customization": "支持按贵司报销制度、红线规则、审批入口（飞书/钉钉/主流报销系统/Web 上传）与提醒文案全量定制。",
      "min_days": 5,
      "max_days": 10,
      "setup_min": 29800,
      "setup_max": 68000,
      "mrr_min": 2800,
      "mrr_max": 5000,
      "delivery_days": "5–10天"
    },
    {
      "id": "M02",
      "family": "F1",
      "name": "AI 差旅、里程与发票原件预检门神",
      "value_type": "节流止血",
      "pain": "外勤/销售差旅与油补/里程报销单量大、过路费混报频发、缺件来回沟通消耗财务大量精力。",
      "capability": "自动预检里程/差旅/过路费对账逻辑、盘点发票原件，发现缺件自动私聊追问→补件复核→合格放行/异常转人工（历经大规模真实单据闭环验证）。",
      "client_customization": "支持自定义油补/里程标准、过路费校验口径、缺件自动追问话术与人工接管阈值。",
      "min_days": 7,
      "max_days": 12,
      "setup_min": 19800,
      "setup_max": 45000,
      "mrr_min": 2200,
      "mrr_max": 4000,
      "delivery_days": "7–12天"
    },
    {
      "id": "M03",
      "family": "F1",
      "name": "通用企业审批流程智能审核引擎",
      "value_type": "节流止血",
      "pain": "不同公司审批单种类繁多（采购/用印/费用/立项），每做一个审核机器人从零写代码成本太高。",
      "capability": "标准化规则配置 + 证据提取 + 缺失判定 + 审核留痕引擎，支持快速配置成任意部门的审批预检助手。",
      "client_customization": "通过可视化规则配置表快速适配采购、用印、费用、立项等任意审批单字段与校验项。",
      "min_days": 3,
      "max_days": 7,
      "setup_min": 15000,
      "setup_max": 32000,
      "mrr_min": 1800,
      "mrr_max": 3200,
      "delivery_days": "3–7天"
    },
    {
      "id": "M04",
      "family": "F1",
      "name": "小额合规报销自动审批放行引擎",
      "value_type": "提效降本",
      "pain": "管理者每天在手机上机械点击几十上百笔 500 元以下合规小额报销，浪费核心决策时间。",
      "capability": "在严守财务红线（超额/跨年/敏感科目强留人工）前提下，对完全合规的小额单自动放行并输出每笔审计台账，大幅减少管理者机械点击。",
      "client_customization": "支持自定义小额放行阈值（如 300/500/1000 元）、白名单单据类型与每日审单汇总卡片。",
      "min_days": 5,
      "max_days": 7,
      "setup_min": 12800,
      "setup_max": 26000,
      "mrr_min": 1500,
      "mrr_max": 2500,
      "delivery_days": "5–7天"
    },
    {
      "id": "M05",
      "family": "F1",
      "name": "财务/制度 7×24 自进化答疑机器人",
      "value_type": "提效降本",
      "pain": "员工天天反复问财务/HR“发票怎么开、补贴标准多少、单据选哪个”，且普通问答机器人答错后不会自己变聪明。",
      "capability": "内置结构化规则库自动回复群/私聊咨询，外加每日定时双向闭环自学习引擎——自动复盘人工亲回记录，提炼新规则回写知识库并拦截误答。",
      "client_customization": "支持导入贵司报销/HR/行政制度手册并按部门口径定制答复语气，兼容飞书/企微/钉钉/Web。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 15800,
      "setup_max": 35000,
      "mrr_min": 1800,
      "mrr_max": 3000,
      "delivery_days": "4–7天"
    },
    {
      "id": "M06",
      "family": "F1",
      "name": "部门团建与福利额度自动核销门神",
      "value_type": "节流止血",
      "pain": "按人按月发放的团建费/福利费手工核对在职名单与跨月额度极易算错、重复申领或超支。",
      "capability": "自动核验员工在职/离职档案、按标准折算人均月度额度、跨月去重防超领，缺件自动澄清闭环。",
      "client_customization": "支持自定义人均额度标准、跨月累计规则、部门人员档案来源与审批通知渠道。",
      "min_days": 4,
      "max_days": 6,
      "setup_min": 12000,
      "setup_max": 24000,
      "mrr_min": 1200,
      "mrr_max": 2000,
      "delivery_days": "4–6天"
    },
    {
      "id": "M07",
      "family": "F1",
      "name": "顺丰/快递月结账单一键分摊与审计器",
      "value_type": "提效降本",
      "pain": "企业每月上千条快递月结明细要按部门/项目/寄件人人工拆分并抓异常高价件，财务/行政每月苦熬 2–3 天。",
      "capability": "轻量化核心引擎解析月结账单，按部门/关键词/人员规则自动归属分摊，标出异常大额/私件并一键导出财务分摊表。",
      "client_customization": "支持自由上传贵司部门关键词与人员归属配置表，灵活调整异常单价预警阈值与导出表头。",
      "min_days": 3,
      "max_days": 5,
      "setup_min": 9800,
      "setup_max": 18000,
      "mrr_min": 1000,
      "mrr_max": 1800,
      "delivery_days": "3–5天"
    },
    {
      "id": "M08",
      "family": "F1",
      "name": "多部门预算汇总与预实对比预警雷达",
      "value_type": "节流止血",
      "pain": "月底才发现某部门预算爆表，预算表与实际报销流水格式不统一导致手工对账滞后。",
      "capability": "自动拉取预算表与实际支出流水，按部门/科目计算执行率、识别超支红线并定时推送预警简报。",
      "client_customization": "支持对接贵司 Excel/CSV、主流财务软件导出表或报销系统 API，自定义多级预警阈值。",
      "min_days": 5,
      "max_days": 10,
      "setup_min": 16800,
      "setup_max": 36000,
      "mrr_min": 1800,
      "mrr_max": 3000,
      "delivery_days": "5–10天"
    },
    {
      "id": "M09",
      "family": "F1",
      "name": "抽佣率与营销补贴红线监控雷达",
      "value_type": "节流止血",
      "pain": "电商/平台/渠道业务促销叠加抽佣补贴容易算穿毛利底线，事后发现已亏钱。",
      "capability": "自动按类目/区域/渠道核算实际抽佣率与补贴占比，触发毛利倒挂或补贴超标即时告警。",
      "client_customization": "支持按贵司业务线定制多级毛利保护线、平台费率公式与日报/周报推送对象。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 15000,
      "setup_max": 30000,
      "mrr_min": 1500,
      "mrr_max": 2800,
      "delivery_days": "5–8天"
    },
    {
      "id": "M10",
      "family": "F1",
      "name": "群聊 PDF 发票自动抽金额与归档入表",
      "value_type": "提效降本",
      "pain": "贸易/物流/项目群里每天满天飞 PDF 发票和确认消息，财务手工下载、抄金额、核结算单并传附件极其繁琐。",
      "capability": "自动监听群内或上传的 PDF 发票与确认指令，提取价税合计、匹配对应结算单、自动上传附件并回写开票状态。",
      "client_customization": "支持适配飞书/企微/邮箱/Web 批量上传，按贵司结算台账字段自由映射。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 9800,
      "setup_max": 19800,
      "mrr_min": 1200,
      "mrr_max": 2000,
      "delivery_days": "5–8天"
    },
    {
      "id": "M11",
      "family": "F1",
      "name": "共享预算池防超支管控模板与流程加固",
      "value_type": "节流止血",
      "pain": "中小企业用在线表格管预算经常多人并发填报导致超额、自动化按钮点不动或重复建单。",
      "capability": "纯公式共享池先填先占、超额自动标红拦截与校准取值 + 现有多维表自动化流程故障巡检与防重加固。",
      "client_customization": "支持直接在贵司现有飞书多维表格搭建，或定制构建为独立轻量 Web 预算申领系统。",
      "min_days": 3,
      "max_days": 5,
      "setup_min": 6800,
      "setup_max": 15000,
      "mrr_min": 800,
      "mrr_max": 1500,
      "delivery_days": "3–5天"
    },
    {
      "id": "M12",
      "family": "F2",
      "name": "AI 合同智审工作台（含批注修订 Word 直出）",
      "value_type": "节流防雷",
      "pain": "中小企业缺专职法务，外包律所审合同贵且慢（1–3 天/份），业务急签约经常踩霸王条款、违约金与收付款坑。",
      "capability": "独立 Web 工作台上传 .docx/.pdf/.doc，按企业立场与通用审查清单约 30–90 秒输出风险分级报告，并直接导出带 Word 原生修订批注的对照稿（明确非执业律师辅助定位）。",
      "client_customization": "支持预置通用 B2B 合同模板库，并可按贵司行业特点与历史踩坑条款定制专属法务红线清单与独立账号权限。",
      "min_days": 3,
      "max_days": 7,
      "setup_min": 19800,
      "setup_max": 48000,
      "mrr_min": 2000,
      "mrr_max": 3800,
      "delivery_days": "3–7天"
    },
    {
      "id": "M13",
      "family": "F2",
      "name": "在途合同超时巡检与催办闭环机器人",
      "value_type": "提效降本",
      "pain": "合同审批卡在某个节点没人盯、到期忘续签或忘收回盖章原件，导致业务停摆或法律敞口。",
      "capability": "定时扫描在途合同状态，按分级超时规则向经办人/审批人推送可点击反馈卡片，自动去重防骚扰并汇总结案周报。",
      "client_customization": "支持自定义超时天数规则、卡片按钮选项，兼容对接飞书/企微/钉钉或企业邮箱。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 15800,
      "setup_max": 32000,
      "mrr_min": 1800,
      "mrr_max": 3000,
      "delivery_days": "5–8天"
    },
    {
      "id": "M14",
      "family": "F2",
      "name": "电子签自动发起、催签与归档助手",
      "value_type": "提效降本",
      "pain": "高频签署供应商/加盟/劳务合同时，手工填电子签表单、催对方签字、下载 PDF 归档极其机械耗时。",
      "capability": "读取待签清单自动发起电子签、跟踪签署状态催签、签完自动下载 PDF 归档并回写台账。",
      "client_customization": "支持按贵司在用的电子签平台（e签宝/法大大/契约锁等）配置接口与标准模板字段（电子签账号由贵司自备）。",
      "min_days": 7,
      "max_days": 10,
      "setup_min": 16800,
      "setup_max": 36000,
      "mrr_min": 1800,
      "mrr_max": 3200,
      "delivery_days": "7–10天"
    },
    {
      "id": "M15",
      "family": "F2",
      "name": "付款单与合同条款金额交叉核验器",
      "value_type": "节流止血",
      "pain": "财务打款前手工比对付款申请与原合同的金额节点、验收条件和收款账户，极易超付或打错账。",
      "capability": "自动抽取合同关键付款条款并生成企业《付款审查手册》，付款前交叉比对累计已付金额、节点条件与收款主体。",
      "client_customization": "可独立部署或与 AI 合同智审工作台无缝联动，支持自定义付款节点与超付拦截阈值。",
      "min_days": 5,
      "max_days": 7,
      "setup_min": 15000,
      "setup_max": 32000,
      "mrr_min": 1500,
      "mrr_max": 2800,
      "delivery_days": "5–7天"
    },
    {
      "id": "M16",
      "family": "F2",
      "name": "供应商准入资料与合规自动巡检机器人",
      "value_type": "节流防雷",
      "pain": "供应商资质过期、营业执照/开户行信息不一致、建档错漏导致税务与付款风险。",
      "capability": "自动巡检新增与存量供应商主数据，核查必填资质、主体一致性与证照有效期，异常自动分派补件。",
      "client_customization": "支持按贵司行业（制造/医疗/食品饮料/贸易）配置必填资质清单与到期提前预警天数。",
      "min_days": 4,
      "max_days": 6,
      "setup_min": 12000,
      "setup_max": 24000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "4–6天"
    },
    {
      "id": "M17",
      "family": "F2",
      "name": "企业经营基本面风控巡检与问责周报",
      "value_type": "节流防雷",
      "pain": "异常指标（库存积压、坏账、违规、延迟）发现后没有追踪问责，下周继续重犯。",
      "capability": "自动抓取经营风控线索、派发核查卡、追踪责任人反馈与审定属实率，每周自动产出风控问责周报。",
      "client_customization": "支持定制风控指标阈值、分派对象映射与周报版式。",
      "min_days": 7,
      "max_days": 10,
      "setup_min": 19800,
      "setup_max": 42000,
      "mrr_min": 2000,
      "mrr_max": 3500,
      "delivery_days": "7–10天"
    },
    {
      "id": "M18",
      "family": "F2",
      "name": "报销人与在职组织架构防冒领核验器",
      "value_type": "节流止血",
      "pain": "离职人员、调岗人员或非外勤岗继续申领补贴，手工查花名册很难全覆盖。",
      "capability": "自动将费用申领明细与最新在职组织架构/岗位白名单交叉核验，秒级标出离职/跨岗异常单。",
      "client_customization": "可独立使用或作为财务审单前置模块，支持对接花名册 Excel 或 HR 系统接口。",
      "min_days": 2,
      "max_days": 4,
      "setup_min": 6800,
      "setup_max": 12800,
      "mrr_min": 800,
      "mrr_max": 1500,
      "delivery_days": "2–4天"
    },
    {
      "id": "M19",
      "family": "F3",
      "name": "18 天 AI 陪跑训练营与群动态静默督导系统",
      "value_type": "开源增收",
      "pain": "培训机构、连锁加盟总部或渠道商做线上训练营/代理商带教陪跑，1 个助教最多盯 1–2 个群，学员完课率低且续费差。",
      "capability": "覆盖两阶段 PDCA 自动派任务、静默巡检群内作业完成度、智能判定打卡、逾期自动划转与主动恢复、每日进度通报与暖场话术。",
      "client_customization": "支持按贵司课程天数（7/14/18/30 天）、打卡判定标准、通报样式与暖场风格灵活定制。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 18000,
      "setup_max": 38000,
      "mrr_min": 2000,
      "mrr_max": 3800,
      "delivery_days": "5–8天"
    },
    {
      "id": "M20",
      "family": "F3",
      "name": "地推/BD 拜访费用 × 客户日活 ROI 归因看板",
      "value_type": "开源增收",
      "pain": "销售/地推团队天天花差旅和招待费拜访客户，但老板不知道钱花在谁身上、有没有带来真实下单活跃。",
      "capability": "自动聚合拜访报销成本与客户活跃/下单数据，按人/区域/周期算出真实单客获客与维护 ROI 快照。",
      "client_customization": "支持对接贵司 CRM 订单表与报销流水 CSV，自定义 ROI 归因口径与低效拜访预警。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 15800,
      "setup_max": 32000,
      "mrr_min": 1800,
      "mrr_max": 3000,
      "delivery_days": "5–8天"
    },
    {
      "id": "M21",
      "family": "F3",
      "name": "多平台内容六维质检、去 AI 味与推广排期中枢",
      "value_type": "开源增收",
      "pain": "企业做小红书/抖音/B 站获客时，AI 批量写的文案充满套话容易限流，且跨平台数据复盘分散。",
      "capability": "本地 Web 总控台：项目战役登记、文案素材六维质检与 AI 套话拦截、每日渠道真实数据同步与复盘简报。",
      "client_customization": "支持按贵司行业词库、品牌调性与投放渠道定制内容质检标准与每日复盘模板。",
      "min_days": 7,
      "max_days": 10,
      "setup_min": 16800,
      "setup_max": 38000,
      "mrr_min": 1800,
      "mrr_max": 3200,
      "delivery_days": "7–10天"
    },
    {
      "id": "M22",
      "family": "F3",
      "name": "交互式门店/商超/展厅货架平面图可视化工具",
      "value_type": "开源增收",
      "pain": "连锁零售、商超、仓储或展厅做陈列规划与货位巡检只能用死板 PPT/CAD，改一次图耗时半天。",
      "capability": "基于浏览器拖拽可视化平面图编辑器，支持区域标注、货架排布与交互展示。",
      "client_customization": "支持扩展货位销量热力图、库存状态联动、图纸导入导出与品牌主题色。",
      "min_days": 5,
      "max_days": 10,
      "setup_min": 12000,
      "setup_max": 28000,
      "mrr_min": 1200,
      "mrr_max": 2500,
      "delivery_days": "5–10天"
    },
    {
      "id": "M23",
      "family": "F3",
      "name": "AI 沉睡客户激活外呼与到货关怀电销系统",
      "value_type": "开源增收",
      "pain": "大量老客户下单后流失沉睡，靠人工电销逐个回访成本高、情绪波动大且无结构化记录。",
      "capability": "智能外呼任务池自动筛选沉睡/回访客户、对接贵司合规语音线路（如合力亿捷/阿里云外呼）自动外呼、通话结果分类并流转人工重点跟进。",
      "client_customization": "支持定制外呼话术树、沉默天数触发规则与 CRM 回写字段（合规外呼线路与资质由贵司自备）。",
      "min_days": 15,
      "max_days": 25,
      "setup_min": 35000,
      "setup_max": 78000,
      "mrr_min": 3500,
      "mrr_max": 6500,
      "delivery_days": "15–25天"
    },
    {
      "id": "M24",
      "family": "F3",
      "name": "企微客户群运营、侧边栏推品与客户关怀引擎",
      "value_type": "开源增收",
      "pain": "私域群和销售企微里客户杂乱，推品靠手工复制粘贴，群发选群不精准且缺乏客户标签联动。",
      "capability": "客户群数据同步、公共客户池管理、企微侧边栏单品一键推送、合规群发商品落地页与履约关怀提醒。",
      "client_customization": "按贵司企微主体权限、商品库格式与标签规则定制（仅基于官方合规接口，不做任何违规外挂）。",
      "min_days": 15,
      "max_days": 30,
      "setup_min": 38000,
      "setup_max": 85000,
      "mrr_min": 3500,
      "mrr_max": 6500,
      "delivery_days": "15–30天"
    },
    {
      "id": "M25",
      "family": "F3",
      "name": "AI 售后自动判责、置信度直赔与图片防欺诈查重",
      "value_type": "节流止血",
      "pain": "电商、快消与商贸售后工单量大养几十人客服，且频繁遭遇旧图重用、网图骗赔与物流划责扯皮。",
      "capability": "举证图片向量查重拦截骗赔 + 多维度置信度打分（高置信自动直赔、低置信转人工）+ 物流差损自动划责。",
      "client_customization": "支持按贵司品类的赔付规则、置信度阈值与自动退赔金额上限深度定制。",
      "min_days": 14,
      "max_days": 21,
      "setup_min": 32000,
      "setup_max": 68000,
      "mrr_min": 3000,
      "mrr_max": 5500,
      "delivery_days": "14–21天"
    },
    {
      "id": "M26",
      "family": "F3",
      "name": "商品短视频模板过检与标准化建档助手",
      "value_type": "开源增收",
      "pain": "供应商/门店上传的商品实拍视频和商品信息五花八门，人工审核打回效率低，拖慢新品上架。",
      "capability": "按类目模板自动检查实拍视频画面完整度与合规项，自动提取标准化商品属性与命名规范并生成上架草稿。",
      "client_customization": "支持按五金、家居、快消、装备制造、服装等不同类目定制视频质检项与属性模板。",
      "min_days": 10,
      "max_days": 14,
      "setup_min": 22000,
      "setup_max": 45000,
      "mrr_min": 2000,
      "mrr_max": 3800,
      "delivery_days": "10–14天"
    },
    {
      "id": "M27",
      "family": "F4",
      "name": "销售/采购/业务员提成与扣款自动算薪引擎",
      "value_type": "提效降本",
      "pain": "业务员/采购每月底薪+提成+违约/罚款/住宿扣款散落在邮件与多张 Excel 中，财务手工核对极易漏扣错算。",
      "capability": "零三方依赖解析器自动读取邮件/CSV/Excel 扣款项（防负号歧义、千分位截断与局部覆盖），自动计算精准月薪并生成核对台账。",
      "client_customization": "支持按贵司底薪结构、阶梯提成表与各类扣款字段灵活配置核算公式，一键导出财务发薪表。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 14800,
      "setup_max": 28000,
      "mrr_min": 1500,
      "mrr_max": 2500,
      "delivery_days": "4–7天"
    },
    {
      "id": "M28",
      "family": "F4",
      "name": "多门店/多渠道月度绩效与收入自动结账引擎",
      "value_type": "提效降本",
      "pain": "多门店、多区域或多合伙人按月按销量系数核算绩效与分成，月底财务和运营通宵对数。",
      "capability": "自动汇总业绩指标、阶梯系数与达成率，一键算出每人/每店月度结算明细并生成确认单。",
      "client_customization": "支持按贵司分润系数、多档达成阶梯与门店归属表深度定制，兼容 Excel/CSV/数据库输入。",
      "min_days": 7,
      "max_days": 10,
      "setup_min": 18000,
      "setup_max": 38000,
      "mrr_min": 1800,
      "mrr_max": 3200,
      "delivery_days": "7–10天"
    },
    {
      "id": "M29",
      "family": "F4",
      "name": "仓储/工厂/车间计件薪资测算助手",
      "value_type": "提效降本",
      "pain": "仓库分拣、包装车间或轻制造厂每天按件数/工种算计件工资，纸质或 Excel 统计出错率高、员工扯皮多。",
      "capability": "全栈应用支持录入/导入每日作业量，按工种单价与阶梯规则精准测算个人计件薪资并一键导出汇总。",
      "client_customization": "支持按贵司工种单价表、班次补贴与加班系数灵活定制，支持手机端扫码填报。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 12800,
      "setup_max": 26000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "4–7天"
    },
    {
      "id": "M30",
      "family": "F4",
      "name": "外聘专家/顾问/达人全生命周期管家",
      "value_type": "提效降本",
      "pain": "MCN、咨询、设计、教培或灵活用工企业管几十上百名外聘专家/达人，入驻签约、费用测算、到期续签全靠手工 Excel。",
      "capability": "含管理后台 + 移动端门户 + 交互式入驻大礼包页面，覆盖入驻、合同到期巡检、费用测算、结算管理与退出全周期。",
      "client_customization": "支持对接短信/企微/飞书/邮件提醒，按贵司合作结算模式定制表单字段与品牌皮肤。",
      "min_days": 10,
      "max_days": 14,
      "setup_min": 24800,
      "setup_max": 52000,
      "mrr_min": 2500,
      "mrr_max": 4500,
      "delivery_days": "10–14天"
    },
    {
      "id": "M31",
      "family": "F4",
      "name": "AI 招聘全流程数字员工操作系统（智聘 OS）",
      "value_type": "提效降本",
      "pain": "高频招人企业 HR 每天筛几百份简历、约面试、追反馈耗时巨大，传统商业 ATS 昂贵且缺乏 AI 自动协同。",
      "capability": "完整 Web 招聘中台覆盖职位管理、简历智能初筛评分、面试官协同、候选人进度追踪与招聘漏斗分析（内建候选人隐私告知与一键删除合规机制）。",
      "client_customization": "支持按贵司岗位胜任力模型、面试轮次与评估维度定制评分卡，兼容导入标准简历包或对接合规招聘渠道。",
      "min_days": 20,
      "max_days": 30,
      "setup_min": 49800,
      "setup_max": 120000,
      "mrr_min": 4500,
      "mrr_max": 8000,
      "delivery_days": "20–30天"
    },
    {
      "id": "M32",
      "family": "F4",
      "name": "岗位风险 6 因子识别与人效下钻看板",
      "value_type": "管理增效",
      "pain": "区域经理或 HR 管几十上百名一线销售/运营，很难提前发现谁绩效掉队、存在离职或合规风险。",
      "capability": "从 6 个关键行为与业绩因子自动扫描高风险岗位名单，支持按区域/团队主管逐层下钻校准。",
      "client_customization": "支持自定义 6 因子权重、红黄绿风险阈值与数据源（Excel/数据库）。",
      "min_days": 4,
      "max_days": 6,
      "setup_min": 12000,
      "setup_max": 24000,
      "mrr_min": 1200,
      "mrr_max": 2000,
      "delivery_days": "4–6天"
    },
    {
      "id": "M33",
      "family": "F4",
      "name": "仓拣临时工算薪与运配司机运费自动结算分摊",
      "value_type": "提效降本",
      "pain": "物流/城配/制造仓储企业每天雇大量临时工和外包司机，按打卡/作业量/线路/短驳/补贴算工资和运费分摊极易扯皮。",
      "capability": "基于作业量与打卡记录自动算临时工工资并按货量分摊成本；按线路与价格本自动生成司机运费结算单与运费分摊。",
      "client_customization": "支持按贵司运价本、阶梯补贴（短驳/超重/偏远补贴）与货量分摊公式全定制。",
      "min_days": 12,
      "max_days": 18,
      "setup_min": 28000,
      "setup_max": 62000,
      "mrr_min": 2800,
      "mrr_max": 5000,
      "delivery_days": "12–18天"
    },
    {
      "id": "M34",
      "family": "F5",
      "name": "企业 AI 账单审计与控费降本预警雷达",
      "value_type": "AI 底座",
      "pain": "公司买了商业 AI 席位/Token 包后消耗飞快，老板不知道谁在烧钱、哪些高耗任务可以换成便宜模型。",
      "capability": "自动采集多通道 AI 账单与调用明细，按人/部门/机器人出每日成本播报卡片，定位异常消耗并给出迁移降本清单（实战案例曾实现 AI 日耗压降 68%–84%）。",
      "client_customization": "支持接入主流模型网关或商业平台账单 CSV/API，自定义预算红线与飞书/企微/邮件日报。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 19800,
      "setup_max": 39800,
      "mrr_min": 2000,
      "mrr_max": 3500,
      "delivery_days": "4–7天"
    },
    {
      "id": "M35",
      "family": "F5",
      "name": "全员桌面 AI 办公助手一键装机包 + 飞书长连接底座",
      "value_type": "AI 底座",
      "pain": "老板想让全公司用上 AI 办公助手，但普通员工根本不会配环境、装插件、连公司知识库和企业 IM 机器人。",
      "capability": "Windows + macOS 双端双击一键装机包，自动配置企业模型通道、内置企业知识包与长连接 IM 机器人，零公网回调即可在公司内网跑通。",
      "client_customization": "支持预装贵司员工手册、专属模型网关地址与品牌启动页，按企业或席位梯次交付。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 19800,
      "setup_max": 49800,
      "mrr_min": 2200,
      "mrr_max": 4500,
      "delivery_days": "5–8天"
    },
    {
      "id": "M36",
      "family": "F5",
      "name": "企业大模型统一代理与精准计费网关",
      "value_type": "AI 底座",
      "pain": "员工各自买账号存在数据外泄与报销乱象，用商业协作平台自带 AI 单次成本高出直连模型几十倍。",
      "capability": "多模型（DeepSeek/通义/豆包/Claude/OpenAI）统一 API 路由、部门限额控制、按 Token 精准计费与密钥集中托管（单次成本较商业套壳低 40–90 倍）。",
      "client_customization": "支持按岗位分配不同模型池、设月度额度熔断与接入贵司统一登录。",
      "min_days": 7,
      "max_days": 12,
      "setup_min": 24800,
      "setup_max": 58000,
      "mrr_min": 2500,
      "mrr_max": 4800,
      "delivery_days": "7–12天"
    },
    {
      "id": "M37",
      "family": "F5",
      "name": "企业数字员工全生命周期管理平台（轻量私有版）",
      "value_type": "AI 底座",
      "pain": "企业建了十几个甚至上百个 AI 机器人后陷入失控：没人知道谁在跑、花了多少钱、哪个坏了、离职交接怎么管。",
      "capability": "覆盖数字员工建档、Skill/MCP 授权、试用转正多人审批、工号签发、月度额度管控、健康巡检、自动休眠提醒与规范退役全流程。",
      "client_customization": "面向 50–500 人企业提供免复杂集群的轻量化私有版，完全按贵司审批流与治理制度定制。",
      "min_days": 20,
      "max_days": 35,
      "setup_min": 48000,
      "setup_max": 120000,
      "mrr_min": 4500,
      "mrr_max": 9000,
      "delivery_days": "20–35天"
    },
    {
      "id": "M38",
      "family": "F5",
      "name": "企业老系统（ERP/CRM/WMS）受控 AI 能力网关",
      "value_type": "AI 底座",
      "pain": "企业想让 AI 读写老 ERP/CRM/数据库，但直接给接口怕 AI 幻觉删库乱改，缺安全审计与双步确认。",
      "capability": "统一封装老系统接口为标准化安全接口（CLI/MCP），自带防篡改加密签名、只读/写操作分级、写操作强制双步人工确认与全量审计回放。",
      "client_customization": "按贵司现有系统（金蝶/用友/旺店通/自研 ERP）逐个封装受控能力目录与操作权限。",
      "min_days": 15,
      "max_days": 25,
      "setup_min": 39800,
      "setup_max": 98000,
      "mrr_min": 3800,
      "mrr_max": 7500,
      "delivery_days": "15–25天"
    },
    {
      "id": "M39",
      "family": "F5",
      "name": "企业 AI 持久化记忆中枢与团队 Skill 市场",
      "value_type": "AI 底座",
      "pain": "优秀员工调教出的 AI 提示词和工作流散落在个人电脑里，换对话 AI 就失忆，公司沉淀不了组织级 AI 资产。",
      "capability": "自动从历史会话抽取沉淀结构化业务记忆、支持跨工具 MCP 召回，并提供团队级 Skill 一键分享与版本管理。",
      "client_customization": "支持按部门/角色做记忆权限隔离，兼容对接主流桌面 AI 助手与企业自建 Agent。",
      "min_days": 14,
      "max_days": 21,
      "setup_min": 29800,
      "setup_max": 65000,
      "mrr_min": 2800,
      "mrr_max": 5000,
      "delivery_days": "14–21天"
    },
    {
      "id": "M40",
      "family": "F5",
      "name": "企业私有知识库与结构化本体问答库",
      "value_type": "AI 底座",
      "pain": "公司制度、SOP、产品手册、故障文档散落各处，普通检索查不准、AI 回答爱胡编乱造。",
      "capability": "私有化部署企业文档与结构化实体知识库，支持 @ 指定范围检索、随问随传附件不建库也能读、精准溯源引用原文。",
      "client_customization": "支持按贵司行业定制文档切分策略、实体抽取字典、部门权限与品牌前台。",
      "min_days": 7,
      "max_days": 12,
      "setup_min": 19800,
      "setup_max": 45000,
      "mrr_min": 2000,
      "mrr_max": 3800,
      "delivery_days": "7–12天"
    },
    {
      "id": "M41",
      "family": "F5",
      "name": "内部 AI 小工具（Vibe Coding）一键托管发布台",
      "value_type": "AI 底座",
      "pain": "业务和运营同事用 AI 写出了很多实用小工具，但卡在买服务器、配域名、连数据库和上线部署，最后全烂在本地。",
      "capability": "基于容器的一站式内部应用托管台，支持极简界面一键部署、在线查库、环境变量管理与访问权限控制。",
      "client_customization": "支持内置贵司统一单点登录与内网域名路由。",
      "min_days": 14,
      "max_days": 21,
      "setup_min": 29800,
      "setup_max": 68000,
      "mrr_min": 2800,
      "mrr_max": 5500,
      "delivery_days": "14–21天"
    },
    {
      "id": "M42",
      "family": "F5",
      "name": "AI 技术/客服服务台 2.0 与数字员工自动评测台",
      "value_type": "AI 底座",
      "pain": "技术支持或客服每天答大量重复工单还要周末值班；改一次提示词或换个模型不知道有没有把老问题改坏。",
      "capability": "7×24 自动接管工单与告警群（查日志/代码/接口主动定因，搞不定再拉对应负责人）+ 用历史真实工单自动回放回归评测准确率、耗时与 Token 成本。",
      "client_customization": "支持按 IT 服务台、SaaS 售后客服或电商客服工单格式定制评测维度与自动排查工具。",
      "min_days": 14,
      "max_days": 21,
      "setup_min": 32000,
      "setup_max": 72000,
      "mrr_min": 3000,
      "mrr_max": 5500,
      "delivery_days": "14–21天"
    },
    {
      "id": "M43",
      "family": "F5",
      "name": "AI Native 产研管线 + 跨仓代码知识库 + 研发当量评估",
      "value_type": "AI 底座",
      "pain": "20–200 人研发团队想引入 AI 编程但代码质量失控、老代码没人懂、引入 AI 后不知如何量化研发人效。",
      "capability": "多 Agent 需求→编码→测试→上线协同管线 + 面向编程 Agent 的跨仓代码知识库 MCP + 研发工作量当量评估模型与产研规范包。",
      "client_customization": "面向软件/科技公司研发团队深度定制编码规范、自动门禁脚本与当量打分基准。",
      "min_days": 15,
      "max_days": 30,
      "setup_min": 45000,
      "setup_max": 110000,
      "mrr_min": 4000,
      "mrr_max": 8000,
      "delivery_days": "15–30天"
    },
    {
      "id": "M44",
      "family": "F6",
      "name": "《企业 AI 运营 OS》（多租户私有版 + 桌面端旗舰）",
      "value_type": "管理增效",
      "pain": "企业战略、业务设计、OKR、SOP、知识库与日常经营简报完全割裂，换人就断层、AI 缺业务上下文。",
      "capability": "三栏 Agent 工作台 + 老板经营驾驶舱 + 业务对象树（公司→领域→策略→SOP）+ 企业 Wiki + PostgreSQL 行级多租户隔离、套餐配额门禁与 Windows/macOS 桌面端。",
      "client_customization": "支持白标私有化部署至贵司服务器，按集团/子公司隔离数据与权限，内置多模型加密配置。",
      "min_days": 14,
      "max_days": 25,
      "setup_min": 58000,
      "setup_max": 160000,
      "mrr_min": 5000,
      "mrr_max": 12000,
      "delivery_days": "14–25天"
    },
    {
      "id": "M45",
      "family": "F6",
      "name": "老板一屏指挥塔与多岗任务派单/价值认定系统",
      "value_type": "管理增效",
      "pain": "公司跨部门任务推进靠群里喊，老板看不到全局阻塞点，也不知道每个动作到底值多少钱。",
      "capability": "整合组织效能全局指挥塔 + 派单与薪酬价值认定模块，实现异常自动成单、派人、时效追踪与价值归因闭环。",
      "client_customization": "支持按贵司部门架构、任务单状态机与价值计分规则全定制。",
      "min_days": 10,
      "max_days": 14,
      "setup_min": 28000,
      "setup_max": 58000,
      "mrr_min": 2800,
      "mrr_max": 4800,
      "delivery_days": "10–14天"
    },
    {
      "id": "M46",
      "family": "F6",
      "name": "企业战略 OKR 驾驶舱与指标自动入仓中继",
      "value_type": "管理增效",
      "pain": "老板定的年度目标落不到双月/周里程碑，指标达成率靠人工每周填 PPT 报喜不报忧。",
      "capability": "可视化战略目标树、红黄绿进度预警、自动复盘归因视图 + 外部表格指标定时清洗同步入库看板。",
      "client_customization": "支持按季度/双月/月度考核周期、部门层级与数据源灵活定制。",
      "min_days": 12,
      "max_days": 18,
      "setup_min": 29800,
      "setup_max": 68000,
      "mrr_min": 2800,
      "mrr_max": 5000,
      "delivery_days": "12–18天"
    },
    {
      "id": "M47",
      "family": "F6",
      "name": "Excel 一键生成 PC+手机双端经营大屏",
      "value_type": "管理增效",
      "pain": "中小企业没有专业 BI 团队，老板想在手机和电脑随时看经营趋势，但数据全在手工 Excel 里。",
      "capability": "后台上传 Excel 自动解析清洗，即时刷新高颜值 PC 驾驶舱大屏与手机端高管看板。",
      "client_customization": "支持按贵司经营报表模板定制专属指标卡、趋势图表与品牌 Logo。",
      "min_days": 3,
      "max_days": 6,
      "setup_min": 12800,
      "setup_max": 26000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "3–6天"
    },
    {
      "id": "M48",
      "family": "F6",
      "name": "专项目标美学工作台与执行项日/周盯办闭环",
      "value_type": "管理增效",
      "pain": "开会定了一堆滞销清理、调价、专项攻坚事项，散会没人盯，下周开会原地踏步。",
      "capability": "自动生成高颜值多维看板 + 极简进展卡片，按日/周自动盯办逾期执行项并记录闭环留痕。",
      "client_customization": "支持适配飞书/企微/钉钉或独立 Web 任务表，自定义专项指标与催办节奏。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 12800,
      "setup_max": 24800,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "4–7天"
    },
    {
      "id": "M49",
      "family": "F6",
      "name": "每日晨间数据大表校验与自动日/周损益早报引擎",
      "value_type": "提效降本",
      "pain": "运营/财务每天早上花 2 小时人工拼表、核对异常值再发老板早报，遇周末或请假就断更。",
      "capability": "定时抓取数据、自动校验合并单元格/漏数/异常波动，按点推送老板早报与周损益对比报表到飞书/企业微信/邮件。",
      "client_customization": "支持按贵司 SQL/Excel 数据源与老板关注的 5–8 个核心指标定制早报版式。",
      "min_days": 3,
      "max_days": 5,
      "setup_min": 9800,
      "setup_max": 19800,
      "mrr_min": 1200,
      "mrr_max": 2000,
      "delivery_days": "3–5天"
    },
    {
      "id": "M50",
      "family": "F6",
      "name": "Excel/在线表格自动落库与一键出复盘报告",
      "value_type": "提效降本",
      "pain": "多张业务表口径不一致（日均/累计/公式行混杂），想做跨表关联分析和老板汇报得手工 VLOOKUP 半天。",
      "capability": "自动识别数据口径与公式行，将多张在线表格或业务表安全落本地 SQLite 库，跑 SQL 聚合后一键生成结构化复盘报告。",
      "client_customization": "支持按贵司多张业务表关系定制聚合模板，一键输出周/月经营分析文档。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 12000,
      "setup_max": 24000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "5–8天"
    },
    {
      "id": "M51",
      "family": "F6",
      "name": "高管会前 3 源简报 + 日/周复盘闭环 + 未读防漏回助手",
      "value_type": "管理增效",
      "pain": "老板和高管每天日程满、群消息上千条、开会前没时间翻历史记录，重要消息沉底忘回。",
      "capability": "开会前自动把日程、相关群聊与历史纪要交叉合成 1 分钟会前简报；定时汇总日/周复盘；按 VIP/紧急度分级提醒未读消息防漏回。",
      "client_customization": "支持按高管关注的 VIP 名单、自然人话汇报风格与推送时段全定制。",
      "min_days": 4,
      "max_days": 7,
      "setup_min": 14800,
      "setup_max": 29800,
      "mrr_min": 1500,
      "mrr_max": 2800,
      "delivery_days": "4–7天"
    },
    {
      "id": "M52",
      "family": "F6",
      "name": "跨人日历忙闲自动排期与拉会评审专员",
      "value_type": "提效降本",
      "pain": "组织 5–10 人评审会/面试/项目对齐，光协调所有人的空闲时段就要在群里扯半天。",
      "capability": "自动巡检待排期事项、查未来 3–5 个工作日全员日历交集、私聊主讲人确认时段、获确认后自动建日程拉群发通知。",
      "client_customization": "支持适配飞书/钉钉/企业日历，自定义参会角色与时间窗规则。",
      "min_days": 3,
      "max_days": 5,
      "setup_min": 9800,
      "setup_max": 18000,
      "mrr_min": 1000,
      "mrr_max": 1800,
      "delivery_days": "3–5天"
    },
    {
      "id": "M53",
      "family": "F6",
      "name": "企业业务设计知识看板 & 全球每日行业情报聚合",
      "value_type": "管理增效",
      "pain": "老板和管理层每天要刷十几个媒体看行业/竞品/政策动态，内部方案文档也缺统一可视化浏览入口。",
      "capability": "每日定时抓全网多维度行业/竞品/宏观情报自动聚合可视化展示；内部方案文档搜索、预览与结构化发布看板。",
      "client_customization": "支持按贵司所在行业关键词定制情报订阅源与每日晨间推送。",
      "min_days": 4,
      "max_days": 6,
      "setup_min": 9800,
      "setup_max": 19800,
      "mrr_min": 1000,
      "mrr_max": 1800,
      "delivery_days": "4–6天"
    },
    {
      "id": "M54",
      "family": "F7",
      "name": "商贸/快消/供应链代运营与双版自动结算工作台",
      "value_type": "行业重器",
      "pain": "商贸批发、快消品或品牌代运营团队管多仓库存、品控与周/月对账，手工做供应商结算单和财务损益单极易出错。",
      "capability": "全栈 Postgres+API+Web：订单/质检待办、经营利润看板、自动拉取违约扣款与售后滚动差额、一键导出「供应商结算单」与「财务损益结算单」双版正式 Excel。",
      "client_customization": "面向快消、家居、建材、五金等区域批发商与品牌代运营公司，支持按贵司账期与费用科目深度定制。",
      "min_days": 20,
      "max_days": 35,
      "setup_min": 58000,
      "setup_max": 150000,
      "mrr_min": 5000,
      "mrr_max": 10000,
      "delivery_days": "20–35天"
    },
    {
      "id": "M55",
      "family": "F7",
      "name": "连锁/快消爆品周计划、毛利与价格倒挂监控器",
      "value_type": "节流止血",
      "pain": "多仓/多店同时做促销爆品，经常出现促销价低于成本倒挂、补贴超限或库存不足断货。",
      "capability": "自动核查周促销计划的补贴红线、价格倒挂与多仓安全库存健康度，只读预警绝不误改线上价。",
      "client_customization": "支持对接贵司商品价格库存 CSV/API，自定义毛利与补贴红线。",
      "min_days": 4,
      "max_days": 6,
      "setup_min": 12000,
      "setup_max": 24000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "4–6天"
    },
    {
      "id": "M56",
      "family": "F7",
      "name": "多租户商贸供应链交易与营销中台（模块化拆选）",
      "value_type": "行业重器",
      "pain": "区域快消、建材、汽配或连锁大商想拥有优惠券预算池、阶梯定价、库存预警等数字化中台能力，但从零研发需数百万。",
      "capability": "覆盖商品标准、区域阶梯定价、优惠券多场景发券/券包、库存预警与多租户权限管理的模块化行业中台能力。",
      "client_customization": "支持按贵司当前最痛单模块（如优惠券预算池、阶梯定价或库存预警）分期轻量化落地，也可按大项目分期联合实施。",
      "min_days": 30,
      "max_days": 60,
      "setup_min": 80000,
      "setup_max": 300000,
      "mrr_min": 8000,
      "mrr_max": 20000,
      "delivery_days": "30–60天（分期）"
    },
    {
      "id": "M57",
      "family": "F7",
      "name": "物流配送时效异常工单 Agent 与交付指挥塔",
      "value_type": "行业重器",
      "pain": "城配/快消物流/制造配送发车延迟、司机漏扫、低装载和货损靠人工看监控，发现时客户已经投诉。",
      "capability": "监控发车/在途/签收/缺货/装载率异常，自动生成时效与质量工单并驱动责任人闭环处理（含交付数据挖掘 Agent）。",
      "client_customization": "支持对接贵司现有 TMS/GPS 导出表或 Webhook，按贵司 SLA 时效节点定制预警工单与闭环升级规则。",
      "min_days": 15,
      "max_days": 25,
      "setup_min": 35000,
      "setup_max": 85000,
      "mrr_min": 3500,
      "mrr_max": 7000,
      "delivery_days": "15–25天"
    },
    {
      "id": "M58",
      "family": "F7",
      "name": "在线表格/多维表按日自动汇入数据库（ODS）中间件",
      "value_type": "AI 底座",
      "pain": "业务部门用在线表格/多维表录了大量经营数据，但进不了公司数据库/BI，形成数据孤岛。",
      "capability": "按日增量/全量同步在线表格与多维表数据到 MySQL/PostgreSQL/SQLite 数仓，自动做字段映射、类型校验与失败重试告警。",
      "client_customization": "支持多表配置化同步、自定义定时策略与异常通知。",
      "min_days": 5,
      "max_days": 8,
      "setup_min": 12800,
      "setup_max": 26000,
      "mrr_min": 1200,
      "mrr_max": 2200,
      "delivery_days": "5–8天"
    },
    {
      "id": "M59",
      "family": "F7",
      "name": "B2B 工厂/批发商「一拍过检」成片与跨平台售罄急补引擎",
      "value_type": "开源增收",
      "pain": "制造工厂/批发商不会剪卖货视频、商品信息缺标准，跨平台爆单售罄来不及补货丢单。",
      "capability": "基于真实实拍原片（拒绝失真假图）自动剪辑+配字幕口播+合规校验输出过检卖货短视频，叠加跨平台售罄急补提醒。",
      "client_customization": "支持按五金建材、家居日用、装备配件、食品饮料等行业定制脚本模板与平台规格。",
      "min_days": 10,
      "max_days": 15,
      "setup_min": 9800,
      "setup_max": 29800,
      "mrr_min": 1500,
      "mrr_max": 3500,
      "delivery_days": "10–15天"
    },
    {
      "id": "M60",
      "family": "F7",
      "name": "医药/冷链/央厨仓 AI 温控防损与视觉货损验真系统",
      "value_type": "节流止血",
      "pain": "医药冷链、连锁餐饮央厨或精密仓储温控异常与运输货损扯皮频发，缺乏低成本实时存证与验真手段。",
      "capability": "结合温湿度预警与到货同框实拍存证，辅助核验货损真实性、查重防骗赔并沉淀损耗复盘账本。",
      "client_customization": "支持按医药冷链、连锁餐饮央厨或精密制造仓储定制温区告警与验真规则。",
      "min_days": 12,
      "max_days": 18,
      "setup_min": 19800,
      "setup_max": 48000,
      "mrr_min": 2000,
      "mrr_max": 4000,
      "delivery_days": "12–18天"
    }
  ]
};
  /* SSOT_END */

  var ITEM_INDEX = Object.create(null);
  var FAMILY_INDEX = Object.create(null);
  var BUNDLE_INDEX = Object.create(null);

  for (var i = 0; i < PUBLIC_SSOT.items.length; i++) {
    ITEM_INDEX[PUBLIC_SSOT.items[i].id] = PUBLIC_SSOT.items[i];
  }
  for (var f = 0; f < PUBLIC_SSOT.families.length; f++) {
    FAMILY_INDEX[PUBLIC_SSOT.families[f].id] = PUBLIC_SSOT.families[f];
  }
  for (var b = 0; b < PUBLIC_SSOT.bundles.length; b++) {
    BUNDLE_INDEX[PUBLIC_SSOT.bundles[b].id] = PUBLIC_SSOT.bundles[b];
  }

  function finiteNonNeg(n, fallback) {
    var v = Number(n);
    if (!Number.isFinite(v) || v < 0) return fallback || 0;
    return v;
  }

  function clone(obj) {
    if (!obj || typeof obj !== "object") return obj;
    if (Array.isArray(obj)) return obj.map(clone);
    var out = {};
    var keys = Object.keys(obj);
    for (var k = 0; k < keys.length; k++) {
      out[keys[k]] = clone(obj[keys[k]]);
    }
    return out;
  }

  function getRate(rateMode) {
    if (rateMode && DEEPSEEK_FLASH_RATES[rateMode]) {
      return DEEPSEEK_FLASH_RATES[rateMode];
    }
    return DEEPSEEK_FLASH_RATES.off_peak;
  }

  function calcTokenCostRMB(tokensHit, tokensMiss, tokensOut, rateMode) {
    var r = getRate(rateMode);
    var hit = finiteNonNeg(tokensHit, 0);
    var miss = finiteNonNeg(tokensMiss, 0);
    var out = finiteNonNeg(tokensOut, 0);
    var cost = (hit / 1e6) * r.hit_per_m + (miss / 1e6) * r.miss_per_m + (out / 1e6) * r.out_per_m;
    return Number.isFinite(cost) && cost >= 0 ? cost : 0;
  }

  function fmtRmbExact(val, lang) {
    var num = Number(val);
    if (!Number.isFinite(num) || num <= 0) return "¥0.0000";
    if (num < 0.01) return "¥" + num.toFixed(4);
    if (num < 1) return "¥" + num.toFixed(3);
    if (num < 100) return "¥" + num.toFixed(2);
    var activeLang = lang || (ROOT.I18N && ROOT.I18N.getLang ? ROOT.I18N.getLang() : "zh-Hans");
    var isHans = activeLang === "zh-Hans";
    var isHant = activeLang === "zh-Hant";
    var rounded = Math.round(num);
    if (rounded >= 10000 && (isHans || isHant)) {
      return "¥" + Number((rounded / 10000).toFixed(2)) + (isHant ? "萬" : "万");
    }
    return "¥" + rounded.toLocaleString("en-US");
  }

  function resolveMeta(scenario) {
    if (!scenario) return {};
    if (scenario.module_meta && typeof scenario.module_meta === "object") {
      return scenario.module_meta;
    }
    if (scenario.id && ITEM_INDEX[scenario.id]) {
      return ITEM_INDEX[scenario.id];
    }
    return scenario;
  }

  function inferVolumePeriod(volumeUnit, workingDays, lang) {
    var unit = String(volumeUnit || "");
    var activeLang = lang || (ROOT.I18N && ROOT.I18N.getLang ? ROOT.I18N.getLang() : "zh-Hans");
    var isEn = activeLang === "en";
    var isKo = activeLang === "ko";
    var isJa = activeLang === "ja";
    var isHant = activeLang === "zh-Hant";

    if (/月/.test(unit)) {
      return {
        periodsPerYear: 12,
        periodUnit: "month",
        periodCompareLabel: isEn ? "Monthly Cost Comparison (AI vs. Manual Baseline)" :
          isKo ? "월간 운영 비용 비교 (AI 월 비용 vs 기존 기준)" :
          isJa ? "月次運用コスト比較（AI月額 vs 従来コスト）" :
          isHant ? "每月運行成本對比（AI 每月費 vs 原預計每月成本）" :
          "每月运行成本对比（AI 每月费 vs 原预计每月成本）",
        periodSliderLabel: isEn ? "Simulate Monthly Volume:" :
          isKo ? "월평균 처리량 시뮬레이션:" :
          isJa ? "月平均件数シミュレーション：" :
          isHant ? "拖曳模擬貴司月均業務量：" :
          "拖动模拟贵司月均业务量：",
        basisNote: isEn ? "Based on 12 months/yr" :
          isKo ? "연 12개월 기준" :
          isJa ? "年12ヶ月換算" :
          isHant ? "按 12 個月/年測算" :
          "按 12 个月/年测算"
      };
    }
    if (/周/.test(unit)) {
      return {
        periodsPerYear: 52,
        periodUnit: "week",
        periodCompareLabel: isEn ? "Weekly Cost Comparison (AI vs. Manual Baseline)" :
          isKo ? "주간 운영 비용 비교 (AI 주 비용 vs 기존 기준)" :
          isJa ? "週次運用コスト比較（AI週額 vs 従来コスト）" :
          isHant ? "每週運行成本對比（AI 每週費 vs 原預計每週成本）" :
          "每周运行成本对比（AI 每周费 vs 原预计每周成本）",
        periodSliderLabel: isEn ? "Simulate Weekly Volume:" :
          isKo ? "주평균 처리량 시뮬레이션:" :
          isJa ? "週平均件数シミュレーション：" :
          isHant ? "拖曳模擬貴司週均業務量：" :
          "拖动模拟贵司周均业务量：",
        basisNote: isEn ? "Based on 52 weeks/yr" :
          isKo ? "연 52주 기준" :
          isJa ? "年52週換算" :
          isHant ? "按 52 週/年測算" :
          "按 52 周/年测算"
      };
    }
    if (/季/.test(unit)) {
      return {
        periodsPerYear: 4,
        periodUnit: "quarter",
        periodCompareLabel: isEn ? "Quarterly Cost Comparison (AI vs. Manual Baseline)" :
          isKo ? "분기별 운영 비용 비교 (AI 분기 비용 vs 기존 기준)" :
          isJa ? "四半期運用コスト比較（AI四半期額 vs 従来コスト）" :
          isHant ? "每季運行成本對比（AI 每季費 vs 原預計每季成本）" :
          "每季运行成本对比（AI 每季费 vs 原预计每季成本）",
        periodSliderLabel: isEn ? "Simulate Quarterly Volume:" :
          isKo ? "분기평균 처리량 시뮬레이션:" :
          isJa ? "四半期平均件数シミュレーション：" :
          isHant ? "拖曳模擬貴司季均業務量：" :
          "拖动模拟贵司季均业务量：",
        basisNote: isEn ? "Based on 4 quarters/yr" :
          isKo ? "연 4분기 기준" :
          isJa ? "年4四半期換算" :
          isHant ? "按 4 季/年測算" :
          "按 4 季/年测算"
      };
    }
    var days = finiteNonNeg(workingDays, 250) || 250;
    return {
      periodsPerYear: days,
      periodUnit: "day",
      periodCompareLabel: isEn ? "Daily Cost Comparison (AI vs. Manual Baseline)" :
        isKo ? "일일 운영 비용 비교 (AI 일 비용 vs 기존 기준)" :
        isJa ? "日次運用コスト比較（AI日額 vs 従来コスト）" :
        isHant ? "每日運行成本對比（AI 每日費 vs 原預計每日成本）" :
        "每日运行成本对比（AI 每日费 vs 原预计每日成本）",
      periodSliderLabel: isEn ? "Simulate Daily Volume:" :
        isKo ? "일평균 처리량 시뮬레이션:" :
        isJa ? "日平均件数シミュレーション：" :
        isHant ? "拖曳模擬貴司日均業務量：" :
        "拖动模拟贵司日均业务量：",
      basisNote: isEn ? "Based on " + days + " working days/yr" :
        isKo ? "연 " + days + " 영업일 기준" :
        isJa ? "年" + days + "営業日換算" :
        isHant ? "按 " + days + " 工作日/年測算" :
        "按 " + days + " 工作日/年测算"
    };
  }

  function calcScenarioEconomics(scenario, opts) {
    var options = opts || {};
    var rateMode = options.rateMode === "peak" ? "peak" : "off_peak";
    var workingDays = finiteNonNeg(options.workingDays, 250) || 250;
    var baseline = (scenario && scenario.baseline) ? scenario.baseline : {};
    var meta = resolveMeta(scenario);
    var steps = (scenario && Array.isArray(scenario.steps)) ? scenario.steps : [];
    var periodInfo = inferVolumePeriod(baseline.volume_unit, workingDays, options.lang);
    var periodsPerYear = periodInfo.periodsPerYear;

    var defaultVol = finiteNonNeg(baseline.default_daily_volume, 20) || 20;
    var volume = options.dailyVolume != null ? finiteNonNeg(options.dailyVolume, defaultVol) : defaultVol;
    if (volume <= 0) volume = 1;

    var totalHit = 0;
    var totalMiss = 0;
    var totalOut = 0;
    var zeroTokenSteps = 0;
    var ruleSteps = 0;
    var aiSteps = 0;
    var humanSteps = 0;
    var guardSteps = 0;
    var actionSteps = 0;
    var interceptSteps = 0;

    for (var i = 0; i < steps.length; i++) {
      var st = steps[i] || {};
      var hit = finiteNonNeg(st.tokens_hit, 0);
      var miss = finiteNonNeg(st.tokens_miss, 0);
      var out = finiteNonNeg(st.tokens_out, 0);
      totalHit += hit;
      totalMiss += miss;
      totalOut += out;

      var eng = st.engine || "";
      if (eng === "rule_0tok") {
        zeroTokenSteps++;
        ruleSteps++;
      } else if (eng === "deepseek_flash") {
        aiSteps++;
      } else if (eng === "human_trigger") {
        humanSteps++;
      } else if (eng === "guard_verify") {
        guardSteps++;
      } else if (eng === "auto_action") {
        actionSteps++;
      }
      if (st.visual_effect === "intercept") {
        interceptSteps++;
      }
    }

    var aiCostPerRun = calcTokenCostRMB(totalHit, totalMiss, totalOut, rateMode);
    var aiCostPerPeriod = aiCostPerRun * volume;
    var aiCostPerYear = aiCostPerPeriod * periodsPerYear;
    var aiCostPerDay = aiCostPerYear / workingDays;

    var manualMinutes = finiteNonNeg(baseline.manual_minutes_per_run, 10);
    var aiSeconds = finiteNonNeg(baseline.ai_seconds_per_run, 10) || 1;
    var hourlyLabor = finiteNonNeg(baseline.hourly_labor_rmb, 85);

    var manualCostPerRun = (manualMinutes / 60) * hourlyLabor;
    var manualCostPerPeriod = manualCostPerRun * volume;
    var manualCostPerYear = manualCostPerPeriod * periodsPerYear;
    var manualCostPerDay = manualCostPerYear / workingDays;

    var legacySaasPerYear = finiteNonNeg(baseline.legacy_saas_annual_rmb, 0);
    var annualOpsRmb = finiteNonNeg(meta.mrr_min, 0) * 12;
    var grossAnnualBaseline = manualCostPerYear + legacySaasPerYear;

    var annualLaborSavings = Math.max(0, grossAnnualBaseline - aiCostPerYear);
    var annualNetSavings = Math.max(0, grossAnnualBaseline - aiCostPerYear - annualOpsRmb);
    var riskLossPreventedPerYear = finiteNonNeg(baseline.annual_risk_loss_rmb, 0) * (volume / defaultVol);
    var speedupRatio = Math.max(1, (manualMinutes * 60) / Math.max(1, aiSeconds));
    var cacheHitRate = totalHit / Math.max(1, totalHit + totalMiss);

    var setupMin = finiteNonNeg(meta.setup_min, 0) || 15000;
    var paybackBasis = Math.max(1, annualNetSavings + riskLossPreventedPerYear);
    var dailyTotalBenefit = paybackBasis / workingDays;
    var paybackDays = Math.max(1, Math.round(setupMin / dailyTotalBenefit));

    return {
      rateMode: rateMode,
      rate: getRate(rateMode),
      workingDays: workingDays,
      periodsPerYear: periodsPerYear,
      periodUnit: periodInfo.periodUnit,
      periodCompareLabel: periodInfo.periodCompareLabel,
      periodSliderLabel: periodInfo.periodSliderLabel,
      basisNote: periodInfo.basisNote,
      dailyVolume: volume,
      volume: volume,
      totalHit: totalHit,
      totalMiss: totalMiss,
      totalOut: totalOut,
      zeroTokenSteps: zeroTokenSteps,
      zero_token_steps: zeroTokenSteps,
      ruleSteps: ruleSteps,
      aiSteps: aiSteps,
      ai_steps: aiSteps,
      humanSteps: humanSteps,
      human_steps: humanSteps,
      guardSteps: guardSteps,
      actionSteps: actionSteps,
      interceptSteps: interceptSteps,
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

  function getScenarioMap() {
    var merged = Object.create(null);
    var a = ROOT.SCENARIOS_A;
    var b = ROOT.SCENARIOS_B;
    var key;
    if (a && typeof a === "object") {
      for (key in a) {
        if (Object.prototype.hasOwnProperty.call(a, key)) merged[key] = a[key];
      }
    }
    if (b && typeof b === "object") {
      for (key in b) {
        if (Object.prototype.hasOwnProperty.call(b, key)) merged[key] = b[key];
      }
    }
    return merged;
  }

  function mergeModule(meta, scenario) {
    var sc = scenario ? clone(scenario) : null;
    var out = clone(meta);
    out.module_meta = clone(meta);
    out.family_meta = FAMILY_INDEX[meta.family] ? clone(FAMILY_INDEX[meta.family]) : null;
    out.featured = FEATURED_IDS.indexOf(meta.id) !== -1;

    if (sc) {
      out.scenario = sc;
      out.stage_type = sc.stage_type;
      out.en_name = sc.en_name || "";
      out.en_tagline = sc.en_tagline || "";
      out.hook_badge = sc.hook_badge || "";
      out.case_title = sc.case_title || "";
      out.human_touch_summary = sc.human_touch_summary || "";
      out.accuracy_proof = sc.accuracy_proof || "";
      out.baseline = sc.baseline;
      out.stage_data = sc.stage_data;
      out.steps = sc.steps;
      out.economics = calcScenarioEconomics(out, { rateMode: "off_peak" });
    } else {
      out.scenario = null;
      out.economics = null;
    }
    return out;
  }

  function getAllModules() {
    var sMap = getScenarioMap();
    var list = [];
    for (var i = 0; i < PUBLIC_SSOT.items.length; i++) {
      var meta = PUBLIC_SSOT.items[i];
      list.push(mergeModule(meta, sMap[meta.id]));
    }
    return list;
  }

  function getModuleById(id) {
    if (!id) return null;
    var norm = String(id).trim().toUpperCase();
    var meta = ITEM_INDEX[norm];
    if (!meta) return null;
    var sMap = getScenarioMap();
    return mergeModule(meta, sMap[norm]);
  }

  function getFamilies() {
    return clone(PUBLIC_SSOT.families);
  }

  function getBundles() {
    return clone(PUBLIC_SSOT.bundles);
  }

  function getDisclaimer() {
    return PUBLIC_SSOT.disclaimer;
  }

  function getFeaturedIds() {
    return FEATURED_IDS.slice();
  }

  function getVersion() {
    return PUBLIC_SSOT.version;
  }

  function normalizeSelectedIds(selectedIds) {
    var input = Array.isArray(selectedIds) ? selectedIds : [];
    var seen = Object.create(null);
    var result = [];
    for (var i = 0; i < input.length; i++) {
      var id = String(input[i] || "").trim().toUpperCase();
      if (id && ITEM_INDEX[id] && !seen[id]) {
        seen[id] = true;
        result.push(id);
      }
    }
    return result;
  }

  function sumRawItems(ids) {
    var setupMin = 0;
    var setupMax = 0;
    var mrrMin = 0;
    var mrrMax = 0;
    for (var i = 0; i < ids.length; i++) {
      var it = ITEM_INDEX[ids[i]];
      if (!it) continue;
      setupMin += finiteNonNeg(it.setup_min, 0);
      setupMax += finiteNonNeg(it.setup_max, 0);
      mrrMin += finiteNonNeg(it.mrr_min, 0);
      mrrMax += finiteNonNeg(it.mrr_max, 0);
    }
    return {
      setupMin: setupMin,
      setupMax: setupMax,
      mrrMin: mrrMin,
      mrrMax: mrrMax
    };
  }

  function computeCartPricing(selectedIds) {
    var ids = normalizeSelectedIds(selectedIds);
    var idSet = Object.create(null);
    for (var i = 0; i < ids.length; i++) idSet[ids[i]] = true;

    var rawTotals = sumRawItems(ids);

    // Candidate bundles fully contained in selected IDs, ranked by savings descending
    var candidates = [];
    for (var b = 0; b < PUBLIC_SSOT.bundles.length; b++) {
      var bnd = PUBLIC_SSOT.bundles[b];
      var allPresent = true;
      for (var k = 0; k < bnd.items.length; k++) {
        if (!idSet[bnd.items[k]]) {
          allPresent = false;
          break;
        }
      }
      if (allPresent) {
        var bRaw = sumRawItems(bnd.items);
        var saveMin = Math.max(0, bRaw.setupMin - bnd.setup_min);
        var saveMax = Math.max(0, bRaw.setupMax - bnd.setup_max);
        candidates.push({
          bundle: bnd,
          raw: bRaw,
          saveMin: saveMin,
          saveMax: saveMax
        });
      }
    }

    candidates.sort(function (x, y) {
      if (y.saveMin !== x.saveMin) return y.saveMin - x.saveMin;
      return y.bundle.items.length - x.bundle.items.length;
    });

    var consumed = Object.create(null);
    var matchedBundles = [];
    var setupMin = 0;
    var setupMax = 0;
    var mrrMin = 0;
    var mrrMax = 0;

    for (var c = 0; c < candidates.length; c++) {
      var cand = candidates[c];
      var overlap = false;
      for (var j = 0; j < cand.bundle.items.length; j++) {
        if (consumed[cand.bundle.items[j]]) {
          overlap = true;
          break;
        }
      }
      if (overlap) continue;
      for (var m = 0; m < cand.bundle.items.length; m++) {
        consumed[cand.bundle.items[m]] = true;
      }
      var mb = clone(cand.bundle);
      mb.raw_setup_min = cand.raw.setupMin;
      mb.raw_setup_max = cand.raw.setupMax;
      mb.save_min = cand.saveMin;
      mb.save_max = cand.saveMax;
      matchedBundles.push(mb);

      setupMin += finiteNonNeg(mb.setup_min, 0);
      setupMax += finiteNonNeg(mb.setup_max, 0);
      mrrMin += finiteNonNeg(mb.mrr_min, 0);
      mrrMax += finiteNonNeg(mb.mrr_max, 0);
    }

    var standaloneItems = [];
    for (var s = 0; s < ids.length; s++) {
      if (!consumed[ids[s]]) {
        var sit = clone(ITEM_INDEX[ids[s]]);
        standaloneItems.push(sit);
        setupMin += finiteNonNeg(sit.setup_min, 0);
        setupMax += finiteNonNeg(sit.setup_max, 0);
        mrrMin += finiteNonNeg(sit.mrr_min, 0);
        mrrMax += finiteNonNeg(sit.mrr_max, 0);
      }
    }

    return {
      selectedIds: ids,
      selectedCount: ids.length,
      matchedBundles: matchedBundles,
      standaloneItems: standaloneItems,
      setupMin: setupMin,
      setupMax: setupMax,
      mrrMin: mrrMin,
      mrrMax: mrrMax,
      rawSetupMin: rawTotals.setupMin,
      rawSetupMax: rawTotals.setupMax,
      rawMrrMin: rawTotals.mrrMin,
      rawMrrMax: rawTotals.mrrMax,
      bundleDiscountMin: Math.max(0, rawTotals.setupMin - setupMin),
      bundleDiscountMax: Math.max(0, rawTotals.setupMax - setupMax),
      mrrDiscountMin: Math.max(0, rawTotals.mrrMin - mrrMin),
      mrrDiscountMax: Math.max(0, rawTotals.mrrMax - mrrMax)
    };
  }

  function fmtRangeRmb(minVal, maxVal, lang) {
    if (minVal === maxVal) return fmtRmbExact(minVal, lang);
    return fmtRmbExact(minVal, lang) + " – " + fmtRmbExact(maxVal, lang);
  }

  function getLocalizedModule(mod, lang) {
    var base = (typeof mod === "string") ? (ITEM_INDEX[mod] || { id: mod }) : (mod || {});
    var id = base.id ? String(base.id).trim().toUpperCase() : "";
    var activeLang = lang || (ROOT.I18N && ROOT.I18N.getLang ? ROOT.I18N.getLang() : "zh-Hans");
    var isZh = activeLang === "zh-Hans" || activeLang === "zh-Hant";
    var sMap = getScenarioMap();
    var sc = base.scenario || (id ? sMap[id] : null) || null;
    var mods = ROOT.I18N_MODULES;
    var pack = (activeLang !== "zh-Hans" && mods && mods[activeLang]) ? mods[activeLang] : null;
    var card = (pack && pack.cards && id && Object.prototype.hasOwnProperty.call(pack.cards, id)) ? pack.cards[id] : null;

    var cName = card ? (card.name || card.n) : "";
    var cPain = card ? (card.pain || card.p) : "";
    var cCap = card ? (card.capability || card.c) : "";
    var cCust = card ? (card.customization || card.u) : "";
    var cHook = card ? (card.hook || card.h) : "";
    var cAcc = card ? (card.accuracy || card.a) : "";

    return {
      name: cName || (!isZh && sc && sc.en_name) || (!isZh && base.en_name) || base.name || "",
      pain: cPain || (!isZh && sc && sc.en_tagline) || (!isZh && base.en_tagline) || base.pain || "",
      capability: cCap || base.capability || "",
      customization: cCust || base.client_customization || base.customization || "",
      hook: cHook || (!isZh && sc && sc.en_tagline) || base.hook_badge || (sc && sc.hook_badge) || "",
      accuracy: cAcc || base.accuracy_proof || (sc && sc.accuracy_proof) || ""
    };
  }

  function getLocalizedUnit(unitStr, lang) {
    if (unitStr == null || unitStr === "") return "";
    var raw = String(unitStr);
    var activeLang = lang || (ROOT.I18N && ROOT.I18N.getLang ? ROOT.I18N.getLang() : "zh-Hans");
    if (activeLang === "zh-Hans") return raw;
    var mods = ROOT.I18N_MODULES;
    var pack = mods && mods[activeLang];
    if (pack && pack.units && Object.prototype.hasOwnProperty.call(pack.units, raw)) {
      return pack.units[raw];
    }
    return raw;
  }

  function getI18nText(key, lang, fallback) {
    if (ROOT.I18N) {
      if (typeof ROOT.I18N.getDict === "function") {
        var d = ROOT.I18N.getDict(lang);
        if (d && Object.prototype.hasOwnProperty.call(d, key)) return d[key];
      }
      if (typeof ROOT.I18N.t === "function" && (!lang || (typeof ROOT.I18N.getLang === "function" && ROOT.I18N.getLang() === lang))) {
        var val = ROOT.I18N.t(key);
        if (val && val !== key) return val;
      }
    }
    return fallback;
  }

  function fmtDeliveryDays(it, lang) {
    var minD = finiteNonNeg(it.min_days, 0);
    var maxD = finiteNonNeg(it.max_days, 0);
    var raw = String(it.delivery_days || "");
    var isPhased = /分期/.test(raw);
    if (!minD || !maxD) return raw;
    var range = minD + "–" + maxD;
    if (lang === "en") return range + " days" + (isPhased ? " (phased)" : "");
    if (lang === "ko") return range + "일" + (isPhased ? " (단계별)" : "");
    if (lang === "ja") return range + "日" + (isPhased ? "（段階納品）" : "");
    return range + "天" + (isPhased ? "（分期）" : "");
  }

  function buildProposalText(selectedIds, opts) {
    var options = opts || {};
    var lang = options.lang || (ROOT.I18N && ROOT.I18N.getLang ? ROOT.I18N.getLang() : "zh-Hans");
    var isEn = lang === "en";
    var isKo = lang === "ko";
    var isJa = lang === "ja";
    var isHant = lang === "zh-Hant";
    var isZh = lang === "zh-Hans" || isHant;
    var sMap = getScenarioMap();
    var pricing = computeCartPricing(selectedIds);
    var colon = (isEn || isKo) ? ": " : "：";
    var lines = [];

    if (isEn) {
      lines.push("[YU MO AI LAB · Enterprise AI Transformation Proposal]");
    } else if (isKo) {
      lines.push("[YU MO AI LAB · 기업 AI 네이티브 전환 제안서]");
    } else if (isJa) {
      lines.push("【YU MO AI LAB · 企業AIネイティブ変革 提案ブリーフ】");
    } else if (isHant) {
      lines.push("【墨羽AI工作室 · 企業級 AI 原生轉型方案單】");
    } else {
      lines.push("【墨羽AI工作室 · 企业级 AI 原生转型方案单】");
    }

    if (options.companyScale && String(options.companyScale).trim()) {
      var scaleLbl = (isEn ? "Company Scale" : isKo ? "기업 규모" : isJa ? "企業規模" : isHant ? "企業規模" : "企业规模") + colon;
      lines.push(scaleLbl + String(options.companyScale).trim());
    }
    if (options.tracks && options.tracks.length) {
      var trLbl = (isEn ? "Focus Tracks" : isKo ? "관심 분야" : isJa ? "希望領域" : isHant ? "意向方向" : "意向方向") + colon;
      lines.push(trLbl + (Array.isArray(options.tracks) ? options.tracks.join(" / ") : String(options.tracks)));
    }
    if (options.timeline && String(options.timeline).trim()) {
      var tmLbl = (isEn ? "Target Timeline" : isKo ? "목표 일정" : isJa ? "目標時期" : isHant ? "預期節奏" : "期望节奏") + colon;
      lines.push(tmLbl + String(options.timeline).trim());
    }

    lines.push("");

    if (pricing.matchedBundles.length) {
      lines.push((isEn ? "Applied Bundles" : isKo ? "적용 패키지" : isJa ? "適用セット" : isHant ? "已命中組合套餐" : "已命中组合套餐") + colon.trimEnd());
      for (var i = 0; i < pricing.matchedBundles.length; i++) {
        var bnd = pricing.matchedBundles[i];
        var bndName = getI18nText("bnd_" + bnd.id + "_name", lang, bnd.name);
        lines.push(
          "- " + bndName + " [" + bnd.items.join(", ") + "] | " +
          fmtRangeRmb(bnd.setup_min, bnd.setup_max, lang) +
          (isEn ? " + Ops " : isKo ? " + 월운영 " : isJa ? " + 月額保守 " : isHant ? " + 月維運 " : " + 月运维 ") +
          fmtRangeRmb(bnd.mrr_min, bnd.mrr_max, lang)
        );
      }
      lines.push("");
    }

    if (pricing.standaloneItems.length) {
      lines.push((isEn ? "Standalone Modules" : isKo ? "개별 모듈" : isJa ? "個別モジュール" : isHant ? "獨立增配模組" : "独立增配模块") + colon.trimEnd());
      for (var j = 0; j < pricing.standaloneItems.length; j++) {
        var it = pricing.standaloneItems[j];
        var modName = getLocalizedModule(it, lang).name;
        lines.push(
          "- " + it.id + " " + modName + " (" + fmtDeliveryDays(it, lang) + ") | " +
          fmtRangeRmb(it.setup_min, it.setup_max, lang) +
          (isEn ? " + Ops " : isKo ? " + 월운영 " : isJa ? " + 月額保守 " : isHant ? " + 月維運 " : " + 月运维 ") +
          fmtRangeRmb(it.mrr_min, it.mrr_max, lang)
        );
      }
      lines.push("");
    }

    if (!pricing.selectedCount) {
      lines.push(isEn ? "(No specific module selected yet — exploratory scoping)" : isKo ? "(아직 선택한 모듈 없음 — 상담 요청)" : isJa ? "（モジュール未選択 — 現状診断から相談希望）" : isHant ? "（尚未選取特定模組，歡迎先做現況診斷）" : "（暂未勾选具体模块，欢迎先交流业务现状与 ROI 诊断）");
      lines.push("");
    } else {
      lines.push(
        (isEn ? "Est. One-Time Setup" : isKo ? "예상 구축비" : isJa ? "想定初期導入費" : isHant ? "預估一次性導入費" : "预估一次性落地费") + colon +
        fmtRangeRmb(pricing.setupMin, pricing.setupMax, lang)
      );
      lines.push(
        (isEn ? "Est. Monthly Ops" : isKo ? "예상 월 운영비" : isJa ? "想定月額保守" : isHant ? "預估月度維運費" : "预估月度运维费") + colon +
        fmtRangeRmb(pricing.mrrMin, pricing.mrrMax, lang)
      );
      if (pricing.bundleDiscountMin > 0 || pricing.bundleDiscountMax > 0) {
        lines.push(
          (isEn ? "Bundle Savings" : isKo ? "패키지 할인액" : isJa ? "セット割引額" : isHant ? "套餐組合立省" : "套餐组合立省") + colon +
          fmtRangeRmb(pricing.bundleDiscountMin, pricing.bundleDiscountMax, lang)
        );
      }
      lines.push("");
    }

    if (options.notes && String(options.notes).trim()) {
      lines.push((isEn ? "Context & Notes" : isKo ? "현황 및 메모" : isJa ? "現状・補足" : isHant ? "現況與需求" : "现状与需求") + colon + String(options.notes).trim());
      lines.push("");
    }

    lines.push(
      isEn ? "Contact: moyuziya@163.com | RedNote: 495286617" :
      isKo ? "연락처: moyuziya@163.com | 샤오홍슈: 495286617" :
      isJa ? "連絡先：moyuziya@163.com ｜ RED ID：495286617" :
      isHant ? "聯絡方式：moyuziya@163.com ｜ 小紅書：495286617" :
      "联系方式：moyuziya@163.com ｜ 小红书号：495286617"
    );
    lines.push("");
    lines.push(getI18nText("disclaimer_text", lang, PUBLIC_SSOT.disclaimer));

    return lines.join("\n");
  }

  ROOT.Core = {
    DEEPSEEK_FLASH_RATES: DEEPSEEK_FLASH_RATES,
    calcTokenCostRMB: calcTokenCostRMB,
    calcScenarioEconomics: calcScenarioEconomics,
    inferVolumePeriod: inferVolumePeriod,
    computeCartPricing: computeCartPricing,
    fmtRmbExact: fmtRmbExact,
    getAllModules: getAllModules,
    getModuleById: getModuleById,
    getFamilies: getFamilies,
    getBundles: getBundles,
    getDisclaimer: getDisclaimer,
    getFeaturedIds: getFeaturedIds,
    getVersion: getVersion,
    getLocalizedModule: getLocalizedModule,
    getLocalizedUnit: getLocalizedUnit,
    buildProposalText: buildProposalText
  };
})(typeof window !== "undefined" ? window : globalThis);

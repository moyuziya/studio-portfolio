(function (root) {
  "use strict";

  root.YumoSolutions = root.YumoSolutions || {};

  var SCENARIOS_A = {
    M01: {
      id: "M01",
      stage_type: "finance-xray",
      featured: true,
      en_name: "AP & Expense AI Audit Gatekeeper",
      en_tagline: "OCR scans contracts, invoices & ledgers to block expired deals and mismatched payees.",
      hook_badge: "12.8 万对公打款 · 3 重雷点秒级截停",
      case_title: "华东精密制造 · ¥128,000 CNC 主轴尾款对公支付穿透智审",
      human_touch_summary: "仅发起人提交单据与财务终审复核 2 处动作，附件穿透、跨单核对与风险退回全自动闭环",
      accuracy_proof: "穿透 26 页扫描合同 + 发票 + 历年付款台账 · 拦截过期 14 天合同、收款户名不符及 ¥64,000 超付风险",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 65,
        min_daily_volume: 10,
        max_daily_volume: 400,
        manual_minutes_per_run: 16,
        ai_seconds_per_run: 9,
        hourly_labor_rmb: 92,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 186000
      },
      stage_data: {
        app_title: "对公支付与费用报销智能审批台 · 附件穿透核验",
        doc_id: "PAY-2026-1230-418",
        header_pills: ["申请打款 ¥128,000", "合同总额 ¥320,000", "附件 5 份 / 26 页扫描件", "付款类型：设备尾款"],
        rows: [
          { id: "R1", col1: "采购合同 #CT-2026-0814", col2: "扫描件第11页有效期至 2026-12-16（已过期 14 天）", col3: "合同过期", status: "block", amount: "红灯拦截" },
          { id: "R2", col1: "收款银行户名核验", col2: "申请户名「宏鑫机电经营部」≠ 合同乙方「宏鑫精密机电有限公司」", col3: "户名不符", status: "block", amount: "冻结 ¥128,000" },
          { id: "R3", col1: "累计付款比例穿透", col2: "历史已付 ¥256,000(80%) + 本笔 ¥128,000(40%) = 120%", col3: "超付预警", status: "block", amount: "超付 ¥64,000" },
          { id: "R4", col1: "增值税专票 #26310948", col2: "税额/税号校验一致，开票方与合同乙方名称一致", col3: "票面合规", status: "pass", amount: "¥128,000" },
          { id: "R5", col1: "设备验收入库单 #IN-8823", col2: "车间主管已签字，主轴编号 SN-9042 一致", col3: "验收齐全", status: "pass", amount: "已入库" },
          { id: "R6", col1: "双签章完整性检测", col2: "合同第12页甲方骑缝章清晰，乙方公章缺失", col3: "待补盖章", status: "warn", amount: "需补件" }
        ],
        highlight_box: {
          title: "对公资金打款前穿透命中（人工翻 26 页极易漏看）",
          before_label: "人工肉眼审单",
          before_text: "财务逐页打开 5 份模糊扫描 PDF 比对合同期、户名与历史台账，平均 16 分钟/单，月底赶款时极易放行过期或串户付款。",
          after_label: "AI 双轨穿透核验",
          after_text: "先用 0-Token SQL 锁死历史付款 80% 与户名哈希不符，再用 DeepSeek-Flash 读取第 11 页有效期与骑缝章，9 秒精准冻结风险打款。"
        },
        verdict_banner: "已冻结 ¥128,000 对公付款 · 生成带页码截图证据的退回通知卡并抄送财务经理"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3600,
          actor: "human",
          engine: "human_trigger",
          title: "采购员提交对公尾款申请单（唯一前置人工动作）",
          subtitle: "上传扫描合同、专票、验收入库单与银行账户信息，此后 AI 自动接管穿透初审。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] webhook.ap_submit doc_id=PAY-2026-1230-418 amount=128000.00",
            "[FILES] received 5 attachments (contract_26p.pdf, vat_inv.pdf, grn.jpg)",
            "[ROUTE] handoff_to_pipeline(mode=dual_track, auto_freeze_enabled=true)"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 硬规则先查历史付款台账与收款户名",
          subtitle: "毫秒级 SQL 联合查询合同累计已付金额与主数据账户哈希，不花 1 分钱 Token。",
          visual_effect: "query",
          highlight_rows: ["R2", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] SELECT SUM(paid_rmb) FROM ap_ledger WHERE contract_no='CT-2026-0814' -> 256000.00 (80.0%)",
            "[RULE] check_payee_exact_match('宏鑫机电经营部', '宏鑫精密机电有限公司') -> MISMATCH",
            "[RULE] check_invoice_tax_code('91320583MA2K****8X') -> PASS (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4400,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 穿透 26 页扫描合同正文与签章页",
          subtitle: "结合已缓存的《企业费用与对公支付审查手册》，抽取有效期、分期节点及盖章缺口。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R5", "R6"],
          tokens_hit: 18400,
          tokens_miss: 4850,
          tokens_out: 1120,
          trace_logs: [
            "[CACHE] policy_prefix_hit=18400 tok (费用报销手册 v4.2, ¥0.02/1M)",
            "[LLM] deepseek-flash extract_clauses(page=11..12, grn=IN-8823)",
            "[PARSE] contract_expiry='2026-12-16' expired_days=14 seller_seal=MISSING",
            "[JSON] risk_score=96/100 evidence_refs=['contract_26p.pdf#p11','ap_ledger#902']"
          ]
        },
        {
          t_label: "00:13",
          duration_ms: 4800,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：三重致命红线同时命中并冻结打款",
          subtitle: "合同过期 + 收款户名串户 + 累计超付 20%，确定性闸门 100% 拦死资金流出。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3", "R6"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截 ¥128,000 串户超付高危打款",
          catch_detail: "同时揪出：① 合同 #CT-2026-0814 已过期 14 天且缺乙方公章；② 收款户名「宏鑫机电经营部」与合同主体不符；③ 叠加历史已付 80% 将超付 ¥64,000，已即时冻结划转。",
          catch_banner: "3 重红线命中 · 已冻结 ¥128,000 对公付款并锁定证据页码",
          trace_logs: [
            "[GUARD] cross_verify(sql_flags=2, llm_flags=2) -> consensus=CRITICAL_BLOCK",
            "[INTERCEPT] lock_payment(doc_id=PAY-2026-1230-418, reason='EXPIRED+PAYEE+OVERPAY')",
            "[AUDIT] source_grounded_check: all 3 violations linked to raw PDF/DB row"
          ]
        },
        {
          t_label: "00:18",
          duration_ms: 3800,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动回写财务台账并私聊申请人补正三项凭证",
          subtitle: "无需财务手工打字截图，退回卡片自动附带合同第 11 页高亮与历次付款流水。",
          visual_effect: "dispatch",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] send_card(to=applicant, cc=finance_mgr, actions=['补传续签合同','核正户名'])",
            "[ERP] write_audit_status(doc_id=PAY-2026-1230-418, status='BLOCKED_BY_AI')"
          ]
        },
        {
          t_label: "00:22",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "风险归档入库，同步推送财务总监终审简报",
          subtitle: "全流程 9 秒完成穿透，财务经理仅需 5 秒确认红灯结论即可关闭风险敞口。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[ARCHIVE] save_evidence_bundle(sha256='9f2a...4c11', retention='10y')",
            "[DONE] status=INTERCEPTED saved_exposure=128000.00 total_elapsed=9.1s"
          ]
        }
      ]
    },

    M02: {
      id: "M02",
      stage_type: "finance-xray",
      featured: true,
      en_name: "Travel, Mileage & Receipt Pre-Check Gatekeeper",
      en_tagline: "Cross-checks route mileage, tolls, split invoices and chases missing originals automatically.",
      hook_badge: "里程虚报 + 连号拆票 · 缺件自动追问补件",
      case_title: "蓝电光伏组件 · 区域销售华东出差里程/过路费与发票原件预检",
      human_touch_summary: "仅员工提交单据并在 IM 回复缺件照片，其余里程校验、连号预警与复核放行全自动",
      accuracy_proof: "拦截 174 km 虚报里程、非出差日过路费与连号拆票 · 缺件自动私聊追问 1 次闭环",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 110,
        min_daily_volume: 15,
        max_daily_volume: 600,
        manual_minutes_per_run: 11,
        ai_seconds_per_run: 6,
        hourly_labor_rmb: 82,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 142000
      },
      stage_data: {
        app_title: "外勤差旅与里程油补预检大厅 · 票据原件闭环",
        doc_id: "TRV-2026-1229-774",
        header_pills: ["申报总额 ¥2,486", "出差城市：苏州→常州→无锡", "票据附件 7 张", "标准 ¥1.2/km"],
        rows: [
          { id: "R1", col1: "超额里程核减（苏州-常州-无锡）", col2: "申报 486 km (¥583.2) vs 路网基准 312 km (¥374.4)，偏差 +55.8%", col3: "虚报里程", status: "block", amount: "核减 ¥208.8" },
          { id: "R2", col1: "ETC 过路费票 #88102", col2: "通行时间 12-26(周六) 杭州南收费站，偏离审批出差日程", col3: "非出差日", status: "block", amount: "剔除 ¥145" },
          { id: "R3", col1: "住宿发票 #041291 / #041292", col2: "同店同日连号拆分开票 ¥480 + ¥460，疑规避单晚 ¥500 上限", col3: "连号拆票", status: "warn", amount: "核查 ¥940" },
          { id: "R4", col1: "高铁电子客票校验", col2: "G7124 实名行程与出差审批单完全匹配", col3: "校验通过", status: "pass", amount: "¥158" },
          { id: "R5", col1: "市内打车行程单原件", col2: "仅传发票缺行程明细单（已触发 IM 自动追问补件）", col3: "待补原件", status: "warn", amount: "¥119.8" },
          { id: "R6", col1: "出差津贴标准折算", col2: "3 天 × ¥180/天 = ¥540，符合华东区域标准", col3: "合规通过", status: "pass", amount: "¥540" },
          { id: "R7", col1: "合规里程油补基准（2 张加油票）", col2: "路网往返基准 312 km × ¥1.2/km = ¥374.40（余 174 km 见 R1 核减）", col3: "合规通过", status: "pass", amount: "¥374.4" }
        ],
        highlight_box: {
          title: "里程偏差与连号拆票穿透（传统抽查漏网率超 60%）",
          before_label: "财务手工核销",
          before_text: "每天上百张外勤油补/ETC 单据，财务不可能逐一打开地图核里程、翻发票号查连号，缺件还要反复加微信催促。",
          after_label: "AI 自动校验 + 追问补件",
          after_text: "路网里程偏差 >15%、非审批日期 ETC 票、连号拆票一秒标红，缺行程单自动私聊员工补传并复核闭环。"
        },
        verdict_banner: "已核减违规 ¥353.8 + 挂起拆票/缺件 ¥1,059.8 · 合规 ¥1,072.4 先行就绪（合计对平 ¥2,486.0）"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3500,
          actor: "human",
          engine: "human_trigger",
          title: "外勤销售上传差旅报销与 7 张票据照片",
          subtitle: "提交苏州→常州→无锡 3 天里程油补、ETC 与住宿票据，触发预检工作流。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] expense.travel_submitted id=TRV-2026-1229-774 claim=2486.00",
            "[PARSE] extracted 7 attachments (2 hotel, 1 etc, 1 rail, 1 taxi, 2 fuel)"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 路网里程与发票连号查重校验",
          subtitle: "调用基准距离表核验里程偏差，扫描发票代码连号与审批日程时间窗。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R4", "R6", "R7"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[GEO] route_matrix('苏州->常州->无锡->苏州') = 312.0 km (claimed 486 km, +55.8%, base_fuel=374.40, delta=174km/208.80)",
            "[RULE] etc_window_check(gate='杭州南', ts='2026-12-26') -> OUT_OF_TRIP",
            "[SQL] check_consecutive_invoice(no='041291..041292', vendor='同悦商务酒店') -> HIT"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4300,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 识别票面语义与拆票意图并判缺件",
          subtitle: "比对酒店水单明细与打车附件，确认连号拆票规避 ¥500/晚红线且缺失行程单。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 14200,
          tokens_miss: 3620,
          tokens_out: 860,
          trace_logs: [
            "[CACHE] travel_policy_hit=14200 tok (差旅油补规范 v3.8)",
            "[LLM] deepseek-flash audit_receipts(hotel_split=true, taxi_itinerary=MISSING)",
            "[VERDICT] split_risk=HIGH missing_docs=['网约车行程明细单'] tone=polite_im"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：虚报里程、错日 ETC 与连号拆票齐拦",
          subtitle: "单笔拦回 ¥353.8 明确违规金额，并对 ¥940 连号住宿票挂起人工重点复核。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦下 174km 虚报里程 + 周六私车 ETC 票",
          catch_detail: "路线比对实测虚报 174 km（虚增油补 ¥208.8），同时检出周六「杭州南」非出差日过路费 ¥145 及同店连号拆票 ¥480+¥460 规避 ¥500 房标上限。",
          catch_banner: "核减 ¥353.8 + 连号拆票挂起复核 · 杜绝外勤套利漏洞",
          trace_logs: [
            "[GUARD] deduct_amount=353.80 (mileage=208.80 + etc=145.00)",
            "[FLAG] escalate_split_invoice(amount=940.00, limit=500.00)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 4000,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动私聊员工追问补交打车行程原件与拆票说明",
          subtitle: "生成友好话术卡片直达企微/飞书，员工回复图片后 AI 自动重跑复核无需打扰财务。",
          visual_effect: "dispatch",
          highlight_rows: ["R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] send_chase_card(user='周维安', ask=['补传打车行程单','说明同日两张酒店票'])",
            "[WAIT] state=PENDING_SUPPLEMENT ttl=48h auto_remind=true"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "合规明细先行标记就绪，异常项打包移交财务复核",
          subtitle: "合规油补 ¥374.4、高铁票 ¥158 与津贴 ¥540（共 ¥1,072.4）已预核通过，异常与缺件 ¥1,413.6 待复核（合计对平 ¥2,486.00）。",
          visual_effect: "close",
          highlight_rows: ["R4", "R6", "R7"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[ERP] partial_precheck_pass(valid=1072.40, withheld=1413.60, total=2486.00)",
            "[DONE] auto_loop_ready=true elapsed=6.2s"
          ]
        }
      ]
    },

    M03: {
      id: "M03",
      stage_type: "finance-xray",
      featured: false,
      en_name: "Universal Approval Pre-Check Rule Engine",
      en_tagline: "Config-driven workflow auditor adapting to procurement, seal, capex & expense forms.",
      hook_badge: "一引擎管全公司审批 · 配置即上线",
      case_title: "鑫达工业阀门 · 模具采购与用印审批单通用智审拦截",
      human_touch_summary: "仅业务配置一次规则表与提交审批单，跨表校验与缺件留痕全自动执行",
      accuracy_proof: "通用 YAML/表格规则引擎 0.2s 拦下缺三家比价、冻结立项号与超份数用印申请",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 95,
        min_daily_volume: 15,
        max_daily_volume: 500,
        manual_minutes_per_run: 9,
        ai_seconds_per_run: 5,
        hourly_labor_rmb: 88,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 96000
      },
      stage_data: {
        app_title: "通用企业审批规则中枢 · 多单据模板引擎",
        doc_id: "SP-2026-1192-MOLD",
        header_pills: ["模板：紧急用印+采购", "涉及金额 ¥76,000", "规则集 18 条", "留痕审计开启"],
        rows: [
          { id: "R1", col1: "三家比价单强制规则", col2: "金额 ¥76,000 ≥ ¥50,000 阈值，仅上传 1 家报价单", col3: "缺少比价", status: "block", amount: "拦截打回" },
          { id: "R2", col1: "关联试制立项号校验", col2: "立项编号 #PJ-2026-073 状态为「已冻结待审计」", col3: "预算冻结", status: "block", amount: "禁止用印" },
          { id: "R3", col1: "用印份数与附件一致性", col2: "正文申请盖章 4 份，附件合同条款约定一式 2 份", col3: "份数冲突", status: "warn", amount: "风险提示" },
          { id: "R4", col1: "技术参数签批链", col2: "工艺总工赵志强已电子签核通过", col3: "节点齐全", status: "pass", amount: "已合规" },
          { id: "R5", col1: "供应商黑名单筛查", col2: "宏力精密模具不在内部风控限制名单中", col3: "核验通过", status: "pass", amount: "正常" }
        ],
        highlight_box: {
          title: "标准审批引擎复用价值（无需每种单据重开发）",
          before_label: "过去逐个写脚本",
          before_text: "采购、用印、立项、费用各自建流程机器人，字段一改就要找外包改代码，运维成本高昂。",
          after_label: "配置化规则 + Flash 证据抽检",
          after_text: "一张配置表切换任意表单校验逻辑，0-Token 扫字段，Flash 核正文与附件差异并完整留痕。"
        },
        verdict_banner: "已拦截未比价且立项冻结的 ¥76,000 用印申请 · 审批链零脏单流入法务与行政"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "业务提交紧急模具采购与用印合并审批单",
          subtitle: "上传模具采购说明与单家报价附件，引擎按表单类型自动挂载对应规则包。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] workflow.trigger form='seal_procurement_v2' doc=SP-2026-1192-MOLD",
            "[CONFIG] loaded 18 rules from template_registry('制造用印采购标准版')"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 校验金额阈值、立项状态与黑名单",
          subtitle: "即时联动项目管理表与供应商限制库，秒级识别冻结项目号与缺失报价数量。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[RULE] amt=76000 >= 50000 => require_quotes>=3, found=1 -> FAIL",
            "[SQL] SELECT status FROM project_budget WHERE code='PJ-2026-073' -> 'FROZEN'",
            "[SQL] vendor_blacklist_check('宏力精密模具') -> CLEAR"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 核对审批正文与附件用印份数差异",
          subtitle: "读取非结构化 PDF 末页签署条款，提取实际约定份数与工艺签核要点。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 11200,
          tokens_miss: 2480,
          tokens_out: 640,
          trace_logs: [
            "[CACHE] rulebook_prefix_hit=11200 tok",
            "[LLM] deepseek-flash compare(form_copies=4, pdf_clause_copies=2)",
            "[EVIDENCE] mismatch='正文申领4份，合同第14条仅一式2份'"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断冻结预算项目擅自用印",
          subtitle: "3 项缺口一次性打包呈现，杜绝「边用印边补比价」的内控穿仓漏洞。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截冻结立项号 ¥76,000 超额用印",
          catch_detail: "同时命中：满 ¥5 万缺两家比价单、关联立项 #PJ-2026-073 已冻结、申领 4 份印章超合同约定 2 份，已自动挡在印章管理员前。",
          catch_banner: "3 项合规缺口一次拦清 · 拒绝事后补单",
          trace_logs: [
            "[GUARD] assert_all_blocking_rules_passed -> FALSE (2 block, 1 warn)",
            "[INTERCEPT] pause_seal_dispatch(doc=SP-2026-1192-MOLD)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "退回并生成标准化缺件清单与补齐指引",
          subtitle: "申请人可直接点击补传比价单或切换有效立项号，减少群内反复拉齐。",
          visual_effect: "dispatch",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] push_checklist(to='孙嘉诚', missing=['2份比价单','有效立项号','核正份数'])"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "写入全流程审批留痕审计表，备迎内审抽查",
          subtitle: "每条规则命中结果、证据句段与时间戳自动落盘，可按部门按月导出合规率。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[AUDIT] append_trace(engine='universal_v2', rule_hits=3, elapsed=5.1s)"
          ]
        }
      ]
    },

    M04: {
      id: "M04",
      stage_type: "finance-xray",
      featured: false,
      en_name: "Small-Claim Auto-Approval Engine",
      en_tagline: "Auto-approves 100% compliant sub-¥500 claims while trapping split & sensitive items.",
      hook_badge: "141 笔秒批省手 · 7 笔套利单精准截留",
      case_title: "极光智能穿戴 · 148 笔 ¥500 以下小额报销自动放行与拦截",
      human_touch_summary: "管理者手机零逐笔点击，仅审阅系统筛出的 7 笔红灯疑似套利单",
      accuracy_proof: "95.3% 合规小额单 0 人工秒放行 · 100% 拦下拆分规避阈值与敏感礼品卡报销",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 148,
        min_daily_volume: 30,
        max_daily_volume: 800,
        manual_minutes_per_run: 3.5,
        ai_seconds_per_run: 2.5,
        hourly_labor_rmb: 115,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 74000
      },
      stage_data: {
        app_title: "小额合规报销无人放行控制台 · 阈值 ¥500",
        doc_id: "AUTO-2026-1230-B04",
        header_pills: ["今日批次 148 笔", "自动放行 141 笔", "拦截转人工 7 笔", "总金额 ¥34,620"],
        rows: [
          { id: "R1", col1: "连号拆单规避阈值（2 笔）", col2: "同日同商户两张 ¥480 餐饮票（合计 ¥960 > ¥500 红线）", col3: "疑似拆单", status: "block", amount: "拦截 ¥960" },
          { id: "R2", col1: "跨财年陈旧票据（1 笔）", col2: "2025-11 开具办公耗材票，超 180 天报销截止期", col3: "跨年超期", status: "block", amount: "拦截 ¥392" },
          { id: "R3", col1: "敏感科目关键词（4 笔）", col2: "明细含「商超购物卡/预付提货券」伪装成办公用品", col3: "敏感科目", status: "block", amount: "拦截 ¥1,780" },
          { id: "R4", col1: "常规打车/文具/快递小额单", col2: "白名单类目、验真通过、近30天无重复发票号", col3: "自动放行", status: "pass", amount: "¥31,488" },
          { id: "R5", col1: "管理者日审耗时对比", col2: "从逐笔点击 148 次（约 52 分钟）压降至仅审 7 笔（2 分钟）", col3: "释放精力", status: "info", amount: "省 96%" }
        ],
        highlight_box: {
          title: "为什么敢给小额单开自动放行？",
          before_label: "人工机械点同意",
          before_text: "老板和总监每天在手机连点上百笔几百元小额单，手麻眼花反而放过了真正藏在里面的拆单和礼品卡。",
          after_label: "红线硬拦截 + 白名单放行",
          after_text: "只对完全合规的白名单小额单秒放，凡踩拆单、跨年、敏感词立即弹出红灯交人工，每笔自动生成审计摘要。"
        },
        verdict_banner: "141 笔合规单自动放行入账 · 7 笔疑似套利单 ¥3,132 已全数截留待复核"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3500,
          actor: "human",
          engine: "human_trigger",
          title: "财务设定放行阈值 ¥500 与敏感白名单规则",
          subtitle: "员工日常批次单据涌入队列，系统无需老板在手机端逐笔点开附件。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[BATCH] ingested 148 small claims total=34620.00 threshold<=500.00",
            "[POLICY] blacklist_keywords=['购物卡','提货券','预付卡','高档烟酒']"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 批查跨年票据、同店同日拆单与重复票号",
          subtitle: "0.09 秒扫完 148 笔结构化字段，即时锁定 2 笔拆单合并 ¥960 与 1 笔跨年票。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] GROUP BY employee_id, vendor, inv_date HAVING SUM(amt)>500 -> 1 pair (960.00)",
            "[RULE] invoice_age_days=408 > 180 -> BLOCK (392.00)",
            "[PASS] 141 claims verified unique, in-year, whitelist category (¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 语义识别模糊备注中的隐性敏感品",
          subtitle: "穿透「会议伴手礼/客户耗材」等擦边写法，精准揪出 4 笔商超预付卡发票明细。",
          visual_effect: "flash_think",
          highlight_rows: ["R3"],
          tokens_hit: 9800,
          tokens_miss: 2150,
          tokens_out: 580,
          trace_logs: [
            "[CACHE] sensitive_item_taxonomy_hit=9800 tok",
            "[LLM] deepseek-flash scan_line_items(ambiguous=19) -> 4 gift_card hits",
            "[ITEMS] total_sensitive=1780.00 confidence=0.98"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：7 笔违规小额单 ¥3,132 强转人工",
          subtitle: "拆单 + 跨年旧票 + 预付卡无一漏网，同时 141 笔零风险单进入放行通道。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拆穿 4 笔伪装成办公用品的购物卡",
          catch_detail: "同日同店两张 ¥480 餐饮票被合并识别为拆单规避 ¥500 阈值，另截留 1 笔 408 天旧票及 4 笔写着「办公耗材」实为预付卡的票据 ¥1,780。",
          catch_banner: "7 笔红灯拦截 ¥3,132 · 141 笔合规单放心秒批",
          trace_logs: [
            "[INTERCEPT] hold_for_human(count=7, amount=3132.00)",
            "[RELEASE] auto_approve(count=141, amount=31488.00)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送每日审单汇总卡片至管理者 IM",
          subtitle: "汇总 141 笔放行明细链接与 7 笔风险证据，管理者只需处理真正有问题的 5%。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] send_daily_digest(approved=141, held=7, boss_time_saved='50 min/day')",
            "[AUDIT] ledger_exported=true"
          ]
        }
      ]
    },

    M05: {
      id: "M05",
      stage_type: "qa-loop",
      featured: false,
      en_name: "7×24 Self-Learning Policy Q&A Bot",
      en_tagline: "Answers HR/finance questions with citations and learns daily from human replies.",
      hook_badge: "越用越聪明 · 每日复盘防旧规误导",
      case_title: "锐声声学科技 · 财务/HR 制度群 7×24 自进化答疑与旧规拦截",
      human_touch_summary: "仅财务人员在复杂例外时亲回 1 句，夜间自学习引擎自动提炼规则回写知识库",
      accuracy_proof: "拦截 1 条已废止的旧版海外补贴误答口径 · 每日沉淀新规则使重复人工答疑下降 82%",
      baseline: {
        volume_unit: "问/天",
        default_daily_volume: 130,
        min_daily_volume: 20,
        max_daily_volume: 800,
        manual_minutes_per_run: 5,
        ai_seconds_per_run: 3,
        hourly_labor_rmb: 80,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 52000
      },
      stage_data: {
        app_title: "企业财务与制度 7×24 答疑群 · 双向自学习闭环",
        doc_id: "QA-LOOP-2026-1230",
        header_pills: ["今日自动解答 121 条", "规则库 342 条", "旧规冲突拦截 1 次", "待沉淀新规则 3 条"],
        rows: [
          { id: "R1", col1: "员工提问：海外展会补贴", col2: "「去德国慕尼黑展 5 天，能同时领国内出差津贴吗？」", col3: "新口径问询", status: "info", amount: "待核口径" },
          { id: "R2", col1: "冲突校验拦截旧版答案", col2: "检索到 2024 旧制度「可叠加」与 2026-09 修订版「禁止双领」冲突", col3: "防误答拦截", status: "block", amount: "已拦截旧规" },
          { id: "R3", col1: "财务经理群内亲回确认", col2: "「统一按海外 €65/天执行，禁止与国内 ¥180/天叠加」", col3: "权威确认", status: "pass", amount: "人工1句" },
          { id: "R4", col1: "夜间自学习规则提炼", col2: "自动生成 RULE-QA-2026-084 并标记废止 2024-03 旧条目", col3: "知识进化", status: "pass", amount: "已回写库" },
          { id: "R5", col1: "高频发票抬头常规咨询", col2: "命中 0-Token 精确 FAQ 模板，0.1s 附开票二维码直回", col3: "秒级直答", status: "pass", amount: "¥0.0000" }
        ],
        highlight_box: {
          title: "普通问答机器人 vs 双向自进化规则闭环",
          before_label: "普通静态机器人",
          before_text: "制度改版后旧 PDF 还留在知识库里，员工照着错误回答报销被退单骂娘，客服每天答 100 次同一句话。",
          after_label: "自进化 + 冲突防错闸门",
          after_text: "回答前自动核查条款生效日期防误答；每晚复盘财务亲回记录，提炼新规则审核入库，越用越准。"
        },
        verdict_banner: "已拦截 1 次旧制度误导回复 · 夜间成功提炼并激活新规则 #RULE-QA-2026-084"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "员工在财务答疑群提问海外参展补贴能否叠加",
          subtitle: "问题同时涉及出差标准与 2026 新修订报销细则，极易因旧文档引发误报。",
          visual_effect: "intake",
          highlight_rows: ["R1"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] msg.received channel='财务答疑群' from='梁诗琪'",
            "[QUERY] '去德国慕尼黑展5天，海外补贴和国内出差津贴能叠加领吗？'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 精确 FAQ 分流与条款版本号扫描",
          subtitle: "常规抬头问题毫秒级直答；本问检测到两份不同年份的津贴文件，触发深度核查。",
          visual_effect: "query",
          highlight_rows: ["R5", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[FAQ] exact_match_rate=84% (common tax_id queries answered at ¥0.0000)",
            "[RULE] version_conflict_detected: ['差旅细则_2024_03', '海外补贴补充_2026_09']"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 比对两版条款语义冲突并拟答复草稿",
          subtitle: "精准识别 2024 旧版允许折半叠加，2026 新版已明确「禁止双领」，标出效力差。",
          visual_effect: "flash_think",
          highlight_rows: ["R2"],
          tokens_hit: 12600,
          tokens_miss: 1840,
          tokens_out: 520,
          trace_logs: [
            "[CACHE] hr_fin_policy_hit=12600 tok",
            "[LLM] deepseek-flash semantic_diff(doc_2024, doc_2026) -> CONTRADICTION",
            "[DRAFT] hold_auto_reply=true cite='2026-09 补充规定 第4.2条'"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断旧制度口径外发误导全员",
          subtitle: "拒绝强行编造确定答案，第一时间静音旧条目并 @财务经理 1 句定音。",
          visual_effect: "intercept",
          highlight_rows: ["R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截已废止旧版补贴双领误答",
          catch_detail: "若套用普通 RAG 极易引用 2024 旧文件回答「可叠加」，诱发全团错误报销；本系统识别版本冲突后立即拦截并转财务经理复核。",
          catch_banner: "旧口径冲突拦截成功 · 防旧规误导外发",
          trace_logs: [
            "[INTERCEPT] suppress_outdated_citation(doc='差旅细则_2024_03')",
            "[ESCALATE] ping_owner('@财务经理林思琪', options=['按2026新版禁止双领'])"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3800,
          actor: "ai_action",
          engine: "auto_action",
          title: "夜间定时复盘人工回复，提炼结构化新规则",
          subtitle: "每晚 22:00 自动消化白天人工亲回记录，废弃过期条目并生成待审规则卡。",
          visual_effect: "dispatch",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CRON] nightly_learn_job(scanned_human_replies=14, extracted_rules=3)",
            "[WRITE] upsert RULE-QA-2026-084 deprecate=RULE-QA-2024-019"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "规则入库生效，次日起同类提问 100% 秒级精准答复",
          subtitle: "彻底终结「机器人答错永远错、财务天天当复读机」的运维死结。",
          visual_effect: "close",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[INDEX] knowledge_version='2026-12-30.r2' active_rules=342",
            "[DONE] repeat_human_qa_reduction=82%"
          ]
        }
      ]
    },

    M06: {
      id: "M06",
      stage_type: "finance-xray",
      featured: true,
      en_name: "Team-Building & Benefits Quota Gatekeeper",
      en_tagline: "0.18s 6-month ledger X-ray catching duplicate claims, departed staff & cap overruns.",
      hook_badge: "人眼根本查不过来 · 跨月全量穿透核查",
      case_title: "振华五金建材 · 12 人部门团建费 ¥1,860 报销单穿透核销",
      human_touch_summary: "员工提交单据后全流程 0 人工打开附件，0.4 秒完成核销拦截并附单号证据退回",
      accuracy_proof: "0.18s 穿透 6 个月全员台账 · 拦截跨单重复申领 ¥150 + 离职冒领 ¥150 + 人均超标 ¥60",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 45,
        min_daily_volume: 5,
        max_daily_volume: 300,
        manual_minutes_per_run: 14,
        ai_seconds_per_run: 8,
        hourly_labor_rmb: 85,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 84000
      },
      stage_data: {
        app_title: "企业费用与福利核销大厅 · 6个月全员台账穿透",
        doc_id: "TB-2026-1230-089",
        header_pills: ["申报金额 ¥1,860", "申报名单 12 人", "月度标准 ¥150/人", "穿透周期：近 6 个月"],
        rows: [
          { id: "R1", col1: "张明远 · 装配一组", col2: "在职 · 本月12日跨部门联谊单 #TB-2026-0419 已领 ¥150", col3: "重复申领", status: "block", amount: "拦截 ¥150" },
          { id: "R2", col1: "李浩然 · 质检班", col2: "已于本月05日办理离职（HR 花名册实时同步）", col3: "离职冒领", status: "block", amount: "拦截 ¥150" },
          { id: "R3", col1: "人均超额差值", col2: "10 名合规员工实核上限 ¥1,500 vs 申报总额 ¥1,860", col3: "超标红线", status: "block", amount: "核减 ¥60" },
          { id: "R4", col1: "陈雨桐等 10 人", col2: "在职状态正常 · 近 6 个月跨单查重无重复领取", col3: "合规通过", status: "pass", amount: "核准 ¥1,500" },
          { id: "R5", col1: "餐饮电子普票 #7742081", col2: "税号抬头正确、开票日期在当月有效核销窗口内", col3: "发票合规", status: "pass", amount: "验真通过" },
          { id: "R6", col1: "汇总核减结果", col2: "原始申报 ¥1,860 → AI 溯源防幻觉核准 ¥1,500", col3: "总计核减", status: "warn", amount: "拦下 ¥360" }
        ],
        highlight_box: {
          title: "历史台账穿透命中（人眼最容易漏审的重灾区）",
          before_label: "人工肉眼翻查",
          before_text: "财务拿到 12 人合影签到表，需逐个搜索过去 6 个月跨部门联谊单和 HR 离职表，单笔耗 14 分钟仍漏审重领与离职挂名。",
          after_label: "AI 0.18s 全员 SQL 穿透",
          after_text: "联合索引瞬间定位 #TB-2026-0419 重复领用人张明远、12-05 离职李浩然与 ¥60 超额差值，溯源防幻觉附单号证据直接退回补正。"
        },
        verdict_banner: "已精准拦截 ¥360 违规申领（含重复报销+离职冒领+超标）· 已带单号证据私聊申请人核正"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3600,
          actor: "human",
          engine: "human_trigger",
          title: "部门行政提交 12 人团建报销单 ¥1,860（唯一人工）",
          subtitle: "上传手写签到名单照片与餐饮发票，此后财务无需打开任何附件翻查花名册。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] webhook.received claim_id=TB-2026-1230-089 amount=1860.00 headcount=12",
            "[FILES] sign_sheet_photo.jpg + catering_invoice_7742081.pdf"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 识别签到表手写人名与票面摘要",
          subtitle: "精准转录 12 位手写参会员工姓名与部门映射，核验发票抬头及开票日期合规性。",
          visual_effect: "flash_think",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 11800,
          tokens_miss: 2340,
          tokens_out: 680,
          trace_logs: [
            "[CACHE] benefits_policy_hit=11800 tok (团建福利标准 v2.9: ¥150/人·月)",
            "[LLM] deepseek-flash ocr_extract(sign_sheet) -> 12 names parsed (conf=0.994)",
            "[INVOICE] #7742081 tax_id_ok=true date='2026-12-28' amt=1860.00"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4300,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 0.18s 穿透 6 个月全员台账与 HR 离职表",
          subtitle: "跨部门联谊单联合去重 + 在职状态实时校验，确定性 SQL 查询零 Token 消耗。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] 0.18s scanned 4,820 ledger rows (2026-07..2026-12)",
            "[HIT] 张明远 -> duplicate in cross-dept claim #TB-2026-0419 (2026-12-12, ¥150)",
            "[HIT] 李浩然 -> hr_roster.status='TERMINATED' effective='2026-12-05' (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 5000,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：重领 + 离职冒领 + 超标连环拦死",
          subtitle: "12 人剔除 2 人违规后实核 10 人 × ¥150 = ¥1,500，总计溯源防幻觉核减 ¥360。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3", "R6"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "0.18s 拦死跨单重领 + 离职员工冒领",
          catch_detail: "穿透 6 个月台账命中：① 张明远已在 12-12 联谊单 #TB-2026-0419 领过 ¥150；② 李浩然已于 12-05 离职；③ 扣除后超额 ¥60，合计核减 ¥360，证据精确到单号与日期。",
          catch_banner: "申报 ¥1,860 → 核准 ¥1,500 · 精准拦死 ¥360 冒领超标",
          trace_logs: [
            "[GUARD] eligible_count=10 unit_cap=150.00 approved_cap=1500.00",
            "[INTERCEPT] block_variance=360.00 (dup=150 + departed=150 + overcap=60)",
            "[EVIDENCE] source_grounded=VERIFIED refs=['#TB-2026-0419','HR-TERM-1205']"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3800,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动生成带单号证据的退回卡片并私聊申请人",
          subtitle: "附 #TB-2026-0419 单号链接与离职日期提示，申请人一键确认按 ¥1,500 重新入账。",
          visual_effect: "dispatch",
          highlight_rows: ["R1", "R2", "R6"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] send_evidence_card(to='部门行政', approved=1500, deducted=360)",
            "[ROUTE] action_button=['确认核准¥1500','申诉补充名单']"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "额度台账实时扣减锁定，杜绝同月二次重领",
          subtitle: "10 名合规员工本月额度同步标记已使用，下次任何跨部门拼单提交自动秒拦。",
          visual_effect: "close",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[LEDGER] mark_quota_used(month='2026-12', count=10, amount=1500.00)",
            "[DONE] human_review_required=false saved_rmb=360.00"
          ]
        }
      ]
    },

    M07: {
      id: "M07",
      stage_type: "ledger-payroll",
      featured: false,
      en_name: "Express Monthly Bill Splitter & Auditor",
      en_tagline: "Splits 1,400+ courier rows by department in seconds and traps private/overpriced parcels.",
      hook_badge: "1,426 条月结账单 · 0.24 秒一键分摊",
      case_title: "宏远紧固件 · 顺丰月结 1,426 条账单秒级分摊与私件稽核",
      human_touch_summary: "行政仅拖入月结 Excel，归属分摊、高价异常抓捕与财务报表导出全自动",
      accuracy_proof: "0.24s 拆分 11 个部门分摊表 · 精准揪出 3 笔深夜寄往住宅私件及 ¥418 航空急件错计费",
      baseline: {
        volume_unit: "百条/月",
        default_daily_volume: 14,
        min_daily_volume: 2,
        max_daily_volume: 80,
        manual_minutes_per_run: 86,
        ai_seconds_per_run: 4,
        hourly_labor_rmb: 82,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 48000
      },
      stage_data: {
        app_title: "快递月结账单智能分摊与稽核中心 · T+0 导出",
        doc_id: "EXP-2026-12-SF1426",
        header_pills: ["账单总数 1,426 票", "月结总额 ¥38,940", "归属部门 11 个", "自动识别率 98.7%"],
        rows: [
          { id: "R1", col1: "运单 SF168920441 · 23:14 寄出", col2: "备注「模具样品」但收件为住宅小区且为服饰品类关键词", col3: "疑似私件", status: "block", amount: "拦出 ¥186" },
          { id: "R2", col1: "运单 SF168945112 · 同城重货", col2: "合同协议折后价 ¥112 vs 账单实际计收航空急件 ¥418", col3: "计费错溢", status: "block", amount: "追回 ¥306" },
          { id: "R3", col1: "销售部 / 外贸部寄件汇总", col2: "按寄件人工号 + 客户关键词自动归属 612 票", col3: "分摊完成", status: "pass", amount: "¥17,420" },
          { id: "R4", col1: "研发 / 模具车间寄件汇总", col2: "自动匹配试制项目号并生成成本中心科目", col3: "分摊完成", status: "pass", amount: "¥12,890" },
          { id: "R5", col1: "2 笔模糊简称寄件人", col2: "仅写昵称「小陈」无工号，经上下文推测待确认", col3: "人工确认", status: "warn", amount: "¥76" }
        ],
        highlight_box: {
          title: "行政苦熬 2–3 天 Excel → 10 秒完成并多追回错账",
          before_label: "人工拆表痛点",
          before_text: "每月上千行快递明细靠 VLOOKUP 手动匹配寄件人与备注，根本没精力核对夜间私件和承运商错算协议价。",
          after_label: "核心规则引擎 + Flash 语义归属",
          after_text: "关键词与花名册秒级拆分 98.7%，异常高价自动对照协议运价本，一键生成可直接导入用友/金蝶的分摊凭证表。"
        },
        verdict_banner: "1,426 条账单秒级完成 11 部门分摊 · 抓出疑似私件与协议错计 ¥492 并一键导出"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "行政拖入本月顺丰月结 Excel 账单（1,426 行）",
          subtitle: "仅需上传原始对账文件，无需手工增删列或查表匹配寄件人部门。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[UPLOAD] file='SF_202612_statement.xlsx' rows=1426 total_rmb=38940.00",
            "[CONFIG] loaded dept_keywords=118 employee_roster=264 rate_card='SF_2026'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 毫秒级归属分摊并比对协议运价本",
          subtitle: "按寄件人工号、电话与客户关键词秒分 1,408 票，自动扫描深夜单与超协议价单。",
          visual_effect: "query",
          highlight_rows: ["R2", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SPLIT] 0.24s matched 1408/1426 rows (98.7%) across 11 cost centers",
            "[RATE] SF168945112 billed=418.00 vs contract_rate=112.00 (overcharge +306.00)",
            "[FLAG] after_hours_residential_hits=3 (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 判别异常托寄物描述与模糊昵称",
          subtitle: "仅将剩余 18 条模糊记录送入模型推理，甄别「伪装样品」私件与昵称归属。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R5"],
          tokens_hit: 8400,
          tokens_miss: 1920,
          tokens_out: 480,
          trace_logs: [
            "[CACHE] dept_rules_hit=8400 tok",
            "[LLM] deepseek-flash classify_ambiguous(rows=18)",
            "[DETECT] SF168920441 addr='住宅小区' note='样品' item='私人物品' -> HIGH_RISK"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：揪出伪装私件与承运商多计费",
          subtitle: "单月追回 ¥306 协议错溢并拦截 3 笔疑似公账私寄，财务核对账目零尾差。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "抓出深夜私件 + ¥306 协议价多扣",
          catch_detail: "账单隐藏 23:14 寄往个人住宅的 ¥186 疑似私件，同时发现运单 SF168945112 未按协议折后价计费被多收 ¥306，人眼千行翻查几乎必漏。",
          catch_banner: "单月追回与拦出 ¥492 · 分摊账目零尾差",
          trace_logs: [
            "[INTERCEPT] flag_dispute(courier='SF', refund_target=306.00)",
            "[INTERCEPT] flag_private_audit(waybills=['SF168920441'], amount=186.00)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "校验借贷合计相等并生成标准财务分摊表",
          subtitle: "输出按部门汇总、项目明细、异常争议单 3 个 Sheet，直接导入主流财务软件。",
          visual_effect: "dispatch",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EXPORT] generated 'SF_202612_dept_alloc.xlsx' balance_diff=0.00"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "争议运单明细自动发给承运商客户经理对账",
          subtitle: "从月底苦熬 2 天变为 4 秒全闭环，省下的人工时间每年覆盖系统成本数倍。",
          visual_effect: "close",
          highlight_rows: ["R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[MAIL] sent dispute_sheet to courier_am@example.com",
            "[DONE] total_rows=1426 elapsed=4.1s"
          ]
        }
      ]
    },

    M08: {
      id: "M08",
      stage_type: "exec-cockpit",
      featured: false,
      en_name: "Multi-Dept Budget vs Actual Radar",
      en_tagline: "Unifies messy budget sheets and actual spend to alert overruns 11 days early.",
      hook_badge: "提前 11 天预警 · 揭穿隐藏超支 ¥6.45 万",
      case_title: "绿能电控科技 · 9 部门 Q4 预算汇总与隐性超支预警",
      human_touch_summary: "每周自动拉取预算与实际流水刷新大屏，老板仅需看红灯部门简报拍板",
      accuracy_proof: "对齐口径后揭露市场部未入账预占 ¥64,500，将失真的 86.2% 执行率修正为 105.0%",
      baseline: {
        volume_unit: "次/天",
        default_daily_volume: 16,
        min_daily_volume: 4,
        max_daily_volume: 80,
        manual_minutes_per_run: 25,
        ai_seconds_per_run: 6,
        hourly_labor_rmb: 105,
        legacy_saas_annual_rmb: 28000,
        annual_risk_loss_rmb: 160000
      },
      stage_data: {
        app_title: "集团多部门预算与预实对比预警驾驶舱 · Q4",
        doc_id: "BUD-2026-Q4-W12",
        header_pills: ["季度总预算 ¥480 万", "当前已执行 91.4%", "红灯预警 1 部门", "黄灯关注 1 部门"],
        rows: [
          { id: "R1", col1: "市场推广部（在途预占还原）", col2: "手工表显示 86.2% vs 还原未入账 PO 后实际 105.0%", col3: "爆表红灯", status: "block", amount: "超支 ¥6.45万" },
          { id: "R2", col1: "研发测试中心（单周异动）", col2: "本周样品损耗环比飙升 +68%，预计月末撞线 98%", col3: "趋势黄灯", status: "warn", amount: "余 ¥4.2万" },
          { id: "R3", col1: "制造运营中心", col2: "已执行 ¥182.4万 / 预算 ¥210万（86.9%）节奏健康", col3: "健康可控", status: "pass", amount: "86.9%" },
          { id: "R4", col1: "销售华东大区", col2: "费用率随营收增长同步下降 1.4 个百分点", col3: "效能优秀", status: "pass", amount: "79.3%" },
          { id: "R5", col1: "口径清洗自动对齐", col2: "统一 9 部门 4 种不同 Excel 科目树映射至财务标准码", col3: "自动对齐", status: "info", amount: "100% 对齐" }
        ],
        highlight_box: {
          title: "为什么月底才发现预算爆表？",
          before_label: "手工拼表滞后",
          before_text: "各部门表头五花八门，在途采购单和已报未付单没算进去，月底财务对账时钱早就花超了。",
          after_label: "全口径预实穿透预警",
          after_text: "自动对齐已付、已批未付和在途 PO 三层口径，提前 11 天向老板亮出真实红灯执行率。"
        },
        verdict_banner: "已提前 11 天触发市场部预算爆表红灯（实际 105.0%）· 自动生成费用冻结建议"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3500,
          actor: "human",
          engine: "human_trigger",
          title: "财务设置季度预算表与 90%/100% 双级预警线",
          subtitle: "定时任务自动拉取 9 部门 Excel、报销流水与采购在途单，无需手工拼表。",
          visual_effect: "intake",
          highlight_rows: ["R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SYNC] fetched 9 dept CSVs + erp_actuals + open_po_commitments",
            "[POLICY] warn_threshold=0.90 block_threshold=1.00"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 映射科目树并叠加在途采购承诺额",
          subtitle: "秒级对齐「推广费/达人投放/会展」异名科目，算出含预占真实执行率。",
          visual_effect: "query",
          highlight_rows: ["R3", "R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[MAP] unified 47 non-standard dept accounts -> standard GL codes",
            "[CALC] MKT actual=110.2w + pending_po=24.25w / budget=128.0w = 105.0%"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 诊断异常增速并撰写高管归因摘要",
          subtitle: "定位市场部跨季展会未分摊预占及研发测试中心单周损耗飙升 +68% 的根因。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 11400,
          tokens_miss: 2680,
          tokens_out: 740,
          trace_logs: [
            "[CACHE] exec_kpi_schema_hit=11400 tok",
            "[LLM] deepseek-flash root_cause(dept=['MKT','RD_TEST'])",
            "[INSIGHT] MKT hidden_overrun=64500.00 RD_TEST burn_spike=+68% WoW"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4700,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：揭穿市场部 86.2% 虚假健康率",
          subtitle: "提前 11 天抓出未入账在途预占 ¥64,500，阻止月底被动超支失控。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "还原隐藏超支 ¥64,500，提前 11 天亮红灯",
          catch_detail: "市场部手工报表仅计已付款显示 86.2% 看似充裕，AI 穿透未入账 PO 后实际已达 105.0%（超支 ¥6.45 万），及时止住新一轮追加投放。",
          catch_banner: "真实执行率 105.0% · 已阻止超预算新增申领",
          trace_logs: [
            "[INTERCEPT] trigger_budget_freeze(dept='MKT', overrun_rmb=64500.00)",
            "[ALERT] yellow_watch(dept='RD_TEST', wow_delta='+68%')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送老板与部门负责人预实对比预警简报",
          subtitle: "一屏展示各部门红黄绿灯、原因拆解与预算挪用建议，无需开 2 小时对数会。",
          visual_effect: "close",
          highlight_rows: ["R1", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] send_exec_brief(recipients=['CEO','CFO','MKT_VP'])",
            "[DONE] refresh_elapsed=5.9s"
          ]
        }
      ]
    },

    M09: {
      id: "M09",
      stage_type: "exec-cockpit",
      featured: false,
      en_name: "Commission & Subsidy Margin Guardrail",
      en_tagline: "Monitors channel rebates & promo stacking to catch negative-margin SKUs instantly.",
      hook_badge: "促销叠加倒挂预警 · 每单止血 ¥5.8",
      case_title: "悦然日化品牌 · 6 大电商渠道抽佣与补贴毛利红线雷达",
      human_touch_summary: "运营仅设定品类最低毛利红线，实时监测与异常关停告警全自动执行",
      accuracy_proof: "秒级捕捉满减 + 22% 达人佣金 + 运费险叠加后的 -4.6% 负毛利爆款，避免单日亏出 ¥4.2 万",
      baseline: {
        volume_unit: "SKU次/天",
        default_daily_volume: 120,
        min_daily_volume: 20,
        max_daily_volume: 800,
        manual_minutes_per_run: 6,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 88,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 220000
      },
      stage_data: {
        app_title: "渠道抽佣率与营销补贴毛利保护雷达 · 实时",
        doc_id: "MRG-2026-1230-CH6",
        header_pills: ["监测渠道 6 个", "在售 SKU 1,040", "毛利保护线 ≥12%", "倒挂告警 2 款"],
        rows: [
          { id: "R1", col1: "植萃洗护套装（达人专场）", col2: "满减 -20% + 佣金 22% + 运费险涨价 = 实际毛利 -4.6%", col3: "负毛利倒挂", status: "block", amount: "每单亏 ¥5.8" },
          { id: "R2", col1: "旅行便携三件套（某平台百亿）", col2: "平台扣点 + 强制补贴后实得毛利仅 4.1%（红线 12%）", col3: "跌穿红线", status: "warn", amount: "预警 +7.9%" },
          { id: "R3", col1: "氨基酸洁面乳 150ml", col2: "官方旗舰店日常价，净毛利 34.2% 稳健", col3: "健康盈利", status: "pass", amount: "34.2%" },
          { id: "R4", col1: "家庭补充装 1L", col2: "组合装拉高客单，净毛利 26.8% 高于目标", col3: "健康盈利", status: "pass", amount: "26.8%" },
          { id: "R5", col1: "当日潜在止损估算", col2: "按当前 7,200 单/日预估流速，即时调整券面可止血", col3: "止损测算", status: "info", amount: "省 ¥4.18万/日" }
        ],
        highlight_box: {
          title: "为什么越卖爆越亏钱？",
          before_label: "事后月结才发现",
          before_text: "运营设完平台满减、达人高佣、运费险各自不超标，叠加后卖一单亏五块八，直到下个月财务结账才惊觉。",
          after_label: "全费率叠加毛利红线雷达",
          after_text: "逐 SKU 汇总实际抽佣、达人分润、赠品与履约成本，一旦毛利跌穿 12% 立即亮红灯并推改价建议。"
        },
        verdict_banner: "已拦截 1 款负毛利倒挂爆款（-4.6%）· 及时调整活动券面预估单日止损 ¥41,800"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "渠道运营配置各品类最低毛利红线（12%）",
          subtitle: "大促期间 6 大电商渠道实时订单、券包与佣金流水自动流入计算引擎。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[STREAM] pulling 6 channels × 1,040 active SKUs promo/rebate feeds",
            "[POLICY] min_net_margin=12.0% critical_negative=0.0%"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 叠加核算平台扣点、达人佣金与履约成本",
          subtitle: "穿透所有并行叠加优惠券，实时算出每单到手净额与精确毛利率。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CALC] SKU-882 net_price=79.2 - cogs=38.0 - comm=17.4 - freight_ins=5.6 - promo=24.0 = -5.80",
            "[RULE] margin=-4.6% < 0% => CRITICAL_NEGATIVE (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 生成券面止损调整方案与话术",
          subtitle: "测算将满减门槛上调 ¥15 或下调佣金至 14% 后的销量弹性与毛利恢复值。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R5"],
          tokens_hit: 9200,
          tokens_miss: 2100,
          tokens_out: 560,
          trace_logs: [
            "[CACHE] channel_fee_rules_hit=9200 tok",
            "[LLM] deepseek-flash simulate_fix(sku='SKU-882') -> coupon_cap='满129减15'",
            "[ESTIMATE] daily_loss_prevented=41800.00"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：爆款卖穿底价即时拉响红警",
          subtitle: "阻止高销量负毛利单子继续狂飙，同步标黄接近底线的旅行套装。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停每单倒亏 ¥5.8 的爆款活动",
          catch_detail: "平台满减 -20% 叠加密集达人 22% 佣金与运费险涨价，导致植萃洗护套装净毛利跌至 -4.6%；按当前流速 24 小时将倒亏 ¥4.18 万。",
          catch_banner: "已触发负毛利红灯熔断 · 单日止损 ¥4.18 万",
          trace_logs: [
            "[INTERCEPT] promo_halt_alert(sku='SKU-882', margin='-4.6%', burn='41.8k/d')",
            "[WARN] margin_watch(sku='SKU-419', margin='4.1%')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送一键调价建议卡至运营总监与财务群",
          subtitle: "含完整成本拆解表与两个修复参数选项，30 秒内完成活动券面止血。",
          visual_effect: "close",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] push_action_card(owner='电商运营总监', fix=['停用叠加券','调佣金至14%'])"
          ]
        }
      ]
    },

    M10: {
      id: "M10",
      stage_type: "finance-xray",
      featured: false,
      en_name: "Chat PDF Invoice Extractor & Archiver",
      en_tagline: "Watches group PDFs, extracts tax totals, blocks voided invoices and updates ledgers.",
      hook_badge: "群里发票免手工抄 · 拦截作废红冲旧票",
      case_title: "环宇跨境机电 · 货运群 28 张 PDF 发票自动抽金额与结算归档",
      human_touch_summary: "货代在群里照常发 PDF，财务无需下载改名抄金额或逐个传附件入表",
      accuracy_proof: "秒级归档 26 张有效发票并回写状态 · 拦截 1 张已红冲作废旧票与 ¥1,840 尾差误传",
      baseline: {
        volume_unit: "张/天",
        default_daily_volume: 85,
        min_daily_volume: 15,
        max_daily_volume: 500,
        manual_minutes_per_run: 5,
        ai_seconds_per_run: 3,
        hourly_labor_rmb: 78,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 64000
      },
      stage_data: {
        app_title: "群聊 PDF 发票自动识别与结算归档台",
        doc_id: "INV-GRP-2026-1230",
        header_pills: ["今日监听 28 张 PDF", "自动归档 26 张", "异常拦截 2 张", "零手工抄录"],
        rows: [
          { id: "R1", col1: "海运票 #26319904（重复重传）", col2: "与 12-18 已红冲作废旧票校验码一致，存在重复入账风险", col3: "作废红冲票", status: "block", amount: "拦截 ¥24,600" },
          { id: "R2", col1: "报关代理票 #26320018", col2: "票面价税合计 ¥19,840 vs 结算单确认金额 ¥18,000", col3: "金额尾差", status: "block", amount: "差 ¥1,840" },
          { id: "R3", col1: "远洋物流月结等 26 张票据", col2: "自动提取价税合计、匹配结算单号并规范重命名归档", col3: "已归档回写", status: "pass", amount: "¥318,450" },
          { id: "R4", col1: "群内确认指令语义联动", col2: "自动识别「已核对无误可开票」并绑定对应发票附件", col3: "自动匹配", status: "pass", amount: "26/26 命中" },
          { id: "R5", col1: "财务手工操作节省", col2: "省去下载→重命名→抄金额→上传多维表 4 步机械动作", col3: "效率跃迁", status: "info", amount: "省 6.8h/日" }
        ],
        highlight_box: {
          title: "终结群聊满天飞 PDF 抄到手软的日常",
          before_label: "手工搬运痛点",
          before_text: "每天几十上百张发票散在几十个货运/项目群，财务逐个点开保存、抄金额进表、回传附件，极易漏掉作废重开旧票。",
          after_label: "监听抽值 + 防重防尾差归档",
          after_text: "群里收到 PDF 自动抽取价税合计与校验码，比对结算单无误直接重命名上传并更新已开票状态。"
        },
        verdict_banner: "26 张发票自动归档回写完成 · 精准拦截已红冲作废旧票 ¥24,600 与 ¥1,840 尾差"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "供应商在项目物流群批量发送 28 张 PDF 发票",
          subtitle: "不改变外部供应商任何协作习惯，监听机器人自动捕获群内 PDF 与确认话术。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[WATCH] group='华东进出口货运协同群' detected 28 PDF attachments",
            "[FETCH] downloaded securely into isolated sandbox"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 结构化 PDF 文本抽取与历史票号查重",
          subtitle: "直接读取电子发票矢量文字层与校验码，撞库比对已入账与红冲作废台账。",
          visual_effect: "query",
          highlight_rows: ["R1", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PDF] parsed 28 vector e-invoices (0 OCR cost)",
            "[SQL] check_void_table('#26319904') -> HIT status='RED_VOIDED_20261218'"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 理解群聊天确认上下文并匹配结算单",
          subtitle: "绑定「这笔走 #ST-902」等零散口语备注，发现报关票比确认单多出 ¥1,840。",
          visual_effect: "flash_think",
          highlight_rows: ["R2", "R4"],
          tokens_hit: 8900,
          tokens_miss: 2040,
          tokens_out: 510,
          trace_logs: [
            "[CACHE] ledger_schema_hit=8900 tok",
            "[LLM] deepseek-flash link_chat_context(msgs=16, invoices=28)",
            "[DIFF] #26320018 pdf_total=19840.00 vs agreed_total=18000.00 delta=+1840.00"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：作废旧票与 ¥1,840 尾差止步入表",
          subtitle: "杜绝财务误将红冲废票二次打款，群内自动高亮提示供应商重发正确发票。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停已红冲作废旧票 ¥24,600 入账",
          catch_detail: "供应商误将 12-18 已作废旧版 PDF 重新发出，人工下载很难一眼辨别；校验码库瞬间撞红，并同步抓出 #26320018 价税合计多开 ¥1,840。",
          catch_banner: "2 张高危错票截停入表 · 26 张正常票秒归档",
          trace_logs: [
            "[INTERCEPT] reject_void_invoice('#26319904', amount=24600.00)",
            "[INTERCEPT] hold_diff_invoice('#26320018', diff=1840.00)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动重命名上传 26 张附件并回写开票状态",
          subtitle: "文件统一按「日期_供应商_单号_金额.pdf」归档，财务零复制粘贴。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[ARCHIVE] uploaded 26 normalized PDFs -> ledger updated status='INVOICED'",
            "[IM] replied in group tagging 2 exceptions cleanly"
          ]
        }
      ]
    }

,

    M11: {
      id: "M11",
      stage_type: "finance-xray",
      featured: false,
      en_name: "Shared Budget Pool Anti-Overrun Guard",
      en_tagline: "Pure-formula concurrency locks & idempotency checks stop double-draws on shared budgets.",
      hook_badge: "多人同秒抢池 · 超支 ¥13,000 硬拦截",
      case_title: "创想工业设计 · 共享预算池高并发申领防超支与流程加固",
      human_touch_summary: "项目经理照常在线表提交申领，公式锁池、防重建单与标红预警全自动",
      accuracy_proof: "3 人同秒并发申领 ¥55,000 抢 ¥42,000 余额池 · 0ms 锁定前 2 笔并拦截第 3 笔超支及重复触发故障",
      baseline: {
        volume_unit: "笔/天",
        default_daily_volume: 55,
        min_daily_volume: 10,
        max_daily_volume: 300,
        manual_minutes_per_run: 7,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 84,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 65000
      },
      stage_data: {
        app_title: "多维表共享预算池 · 并发先填先占防超支监控",
        doc_id: "POOL-2026-Q4-D09",
        header_pills: ["池总余额 ¥42,000", "同秒并发 3 笔", "幂等键防重 开启", "当前剩余 ¥2,000"],
        rows: [
          { id: "R1", col1: "14:02:11.04 申领 #A1 · 展台打样", col2: "先填先占锁定成功，池余额由 ¥42,000 实时扣至 ¥20,000", col3: "占额成功", status: "pass", amount: "¥22,000" },
          { id: "R2", col1: "14:02:11.19 申领 #A2 · 渲染外包", col2: "校验余额充裕，实时扣至 ¥2,000 安全垫", col3: "占额成功", status: "pass", amount: "¥18,000" },
          { id: "R3", col1: "14:02:11.22 申领 #A3 · 差旅追加", col2: "申请 ¥15,000 > 实时可用余额 ¥2,000（超池 ¥13,000）", col3: "超额硬拦", status: "block", amount: "拦截 ¥15,000" },
          { id: "R4", col1: "自动化按钮重复建单故障", col2: "检测到前端双击产生相同幂等键 #IDEM-8841，已合并", col3: "防重拦截", status: "block", amount: "拦截重复单" },
          { id: "R5", col1: "校准公式巡检健康度", col2: "全部 12 条自动化链路与引用字段校验正常，无空值断链", col3: "巡检健康", status: "info", amount: "12/12 正常" }
        ],
        highlight_box: {
          title: "为什么在线共享预算表总被填爆？",
          before_label: "人工事后查超",
          before_text: "三个项目经理同时打开表格都看到剩 ¥4.2 万，提交后全变有效，加上按钮卡顿连点两下重复建单，直接穿仓。",
          after_label: "先填先占公式锁 + 幂等加固",
          after_text: "用纯公式序列锁与幂等键固化顺序，超余额瞬间标红禁止下发，并定时巡检防断链。"
        },
        verdict_banner: "已拦截第 3 笔超池 ¥13,000 申领 + 1 次双击重复建单 · 预算池严守 ¥2,000 余量"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "3 名项目经理同秒提交共享预算池申领单",
          subtitle: "总申领 ¥55,000 挤兑剩余 ¥42,000 预算池，且其中 1 人连点两次提交按钮。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] burst_submit count=3 req_total=55000.00 pool_avail=42000.00",
            "[WARN] duplicate click signal detected on button='提交预算申领'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 序列公式锁先填先占并计算实时余量",
          subtitle: "严格按服务端毫秒时间戳扣减可用池，同步用幂等键吞并双击重放请求。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[LOCK] #A1 allocated=22000 rem=20000; #A2 allocated=18000 rem=2000",
            "[IDEM] dropped duplicate trigger key='IDEM-8841' (0 extra rows created)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 巡检异常说明并推荐跨池调拨方案",
          subtitle: "分析 #A3 超额 ¥13,000 的紧急性，比对空闲子预算池生成一句调剂建议。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 6400,
          tokens_miss: 1180,
          tokens_out: 340,
          trace_logs: [
            "[CACHE] budget_pool_rules_hit=6400 tok",
            "[LLM] deepseek-flash suggest_transfer(deficit=13000, source='工具备件池 余¥28k')"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：超池 ¥13,000 与双击重单双拦",
          subtitle: "表格自动标红 #A3 并锁死审批流下发按钮，守住「绝不超预算一分钱」底线。",
          visual_effect: "intercept",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦死并发穿仓 ¥13,000 与重复建单",
          catch_detail: "3 人同秒并发挤兑 ¥42,000 池子时，纯公式锁精确放行前两笔 ¥40,000，硬拦超池 ¥13,000 的 #A3 并吞并双击重复提交记录。",
          catch_banner: "共享池防穿仓 · 自动化故障全量穿透核查",
          trace_logs: [
            "[INTERCEPT] reject_overrun(claim='#A3', requested=15000, avail=2000)",
            "[GUARD] pool_balance_integrity=LOCKED"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送超额标红通知与备件池调剂审批按钮",
          subtitle: "同时输出自动化健康巡检报告，财务再也不必月底连夜查公式错位。",
          visual_effect: "close",
          highlight_rows: ["R1", "R2", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] notify_owner(claim='#A3', suggestion='从工具备件池调剂¥13,000')",
            "[DONE] health_check=12/12 PASS"
          ]
        }
      ]
    },

    M12: {
      id: "M12",
      stage_type: "contract-redline",
      featured: true,
      en_name: "AI Contract Redline Workbench",
      en_tagline: "Dissects 38-page PDF/Word contracts, catches toxic clauses & exports native Word comments.",
      hook_badge: "38 页合同秒拆 · 直出 Word 批注稿",
      case_title: "康泰微创器械 · 38 页高精度激光焊接设备采购合同智审",
      human_touch_summary: "仅法务/业务拖拽上传 .docx/.pdf，48 秒产出风险分级报告与带批注修订稿（辅助非执业意见）",
      accuracy_proof: "拆解 112 条款 · 精准揪出附件小字里的无限连带赔偿、单方涨价 15% 与 180 天霸王账期",
      baseline: {
        volume_unit: "份/天",
        default_daily_volume: 14,
        min_daily_volume: 2,
        max_daily_volume: 80,
        manual_minutes_per_run: 55,
        ai_seconds_per_run: 48,
        hourly_labor_rmb: 140,
        legacy_saas_annual_rmb: 36000,
        annual_risk_loss_rmb: 380000
      },
      stage_data: {
        app_title: "AI 合同智审与 Word 原生批注修订工作台 · 买方立场",
        doc_id: "CT-2026-EQ-0912",
        header_pills: ["合同篇幅 38 页 / 112 条", "交易标的 ¥240 万", "审查立场：买方", "高危红线 3 条 / 中危 2 条"],
        rows: [
          { id: "R1", col1: "第 27 页附件三 · 第 14.3 条小字", col2: "「若发生间接停产损失，买方承担无限连带赔偿责任」", col3: "无限赔偿陷阱", status: "block", amount: "极高危 · 必改" },
          { id: "R2", col1: "第 19 页价格条款 · 第 7.2 条", col2: "「上游合金原料涨幅超 5% 时，卖方有权单方上调至高 15%」", col3: "单方涨价权", status: "block", amount: "高危 ¥36万敞口" },
          { id: "R3", col1: "第 9 页付款与验收 · 第 4.4 条", col2: "「卖方通知发货即视同初验，180 天后才开放质保争议期」", col3: "霸王账期条款", status: "block", amount: "极高危 · 必改" },
          { id: "R4", col1: "卖方特种设备制造许可证校验", col2: "资质编号 TS2210**** 距到期仅剩 19 天，低于交付周期 90 天", col3: "资质临期", status: "warn", amount: "补延展承诺" },
          { id: "R5", col1: "知识产权反向归属条款", col2: "定制夹具图纸改进成果默认全归卖方所有（建议改为买方独享）", col3: "IP 权属风险", status: "warn", amount: "已写修订稿" },
          { id: "R6", col1: "Word 原生批注对照稿输出", col2: "已嵌入 5 条修订建议 + 替换条文 + 非执业律师辅助免责提示", col3: "直出 .docx", status: "pass", amount: "一键下载" }
        ],
        highlight_box: {
          title: "外包律所 ¥3,000/份等 3 天 → 48 秒出 Word 原生批注修订稿",
          before_label: "人工通读 38 页盲区",
          before_text: "业务急着签约扫一眼正文就过，极易漏掉藏在第 27 页附件小字里的无限连带赔偿、单方调价与反向 IP 条款。",
          after_label: "激光拆解 + 双阶段精准批注",
          after_text: "0-Token 先核卖方资质与关键数字，Flash 对照买方红线清单逐条打标并生成可直接回传对方的修订版 .docx。"
        },
        verdict_banner: "38 页 112 条款拆解完毕 · 拦截 3 处极高危陷阱条款并生成 Word 原生批注修订稿（辅助工具非执业律师意见）"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3600,
          actor: "human",
          engine: "human_trigger",
          title: "业务拖拽上传 38 页设备采购合同（.docx）",
          subtitle: "选定「买方保护立场」与精密设备采购审查清单，触发全量条款激光拆解。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[UPLOAD] file='激光焊接设备采购合同_v3.docx' pages=38 clauses=112",
            "[MODE] stance='BUYER' rubric='医疗精密设备采购红线 v5.1'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4100,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 激光切分 112 条款并先查主体资质期限",
          subtitle: "秒查卖方特种设备许可证到期日（仅剩 19 天）与金额/违约比例结构异常。",
          visual_effect: "query",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PARSER] segmented 112 clauses incl. 3 annex schedules (¥0.0000)",
            "[CHECK] license_expiry_days=19 < delivery_cycle_days=90 -> WARN",
            "[CHECK] penalty_ratio buyer=0.5%/d vs seller=0.05%/d (10x asymmetric)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4600,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 深度语义扫雷 38 页正文及附件小字",
          subtitle: "对照已缓存的买方审查红线，逐段排查隐藏赔偿、单方调价、霸王账期与 IP 归属。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R2", "R3", "R5"],
          tokens_hit: 26800,
          tokens_miss: 9400,
          tokens_out: 1850,
          trace_logs: [
            "[CACHE] legal_redline_rubric_hit=26800 tok (¥0.02/1M)",
            "[LLM] deepseek-flash scan_annex(pages=1..38) -> 3 CRITICAL, 2 MEDIUM",
            "[HIT] p27§14.3='无限连带赔偿'; p19§7.2='单方上调15%'; p9§4.4='发货即视同初验'"
          ]
        },
        {
          t_label: "00:13",
          duration_ms: 5000,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：揪出附件三致命无限连带赔偿条款",
          subtitle: "确定性定位原文页码行号，拒绝幻觉引用，3 大霸王条款标红阻断直接签约。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "揪出第 27 页无限赔偿 + 单方涨价 15%",
          catch_detail: "正文看似温和，但附件三小字暗埋「无限连带赔偿」，第 19 页允许卖方单方涨价 15%（敞口 ¥36 万），且发货即视同初验压缩我方 180 天质保追责权。",
          catch_banner: "拦截 3 处极高危陷阱 · 规避 ¥36 万+ 隐性敞口",
          trace_logs: [
            "[GUARD] quote_exact_match_check(5/5 citations found in source docx) -> PASS",
            "[INTERCEPT] block_clean_signoff(risk_level='CRITICAL', disclaimer='辅助初筛非律师意见')"
          ]
        },
        {
          t_label: "00:18",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 起草 5 条买方替代条文与修订理由",
          subtitle: "逐条写出可直接发对方谈判的替换 wording（封顶赔偿至合同额 20%、锁死固定价）。",
          visual_effect: "flash_think",
          highlight_rows: ["R5", "R6"],
          tokens_hit: 31200,
          tokens_miss: 3600,
          tokens_out: 2150,
          trace_logs: [
            "[CACHE] clause_rewrite_ctx_hit=31200 tok",
            "[LLM] deepseek-flash draft_redline_comments(count=5, tone='firm_collaborative')"
          ]
        },
        {
          t_label: "00:22",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "直出带 Word 原生批注的修订对照稿与风险分级表",
          subtitle: "右侧一键下载 .docx，打开 Word 即可见原生修订痕迹与气泡批注（含合规声明）。",
          visual_effect: "close",
          highlight_rows: ["R6"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EXPORT] injected 5 native w:commentRangeStart annotations -> .docx ready",
            "[DONE] total_elapsed=48.2s cost_saving_vs_outside_counsel='>99%'"
          ]
        }
      ]
    },

    M13: {
      id: "M13",
      stage_type: "contract-redline",
      featured: false,
      en_name: "In-Flight Contract Timeout Patrol Bot",
      en_tagline: "Scans stalled contract approvals & auto-renewal cliffs with tiered card escalations.",
      hook_badge: "自动续约窗口剩 48h · 及时解除 ¥320 万锁定",
      case_title: "中源锂电设备 · 86 份在途合同超时巡检与自动续约拦截",
      human_touch_summary: "审批人只需在卡片上点「通过/退回/终止续约」，其余巡检去重与催办全自动",
      accuracy_proof: "实时揪出 2 份距自动续约仅剩 48 小时的停滞合同（合计 ¥320 万），杜绝无人盯单被动锁年",
      baseline: {
        volume_unit: "份/天",
        default_daily_volume: 42,
        min_daily_volume: 10,
        max_daily_volume: 250,
        manual_minutes_per_run: 6,
        ai_seconds_per_run: 3,
        hourly_labor_rmb: 86,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 155000
      },
      stage_data: {
        app_title: "在途合同超时巡检与分级催办指挥台",
        doc_id: "PATROL-2026-1230-86",
        header_pills: ["巡检在途 86 份", "红灯临期 2 份", "停滞 >5 天 7 份", "自动防骚扰去重"],
        rows: [
          { id: "R1", col1: "年度氮气维保框架 #CT-FW-044", col2: "停滞法务复核 9 天，距「自动顺延 1 年条款」仅剩 48 小时", col3: "自动续约警报", status: "block", amount: "¥180 万敞口" },
          { id: "R2", col1: "外包物流承运框架 #CT-FW-079", col2: "对方未回盖章扫描件已超 14 天，业务线已开始提前发货", col3: "无章履约", status: "block", amount: "¥140 万敞口" },
          { id: "R3", col1: "洁净室滤材采购（7 份）", col2: "普通超时 5–6 天，已发一级卡片催办并设定 24h 去重冷却", col3: "卡片催办中", status: "warn", amount: "¥68 万" },
          { id: "R4", col1: "研发 NDA 协议（21 份）", col2: "正常流转中，平均耗时 1.6 天高于效率基线", col3: "健康在途", status: "pass", amount: "正常" },
          { id: "R5", col1: "本周结案与提速简报", col2: "在途平均卡单天数从 11.4 天压降至 3.8 天", col3: "提速 66%", status: "info", amount: "周报已出" }
        ],
        highlight_box: {
          title: "最怕合同「悄无声息」卡死在某个节点",
          before_label: "人工每周发 Excel 催",
          before_text: "法务周一导表群里 @ 一圈，没人理就算了，结果年框到期前忘了发不续约函，白白多锁一年高价合同。",
          after_label: "分级升级 + 自动去重催办卡",
          after_text: "临近自动续约或无章提前履约直接升级副总，普通单发可点击卡片，24 小时去重不骚扰。"
        },
        verdict_banner: "已抢救 2 份 48h 临期/无章履约大额框架合同（¥320 万）· 7 份普通停滞单已卡片触达"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "法务预设分级超时阈值与自动续约提醒规则",
          subtitle: "每日晨间 08:30 自动全量扫描 86 份在途、待归档与待续签合同台账。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CRON] scan_in_flight_contracts count=86 rules=['T+5d_warn','T-48h_renew_cliff']"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 计算节点停留时长与自动去重冷却窗",
          subtitle: "跳过 24h 内已提醒过的 12 份单据防骚扰，精准标出停滞超 5 天的 9 份风险单。",
          visual_effect: "query",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] idle_days>5 -> 9 hits; cooldown_suppressed=12 (¥0.0000)",
            "[CHECK] unsealed_shipment_flag=true on CT-FW-079"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 提取合同退出通知期与违约敞口",
          subtitle: "读取附件续约条款正文，确认 #CT-FW-044 再过 48 小时未发函即默认锁死一年。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 10200,
          tokens_miss: 2300,
          tokens_out: 580,
          trace_logs: [
            "[CACHE] renewal_clause_prompt_hit=10200 tok",
            "[LLM] deepseek-flash extract_deadline('CT-FW-044') -> auto_renew_in_hours=48",
            "[RISK] combined_exposure=3200000.00"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：48 小时续约悬崖与无章履约双红警",
          subtitle: "绕过常规催办队列，直达分管副总与法务负责人桌面止损。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "抢救 ¥320 万被动自动续约与无章发货",
          catch_detail: "#CT-FW-044 停滞 9 天再过 48 小时将自动顺延 1 年（¥180 万）；#CT-FW-079 未收回对方盖章件却已发首车货（¥140 万），已第一时间升级拦截。",
          catch_banner: "2 份百万级敞口即时升级副总解除",
          trace_logs: [
            "[INTERCEPT] escalate_l3(contracts=['CT-FW-044','CT-FW-079'], vp_cc=true)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送可点击交互催办卡并汇总本周结案周报",
          subtitle: "审批人直接点按钮回传「本周内出函/暂停发货」，自动归档更新追踪状态。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] dispatched 2 L3 cards + 7 L1 cards",
            "[REPORT] weekly_sla_brief_sent=true avg_cycle=3.8d"
          ]
        }
      ]
    },

    M14: {
      id: "M14",
      stage_type: "contract-redline",
      featured: false,
      en_name: "E-Signature Batch Dispatch & Archiver",
      en_tagline: "Pre-validates IDs & entity names before launching e-signatures, auto-chasing & filing PDFs.",
      hook_badge: "签前校验防错签 · 42 份一键发起归档",
      case_title: "远帆工业咨询 · 42 份外部顾问合同电子签批量发起与错签拦截",
      human_touch_summary: "业务仅导入待签名单表，参数校验、发签催签与签完归档全自动（自备官方电子签）",
      accuracy_proof: "签前拦下 2 份身份证校验位错号 + 1 份公章少一字错签主体，避免产生无效法律协议",
      baseline: {
        volume_unit: "份/天",
        default_daily_volume: 38,
        min_daily_volume: 8,
        max_daily_volume: 200,
        manual_minutes_per_run: 12,
        ai_seconds_per_run: 5,
        hourly_labor_rmb: 82,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 72000
      },
      stage_data: {
        app_title: "电子签批量发起、签前核验与自动归档中枢",
        doc_id: "ESIG-2026-1230-B42",
        header_pills: ["待签清单 42 份", "校验通过 39 份", "高危拦停 3 份", "e签宝官方 API"],
        rows: [
          { id: "R1", col1: "渠道协议 #CH-219 · 乙方主体名", col2: "填报「远航科贸有限公司」vs 执照全称「远航精密科贸有限公司」", col3: "主体少字错签", status: "block", amount: "拦截未发" },
          { id: "R2", col1: "劳务顾问协议 #CS-084 / #CS-091", col2: "签署人身份证第 18 位校验码失败，发起后必卡实名认证", col3: "证号校验错", status: "block", amount: "拦截 2 份" },
          { id: "R3", col1: "合规待签清单（39 份）", col2: "模板变量、金额大写与手机实名校验全过，已自动推送签署短信", col3: "已发起签署", status: "pass", amount: "39 份在途" },
          { id: "R4", col1: "超 24h 未签自动催办队列", col2: "系统按 T+24h / T+48h 自动温和提醒签署方，免手工逐个问", col3: "自动催签", status: "info", amount: "开启中" },
          { id: "R5", col1: "已签 PDF 自动拉取归档", col2: "回写签约日期、到期日与 PDF 存储直链至合同总台账", col3: "零手工上传", status: "pass", amount: "100% 闭环" }
        ],
        highlight_box: {
          title: "为什么批量手填电子签总出错？",
          before_label: "手工逐单粘贴",
          before_text: "一份份复制姓名、身份证、公司名点发送，填错一个字还得作废重签多花份数费，签完再手动下载传回台账。",
          after_label: "签前校验 + 自动归档",
          after_text: "批量发起前自动验身份证校验位、金额大写与执照全称，签完回调自动下载 PDF 回写归档。"
        },
        verdict_banner: "39 份已规则强校验发起电子签 · 3 份高危错主体/错证号单据签前拦停节省作废成本"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "HR/商务上传 42 份待发起电子签 Excel 清单",
          subtitle: "选定标准顾问协议模板与贵司自备官方电子签通道，无需逐份登录后台手填。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[BATCH] loaded 42 sign_rows template='advisor_master_v4'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 校验身份证校验位、手机号与大小写金额",
          subtitle: "ISO-7064 模 11-2 算法瞬间识别 2 份错证号，同步撞库执照主数据查缺字。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[RULE] id_checksum_mod11(rows=42) -> 2 FAIL (#CS-084, #CS-091)",
            "[RULE] entity_exact_match('#CH-219') -> MISS '精密' (¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 核查特约补充条款有无前后冲突",
          subtitle: "对备注列中的非标结算周期和税率说明做语义复核，确保与模板正文一致。",
          visual_effect: "flash_think",
          highlight_rows: ["R1"],
          tokens_hit: 7600,
          tokens_miss: 1640,
          tokens_out: 410,
          trace_logs: [
            "[CACHE] esig_template_rules_hit=7600 tok",
            "[LLM] deepseek-flash check_addendum_notes(custom_rows=9) -> PASS"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断错主体名称与无效身份证发签",
          subtitle: "防止浪费电子签配额并杜绝「签约主体少字导致合同效力存疑」隐患。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "签前拦停主体少字与 2 份错证号",
          catch_detail: "#CH-219 填报公司名漏掉「精密」二字将致印章无法核验；#CS-084/091 身份证末位校验失败，若发出将浪费签署费并耽误入场排期。",
          catch_banner: "3 份高危错签单提前拦停 · 39 份合规秒发",
          trace_logs: [
            "[INTERCEPT] hold_batch_items(['#CH-219','#CS-084','#CS-091'])"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "批量调用官方电子签发起 39 份并挂载自动催签归档",
          subtitle: "对方签完即刻触发回调下载 PDF、规范命名存入归档库并回写台账。",
          visual_effect: "close",
          highlight_rows: ["R3", "R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[API] esign.batch_create(sent=39, status='SIGNING')",
            "[WEBHOOK] registered auto_archive_handler=true"
          ]
        }
      ]
    },

    M15: {
      id: "M15",
      stage_type: "contract-redline",
      featured: false,
      en_name: "Payment vs Contract Clause Cross-Auditor",
      en_tagline: "Verifies payment milestones, acceptance proofs & bank accounts against original contracts.",
      hook_badge: "未做 72h 试车想领尾款 · 双红灯拦截",
      case_title: "苏南精工机床 · ¥265,000 第 3 期验收款与原合同条款交叉核验",
      human_touch_summary: "财务打款前系统自动生成条款核对单，仅需核查标红缺项无需通读原合同",
      accuracy_proof: "拦截缺失合同第 8.2 条强制三方精度报告 + 银行联行号擅自变更的双高危 ¥265,000 付款申请",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 32,
        min_daily_volume: 5,
        max_daily_volume: 180,
        manual_minutes_per_run: 20,
        ai_seconds_per_run: 10,
        hourly_labor_rmb: 98,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 240000
      },
      stage_data: {
        app_title: "付款申请 × 原合同条款交叉核验台 · 打款闸门",
        doc_id: "AP-CHK-2026-1230-31",
        header_pills: ["本次申请 ¥265,000", "节点：第3期验收款30%", "合同号 #CT-CNC-028", "联行号变更警报"],
        rows: [
          { id: "R1", col1: "合同第 8.2 条前置付款条件", col2: "约定必须附「三方精度检测报告+72h满载试车单」，实际仅附仓管签收单", col3: "未达节点", status: "block", amount: "拦截 ¥265,000" },
          { id: "R2", col1: "收款支行联行号变更", col2: "较第 1/2 期付款变更开户支行与联行号，未附书面盖章变更函", col3: "账户异常", status: "block", amount: "高危冻结" },
          { id: "R3", col1: "累计已付比例校验", col2: "前 2 期已付 60%（¥530,000），本笔完成后达 90% 无超付", col3: "金额合规", status: "pass", amount: "90% 上限内" },
          { id: "R4", col1: "发票开具与抵扣校验", col2: "13% 专票已开齐，销方税号与原合同主体完全一致", col3: "票据合规", status: "pass", amount: "已校验" },
          { id: "R5", col1: "企业《付款审查手册》映射", col2: "已自动从原合同抽取 6 条付款硬门槛并永久绑定后续尾款单", col3: "自动建档", status: "info", amount: "第4期复用" }
        ],
        highlight_box: {
          title: "杜绝「仓管签个字，财务就把 26.5 万打出去了」",
          before_label: "凭经验放款风险",
          before_text: "合同 20 多页早归档在别人电脑里，财务只看业务提的验收签收单就付款，等发现精度不达标钱早拿不回来了。",
          after_label: "条款提取 + 节点防线",
          after_text: "自动调出原合同付款条款逐项打勾，缺三方检测报告或擅改开户行直接硬冻结，可与 M12 合同智审联动。"
        },
        verdict_banner: "已硬冻结 ¥265,000 未达标验收款 · 要求补齐 72h 试车报告与账户变更盖章函"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3400,
          actor: "human",
          engine: "human_trigger",
          title: "采购发起第 3 期机床验收款 ¥265,000 付款申请",
          subtitle: "仅附一份仓库签收单与新开户行账户，系统自动关联归档原合同 #CT-CNC-028。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] payment.pre_audit doc=AP-CHK-2026-1230-31 contract='CT-CNC-028'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 核验累计已付 60% 与历史收款联行号",
          subtitle: "金额本身未超 90% 上限，但开户支行联行号与前 2 期付款档案不一致！",
          visual_effect: "query",
          highlight_rows: ["R2", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] paid_pct=60.0% + req_pct=30.0% = 90.0% (PASS)",
            "[RULE] bank_routing_diff(prev='3133050****1', curr='1023050****9') -> ALERT"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 抽取合同第 8.2 条核验凭证语义",
          subtitle: "逐句对照原合同验收节点与所附仓管收货单，发现缺失关键前置性能检测文件。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R5"],
          tokens_hit: 15600,
          tokens_miss: 3420,
          tokens_out: 890,
          trace_logs: [
            "[CACHE] payment_manual_hit=15600 tok",
            "[LLM] deepseek-flash verify_milestone(clause='8.2', attached=['grn_only.pdf'])",
            "[MISSING] ['三方精度检测报告','72h满载试车单','账户变更盖章函']"
          ]
        },
        {
          t_label: "00:13",
          duration_ms: 4700,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：未验收强行请款 + 账户变更双红灯",
          subtitle: "锁死财务打款出口，避免丧失设备验收谈判筹码与钓鱼改号风险。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停未满载试车的 ¥26.5 万验收款",
          catch_detail: "合同第 8.2 条写明必须附三方精度检测报告及 72h 满载试车单方可付款，实际仅附仓管收货单；且收款支行联行号被变更却无书面盖章函，已双红灯冻结。",
          catch_banner: "双红灯冻结 ¥265,000 · 死守合同验收筹码",
          trace_logs: [
            "[INTERCEPT] block_disbursement(doc=AP-CHK-2026-1230-31, amount=265000.00)"
          ]
        },
        {
          t_label: "00:18",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动生成缺件补正清单推送采购与供应商核实",
          subtitle: "明确附第 8.2 条原文引用，杜绝打款群内口头催促。",
          visual_effect: "dispatch",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] sent clause_gap_card(owner='采购部', cc='CFO')"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "沉淀该合同《付款审查手册》，供第 4 期尾款直接复用",
          subtitle: "一次抽条款终身护航，后续尾款核验零重复阅读成本。",
          visual_effect: "close",
          highlight_rows: ["R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[STORE] saved contract_payment_rulebook('CT-CNC-028', gates=6)"
          ]
        }
      ]
    },

    M16: {
      id: "M16",
      stage_type: "contract-redline",
      featured: false,
      en_name: "Supplier Onboarding & Compliance Patrol",
      en_tagline: "Audits 200+ vendor licenses, tax consistency & hidden shell-company links automatically.",
      hook_badge: "214 家供应商体检 · 揪出失信关联厂",
      case_title: "瑞达医疗器械 · 214 家供应商准入资质与关联风控自动巡检",
      human_touch_summary: "采购按周/按需触发巡检，过期证照补件通知与高危拉黑关联全自动",
      accuracy_proof: "拦出 1 家医疗许可证过期 23 天耗材厂 + 1 家与黑名单共用电话/开户支行的疑似马甲厂",
      baseline: {
        volume_unit: "家/天",
        default_daily_volume: 28,
        min_daily_volume: 5,
        max_daily_volume: 150,
        manual_minutes_per_run: 14,
        ai_seconds_per_run: 4,
        hourly_labor_rmb: 85,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 148000
      },
      stage_data: {
        app_title: "供应商准入资质与合规图谱巡检台 · 医疗器械版",
        doc_id: "VND-PATROL-2026-214",
        header_pills: ["在库供应商 214 家", "证照过期 1 家", "黑名单关联 1 家", "30 天内临期 6 家"],
        rows: [
          { id: "R1", col1: "安润医用耗材有限公司", col2: "医疗器械经营许可证已过期 23 天，仍有 ¥84,000 待下采购单", col3: "资质过期", status: "block", amount: "冻结下单" },
          { id: "R2", col1: "新准入·鑫科模具加工厂", col2: "与内部已拉黑失信企业共用法人手机号及同一对公开户支行", col3: "关联马甲厂", status: "block", amount: "拒绝准入" },
          { id: "R3", col1: "6 家临期 30 天供应商", col2: "提前触发自动续证提醒邮件与企微卡片并锁定到期日", col3: "提前预警", status: "warn", amount: "待补新证" },
          { id: "R4", col1: "常规合作供应商 206 家", col2: "执照/税号/ISO 证书/开户行主体一致性全部通过", col3: "合规正常", status: "pass", amount: "206 家正常" },
          { id: "R5", col1: "主数据错漏自动清障", col2: "修复 9 处银行账号空格、税号大小写及历史重复建档记录", col3: "数据清洗", status: "info", amount: "已修复 9 处" }
        ],
        highlight_box: {
          title: "最危险的供应商漏洞：证照过期 & 换壳重入",
          before_label: "人工填表建档",
          before_text: "新厂交张 PDF 执照就批入库，旧厂证书过期没人盯，被拉黑的供应商换个名字又能重新进场接单。",
          after_label: "周期扫描 + 关系图谱撞库",
          after_text: "按行业必填资质自动盯有效期，并对法人电话/地址/支行做关系碰撞，秒拦马甲厂。"
        },
        verdict_banner: "已冻结过期耗材厂采购资格并拦截失信马甲厂入库 · 6 家临期厂已派发补证卡"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "采购部上传新增 8 家准入资料并启动存量体检",
          subtitle: "自动套用医疗器械行业必填证照模板与提前 30 天到期预警规则。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PATROL] scope=214 vendors (206 existing + 8 onboarding) industry='medical_device'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 扫证照有效期并撞库黑名单电话/支行",
          subtitle: "精确命中 1 家过期 23 天许可证，图谱匹配发现新厂共用黑名单法人联系方式。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[RULE] vendor='安润医用耗材' med_license_expired=23d -> BLOCK",
            "[GRAPH] '鑫科模具加工厂' shares phone+bank_branch with blacklisted '宏泰模具'"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 读取扫描证照核对经营范围匹配度",
          subtitle: "确保所采购的三类耗材编码确实落在营业执照及许可证授权范围之内。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 9400,
          tokens_miss: 2240,
          tokens_out: 520,
          trace_logs: [
            "[CACHE] industry_cert_matrix_hit=9400 tok",
            "[LLM] deepseek-flash verify_scope(certs=14) -> 6 nearing expiry"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：冻结过期耗材厂并拒入黑名单马甲",
          subtitle: "避免监管抽检重罚与失信供应商换壳二次爆雷，零死角守牢供应链准入闸门。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "揪出过期 23 天耗材厂与换壳马甲",
          catch_detail: "安润医用耗材许可证过期 23 天仍有 ¥8.4 万待下单；新厂鑫科模具与内部黑名单共用法人手机号及同一开户支行，已双双拦停。",
          catch_banner: "2 家高危厂拦截 · 供应链合规率恢复 100%",
          trace_logs: [
            "[INTERCEPT] lock_vendor_po('安润医用耗材'); reject_onboarding('鑫科模具加工厂')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "向 6 家临期供应商派发续证补件提醒并清洗主数据",
          subtitle: "修复 9 处格式异常并输出本周采购合规体检摘要。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] dispatched 6 renewal reminder cards; cleaned 9 master rows"
          ]
        }
      ]
    },

    M17: {
      id: "M17",
      stage_type: "contract-redline",
      featured: false,
      en_name: "Enterprise Risk Patrol & Accountability Brief",
      en_tagline: "Captures operational anomalies, dispatches check cards & catches fake-closed tickets.",
      hook_badge: "识破「空白附件假闭环」 · 问责不走过场",
      case_title: "恒力液压元件 · 经营基本面风控巡检与问责周报闭环",
      human_touch_summary: "责任人仅按卡片提交核查说明与凭证，线索扫描、真伪核验与周报全自动",
      accuracy_proof: "自动抓取 3 大经营异动（呆滞库存 ¥42 万等），并识破 1 笔「附件为空却点已解决」的虚假闭环",
      baseline: {
        volume_unit: "条/天",
        default_daily_volume: 30,
        min_daily_volume: 5,
        max_daily_volume: 150,
        manual_minutes_per_run: 15,
        ai_seconds_per_run: 6,
        hourly_labor_rmb: 100,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 195000
      },
      stage_data: {
        app_title: "经营基本面风控线索巡检与问责追踪周报",
        doc_id: "RISK-WK-2026-W52",
        header_pills: ["本周线索 18 条", "重大红灯 3 条", "虚假闭环拦截 1 条", "属实整改率 88.9%"],
        rows: [
          { id: "R1", col1: "工单 #RK-019 · 返工批放行核查", col2: "责任人勾选「已整改闭环」但回传凭证附件为空且说明仅 4 字", col3: "假闭环拦截", status: "block", amount: "打回重办" },
          { id: "R2", col1: "呆滞库龄 >180 天预警", col2: "阀体半成品呆滞额周增 ¥42 万，锁定责任计划员派卡", col3: "库存风控", status: "warn", amount: "¥42 万" },
          { id: "R3", col1: "二线经销商应收超期", col2: "账期超 60 天未回款集中于华中 2 家客户（¥31.5 万）", col3: "坏账预警", status: "warn", amount: "¥31.5 万" },
          { id: "R4", col1: "已核实属实整改（14 条）", col2: "均已上传真实改善前后记录并通过抽样核验", col3: "真闭环", status: "pass", amount: "已归档" },
          { id: "R5", col1: "周一高管风控问责周报", col2: "自动统计各部门响应时效、属实率与重复违纪榜单", col3: "一键成稿", status: "info", amount: "已推送 CEO" }
        ],
        highlight_box: {
          title: "为什么上周查出问题，下周还在重复犯？",
          before_label: "有发现无追踪",
          before_text: "风控查出异常发到群里大家嘴上说「收到」，填个「已处理」就算完事，老板根本不知道谁在敷衍。",
          after_label: "强证据闭环 + 自动问责周报",
          after_text: "未传整改证据自动拦截虚假勾选并升级主管，每周自动汇总属实率与重复犯错排行直报管理层。"
        },
        verdict_banner: "识破并打回 1 起「空白附件假闭环」· 呆滞与超期应收线索已全部挂账督办"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "风控配置库存、账期与质检 3 大监测指标阈值",
          subtitle: "系统每周自动跨 ERP/财务/客诉池扫描异动线索，并派发责任核查卡片。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CRON] pull_anomalies(erp_inv, ar_aging, qc_rework) -> 18 clues"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 聚合呆滞超标与应收超期名单并查回传附件",
          subtitle: "自动计算周环比激增幅度，发现 #RK-019 勾选已闭环却零附件上传。",
          visual_effect: "query",
          highlight_rows: ["R2", "R3", "R1"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] stagnant_180d_delta=+420000.00; ar_60d_top2=315000.00",
            "[CHECK] ticket='#RK-019' status='CLOSED' attachments=0 note_len=4"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 审核整改说明实质性并汇总周报洞察",
          subtitle: "辨别敷衍套话「已知悉将注意」，提炼本周重复发生率最高的 2 类工艺漏洞。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R4", "R5"],
          tokens_hit: 10400,
          tokens_miss: 2560,
          tokens_out: 720,
          trace_logs: [
            "[CACHE] risk_rubric_hit=10400 tok",
            "[LLM] deepseek-flash score_remediation_quality(tickets=18) -> 1 FAKE_CLOSE"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：打回空白附件「假闭环」工单",
          subtitle: "强制退回「待举证」状态并同步抄送质检总监，杜绝整改流于形式。",
          visual_effect: "intercept",
          highlight_rows: ["R1"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "识破「空白附件」敷衍假闭环",
          catch_detail: "返工批放行核查单 #RK-019 责任人仅填 4 字且未上传任何复检凭证便勾选已闭环，AI 自动拦截打回重办并升级直属总监，确保问责真落地。",
          catch_banner: "拒绝纸面整改 · 强制证据闭环",
          trace_logs: [
            "[INTERCEPT] reopen_ticket('#RK-019', reason='MISSING_EVIDENCE', cc='QC_DIR')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动生成经营风控问责周报推送老板驾驶舱",
          subtitle: "各部门整改率、重复违纪次数与敞口金额一目了然。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[REPORT] published 'W52经营风控问责周报' confirmed_rate=88.9%"
          ]
        }
      ]
    },

    M18: {
      id: "M18",
      stage_type: "finance-xray",
      featured: false,
      en_name: "Employee Roster & Subsidy Anti-Fraud Checker",
      en_tagline: "Cross-checks claims against live HR org charts to block departed & ineligible role payouts.",
      hook_badge: "318 条补贴秒筛 · 拦下 5 名冒领人员",
      case_title: "启航数控设备 · 季度外勤/通讯补贴与实时在职组织架构防冒领核验",
      human_touch_summary: "仅 HR 同步最新花名册或对接接口，补贴核验与违规剔除全自动",
      accuracy_proof: "秒筛 318 条申领单 · 揪出 2 名已离职员工 + 3 名转内勤岗仍顶格领外勤补贴，止血 ¥12,000/季",
      baseline: {
        volume_unit: "条/天",
        default_daily_volume: 65,
        min_daily_volume: 10,
        max_daily_volume: 400,
        manual_minutes_per_run: 5,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 82,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 48000
      },
      stage_data: {
        app_title: "补贴申领 × 实时组织架构防冒领拦截器",
        doc_id: "SUB-CHK-2026-Q4",
        header_pills: ["核验总条数 318", "离职冒领 2 人", "转岗错领 3 人", "单季止血 ¥12,000"],
        rows: [
          { id: "R1", col1: "赵志强 / 吴佩珊（已离职）", col2: "分别于 11-18、12-02 离职，但部门批单未更新仍申领全季补贴", col3: "离职冒领", status: "block", amount: "拦截 ¥4,800" },
          { id: "R2", col1: "3 名已转入内勤坐班员工", col2: "10 月调岗至内勤支持，仍按原外勤岗顶格申领 ¥800/月外勤补贴", col3: "跨岗错领", status: "block", amount: "拦截 ¥7,200" },
          { id: "R3", col1: "313 名在职合规外勤员工", col2: "岗位白名单、在职天数折算与部门归属 100% 匹配", col3: "合规放行", status: "pass", amount: "¥242,400" },
          { id: "R4", col1: "月中入职按天折算提醒", col2: "4 名新员工入职未满整月，自动按实际出勤天数校准金额", col3: "自动折算", status: "warn", amount: "校准 -¥1,280" },
          { id: "R5", col1: "花名册同步时效", col2: "已对接 HR 实时变更流，离职/调岗生效 T+0 拦截", col3: "实时同步", status: "info", amount: "T+0 生效" }
        ],
        highlight_box: {
          title: "花名册与报销表「时间差」就是最大漏洞",
          before_label: "人工查 Excel 漏人",
          before_text: "部门沿用上季度名单批补贴，离职和刚转内勤的员工混在 300 多行里，财务根本查不过来。",
          after_label: "实时架构 + 白名单硬闸门",
          after_text: "T+0 碰撞最新在职/调岗状态与岗位补贴白名单，离职、跨岗、入职不足月自动算清。"
        },
        verdict_banner: "精准截留 5 名离职/转岗错领 ¥12,000 + 校准 4 名新员工折算差额 ¥1,280"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "各部门提交本季度 318 人外勤与通讯补贴汇总表",
          subtitle: "系统自动拉取 HR 实时花名册与岗位白名单，开启 T+0 交叉核验。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[INPUT] subsidy_claims=318 hr_roster_ver='2026-12-30T09:00'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 秒级比对在职状态、调岗日期与岗位白名单",
          subtitle: "0.08 秒查出 2 名已离职员工与 3 名转内勤岗员工仍占外勤补贴额度。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] 0.08s joined 318 claims x HR_ORG_HISTORY -> 2 TERMINATED, 3 TRANSFERRED",
            "[CALC] prorate_new_hires(4) adjustment=-1280.00 (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 3900,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 核查特批豁免备注与历史工单一致性",
          subtitle: "排除「临时派驻现场支持」等合规豁免备注，确认 5 人无任何书面特批依据。",
          visual_effect: "flash_think",
          highlight_rows: ["R2"],
          tokens_hit: 6200,
          tokens_miss: 1240,
          tokens_out: 330,
          trace_logs: [
            "[CACHE] hr_subsidy_policy_hit=6200 tok",
            "[LLM] deepseek-flash verify_waiver_notes(candidates=5) -> 0 valid waivers"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：剔除离职与转岗冒领 ¥12,000",
          subtitle: "外加 4 名新员工按天精准折算，财务直接导出规则强校验发放名单。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "揪出 2 名离职 + 3 名转岗错领 ¥12,000",
          catch_detail: "部门沿用旧名单申报，AI 碰撞实时 HR 花名册秒揪 2 名 11-12 月已离职员工与 3 名转内勤仍领 ¥800/月外勤补贴人员，单季止血 ¥12,000。",
          catch_banner: "318 人毫秒核清 · 单季防漏损 ¥13,280",
          trace_logs: [
            "[INTERCEPT] remove_ineligible(count=5, saved=12000.00)",
            "[ADJUST] prorated_reduction=1280.00"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "回传修正后发薪明细表并同步 HRBP 知会",
          subtitle: "附每人调岗/离职日期证据链，减少发薪前部门争执。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EXPORT] clean_payout_file='Q4_subsidy_final_313.xlsx' total=242400.00"
          ]
        }
      ]
    },

    M19: {
      id: "M19",
      stage_type: "growth-crm",
      featured: false,
      en_name: "18-Day AI Coaching Camp Supervisor",
      en_tagline: "Silently monitors training groups, detects fake check-ins & rescues stalled learners.",
      hook_badge: "1 人管 8 个陪跑群 · 识破模板凑字打卡",
      case_title: "星图物联网硬件 · 18 天渠道伙伴 AI 陪跑训练营静默督导",
      human_touch_summary: "仅助教在学员情绪卡壳时温情介入 1 句，派任务、判打卡、通报与挽回全自动",
      accuracy_proof: "静默盯防 8 群 196 名学员 · 识破 3 组抄模板/旧图假打卡并将 5 名流失风险学员自动划转挽回",
      baseline: {
        volume_unit: "人次/天",
        default_daily_volume: 196,
        min_daily_volume: 30,
        max_daily_volume: 1200,
        manual_minutes_per_run: 3,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 76,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 128000
      },
      stage_data: {
        app_title: "18 天 AI 陪跑训练营 · 多群静默督导控制台",
        doc_id: "CAMP-2026-D11-G8",
        header_pills: ["在营 8 群 / 196 人", "今日完课率 89.3%", "伪打卡拦截 3 组", "流失预警划转 5 人"],
        rows: [
          { id: "R1", col1: "第 3 群学员 · 作业截图打卡", col2: "图像哈希命中 4 天前其他群学员原图（仅裁剪时间栏）", col3: "盗图假打卡", status: "block", amount: "温和退回" },
          { id: "R2", col1: "第 6 群 2 名学员文本打卡", col2: "语义查重相似度 94% 疑似复制上期优秀作业模板凑字数", col3: "抄模板水贴", status: "block", amount: "引导重写" },
          { id: "R3", col1: "5 名连续 48h 未响应高意向学员", col2: "自动触发流失预警划转专属助教 1v1 破冰，成功挽回 3 人", col3: "自动划转", status: "warn", amount: "挽回 3 人" },
          { id: "R4", col1: "186 名真实打卡学员", col2: "按两阶段 PDCA 标准自动点亮勋章并生成今日鼓励点评", col3: "判定通过", status: "pass", amount: "89.3% 达标" },
          { id: "R5", col1: "晚间进度战报与暖场话术", col2: "8 群独立排版自动推送龙虎榜，次日晨间定时派发 D12 任务", col3: "无人督导", status: "info", amount: "省 3 名助教" }
        ],
        highlight_box: {
          title: "1 个助教盯 2 个群喊破喉咙 → AI 静默盯 8 个群拉满完课率",
          before_label: "人工盯群疲于奔命",
          before_text: "逐条翻聊天记录数打卡、改作业、发榜单，根本发现不了谁在抄模板凑数，高意向学员沉默三天就悄悄退群。",
          after_label: "静默督导 + 查重 + 主动挽回",
          after_text: "自动派任务、静默识别真假打卡、逾期自动划转人工温度挽回，续费与成交转化显著抬升。"
        },
        verdict_banner: "8 群 196 名学员今日完成静默巡检 · 拦截 3 组水贴盗图并自动挽回 3 名沉默学员"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "班主任导入 18 天课程表与两阶段 PDCA 打卡标准",
          subtitle: "系统自动接管 8 个渠道伙伴训练营群，晨间定时推送 D11 实战任务。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CAMP] day=11/18 groups=8 learners=196 task='客户首访话术演练'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 图像哈希查重与连续 48h 静默名单筛查",
          subtitle: "秒扫群内所有打卡截图哈希，命中 1 张盗用 4 天前别群作业图及 5 名沉默学员。",
          visual_effect: "query",
          highlight_rows: ["R1", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PHASH] group3_img matched group1_d7_img (distance=2/64) -> FAKE",
            "[SILENT] 5 learners inactive >48h flagged for rescue (¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 判别打卡语义原创度并生成个性化点评",
          subtitle: "揪出 2 条 94% 相似抄模板回复，同时为 186 名真实打卡学员写出鼓励点评。",
          visual_effect: "flash_think",
          highlight_rows: ["R2", "R4"],
          tokens_hit: 11200,
          tokens_miss: 2800,
          tokens_out: 790,
          trace_logs: [
            "[CACHE] camp_rubric_d11_hit=11200 tok",
            "[LLM] deepseek-flash grade_submissions(count=188) -> 2 template_copies, 186 pass"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：优雅退回 3 组盗图/水贴打卡",
          subtitle: "不让群内公开发难尴尬，改由私聊温和引导学员按真实客户场景补做 1 条。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "识破跨群盗图与 94% 抄模板水贴",
          catch_detail: "人工在 8 个群上千条消息里根本发现不了跨群旧图裁剪重发与抄袭上期模板；AI 全量穿透核查后私聊温柔退回并守住高完课质量。",
          catch_banner: "3 组敷衍假打卡私聊重做 · 零群内尴尬",
          trace_logs: [
            "[INTERCEPT] hold_credit(fake_count=3) dm_coaching_prompt=sent"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "5 名逾期沉默学员自动划转助教 1v1 温度破冰",
          subtitle: "附该学员前 10 天历史痛点摘要，助教开口就能精准击中痛点挽回。",
          visual_effect: "dispatch",
          highlight_rows: ["R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[ROUTE] transferred 5 silent learners -> coach_queue (3 reactivated)"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "8 群自动发布晚间进度战报与暖场激励卡",
          subtitle: "完课率稳定在 89.3%，单名班主任服务容量放大 4 倍。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[IM] broadcast_leaderboard groups=8 done=true"
          ]
        }
      ]
    },

    M20: {
      id: "M20",
      stage_type: "growth-crm",
      featured: false,
      en_name: "Field Visit Spend vs Active ROI Tracker",
      en_tagline: "Links travel/entertain spend to real CRM orders to expose zero-yield zombie accounts.",
      hook_badge: "招待费 ¥2.86 万零询价 · 揭穿僵尸拜访",
      case_title: "星耀储能装备 · BD 拜访费用 × 客户活跃 ROI 归因与低效拦截",
      human_touch_summary: "仅每周自动拉取报销流水与 CRM 活跃数据，销售总监看红榜重排拜访资源",
      accuracy_proof: "关联 1,180 笔差旅招待费 · 揭穿 4 家花掉 ¥28,600 拜访 19 次却零询价的无效客户（2 位联系人已离职）",
      baseline: {
        volume_unit: "笔/天",
        default_daily_volume: 60,
        min_daily_volume: 10,
        max_daily_volume: 350,
        manual_minutes_per_run: 8,
        ai_seconds_per_run: 3,
        hourly_labor_rmb: 92,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 165000
      },
      stage_data: {
        app_title: "BD 拜访招待费 × 客户真实活跃 ROI 归因看板",
        doc_id: "ROI-BD-2026-Q4",
        header_pills: ["归因拜访 1,180 次", "总招待差旅 ¥34.2万", "低效僵尸户 4 家", "高回报标杆 18 家"],
        rows: [
          { id: "R1", col1: "4 家「高招待零转化」客户", col2: "本季花费 ¥28,600 拜访 19 次，零报价/零下单，2 位经办人已离职", col3: "无效烧钱", status: "block", amount: "ROI 0.0×" },
          { id: "R2", col1: "华东工业园 A 组（高活跃）", col2: "投入差旅 ¥8,400，带动新增采购意向订单 ¥126 万", col3: "标杆客户", status: "pass", amount: "ROI 150×" },
          { id: "R3", col1: "重复跨人拜访冲突", col2: "发现 2 名销售同周各自报销拜访同一客户产生双份招待费", col3: "协同重叠", status: "warn", amount: "重复 ¥2,140" },
          { id: "R4", col1: "沉睡高潜但零拜访客户", col2: "近 60 天未拜访却有 11 家曾主动查阅产品规格书", col3: "增量机会", status: "info", amount: "待排拜访" },
          { id: "R5", col1: "下月差旅预算重分配建议", col2: "削减僵尸户无效配额，倾斜至 11 家高潜主动询价户", col3: "增收方案", status: "pass", amount: "预估增收" }
        ],
        highlight_box: {
          title: "老板最扎心的一问：差旅招待费到底花值了没？",
          before_label: "费用与订单两张皮",
          before_text: "报销在财务系统，订单和活跃在 CRM，销售每周汇报都是「进展良好」，老板根本不知道谁在无效蹭饭。",
          after_label: "全链路单客 ROI 归因快照",
          after_text: "自动打通拜访成本与真实下单/询价行为，一眼揪出僵尸拜访、跨人撞单并指引高潜商机。"
        },
        verdict_banner: "已拦截 4 家僵尸客户后续招待审批（季省 ¥28,600）· 推送 11 家高潜未拜访商机"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "销售总监同步本季拜访报销 CSV 与 CRM 活跃表",
          subtitle: "自动按客户统一信用代码关联差旅招待成本、拜访纪要与询价订单曲线。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SYNC] expense_rows=1180 crm_orders=492 active_events=8410"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 计算单客获客维护 ROI 与同周撞单检测",
          subtitle: "精确锁定 4 家 ROI=0.0× 高成本零询价账户及 2 起销售重复撞单报销。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] zero_yield_high_spend(spend>5000, orders=0, quotes=0) -> 4 accounts (¥28,600)",
            "[RULE] same_week_dup_visit -> 2 pairs (overlap ¥2,140)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 通读拜访纪要识别失联信号",
          subtitle: "从「下次再约/对接人换岗」口语备注中识别出 2 位核心经办人已实际离职。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R4"],
          tokens_hit: 9600,
          tokens_miss: 2350,
          tokens_out: 610,
          trace_logs: [
            "[CACHE] bd_roi_rubric_hit=9600 tok",
            "[LLM] deepseek-flash mine_visit_notes(count=19) -> 2 contact_churn signals"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：暂停僵尸户高额招待费用额度",
          subtitle: "阻止销售继续靠低效高频请客消耗公司现金流，同时提醒撞单重复报销。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "揭穿 ¥28,600 零产出僵尸拜访",
          catch_detail: "4 家客户本季花掉 ¥28,600 拜访 19 次却零询价零订单，拜访纪要里甚至隐含 2 位经办人已离职；外加 2 起销售同周撞单重复报销 ¥2,140。",
          catch_banner: "止血无效招待 ¥30,740 · 释放 11 家高潜排期",
          trace_logs: [
            "[INTERCEPT] pause_entertain_quota(accounts=4, reason='ZERO_YIELD_90D')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送高回报资源重分配简报与 11 家高潜清单",
          subtitle: "把每一分差旅招待费从僵尸户精准调向主动看参数的高潜客户。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[REPORT] sent BD_ROI_snapshot_Q4 to sales_director"
          ]
        }
      ]
    }

,

    M21: {
      id: "M21",
      stage_type: "growth-crm",
      featured: false,
      en_name: "6D Content QA & De-AI Rewrite Hub",
      en_tagline: "Screens promo drafts across 6 dimensions, strips AI clichés & flags platform ban-words.",
      hook_badge: "拦截限流违禁词 · 一键去 AI 味改写",
      case_title: "暖灶央厨连锁 · 24 篇小红书/抖音获客文案六维质检与改写",
      human_touch_summary: "运营导入初稿排期表，违禁词拦截、去 AI 套话与复盘简报全自动",
      accuracy_proof: "拦截 1 篇含平台高危绝对化限流词（「稳赚不赔/全网第一」）+ 3 篇浓重 AI 套话排比稿",
      baseline: {
        volume_unit: "篇/天",
        default_daily_volume: 24,
        min_daily_volume: 5,
        max_daily_volume: 150,
        manual_minutes_per_run: 18,
        ai_seconds_per_run: 6,
        hourly_labor_rmb: 80,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 92000
      },
      stage_data: {
        app_title: "多平台内容六维质检与去 AI 味排期中枢",
        doc_id: "CNT-QA-2026-1230",
        header_pills: ["待审文案 24 篇", "违禁红灯 1 篇", "AI 味预警 3 篇", "通过可发 20 篇"],
        rows: [
          { id: "R1", col1: "笔记 #XH-018 · 加盟招商爆文", col2: "命中广告法/平台高危违禁词「稳赚不赔」「全网第一回本」", col3: "封号限流红线", status: "block", amount: "拦截重写" },
          { id: "R2", col1: "短视频稿 #DY-009 / #011 / #014", col2: "AI 套话密度 41%（「不仅是…更是…总而言之赋能生态」）", col3: "AI 味超标", status: "warn", amount: "已去AI味" },
          { id: "R3", col1: "20 篇合规真实门店案例稿", col2: "六维评分（真实度/钩子/合规/去套话/CTA/字数）均 ≥86 分", col3: "通过排期", status: "pass", amount: "准予发布" },
          { id: "R4", col1: "跨平台数据复盘回流", col2: "昨日 B 站实测完播率 +24%，小红书私信成本降至 ¥18.4", col3: "真实复盘", status: "info", amount: "CPL ¥18.4" },
          { id: "R5", col1: "品牌词库防偏离护栏", col2: "自动校准门店名与加盟资质编号，确保口径 100% 统一", col3: "口径一致", status: "pass", amount: "校验通过" }
        ],
        highlight_box: {
          title: "为什么批量用 AI 写获客文案反而越发越限流？",
          before_label: "直出套话易限流",
          before_text: "运营把 AI 稿复制直接发，充满「赋能/闭环/不仅更是」被用户一秒划走，偶尔夹带「第一/稳赚」直接吃平台罚单。",
          after_label: "六维质检 + 广告法拦截 + 人味改写",
          after_text: "先用 0-Token 词库扫死绝对化违禁词，再用 Flash 打分去 AI 味并保留真实门店烟火口吻。"
        },
        verdict_banner: "拦截 1 篇高危广告法违禁稿 + 自动去 AI 味精修 3 篇 · 20 篇高质量稿件直入排期"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "内容运营上传本周 24 篇多平台推广初稿包",
          subtitle: "选定小红书/抖音/B 站发布渠道与连锁餐饮招商合规词库。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[BATCH] loaded 24 drafts channels=['XHS','DOUYIN','BILIBILI']"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 扫描广告法绝对化违禁词与品牌规范词",
          subtitle: "毫秒级命中 #XH-018 中 2 处平台高危封号词及 AI 高频连接词统计。",
          visual_effect: "query",
          highlight_rows: ["R1", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[REGEX] #XH-018 matched banwords=['稳赚不赔','全网第一'] (¥0.0000)",
            "[SCORE] cliche_density > 0.30 on 3 drafts"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 执行六维质检打分并去 AI 味精修",
          subtitle: "保留门店真实坪效细节与自然口语，剔除空洞排比并给出合规替代句。",
          visual_effect: "flash_think",
          highlight_rows: ["R2", "R3"],
          tokens_hit: 11000,
          tokens_miss: 2950,
          tokens_out: 940,
          trace_logs: [
            "[CACHE] brand_tone_6d_rubric_hit=11000 tok",
            "[LLM] deepseek-flash score_and_rewrite(drafts=24) -> 20 pass, 3 rewritten"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断高危限流违禁词直接发出",
          subtitle: "锁死 #XH-018 发布按钮，保护企业主账号免遭限流扣分与合规投诉。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停「稳赚不赔/全网第一」高危封号稿",
          catch_detail: "小红书招商稿 #XH-018 夹带平台红线绝对化承诺词，同时检出 3 篇视频口播 AI 套话密度达 41%；已自动改写为真实门店经营账口吻。",
          catch_banner: "1 篇高危稿拦截 + 3 篇去 AI 味精修完成",
          trace_logs: [
            "[INTERCEPT] block_publish('#XH-018', reason='AD_LAW_BANWORD')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "20 篇过检稿同步进排期并输出跨平台复盘简报",
          subtitle: "昨日投放真实私信成本 CPL 自动汇总回流，持续反哺爆款选题。",
          visual_effect: "close",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] scheduled=20 blocked=1 cpl_yesterday=18.40"
          ]
        }
      ]
    },

    M22: {
      id: "M22",
      stage_type: "growth-crm",
      featured: false,
      en_name: "Interactive Store Floorplan & Rack Studio",
      en_tagline: "Drag-and-drop React+Konva floorplan tool with live fire-aisle & cooling-gap rules.",
      hook_badge: "拖拽改货架秒校验 · 拦下消防窄通道违规",
      case_title: "澄溪茶饮总部 · 120㎡ 标准门店货架平面图可视化与安全校验",
      human_touch_summary: "店长/督导像拼积木一样拖拽货架，合规距离碰撞检测与图纸导出全自动",
      accuracy_proof: "实时拦截消防疏散主通道缩至 0.92m（违反 1.2m 强制国标）及冷柜散热间距冲突，避免装修返工",
      baseline: {
        volume_unit: "店/天",
        default_daily_volume: 10,
        min_daily_volume: 2,
        max_daily_volume: 60,
        manual_minutes_per_run: 45,
        ai_seconds_per_run: 12,
        hourly_labor_rmb: 90,
        legacy_saas_annual_rmb: 18000,
        annual_risk_loss_rmb: 110000
      },
      stage_data: {
        app_title: "交互式门店与展厅货架平面图编辑器 · Konva 引擎",
        doc_id: "LAY-2026-S120-V7",
        header_pills: ["门店面积 120㎡", "货架设备 34 组", "消防净宽标准 ≥1.2m", "冲突告警 2 处"],
        rows: [
          { id: "R1", col1: "消防疏散主通道（B 区→侧门）", col2: "调整岛柜后实测净宽仅 0.92m，低于国家消防强制规范 1.20m", col3: "通道违规", status: "block", amount: "差 0.28m" },
          { id: "R2", col1: "商用冷藏展示柜 #C-03 背后", col2: "贴墙距离仅 3cm（要求 ≥15cm 散热空间），易致压缩机过热", col3: "散热冲突", status: "block", amount: "返工隐患" },
          { id: "R3", col1: "主吧台与出餐动线区", col2: "前场 1.5m 黄金取餐半径畅通无碰撞，支持高峰双列排队", col3: "动线优良", status: "pass", amount: "净宽 1.52m" },
          { id: "R4", col1: "新品陈列端架热力叠加", col2: "基于近 30 天扫码点单热力自动标注高转化黄金视线位", col3: "热力联动", status: "info", amount: "Top 4 货位" },
          { id: "R5", col1: "施工清单与高清图导出", col2: "一键导出带尺寸标注的 SVG/PNG 施工图与货架 BOM 表", col3: "直出图纸", status: "pass", amount: "34 组 BOM" }
        ],
        highlight_box: {
          title: "改一次陈列不用再等设计师熬半天 CAD/PPT",
          before_label: "CAD 慢且易踩返工雷",
          before_text: "店长想挪个货架得画草图发总部等 2 天改图，装修进场才发现通道太窄过不了消防验收，砸墙返工动辄几万。",
          after_label: "浏览器拖拽 + 几何红线秒检",
          after_text: "所见即所得排布 34 组设备，几何碰撞算法实时标红窄通道与散热盲区，一键输出施工 BOM。"
        },
        verdict_banner: "实时拦截消防通道过窄（0.92m）与冷柜散热间距冲突 · 规避门店装修验收返工"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "区域督导拖拽调整 120㎡ 标准店岛柜与冷柜位置",
          subtitle: "在浏览器画布直接增删移动货架组，实时联动尺寸标尺与销量热力层。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CANVAS] moved rack='ISLAND-B2' dx=+0.34m fixtures=34"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 几何碰撞检测消防净宽与设备散热间隙",
          subtitle: "Konva 实时多边形计算所有疏散通道最小净距，瞬间标红两处硬性违规。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[GEOM] aisle_min_width('B->EXIT')=0.92m < 1.20m -> FAIL",
            "[GEOM] chiller_rear_gap('#C-03')=0.03m < 0.15m -> FAIL (¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 综合动线与热力给出最优微调建议",
          subtitle: "建议将岛柜 B2 左移 32cm 并调换端架角度，同时保持高毛利单品曝光率。",
          visual_effect: "flash_think",
          highlight_rows: ["R4"],
          tokens_hit: 6800,
          tokens_miss: 1420,
          tokens_out: 390,
          trace_logs: [
            "[CACHE] store_layout_spec_hit=6800 tok",
            "[LLM] deepseek-flash optimize_placement(conflicts=2) -> shift_b2='-32cm'"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断不达标平面图流入装修施工",
          subtitle: "锁死导出施工图按钮直至消除消防 0.92m 隐患，省去进场后拆改费用。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截消防通道 0.92m 验收必挂方案",
          catch_detail: "调整岛柜后侧门消防疏散通道被压至 0.92m（违规 0.28m），且冷柜 #C-03 背后散热空间仅 3cm 存在烧机隐患，已阻止导出错误施工图。",
          catch_banner: "装修前拦截 2 处硬伤 · 免除万元拆改返工",
          trace_logs: [
            "[INTERCEPT] lock_export(reason='FIRE_CODE_0.92M + CHILLER_GAP')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "应用推荐坐标并一键导出标注图与 34 组 BOM 表",
          subtitle: "同步更新连锁总部标准门店版本库，跨店复用只需 3 分钟。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EXPORT] svg_floorplan + bom_34_items.xlsx generated"
          ]
        }
      ]
    },

    M23: {
      id: "M23",
      stage_type: "growth-crm",
      featured: false,
      en_name: "AI Outbound Voice Reactivation System",
      en_tagline: "Screens DND blacklists, calls dormant clients on compliant lines & escalates hot/angry leads.",
      hook_badge: "拨前拦死 47 个投诉号 · 锁 18 个高意向",
      case_title: "云策企业软件 · 620 名 90 天沉睡老客 AI 合规唤醒外呼闭环",
      human_touch_summary: "仅销售专员承接转来的 18 个高意向与 1 位情绪安抚客户（线路资质客户自备）",
      accuracy_proof: "0-Token 拨前剔除 47 个免打扰/高投诉风险号防封线 · 实时捕获 1 位退费不满老客秒切人工经理",
      baseline: {
        volume_unit: "通/天",
        default_daily_volume: 280,
        min_daily_volume: 40,
        max_daily_volume: 1500,
        manual_minutes_per_run: 4,
        ai_seconds_per_run: 5,
        hourly_labor_rmb: 78,
        legacy_saas_annual_rmb: 24000,
        annual_risk_loss_rmb: 145000
      },
      stage_data: {
        app_title: "AI 沉睡老客户合规外呼激活与情绪路由中心",
        doc_id: "CALL-2026-1230-620",
        header_pills: ["候选沉睡户 620", "拨前拦截 47 号", "实时情绪切换 1 户", "高意向锁单 18 户"],
        rows: [
          { id: "R1", col1: "拨前合规黑名单过滤（47 号）", col2: "命中退订免打扰、近 7 天已外呼、未完结投诉保护期号码", col3: "防封线拦截", status: "block", amount: "剔除 47 号" },
          { id: "R2", col1: "客户 #CL-4092 · 实时语音情绪", col2: "检测关键词「上次问题没解决/要投诉退费」，情绪分 -0.82", col3: "情绪急救", status: "block", amount: "秒切人工经理" },
          { id: "R3", col1: "18 位明确复购/增购意向户", col2: "AI 自动记录版本诉求、预算窗口并推送企微资料包", col3: "高意向分层", status: "pass", amount: "待人工跟进" },
          { id: "R4", col1: "142 位温和待跟进老客", col2: "预约 15 天后再次轻量回访并写入 CRM 沉睡标签", col3: "自动归档", status: "info", amount: "CRM 已回写" },
          { id: "R5", col1: "话术与线路合规说明", col2: "仅对接客户自备合规语音线路，工作时间窗 9:30–18:30 外呼", col3: "合规外呼", status: "pass", amount: "100% 留音" }
        ],
        highlight_box: {
          title: "靠人工电销逐个筛 620 名老客既累又容易炸情绪",
          before_label: "人工外呼盲打",
          before_text: "电话销售情绪波动大、忘查免打扰名单易遭工信投诉封线，打完电话还要手工录 CRM 摘要。",
          after_label: "拨前硬过滤 + 情绪急救 + 意向分流",
          after_text: "0-Token 先拦死投诉保护号，通话中一旦发现不满立刻无缝转人工主管，意向摘要自动写回 CRM。"
        },
        verdict_banner: "拨前剔除 47 个封线风险号 · 秒切安抚 1 位退费不满老客并交付 18 个高意向复购线索"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "运营圈选 620 名 90 天未活跃老客并配置话术树",
          subtitle: "接入客户自备合规外呼线路与工作时间段保护策略。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[TASK] loaded dormant_pool=620 window='09:30-18:30' line='COMPLIANT_SIP'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 拨前严格过滤免打扰与近 7 天已触达号",
          subtitle: "硬拦截 47 个高投诉风险号码，死守合规外呼底线防封线。",
          visual_effect: "query",
          highlight_rows: ["R1", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[FILTER] DND=19 recent_7d=16 open_ticket=12 -> blocked=47 (¥0.0000)",
            "[DIAL] safe_queue=573 active_calls started"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 实时识别通话语义、意向度与情绪分",
          subtitle: "逐轮转写分级打标，锁定 18 个预算明确的增购客户并捕捉负向抱怨词。",
          visual_effect: "flash_think",
          highlight_rows: ["R2", "R3", "R4"],
          tokens_hit: 12400,
          tokens_miss: 2860,
          tokens_out: 680,
          trace_logs: [
            "[CACHE] outbound_script_hit=12400 tok",
            "[LLM] deepseek-flash classify_turn('#CL-4092') -> sentiment=-0.82 '要投诉退费'",
            "[INTENT] A_HOT=18 B_WARM=142"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：负向情绪老客即时熔断AI对话",
          subtitle: "停止机器人继续复读激怒客户，携带历史工单摘要秒转人工客户成功经理。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截 47 个封线号 + 负向老客秒切人工",
          catch_detail: "拨前硬滤 47 个投诉保护/免打扰号杜绝监管投诉；通话中识别老客 #CL-4092 情绪分跌至 -0.82 提出退费，0.3s 熔断机器人并弹窗提醒客户经理温情接管。",
          catch_banner: "零投诉封线 · 危情老客秒切人工保续费",
          trace_logs: [
            "[INTERCEPT] ai_handoff('#CL-4092', target='CSM_MANAGER', priority='URGENT')"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "18 个高意向线索附结构化摘要派发销售跟进",
          subtitle: "销售直接看到对方关心的版本模块、报价区间与最佳回电时间。",
          visual_effect: "dispatch",
          highlight_rows: ["R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[CRM] created 18 hot_opps with full call transcript summary"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "全量录音与分层标签回写 CRM，次月滚动复呼",
          subtitle: "团队无需再盲打冷水电话，专攻 AI 筛选出的高价值临门一脚。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] synced=573 hot_rate=3.1% compliance_incidents=0"
          ]
        }
      ]
    },

    M24: {
      id: "M24",
      stage_type: "growth-crm",
      featured: false,
      en_name: "WeCom Group Ops & Smart Push Engine",
      en_tagline: "Syncs client groups, deduplicates multi-group blasts & pushes tailored catalog cards.",
      hook_badge: "54 个群精准推品 · 拦住 19 人被轰炸 3 次",
      case_title: "麦香烘焙央厨 · 54 个企微加盟客户群合规推品与防骚扰去重",
      human_touch_summary: "运营仅选定新品包与目标标签，官方接口选群去重、落地页推送全自动",
      accuracy_proof: "自动剔除跨 3 群重复命中的 19 位核心加盟商及退订标签户，做到零打扰精准种草",
      baseline: {
        volume_unit: "群次/天",
        default_daily_volume: 54,
        min_daily_volume: 10,
        max_daily_volume: 300,
        manual_minutes_per_run: 9,
        ai_seconds_per_run: 3,
        hourly_labor_rmb: 76,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 88000
      },
      stage_data: {
        app_title: "企微客户群运营与侧边栏合规推品引擎 · 官方 API",
        doc_id: "WECOM-2026-1230-54",
        header_pills: ["目标客户群 54 个", "重复轰炸拦截 19 人", "退订剔除 8 人", "仅官方合规接口"],
        rows: [
          { id: "R1", col1: "跨 3 群重复客户去重（19 人）", col2: "核心代理商同时身处华东/新品/大促 3 个群，直接群发将遭轰炸 3 次", col3: "去重拦截", status: "block", amount: "免骚扰 19 人" },
          { id: "R2", col1: "明确退订/静默标签账号", col2: "自动过滤 8 位标注「勿发新品海报」高净值老客，防止拉黑删友", col3: "防删好友", status: "block", amount: "剔除 8 人" },
          { id: "R3", col1: "企微侧边栏单品一键卡片", col2: "销售对话中自动匹配客户历史品类推荐关联冻烤胚新品落地页", col3: "侧边栏就绪", status: "pass", amount: "1 秒推送" },
          { id: "R4", col1: "到货履约自动关怀提醒", col2: "出库后自动按客户群同步冷运批次到达时间与保存提示", col3: "履约关怀", status: "pass", amount: "54 群同步" },
          { id: "R5", col1: "合规声明校验", col2: "100% 基于企业微信官方开放接口，零破解零外挂防封号", col3: "官方合规", status: "info", amount: "零风险" }
        ],
        highlight_box: {
          title: "私域推品最忌「一通无差别复制粘贴轰炸」",
          before_label: "手工复制易被拉黑",
          before_text: "一个核心老板在好几个群里一天收到 3 遍一模一样的广告，很快烦了直接退群删销售，私域资产白白流失。",
          after_label: "跨群去重 + 标签匹配 + 官方推送",
          after_text: "发送前自动按 UnionID 跨群去重、剔除免打扰标签，只向真正买过相关品类的客户发定制落地页。"
        },
        verdict_banner: "已拦截 19 位核心客户重复轰炸 + 8 位免打扰客户 · 54 群合规新品卡片精准送达"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "私域运营选定冬季烘焙新品包与目标客户标签",
          subtitle: "筹备向 54 个加盟商/企采企微客户群发起合规商品落地页推送。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[TASK] campaign='winter_bakery_pack' target_groups=54 api='WECOM_OFFICIAL'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 跨群 UnionID 去重与免打扰标签剔除",
          subtitle: "秒扫群成员交集与历史触达冷却窗，发现 19 位重群客户与 8 位退订客户。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DEDUP] multi_group_overlap=19 opt_out_tags=8 (¥0.0000)",
            "[RULE] frequency_cap='max 1 push per 72h per unionid'"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 依群历史偏好生成差异化破冰引言",
          subtitle: "避开群发机械感，针对连锁咖啡与西点房两类群分别匹配贴合场景的介绍语。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R4"],
          tokens_hit: 8200,
          tokens_miss: 1760,
          tokens_out: 480,
          trace_logs: [
            "[CACHE] catalog_personas_hit=8200 tok",
            "[LLM] deepseek-flash personalize_hooks(segments=2) -> ready"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断重群轰炸与退订户打扰",
          subtitle: "自动剥离 27 个易触发退群拉黑的触达动作，护住私域核心老客关系。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦住 19 位核心客户被连轰 3 次",
          catch_detail: "跨群去重发现 19 位核心代理同时在 3 个分群内，且 8 位客户带「勿打扰」标签；已自动转为单次精准侧边栏触达并剔除免打扰户。",
          catch_banner: "剔除 27 次风险打扰 · 守护私域留存率",
          trace_logs: [
            "[INTERCEPT] suppress_duplicates(count=19); skip_optout(count=8)"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "调用企微官方群发任务并同步侧边栏单品库",
          subtitle: "零外挂风险，销售顾问一键即可补发规格书与履约到货关怀提醒。",
          visual_effect: "close",
          highlight_rows: ["R3", "R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[WECOM] batch_task_created=true compliant=100%"
          ]
        }
      ]
    },

    M25: {
      id: "M25",
      stage_type: "growth-crm",
      featured: false,
      en_name: "AI After-Sales Triage & Photo Fraud Dedup",
      en_tagline: "Vector-dedups claim photos against history to block reused scams while auto-settling real damage.",
      hook_badge: "旋转 90° 旧图撞库 · 0.14s 识破骗赔",
      case_title: "德康诊断耗材 · 售后自动判责、置信度直赔与举证图防欺诈查重",
      human_touch_summary: "仅低置信灰色争议单转人工客服，其余高置信直赔与欺诈拒赔全自动",
      accuracy_proof: "图像向量查重 0.14s 撞库命中 43 天前已赔原图（仅旋转 90° 去水印），精准直拒 ¥386 欺诈骗赔",
      baseline: {
        volume_unit: "单/天",
        default_daily_volume: 165,
        min_daily_volume: 20,
        max_daily_volume: 900,
        manual_minutes_per_run: 7,
        ai_seconds_per_run: 4,
        hourly_labor_rmb: 75,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 215000
      },
      stage_data: {
        app_title: "AI 售后判责、置信度直赔与图像防欺诈查重台",
        doc_id: "RMA-2026-1230-914",
        header_pills: ["举证图库 18.4 万张", "向量相似度阈值 ≥0.93", "疑似骗赔拦截 1 笔", "自动直赔 92%"],
        rows: [
          { id: "R1", col1: "工单 #RMA-914 · ¥386 破损漏液", col2: "向量查重命中 43 天前单 #SO-2026-88412 已赔原图（旋转 90° 裁剪水印）", col3: "旧图骗赔", status: "block", amount: "直拒 ¥386" },
          { id: "R2", col1: "网图/二次翻拍特征校验", col2: "检测到异常摩尔纹与 EXIF 软件编辑痕迹，欺诈置信分 97.4%", col3: "伪造高危", status: "block", amount: "风控标黑" },
          { id: "R3", col1: "同批次真实运输压损（14 单）", col2: "物流面单清晰、破损新图无撞库、置信度 ≥0.94 秒级直赔并划责承运商", col3: "高置信直赔", status: "pass", amount: "秒赔 ¥2,140" },
          { id: "R4", col1: "1 笔临界争议灰单", col2: "光线暗导致置信度 0.68，自动附对比线索转人工客服终判", col3: "人工复核", status: "warn", amount: "转人工 1 单" },
          { id: "R5", col1: "物流承运商差损自动归责", col2: "按破损位置特征自动打包外箱压溃图生成承运商追偿单", col3: "自动追偿", status: "info", amount: "追偿 ¥1,480" }
        ],
        highlight_box: {
          title: "为什么养几十个售后客服仍天天被人用旧图骗赔？",
          before_label: "人眼记不住 18 万张旧图",
          before_text: "老赖把上个月赔过的破损图转个 90° 裁掉角标再申请一次，客服每天审几百单根本不可能凭记忆撞出来。",
          after_label: "向量图像撞库 + 置信度双轨",
          after_text: "0.14 秒比对历史 18.4 万张举证图拦截旋转/裁剪旧图骗赔；高置信真破损秒批提体验并自动向物流追偿。"
        },
        verdict_banner: "0.14s 撞库截获旧图骗赔 ¥386 并转风控标黑 · 14 笔真实破损秒赔且自动划责物流追偿"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "客户提交 ¥386「试剂盒破损漏液」极速赔付工单",
          subtitle: "附 2 张外箱破损照片，要求免退货直接补发或退款。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EVENT] rma.submitted ticket='#RMA-914' claim=386.00 images=2"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 图像向量查重 0.14s 穿透 18.4 万历史图库",
          subtitle: "EXIF 元数据扫出修图软件痕迹，旋转不变特征向量命中 43 天前已赔原图！",
          visual_effect: "query",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[VEC] 0.14s searched 184,200 embeddings -> HIT '#SO-2026-88412' cosine=0.968",
            "[TRANSFORM] matched after rotate=90° crop_margin=8% (cost=¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 多维置信度打分与物流责任判定",
          subtitle: "同步评估当日批次其他 15 笔售后，识别 14 笔真实压损与 1 笔光线模糊灰单。",
          visual_effect: "flash_think",
          highlight_rows: ["R3", "R4", "R5"],
          tokens_hit: 10800,
          tokens_miss: 2640,
          tokens_out: 640,
          trace_logs: [
            "[CACHE] aftersales_policy_hit=10800 tok",
            "[LLM] deepseek-flash score_claims(batch=16) -> fraud=1 auto_pay=14 manual=1"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4700,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：当场识破旋转旧图欺诈骗赔",
          subtitle: "零人工耗费直接拒赔 ¥386 并保留原图对比指纹，同步拉黑欺诈申诉记录。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "0.14s 撞库识破旋转 90° 旧图骗赔",
          catch_detail: "工单 #RMA-914 上传的破损图与 43 天前单号 #SO-2026-88412 已赔原图向量相似度达 0.968（仅旋转 90° 并裁去水印），欺诈置信 97.4%，已直接拒赔止损。",
          catch_banner: "欺诈骗赔零得手 · 真实破损 14 单秒批直赔",
          trace_logs: [
            "[INTERCEPT] reject_fraud('#RMA-914', orig='#SO-2026-88412', amt=386.00)",
            "[BLACKLIST] account risk_tier escalated -> MANUAL_ONLY"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "高置信 14 单自动直赔并向承运商发起差损追偿",
          subtitle: "自动生成物流外箱压损追偿证据包，帮企业追回本该承运商承担的 ¥1,480。",
          visual_effect: "dispatch",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PAY] auto_refunded=14 total=2140.00",
            "[CLAIM] carrier_recovery_packet=1480.00 created"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "1 笔灰单带证据提示推人工复核，客服人数直降 70%",
          subtitle: "客服只处理 8% 疑难件，好客户体验更爽、坏羊毛无处遁形。",
          visual_effect: "close",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] fraud_blocked=1 auto_resolved_rate=92%"
          ]
        }
      ]
    },

    M26: {
      id: "M26",
      stage_type: "growth-crm",
      featured: false,
      en_name: "Product Video QA & SKU Draft Assistant",
      en_tagline: "Checks supplier product videos for watermarks, missing specs & ban-words while building SKU drafts.",
      hook_badge: "36 条实拍视频秒审 · 拦下竞品水印瑕疵",
      case_title: "振华家居五金 · 36 条供应商新品短视频模板过检与标准化建档",
      human_touch_summary: "仅类目运营抽查最终上架草稿，视频合规质检与属性提取全自动",
      accuracy_proof: "拦截 4 条瑕疵视频（竞品商标水印/缺尺寸铭牌/夸大质保词），其余 32 条自动抽出孔距材质生成 SKU",
      baseline: {
        volume_unit: "条/天",
        default_daily_volume: 36,
        min_daily_volume: 5,
        max_daily_volume: 200,
        manual_minutes_per_run: 14,
        ai_seconds_per_run: 7,
        hourly_labor_rmb: 78,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 66000
      },
      stage_data: {
        app_title: "商品实拍短视频模板过检与标准 SKU 建档台",
        doc_id: "VID-QA-2026-1230",
        header_pills: ["待审视频 36 条", "退回重拍 4 条", "自动建档 32 条", "类目：五金配件"],
        rows: [
          { id: "R1", col1: "视频 #V-014 · 不锈钢阻尼铰链", col2: "第 08s 角落出现竞品商标水印，上架将引发品牌侵权投诉", col3: "水印侵权", status: "block", amount: "退回重拍" },
          { id: "R2", col1: "视频 #V-022 / #V-027", col2: "未展示游标卡尺孔距/厚度关键画面，违反五金类目模板必填项", col3: "缺关键画面", status: "block", amount: "拦截 2 条" },
          { id: "R3", col1: "视频 #V-031 · 口播字幕检测", col2: "含夸大质保违禁词「终身永不生锈」，已标出违规秒数", col3: "违禁口播", status: "block", amount: "驳回修改" },
          { id: "R4", col1: "32 条达标新品视频", col2: "自动抽出 304 不锈钢/孔距 35mm/承重 45kg 生成标准 SKU 草稿", col3: "自动建档", status: "pass", amount: "32 条就绪" },
          { id: "R5", col1: "新品上架周期缩短", col2: "从人工逐条看片手填 3.5 天缩短至 15 分钟批量入库", col3: "上架提速", status: "info", amount: "提速 14×" }
        ],
        highlight_box: {
          title: "新品上架慢的真正元凶：供应商视频五花八门",
          before_label: "人工戴耳机逐条挑错",
          before_text: "运营要从头看到尾检查有没有竞品 logo、拍没拍卡尺、口播违不违规，然后再手工敲几十个参数建 SKU。",
          after_label: "关键帧质检 + 自动提取建档",
          after_text: "按类目模板自动抽帧查水印/缺项/违禁字幕，合格视频秒提取材质尺寸生成规范商品标题与属性草稿。"
        },
        verdict_banner: "拦下 4 条水印/缺铭牌/违禁词视频（带秒数截图）· 32 款新品自动生成标准 SKU 草稿"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "供应商门户批量上传 36 条五金件实拍短视频",
          subtitle: "自动套用「五金配件类目必填画面规范 v3.2」启动过检。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[INGEST] videos=36 category='hardware_fittings' template='v3.2'"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3800,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 校验时长、分辨率、静音与违禁口播词库",
          subtitle: "提取音轨字幕秒拦 #V-031「终身永不生锈」夸大承诺词。",
          visual_effect: "query",
          highlight_rows: ["R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[VIDEO] codec/fps/duration checks PASS on 36/36",
            "[ASR_RULE] #V-031 matched banword='终身永不生锈' at 00:14 (¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4200,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 识别关键帧水印、铭牌缺项并抽属性",
          subtitle: "发现 #V-014 角落竞品商标、2 条缺卡尺尺寸特写，其余 32 条抽出完整 SKU 属性。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R2", "R4"],
          tokens_hit: 11600,
          tokens_miss: 3100,
          tokens_out: 760,
          trace_logs: [
            "[CACHE] hardware_sku_schema_hit=11600 tok",
            "[LLM] deepseek-flash inspect_keyframes(36) -> 1 watermark, 2 missing_ruler, 32 ok"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：退回 4 条侵权/缺项/违禁瑕疵视频",
          subtitle: "每条附精确出错秒数与截图，免去运营反复打电话解释。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停 08s 竞品水印与夸大质保视频",
          catch_detail: "4 条瑕疵视频分别命中竞品商标水印侵权、缺失游标卡尺孔距画面及「终身永不生锈」违规口播，已精准打回防止上架吃侵权罚单。",
          catch_banner: "4 条瑕疵视频精准打回 · 零违规上架",
          trace_logs: [
            "[INTERCEPT] reject_videos(['#V-014','#V-022','#V-027','#V-031'])"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "32 条达标新品自动写入标准 SKU 草稿池待发布",
          subtitle: "标题命名规范、材质、孔距与承重字段 100% 齐全。",
          visual_effect: "close",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PIM] created 32 standardized SKU drafts speedup=14x"
          ]
        }
      ]
    },

    M27: {
      id: "M27",
      stage_type: "ledger-payroll",
      featured: false,
      en_name: "Commission & Deduction Auto-Payroll Engine",
      en_tagline: "Zero-dep parser reads emails/CSVs/Excel deductions, blocking comma-truncation & sign flips.",
      hook_badge: "拦死 Excel 千分位截断与负号反转坑",
      case_title: "捷通城配物流 · 业务员与调度月度提成及多源扣款规则强校验算薪",
      human_touch_summary: "仅薪酬专员一键上传月度邮件/CSV 扣款包并签认总表，清洗核算全自动",
      accuracy_proof: "零三方依赖解析器截获「1,250.00 被截为 ¥1」与「应扣 -¥680 变加薪」两大致命 Excel 灾难",
      baseline: {
        volume_unit: "人/月",
        default_daily_volume: 120,
        min_daily_volume: 20,
        max_daily_volume: 800,
        manual_minutes_per_run: 18,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 92,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 132000
      },
      stage_data: {
        app_title: "业务员底薪提成与多源扣款零依赖算薪引擎 · T+0",
        doc_id: "PAYROLL-2026-12-B120",
        header_pills: ["发薪人数 120 人", "汇入 4 表 + 19 邮件", "解析灾难拦截 3 处", "核对差额 ¥0.00"],
        rows: [
          { id: "R1", col1: "经典千分位截断坑（#EMP-042）", col2: "文本 \"1,250.00\" 险被弱类型脚本按逗号截断误算为 ¥1.00", col3: "截断拦截", status: "block", amount: "挽回 ¥1,249" },
          { id: "R2", col1: "负号方向歧义坑（#EMP-079）", col2: "邮件表格写「应扣金额：-¥680」，负负得正险成倒贴发奖金", col3: "符号反转", status: "block", amount: "挽回 ¥1,360" },
          { id: "R3", col1: "重复邮件扣款单（2 封）", col2: "宿舍水电与违约单在补发邮件内重复出现，哈希去重拦截", col3: "防重复扣", status: "block", amount: "防误扣 ¥540" },
          { id: "R4", col1: "116 名业务员提成阶梯核算", col2: "自动计算底薪 + 阶梯回款提成 + 合法代扣并生成明细条", col3: "规则强校验", status: "pass", amount: "¥1,086,420" },
          { id: "R5", col1: "不可变校验和核对台账", col2: "源文件→清洗中间值→实发总额三栏留痕，支持财务逐分追溯", col3: "审计可查", status: "info", amount: "差额 ¥0.00" }
        ],
        highlight_box: {
          title: "发工资最怕不是算得慢，而是 Excel 里藏着「神仙坑」",
          before_label: "手工合并 20 个来源",
          before_text: "扣款散在微信、邮件附件和多张 Excel 里，一个千分位逗号或负号方向写反，工资表就差几千块引发全员炸锅。",
          after_label: "零依赖确定性解析 + 三重防呆闸门",
          after_text: "专治千分位截断、负号歧义、局部覆盖与重复扣款邮件，算出每分钱都有源头单据哈希背书。"
        },
        verdict_banner: "拦截千分位截断、负号反转与重复扣款 3 大灾难坑（¥3,149 偏差归零）· 一键导出发薪表"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "薪酬专员上传 4 份业绩 Excel 与 19 封扣款邮件包",
          subtitle: "覆盖底薪、阶梯提成、住宿、罚扣与违约分期等多源异构明细。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[INGEST] sources=4 excel + 19 eml files employees=120"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 4000,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 零依赖确定性解析防截断与重复扣款去重",
          subtitle: "严格按 Decimal 定点数解析文本千分位，用邮件附件哈希拦截 2 封重复补发扣款。",
          visual_effect: "query",
          highlight_rows: ["R1", "R3", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PARSE] caught raw='1,250.00' naive_float_would_be=1.00 -> Decimal(1250.00)",
            "[DEDUP] 2 duplicate penalty rows dropped (amount=540.00, ¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 识别非标邮件表头与正负号语义意图",
          subtitle: "读取 #EMP-079 邮件上下文「因迟到误发应扣 -¥680」，确认真实方向为扣减。",
          visual_effect: "flash_think",
          highlight_rows: ["R2"],
          tokens_hit: 7400,
          tokens_miss: 1680,
          tokens_out: 420,
          trace_logs: [
            "[CACHE] payroll_schema_hit=7400 tok",
            "[LLM] deepseek-flash resolve_sign_ambiguity(col='应扣', val='-680') -> DEDUCT_680"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4600,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断 3 大 Excel/邮件算薪灾难",
          subtitle: "合计消除 ¥3,149 双向发错薪风险，全员实发校验和误差严格 ¥0.00。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦死千分位截断与「应扣变加薪」坑",
          catch_detail: "若用常规脚本合并：① \"1,250.00\" 险被截成 ¥1（漏扣 ¥1,249）；②「应扣 -¥680」负负得正变成倒贴发奖金（差额 ¥1,360）；③ 重复补发邮件险多扣员工 ¥540。",
          catch_banner: "3 大隐性算薪雷区归零 · 校验和误差 ¥0.00",
          trace_logs: [
            "[INTERCEPT] reconciled_errors=3 variance_prevented=3149.00 checksum=EXACT"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "生成个人工资核对单并一键导出银行代发 Excel",
          subtitle: "每位业务员可核查自己的提成阶梯与每笔扣款源头，零发薪扯皮。",
          visual_effect: "dispatch",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[EXPORT] generated bank_payout_120.xlsx + 120 employee payslips"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "三栏审计底稿归档备查，月底结薪从 4.5 人天缩至 2 分钟",
          subtitle: "源值、清洗规则与终值全链留痕，CFO 抽查零盲区。",
          visual_effect: "close",
          highlight_rows: ["R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] total_net=1086420.00 audit_diff=0.00"
          ]
        }
      ]
    },

    M28: {
      id: "M28",
      stage_type: "ledger-payroll",
      featured: false,
      en_name: "Multi-Store Monthly Revenue & Bonus Engine",
      en_tagline: "Aggregates multi-tier store KPIs & returns to settle partner payouts without spreadsheet marathons.",
      hook_badge: "28 店月度自动结账 · 拦住退货虚增 ¥1.94 万",
      case_title: "极光潮品连锁 · 28 家直营/联营门店月度绩效与分润结账",
      human_touch_summary: "运营仅导入门店流水 CSV，阶梯系数、退货冲减与确认单生成全自动",
      accuracy_proof: "拦截 2 家联营店退货未冲减虚增提成 ¥19,420 + 1 家新店误套成熟店高系数阶梯",
      baseline: {
        volume_unit: "店/月",
        default_daily_volume: 28,
        min_daily_volume: 5,
        max_daily_volume: 200,
        manual_minutes_per_run: 85,
        ai_seconds_per_run: 5,
        hourly_labor_rmb: 90,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 140000
      },
      stage_data: {
        app_title: "多门店 / 多渠道月度绩效与分润自动结账台",
        doc_id: "SETTLE-2026-12-S28",
        header_pills: ["结账门店 28 家", "总 GMV ¥642 万", "虚增拦截 ¥19,420", "确认单一键发"],
        rows: [
          { id: "R1", col1: "联营店 #S-14 / #S-21（退货未冲减）", col2: "跨月大额退货 ¥194,200 未从本月底基冲减，虚增分润提成", col3: "虚增分润", status: "block", amount: "扣回 ¥19,420" },
          { id: "R2", col1: "新开测试店 #S-27 阶梯系数错配", col2: "开业未满 60 天保护期，手工模板误套用成熟店 1.35× 最高系数", col3: "系数错套", status: "block", amount: "修正 ¥4,680" },
          { id: "R3", col1: "25 家合规达标门店汇总", col2: "按达成率阶梯（0.8×–1.35×）与净实收精确结清", col3: "计算完成", status: "pass", amount: "¥412,600" },
          { id: "R4", col1: "区域督导跨店管理分润", col2: "按门店归属权重自动拆解汇总至 4 位区域总监名下", col3: "权重拆解", status: "pass", amount: "已归集" },
          { id: "R5", col1: "电子确认单批量派发", col2: "28 份独立 PDF 结算单已推送店长签认，零通宵对数", col3: "一键派发", status: "info", amount: "省 39h/月" }
        ],
        highlight_box: {
          title: "终结月底财务与 28 位店长通宵扯皮对数",
          before_label: "人工套公式极易错档",
          before_text: "每家店退货、新老阶梯、达成率都不一样，手工拉表经常漏冲跨月退货或抄错系数，多发的提成要不回来。",
          after_label: "自动净收冲减 + 阶梯硬校验",
          after_text: "先扣齐跨月退款与优惠券再算净 GMV，强制校验开业时长对应系数档位，一键生成独立确认单。"
        },
        verdict_banner: "拦截 2 店跨月退货虚增 ¥19,420 + 修正新店错套系数 ¥4,680 · 28 店确认单就绪"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "运营上传本月 28 家门店 POS 流水与跨月退货表",
          subtitle: "自动加载门店分级属性（新店/成熟店/联营）与阶梯分润系数配置。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[INGEST] stores=28 pos_gmv=6420000.00 returns_sheet=loaded"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 冲减跨月退货并核验开业保护期系数档",
          subtitle: "精确发现 #S-14/#S-21 未扣净 ¥19.42 万跨月退货，且 #S-27 错套 1.35× 系数。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SQL] net_gmv_diff('#S-14','#S-21')=-194200.00 bonus_delta=-19420.00",
            "[RULE] store='#S-27' open_days=41 < 60 => cap_tier=1.00 (was 1.35, ¥0.0000)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 生成门店绩效同比诊断与异常解释",
          subtitle: "用一句大白话向每位店长解释退货冲减与档位差异，减少群内质疑。",
          visual_effect: "flash_think",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 7800,
          tokens_miss: 1620,
          tokens_out: 490,
          trace_logs: [
            "[CACHE] store_commission_rules_hit=7800 tok",
            "[LLM] deepseek-flash write_settlement_notes(stores=28) -> ready"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：阻断 ¥24,100 虚增与错档绩效发出",
          subtitle: "守住连锁分润真实净收口径，防止多发提成难以追回。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "截停退货未冲减虚增提成 ¥24,100",
          catch_detail: "2 家联营店跨月大额退货 ¥194,200 未从基数冲减导致虚增 ¥19,420 提成；新开店 #S-27 误套成熟店 1.35× 最高系数多算 ¥4,680，已全额校准。",
          catch_banner: "单月止损 ¥24,100 虚增发放 · 零通宵对数",
          trace_logs: [
            "[INTERCEPT] clawback_adjust=24100.00 status='CALIBRATED'"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3500,
          actor: "ai_action",
          engine: "auto_action",
          title: "批量派发 28 份独立门店结算确认单并归档",
          subtitle: "店长移动端一键点确认，财务直接导出总表放款。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] dispatched 28 store statements net_payout=412600.00"
          ]
        }
      ]
    },

    M29: {
      id: "M29",
      stage_type: "ledger-payroll",
      featured: false,
      en_name: "Shopfloor Piece-Rate Wage Calculator",
      en_tagline: "Turns daily scan logs into exact piece-rate wages while blocking impossible spikes & double scans.",
      hook_badge: "84 名工人计件秒算 · 拦截 2.8 倍虚报产量",
      case_title: "宏远精密装配 · 3 车间 84 名工人每日计件薪资与异常拦截",
      human_touch_summary: "工人仅手机扫码报工，阶梯单价核算、物理极限校验与工资条全自动",
      accuracy_proof: "拦截单小时虚报 420 件（超出设备理论节拍极限 2.8 倍）及 2 张双班重复扫码批次单",
      baseline: {
        volume_unit: "人/天",
        default_daily_volume: 84,
        min_daily_volume: 15,
        max_daily_volume: 500,
        manual_minutes_per_run: 5,
        ai_seconds_per_run: 2,
        hourly_labor_rmb: 72,
        legacy_saas_annual_rmb: 0,
        annual_risk_loss_rmb: 98000
      },
      stage_data: {
        app_title: "仓储/车间每日计件薪资测算与反作弊中心",
        doc_id: "PIECE-2026-1230-W3",
        header_pills: ["在班人数 84 人", "工种工序 12 类", "物理极限校验 开启", "异常拦停 3 条"],
        rows: [
          { id: "R1", col1: "装配二线工单 #WO-5541（虚报）", col2: "单小时上报 420 件 vs 设备理论节拍上限 150 件/时（超限 2.8×）", col3: "超节拍异常", status: "block", amount: "冻结核查" },
          { id: "R2", col1: "批次码 #LOT-8829（跨班双扫）", col2: "白班 16:48 与夜班 17:12 重复扫描同一合格托盘 600 件", col3: "重复计件", status: "block", amount: "拦截 ¥780" },
          { id: "R3", col1: "81 名正常报工员工日薪", col2: "按工种单价、夜班补贴与阶梯超产系数精准核算入账", col3: "核算完成", status: "pass", amount: "¥24,860" },
          { id: "R4", col1: "次品返工扣减联动", col2: "自动关联质检台返工批号扣减对应工时单价，账目透明", col3: "质检联动", status: "info", amount: "已扣 14 件" },
          { id: "R5", col1: "手机端日薪透明查询", col2: "工人当日下班即可查明本人件数与金额，发薪争议降 90%", col3: "透明公示", status: "pass", amount: "零扯皮" }
        ],
        highlight_box: {
          title: "纸质记件与 Excel 统计：错算扯皮 + 重复虚报",
          before_label: "手工录单盲区",
          before_text: "班长晚上抄几十张报工纸，根本看不出哪张批号被白夜班重复记过，也不知道有没有手误多填一个零。",
          after_label: "扫码唯一码 + 设备节拍物理防呆",
          after_text: "用托盘批次唯一码杜绝双扫，拿机台理论最大节拍拦死虚报与笔误，工人下班手机秒查日薪。"
        },
        verdict_banner: "拦截 2.8 倍超物理节拍虚报 + 2 笔跨班重复扫码（¥780）· 81 名工人日薪已算清"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "车间 84 名工人下班扫码提交当日作业量",
          subtitle: "数据实时进入全栈计件引擎，挂载工种单价表与机台最大产能节拍。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SCAN] received 214 work_order scans workers=84 workshops=3"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 托盘唯一码查重与设备物理节拍核验",
          subtitle: "秒抓 #WO-5541 达理论节拍 2.8 倍及 #LOT-8829 白夜班双扫。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PHYS] '#WO-5541' rate=420/h > machine_max=150/h (ratio=2.8x) -> BLOCK",
            "[DUP] '#LOT-8829' scanned by day_shift & night_shift (600 pcs, ¥780.00)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4000,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 判断超限笔误特征并生成班长复核语",
          subtitle: "识别 #WO-5541 疑为手误将「42 件」多输一个零成「420 件」，标注核查重点。",
          visual_effect: "flash_think",
          highlight_rows: ["R1", "R3"],
          tokens_hit: 6600,
          tokens_miss: 1320,
          tokens_out: 360,
          trace_logs: [
            "[CACHE] shopfloor_rates_hit=6600 tok",
            "[LLM] deepseek-flash diagnose_outlier('#WO-5541') -> likely_10x_typo"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：冻结虚报与跨班重复计件记录",
          subtitle: "避免虚高计件额直接滚入月底发薪池，守护车间公平公信力。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截 2.8 倍超节拍报工与重复扫码",
          catch_detail: "工单 #WO-5541 单小时报出 420 件超出设备极限 2.8 倍；批次码 #LOT-8829 被白夜班重复扫描 600 件（¥780），双双冻结待班长签认修正。",
          catch_banner: "3 条异常精准冻结 · 81 人日薪零争议",
          trace_logs: [
            "[INTERCEPT] hold_entries=['#WO-5541','#LOT-8829'] shift_lead_notified=true"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "推送当日透明计件薪资条并导出车间成本汇总",
          subtitle: "工人手机即可确认本人计件与补贴，月底发薪直接一键封账。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] daily_wage_total=24860.00 exported=true"
          ]
        }
      ]
    },

    M30: {
      id: "M30",
      stage_type: "ats",
      featured: false,
      en_name: "External Expert & Talent Lifecycle Hub",
      en_tagline: "Manages onboarding, renewals, payouts & tax caps for 90+ external consultants with zero spreadsheets.",
      hook_badge: "92 位外聘专家全周期 · 拦下过期 11 天派单",
      case_title: "创想品牌顾问 · 92 位外聘专家/达人全生命周期与结算拦截",
      human_touch_summary: "仅运营在续签大礼包与异常结算单上点确认，入驻巡检、算费与提醒全自动",
      accuracy_proof: "拦截 1 位协议已过期 11 天仍继续派单结算（¥18,000）及重复版权买断费申领单，提前预警个税跨档",
      baseline: {
        volume_unit: "人/天",
        default_daily_volume: 46,
        min_daily_volume: 10,
        max_daily_volume: 300,
        manual_minutes_per_run: 12,
        ai_seconds_per_run: 4,
        hourly_labor_rmb: 88,
        legacy_saas_annual_rmb: 22000,
        annual_risk_loss_rmb: 126000
      },
      stage_data: {
        app_title: "外聘专家 / 顾问全生命周期管家 · 入驻与结算闭环",
        doc_id: "EXP-HUB-2026-92",
        header_pills: ["在库专家 92 位", "协议过期拦截 1 人", "重复版权费 1 笔", "30 天内到期 5 人"],
        rows: [
          { id: "R1", col1: "工业设计顾问 · 韩振宇", col2: "主合作协议已于 12-19 到期（超期 11 天），业务仍继续提交 ¥18,000 结算", col3: "过期派单", status: "block", amount: "拦截 ¥18,000" },
          { id: "R2", col1: "版权买断费申领 #CR-091", col2: "与上月结案单 #CR-064 对应同一图纸交付件编号，疑似重复申领", col3: "重复买断", status: "block", amount: "拦截 ¥6,500" },
          { id: "R3", col1: "劳务报酬年度累计跨档预警", col2: "3 位高频专家距下一档个税预扣跳档仅差 ¥4,000，已自动测算净到手", col3: "税务提示", status: "warn", amount: "提前预警" },
          { id: "R4", col1: "5 位即将到期核心顾问", col2: "自动推送交互式续签大礼包页面与新年度电子签邀请", col3: "自动续签", status: "pass", amount: "已触达 5 人" },
          { id: "R5", col1: "其余 86 位活跃外聘顾问", col2: "档案齐全、NDA 签署有效、结算单价与级别匹配一致", col3: "健康在库", status: "pass", amount: "正常履约" }
        ],
        highlight_box: {
          title: "管几十上百个外聘专家别再用散装 Excel",
          before_label: "手工跟进漏签漏算",
          before_text: "入驻靠微信收简历、续签靠脑子记、费用结算靠手动算税，经常出现协议过期还在派单和图纸买断重复付钱。",
          after_label: "后台 + 移动端 + 入驻大礼包全周期",
          after_text: "自动盯协议到期日、查交付件买断唯一号、算清劳务税档并一键发续签大礼包，全生命周期留痕。"
        },
        verdict_banner: "拦截过期 11 天派单结算 ¥18,000 与重复买断费 ¥6,500 · 5 位到期核心顾问已自动推续签包"
      },
      steps: [
        {
          t_label: "00:00",
          duration_ms: 3300,
          actor: "human",
          engine: "human_trigger",
          title: "项目管理提交本月外聘专家结算批与入驻申请",
          subtitle: "平台同步拉取 92 位顾问主协议、NDA 状态与历史交付件买断编号。",
          visual_effect: "intake",
          highlight_rows: [],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[SYNC] experts=92 pending_settlements=24 onboard_requests=3"
          ]
        },
        {
          t_label: "00:04",
          duration_ms: 3900,
          actor: "ai_rule",
          engine: "rule_0tok",
          title: "0-Token 扫描协议有效期、交付件编号查重与税档",
          subtitle: "秒拦韩振宇过期 11 天结算单与 #CR-091 同件重复版权申领，标记 5 位临期户。",
          visual_effect: "query",
          highlight_rows: ["R1", "R2", "R3"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[RULE] expert='韩振宇' contract_expired=11d payout=18000.00 -> BLOCK",
            "[SQL] asset_id='#FIG-442' already bought in '#CR-064' -> DUP (¥6,500)"
          ]
        },
        {
          t_label: "00:08",
          duration_ms: 4100,
          actor: "ai_flash",
          engine: "deepseek_flash",
          title: "DeepSeek-Flash 生成专家合作评估卡与续签推荐语",
          subtitle: "汇总 5 位到期顾问全年交付评分与准时率，定制交互式续签大礼包文案。",
          visual_effect: "flash_think",
          highlight_rows: ["R4", "R5"],
          tokens_hit: 9200,
          tokens_miss: 2150,
          tokens_out: 610,
          trace_logs: [
            "[CACHE] talent_lifecycle_rules_hit=9200 tok",
            "[LLM] deepseek-flash draft_renewal_kit(experts=5) -> ready"
          ]
        },
        {
          t_label: "00:12",
          duration_ms: 4500,
          actor: "ai_guard",
          engine: "guard_verify",
          title: "精准风控拦截：冻结无协议派单与重复买断款",
          subtitle: "杜绝无合同保障下的外部版权归属纠纷与 ¥24,500 无效支出。",
          visual_effect: "intercept",
          highlight_rows: ["R1", "R2"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          catch_title: "拦截过期 11 天派单与重复买断费",
          catch_detail: "顾问韩振宇协议已过期 11 天仍提交 ¥18,000 结算存在权属无保障风险；版权费 #CR-091 与上月 #CR-064 为同一图纸编号重复请款 ¥6,500，合计冻结 ¥24,500。",
          catch_banner: "冻停 ¥24,500 高危结算 · 杜绝版权权属漏洞",
          trace_logs: [
            "[INTERCEPT] freeze_payouts(total=24500.00, items=['韩振宇','#CR-091'])"
          ]
        },
        {
          t_label: "00:17",
          duration_ms: 3600,
          actor: "ai_action",
          engine: "auto_action",
          title: "自动推送交互式续签大礼包与补签电子签入口",
          subtitle: "移动端门户一键确认档期、保密条款与新年度费率，省去反复发 Word。",
          visual_effect: "dispatch",
          highlight_rows: ["R4"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[PORTAL] dispatched renewal_gift_page to 5 core experts + 1 expired"
          ]
        },
        {
          t_label: "00:21",
          duration_ms: 3400,
          actor: "ai_action",
          engine: "auto_action",
          title: "健康 86 位顾问台账同步财务与税筹提示面板",
          subtitle: "入驻、续签、结算、退库全周期闭环，外聘团队管理井井有条。",
          visual_effect: "close",
          highlight_rows: ["R3", "R5"],
          tokens_hit: 0,
          tokens_miss: 0,
          tokens_out: 0,
          trace_logs: [
            "[DONE] lifecycle_sync=92/92 tax_alerts=3"
          ]
        }
      ]
    }
  };

  root.YumoSolutions.SCENARIOS_A = SCENARIOS_A;
})(typeof window !== "undefined" ? window : globalThis);

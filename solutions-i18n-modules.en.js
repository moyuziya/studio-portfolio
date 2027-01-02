/* YU MO AI LAB — Wave-1 Lazy Module i18n Pack (en)
 * Loaded on demand only when lang === "en" (0 KB overhead for zh-Hans).
 * Covers: 36 volume_unit strings, 60 module cards (M01..M60), 6 flagship theaters.
 */
(function (g) {
  "use strict";
  var NS = (g.YumoSolutions = g.YumoSolutions || {});
  NS.I18N_MODULES = NS.I18N_MODULES || {};
  NS.I18N_MODULES["en"] = {
    version: "20270102b-w1",
    units: {
      "单/天": "orders/day",
      "问/天": "queries/day",
      "百条/月": "100 rows/mo",
      "次/天": "runs/day",
      "SKU次/天": "SKU checks/day",
      "张/天": "sheets/day",
      "笔/天": "txns/day",
      "份/天": "files/day",
      "家/天": "vendors/day",
      "条/天": "items/day",
      "人次/天": "learners/day",
      "篇/天": "posts/day",
      "店/天": "stores/day",
      "通/天": "calls/day",
      "群次/天": "group blasts/day",
      "人/月": "people/mo",
      "店/月": "stores/mo",
      "人/天": "workers/day",
      "岗/月": "roles/mo",
      "次/周": "runs/wk",
      "批次/周": "batches/wk",
      "台/月": "devices/mo",
      "千次/天": "1k calls/day",
      "个/周": "items/wk",
      "个/月": "items/mo",
      "PR/天": "PRs/day",
      "期/周": "cycles/wk",
      "份/周": "reports/wk",
      "项/周": "actions/wk",
      "场/周": "meetings/wk",
      "期/天": "runs/day",
      "家/月": "partners/mo",
      "档/周": "slots/wk",
      "车次/天": "trips/day",
      "表/天": "tables/day",
      "票/天": "claims/day"
    },
    cards: {
      M01: {
        n: "AP & Expense AI Audit Gatekeeper",
        p: "Manual review of AP invoices, claims, and scanned PDFs misses expired contracts, missing seals, wrong payees, and duplicate filings.",
        c: "Deep-reads AP (invoiced or prepaid), travel/expense claims, and refund attachments against company policy while syncing ledgers.",
        u: "Configurable policy rules, redlines, approval channels (Feishu, DingTalk, ERP, web upload), and rejection notice templates.",
        h: "¥128k AP Payout · 3 Hidden Traps Halted",
        a: "Audited 26 scanned pages + invoices + payout ledger — blocked 14-day expired contract, payee mismatch & ¥64,000 overpayment."
      },
      M02: {
        n: "Travel, Mileage & Receipt Pre-Check Gatekeeper",
        p: "High-volume field mileage, tolls, and receipt packets drain finance hours through back-and-forth chasing of missing originals.",
        c: "Validates route mileage, tolls, and original receipts, automatically messaging staff for missing proofs before re-checking.",
        u: "Customizable fuel/mileage rates, toll rules, follow-up message tone, and human escalation thresholds.",
        h: "Inflated Mileage + Split Bills · Auto Follow-Up",
        a: "Caught 174 km inflated mileage, off-schedule toll & split hotel receipts — auto-chased missing itinerary in 1 DM round."
      },
      M03: {
        n: "Universal Approval Pre-Check Rule Engine",
        p: "Companies juggle procurement, seal, capex, and expense forms; building a bespoke audit bot per form is too costly.",
        c: "Config-driven rule engine handling evidence extraction, missing-doc detection, and immutable audit logs across departments.",
        u: "No-code rule tables adapt quickly to procurement, seal, capex, expense, and custom workflow fields.",
        h: "1 Engine for Every Approval · Config & Go",
        a: "YAML/table rules caught missing 3-quote bid, frozen project code, and excess seal copies in 0.2s."
      },
      M04: {
        n: "Small-Claim Auto-Approval Engine",
        p: "Managers waste hours tapping through dozens of compliant sub-¥500 expense claims every day on mobile.",
        c: "Auto-approves 100% policy-compliant small claims with full audit logs while escalating splits, sensitive items, and caps to humans.",
        u: "Tune dollar thresholds (¥300/¥500/¥1,000), whitelist claim types, and daily digest card layouts.",
        h: "141 Auto-Cleared · 7 Split Claims Caught",
        a: "95.3% compliant micro-claims cleared with zero clicks; 100% of threshold-splitting and gift-card claims held for review."
      },
      M05: {
        n: "7×24 Self-Learning Policy Q&A Bot",
        p: "Staff ask HR and finance the same invoice and allowance questions daily, and static bots keep repeating outdated mistakes.",
        c: "Structured rule-based replies for chat/DM plus a daily closed-loop review that turns human replies into fresh validated rules.",
        u: "Ingests company expense, HR, and admin handbooks with department-specific tone across Feishu, WeCom, DingTalk, or web.",
        h: "Learns Daily · Blocks Outdated Policy Replies",
        a: "Blocked 1 retired overseas-allowance answer; daily human-reply distillation cut repeat manual Q&A by 82%."
      },
      M06: {
        n: "Team-Building & Benefits Quota Gatekeeper",
        p: "Checking headcount rosters and rolling monthly allowances by hand causes duplicate claims, departed-staff leaks, and overruns.",
        c: "Verifies active HR status, calculates monthly per-capita caps, deduplicates cross-month claims, and chases missing proof automatically.",
        u: "Configure per-head caps, rollover windows, roster sources (Excel or HR API), and notification channels.",
        h: "6-Month Ledger X-Ray in 0.18s · Zero Leaks",
        a: "Scanned 6 months of ledgers in 0.18s — stopped ¥150 duplicate claim, ¥150 departed-staff leak & ¥60 cap overrun."
      },
      M07: {
        n: "Express Monthly Bill Splitter & Auditor",
        p: "Finance spends 2–3 days each month splitting thousands of courier lines by department and flagging personal or overpriced shipments.",
        c: "Lightweight parser maps monthly courier statements by dept, keyword, or sender, flagging anomalies and exporting split sheets.",
        u: "Upload custom dept/owner mapping tables, unit-price alert thresholds, and finance-ready export headers.",
        h: "1,426 Courier Rows Split in 0.24s",
        a: "Allocated 11 departments in 0.24s — caught 3 late-night residential private parcels & ¥418 air-express misbilling."
      },
      M08: {
        n: "Multi-Dept Budget vs Actual Radar",
        p: "Budget overruns surface only at month-end because budget templates and actual expense exports use incompatible formats.",
        c: "Consolidates budgets and live spend by department and account, tracks burn rates, and sends tiered overrun alerts early.",
        u: "Connects Excel/CSV exports, accounting software, or expense APIs with multi-stage threshold alerts.",
        h: "11-Day Early Warning · ¥64.5k Hidden Overrun",
        a: "Harmonized unposted marketing accruals (¥64,500), correcting a misleading 86.2% burn rate to the real 105.0%."
      },
      M09: {
        n: "Commission & Subsidy Margin Guardrail",
        p: "Stacked promos, affiliate commissions, and subsidies erode gross margin silently before finance catches negative unit economics.",
        c: "Computes real commission and subsidy ratios by category, region, and channel, alerting instantly when margin inverts.",
        u: "Custom margin floors per business line, platform fee formulas, and daily/weekly alert routing.",
        h: "Promo Inversion Alert · Saves ¥5.8/Order",
        a: "Caught stacked coupon + 22% creator commission + return insurance turning a hero SKU to -4.6% margin (¥42k/day saved)."
      },
      M10: {
        n: "Chat PDF Invoice Extractor & Archiver",
        p: "Trade and logistics teams drown in PDF invoices dropped into chat groups, forcing manual downloads, amount entry, and matching.",
        c: "Watches uploaded or chat PDF invoices, extracts tax totals, matches settlement rows, attaches files, and updates billing status.",
        u: "Supports Feishu, WeCom, email, or batch web uploads mapped to your exact settlement ledger columns.",
        h: "Zero Manual Copying · Voided Invoices Blocked",
        a: "Archived 26 valid invoices and synced status in seconds — blocked 1 red-reversed void invoice & ¥1,840 rounding mismatch."
      },
      M11: {
        n: "Shared Budget Pool Anti-Overrun Guard",
        p: "Concurrent submissions in online spreadsheets cause silent double-draws, broken buttons, and duplicate approval records.",
        c: "Formula-based first-come concurrency lock highlights overruns immediately, paired with idempotency hardening for automations.",
        u: "Deploy directly inside Feishu Base or package as a standalone lightweight web budget request portal.",
        h: "Concurrent Pool Lock · ¥13,000 Overrun Blocked",
        a: "3 simultaneous requests totaling ¥55k hit a ¥42k pool — locked the first 2 at 0ms and blocked the 3rd overrun + duplicate trigger."
      },
      M12: {
        n: "AI Contract Redline Workbench",
        p: "Without in-house counsel, external review takes 1–3 days and costs thousands, letting toxic indemnity and payment terms slip through.",
        c: "Upload .docx/.pdf/.doc to receive a risk-graded report in 30–90s plus a native Word redline file with comments (assistive non-lawyer tool).",
        u: "Preload B2B templates and tailor redline playbooks, buyer/seller stances, and RBAC accounts to your industry.",
        h: "38-Page Contract Dissected · Native Word Redlines",
        a: "Parsed 112 clauses — flagged hidden uncapped indemnity, unilateral 15% price hikes & 180-day warranty lock in fine print."
      },
      M13: {
        n: "In-Flight Contract Timeout Patrol Bot",
        p: "Pending approvals stall unnoticed, missed renewals trigger auto-locks, and uncollected stamped originals create legal exposure.",
        c: "Scans active contract lifecycles on schedule, sends deduped action cards to owners on SLA breaches, and publishes weekly rollups.",
        u: "Configurable escalation days, card buttons, and connectors for Feishu, WeCom, DingTalk, or corporate email.",
        h: "48h Auto-Renewal Cliff · ¥3.2M Lock Prevented",
        a: "Flagged 2 stalled contracts 48 hours before auto-renewal (¥3.2M total exposure), eliminating silent year-long lock-ins."
      },
      M14: {
        n: "E-Signature Batch Dispatch & Archiver",
        p: "High-volume vendor, franchise, and contractor agreements mean repetitive form filling, chasing signatures, and filing PDFs.",
        c: "Reads pending lists, validates fields, dispatches e-sign requests, nudges signers, downloads finished PDFs, and updates ledgers.",
        u: "Integrates with your licensed e-sign platform (eSignBao, FDD, Qiyuesuo, etc.) using client-owned API credentials.",
        h: "Pre-Sign Checks · 42 Agreements Auto-Archived",
        a: "Blocked 2 invalid ID checksums & 1 misspelled entity seal before dispatch, preventing unenforceable agreements."
      },
      M15: {
        n: "Payment vs Contract Clause Cross-Auditor",
        p: "Checking cumulative paid totals, milestone proofs, and bank details by hand before wiring funds risks overpayments and fraud.",
        c: "Extracts payment clauses into an audit playbook and cross-checks every payout request against milestones, balances, and bank info.",
        u: "Run standalone or pair with the Contract Redline Workbench with custom milestone rules and overpayment caps.",
        h: "Missing 72h Test Proof · Dual Red-Light Block",
        a: "Halted a ¥265,000 payout missing mandatory Section 8.2 third-party test report and carrying an unapproved bank-routing change."
      },
      M16: {
        n: "Supplier Onboarding & Compliance Patrol",
        p: "Expired licenses, mismatched tax/bank records, and missing certificates expose companies to tax audits and payout risk.",
        c: "Continuously audits new and active vendor master records for required licenses, entity consistency, and expiry alerts.",
        u: "Industry-specific checklists (manufacturing, medical, F&B, trade) with custom advance renewal windows.",
        h: "214 Vendors Audited · Shell-Company Link Found",
        a: "Caught 1 medical license expired 23 days and 1 vendor sharing phone/bank branch details with a blacklisted supplier."
      },
      M17: {
        n: "Enterprise Risk Patrol & Accountability Brief",
        p: "Operational anomalies (dead stock, bad debt, delays) get noticed once and forgotten without owner tracking or proof review.",
        c: "Detects anomalies, dispatches check cards, verifies closure evidence, tracks validity rates, and compiles weekly accountability briefs.",
        u: "Tailored risk thresholds, owner escalation matrices, and branded executive digest layouts.",
        h: "Catches Fake Empty-Attachment Closures",
        a: "Surfaced 3 live risks (incl. ¥420k dead stock) and rejected 1 ticket marked 'resolved' with a blank proof attachment."
      },
      M18: {
        n: "Employee Roster & Subsidy Anti-Fraud Checker",
        p: "Departed, transferred, or desk-bound staff keep receiving field allowances because manual roster checks cannot cover every claim.",
        c: "Cross-references allowance claims against live HR org charts and role whitelists to flag ineligible payouts instantly.",
        u: "Deploy standalone or upstream of AP audit, reading Excel rosters or live HRIS APIs.",
        h: "318 Claims Screened · 5 Ineligible Payouts Held",
        a: "Flagged 2 departed staff & 3 moved to desk roles still claiming field stipends — saving ¥12,000 per quarter."
      },
      M19: {
        n: "18-Day AI Coaching Camp Supervisor",
        p: "In training or franchise camps, 1 TA can monitor only 1–2 chat groups, causing low completion and weak renewal rates.",
        c: "Two-phase PDCA task dispatch, silent homework inspection, check-in scoring, overdue rescue nudges, and daily digest broadcasts.",
        u: "Adapt camp length (7/14/18/30 days), grading rubrics, broadcast styles, and community warm-up prompts.",
        h: "1 TA Runs 8 Groups · Fake Check-Ins Caught",
        a: "Monitored 196 learners across 8 groups — caught 3 copy-pasted/old-photo submissions and rescued 5 at-risk learners."
      },
      M20: {
        n: "Field Visit Spend vs Active ROI Tracker",
        p: "Field teams spend heavily on travel and client dinners, yet leadership lacks visibility into which visits drive real orders.",
        c: "Joins visit expense ledgers with CRM order/activity data to compute true per-account maintenance ROI by rep and region.",
        u: "Accepts CRM order exports and expense CSVs with custom attribution windows and low-yield alerts.",
        h: "¥28.6k Dinners, Zero Orders · Zombie Visits Found",
        a: "Linked 1,180 expense rows — exposed 4 accounts taking ¥28,600 across 19 visits with zero RFQs (2 contacts already left)."
      },
      M21: {
        n: "6D Content QA & De-AI Rewrite Hub",
        p: "Bulk AI marketing drafts sound robotic, trip platform ban-word throttles, and scatter performance metrics across channels.",
        c: "Local web console tracking campaigns, 6-dimension copy QA, cliché/ban-word blocking, daily live metrics sync, and review briefs.",
        u: "Custom brand voice libraries, industry compliance terms, and per-channel reporting templates.",
        h: "Blocks Ban-Words · Strips Robotic AI Clichés",
        a: "Blocked 1 draft using high-risk superlatives ('guaranteed return / #1') and flagged 3 cliché-heavy AI posts before publish."
      },
      M22: {
        n: "Interactive Store Floorplan & Rack Studio",
        p: "Retail, warehouse, and showroom layout updates still rely on static slides or CAD files that take half a day per edit.",
        c: "Browser-based drag-and-drop floorplan studio with zone labels, rack placement, and real-time safety/clearance checks.",
        u: "Extend with sales heatmaps, live inventory overlays, CAD/PDF import-export, and corporate branding.",
        h: "Drag-and-Drop Check · Narrow Fire Aisle Blocked",
        a: "Blocked a layout narrowing the main fire exit to 0.92m (below 1.2m code) and flagged cold-cabinet clearance conflict."
      },
      M23: {
        n: "AI Outbound Voice Reactivation System",
        p: "Dormant customers sit untouched while manual cold-calling burns staff morale, lacks consistency, and leaves unstructured notes.",
        c: "Scores dormant accounts, dials via your compliant voice carrier, classifies outcomes, and routes hot or upset callers to humans.",
        u: "Custom call scripts, dormancy triggers, and CRM sync fields (client supplies licensed telecom line & compliance approvals).",
        h: "47 Complaint Numbers Blocked · 18 Hot Leads",
        a: "0-token pre-filter dropped 47 DND/high-complaint numbers; escalated 1 refund-upset VIP live to a human manager."
      },
      M24: {
        n: "WeCom Group Ops & Smart Push Engine",
        p: "Sales reps copy-paste promos across messy private groups, spamming repeat buyers with poor segmentation.",
        c: "Syncs group metadata, manages shared client pools, powers sidebar single-item pushes, and sends compliant targeted campaigns.",
        u: "Built strictly on official WeCom APIs with custom catalog feeds, customer tags, and send-frequency caps.",
        h: "54 Groups Targeted · 19 Repeat Buyers Shielded",
        a: "Deduplicated 19 key franchisees appearing in 3+ groups and excluded opt-outs for zero-spam precision outreach."
      },
      M25: {
        n: "AI After-Sales Triage & Photo Fraud Dedup",
        p: "High ticket volumes tie up support staff while reused photos, web stock scams, and carrier-fault disputes drain margins.",
        c: "Vector-dedups claim photos against history, scores confidence for auto-payout vs human review, and attributes carrier damage.",
        u: "Tune category payout caps, confidence cutoffs, and automated refund approval limits.",
        h: "Rotated Old Photo Caught in 0.14s",
        a: "Matched a rotated, de-watermarked photo to a 43-day-old settled claim in 0.14s — blocking a ¥386 fraudulent payout."
      },
      M26: {
        n: "Product Video QA & SKU Draft Assistant",
        p: "Inconsistent supplier clips slow down catalog launches and force teams to reject missing-spec or watermarked videos manually.",
        c: "Inspects real-shoot video completeness and compliance by category while extracting SKU specs and standardized listing drafts.",
        u: "Tailored video checklists and attribute schemas for hardware, home, FMCG, industrial gear, or apparel.",
        h: "36 Clips Audited · Rival Watermarks Caught",
        a: "Rejected 4 defective clips (competitor watermark, missing nameplate, overclaimed warranty); drafted 32 clean SKUs automatically."
      },
      M27: {
        n: "Commission & Deduction Auto-Payroll Engine",
        p: "Base pay, tiered commissions, and deductions scatter across emails and spreadsheets, causing costly sign-flip and rounding errors.",
        c: "Zero-dependency parser reads emails, CSVs, and Excel deductions (guarding comma truncation & sign flips) into reconciled payroll.",
        u: "Configure salary structures, commission tiers, deduction rules, and finance-ready disbursement sheets.",
        h: "Stops Excel Comma Truncation & Sign Flips",
        a: "Caught '1,250.00 parsed as ¥1' and '-¥680 deduction flipped to bonus' before monthly payroll release."
      },
      M28: {
        n: "Multi-Store Monthly Revenue & Bonus Engine",
        p: "Settling bonuses and revenue shares across dozens of stores or partners keeps finance and ops up late every month-end.",
        c: "Aggregates KPIs, tiered multipliers, and attainment rates into per-store/per-person statements and confirmation slips.",
        u: "Custom profit-share formulas, maturity tiers, and store mappings over Excel, CSV, or database feeds.",
        h: "28 Stores Settled · ¥19.4k Return Leak Caught",
        a: "Blocked 2 co-op stores claiming ¥19,420 commission on un-deducted returns and 1 new store given mature-tier multipliers."
      },
      M29: {
        n: "Shopfloor Piece-Rate Wage Calculator",
        p: "Paper or spreadsheet piecework logs in warehouses and workshops breed miscounts, disputes, and slow weekly payroll.",
        c: "Full-stack capture of daily task counts mapped to role rates and tier bonuses, generating accurate wage summaries in seconds.",
        u: "Configurable unit rates, shift differentials, overtime curves, and mobile QR entry screens.",
        h: "84 Workers Priced · 2.8× Spike Blocked",
        a: "Flagged 420 pcs/hr entry (2.8× physical machine cycle limit) plus 2 double-scanned shift batch tickets."
      },
      M30: {
        n: "External Expert & Talent Lifecycle Hub",
        p: "Managing 50–200 consultants, creators, or specialists across spreadsheets causes missed renewals, fee errors, and payout delays.",
        c: "Admin console, mobile portal, and onboarding kit covering intake, renewal patrol, fee modeling, payouts, and offboarding.",
        u: "SMS, WeCom, Feishu, or email reminders with custom settlement workflows and white-label portal skins.",
        h: "92 Experts Tracked · Expired Dispatch Blocked",
        a: "Halted an ¥18,000 dispatch on a contract expired 11 days, blocked duplicate buyout claims & alerted tax-bracket jumps."
      },
      M31: {
        n: "AI Recruiting Full-Loop Digital OS",
        p: "High-volume recruiting teams drown in hundreds of resumes and interview chases while legacy ATS suites cost tens of thousands.",
        c: "Full web ATS covering requisitions, hard-rule + AI scoring, interviewer sync, funnel telemetry, and privacy auto-deletion.",
        u: "Tailored competency rubrics, interview loops, scorecards, and authorized resume-pack or channel imports.",
        h: "148 Resumes in 0.12s · 2 Traps Caught (¥0.021)",
        a: "0.12s hard sieve cleared 129 mismatches (¥0.0000); Flash scored 19 survivors, halting 1 timeline fraud + 1 non-compete risk (¥0.021 total)."
      },
      M32: {
        n: "6-Factor Role Risk & Productivity Radar",
        p: "Managers overseeing 50+ field reps rarely spot slipping output, attrition risk, or compliance drift until resignation hits.",
        c: "Scores 6 behavioral and output indicators to surface high-risk roles with regional and manager drill-down views.",
        u: "Tune factor weights, red/amber/green cutoffs, and Excel/database source connectors.",
        h: "30-Day Early Warning · Key Attrition Spotted",
        a: "Scored 86 active roles across 6 factors — flagged 2 high-value flight risks and 2 sharp output-drop accounts early."
      },
      M33: {
        n: "Temp Labor & Driver Freight Settlement Engine",
        p: "Warehouses and fleets settle temp shifts and carrier lanes manually across rate cards, causing endless billing disputes.",
        c: "Calculates temp wages from logs and allocates by volume; settles driver freight from lane rate cards with surcharge rules.",
        u: "Custom rate books, short-haul/overweight/remote surcharges, and cargo-weight allocation formulas.",
        h: "2,418 Temp & Freight Rows Settled in 3s",
        a: "0-token rate engine audited 2,418 lines — blocked 1 duplicate short-haul fee & 1 overweight tier misapplication (¥4,260 saved)."
      },
      M34: {
        n: "Enterprise AI Bill Audit & Cost-Drop Radar",
        p: "Seat and token bills surge fast, yet leadership cannot tell which teams waste spend or which tasks fit cheaper cached models.",
        c: "Ingests multi-channel AI bills into daily dept/bot cards, pinpointing waste and generating safe migration plans (-68% to -89%).",
        u: "Supports gateway APIs or commercial bill CSVs with budget thresholds and Feishu/WeCom/email daily alerts.",
        h: "¥48.6k → ¥5,400/mo (-88.9% Cut)",
        a: "Caught flagship-model weekly-report waste & zero-cache loops — rerouting to cached DeepSeek-Flash saved ¥43,200/mo (88.9%)."
      },
      M35: {
        n: "1-Click Desktop AI Installer & IM Long-Conn Base",
        p: "Employees want AI tools but struggle with environment setup, plugins, internal wikis, and IM bot connections.",
        c: "Double-click Win/Mac installer provisions corporate models, bundled wikis, and zero-public-port long-connection IM bots.",
        u: "Preload handbooks, gateway endpoints, and branded splash screens with tiered seat rollouts.",
        h: "Win/Mac 90s Setup · Zero Public Ports",
        a: "Verified 160 endpoint signatures and configs — detected 3 plaintext personal API keys and rotated them automatically."
      },
      M36: {
        n: "Unified Multi-Model LLM Proxy & Billing Gateway",
        p: "Individual shadow AI accounts leak data while bundled SaaS AI markups cost 40–90× more than direct model APIs.",
        c: "Unified router across DeepSeek, Qwen, Doubao, Claude, and OpenAI with dept quotas, centralized keys, and exact token billing.",
        u: "Role-based model pools, monthly hard spend caps, PII redaction, and corporate SSO integration.",
        h: "Multi-Model Proxy · 40–90× Lower Per-Call Cost",
        a: "Enforced live PII redaction and quota caps — intercepted 1 outbound request carrying confidential pricing and rerouted safely."
      },
      M37: {
        n: "Digital Employee Lifecycle Governance OS",
        p: "Once companies run dozens of bots, nobody knows who owns them, what they spend, which broke, or how to retire orphans.",
        c: "Lightweight private registry managing bot badges, Skill/MCP grants, approval gates, spend caps, health probes, and retirement.",
        u: "Sized for 50–500 staff teams with zero heavy cluster ops; matches your approval matrix and policies.",
        h: "48 Bots Audited · 2 Orphan Write-Bots Halted",
        a: "Inventoried 48 live bots — immediately quarantined 2 orphaned bots still holding production write permissions after staff exits."
      },
      M38: {
        n: "Legacy ERP/CRM Controlled AI Capability Gateway",
        p: "Teams want AI connected to ERP/CRM/WMS data, yet fear hallucinations deleting records or mutating production unchecked.",
        c: "Wraps legacy APIs into signed CLI/MCP tools with read/write separation, mandatory 2-step human confirm, and replayable audits.",
        u: "Adapts Kingdee, Yonyou, Wangdiantong, or bespoke ERPs into governed capability catalogs and role permissions.",
        h: "Signed MCP Tools · 2-Step Confirm Guards ERP",
        a: "HMAC signing + read/write isolation stopped 1 hallucinated 'zero out safety stock' batch write before execution."
      },
      M39: {
        n: "Persistent AI Memory Hub & Team Skill Market",
        p: "Top performers' winning prompts die inside private chats, forcing teams to repeat context and lose organizational AI know-how.",
        c: "Extracts structured business memory for cross-tool MCP recall and hosts a versioned team Skill marketplace.",
        u: "Department-scoped memory ACLs compatible with major desktop AI assistants and internal agents.",
        h: "Cross-Session Memory · Shared Team Skills",
        a: "Stripped client PII & deduped entries — blocked 1 stale pricing Skill from overwriting current policy across teams."
      },
      M40: {
        n: "Private Enterprise Wiki & Ontology Q&A Vault",
        p: "Policies, SOPs, and engineering specs scatter across folders; generic search misses context and LLMs fabricate answers.",
        c: "Private document and ontology Q&A with @-scope locking, ad-hoc attachment reading without indexing, and strict citation anchors.",
        u: "Custom chunking strategies, entity dictionaries, dept access control, and branded web portal.",
        h: "Citation-Locked · Blocks Superseded SOPs",
        a: "Entity + version-lock check blocked 1 citation to a revoked 2024 weld-tolerance spec — 99.4% citation accuracy."
      },
      M41: {
        n: "Internal Vibe-Coding App Hosting Platform",
        p: "Staff build handy AI mini-apps on laptops, then stall on servers, domains, databases, and security — leaving tools unused.",
        c: "Container-based internal PaaS with 1-click deploy, DB viewer, encrypted env vars, and role-based access control.",
        u: "Integrates corporate SSO and internal intranet domain routing out of the box.",
        h: "60s Safe Internal Deploy · Zero Shadow Apps",
        a: "Pre-deploy container scan caught 1 internal quoting tool with a hardcoded DB password exposed publicly."
      },
      M42: {
        n: "AI Service Desk 2.0 & Regression Eval Harness",
        p: "Support engineers handle repetitive tickets and weekend alerts; prompt edits silently break previously solved issues.",
        c: "7×24 alert/ticket triage inspecting logs and APIs, paired with historical replay eval scoring accuracy, latency, and cost.",
        u: "Tailored eval rubrics and diagnostic tools for IT desks, SaaS support, or e-commerce care teams.",
        h: "300-Ticket Replay · Zero Prompt Regressions",
        a: "Replayed 300 real tickets — caught a prompt tweak dropping refund-policy accuracy from 96% to 79% before release."
      },
      M43: {
        n: "AI-Native Dev Pipeline & Cross-Repo Code MCP",
        p: "20–200 engineer orgs adopt AI coding but risk quality drift, opaque legacy repos, and no way to measure real output gains.",
        c: "Multi-agent spec-to-deploy pipeline, cross-repo Code Wiki MCP server, and engineering-equivalent scoring benchmarks.",
        u: "Tuned to your GitLab/GitHub stack, lint/test gates, coding standards, and team enablement workshops.",
        h: "Cross-Repo MCP · Breaking PRs Blocked",
        a: "Traced 14 microservices via MCP — blocked 1 PR altering a shared tax-rounding field across 6 downstream billing repos."
      },
      M44: {
        n: "Enterprise AI Operations OS (Multi-Tenant Flagship)",
        p: "Strategy, OKRs, SOPs, wikis, and daily briefs sit in disconnected tools, losing context whenever key managers change.",
        c: "3-pane Agent workbench, CEO cockpit, strategy-to-SOP tree, wiki, PostgreSQL RLS tenant isolation, quotas & Win/Mac desktop app.",
        u: "White-label private deployment isolating group/subsidiary tenants with encrypted multi-model configs.",
        h: "PostgreSQL RLS · Strategy-to-SOP Live OS",
        a: "Row-level security blocked 1 subsidiary query attempting to probe unannounced group M&A floor pricing."
      },
      M45: {
        n: "CEO Single-Pane Command Tower & Value Dispatch",
        p: "Cross-dept work moves through chaotic chat threads, hiding blockers and leaving zero proof of what each action delivered.",
        c: "Unified org efficiency tower plus ticket dispatch and value-scoring ledger turning anomalies into owned SLA actions.",
        u: "Matches your org chart, ticket state machine, and value-point compensation formulas.",
        h: "Zero Chat Chasing · Auto SLA & Value Scoring",
        a: "Audited 114 live cross-dept tickets — intercepted 1 duplicate value-point claim trying to double-book credit."
      },
      M46: {
        n: "Strategic OKR Cockpit & Auto Metric Relay",
        p: "Annual goals fail to cascade to weekly milestones while manual slide updates cherry-pick green metrics.",
        c: "Visual OKR tree with RAG alerts, causal review views, and automated metric relays syncing spreadsheets into live storage.",
        u: "Supports quarterly, bi-monthly, or monthly cycles with flexible department trees and data feeds.",
        h: "Live DB-Verified OKRs · No Slide Sandbagging",
        a: "Reconciled slides against raw orders — caught 1 manual tweak counting unsigned LOIs to inflate attainment by 18%."
      },
      M47: {
        n: "Excel-to-Dual-Screen Executive BI Dashboard",
        p: "SMEs without BI engineers keep data in messy spreadsheets while executives want clean PC and mobile trend views.",
        c: "Upload Excel files to auto-clean schemas and refresh a sleek dual-screen desktop + mobile executive dashboard in seconds.",
        u: "Custom KPI cards, trend visuals, report templates, and corporate branding.",
        h: "Drop Excel → Dual-Screen BI in 12s",
        a: "Sniffed merged cells, hidden rows & bad sums — caught 1 hidden subtotal double-counting East China profit by ¥148k."
      },
      M48: {
        n: "Special-Project Board & Daily/Weekly Chase Loop",
        p: "Clearance, pricing, and turnaround tasks get assigned in meetings and quietly stall before next week's check-in.",
        c: "Generates sleek multi-view boards and concise progress cards, auto-chasing overdue items with full closure trails.",
        u: "Adapts to Feishu, WeCom, DingTalk, or web trackers with custom sprint metrics and nudge cadences.",
        h: "No Dropped Actions · Auto Overdue Chasing",
        a: "Cross-checked shipment logs against 'done' ticks — caught 2 items marked cleared with zero outbound inventory."
      },
      M49: {
        n: "Morning Data Validation & Daily/Weekly P&L Brief",
        p: "Ops and finance spend 2 hours every morning merging sheets and checking anomalies; briefs stop whenever staff take leave.",
        c: "Scheduled pull validates merged cells, missing stores, and spikes before delivering CEO morning & weekly P&L briefs.",
        u: "Connect SQL or Excel sources and curate the 5–8 core metrics executives check each morning.",
        h: "07:30 Verified Brief · Never Misses a Day",
        a: "Ran 14 integrity checks before 07:30 — caught missing overseas return imports that would have inflated gross margin."
      },
      M50: {
        n: "Multi-Sheet Auto-SQLite Ingestion & Review Writer",
        p: "Mixed daily, cumulative, and subtotal rows across spreadsheets force hours of fragile VLOOKUP work before every review.",
        c: "Detects row grain and formulas, loads sheets safely into SQLite, executes SQL joins, and drafts structured review docs.",
        u: "Custom multi-table join templates producing weekly or monthly executive analysis packs.",
        h: "Zero VLOOKUPs · Grain-Safe Review Reports",
        a: "Separated daily vs cumulative rows — halted a 30× reporting error treating 30-day totals as single-day volume."
      },
      M51: {
        n: "Exec Pre-Meeting 3-Source Brief & Unread Guard",
        p: "Packed calendars and 1,000+ daily chats bury urgent asks, leaving executives unprepared minutes before key meetings.",
        c: "Synthesizes calendar, chats, and prior minutes into a 1-min brief, automates daily/weekly recaps, and escalates VIP unreads.",
        u: "Custom VIP watchlists, plain-spoken summary tone, and quiet-hour delivery schedules.",
        h: "1-Min 3-Source Brief · Zero Missed VIP Asks",
        a: "Scanned calendar + 42 threads + prior notes — surfaced 1 urgent 'bid withdrawal ultimatum' buried in 380 messages."
      },
      M52: {
        n: "Multi-Person Calendar Intersection & Review Scheduler",
        p: "Finding one shared slot for 5–10 stakeholders across reviews or interviews wastes half a day of group messaging.",
        c: "Checks 3–5 workdays of shared availability, confirms preferred slots with presenters, and books invites automatically.",
        u: "Works with Feishu, DingTalk, or corporate calendars with configurable role constraints and buffers.",
        h: "7-Person Slot Locked in 3s · Zero Back-and-Forth",
        a: "Evaluated 7 calendars + timezones + rest buffers — blocked a slot that would leave the chief scientist with zero breaks."
      },
      M53: {
        n: "Biz Design Knowledge Hub & Global Intel Feed",
        p: "Leaders browse a dozen news feeds daily for competitor and policy moves while internal strategy docs stay hard to search.",
        c: "Aggregates daily global industry/policy/competitor intel visually alongside a searchable internal strategy document portal.",
        u: "Custom industry keyword feeds, source trust tiers, and morning executive digest pushes.",
        h: "5-Min Morning Intel · Fake Rumors Filtered",
        a: "Cross-verified multi-source credibility — blocked 1 fabricated 'instant EU tariff doubling' rumor before stocking panic."
      },
      M54: {
        n: "Supply-Chain Co-Op & Dual-Ledger Settlement Desk",
        p: "Wholesale, FMCG, and brand co-op teams spend days reconciling multi-warehouse stocks, QC, claims, and two ledger versions.",
        c: "Postgres+API+Web desk handling orders, QC, profit views, penalties, and 1-click Supplier + Finance P&L Excel exports.",
        u: "Built for regional distributors in FMCG, home, hardware & materials with custom payment cycles and GL codes.",
        h: "Dual Formal Excels · Zero Reconciliation Drift",
        a: "Balanced 3,620 Postgres rows — caught 1 omitted rolling after-sales deduction (¥16,400) & 1 double-charged penalty."
      },
      M55: {
        n: "Chain Promo Margin & Price-Inversion Guard",
        p: "Multi-store weekly promos frequently stack below cost, breach subsidy ceilings, or trigger avoidable hero-SKU stockouts.",
        c: "Read-only audit checks promo plans against margin floors, inversions, and multi-warehouse safety stock without editing live prices.",
        u: "Connects SKU price/inventory CSVs or APIs with custom margin floors and subsidy limits.",
        h: "Pre-Launch Read-Only Guard · Zero Price Bugs",
        a: "0-token post-coupon net price check caught 2 hero SKUs priced below landed cost before campaign go-live."
      },
      M56: {
        n: "Multi-Tenant Trade & Coupon Budget Platform",
        p: "Regional wholesalers need tiered pricing, coupon budget pools, and stock alerts, yet building from scratch costs millions.",
        c: "Modular middle-office covering product standards, tiered regional pricing, coupon pools, stock alerts, and tenant RBAC.",
        u: "Deploy your single highest-pain module lightly in phases or co-deliver larger enterprise rollouts.",
        h: "Modular Commerce Core · Skip Million-Yuan R&D",
        a: "Atomic coupon-pool deduction blocked a high-concurrency burst from over-issuing — capping liability strictly at ¥85,000."
      },
      M57: {
        n: "Delivery SLA Exception Agent & Dispatch Tower",
        p: "Late dispatches, missed driver scans, low loads, and damage surface only after angry customers call to complain.",
        c: "Monitors dispatch, GPS, scan gaps, delivery, and load rates, auto-opening SLA tickets routed to owners before escalation.",
        u: "Connects existing TMS/GPS exports or webhooks with custom SLA milestones and escalation chains.",
        h: "3-Hour Early SLA Tickets · Fewer Complaints",
        a: "Tracked 84 live TMS/GPS trips — caught 1 urgent factory shipment off-geofence 52m with a missed sign-off scan."
      },
      M58: {
        n: "Online-Sheet-to-ODS Daily Warehouse Middleware",
        p: "Operational teams capture vital metrics in online sheets that stay trapped outside BI warehouses as isolated silos.",
        c: "Incremental/full daily sync from online sheets into MySQL/Postgres/SQLite with schema mapping, type checks, and retry alerts.",
        u: "Config-driven multi-table sync schedules, schema guards, and instant failure alerting.",
        h: "End Sheet Silos · Schema Drift Guarded",
        a: "Type-guard blocked a staff edit changing a numeric 'Amount' column to text units before it crashed nightly ETL."
      },
      M59: {
        n: "Real-Shoot Video Factory & Stockout Restock Bot",
        p: "Factories and wholesalers lack editing bandwidth and miss cross-platform sell-out spikes that lose repeat orders.",
        c: "Auto-edits real footage (no fake renders) with captions, voiceover, and compliance checks, plus urgent cross-channel restock alerts.",
        u: "Category templates for hardware, home goods, industrial parts, and beverages matching platform specs.",
        h: "Real Footage · Compliant Edits + Restock Alerts",
        a: "Pre-flight check intercepted 1 clip using ban-word 'brightest online' risking shadow-bans, auto-rewriting cleanly."
      },
      M60: {
        n: "Pharma Cold-Chain Temp & Visual Damage Audit",
        p: "Pharma cold-chains, central kitchens, and precision storage face temperature disputes and fake cargo-loss claims.",
        c: "Pairs 2–8°C IoT excursion alerts with arrival photo pHash dedup to verify true damage and archive loss ledgers.",
        u: "Custom thermal bands, alerting windows, and visual verification rules for pharma, central kitchens, or precision warehousing.",
        h: "2–8°C Excursion Radar · Old-Photo Claims Blocked",
        a: "IoT temp stream + pHash/vector match blocked 1 reused 19-day-old damage photo claiming ¥18,600 in false loss."
      }
    },
    theaters: {
      M31: {
        ct: "Huadong Precision · Embedded Controls Engineer End-to-End AI Hiring Loop",
        ht: "Only 2 light hiring-manager touches (1-sentence brief + Top-3 sign-off); screening, scheduling & initial checks run automatically.",
        app: "SmartHire OS · Private Enterprise ATS Closed-Loop Workbench",
        pills: ["148 Resumes In", "129 Filtered (0-Tok)", "19 Flash Scored", "Top 3 Locked"],
        vd: "Loop complete — Top-3 candidate decision cards sent to hiring manager with privacy consent & 1-click deletion links.",
        hb: {
          t: "Two Hidden Traps Manual Screening Misses (Flash Semantic X-Ray)",
          bl: "Manual PDF Reading",
          bt: "Scanning 148 PDFs takes ~9 hours. Big-brand titles lure HR straight to interviews—catching timeline fraud or non-competes only at offer stage.",
          al: "0-Token Rules + Flash X-Ray",
          at: "0.12s hard sieve cuts 87% noise (¥0.0000); full-loop AI run costs just ¥0.021 while flagging both high-risk candidates immediately."
        },
        rows: {
          R1: ["Lu Jinghang · Sr. Embedded Eng", "6y STM32/CAN bus · 3 social-security periods verified · AI screen 91", "Top 1 Pick", "94 pts"],
          R2: ["Xu Jingwen · Motion Control Lead", "5y EtherCAT servo mass-prod · Open-source code style matches · AI screen 88", "Top 2 Pick", "91 pts"],
          R3: ["Song Zixuan · Industrial Gateway Eng", "4y RTOS low-power tuning · Salary fits target band · AI screen 85", "Top 3 Pick", "87 pts"],
          R4: ["Ma Chengze · Embedded Architect (Suspect)", "Claims 2023–2025 LiDAR mass-prod; patent & paper dates inverted 11 mos", "Timeline Fraud", "Blocked"],
          R5: ["Han Xuyan · Servo Algorithm Specialist (Risk)", "Current rival in Yangtze servo sector; left 3 mos ago with no non-compete waiver", "Non-Compete", "Blocked"],
          R6: ["Remaining 129 Resumes (Archived)", "Under-exp 68 · Non-local 34 · Duplicate MD5 19 · Blacklist 8", "0-Tok Sieve", "¥0.0000"]
        },
        steps: [
          { t: "Hiring manager sends a 1-sentence brief (Human Step 1)", s: "Typed: '1 embedded eng, 3y+ STM32/CAN, ¥22–30k, Suzhou onsite' — zero 18-field ATS forms." },
          { t: "Template engine drafts JD & ingests 148 inbound resumes", s: "Builds competency JD and parses 148 PDF/Word resumes across careers site, referrals & licensed boards." },
          { t: "0-Token hard rules cut 129 mismatches in 0.12s (¥0.0000)", s: "Indexed SQL checks experience, city, MD5 dedup & blacklist — cutting LLM volume by 87.2%." },
          { t: "DeepSeek-Flash scores 19 survivors & blocks 2 high-risk traps", s: "Full-loop AI cost totals ¥0.021: flags 11-mo timeline inversion & active rival non-compete instantly.", cb: "2 High-Risk Candidates Blocked (Fraud + Non-Compete)", cd: "Ma Chengze's project dates invert public patents by 11 mos; Han Xuyan exited a rival servo maker 3 mos ago without a waiver. Full-loop AI spend: ¥0.021." },
          { t: "Auto-schedules Top 5 & scores 15-min async voice screens", s: "Matches interviewer calendars, runs structured audio screens, and builds competency radars." },
          { t: "Delivers Top-3 decision cards for final sign-off (Closed Loop)", s: "Summarizes comparison cards, comp bands & 2nd-round probes; one click books finals & sends polite declines." }
        ]
      },
      M06: {
        ct: "Zhenhua Hardware · 12-Person Team-Building Claim ¥1,860 Ledger X-Ray",
        ht: "Zero manual attachment opening by finance — 0.4s automated audit returns evidence-backed rejection with ticket IDs.",
        app: "Corporate Benefits & Expense Desk · 6-Month Ledger X-Ray",
        pills: ["Claimed ¥1,860", "12 Staff Listed", "Cap ¥150/head", "Scan: 6 Months"],
        vd: "Blocked ¥360 in ineligible claims (duplicate + departed + cap overrun) — applicant notified with exact ticket IDs.",
        hb: {
          t: "6-Month Historical Ledger Hit (Top Manual Blindspot)",
          bl: "Manual Spreadsheet Audit",
          bt: "Checking 12 handwritten names against 6 months of cross-dept outings and HR exits takes 14 min/claim and still misses duplicates.",
          al: "0.18s Full-Roster SQL X-Ray",
          at: "Composite index pinpoints Zhang Mingyuan's #TB-2026-0419 duplicate, Li Haoran's Dec 5 exit & ¥60 excess with zero hallucination."
        },
        rows: {
          R1: ["Zhang Mingyuan · Assembly Team 1", "Active · Already claimed ¥150 on Dec 12 outing #TB-2026-0419", "Duplicate", "Block ¥150"],
          R2: ["Li Haoran · QC Line", "Separated Dec 05 (synced live from HR roster)", "Departed", "Block ¥150"],
          R3: ["Per-Capita Excess Delta", "10 eligible staff cap ¥1,500 vs claimed total ¥1,860", "Over Cap", "Cut ¥60"],
          R4: ["Chen Yutong + 9 Others", "Active status verified · Zero duplicate claims in past 6 mos", "Compliant", "Approve ¥1,500"],
          R5: ["Dining E-Invoice #7742081", "Valid tax ID, entity title & current-month billing window", "Verified", "Tax OK"],
          R6: ["Net Adjustment Summary", "Claimed ¥1,860 → Evidence-backed approval ¥1,500", "Total Cut", "Saved ¥360"]
        },
        steps: [
          { t: "Admin submits ¥1,860 claim for 12 staff (Only human step)", s: "Uploads handwritten sign-in photo & dining receipt; finance never opens a single file." },
          { t: "DeepSeek-Flash transcribes handwritten names & invoice fields", s: "Maps 12 names to employee IDs and checks invoice header, tax ID & date." },
          { t: "0-Token SQL scans 6 months of ledgers & HR exits in 0.18s", s: "Cross-dept deduplication plus live employment status check at zero token cost." },
          { t: "Precision intercept: duplicate + departed + cap overrun", s: "10 eligible staff × ¥150 = ¥1,500 approved; ¥360 cut with immutable ticket-ID proof.", cb: "Blocked Cross-Claim Duplicate & Departed-Staff Leak", cd: "6-mo scan hit: (1) Zhang Mingyuan claimed ¥150 on #TB-2026-0419 (Dec 12); (2) Li Haoran exited Dec 05; (3) ¥60 over cap. Total cut: ¥360." },
          { t: "Auto-sends proof-backed return card via IM DM", s: "Links #TB-2026-0419 & exit date; applicant confirms ¥1,500 re-posting in one click." },
          { t: "Locks monthly quotas live to block any second claim", s: "Marks all 10 eligible employees as used for the month across every department." }
        ]
      },
      M12: {
        ct: "Kangtai MedTech · 38-Page Laser Welding Equipment Purchase Contract",
        ht: "Drag-and-drop .docx/.pdf upload — risk-graded report & native Word redline file in 48s (assistive, non-lawyer tool).",
        app: "AI Contract Redline & Native Word Comments Workbench · Buyer Stance",
        pills: ["38 Pages / 112 Clauses", "Deal ¥2.4M", "Stance: Buyer", "3 Critical / 2 Medium"],
        vd: "112 clauses parsed — 3 critical traps blocked & native Word redline .docx generated (assistive tool, not legal counsel).",
        hb: {
          t: "¥3,000 / 3-Day Outside Counsel → 48s Native Word Redlines",
          bl: "Manual 38-Page Skim",
          bt: "Rushed sales teams skim main pages and miss uncapped liability, unilateral price hikes & IP traps buried in Appendix 3 fine print.",
          al: "Laser Split + Dual-Stage Redlining",
          at: "0-Token validates seller licenses & ratios first; Flash redlines every buyer risk and outputs ready-to-send .docx track changes."
        },
        rows: {
          R1: ["p.27 Appendix 3 · §14.3 Fine Print", "\"Buyer bears uncapped joint liability for indirect downtime losses\"", "Uncapped Liability", "Critical · Edit"],
          R2: ["p.19 Pricing · §7.2", "\"Seller may unilaterally raise price up to 15% if alloy rises >5%\"", "Price Hike Clause", "High · ¥360k Risk"],
          R3: ["p.9 Payment & Acceptance · §4.4", "\"Dispatch notice counts as initial acceptance; warranty claims locked 180d\"", "Toxic Payment", "Critical · Edit"],
          R4: ["Seller Special-Equip License", "License TS2210**** expires in 19 days vs 90-day delivery lead time", "Expiring License", "Add Extension"],
          R5: ["Reverse IP Ownership Clause", "Custom fixture drawing improvements default solely to Seller", "IP Exposure", "Redlined"],
          R6: ["Native Word Comment Output", "Embedded 5 track-change edits + replacement text + assistive disclaimer", "Export .docx", "1-Click Download"]
        },
        steps: [
          { t: "Manager drags in 38-page equipment purchase contract (.docx)", s: "Selects Buyer Protection stance & precision-equipment redline checklist." },
          { t: "0-Token splits 112 clauses & checks license expiry dates", s: "Instantly catches seller license expiring in 19 days & skewed penalty ratios." },
          { t: "DeepSeek-Flash scans all 38 pages incl. fine-print appendices", s: "Compares against cached buyer redlines for hidden indemnity, pricing, acceptance & IP risks." },
          { t: "Precision intercept: Appendix 3 uncapped liability caught", s: "Pins exact page/line citations (zero hallucination) and blocks signing on 3 critical traps.", cb: "Flagged p.27 Uncapped Liability + 15% Unilateral Price Hike", cd: "Main text reads mild, yet Appendix 3 buries uncapped joint liability, §7.2 grants 15% price hikes (¥360k exposure), and §4.4 locks warranty disputes for 180 days." },
          { t: "Flash drafts 5 negotiation-ready buyer replacement clauses", s: "Caps indemnity at 20% of contract value and locks fixed pricing pending mutual addendum." },
          { t: "Exports native Word redline .docx & graded risk summary", s: "Download opens directly in Microsoft Word with track changes, bubbles & compliance note." }
        ]
      },
      M01: {
        ct: "Huadong Precision Mfg · ¥128,000 CNC Spindle Final AP Payment Audit",
        ht: "Only requester upload & 5-second finance sign-off; 26-page OCR audit, cross-ledger check & risk freeze run automatically.",
        app: "AP & Expense AI Audit Console · Deep Attachment X-Ray",
        pills: ["Request ¥128,000", "Contract ¥320,000", "5 Files / 26 Scans", "Type: Final Payout"],
        vd: "Frozen ¥128,000 wire transfer — evidence-backed return card with page highlights sent to requester & finance manager.",
        hb: {
          t: "Pre-Wire X-Ray Hit (Top Blindspot in 26-Page Scans)",
          bl: "Manual Scan Review",
          bt: "Opening 5 blurry PDFs to cross-check expiry, bank titles & paid totals averages 16 min/claim — rushing month-end wires risks huge leaks.",
          al: "Dual-Track AI Audit",
          at: "0-Token SQL locks 80% paid history & payee hash mismatch; Flash reads p.11 expiry & seal page — freezing risk funds in 9s."
        },
        rows: {
          R1: ["Purchase Contract #CT-2026-0814", "Scan p.11 valid until 2026-12-16 (expired 14 days ago)", "Expired Deal", "Hard Stop"],
          R2: ["Payee Bank Account Title", "Claimant 'Hongxin Trading Shop' ≠ Contract Party 'Hongxin Precision Co.'", "Payee Mismatch", "Freeze ¥128k"],
          R3: ["Cumulative Payout Check", "Prior paid ¥256,000 (80%) + This claim ¥128,000 (40%) = 120%", "Overpayment", "¥64,000 Over"],
          R4: ["VAT Special Invoice #26310948", "Tax rate & ID valid; issuer matches legal party on contract", "Invoice Valid", "¥128,000"],
          R5: ["Acceptance Slip #IN-8823", "Plant lead signed; spindle serial SN-9042 verified", "Accepted", "In Stock"],
          R6: ["Dual-Seal Integrity Check", "p.12 Buyer bridge seal clear; Seller official stamp missing", "Missing Seal", "Resubmit"]
        },
        steps: [
          { t: "Buyer submits ¥128,000 final payout request (Human Step 1)", s: "Attaches scanned contract, VAT invoice, acceptance slip & bank account details." },
          { t: "0-Token SQL checks cumulative paid ledger & payee hash", s: "Millisecond lookup confirms 80% prior payout & bank title mismatch at ¥0 cost." },
          { t: "DeepSeek-Flash scans 26 pages of contract text & seal pages", s: "Applies cached corporate AP handbook to pull expiry, milestones & missing stamps." },
          { t: "Precision intercept: 3 critical redlines hit simultaneously", s: "Expired deal + payee mismatch + 20% overpayment trigger deterministic wire freeze.", cb: "Frozen ¥128,000 High-Risk Mismatched Overpayment", cd: "3 hits: (1) #CT-2026-0814 expired 14d & lacks seller seal; (2) payee name differs from contract party; (3) cumulative payout hits 120% (¥64,000 excess)." },
          { t: "Writes back audit ledger & DMs requester for 3 corrections", s: "Auto-attaches p.11 highlight & payout history — zero manual finance screenshots." },
          { t: "Archives risk case & pushes 5-second CFO/controller brief", s: "End-to-end X-ray done in 9s; finance manager signs off red-light hold in one tap." }
        ]
      },
      M02: {
        ct: "Bluedian Solar · East China Sales Mileage, Tolls & Receipt Pre-Check",
        ht: "Staff upload receipts & reply once with missing proof; mileage, split bills & compliant partial approval run automatically.",
        app: "Field Travel & Mileage Pre-Check Desk · Receipt Closed Loop",
        pills: ["Claimed ¥2,486", "Route: Suzhou→Changzhou→Wuxi", "7 Receipts", "Rate ¥1.2/km"],
        vd: "Cut ¥353.8 invalid + held ¥1,059.8 split/missing items — ¥1,072.4 compliant portion ready (balances ¥2,486.0).",
        hb: {
          t: "Mileage Inflation & Split Receipts (60%+ Missed by Spot Checks)",
          bl: "Manual Finance Check",
          bt: "With hundreds of field fuel/ETC claims daily, staff cannot map every route or check consecutive invoice serials for splits.",
          al: "Auto Validation + DM Follow-Up",
          at: "Flags >15% route variance, off-trip tolls & split hotels in 1s, then auto-DMs staff to upload missing itineraries."
        },
        rows: {
          R1: ["Excess Mileage (Suzhou-Changzhou-Wuxi)", "Claimed 486 km (¥583.2) vs baseline 312 km (¥374.4), +55.8% variance", "Inflated Dist.", "Cut ¥208.8"],
          R2: ["ETC Toll Receipt #88102", "Dec 26 (Sat) Hangzhou South gate — outside approved East China trip", "Off-Trip Toll", "Reject ¥145"],
          R3: ["Hotel Receipts #041291 / #041292", "Same hotel, same night split ¥480 + ¥460 — dodging ¥500/night cap", "Split Bills", "Hold ¥940"],
          R4: ["High-Speed Rail E-Ticket", "G7124 real-name ticket matches approved trip schedule exactly", "Verified", "¥158"],
          R5: ["City Rideshare Itinerary", "Invoice uploaded without trip log (auto-DM chase triggered)", "Missing Proof", "¥119.8"],
          R6: ["Per-Diem Travel Allowance", "3 days × ¥180/day = ¥540 — matches East China standard", "Compliant", "¥540"],
          R7: ["Compliant Mileage Base (2 Fuel Slips)", "Baseline round-trip 312 km × ¥1.2/km = ¥374.40 (174 km excess in R1)", "Compliant", "¥374.4"]
        },
        steps: [
          { t: "Field rep submits 3-day East China claim & 7 receipt photos", s: "Covers Suzhou→Changzhou→Wuxi mileage, ETC tolls, hotel & rail tickets." },
          { t: "0-Token validates road-network distance & serial numbers", s: "Compares route baseline, scans consecutive invoice codes & checks trip date bounds." },
          { t: "DeepSeek-Flash inspects split-bill intent & missing docs", s: "Confirms hotel split evades ¥500/night cap and flags missing rideshare itinerary." },
          { t: "Precision intercept: inflated km, Sat toll & split hotel", s: "Cuts ¥353.8 invalid spend outright and holds ¥940 split receipts for manager review.", cb: "Blocked 174 km Inflated Mileage + Weekend Personal Toll", cd: "Route audit proved 174 km inflation (¥208.8), Saturday Hangzhou South personal ETC (¥145), and split ¥480+¥460 hotel bills dodging ¥500 cap." },
          { t: "Auto-DMs rep to attach rideshare itinerary & split note", s: "Friendly IM card lets rep reply with photo; AI re-audits without pinging finance." },
          { t: "Clears ¥1,072.4 compliant spend & packages exceptions", s: "Fuel ¥374.4 + rail ¥158 + per-diem ¥540 = ¥1,072.4 ready; ¥1,413.6 held (balances ¥2,486.00)." }
        ]
      },
      M34: {
        ct: "Jinyao New Energy · 220-Staff Multi-Channel AI Bill Audit & Cost Radar",
        ht: "Admin approves reroute policy with 1 click; daily spend digests and 5-minute loop circuit-breakers run autonomously.",
        app: "Enterprise AI Bill Audit & Cost-Drop Radar · Live Traffic Plane",
        pills: ["Before ¥48,600/mo", "After ¥5,400/mo", "Cut 88.9%", "Target Cache 81.4%"],
        vd: "Routing policy active — monthly AI bill projected from ¥48,600 down to ¥5,400 (-88.9%); 09:00 digest live.",
        hb: {
          t: "Why Corporate AI Bills Explode Without Better Results",
          bl: "Unmonitored Spend (¥48,600/mo)",
          bt: "All teams hit expensive flagship models for weekly reports, re-sending uncached docs while runaway retry scripts burn budgets overnight.",
          al: "Auto-Rerouted Radar (¥5,400/mo)",
          at: "Routes routine tasks to cached DeepSeek-Flash (¥0.02/M off-peak) and trips loop circuit-breakers — cutting monthly bills 88.9%."
        },
        rows: {
          R1: ["Marketing · Weekly Reports & Copy", "Flagship reasoning model used 4,200×/day with 0% prompt cache", "Severe Waste", "¥20,600→¥920"],
          R2: ["Support Bot · Static Policy Q&A", "Re-sent full 28K handbook every turn without Prefix Cache (0% hit)", "Uncached Loop", "¥16,000→¥680"],
          R3: ["Dev Helper · Overnight Retry Loop", "Staging webhook timeout triggered 9,600 idle calls over 18 hours", "Circuit-Break", "Blocked ¥8,200"],
          R4: ["Finance Audit Agent · Tiered Hybrid", "0-Token pre-rules + off-peak cached DeepSeek-Flash lane", "Benchmark", "¥1,140/mo"],
          R5: ["Legal Critical Redline (Hard Tier)", "Top 4% complex clauses kept on flagship model for peak rigor", "Keep Flagship", "¥2,660/mo"],
          R6: ["Total Monthly AI Spend Summary", "Before vs After: ¥48,600/mo → ¥5,400/mo (saves ¥518,400/yr)", "Cut 88.9%", "Save ¥43,200/mo"]
        },
        steps: [
          { t: "IT/Finance connects read-only multi-channel AI bill feeds", s: "Links platform CSV exports & gateway logs with a ¥300/day department warning cap." },
          { t: "0-Token aggregator slices 380k API call logs in seconds", s: "Breaks down spend by user, dept, bot, model & cache hit — finding 81.2% waste." },
          { t: "Flash samples task complexity to size safe reroute savings", s: "Flags routine prompts ready for lossless migration to cached DeepSeek-Flash lanes." },
          { t: "Intercepts flagship report waste & overnight retry storm", s: "Catches marketing reports (¥20,600), 0%-cache Q&A (¥16,000) & 9,600 idle retry calls.", cb: "Blocked 3 Cost Leaks — Saves ¥43,200/mo (-88.9%)", cd: "Flagship weekly reports + uncached 28K policy Q&A + overnight retry storm (¥8,200). Rerouting to cached Flash keeps only 4% complex legal work on flagship." },
          { t: "Pushes tiered routing policy & aligns fixed prompt prefixes", s: "Shifts routine traffic to cached Flash lanes, lifting org-wide cache hit rate to 81.4%." },
          { t: "Sends daily 09:00 CFO cost-health & drop-curve digest", s: "Tracks WoW/MoM burn drop and trips alerts within 5 min of any runaway script." }
        ]
      }
    }
  };
})(typeof window !== "undefined" ? window : globalThis);

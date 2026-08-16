import {
  AlertTriangle,
  Archive,
  Bot,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  Eye,
  FileCheck2,
  FileText,
  ListChecks,
  Lock,
  Plus,
  Printer,
  RefreshCcw,
  Send,
  ShieldAlert,
  UserCheck,
  XCircle,
} from "lucide-react";
import { FormEvent, ReactNode, useMemo, useState } from "react";

type Role = "lawyer" | "client";
type Section = "profile" | "ledger" | "ai" | "risks" | "logs" | "report";
type ClientSection = "overview" | "ledger" | "tasks" | "report";
type Severity = "high" | "medium" | "low";
type RiskStatus = "draft" | "published" | "in_progress" | "submitted" | "closed" | "rejected";
type MaterialCategory = "证照资质" | "保险保单" | "顾问合同" | "项目材料" | "其他";
type ReviewStatus = "未核验" | "已核验" | "已过期" | "待律师复核";
type AiDraftType = "材料提取" | "风险建议" | "月报片段";

interface Workspace {
  id: string;
  enterpriseName: string;
  businessTypes: string[];
  aircraftModels: string[];
  scenarios: string[];
  servicePeriod: string;
  lawyers: string[];
  contacts: string[];
  tags: string[];
  status: string;
}

interface Material {
  id: string;
  category: MaterialCategory;
  name: string;
  subject: string;
  number: string;
  scope: string;
  effectiveDate: string;
  expirationDate: string;
  reviewStatus: ReviewStatus;
  attachmentName: string;
  uploadedBy: string;
  uploadedAt: string;
  notes: string;
  warningDays: number;
}

interface Risk {
  id: string;
  title: string;
  severity: Severity;
  trigger: string;
  basis: string;
  action: string;
  owner: string;
  dueDate: string;
  status: RiskStatus;
  lawyer: string;
  source: string;
  linkedMaterialId?: string;
  publishedAt?: string;
  reviewedAt?: string;
  lawyerNote?: string;
  clientEvidence?: string;
  history: string[];
  internalNote?: string;
}

interface ServiceLog {
  id: string;
  type: string;
  date: string;
  summary: string;
  duration: string;
  visibility: "客户可见" | "内部记录";
  recorder: string;
}

interface AiDraft {
  id: string;
  type: AiDraftType;
  title: string;
  source: string;
  draft: string;
  suggestedAction: string;
  status: "pending" | "published";
  createdAt: string;
}

const today = new Date("2026-08-16T09:00:00+08:00");

const severityLabel: Record<Severity, string> = {
  high: "高风险",
  medium: "中风险",
  low: "低风险",
};

const statusLabel: Record<RiskStatus, string> = {
  draft: "草稿",
  published: "待整改",
  in_progress: "整改中",
  submitted: "待律师复核",
  closed: "已关闭",
  rejected: "已退回",
};

const seedWorkspace: Workspace = {
  id: "client-001",
  enterpriseName: "云航智巡无人机科技有限公司",
  businessTypes: ["电力巡检", "应急巡查", "低空文旅协作"],
  aircraftModels: ["DJI Matrice 350 RTK", "纵横 CW-15", "自研多旋翼巡检机"],
  scenarios: ["输电线路巡检", "景区临时航拍", "政府应急演练"],
  servicePeriod: "2026-08-01 至 2027-07-31",
  lawyers: ["周律师", "林律师助理"],
  contacts: ["王总 - 运营负责人", "陈经理 - 法务接口人"],
  tags: ["操控员资质", "保险配置", "合同责任边界", "飞行报备"],
  status: "常年法律顾问服务中",
};

const seedMaterials: Material[] = [
  {
    id: "mat-001",
    category: "证照资质",
    name: "民用无人驾驶航空器运营合格证",
    subject: "云航智巡无人机科技有限公司",
    number: "UOC-2026-YHZX-031",
    scope: "小型、中型无人机巡检及应急飞行服务",
    effectiveDate: "2026-03-01",
    expirationDate: "2027-03-01",
    reviewStatus: "已核验",
    attachmentName: "运营合格证-脱敏样例.pdf",
    uploadedBy: "陈经理",
    uploadedAt: "2026-08-03 10:22",
    notes: "经营范围与巡检业务匹配。",
    warningDays: 30,
  },
  {
    id: "mat-002",
    category: "证照资质",
    name: "操控员执照 - 陈某",
    subject: "陈某",
    number: "UAV-P-2024-7712",
    scope: "小型无人机视距内及超视距运行",
    effectiveDate: "2024-08-27",
    expirationDate: "2026-08-27",
    reviewStatus: "待律师复核",
    attachmentName: "飞手陈某执照.jpg",
    uploadedBy: "客户管理员",
    uploadedAt: "2026-08-15 15:04",
    notes: "即将到期，需要确认续期材料。",
    warningDays: 30,
  },
  {
    id: "mat-003",
    category: "保险保单",
    name: "无人机第三者责任保险",
    subject: "云航智巡无人机科技有限公司",
    number: "POL-DRONE-2026-8851",
    scope: "第三者人身及财产损害，单次事故责任限额 500 万元",
    effectiveDate: "2026-01-10",
    expirationDate: "2027-01-09",
    reviewStatus: "已核验",
    attachmentName: "无人机三责险保单.pdf",
    uploadedBy: "陈经理",
    uploadedAt: "2026-08-06 09:38",
    notes: "需补充确认承保机身号是否覆盖新增设备。",
    warningDays: 30,
  },
  {
    id: "mat-004",
    category: "顾问合同",
    name: "景区低空航拍服务协议",
    subject: "云航智巡与青岚景区",
    number: "CTR-2026-QJ-014",
    scope: "景区宣传航拍、应急素材采集，不含夜间表演飞行",
    effectiveDate: "2026-08-01",
    expirationDate: "2026-10-31",
    reviewStatus: "待律师复核",
    attachmentName: "景区航拍服务协议-v3.docx",
    uploadedBy: "王总",
    uploadedAt: "2026-08-14 18:10",
    notes: "延期取消、审批失败责任条款不完整。",
    warningDays: 15,
  },
];

const seedRisks: Risk[] = [
  {
    id: "risk-001",
    title: "操控员陈某执照 11 天后到期",
    severity: "high",
    trigger: "操控员执照有效期至 2026-08-27，系统已进入 30 天预警窗口。",
    basis: "依据低空飞行人员资质持续有效的监管要求及律师专业审查意见。",
    action: "请在 3 日内提交续期计划、替代飞手名单或停止安排陈某执行到期后的飞行任务。",
    owner: "陈经理",
    dueDate: "2026-08-19",
    status: "published",
    lawyer: "周律师",
    source: "台账到期触发",
    linkedMaterialId: "mat-002",
    publishedAt: "2026-08-16 09:10",
    history: ["AI 提示证照临期", "周律师复核后发布整改任务"],
  },
  {
    id: "risk-002",
    title: "景区航拍服务协议缺少审批失败责任分配",
    severity: "medium",
    trigger: "合同未明确因空域管制、天气、公安或景区管理要求导致无法飞行时的费用和违约责任。",
    basis: "依据合同履约风险控制原则及低空飞行活动审批不确定性。",
    action: "建议增加审批失败、临时管制、恶劣天气、延期改期和费用结算条款。",
    owner: "王总",
    dueDate: "2026-08-22",
    status: "submitted",
    lawyer: "周律师",
    source: "合同审查触发",
    linkedMaterialId: "mat-004",
    publishedAt: "2026-08-15 16:30",
    clientEvidence: "已上传修订版合同 v4，补充第 6.3 条审批失败责任。",
    history: ["律师手动创建风险", "客户提交整改材料，待复核"],
  },
  {
    id: "risk-003",
    title: "新增巡检机未确认是否纳入三责险承保清单",
    severity: "medium",
    trigger: "保单记录显示机身号清单与企业新增设备台账未完全匹配。",
    basis: "依据保险合同承保范围和事故拒赔风险控制要求。",
    action: "请向保险经纪或保险公司确认新增设备是否纳入承保，并补传批单。",
    owner: "陈经理",
    dueDate: "2026-08-25",
    status: "in_progress",
    lawyer: "林律师助理",
    source: "保险台账复核",
    linkedMaterialId: "mat-003",
    publishedAt: "2026-08-13 11:20",
    history: ["律师助理复核保单时发现设备清单差异", "客户确认正在联系保险经纪"],
  },
  {
    id: "risk-004",
    title: "低空文旅短视频素材授权边界需补充",
    severity: "low",
    trigger: "服务记录显示客户计划将景区航拍素材二次授权给合作媒体。",
    basis: "依据著作权、肖像权、商业授权和合同授权范围控制要求。",
    action: "建议在服务协议中补充素材使用范围、期限、平台和第三方授权边界。",
    owner: "王总",
    dueDate: "2026-08-29",
    status: "closed",
    lawyer: "周律师",
    source: "微信咨询转化",
    reviewedAt: "2026-08-12 17:40",
    lawyerNote: "客户已补充授权附件并经律师复核。",
    history: ["客户微信咨询", "律师发布低风险提示", "客户补充授权附件", "周律师确认关闭"],
  },
  {
    id: "risk-005",
    title: "AI 建议草稿：夜间应急演练项目需补充现场警戒方案",
    severity: "medium",
    trigger: "项目材料提到夜间飞行和人员聚集区域，但未见现场隔离、警戒和应急联系人安排。",
    basis: "AI 草稿，待律师核验监管依据和项目事实。",
    action: "建议要求客户补传现场安全方案和应急预案。",
    owner: "王总",
    dueDate: "2026-08-24",
    status: "draft",
    lawyer: "周律师",
    source: "AI 风险建议草稿",
    internalNote: "未发布，客户端不可见。",
    history: ["模拟 AI 生成风险草稿"],
  },
];

const seedLogs: ServiceLog[] = [
  {
    id: "log-001",
    type: "合同审查",
    date: "2026-08-14",
    summary: "审查景区低空航拍服务协议，重点修改审批失败、天气延期、素材授权及事故责任条款。",
    duration: "1.8 小时",
    visibility: "客户可见",
    recorder: "周律师",
  },
  {
    id: "log-002",
    type: "微信咨询答复",
    date: "2026-08-12",
    summary: "答复客户关于航拍素材二次授权给合作媒体的权利边界问题。",
    duration: "0.4 小时",
    visibility: "客户可见",
    recorder: "林律师助理",
  },
  {
    id: "log-003",
    type: "政策解读",
    date: "2026-08-08",
    summary: "整理无人机运营合格证、操控员执照和保险配置的月度重点提示。",
    duration: "1.0 小时",
    visibility: "客户可见",
    recorder: "周律师",
  },
];

const seedDrafts: AiDraft[] = [
  {
    id: "draft-001",
    type: "材料提取",
    title: "操控员执照字段提取草稿",
    source: "飞手陈某执照.jpg",
    draft: "识别到持有人：陈某；证照编号：UAV-P-2024-7712；有效期至：2026-08-27；范围：小型无人机视距内及超视距运行。",
    suggestedAction: "建议回填到证照台账，并生成 30 天到期预警。",
    status: "pending",
    createdAt: "2026-08-16 09:02",
  },
  {
    id: "draft-002",
    type: "风险建议",
    title: "合同缺少审批失败责任条款",
    source: "景区航拍服务协议-v3.docx",
    draft: "合同未明确因空域管制、天气、公安或景区临时要求导致无法飞行时的费用承担、改期和违约责任。",
    suggestedAction: "建议发布中风险整改任务，要求补充审批失败、延期改期、费用结算条款。",
    status: "pending",
    createdAt: "2026-08-16 09:05",
  },
];

function daysUntil(date: string) {
  const target = new Date(`${date}T00:00:00+08:00`);
  return Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function isOverdue(risk: Risk) {
  return risk.status !== "closed" && daysUntil(risk.dueDate) < 0;
}

function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [role, setRole] = useState<Role>("lawyer");
  const [lawyerSection, setLawyerSection] = useState<Section>("profile");
  const [clientSection, setClientSection] = useState<ClientSection>("overview");
  const [workspace, setWorkspace] = useState<Workspace>(seedWorkspace);
  const [materials, setMaterials] = useState<Material[]>(seedMaterials);
  const [risks, setRisks] = useState<Risk[]>(seedRisks);
  const [logs, setLogs] = useState<ServiceLog[]>(seedLogs);
  const [drafts, setDrafts] = useState<AiDraft[]>(seedDrafts);
  const [materialFilter, setMaterialFilter] = useState("全部");
  const [riskFilter, setRiskFilter] = useState("全部");
  const [message, setMessage] = useState("演示数据已加载：模拟客户 + 模拟 AI，无真实外部数据传输。");

  const publishedRisks = useMemo(() => risks.filter((risk) => risk.status !== "draft"), [risks]);
  const openPublishedRisks = useMemo(() => publishedRisks.filter((risk) => risk.status !== "closed"), [publishedRisks]);
  const visibleLogs = logs.filter((log) => role === "lawyer" || log.visibility === "客户可见");
  const expiringMaterials = materials.filter((material) => {
    const days = daysUntil(material.expirationDate);
    return days >= 0 && days <= material.warningDays;
  });

  const riskStats = {
    high: openPublishedRisks.filter((risk) => risk.severity === "high").length,
    medium: openPublishedRisks.filter((risk) => risk.severity === "medium").length,
    low: openPublishedRisks.filter((risk) => risk.severity === "low").length,
    newThisMonth: publishedRisks.filter((risk) => risk.publishedAt?.startsWith("2026-08")).length,
    closedThisMonth: risks.filter((risk) => risk.status === "closed" && risk.reviewedAt?.startsWith("2026-08")).length,
    overdue: publishedRisks.filter(isOverdue).length,
    submitted: publishedRisks.filter((risk) => risk.status === "submitted").length,
  };

  function publishDraft(draft: AiDraft) {
    const newRisk: Risk = {
      id: uid("risk"),
      title: draft.title,
      severity: draft.type === "材料提取" ? "low" : "medium",
      trigger: draft.draft,
      basis: "模拟 AI 草稿经律师复核后发布。请在正式服务中补充具体法规、监管规则或律师专业判断依据。",
      action: draft.suggestedAction,
      owner: "陈经理",
      dueDate: "2026-08-26",
      status: "published",
      lawyer: "周律师",
      source: `AI ${draft.type}转化`,
      publishedAt: "2026-08-16 10:30",
      history: [`AI 原始生成初稿：${draft.draft}`, "周律师修改并发布至客户端"],
    };
    setRisks((current) => [newRisk, ...current]);
    setDrafts((current) => current.map((item) => (item.id === draft.id ? { ...item, status: "published" } : item)));
    setMessage(`已由律师发布 AI 草稿：${draft.title}。客户端现在可见对应风险任务。`);
  }

  function addMaterial(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get("attachment") as File | null;
    const category = String(form.get("category") || "其他") as MaterialCategory;
    const newMaterial: Material = {
      id: uid("mat"),
      category,
      name: String(form.get("name") || "新上传材料"),
      subject: String(form.get("subject") || workspace.enterpriseName),
      number: String(form.get("number") || "待补充"),
      scope: String(form.get("scope") || "待律师复核"),
      effectiveDate: String(form.get("effectiveDate") || "2026-08-16"),
      expirationDate: String(form.get("expirationDate") || "2026-12-31"),
      reviewStatus: "待律师复核",
      attachmentName: file?.name || "附件占位 - 演示版不解析真实文件",
      uploadedBy: role === "lawyer" ? "周律师" : "客户管理员",
      uploadedAt: "2026-08-16 10:45",
      notes: String(form.get("notes") || "演示版仅记录文件名和台账字段，不处理真实文件内容。"),
      warningDays: 30,
    };
    setMaterials((current) => [newMaterial, ...current]);
    setDrafts((current) => [
      {
        id: uid("draft"),
        type: "材料提取",
        title: `${newMaterial.name} 字段提取草稿`,
        source: newMaterial.attachmentName,
        draft: `模拟提取：主体 ${newMaterial.subject}；编号 ${newMaterial.number}；有效期至 ${newMaterial.expirationDate}；范围 ${newMaterial.scope}。`,
        suggestedAction: "建议律师复核后回填台账，并根据有效期生成提醒。",
        status: "pending",
        createdAt: "2026-08-16 10:46",
      },
      ...current,
    ]);
    event.currentTarget.reset();
    setMessage("材料已进入台账，并生成内部 AI 提取草稿。客户端看不到草稿。");
  }

  function createRisk(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const risk: Risk = {
      id: uid("risk"),
      title: String(form.get("title") || "新风险事项"),
      severity: String(form.get("severity") || "medium") as Severity,
      trigger: String(form.get("trigger") || "待补充触发原因"),
      basis: String(form.get("basis") || "律师专业判断依据，待补充具体监管规则。"),
      action: String(form.get("action") || "请客户补充材料并整改。"),
      owner: String(form.get("owner") || "陈经理"),
      dueDate: String(form.get("dueDate") || "2026-08-30"),
      status: "draft",
      lawyer: "周律师",
      source: "律师手动创建",
      internalNote: "草稿未发布，客户端不可见。",
      history: ["周律师创建风险草稿"],
    };
    setRisks((current) => [risk, ...current]);
    event.currentTarget.reset();
    setMessage("已创建律师端风险草稿。点击发布后，客户端才会看到。");
  }

  function publishRisk(id: string) {
    setRisks((current) =>
      current.map((risk) =>
        risk.id === id
          ? {
              ...risk,
              status: "published",
              publishedAt: "2026-08-16 10:50",
              history: [...risk.history, "周律师发布至客户端"],
            }
          : risk,
      ),
    );
    setMessage("风险已发布至客户端整改看板。");
  }

  function submitEvidence(id: string, evidence: string) {
    setRisks((current) =>
      current.map((risk) =>
        risk.id === id
          ? {
              ...risk,
              status: "submitted",
              clientEvidence: evidence || "客户已提交整改说明，附件占位。",
              history: [...risk.history, `客户提交整改反馈：${evidence || "附件占位"}`],
            }
          : risk,
      ),
    );
    setMessage("客户整改材料已提交，等待律师复核。");
  }

  function closeRisk(id: string) {
    setRisks((current) =>
      current.map((risk) =>
        risk.id === id
          ? {
              ...risk,
              status: "closed",
              reviewedAt: "2026-08-16 11:10",
              lawyerNote: "律师已复核整改材料，确认本项风险关闭。",
              history: [...risk.history, "周律师确认关闭"],
            }
          : risk,
      ),
    );
    setMessage("律师已确认关闭整改事项，月报会纳入本月关闭风险。");
  }

  function rejectRisk(id: string) {
    setRisks((current) =>
      current.map((risk) =>
        risk.id === id
          ? {
              ...risk,
              status: "rejected",
              lawyerNote: "整改材料不足：请补充正式盖章版本或第三方确认文件。",
              history: [...risk.history, "周律师退回整改并说明原因"],
            }
          : risk,
      ),
    );
    setMessage("律师已退回整改，客户需补充材料后再次提交。");
  }

  function addLog(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const log: ServiceLog = {
      id: uid("log"),
      type: String(form.get("type") || "其他服务"),
      date: String(form.get("date") || "2026-08-16"),
      summary: String(form.get("summary") || "服务事项摘要"),
      duration: String(form.get("duration") || "0.5 小时"),
      visibility: String(form.get("visibility") || "客户可见") as ServiceLog["visibility"],
      recorder: "周律师",
    };
    setLogs((current) => [log, ...current]);
    event.currentTarget.reset();
    setMessage("服务日志已补录，客户可见记录会进入月度报告。");
  }

  const filteredMaterials =
    materialFilter === "全部" ? materials : materials.filter((material) => material.category === materialFilter);
  const filteredRisks =
    riskFilter === "全部" ? risks : risks.filter((risk) => statusLabel[risk.status] === riskFilter || severityLabel[risk.severity] === riskFilter);
  const clientRisks = filteredRisks.filter((risk) => risk.status !== "draft");

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">低空企业常法服务可视化工作台</p>
          <h1>{workspace.enterpriseName}</h1>
          <p className="subtitle">模拟客户 + 模拟 AI，本地演示版。AI 只生成内部草稿，律师确认后才发布给客户。</p>
        </div>
        <div className="role-switch" aria-label="视角切换">
          <button className={role === "lawyer" ? "active" : ""} onClick={() => setRole("lawyer")}>
            <BriefcaseBusiness size={17} /> 律师端
          </button>
          <button className={role === "client" ? "active" : ""} onClick={() => setRole("client")}>
            <UserCheck size={17} /> 客户端
          </button>
        </div>
      </header>

      <section className="notice">
        <ShieldAlert size={18} />
        <span>严禁上传涉密地理坐标、国家保密测绘成果、军事禁区航拍、未公开飞控代码或敏感技术文档。演示版只记录附件名称，不解析真实文件。</span>
      </section>

      <section className="status-strip">
        <Metric label="高风险" value={riskStats.high} tone="danger" />
        <Metric label="中风险" value={riskStats.medium} tone="warning" />
        <Metric label="低风险" value={riskStats.low} tone="ok" />
        <Metric label="待律师复核" value={riskStats.submitted} />
        <Metric label="即将到期" value={expiringMaterials.length} />
        <Metric label="本月服务记录" value={visibleLogs.length} />
      </section>

      <div className="toast">{message}</div>

      {role === "lawyer" ? (
        <main className="workspace">
          <aside className="side-nav">
            <NavButton icon={<Archive size={17} />} label="档案" active={lawyerSection === "profile"} onClick={() => setLawyerSection("profile")} />
            <NavButton icon={<FileCheck2 size={17} />} label="台账" active={lawyerSection === "ledger"} onClick={() => setLawyerSection("ledger")} />
            <NavButton icon={<Bot size={17} />} label="AI 草稿" active={lawyerSection === "ai"} onClick={() => setLawyerSection("ai")} />
            <NavButton icon={<ListChecks size={17} />} label="风险整改" active={lawyerSection === "risks"} onClick={() => setLawyerSection("risks")} />
            <NavButton icon={<Clock size={17} />} label="服务日志" active={lawyerSection === "logs"} onClick={() => setLawyerSection("logs")} />
            <NavButton icon={<FileText size={17} />} label="月报" active={lawyerSection === "report"} onClick={() => setLawyerSection("report")} />
          </aside>
          <section className="panel-area">
            {lawyerSection === "profile" && <ProfilePanel workspace={workspace} setWorkspace={setWorkspace} />}
            {lawyerSection === "ledger" && (
              <LedgerPanel
                materials={filteredMaterials}
                materialFilter={materialFilter}
                setMaterialFilter={setMaterialFilter}
                addMaterial={addMaterial}
              />
            )}
            {lawyerSection === "ai" && <AiPanel drafts={drafts} publishDraft={publishDraft} risks={risks} />}
            {lawyerSection === "risks" && (
              <RiskPanel
                risks={filteredRisks}
                filter={riskFilter}
                setFilter={setRiskFilter}
                createRisk={createRisk}
                publishRisk={publishRisk}
                closeRisk={closeRisk}
                rejectRisk={rejectRisk}
                lawyerMode
              />
            )}
            {lawyerSection === "logs" && <LogsPanel logs={logs} addLog={addLog} />}
            {lawyerSection === "report" && <ReportPanel workspace={workspace} risks={risks} logs={logs} materials={materials} lawyerMode />}
          </section>
        </main>
      ) : (
        <main className="workspace">
          <aside className="side-nav">
            <NavButton icon={<Eye size={17} />} label="合规概览" active={clientSection === "overview"} onClick={() => setClientSection("overview")} />
            <NavButton icon={<FileCheck2 size={17} />} label="台账" active={clientSection === "ledger"} onClick={() => setClientSection("ledger")} />
            <NavButton icon={<ListChecks size={17} />} label="整改任务" active={clientSection === "tasks"} onClick={() => setClientSection("tasks")} />
            <NavButton icon={<FileText size={17} />} label="月报" active={clientSection === "report"} onClick={() => setClientSection("report")} />
          </aside>
          <section className="panel-area">
            {clientSection === "overview" && (
              <ClientOverview
                workspace={workspace}
                riskStats={riskStats}
                risks={publishedRisks}
                materials={materials}
                logs={visibleLogs}
                drafts={drafts}
              />
            )}
            {clientSection === "ledger" && (
              <LedgerPanel materials={filteredMaterials} materialFilter={materialFilter} setMaterialFilter={setMaterialFilter} addMaterial={addMaterial} clientMode />
            )}
            {clientSection === "tasks" && (
              <ClientTasks risks={clientRisks} submitEvidence={submitEvidence} filter={riskFilter} setFilter={setRiskFilter} />
            )}
            {clientSection === "report" && <ReportPanel workspace={workspace} risks={publishedRisks} logs={visibleLogs} materials={materials} />}
          </section>
        </main>
      )}
    </div>
  );
}

function Metric({ label, value, tone }: { label: string; value: number; tone?: "danger" | "warning" | "ok" }) {
  return (
    <div className={`metric ${tone || ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function NavButton({ icon, label, active, onClick }: { icon: ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button className={`nav-button ${active ? "active" : ""}`} onClick={onClick}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function ProfilePanel({ workspace, setWorkspace }: { workspace: Workspace; setWorkspace: (workspace: Workspace) => void }) {
  function update(field: keyof Workspace, value: string) {
    if (Array.isArray(workspace[field])) {
      setWorkspace({ ...workspace, [field]: value.split("、").map((item) => item.trim()).filter(Boolean) });
    } else {
      setWorkspace({ ...workspace, [field]: value });
    }
  }

  return (
    <section className="content-card">
      <PanelTitle icon={<Archive size={20} />} title="客户基础档案" description="这是常法服务的基础建档，后续风险、台账和月报都围绕该客户工作区流转。" />
      <div className="form-grid">
        <LabeledInput label="企业名称" value={workspace.enterpriseName} onChange={(value) => update("enterpriseName", value)} />
        <LabeledInput label="服务期限" value={workspace.servicePeriod} onChange={(value) => update("servicePeriod", value)} />
        <LabeledInput label="负责律师" value={workspace.lawyers.join("、")} onChange={(value) => update("lawyers", value)} />
        <LabeledInput label="客户联系人" value={workspace.contacts.join("、")} onChange={(value) => update("contacts", value)} />
        <LabeledInput label="业务类型" value={workspace.businessTypes.join("、")} onChange={(value) => update("businessTypes", value)} />
        <LabeledInput label="飞行器型号" value={workspace.aircraftModels.join("、")} onChange={(value) => update("aircraftModels", value)} />
        <LabeledInput label="主要场景" value={workspace.scenarios.join("、")} onChange={(value) => update("scenarios", value)} />
        <LabeledInput label="重点标签" value={workspace.tags.join("、")} onChange={(value) => update("tags", value)} />
      </div>
      <div className="tag-row">{workspace.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
    </section>
  );
}

function LabeledInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}

function LedgerPanel({
  materials,
  materialFilter,
  setMaterialFilter,
  addMaterial,
  clientMode,
}: {
  materials: Material[];
  materialFilter: string;
  setMaterialFilter: (value: string) => void;
  addMaterial: (event: FormEvent<HTMLFormElement>) => void;
  clientMode?: boolean;
}) {
  return (
    <section className="content-card">
      <PanelTitle
        icon={<FileCheck2 size={20} />}
        title="合规台账"
        description={clientMode ? "客户可补充材料，等待律师复核。AI 草稿和内部备注不会展示在客户端。" : "三类核心台账先跑通：证照资质、保险保单、顾问合同。"}
      />
      <form className="compact-form" onSubmit={addMaterial}>
        <select name="category" defaultValue="证照资质">
          <option>证照资质</option>
          <option>保险保单</option>
          <option>顾问合同</option>
          <option>项目材料</option>
          <option>其他</option>
        </select>
        <input name="name" placeholder="材料名称" required />
        <input name="subject" placeholder="主体/持有人/合作方" />
        <input name="number" placeholder="编号" />
        <input name="scope" placeholder="适用范围/责任限额/合同范围" />
        <input name="effectiveDate" type="date" defaultValue="2026-08-16" />
        <input name="expirationDate" type="date" defaultValue="2026-12-31" />
        <input name="attachment" type="file" />
        <input name="notes" placeholder="备注" />
        <button type="submit">
          <Plus size={16} /> 添加材料
        </button>
      </form>
      <div className="filter-row">
        {["全部", "证照资质", "保险保单", "顾问合同", "项目材料", "其他"].map((category) => (
          <button key={category} className={materialFilter === category ? "selected" : ""} onClick={() => setMaterialFilter(category)}>
            {category}
          </button>
        ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>类别</th>
              <th>名称</th>
              <th>主体</th>
              <th>有效期</th>
              <th>复核状态</th>
              <th>附件</th>
              <th>提醒</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((material) => {
              const days = daysUntil(material.expirationDate);
              return (
                <tr key={material.id}>
                  <td>{material.category}</td>
                  <td>
                    <strong>{material.name}</strong>
                    <small>{material.scope}</small>
                  </td>
                  <td>{material.subject}</td>
                  <td>
                    {material.effectiveDate} 至 {material.expirationDate}
                  </td>
                  <td><Badge label={material.reviewStatus} /></td>
                  <td>{material.attachmentName}</td>
                  <td>{days <= material.warningDays ? <span className="danger-text">{days} 天后到期</span> : "正常"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function AiPanel({ drafts, publishDraft, risks }: { drafts: AiDraft[]; publishDraft: (draft: AiDraft) => void; risks: Risk[] }) {
  const draftRisks = risks.filter((risk) => risk.status === "draft");
  return (
    <section className="content-card">
      <PanelTitle icon={<Bot size={20} />} title="AI 草稿区" description="模拟 AI 只做秘书：提取字段、提示异常、生成草稿。所有内容默认内部可见，律师发布后才给客户。" />
      <div className="draft-grid">
        {drafts.map((draft) => (
          <article key={draft.id} className="draft-card">
            <div className="card-head">
              <Badge label={draft.type} />
              <span>{draft.createdAt}</span>
            </div>
            <h3>{draft.title}</h3>
            <p className="muted">来源：{draft.source}</p>
            <p>{draft.draft}</p>
            <div className="suggestion">{draft.suggestedAction}</div>
            <button disabled={draft.status === "published"} onClick={() => publishDraft(draft)}>
              <Send size={16} /> {draft.status === "published" ? "已发布" : "律师确认并发布"}
            </button>
          </article>
        ))}
      </div>
      <h3 className="subheading">律师端未发布风险草稿</h3>
      <div className="mini-list">
        {draftRisks.map((risk) => (
          <div key={risk.id}>
            <Lock size={16} />
            <span>{risk.title}</span>
            <small>{risk.internalNote}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

function RiskPanel({
  risks,
  filter,
  setFilter,
  createRisk,
  publishRisk,
  closeRisk,
  rejectRisk,
  lawyerMode,
}: {
  risks: Risk[];
  filter: string;
  setFilter: (value: string) => void;
  createRisk: (event: FormEvent<HTMLFormElement>) => void;
  publishRisk: (id: string) => void;
  closeRisk: (id: string) => void;
  rejectRisk: (id: string) => void;
  lawyerMode?: boolean;
}) {
  return (
    <section className="content-card">
      <PanelTitle icon={<ListChecks size={20} />} title="风险整改看板" description="风险必须转成任务：责任人、截止日、整改材料、律师复核和关闭留痕。" />
      {lawyerMode && (
        <form className="risk-form" onSubmit={createRisk}>
          <input name="title" placeholder="风险标题" required />
          <select name="severity" defaultValue="medium">
            <option value="high">高风险</option>
            <option value="medium">中风险</option>
            <option value="low">低风险</option>
          </select>
          <input name="owner" placeholder="责任人" defaultValue="陈经理" />
          <input name="dueDate" type="date" defaultValue="2026-08-30" />
          <textarea name="trigger" placeholder="触发原因" />
          <textarea name="basis" placeholder="法律/监管/专业判断依据" />
          <textarea name="action" placeholder="整改建议动作" />
          <button type="submit">
            <Plus size={16} /> 创建草稿
          </button>
        </form>
      )}
      <FilterBar value={filter} setValue={setFilter} values={["全部", "高风险", "中风险", "低风险", "草稿", "待整改", "整改中", "待律师复核", "已关闭", "已退回"]} />
      <div className="risk-grid">
        {risks.map((risk) => (
          <RiskCard key={risk.id} risk={risk} lawyerMode={lawyerMode} publishRisk={publishRisk} closeRisk={closeRisk} rejectRisk={rejectRisk} />
        ))}
      </div>
    </section>
  );
}

function ClientTasks({
  risks,
  submitEvidence,
  filter,
  setFilter,
}: {
  risks: Risk[];
  submitEvidence: (id: string, evidence: string) => void;
  filter: string;
  setFilter: (value: string) => void;
}) {
  const [evidence, setEvidence] = useState<Record<string, string>>({});
  return (
    <section className="content-card">
      <PanelTitle icon={<ListChecks size={20} />} title="整改任务" description="客户端只能看到律师已发布事项。提交后进入待律师复核，不能自行关闭。" />
      <FilterBar value={filter} setValue={setFilter} values={["全部", "高风险", "中风险", "低风险", "待整改", "整改中", "待律师复核", "已关闭", "已退回"]} />
      <div className="risk-grid">
        {risks.map((risk) => (
          <article key={risk.id} className={`risk-card ${risk.severity}`}>
            <RiskCardBody risk={risk} />
            {risk.status !== "closed" && (
              <div className="evidence-box">
                <textarea
                  placeholder="填写整改说明或附件名称，演示版不上传真实文件"
                  value={evidence[risk.id] || ""}
                  onChange={(event) => setEvidence({ ...evidence, [risk.id]: event.target.value })}
                />
                <button onClick={() => submitEvidence(risk.id, evidence[risk.id] || "")}>
                  <Send size={16} /> 提请律师复核
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function RiskCard({
  risk,
  lawyerMode,
  publishRisk,
  closeRisk,
  rejectRisk,
}: {
  risk: Risk;
  lawyerMode?: boolean;
  publishRisk: (id: string) => void;
  closeRisk: (id: string) => void;
  rejectRisk: (id: string) => void;
}) {
  return (
    <article className={`risk-card ${risk.severity}`}>
      <RiskCardBody risk={risk} />
      {lawyerMode && (
        <div className="button-row">
          {risk.status === "draft" && (
            <button onClick={() => publishRisk(risk.id)}>
              <Send size={16} /> 发布给客户
            </button>
          )}
          {risk.status === "submitted" && (
            <>
              <button onClick={() => closeRisk(risk.id)}>
                <CheckCircle2 size={16} /> 确认关闭
              </button>
              <button className="secondary" onClick={() => rejectRisk(risk.id)}>
                <XCircle size={16} /> 退回整改
              </button>
            </>
          )}
        </div>
      )}
    </article>
  );
}

function RiskCardBody({ risk }: { risk: Risk }) {
  return (
    <>
      <div className="card-head">
        <Badge label={severityLabel[risk.severity]} tone={risk.severity} />
        <Badge label={statusLabel[risk.status]} />
      </div>
      <h3>{risk.title}</h3>
      <p><strong>触发原因：</strong>{risk.trigger}</p>
      <p><strong>依据：</strong>{risk.basis}</p>
      <p><strong>整改动作：</strong>{risk.action}</p>
      <div className="risk-meta">
        <span>责任人：{risk.owner}</span>
        <span>截止：{risk.dueDate}</span>
        <span>律师：{risk.lawyer}</span>
      </div>
      {risk.clientEvidence && <div className="suggestion">客户反馈：{risk.clientEvidence}</div>}
      {risk.lawyerNote && <div className="suggestion">律师复核：{risk.lawyerNote}</div>}
      <details>
        <summary>查看留痕记录</summary>
        <ul>{risk.history.map((item) => <li key={item}>{item}</li>)}</ul>
      </details>
    </>
  );
}

function LogsPanel({ logs, addLog }: { logs: ServiceLog[]; addLog: (event: FormEvent<HTMLFormElement>) => void }) {
  return (
    <section className="content-card">
      <PanelTitle icon={<Clock size={20} />} title="律师服务工作量记录" description="把电话、微信、会议、谈判支持等隐形常法服务沉淀下来，月底可汇总进报告。" />
      <form className="compact-form" onSubmit={addLog}>
        <select name="type" defaultValue="电话会议">
          <option>电话会议</option>
          <option>微信咨询答复</option>
          <option>现场会议</option>
          <option>政策解读</option>
          <option>谈判支持</option>
          <option>合同审查</option>
          <option>出具专项意见</option>
        </select>
        <input name="date" type="date" defaultValue="2026-08-16" />
        <input name="duration" placeholder="服务时长" defaultValue="0.5 小时" />
        <select name="visibility" defaultValue="客户可见">
          <option>客户可见</option>
          <option>内部记录</option>
        </select>
        <input name="summary" placeholder="工作详情摘要" className="wide-input" required />
        <button type="submit">
          <Plus size={16} /> 补录服务
        </button>
      </form>
      <div className="log-list">
        {logs.map((log) => (
          <div key={log.id} className="log-item">
            <Badge label={log.type} />
            <strong>{log.summary}</strong>
            <span>{log.date} · {log.duration} · {log.recorder} · {log.visibility}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ReportPanel({
  workspace,
  risks,
  logs,
  materials,
  lawyerMode,
}: {
  workspace: Workspace;
  risks: Risk[];
  logs: ServiceLog[];
  materials: Material[];
  lawyerMode?: boolean;
}) {
  const published = risks.filter((risk) => risk.status !== "draft");
  const closed = risks.filter((risk) => risk.status === "closed");
  const overdue = published.filter(isOverdue);
  const high = published.filter((risk) => risk.severity === "high" && risk.status !== "closed");
  const expiring = materials.filter((material) => {
    const days = daysUntil(material.expirationDate);
    return days >= 0 && days <= material.warningDays;
  });

  return (
    <section className="content-card report-card">
      <PanelTitle icon={<FileText size={20} />} title="月度法律顾问报告" description="基于台账、风险整改和服务日志生成。演示版使用浏览器打印保存 PDF。" />
      <div className="report-actions">
        <button onClick={() => window.print()}>
          <Printer size={16} /> 打印/保存 PDF
        </button>
        {lawyerMode && (
          <button className="secondary">
            <CheckCircle2 size={16} /> 律师已复核报告
          </button>
        )}
      </div>
      <article className="report-page">
        <h2>{workspace.enterpriseName} 2026 年 8 月常法服务报告</h2>
        <p>服务团队：{workspace.lawyers.join("、")} · 服务期限：{workspace.servicePeriod}</p>
        <div className="report-grid">
          <Metric label="本月服务记录" value={logs.length} />
          <Metric label="已发布风险" value={published.length} />
          <Metric label="本月关闭风险" value={closed.length} tone="ok" />
          <Metric label="逾期未整改" value={overdue.length} tone="danger" />
        </div>
        <h3>一、本期顾问工作量</h3>
        <ul>{logs.map((log) => <li key={log.id}>{log.date} - {log.type}：{log.summary}</li>)}</ul>
        <h3>二、本期合规整改态势</h3>
        <p>本期共有 {published.length} 项已发布风险，其中 {closed.length} 项已关闭，{high.length} 项高风险仍需重点处理。</p>
        <ul>{published.slice(0, 5).map((risk) => <li key={risk.id}>{severityLabel[risk.severity]} · {risk.title} · {statusLabel[risk.status]}</li>)}</ul>
        <h3>三、下月重点整改建议</h3>
        <ul>
          {high.map((risk) => <li key={risk.id}>优先处理：{risk.title}，责任人 {risk.owner}，截止 {risk.dueDate}。</li>)}
          {expiring.map((material) => <li key={material.id}>到期提醒：{material.name} 将于 {daysUntil(material.expirationDate)} 天后到期。</li>)}
        </ul>
        <h3>四、律师专项提示</h3>
        <p>
          建议客户本月优先完成操控员资质续期、保单承保机身号确认以及景区服务协议审批失败条款补充。后续所有新增飞行项目进入执行前，应先完成资料台账登记和法律顾问复核。
        </p>
      </article>
    </section>
  );
}

function ClientOverview({
  workspace,
  riskStats,
  risks,
  materials,
  logs,
  drafts,
}: {
  workspace: Workspace;
  riskStats: { high: number; medium: number; low: number; newThisMonth: number; closedThisMonth: number; overdue: number; submitted: number };
  risks: Risk[];
  materials: Material[];
  logs: ServiceLog[];
  drafts: AiDraft[];
}) {
  return (
    <section className="content-card">
      <PanelTitle icon={<Eye size={20} />} title="客户合规概览" description="这里只展示律师已发布和已复核内容。AI 草稿、律师内部备注和其他客户数据不会出现在客户端。" />
      <div className="client-grid">
        <div className="summary-card">
          <h3>{workspace.status}</h3>
          <p>主要业务：{workspace.businessTypes.join("、")}</p>
          <p>主要场景：{workspace.scenarios.join("、")}</p>
          <p>负责律师：{workspace.lawyers.join("、")}</p>
        </div>
        <div className="summary-card">
          <Lock size={20} />
          <h3>权限隔离演示</h3>
          <p>当前客户端只能查看 {risks.length} 条已发布风险，无法查看 {drafts.filter((draft) => draft.status === "pending").length} 条内部 AI 草稿。</p>
        </div>
      </div>
      <section className="status-strip inline">
        <Metric label="高风险" value={riskStats.high} tone="danger" />
        <Metric label="中风险" value={riskStats.medium} tone="warning" />
        <Metric label="低风险" value={riskStats.low} tone="ok" />
        <Metric label="本月关闭" value={riskStats.closedThisMonth} />
      </section>
      <div className="two-column">
        <div>
          <h3 className="subheading">近期风险</h3>
          <div className="mini-list">{risks.slice(0, 4).map((risk) => <div key={risk.id}><AlertTriangle size={16} /><span>{risk.title}</span><small>{statusLabel[risk.status]}</small></div>)}</div>
        </div>
        <div>
          <h3 className="subheading">近期服务记录</h3>
          <div className="mini-list">{logs.slice(0, 4).map((log) => <div key={log.id}><Clock size={16} /><span>{log.summary}</span><small>{log.date}</small></div>)}</div>
        </div>
      </div>
      <h3 className="subheading">即将到期材料</h3>
      <div className="mini-list">{materials.filter((material) => daysUntil(material.expirationDate) <= material.warningDays).map((material) => <div key={material.id}><FileCheck2 size={16} /><span>{material.name}</span><small>{daysUntil(material.expirationDate)} 天后到期</small></div>)}</div>
    </section>
  );
}

function FilterBar({ value, setValue, values }: { value: string; setValue: (value: string) => void; values: string[] }) {
  return (
    <div className="filter-row">
      {values.map((item) => (
        <button key={item} className={value === item ? "selected" : ""} onClick={() => setValue(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}

function PanelTitle({ icon, title, description }: { icon: ReactNode; title: string; description: string }) {
  return (
    <div className="panel-title">
      <div className="panel-icon">{icon}</div>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function Badge({ label, tone }: { label: string; tone?: string }) {
  return <span className={`badge ${tone || ""}`}>{label}</span>;
}

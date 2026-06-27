"use client";

import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BarChart3,
  Bell,
  Blocks,
  Box,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Copy,
  Download,
  Eye,
  FileInput,
  FileText,
  FormInput,
  GripVertical,
  Image as ImageIcon,
  Layers3,
  LayoutDashboard,
  LayoutTemplate,
  Link2,
  ListFilter,
  Megaphone,
  Menu,
  Monitor,
  MoreHorizontal,
  MousePointerClick,
  PanelTop,
  Pencil,
  PlaySquare,
  Plus,
  Redo2,
  Rocket,
  Save,
  Search,
  Send,
  Settings2,
  Share2,
  Smartphone,
  Sparkles,
  Table2,
  TextCursorInput,
  Trash2,
  Type,
  Undo2,
  Users,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type View = "pages" | "editor" | "analytics" | "leads";
type Device = "mobile" | "desktop";
type BlockType =
  | "heading"
  | "text"
  | "image"
  | "button"
  | "tabs"
  | "form"
  | "divider"
  | "video"
  | "countdown"
  | "carousel"
  | "section"
  | "spacer";

type PageBlock = {
  id: string;
  type: BlockType;
  content: string;
  subtext?: string;
  color?: string;
  background?: string;
  align?: "left" | "center" | "right";
  radius?: number;
  href?: string;
};

type LandingPage = {
  id: string;
  name: string;
  description: string;
  status: "draft" | "published" | "offline";
  updatedAt: string;
  publishedAt?: string;
  visits: number;
  submissions: number;
  conversion: number;
  blocks: PageBlock[];
};

type Lead = {
  id: string;
  name: string;
  phone: string;
  company: string;
  page: string;
  channel: string;
  status: "待跟进" | "跟进中" | "已转化" | "无效";
  submittedAt: string;
  note: string;
};

type LibraryItem = {
  type: BlockType;
  label: string;
  icon: LucideIcon;
  color: string;
};

const PRIMARY = "#6C4AFF";
const STORAGE_KEY = "landing-builder-pages-v1";

const createBlock = (type: BlockType): PageBlock => {
  const id = `${type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const presets: Record<BlockType, Omit<PageBlock, "id" | "type">> = {
    heading: { content: "在这里输入标题", color: "#1F2430", align: "center", background: "#FFFFFF" },
    text: { content: "输入一段产品介绍，让访客快速了解你的核心价值。", color: "#606266", align: "left", background: "#FFFFFF" },
    image: { content: "产品主视觉", subtext: "建议尺寸 750 × 420 px", align: "center", background: "#EEF0FF", radius: 8 },
    button: { content: "立即领取", color: "#FFFFFF", background: PRIMARY, align: "center", radius: 6, href: "#form" },
    tabs: { content: "产品优势,适用场景,常见问题", color: "#1F2430", background: "#FFFFFF", align: "left" },
    form: { content: "预约专属顾问", subtext: "姓名,手机号,公司名称", color: "#1F2430", background: "#FFFFFF", radius: 8 },
    divider: { content: "分割线", color: "#E4E7ED", background: "#FFFFFF" },
    video: { content: "产品介绍视频", subtext: "点击播放", color: "#FFFFFF", background: "#202536", radius: 8 },
    countdown: { content: "限时优惠仅剩", subtext: "02 : 18 : 46", color: "#FFFFFF", background: "#FF5A5F", align: "center", radius: 6 },
    carousel: { content: "客户案例轮播", subtext: "1 / 3", color: "#FFFFFF", background: "#7C6CF2", radius: 8 },
    section: { content: "内容分组", subtext: "把相关内容组织在一个区块中", color: "#1F2430", background: "#F7F8FA", radius: 8 },
    spacer: { content: "留白", background: "#FFFFFF" },
  };
  return { id, type, ...presets[type] };
};

const starterBlocks = (): PageBlock[] => [
  { ...createBlock("section"), content: "让增长更简单", subtext: "一站式智能获客方案，7 天快速上线", background: "#F0EDFF" },
  { ...createBlock("heading"), content: "把每一次访问，变成真实增长" },
  { ...createBlock("text"), content: "无需开发，拖拽组合图文、表单与营销组件，快速创建高转化落地页。", align: "center" },
  { ...createBlock("button"), content: "免费预约演示" },
  { ...createBlock("form"), content: "领取行业增长方案", subtext: "姓名,手机号,公司名称" },
];

const initialPages: LandingPage[] = [
  {
    id: "page-growth-2026",
    name: "AI 增长方案预约页",
    description: "面向企业客户收集产品演示预约",
    status: "published",
    updatedAt: "2026-06-22 10:32",
    publishedAt: "2026-06-20 16:18",
    visits: 12846,
    submissions: 926,
    conversion: 7.21,
    blocks: starterBlocks(),
  },
  {
    id: "page-summer-campaign",
    name: "夏季渠道招募活动",
    description: "渠道合作伙伴招募活动页",
    status: "draft",
    updatedAt: "2026-06-21 18:06",
    visits: 3280,
    submissions: 158,
    conversion: 4.82,
    blocks: [
      { ...createBlock("countdown"), content: "合作申请倒计时" },
      { ...createBlock("heading"), content: "寻找一起增长的渠道伙伴" },
      { ...createBlock("carousel"), content: "合作伙伴成功案例" },
      { ...createBlock("tabs"), content: "合作权益,申请条件,合作流程" },
      { ...createBlock("form"), content: "提交合作申请", subtext: "联系人,手机号,公司名称" },
    ],
  },
  {
    id: "page-whitepaper",
    name: "行业白皮书下载页",
    description: "2026 企业增长白皮书资料领取",
    status: "offline",
    updatedAt: "2026-06-18 09:25",
    publishedAt: "2026-06-01 12:00",
    visits: 6894,
    submissions: 532,
    conversion: 7.72,
    blocks: [
      { ...createBlock("image"), content: "2026 企业增长白皮书" },
      { ...createBlock("heading"), content: "洞察增长新机会" },
      { ...createBlock("text"), content: "汇集 30+ 行业案例与实战方法，现在免费领取。", align: "center" },
      { ...createBlock("form"), content: "填写信息，立即下载", subtext: "姓名,手机号,邮箱" },
    ],
  },
];

const libraryGroups: { title: string; items: LibraryItem[] }[] = [
  {
    title: "基础组件",
    items: [
      { type: "heading", label: "标题", icon: Type, color: "#5686FF" },
      { type: "text", label: "正文", icon: TextCursorInput, color: "#3FC5C9" },
      { type: "image", label: "图片", icon: ImageIcon, color: "#FF8A5B" },
      { type: "button", label: "按钮", icon: MousePointerClick, color: "#6C7CFF" },
      { type: "video", label: "视频", icon: PlaySquare, color: "#FF6B6B" },
      { type: "divider", label: "分割线", icon: Menu, color: "#8D96A8" },
    ],
  },
  {
    title: "营销组件",
    items: [
      { type: "form", label: "表单", icon: FormInput, color: "#6C4AFF" },
      { type: "tabs", label: "Tab 容器", icon: PanelTop, color: "#FF6B74" },
      { type: "countdown", label: "倒计时", icon: Clock3, color: "#62C849" },
      { type: "carousel", label: "轮播图", icon: Layers3, color: "#F19A38" },
    ],
  },
  {
    title: "布局组件",
    items: [
      { type: "section", label: "内容区块", icon: Box, color: "#44B4D1" },
      { type: "spacer", label: "留白", icon: ArrowDown, color: "#8993A4" },
    ],
  },
];

const leads: Lead[] = [
  { id: "LD20260622018", name: "周言", phone: "138****6219", company: "启明科技", page: "AI 增长方案预约页", channel: "微信朋友圈", status: "待跟进", submittedAt: "2026-06-22 10:28", note: "希望本周安排产品演示。" },
  { id: "LD20260622017", name: "陈思", phone: "186****1045", company: "星海商贸", page: "AI 增长方案预约页", channel: "百度信息流", status: "跟进中", submittedAt: "2026-06-22 09:46", note: "重点关注线索自动分配。" },
  { id: "LD20260622016", name: "Mia", phone: "135****2098", company: "North Studio", page: "行业白皮书下载页", channel: "自然访问", status: "已转化", submittedAt: "2026-06-22 09:17", note: "已领取白皮书并添加企微。" },
  { id: "LD20260621042", name: "李明远", phone: "177****8932", company: "远见教育", page: "夏季渠道招募活动", channel: "公众号", status: "待跟进", submittedAt: "2026-06-21 18:32", note: "有华东地区渠道资源。" },
  { id: "LD20260621039", name: "王蕾", phone: "152****4827", company: "明川咨询", page: "AI 增长方案预约页", channel: "抖音广告", status: "无效", submittedAt: "2026-06-21 16:05", note: "号码无法接通。" },
  { id: "LD20260621031", name: "赵启", phone: "139****7034", company: "云象网络", page: "AI 增长方案预约页", channel: "微信朋友圈", status: "跟进中", submittedAt: "2026-06-21 14:11", note: "计划下月启动投放。" },
];

const navItems: { id: View; label: string; icon: LucideIcon }[] = [
  { id: "pages", label: "落地页管理", icon: LayoutDashboard },
  { id: "editor", label: "页面搭建", icon: Blocks },
  { id: "analytics", label: "数据中心", icon: BarChart3 },
  { id: "leads", label: "线索管理", icon: Table2 },
];

function formatNumber(value: number) {
  return new Intl.NumberFormat("zh-CN").format(value);
}

function statusStyle(status: LandingPage["status"]) {
  if (status === "published") return { label: "已发布", className: "bg-[#E8F8F1] text-[#008F56]" };
  if (status === "offline") return { label: "已下线", className: "bg-[#F1F2F4] text-[#6B7280]" };
  return { label: "草稿", className: "bg-[#FFF5DE] text-[#B76A00]" };
}

function leadStatusStyle(status: Lead["status"]) {
  const map: Record<Lead["status"], string> = {
    待跟进: "bg-[#FFF5DE] text-[#B76A00]",
    跟进中: "bg-[#EDE9FF] text-[#6041E8]",
    已转化: "bg-[#E8F8F1] text-[#008F56]",
    无效: "bg-[#F1F2F4] text-[#6B7280]",
  };
  return map[status];
}

export function LandingBuilderApp() {
  const [view, setView] = useState<View>("pages");
  const [pages, setPages] = useState<LandingPage[]>(initialPages);
  const [activePageId, setActivePageId] = useState(initialPages[0].id);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(initialPages[0].blocks[0].id);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState("");
  const [previewOpen, setPreviewOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [leadDetail, setLeadDetail] = useState<Lead | null>(null);
  const [history, setHistory] = useState<PageBlock[][]>([]);
  const [future, setFuture] = useState<PageBlock[][]>([]);

  const activePage = pages.find((page) => page.id === activePageId) ?? pages[0];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as LandingPage[];
          if (Array.isArray(parsed) && parsed.length) {
            setPages(parsed);
            setActivePageId(parsed[0].id);
            setSelectedBlockId(parsed[0].blocks[0]?.id ?? null);
          }
        } catch {
          // 本地缓存异常时继续使用内置示例数据。
        }
      }
      setReady(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (ready) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pages));
  }, [pages, ready]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const openEditor = (pageId: string) => {
    const page = pages.find((item) => item.id === pageId);
    setActivePageId(pageId);
    setSelectedBlockId(page?.blocks[0]?.id ?? null);
    setHistory([]);
    setFuture([]);
    setView("editor");
  };

  const replaceActiveBlocks = (nextBlocks: PageBlock[], record = true) => {
    if (!activePage) return;
    if (record) {
      setHistory((items) => [...items.slice(-29), activePage.blocks.map((block) => ({ ...block }))]);
      setFuture([]);
    }
    setPages((items) => items.map((page) => page.id === activePage.id ? { ...page, blocks: nextBlocks, updatedAt: "刚刚" } : page));
  };

  const undo = () => {
    const previous = history.at(-1);
    if (!previous || !activePage) return;
    setFuture((items) => [activePage.blocks.map((block) => ({ ...block })), ...items]);
    setHistory((items) => items.slice(0, -1));
    replaceActiveBlocks(previous, false);
    setSelectedBlockId(previous[0]?.id ?? null);
  };

  const redo = () => {
    const next = future[0];
    if (!next || !activePage) return;
    setHistory((items) => [...items, activePage.blocks.map((block) => ({ ...block }))]);
    setFuture((items) => items.slice(1));
    replaceActiveBlocks(next, false);
    setSelectedBlockId(next[0]?.id ?? null);
  };

  const publishActive = () => {
    if (!activePage) return;
    setPages((items) => items.map((page) => page.id === activePage.id ? { ...page, status: "published", publishedAt: "刚刚", updatedAt: "刚刚" } : page));
    setToast("发布成功，访问链接已更新");
  };

  const duplicatePage = (page: LandingPage) => {
    const clone: LandingPage = {
      ...page,
      id: `page-${Date.now()}`,
      name: `${page.name}（副本）`,
      status: "draft",
      updatedAt: "刚刚",
      publishedAt: undefined,
      visits: 0,
      submissions: 0,
      conversion: 0,
      blocks: page.blocks.map((block) => ({ ...block, id: `${block.type}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` })),
    };
    setPages((items) => [clone, ...items]);
    setToast("页面已复制");
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#1F2430] [font-family:'PingFang_SC','Microsoft_YaHei',Arial,sans-serif]">
      {view !== "editor" && <Sidebar view={view} onViewChange={setView} />}
      {view !== "editor" && <Topbar />}

      {view === "pages" && (
        <PagesView
          pages={pages}
          onCreate={() => setCreateOpen(true)}
          onEdit={openEditor}
          onPreview={(pageId) => { setActivePageId(pageId); setPreviewOpen(true); }}
          onDuplicate={duplicatePage}
          onToggleStatus={(pageId) => setPages((items) => items.map((page) => page.id === pageId ? { ...page, status: page.status === "published" ? "offline" : "published", updatedAt: "刚刚" } : page))}
        />
      )}
      {view === "analytics" && <AnalyticsView pages={pages} />}
      {view === "leads" && <LeadsView onDetail={setLeadDetail} />}
      {view === "editor" && activePage && (
        <EditorView
          page={activePage}
          selectedBlockId={selectedBlockId}
          historyCount={history.length}
          futureCount={future.length}
          onSelectBlock={setSelectedBlockId}
          onChangePage={(patch) => setPages((items) => items.map((page) => page.id === activePage.id ? { ...page, ...patch, updatedAt: "刚刚" } : page))}
          onChangeBlocks={replaceActiveBlocks}
          onBack={() => setView("pages")}
          onUndo={undo}
          onRedo={redo}
          onPreview={() => setPreviewOpen(true)}
          onPublish={publishActive}
          onSave={() => setToast("草稿已保存")}
        />
      )}

      {createOpen && (
        <CreatePageModal
          onClose={() => setCreateOpen(false)}
          onCreate={(name, template) => {
            const blocks = template === "blank" ? [] : starterBlocks();
            const page: LandingPage = {
              id: `page-${Date.now()}`,
              name,
              description: "新建落地页",
              status: "draft",
              updatedAt: "刚刚",
              visits: 0,
              submissions: 0,
              conversion: 0,
              blocks,
            };
            setPages((items) => [page, ...items]);
            setCreateOpen(false);
            openEditor(page.id);
          }}
        />
      )}
      {previewOpen && activePage && <PreviewModal page={activePage} onClose={() => setPreviewOpen(false)} />}
      {leadDetail && <LeadDrawer lead={leadDetail} onClose={() => setLeadDetail(null)} />}
      {toast && <div className="fixed left-1/2 top-5 z-[100] flex -translate-x-1/2 items-center gap-2 rounded-lg bg-[#242733] px-4 py-2.5 text-sm text-white shadow-xl"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#19B878] text-xs">✓</span>{toast}</div>}
    </div>
  );
}

function Sidebar({ view, onViewChange }: { view: View; onViewChange: (view: View) => void }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-[208px] flex-col bg-[#071E36] text-white">
      <div className="flex h-[64px] items-center gap-3 border-b border-white/10 px-5">
        <div className="relative grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#6C4AFF] shadow-[0_0_22px_rgba(108,74,255,.5)]">
          <Sparkles size={17} />
        </div>
        <div><div className="text-[16px] font-semibold tracking-wide">落地页工场</div><div className="text-[9px] uppercase tracking-[.18em] text-white/45">Growth Studio</div></div>
      </div>
      <div className="px-5 pb-2 pt-6 text-[11px] text-white/40">页面增长</div>
      <nav className="space-y-1 px-3">
        {navItems.map((item) => {
          const active = item.id === view;
          return (
            <button key={item.id} onClick={() => onViewChange(item.id)} className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-left text-[13px] transition ${active ? "bg-[#6C4AFF] font-medium text-white shadow-[0_6px_16px_rgba(108,74,255,.28)]" : "text-white/68 hover:bg-white/7 hover:text-white"}`}>
              <item.icon size={16} />{item.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-6 px-5 pb-2 text-[11px] text-white/40">平台配置</div>
      <nav className="space-y-1 px-3">
        {[{ label: "模板中心", icon: LayoutTemplate }, { label: "渠道管理", icon: Share2 }, { label: "发布设置", icon: Settings2 }].map((item) => (
          <button key={item.label} className="flex h-10 w-full cursor-pointer items-center gap-3 rounded-md px-3 text-left text-[13px] text-white/68 hover:bg-white/7 hover:text-white"><item.icon size={16} />{item.label}</button>
        ))}
      </nav>
      <div className="mt-auto border-t border-white/10 p-3">
        <button className="flex w-full items-center gap-3 rounded-md p-3 text-left hover:bg-white/7"><div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#8C72FF] to-[#4B7DFF] text-xs font-semibold">增</div><div className="min-w-0 flex-1"><div className="truncate text-xs">增长运营中心</div><div className="mt-0.5 text-[10px] text-white/40">管理员</div></div><MoreHorizontal size={15} className="text-white/45" /></button>
      </div>
    </aside>
  );
}

function Topbar() {
  return (
    <header className="fixed left-[208px] right-0 top-0 z-30 flex h-[54px] items-center justify-between border-b border-[#E5E7EB] bg-white px-6">
      <div className="flex items-center gap-2 text-xs text-[#8A9099]"><span>页面增长</span><ChevronRight size={13} /><span className="text-[#323741]">营销工作台</span></div>
      <div className="flex items-center gap-4"><div className="flex items-center gap-2 rounded-md bg-[#F5F6F8] px-3 py-1.5 text-xs text-[#59606B]"><span className="h-2 w-2 rounded-full bg-[#19B878]" />数据服务正常</div><button className="relative grid h-8 w-8 place-items-center rounded-full text-[#69707D] hover:bg-[#F3F4F6]"><Bell size={17} /><span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#FF4A4A]" /></button><CircleHelp size={17} className="text-[#69707D]" /></div>
    </header>
  );
}

function PageFrame({ title, description, action, children }: { title: string; description: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <main className="min-h-screen pl-[208px] pt-[54px]">
      <div className="mx-auto max-w-[1680px] p-6">
        <div className="mb-5 flex items-center justify-between"><div><h1 className="text-[20px] font-semibold text-[#1F2430]">{title}</h1><p className="mt-1 text-xs text-[#8A9099]">{description}</p></div>{action}</div>
        {children}
      </div>
    </main>
  );
}

function PagesView({
  pages,
  onCreate,
  onEdit,
  onPreview,
  onDuplicate,
  onToggleStatus,
}: {
  pages: LandingPage[];
  onCreate: () => void;
  onEdit: (pageId: string) => void;
  onPreview: (pageId: string) => void;
  onDuplicate: (page: LandingPage) => void;
  onToggleStatus: (pageId: string) => void;
}) {
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("all");
  const filtered = pages.filter((page) => (status === "all" || page.status === status) && page.name.toLowerCase().includes(keyword.toLowerCase()));
  const totals = pages.reduce((result, page) => ({ visits: result.visits + page.visits, submissions: result.submissions + page.submissions }), { visits: 0, submissions: 0 });

  return (
    <PageFrame
      title="落地页管理"
      description="创建、管理并发布面向不同营销场景的落地页"
      action={<button onClick={onCreate} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#6C4AFF] px-4 text-[13px] font-medium text-white shadow-[0_4px_12px_rgba(108,74,255,.22)] hover:bg-[#5E3DE8]"><Plus size={15} />新建落地页</button>}
    >
      <section className="mb-5 grid grid-cols-4 gap-4">
        {[
          { label: "页面总数", value: pages.length, suffix: "个", icon: FileText, color: "#6C4AFF", note: `${pages.filter((page) => page.status === "published").length} 个正在投放` },
          { label: "累计访问", value: formatNumber(totals.visits), suffix: "次", icon: Eye, color: "#2D7DFE", note: "较上周期 +12.6%" },
          { label: "收集线索", value: formatNumber(totals.submissions), suffix: "条", icon: Users, color: "#19B878", note: "较上周期 +8.4%" },
          { label: "平均转化率", value: totals.visits ? ((totals.submissions / totals.visits) * 100).toFixed(2) : "0.00", suffix: "%", icon: MousePointerClick, color: "#F09A37", note: "高于行业均值 1.3%" },
        ].map((metric) => (
          <article key={metric.label} className="rounded-lg border border-[#E5E7EB] bg-white p-4">
            <div className="flex items-center justify-between"><span className="text-xs text-[#747B86]">{metric.label}</span><span className="grid h-8 w-8 place-items-center rounded-lg" style={{ color: metric.color, background: `${metric.color}14` }}><metric.icon size={16} /></span></div>
            <div className="mt-2.5 flex items-end gap-1"><b className="text-[24px] font-semibold leading-none text-[#20242C]">{metric.value}</b><span className="pb-0.5 text-xs text-[#8B919B]">{metric.suffix}</span></div>
            <div className="mt-2 text-[11px] text-[#969CA6]">{metric.note}</div>
          </article>
        ))}
      </section>

      <section className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
        <div className="flex items-center justify-between border-b border-[#ECEEF1] p-4">
          <div className="flex items-center gap-3">
            <label className="flex h-8 w-[240px] items-center gap-2 rounded-md border border-[#DADDE0] px-2.5 focus-within:border-[#6C4AFF]"><Search size={14} className="text-[#9AA0AA]" /><input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="搜索页面名称" className="min-w-0 flex-1 border-0 bg-transparent text-xs outline-none placeholder:text-[#B2B7BF]" /></label>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-8 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#59606B] outline-none focus:border-[#6C4AFF]"><option value="all">全部状态</option><option value="published">已发布</option><option value="draft">草稿</option><option value="offline">已下线</option></select>
          </div>
          <button onClick={() => { setKeyword(""); setStatus("all"); }} className="h-8 cursor-pointer rounded-md px-3 text-xs text-[#6C4AFF] hover:bg-[#F2EFFF]">重置筛选</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead><tr className="h-11 bg-[#F5F6F8] text-[#606773]"><th className="w-[32%] px-5 font-medium">页面名称</th><th className="px-4 font-medium">状态</th><th className="px-4 font-medium">访问 / 提交</th><th className="px-4 font-medium">转化率</th><th className="px-4 font-medium">最后更新</th><th className="px-4 font-medium">操作</th></tr></thead>
            <tbody>
              {filtered.map((page) => {
                const pageStatus = statusStyle(page.status);
                return (
                  <tr key={page.id} className="h-[66px] border-t border-[#EEF0F2] hover:bg-[#FAFAFC]">
                    <td className="px-5"><div className="flex items-center gap-3"><div className="grid h-10 w-14 shrink-0 place-items-center overflow-hidden rounded border border-[#E4E6EA] bg-gradient-to-br from-[#E7E3FF] to-[#F8F6FF]"><LayoutTemplate size={18} className="text-[#6C4AFF]" /></div><div className="min-w-0"><button onClick={() => onEdit(page.id)} className="max-w-[280px] cursor-pointer truncate font-medium text-[#2E3440] hover:text-[#6C4AFF]">{page.name}</button><p className="mt-1 max-w-[320px] truncate text-[11px] text-[#9AA0AA]">{page.description}</p></div></div></td>
                    <td className="px-4"><span className={`inline-flex rounded px-2 py-1 text-[11px] ${pageStatus.className}`}>{pageStatus.label}</span></td>
                    <td className="px-4"><span className="text-[#303640]">{formatNumber(page.visits)}</span><span className="mx-1.5 text-[#CDD0D5]">/</span><span className="text-[#19A66F]">{formatNumber(page.submissions)}</span></td>
                    <td className="px-4 font-medium text-[#303640]">{page.conversion.toFixed(2)}%</td>
                    <td className="px-4 text-[#747B86]">{page.updatedAt}</td>
                    <td className="px-4"><div className="flex items-center gap-1"><ActionIcon label="编辑" icon={Pencil} onClick={() => onEdit(page.id)} /><ActionIcon label="预览" icon={Eye} onClick={() => onPreview(page.id)} /><ActionIcon label="复制" icon={Copy} onClick={() => onDuplicate(page)} /><button onClick={() => onToggleStatus(page.id)} className={`ml-1 h-7 cursor-pointer rounded px-2.5 text-[11px] ${page.status === "published" ? "text-[#6B7280] hover:bg-[#F1F2F4]" : "bg-[#F0EDFF] text-[#6C4AFF] hover:bg-[#E7E1FF]"}`}>{page.status === "published" ? "下线" : "发布"}</button></div></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {!filtered.length && <div className="grid h-48 place-items-center text-xs text-[#9AA0AA]">没有匹配的落地页</div>}
        </div>
        <div className="flex h-12 items-center justify-between border-t border-[#ECEEF1] px-5 text-[11px] text-[#8A9099]"><span>共 {filtered.length} 条记录</span><div className="flex items-center gap-1"><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]"><ChevronLeft size={13} /></button><button className="grid h-7 w-7 place-items-center rounded bg-[#6C4AFF] text-white">1</button><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]"><ChevronRight size={13} /></button></div></div>
      </section>
    </PageFrame>
  );
}

function ActionIcon({ label, icon: Icon, onClick }: { label: string; icon: LucideIcon; onClick: () => void }) {
  return <button title={label} onClick={onClick} className="grid h-7 w-7 cursor-pointer place-items-center rounded text-[#6C4AFF] hover:bg-[#F0EDFF]"><Icon size={14} /></button>;
}

function EditorView({
  page,
  selectedBlockId,
  historyCount,
  futureCount,
  onSelectBlock,
  onChangePage,
  onChangeBlocks,
  onBack,
  onUndo,
  onRedo,
  onPreview,
  onPublish,
  onSave,
}: {
  page: LandingPage;
  selectedBlockId: string | null;
  historyCount: number;
  futureCount: number;
  onSelectBlock: (id: string | null) => void;
  onChangePage: (patch: Partial<LandingPage>) => void;
  onChangeBlocks: (blocks: PageBlock[]) => void;
  onBack: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onPreview: () => void;
  onPublish: () => void;
  onSave: () => void;
}) {
  const [leftTab, setLeftTab] = useState<"components" | "templates">("components");
  const [rightTab, setRightTab] = useState<"block" | "page">("block");
  const [device, setDevice] = useState<Device>("mobile");
  const [componentKeyword, setComponentKeyword] = useState("");
  const selectedBlock = page.blocks.find((block) => block.id === selectedBlockId) ?? null;

  const dropAt = (event: React.DragEvent, index: number) => {
    event.preventDefault();
    event.stopPropagation();
    const existingId = event.dataTransfer.getData("application/x-landing-block-id");
    const newType = event.dataTransfer.getData("application/x-landing-block-type") as BlockType;
    if (existingId) {
      const from = page.blocks.findIndex((block) => block.id === existingId);
      if (from < 0) return;
      const next = [...page.blocks];
      const [moved] = next.splice(from, 1);
      const target = from < index ? index - 1 : index;
      next.splice(target, 0, moved);
      onChangeBlocks(next);
      onSelectBlock(moved.id);
      return;
    }
    if (newType) {
      const nextBlock = createBlock(newType);
      const next = [...page.blocks];
      next.splice(index, 0, nextBlock);
      onChangeBlocks(next);
      onSelectBlock(nextBlock.id);
      setRightTab("block");
    }
  };

  const updateSelected = (patch: Partial<PageBlock>) => {
    if (!selectedBlock) return;
    onChangeBlocks(page.blocks.map((block) => block.id === selectedBlock.id ? { ...block, ...patch } : block));
  };

  const moveSelected = (direction: -1 | 1) => {
    if (!selectedBlock) return;
    const index = page.blocks.findIndex((block) => block.id === selectedBlock.id);
    const target = index + direction;
    if (target < 0 || target >= page.blocks.length) return;
    const next = [...page.blocks];
    [next[index], next[target]] = [next[target], next[index]];
    onChangeBlocks(next);
  };

  const duplicateSelected = () => {
    if (!selectedBlock) return;
    const index = page.blocks.findIndex((block) => block.id === selectedBlock.id);
    const clone = { ...selectedBlock, id: `${selectedBlock.type}-${Date.now()}-copy` };
    const next = [...page.blocks];
    next.splice(index + 1, 0, clone);
    onChangeBlocks(next);
    onSelectBlock(clone.id);
  };

  const deleteSelected = () => {
    if (!selectedBlock) return;
    const index = page.blocks.findIndex((block) => block.id === selectedBlock.id);
    const next = page.blocks.filter((block) => block.id !== selectedBlock.id);
    onChangeBlocks(next);
    onSelectBlock(next[Math.max(0, index - 1)]?.id ?? null);
  };

  return (
    <div className="h-screen overflow-hidden bg-[#ECEEF2]">
      <header className="relative z-30 flex h-[54px] items-center justify-between border-b border-[#DDE0E5] bg-white px-4 shadow-sm">
        <div className="flex items-center gap-3"><button onClick={onBack} className="grid h-8 w-8 cursor-pointer place-items-center rounded-md text-[#5F6672] hover:bg-[#F2F3F5]"><ArrowLeft size={17} /></button><span className="h-5 w-px bg-[#E3E5E8]" /><div><div className="flex items-center gap-2 text-[13px] font-medium"><span>{page.name}</span><span className={`rounded px-1.5 py-0.5 text-[10px] ${statusStyle(page.status).className}`}>{statusStyle(page.status).label}</span></div><div className="mt-0.5 text-[10px] text-[#9AA0AA]">自动保存于刚刚</div></div></div>
        <div className="absolute left-1/2 flex -translate-x-1/2 items-center rounded-md bg-[#F1F2F4] p-0.5"><button onClick={() => setDevice("mobile")} className={`flex h-7 items-center gap-1.5 rounded px-3 text-[11px] ${device === "mobile" ? "bg-white text-[#6C4AFF] shadow-sm" : "text-[#737A85]"}`}><Smartphone size={13} />手机端</button><button onClick={() => setDevice("desktop")} className={`flex h-7 items-center gap-1.5 rounded px-3 text-[11px] ${device === "desktop" ? "bg-white text-[#6C4AFF] shadow-sm" : "text-[#737A85]"}`}><Monitor size={13} />桌面端</button></div>
        <div className="flex items-center gap-2"><button disabled={!historyCount} onClick={onUndo} title="撤销" className="grid h-8 w-8 place-items-center rounded-md text-[#606773] hover:bg-[#F2F3F5] disabled:cursor-not-allowed disabled:text-[#C8CBD0]"><Undo2 size={15} /></button><button disabled={!futureCount} onClick={onRedo} title="重做" className="grid h-8 w-8 place-items-center rounded-md text-[#606773] hover:bg-[#F2F3F5] disabled:cursor-not-allowed disabled:text-[#C8CBD0]"><Redo2 size={15} /></button><span className="mx-1 h-5 w-px bg-[#E3E5E8]" /><button onClick={onPreview} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#555C67] hover:border-[#B8A9FF] hover:text-[#6C4AFF]"><Eye size={14} />预览</button><button onClick={onSave} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#555C67] hover:border-[#B8A9FF] hover:text-[#6C4AFF]"><Save size={14} />保存</button><button onClick={onPublish} className="flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-[#6C4AFF] px-4 text-xs font-medium text-white hover:bg-[#5E3DE8]"><Rocket size={14} />发布</button></div>
      </header>

      <div className="grid h-[calc(100vh-54px)] grid-cols-[292px_minmax(420px,1fr)_330px]">
        <aside className="flex min-w-0 flex-col border-r border-[#DDE0E5] bg-white">
          <div className="grid h-12 grid-cols-2 border-b border-[#ECEEF1] px-4"><button onClick={() => setLeftTab("components")} className={`relative text-xs ${leftTab === "components" ? "font-medium text-[#6C4AFF]" : "text-[#737A85]"}`}>组件{leftTab === "components" && <span className="absolute inset-x-5 bottom-0 h-0.5 rounded bg-[#6C4AFF]" />}</button><button onClick={() => setLeftTab("templates")} className={`relative text-xs ${leftTab === "templates" ? "font-medium text-[#6C4AFF]" : "text-[#737A85]"}`}>模板{leftTab === "templates" && <span className="absolute inset-x-5 bottom-0 h-0.5 rounded bg-[#6C4AFF]" />}</button></div>
          {leftTab === "components" ? (
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="p-4"><label className="flex h-8 items-center gap-2 rounded-md border border-[#DADDE0] px-2.5 focus-within:border-[#6C4AFF]"><Search size={13} className="text-[#A2A7B0]" /><input value={componentKeyword} onChange={(event) => setComponentKeyword(event.target.value)} placeholder="搜索组件" className="min-w-0 flex-1 border-0 bg-transparent text-xs outline-none" /></label></div>
              {libraryGroups.map((group) => {
                const visible = group.items.filter((item) => item.label.toLowerCase().includes(componentKeyword.toLowerCase()));
                if (!visible.length) return null;
                return <div key={group.title} className="border-t border-[#F0F1F3] px-4 py-4"><div className="mb-3 flex items-center justify-between text-xs font-medium text-[#373D47]"><span>{group.title}</span><ChevronDown size={14} className="text-[#8C929C]" /></div><div className="grid grid-cols-3 gap-x-2 gap-y-4">{visible.map((item) => <LibraryCard key={item.type} item={item} />)}</div></div>;
              })}
            </div>
          ) : <TemplatePanel onApply={(blocks) => { onChangeBlocks(blocks); onSelectBlock(blocks[0]?.id ?? null); }} />}
        </aside>

        <main className="relative min-w-0 overflow-auto bg-[#ECEEF2]">
          <div className="sticky left-0 top-0 z-10 flex h-11 items-center justify-between border-b border-[#DDE0E5] bg-[#F8F9FA] px-4 text-[11px] text-[#737A85]"><div className="flex items-center gap-2"><Layers3 size={13} /><span>页面画布</span><span className="rounded bg-[#E9EAF0] px-2 py-0.5">{page.blocks.length} 个组件</span></div><span>拖拽组件至画布，点击组件编辑属性</span></div>
          <div className="flex min-h-[calc(100%-44px)] justify-center px-10 py-7">
            <div className={`transition-all duration-200 ${device === "mobile" ? "w-[390px]" : "w-[860px]"}`}>
              <div className={`overflow-hidden bg-white shadow-[0_8px_30px_rgba(31,36,48,.14)] ${device === "mobile" ? "rounded-[30px] border-[9px] border-[#F9FAFB]" : "rounded-lg border border-[#DDE0E5]"}`}>
                {device === "mobile" && <div className="relative h-8 bg-white"><span className="absolute left-1/2 top-2 h-2 w-16 -translate-x-1/2 rounded-full bg-[#E8EAEF]" /></div>}
                <div className={`relative min-h-[640px] bg-white ${device === "mobile" ? "max-h-[690px] overflow-y-auto" : "min-h-[620px]"}`} onDragOver={(event) => event.preventDefault()} onDrop={(event) => dropAt(event, page.blocks.length)}>
                  {page.blocks.length === 0 && <div className="absolute inset-0 grid place-items-center"><div className="text-center text-[#A0A6AF]"><div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-xl bg-[#F0EDFF] text-[#6C4AFF]"><Blocks size={22} /></div><p className="text-sm">从左侧拖入组件开始搭建</p><p className="mt-1 text-[11px]">也可以选择一个页面模板</p></div></div>}
                  {page.blocks.map((block, index) => (
                    <div key={block.id} onDragOver={(event) => { event.preventDefault(); event.stopPropagation(); }} onDrop={(event) => dropAt(event, index)}>
                      <div draggable onDragStart={(event) => { event.dataTransfer.setData("application/x-landing-block-id", block.id); event.dataTransfer.effectAllowed = "move"; }} onClick={(event) => { event.stopPropagation(); onSelectBlock(block.id); setRightTab("block"); }} className={`group relative cursor-pointer ${selectedBlockId === block.id ? "z-[2] ring-2 ring-inset ring-[#6C4AFF]" : "hover:ring-1 hover:ring-inset hover:ring-[#A996FF]"}`}>
                        {selectedBlockId === block.id && <div className="absolute -left-[26px] top-1/2 z-10 grid h-9 w-6 -translate-y-1/2 cursor-grab place-items-center rounded-l-md bg-[#6C4AFF] text-white"><GripVertical size={14} /></div>}
                        <BlockRenderer block={block} compact={device === "mobile"} />
                      </div>
                    </div>
                  ))}
                </div>
                {device === "mobile" && <div className="grid h-10 place-items-center bg-white"><span className="h-1 w-24 rounded-full bg-[#D9DCE2]" /></div>}
              </div>
            </div>
          </div>
        </main>

        <aside className="flex min-w-0 flex-col border-l border-[#DDE0E5] bg-white">
          <div className="grid h-12 grid-cols-2 border-b border-[#ECEEF1] px-4"><button onClick={() => setRightTab("block")} className={`relative text-xs ${rightTab === "block" ? "font-medium text-[#6C4AFF]" : "text-[#737A85]"}`}>组件属性{rightTab === "block" && <span className="absolute inset-x-6 bottom-0 h-0.5 rounded bg-[#6C4AFF]" />}</button><button onClick={() => setRightTab("page")} className={`relative text-xs ${rightTab === "page" ? "font-medium text-[#6C4AFF]" : "text-[#737A85]"}`}>页面设置{rightTab === "page" && <span className="absolute inset-x-6 bottom-0 h-0.5 rounded bg-[#6C4AFF]" />}</button></div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {rightTab === "block" ? (
              selectedBlock ? <BlockProperties block={selectedBlock} onUpdate={updateSelected} onMove={moveSelected} onDuplicate={duplicateSelected} onDelete={deleteSelected} /> : <div className="grid h-full place-items-center px-8 text-center text-xs leading-6 text-[#A0A6AF]">选择画布中的组件<br />即可编辑内容和样式</div>
            ) : <PageProperties page={page} onUpdate={onChangePage} />}
          </div>
        </aside>
      </div>
    </div>
  );
}

function LibraryCard({ item }: { item: LibraryItem }) {
  return (
    <div draggable onDragStart={(event) => { event.dataTransfer.setData("application/x-landing-block-type", item.type); event.dataTransfer.effectAllowed = "copy"; }} className="group flex cursor-grab flex-col items-center gap-1.5 rounded-md border border-transparent py-2 active:cursor-grabbing hover:border-[#DCD6FF] hover:bg-[#F8F6FF]">
      <span className="grid h-10 w-10 place-items-center rounded-lg text-white shadow-sm transition group-hover:-translate-y-0.5" style={{ background: item.color }}><item.icon size={19} /></span><span className="max-w-full truncate text-[11px] text-[#5F6672]">{item.label}</span>
    </div>
  );
}

function TemplatePanel({ onApply }: { onApply: (blocks: PageBlock[]) => void }) {
  const templates = [
    { name: "产品预约", label: "高转化表单", color: "from-[#E8E3FF] to-[#F8F6FF]", blocks: starterBlocks },
    { name: "活动报名", label: "倒计时活动", color: "from-[#FFE5DE] to-[#FFF7F1]", blocks: () => [createBlock("countdown"), createBlock("heading"), createBlock("image"), createBlock("tabs"), createBlock("form")] },
    { name: "资料领取", label: "白皮书下载", color: "from-[#DFF3FF] to-[#F3FBFF]", blocks: () => [createBlock("image"), createBlock("heading"), createBlock("text"), createBlock("form")] },
  ];
  return <div className="min-h-0 flex-1 overflow-y-auto p-4"><p className="mb-4 text-[11px] leading-5 text-[#8A9099]">选择模板会替换当前画布内容</p><div className="space-y-4">{templates.map((template) => <button key={template.name} onClick={() => onApply(template.blocks())} className="group w-full cursor-pointer overflow-hidden rounded-lg border border-[#E1E3E7] bg-white text-left hover:border-[#A996FF] hover:shadow-md"><div className={`grid h-28 place-items-center bg-gradient-to-br ${template.color}`}><div className="w-20 rounded bg-white p-2 shadow-sm"><div className="h-2 rounded bg-[#6C4AFF]/60" /><div className="mt-2 h-1.5 rounded bg-[#DADDE0]" /><div className="mt-1 h-1.5 w-2/3 rounded bg-[#DADDE0]" /><div className="mt-3 h-4 rounded bg-[#6C4AFF]" /></div></div><div className="flex items-center justify-between p-3"><div><div className="text-xs font-medium text-[#303640]">{template.name}</div><div className="mt-1 text-[10px] text-[#9AA0AA]">{template.label}</div></div><ChevronRight size={14} className="text-[#A8ADB6] group-hover:text-[#6C4AFF]" /></div></button>)}</div></div>;
}

function BlockRenderer({ block, compact = true }: { block: PageBlock; compact?: boolean }) {
  const style = { color: block.color, background: block.background, textAlign: block.align } as React.CSSProperties;
  const padding = compact ? "px-5" : "px-14";
  if (block.type === "heading") return <div className={`${padding} py-4`} style={style}><h2 className={`${compact ? "text-[22px]" : "text-[30px]"} font-semibold leading-tight`}>{block.content}</h2></div>;
  if (block.type === "text") return <div className={`${padding} py-3 text-[13px] leading-6`} style={style}>{block.content}</div>;
  if (block.type === "image") return <div className={`${padding} py-4`} style={{ background: "#FFFFFF" }}><div className="relative grid h-40 place-items-center overflow-hidden" style={{ background: block.background, borderRadius: block.radius }}><div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(255,255,255,.9),transparent_28%),linear-gradient(135deg,rgba(108,74,255,.22),rgba(45,125,254,.05))]" /><div className="relative text-center"><ImageIcon size={32} className="mx-auto text-[#6C4AFF]/70" /><div className="mt-2 text-sm font-medium text-[#4A426A]">{block.content}</div><div className="mt-1 text-[10px] text-[#8D87A1]">{block.subtext}</div></div></div></div>;
  if (block.type === "button") return <div className={`${padding} py-4`} style={{ textAlign: block.align, background: "#FFFFFF" }}><span className="inline-flex min-w-[150px] items-center justify-center px-6 py-3 text-sm font-medium shadow-sm" style={{ color: block.color, background: block.background, borderRadius: block.radius }}>{block.content}</span></div>;
  if (block.type === "tabs") {
    const tabs = block.content.split(",");
    return <div className={`${padding} py-4`} style={{ background: block.background }}><div className="flex border-b border-[#E6E8EC]">{tabs.map((tab, index) => <span key={tab} className={`relative flex-1 px-2 py-2 text-center text-xs ${index === 0 ? "font-medium text-[#6C4AFF]" : "text-[#737A85]"}`}>{tab}{index === 0 && <i className="absolute inset-x-3 bottom-0 h-0.5 rounded bg-[#6C4AFF]" />}</span>)}</div><div className="rounded-b bg-[#FAFAFC] p-4 text-center text-[11px] text-[#9AA0AA]">Tab 内容区域</div></div>;
  }
  if (block.type === "form") {
    const fields = (block.subtext ?? "姓名,手机号").split(",");
    return <div id="form" className={`${padding} py-5`} style={{ background: "#F7F8FA" }}><div className="border border-[#E6E8EC] bg-white p-5 shadow-sm" style={{ borderRadius: block.radius }}><div className="mb-4 text-center text-base font-semibold" style={{ color: block.color }}>{block.content}</div><div className={`grid gap-2.5 ${compact ? "grid-cols-1" : "grid-cols-2"}`}>{fields.map((field) => <div key={field} className="flex h-9 items-center rounded border border-[#DADDE0] bg-white px-3 text-[11px] text-[#A1A6AE]">请输入{field}</div>)}</div><div className="mt-3 grid h-10 place-items-center rounded bg-[#6C4AFF] text-xs font-medium text-white">提交信息</div><div className="mt-2 flex items-center justify-center gap-1 text-[9px] text-[#A0A6AF]"><span className="grid h-3 w-3 place-items-center rounded-sm bg-[#6C4AFF] text-[8px] text-white">✓</span>我已阅读并同意《隐私政策》</div></div></div>;
  }
  if (block.type === "divider") return <div className={`${padding} py-4`} style={{ background: block.background }}><div className="h-px" style={{ background: block.color }} /></div>;
  if (block.type === "video") return <div className={`${padding} py-4 bg-white`}><div className="relative grid h-44 place-items-center overflow-hidden" style={{ background: block.background, borderRadius: block.radius }}><div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(108,74,255,.45),transparent_55%)]" /><div className="relative text-center" style={{ color: block.color }}><span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/18 backdrop-blur"><PlaySquare size={23} /></span><div className="mt-2 text-sm">{block.content}</div><div className="mt-1 text-[10px] text-white/60">{block.subtext}</div></div></div></div>;
  if (block.type === "countdown") return <div className={`${padding} py-4`} style={{ background: "#FFFFFF" }}><div className="px-4 py-4 text-center" style={{ color: block.color, background: block.background, borderRadius: block.radius }}><div className="text-xs">{block.content}</div><div className="mt-1 font-mono text-[24px] font-semibold tracking-wider">{block.subtext}</div></div></div>;
  if (block.type === "carousel") return <div className={`${padding} py-4 bg-white`}><div className="relative grid h-40 place-items-center overflow-hidden" style={{ color: block.color, background: block.background, borderRadius: block.radius }}><div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" /><ChevronLeft size={18} className="absolute left-3" /><div className="relative text-center"><Layers3 size={27} className="mx-auto" /><div className="mt-2 text-sm font-medium">{block.content}</div><div className="mt-2 text-[10px] text-white/65">{block.subtext}</div></div><ChevronRight size={18} className="absolute right-3" /><div className="absolute bottom-3 flex gap-1"><i className="h-1.5 w-4 rounded bg-white" /><i className="h-1.5 w-1.5 rounded bg-white/40" /><i className="h-1.5 w-1.5 rounded bg-white/40" /></div></div></div>;
  if (block.type === "section") return <div className={`${padding} py-5`} style={{ background: block.background }}><div className="text-center"><span className="inline-flex rounded-full bg-white/70 px-3 py-1 text-[10px] font-medium text-[#6C4AFF]">增长解决方案</span><div className="mt-3 text-lg font-semibold" style={{ color: block.color }}>{block.content}</div><div className="mt-1 text-xs text-[#777C87]">{block.subtext}</div></div></div>;
  return <div className="grid h-10 place-items-center bg-white text-[9px] text-[#C0C4CC]">留白 40px</div>;
}

function BlockProperties({ block, onUpdate, onMove, onDuplicate, onDelete }: { block: PageBlock; onUpdate: (patch: Partial<PageBlock>) => void; onMove: (direction: -1 | 1) => void; onDuplicate: () => void; onDelete: () => void }) {
  const names: Record<BlockType, string> = { heading: "标题", text: "正文", image: "图片", button: "按钮", tabs: "Tab 容器", form: "表单", divider: "分割线", video: "视频", countdown: "倒计时", carousel: "轮播图", section: "内容区块", spacer: "留白" };
  const showContent = !["divider", "spacer"].includes(block.type);
  const showSubtext = ["image", "video", "countdown", "carousel", "section", "form"].includes(block.type);
  const showAlign = ["heading", "text", "button"].includes(block.type);
  const showRadius = ["image", "button", "form", "video", "countdown", "carousel", "section"].includes(block.type);
  const contentLabel = block.type === "tabs" ? "Tab 名称" : block.type === "form" ? "表单标题" : "内容";
  const subtextLabel = block.type === "form" ? "表单字段" : "辅助文字";
  return (
    <div>
      <div className="flex items-center justify-between border-b border-[#ECEEF1] px-4 py-3"><div className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded bg-[#F0EDFF] text-[#6C4AFF]"><Settings2 size={14} /></span><div><div className="text-xs font-medium">{names[block.type]}</div><div className="mt-0.5 text-[9px] text-[#A0A6AF]">ID · {block.id.slice(-8)}</div></div></div><div className="flex"><button onClick={() => onMove(-1)} title="上移" className="grid h-7 w-7 place-items-center rounded text-[#747B86] hover:bg-[#F3F4F6]"><ArrowUp size={13} /></button><button onClick={() => onMove(1)} title="下移" className="grid h-7 w-7 place-items-center rounded text-[#747B86] hover:bg-[#F3F4F6]"><ArrowDown size={13} /></button></div></div>
      <div className="p-4">
        <PropertySection title="内容设置">
          {showContent && <Field label={contentLabel}>{["text", "section"].includes(block.type) ? <textarea value={block.content} onChange={(event) => onUpdate({ content: event.target.value })} className="h-[72px] w-full resize-none rounded-md border border-[#DADDE0] px-3 py-2 text-xs outline-none focus:border-[#6C4AFF]" /> : <input value={block.content} onChange={(event) => onUpdate({ content: event.target.value })} className="h-8 w-full rounded-md border border-[#DADDE0] px-3 text-xs outline-none focus:border-[#6C4AFF]" />}</Field>}
          {showSubtext && <Field label={subtextLabel}><input value={block.subtext ?? ""} onChange={(event) => onUpdate({ subtext: event.target.value })} className="h-8 w-full rounded-md border border-[#DADDE0] px-3 text-xs outline-none focus:border-[#6C4AFF]" /><p className="mt-1 text-[9px] text-[#A0A6AF]">{block.type === "form" ? "多个字段使用英文逗号分隔" : "用于补充说明主要内容"}</p></Field>}
          {block.type === "button" && <Field label="跳转链接"><label className="flex h-8 items-center gap-2 rounded-md border border-[#DADDE0] px-2 focus-within:border-[#6C4AFF]"><Link2 size={13} className="text-[#9AA0AA]" /><input value={block.href ?? ""} onChange={(event) => onUpdate({ href: event.target.value })} className="min-w-0 flex-1 text-xs outline-none" /></label></Field>}
        </PropertySection>
        <PropertySection title="样式设置">
          {showAlign && <Field label="对齐方式"><div className="grid grid-cols-3 overflow-hidden rounded-md border border-[#DADDE0]">{([{ value: "left", icon: AlignLeft }, { value: "center", icon: AlignCenter }, { value: "right", icon: AlignRight }] as const).map((item) => <button key={item.value} onClick={() => onUpdate({ align: item.value })} className={`grid h-8 place-items-center border-r border-[#E3E5E8] last:border-0 ${block.align === item.value ? "bg-[#F0EDFF] text-[#6C4AFF]" : "text-[#747B86] hover:bg-[#F7F8FA]"}`}><item.icon size={14} /></button>)}</div></Field>}
          {block.type !== "spacer" && <Field label="文字颜色"><ColorControl value={block.color ?? "#1F2430"} onChange={(color) => onUpdate({ color })} /></Field>}
          {block.type !== "divider" && <Field label="背景颜色"><ColorControl value={block.background ?? "#FFFFFF"} onChange={(background) => onUpdate({ background })} /></Field>}
          {showRadius && <Field label="圆角"><div className="flex h-8 items-center overflow-hidden rounded-md border border-[#DADDE0]"><input type="range" min="0" max="24" value={block.radius ?? 0} onChange={(event) => onUpdate({ radius: Number(event.target.value) })} className="mx-2 min-w-0 flex-1 accent-[#6C4AFF]" /><span className="w-10 border-l border-[#E3E5E8] text-center text-[10px] text-[#737A85]">{block.radius ?? 0}px</span></div></Field>}
        </PropertySection>
        <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#ECEEF1] pt-4"><button onClick={onDuplicate} className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#DADDE0] text-[11px] text-[#59606B] hover:border-[#B9ACFF] hover:text-[#6C4AFF]"><Copy size={13} />复制组件</button><button onClick={onDelete} className="flex h-8 items-center justify-center gap-1.5 rounded-md border border-[#FFD1D1] text-[11px] text-[#E63232] hover:bg-[#FFF3F3]"><Trash2 size={13} />删除组件</button></div>
      </div>
    </div>
  );
}

function PropertySection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="mb-5"><div className="mb-3 flex items-center gap-2 text-[11px] font-medium text-[#4B515B]"><span className="h-3 w-0.5 rounded bg-[#6C4AFF]" />{title}</div><div className="space-y-3">{children}</div></section>;
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-[10px] text-[#747B86]">{label}</span>{children}</label>;
}

function ColorControl({ value, onChange }: { value: string; onChange: (color: string) => void }) {
  return <div className="flex h-8 items-center gap-2 rounded-md border border-[#DADDE0] px-2"><input type="color" value={value} onChange={(event) => onChange(event.target.value)} className="h-5 w-6 cursor-pointer border-0 bg-transparent p-0" /><input value={value} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 text-[11px] uppercase text-[#59606B] outline-none" /></div>;
}

function PageProperties({ page, onUpdate }: { page: LandingPage; onUpdate: (patch: Partial<LandingPage>) => void }) {
  const [shareEnabled, setShareEnabled] = useState(true);
  const [permanent, setPermanent] = useState(false);
  const [tracking, setTracking] = useState(true);
  return (
    <div className="p-4">
      <PropertySection title="基础信息">
        <Field label="页面名称"><input value={page.name} onChange={(event) => onUpdate({ name: event.target.value })} className="h-8 w-full rounded-md border border-[#DADDE0] px-3 text-xs outline-none focus:border-[#6C4AFF]" /></Field>
        <Field label="页面描述"><textarea value={page.description} onChange={(event) => onUpdate({ description: event.target.value })} className="h-16 w-full resize-none rounded-md border border-[#DADDE0] px-3 py-2 text-xs outline-none focus:border-[#6C4AFF]" /></Field>
        <Field label="导航标题"><input value={page.name} onChange={(event) => onUpdate({ name: event.target.value })} className="h-8 w-full rounded-md border border-[#DADDE0] px-3 text-xs outline-none focus:border-[#6C4AFF]" /></Field>
      </PropertySection>
      <PropertySection title="投放配置">
        <Field label="页面有效期"><div className="flex h-8 items-center gap-2 rounded-md border border-[#DADDE0] px-2 text-[10px] text-[#666D78]"><CalendarDays size={13} className="text-[#9AA0AA]" />2026-06-22 至 2026-12-31</div></Field>
        <ToggleRow label="永久有效" enabled={permanent} onChange={setPermanent} />
        <ToggleRow label="开启分享" enabled={shareEnabled} onChange={setShareEnabled} />
        <ToggleRow label="自动记录渠道参数" enabled={tracking} onChange={setTracking} />
      </PropertySection>
      <PropertySection title="搜索与分享">
        <Field label="搜索关键词"><input placeholder="多个关键词使用英文逗号分隔" className="h-8 w-full rounded-md border border-[#DADDE0] px-3 text-xs outline-none focus:border-[#6C4AFF]" /></Field>
        <Field label="分享摘要"><textarea defaultValue="了解一站式智能获客解决方案" className="h-16 w-full resize-none rounded-md border border-[#DADDE0] px-3 py-2 text-xs outline-none focus:border-[#6C4AFF]" /></Field>
      </PropertySection>
      <div className="rounded-md border border-[#DFD8FF] bg-[#F6F4FF] p-3 text-[10px] leading-5 text-[#655B83]">发布后系统会生成独立访问链接，并自动统计访问、点击和表单提交数据。</div>
    </div>
  );
}

function ToggleRow({ label, enabled, onChange }: { label: string; enabled: boolean; onChange: (enabled: boolean) => void }) {
  return <div className="flex h-8 items-center justify-between"><span className="text-[10px] text-[#747B86]">{label}</span><button onClick={() => onChange(!enabled)} className={`relative h-5 w-9 rounded-full transition ${enabled ? "bg-[#6C4AFF]" : "bg-[#C8CBD0]"}`}><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition ${enabled ? "left-[18px]" : "left-0.5"}`} /></button></div>;
}

function AnalyticsView({ pages }: { pages: LandingPage[] }) {
  const [range, setRange] = useState("近 7 天");
  const [selectedPage, setSelectedPage] = useState("all");
  const daily = [
    { day: "06-16", pv: 3120, uv: 2150, lead: 126 },
    { day: "06-17", pv: 3860, uv: 2490, lead: 165 },
    { day: "06-18", pv: 3540, uv: 2380, lead: 149 },
    { day: "06-19", pv: 4280, uv: 2870, lead: 202 },
    { day: "06-20", pv: 4870, uv: 3210, lead: 236 },
    { day: "06-21", pv: 5320, uv: 3560, lead: 278 },
    { day: "06-22", pv: 4680, uv: 3120, lead: 251 },
  ];
  const channels = [
    { name: "微信朋友圈", visits: 8960, users: 6280, leads: 526, rate: 8.38, trend: "+15.2%" },
    { name: "百度信息流", visits: 6218, users: 4560, leads: 342, rate: 7.50, trend: "+8.6%" },
    { name: "抖音广告", visits: 5326, users: 4012, leads: 264, rate: 6.58, trend: "+4.1%" },
    { name: "公众号", visits: 4210, users: 3150, leads: 217, rate: 6.89, trend: "+11.3%" },
    { name: "自然访问", visits: 956, users: 704, leads: 81, rate: 11.51, trend: "-2.4%" },
  ];
  const total = daily.reduce((sum, item) => ({ pv: sum.pv + item.pv, uv: sum.uv + item.uv, lead: sum.lead + item.lead }), { pv: 0, uv: 0, lead: 0 });
  const maxPv = Math.max(...daily.map((item) => item.pv));
  const points = daily.map((item, index) => `${38 + index * 118},${200 - (item.lead / 300) * 145}`).join(" ");

  return (
    <PageFrame title="数据中心" description="数据每小时更新，当前展示数据更新于 2026-06-22 10:00" action={<button className="flex h-8 items-center gap-1.5 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#59606B]"><Download size={14} />导出报表</button>}>
      <section className="mb-4 flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-white p-4">
        <div className="flex items-center gap-2 text-xs text-[#5E6570]"><span>落地页</span><select value={selectedPage} onChange={(event) => setSelectedPage(event.target.value)} className="h-8 w-[210px] rounded-md border border-[#DADDE0] bg-white px-3 outline-none focus:border-[#6C4AFF]"><option value="all">全部落地页</option>{pages.map((page) => <option key={page.id} value={page.id}>{page.name}</option>)}</select></div>
        <div className="flex items-center gap-2 text-xs text-[#5E6570]"><span>时间范围</span><select value={range} onChange={(event) => setRange(event.target.value)} className="h-8 w-[120px] rounded-md border border-[#DADDE0] bg-white px-3 outline-none focus:border-[#6C4AFF]"><option>今日</option><option>近 7 天</option><option>近 30 天</option></select></div>
        <button className="ml-1 h-8 rounded-md bg-[#6C4AFF] px-4 text-xs text-white">查询</button><button className="h-8 px-2 text-xs text-[#737A85]">重置</button>
      </section>
      <section className="mb-4 grid grid-cols-4 gap-4">
        {[
          { label: "页面浏览量（PV）", value: total.pv, change: "+12.6%", icon: Eye, color: "#6C4AFF" },
          { label: "访客数（UV）", value: total.uv, change: "+10.8%", icon: Users, color: "#2D7DFE" },
          { label: "表单提交", value: total.lead, change: "+8.4%", icon: FileInput, color: "#19B878" },
          { label: "访问转化率", value: `${((total.lead / total.uv) * 100).toFixed(2)}%`, change: "+0.7%", icon: MousePointerClick, color: "#F09A37" },
        ].map((metric) => <article key={metric.label} className="rounded-lg border border-[#E5E7EB] bg-white p-4"><div className="flex items-center justify-between text-xs text-[#747B86]"><span>{metric.label}</span><CircleHelp size={13} className="text-[#B0B5BD]" /></div><div className="mt-3 flex items-end justify-between"><strong className="text-[24px] font-semibold leading-none">{typeof metric.value === "number" ? formatNumber(metric.value) : metric.value}</strong><span className="text-[11px] text-[#00A667]">{metric.change} ↗</span></div><div className="mt-3 h-1 overflow-hidden rounded bg-[#F0F1F3]"><div className="h-full w-[68%] rounded" style={{ background: metric.color }} /></div></article>)}
      </section>
      <section className="mb-4 grid grid-cols-[minmax(0,1.7fr)_360px] gap-4">
        <article className="rounded-lg border border-[#E5E7EB] bg-white p-5"><div className="flex items-start justify-between"><div><h2 className="text-sm font-medium">访问与转化趋势</h2><p className="mt-1 text-[10px] text-[#9AA0AA]">PV、UV 与表单提交趋势对比</p></div><div className="flex gap-4 text-[10px] text-[#737A85]"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#6C4AFF]" />页面浏览</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-[#19B878]" />表单提交</span></div></div><div className="relative mt-5 h-[240px] border-b border-l border-[#E9EBEE]"><div className="absolute inset-0 flex flex-col justify-between">{[0, 1, 2, 3, 4].map((line) => <i key={line} className="block w-full border-t border-dashed border-[#ECEEF1]" />)}</div><div className="absolute inset-x-5 bottom-0 top-0 flex items-end justify-between gap-7">{daily.map((item) => <div key={item.day} className="group relative flex h-full flex-1 items-end justify-center"><div className="w-8 rounded-t bg-[#6C4AFF]/20 transition group-hover:bg-[#6C4AFF]/35" style={{ height: `${(item.pv / maxPv) * 88}%` }} /><span className="absolute -bottom-6 whitespace-nowrap text-[9px] text-[#9399A3]">{item.day}</span></div>)}</div><svg viewBox="0 0 790 220" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"><polyline fill="none" stroke="#19B878" strokeWidth="3" points={points} vectorEffect="non-scaling-stroke" />{daily.map((item, index) => <circle key={item.day} cx={38 + index * 118} cy={200 - (item.lead / 300) * 145} r="4" fill="#FFFFFF" stroke="#19B878" strokeWidth="2" vectorEffect="non-scaling-stroke" />)}</svg></div><div className="h-7" /></article>
        <article className="rounded-lg border border-[#E5E7EB] bg-white p-5"><div><h2 className="text-sm font-medium">转化漏斗</h2><p className="mt-1 text-[10px] text-[#9AA0AA]">从访问到有效线索的关键转化</p></div><div className="mt-6 space-y-3">{[
          { label: "页面访问", value: total.uv, width: "100%", color: "#6C4AFF", rate: "100%" },
          { label: "表单曝光", value: 13284, width: "78%", color: "#8065F4", rate: "86.7%" },
          { label: "开始填写", value: 3860, width: "56%", color: "#9B86F0", rate: "29.1%" },
          { label: "提交成功", value: total.lead, width: "38%", color: "#B9AAF1", rate: "36.4%" },
        ].map((item, index) => <div key={item.label} className="relative"><div className="mb-1.5 flex justify-between text-[10px]"><span className="text-[#5F6672]">{index + 1}. {item.label}</span><span className="text-[#8C929C]">{formatNumber(item.value)} · {item.rate}</span></div><div className="h-8 rounded-r-md text-white" style={{ width: item.width, background: item.color }} /></div>)}</div></article>
      </section>
      <section className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white"><div className="flex items-center justify-between p-4"><div><h2 className="text-sm font-medium">渠道效果</h2><p className="mt-1 text-[10px] text-[#9AA0AA]">按来源渠道评估访问质量和转化表现</p></div><button className="flex h-8 items-center gap-1.5 rounded-md border border-[#DADDE0] px-3 text-[11px] text-[#5F6672]"><ListFilter size={13} />配置渠道</button></div><table className="w-full text-left text-xs"><thead><tr className="h-10 bg-[#F5F6F8] text-[#606773]"><th className="px-5 font-medium">渠道</th><th className="px-4 font-medium">访问次数</th><th className="px-4 font-medium">访客数</th><th className="px-4 font-medium">线索数</th><th className="px-4 font-medium">转化率</th><th className="px-4 font-medium">较上周期</th></tr></thead><tbody>{channels.map((channel) => <tr key={channel.name} className="h-12 border-t border-[#EEF0F2]"><td className="px-5 font-medium text-[#303640]">{channel.name}</td><td className="px-4">{formatNumber(channel.visits)}</td><td className="px-4">{formatNumber(channel.users)}</td><td className="px-4">{formatNumber(channel.leads)}</td><td className="px-4"><div className="flex items-center gap-2"><span className="w-10">{channel.rate}%</span><div className="h-1.5 w-16 rounded bg-[#ECEEF1]"><div className="h-full rounded bg-[#6C4AFF]" style={{ width: `${channel.rate * 7}%` }} /></div></div></td><td className={`px-4 ${channel.trend.startsWith("+") ? "text-[#00A667]" : "text-[#E63232]"}`}>{channel.trend}</td></tr>)}</tbody></table></section>
    </PageFrame>
  );
}

function LeadsView({ onDetail }: { onDetail: (lead: Lead) => void }) {
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("全部状态");
  const [selected, setSelected] = useState<string[]>([]);
  const filtered = leads.filter((lead) => (status === "全部状态" || lead.status === status) && `${lead.name}${lead.phone}${lead.company}`.toLowerCase().includes(keyword.toLowerCase()));
  const exportLeads = () => {
    const rows = [["线索编号", "姓名", "手机号", "公司", "来源页面", "渠道", "状态", "提交时间"], ...filtered.map((lead) => [lead.id, lead.name, lead.phone, lead.company, lead.page, lead.channel, lead.status, lead.submittedAt])];
    const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(",")).join("\n")}`;
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "落地页线索.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  };
  return (
    <PageFrame title="线索管理" description="查看并跟进落地页表单收集的信息，敏感字段已脱敏展示" action={<button onClick={exportLeads} className="flex h-8 items-center gap-1.5 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#59606B]"><Download size={14} />导出线索</button>}>
      <section className="mb-4 grid grid-cols-4 gap-4">{[
        { label: "今日新增", value: 86, note: "较昨日 +12", color: "#6C4AFF" },
        { label: "待跟进", value: 128, note: "建议今日完成", color: "#F09A37" },
        { label: "跟进中", value: 245, note: "近 7 日", color: "#2D7DFE" },
        { label: "已转化", value: 376, note: "转化率 28.6%", color: "#19B878" },
      ].map((item) => <article key={item.label} className="rounded-lg border border-[#E5E7EB] bg-white px-4 py-3.5"><div className="flex items-center justify-between"><span className="text-xs text-[#737A85]">{item.label}</span><i className="h-2 w-2 rounded-full" style={{ background: item.color }} /></div><div className="mt-2 flex items-end justify-between"><b className="text-[22px] font-semibold">{item.value}</b><span className="text-[10px] text-[#9AA0AA]">{item.note}</span></div></article>)}</section>
      <section className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
        <div className="flex items-center justify-between border-b border-[#ECEEF1] p-4"><div className="flex items-center gap-3"><label className="flex h-8 w-[230px] items-center gap-2 rounded-md border border-[#DADDE0] px-2.5 focus-within:border-[#6C4AFF]"><Search size={13} className="text-[#9AA0AA]" /><input value={keyword} onChange={(event) => setKeyword(event.target.value)} placeholder="搜索姓名、手机号、公司" className="min-w-0 flex-1 text-xs outline-none" /></label><select value={status} onChange={(event) => setStatus(event.target.value)} className="h-8 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#5F6672]"><option>全部状态</option><option>待跟进</option><option>跟进中</option><option>已转化</option><option>无效</option></select><select className="h-8 rounded-md border border-[#DADDE0] bg-white px-3 text-xs text-[#5F6672]"><option>全部落地页</option><option>AI 增长方案预约页</option><option>行业白皮书下载页</option></select></div>{selected.length > 0 && <div className="text-[11px] text-[#747B86]">已选 {selected.length} 条 <button className="ml-2 rounded bg-[#F0EDFF] px-2 py-1 text-[#6C4AFF]">批量分配</button></div>}</div>
        <div className="overflow-x-auto"><table className="w-full text-left text-xs"><thead><tr className="h-11 bg-[#F5F6F8] text-[#606773]"><th className="w-10 px-4"><input type="checkbox" checked={selected.length === filtered.length && filtered.length > 0} onChange={(event) => setSelected(event.target.checked ? filtered.map((lead) => lead.id) : [])} className="accent-[#6C4AFF]" /></th><th className="px-3 font-medium">线索信息</th><th className="px-3 font-medium">公司</th><th className="px-3 font-medium">来源页面</th><th className="px-3 font-medium">渠道</th><th className="px-3 font-medium">状态</th><th className="px-3 font-medium">提交时间</th><th className="px-3 font-medium">操作</th></tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id} className="h-[58px] border-t border-[#EEF0F2] hover:bg-[#FAFAFC]"><td className="px-4"><input type="checkbox" checked={selected.includes(lead.id)} onChange={(event) => setSelected((items) => event.target.checked ? [...items, lead.id] : items.filter((id) => id !== lead.id))} className="accent-[#6C4AFF]" /></td><td className="px-3"><div className="font-medium text-[#303640]">{lead.name}<span className="ml-2 font-normal text-[#747B86]">{lead.phone}</span></div><div className="mt-1 text-[10px] text-[#A0A6AF]">{lead.id}</div></td><td className="px-3 text-[#5F6672]">{lead.company}</td><td className="max-w-[190px] truncate px-3 text-[#5F6672]">{lead.page}</td><td className="px-3"><span className="rounded bg-[#F1F2F4] px-2 py-1 text-[10px] text-[#656C77]">{lead.channel}</span></td><td className="px-3"><span className={`rounded px-2 py-1 text-[10px] ${leadStatusStyle(lead.status)}`}>{lead.status}</span></td><td className="px-3 text-[#747B86]">{lead.submittedAt}</td><td className="px-3"><button onClick={() => onDetail(lead)} className="cursor-pointer text-[#6C4AFF] hover:underline">查看详情</button></td></tr>)}</tbody></table></div>
        <div className="flex h-12 items-center justify-between border-t border-[#ECEEF1] px-5 text-[11px] text-[#8A9099]"><span>共 1,314 条线索</span><div className="flex items-center gap-1"><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]"><ChevronLeft size={13} /></button><button className="grid h-7 w-7 place-items-center rounded bg-[#6C4AFF] text-white">1</button><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]">2</button><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]">3</button><button className="grid h-7 w-7 place-items-center rounded border border-[#E0E2E6]"><ChevronRight size={13} /></button></div></div>
      </section>
    </PageFrame>
  );
}

function CreatePageModal({ onClose, onCreate }: { onClose: () => void; onCreate: (name: string, template: "starter" | "blank") => void }) {
  const [name, setName] = useState("未命名落地页");
  const [template, setTemplate] = useState<"starter" | "blank">("starter");
  const [error, setError] = useState("");
  const submit = () => {
    if (!name.trim()) {
      setError("请输入页面名称");
      return;
    }
    onCreate(name.trim(), template);
  };
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-[#101521]/45 p-6 backdrop-blur-[1px]" onMouseDown={onClose}>
      <div className="w-[680px] overflow-hidden rounded-lg bg-white shadow-[0_20px_60px_rgba(16,21,33,.24)]" onMouseDown={(event) => event.stopPropagation()}>
        <div className="flex h-14 items-center justify-between border-b border-[#E8EAED] px-5"><div><h2 className="text-sm font-medium">新建落地页</h2><p className="mt-0.5 text-[10px] text-[#9AA0AA]">选择合适的起点，稍后可自由调整所有内容</p></div><button onClick={onClose} className="grid h-8 w-8 place-items-center rounded hover:bg-[#F2F3F5]"><X size={16} /></button></div>
        <div className="p-6"><Field label="页面名称"><input autoFocus value={name} onChange={(event) => { setName(event.target.value); setError(""); }} className={`h-9 w-full rounded-md border px-3 text-xs outline-none ${error ? "border-[#FF4A4A]" : "border-[#DADDE0] focus:border-[#6C4AFF]"}`} />{error && <p className="mt-1 text-[10px] text-[#FF4A4A]">{error}</p>}</Field><div className="mt-5 text-[10px] text-[#747B86]">选择创建方式</div><div className="mt-2 grid grid-cols-2 gap-4"><button onClick={() => setTemplate("starter")} className={`overflow-hidden rounded-lg border-2 text-left transition ${template === "starter" ? "border-[#6C4AFF] shadow-[0_0_0_3px_rgba(108,74,255,.09)]" : "border-[#E1E3E7] hover:border-[#B9ACFF]"}`}><div className="grid h-32 place-items-center bg-gradient-to-br from-[#E8E3FF] to-[#FAF8FF]"><div className="w-28 rounded bg-white p-3 shadow-md"><div className="mx-auto h-2 w-14 rounded bg-[#6C4AFF]/50" /><div className="mx-auto mt-2 h-1.5 w-20 rounded bg-[#DADDE0]" /><div className="mt-3 h-5 rounded bg-[#6C4AFF]" /><div className="mt-2 grid grid-cols-2 gap-1"><i className="h-5 rounded bg-[#F1F2F4]" /><i className="h-5 rounded bg-[#F1F2F4]" /></div></div></div><div className="flex items-center justify-between p-3"><div><div className="text-xs font-medium">营销起步模板</div><div className="mt-1 text-[10px] text-[#9298A2]">内置标题、按钮和表单</div></div>{template === "starter" && <span className="grid h-5 w-5 place-items-center rounded-full bg-[#6C4AFF] text-[10px] text-white">✓</span>}</div></button><button onClick={() => setTemplate("blank")} className={`overflow-hidden rounded-lg border-2 text-left transition ${template === "blank" ? "border-[#6C4AFF] shadow-[0_0_0_3px_rgba(108,74,255,.09)]" : "border-[#E1E3E7] hover:border-[#B9ACFF]"}`}><div className="grid h-32 place-items-center bg-[#F7F8FA]"><div className="grid h-24 w-28 place-items-center rounded border-2 border-dashed border-[#C9CDD4] bg-white text-[#A2A7B0]"><Plus size={21} /></div></div><div className="flex items-center justify-between p-3"><div><div className="text-xs font-medium">空白页面</div><div className="mt-1 text-[10px] text-[#9298A2]">从零开始自由搭建</div></div>{template === "blank" && <span className="grid h-5 w-5 place-items-center rounded-full bg-[#6C4AFF] text-[10px] text-white">✓</span>}</div></button></div></div>
        <div className="flex h-14 items-center justify-end gap-2 border-t border-[#E8EAED] bg-[#FAFAFB] px-5"><button onClick={onClose} className="h-8 rounded-md border border-[#DADDE0] bg-white px-4 text-xs text-[#59606B]">取消</button><button onClick={submit} className="h-8 rounded-md bg-[#6C4AFF] px-5 text-xs font-medium text-white hover:bg-[#5E3DE8]">创建并编辑</button></div>
      </div>
    </div>
  );
}

function PreviewModal({ page, onClose }: { page: LandingPage; onClose: () => void }) {
  const [device, setDevice] = useState<Device>("mobile");
  return (
    <div className="fixed inset-0 z-[90] flex flex-col bg-[#1E2330]/95">
      <header className="flex h-14 items-center justify-between border-b border-white/10 bg-[#171B25] px-5 text-white"><div className="flex items-center gap-3"><button onClick={onClose} className="grid h-8 w-8 place-items-center rounded hover:bg-white/10"><X size={17} /></button><div><div className="text-xs font-medium">页面预览 · {page.name}</div><div className="mt-0.5 text-[9px] text-white/45">预览环境不会产生正式统计数据</div></div></div><div className="absolute left-1/2 flex -translate-x-1/2 rounded-md bg-white/8 p-0.5"><button onClick={() => setDevice("mobile")} className={`flex h-7 items-center gap-1.5 rounded px-3 text-[11px] ${device === "mobile" ? "bg-white text-[#303640]" : "text-white/65"}`}><Smartphone size={13} />手机</button><button onClick={() => setDevice("desktop")} className={`flex h-7 items-center gap-1.5 rounded px-3 text-[11px] ${device === "desktop" ? "bg-white text-[#303640]" : "text-white/65"}`}><Monitor size={13} />桌面</button></div><div className="flex items-center gap-2"><button className="flex h-8 items-center gap-1.5 rounded border border-white/15 px-3 text-[11px] text-white/75 hover:bg-white/8"><Share2 size={13} />分享预览</button><button onClick={onClose} className="h-8 rounded bg-[#6C4AFF] px-4 text-[11px]">返回编辑</button></div></header>
      <main className="min-h-0 flex-1 overflow-auto p-8"><div className={`mx-auto overflow-hidden bg-white shadow-[0_18px_70px_rgba(0,0,0,.35)] transition-all ${device === "mobile" ? "w-[390px] rounded-[30px] border-[9px] border-[#F8F9FB]" : "w-[980px] rounded-lg"}`}>{device === "mobile" && <div className="relative h-8"><i className="absolute left-1/2 top-2 h-2 w-16 -translate-x-1/2 rounded bg-[#E8EAEF]" /></div>}<div className="min-h-[680px] bg-white">{page.blocks.map((block) => <BlockRenderer key={block.id} block={block} compact={device === "mobile"} />)}{page.blocks.length === 0 && <div className="grid h-[680px] place-items-center text-xs text-[#A0A6AF]">当前页面暂无内容</div>}</div>{device === "mobile" && <div className="grid h-10 place-items-center"><i className="h-1 w-24 rounded bg-[#D9DCE2]" /></div>}</div></main>
    </div>
  );
}

function LeadDrawer({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const [status, setStatus] = useState<Lead["status"]>(lead.status);
  const [note, setNote] = useState(lead.note);
  const [saved, setSaved] = useState(false);
  return (
    <div className="fixed inset-0 z-[85] bg-[#101521]/35" onMouseDown={onClose}>
      <aside className="absolute inset-y-0 right-0 flex w-[520px] flex-col bg-white shadow-[-12px_0_36px_rgba(16,21,33,.16)]" onMouseDown={(event) => event.stopPropagation()}>
        <header className="flex h-14 items-center justify-between border-b border-[#E8EAED] px-5"><div><h2 className="text-sm font-medium">线索详情</h2><p className="mt-0.5 text-[9px] text-[#9AA0AA]">{lead.id}</p></div><button onClick={onClose} className="grid h-8 w-8 place-items-center rounded hover:bg-[#F2F3F5]"><X size={16} /></button></header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5"><div className="rounded-lg border border-[#E5E7EB] bg-[#FAFAFC] p-4"><div className="flex items-start justify-between"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#EDE9FF] font-medium text-[#6C4AFF]">{lead.name[0]}</span><div><div className="font-medium text-[#2E3440]">{lead.name}</div><div className="mt-1 text-xs text-[#747B86]">{lead.phone}</div></div></div><span className={`rounded px-2 py-1 text-[10px] ${leadStatusStyle(status)}`}>{status}</span></div></div>
          <PropertySection title="提交信息"><div className="grid grid-cols-2 gap-x-6 gap-y-4">{[
            ["姓名", lead.name], ["手机号", lead.phone], ["公司名称", lead.company], ["提交时间", lead.submittedAt], ["来源页面", lead.page], ["来源渠道", lead.channel],
          ].map(([label, value]) => <div key={label}><div className="text-[10px] text-[#9AA0AA]">{label}</div><div className="mt-1.5 text-xs text-[#343A45]">{value}</div></div>)}</div></PropertySection>
          <PropertySection title="渠道参数"><div className="overflow-hidden rounded-md border border-[#E4E6EA] text-[10px]"><div className="grid grid-cols-[110px_1fr] border-b border-[#E9EBEE]"><span className="bg-[#F5F6F8] px-3 py-2 text-[#747B86]">utm_source</span><span className="px-3 py-2">wechat_moments</span></div><div className="grid grid-cols-[110px_1fr] border-b border-[#E9EBEE]"><span className="bg-[#F5F6F8] px-3 py-2 text-[#747B86]">utm_campaign</span><span className="px-3 py-2">growth_solution_0622</span></div><div className="grid grid-cols-[110px_1fr]"><span className="bg-[#F5F6F8] px-3 py-2 text-[#747B86]">首次访问</span><span className="px-3 py-2">2026-06-22 10:21:08</span></div></div></PropertySection>
          <PropertySection title="跟进记录"><Field label="线索状态"><select value={status} onChange={(event) => setStatus(event.target.value as Lead["status"])} className="h-8 w-full rounded-md border border-[#DADDE0] bg-white px-3 text-xs outline-none focus:border-[#6C4AFF]"><option>待跟进</option><option>跟进中</option><option>已转化</option><option>无效</option></select></Field><Field label="跟进备注"><textarea value={note} onChange={(event) => setNote(event.target.value)} className="h-24 w-full resize-none rounded-md border border-[#DADDE0] p-3 text-xs outline-none focus:border-[#6C4AFF]" placeholder="记录本次跟进结果" /></Field>{saved && <p className="text-[10px] text-[#00A667]">跟进记录已保存</p>}</PropertySection>
        </div>
        <footer className="flex h-14 items-center justify-end gap-2 border-t border-[#E8EAED] bg-[#FAFAFB] px-5"><button onClick={onClose} className="h-8 rounded-md border border-[#DADDE0] bg-white px-4 text-xs text-[#59606B]">关闭</button><button onClick={() => setSaved(true)} className="flex h-8 items-center gap-1.5 rounded-md bg-[#6C4AFF] px-4 text-xs text-white"><Send size={13} />保存跟进</button></footer>
      </aside>
    </div>
  );
}

import { CaseManager } from "@/components/case-manager";
import { prisma } from "@/lib/prisma";
import { demoCases } from "@/lib/site";

export default async function AdminCasesPage() {
  const stored = prisma ? await prisma.caseStudy.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }) : [];
  const items = stored.length
    ? stored.map((item) => ({ id: item.id, title: item.title, imageUrl: item.imageUrl, prompt: item.prompt, styleKey: item.styleKey, published: item.published }))
    : demoCases.map((item) => ({ id: item.id, title: item.title, imageUrl: item.image, prompt: item.prompt, styleKey: item.styleKey, published: true }));
  return <div className="mx-auto max-w-[1200px]"><div className="mb-7"><h1 className="font-display text-3xl font-black">案例管理</h1><p className="mt-2 text-sm text-[#706b64]">上传案例图片和对应提示词，控制首页展示内容。</p></div><CaseManager initialCases={items} /></div>;
}

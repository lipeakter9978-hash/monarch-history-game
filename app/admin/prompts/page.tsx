import { PromptEditor } from "@/components/prompt-editor";
import { prisma } from "@/lib/prisma";
import { comicStyles, defaultFallbackPrompt } from "@/lib/site";

export default async function AdminPromptsPage() {
  const stored = prisma ? await prisma.promptTemplate.findMany({ orderBy: [{ type: "asc" }, { createdAt: "asc" }] }) : [];
  const prompts = stored.length
    ? stored.map((item) => ({ key: item.key, name: item.name, type: item.type, styleKey: item.styleKey, content: item.content, enabled: item.enabled }))
    : [
        { key: "fallback", name: "兜底提示词", type: "FALLBACK" as const, styleKey: null, content: defaultFallbackPrompt, enabled: true },
        ...comicStyles.map((style) => ({ key: `style-${style.key}`, name: `${style.name}提示词`, type: "STYLE" as const, styleKey: style.key, content: style.prompt, enabled: true })),
      ];
  return <div className="mx-auto max-w-[1000px]"><div className="mb-7"><h1 className="font-display text-3xl font-black">提示词配置</h1><p className="mt-2 text-sm text-[#706b64]">调整统一兜底规则和各漫画风格的专属描述。</p></div><PromptEditor initialPrompts={prompts} /></div>;
}


import { comicStyles, defaultFallbackPrompt, demoCases } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { saveImage } from "@/lib/storage";

type StoryFrame = { scene: string; action: string; camera: string };

export type ComicResult = {
  title: string;
  images: { url: string; prompt: string; order: number }[];
  demo: boolean;
};

async function getPrompts(styleKey: string) {
  const style = comicStyles.find((item) => item.key === styleKey) ?? comicStyles[0];
  if (!prisma) return { fallback: defaultFallbackPrompt, style: style.prompt };

  const templates = await prisma.promptTemplate.findMany({
    where: { enabled: true, OR: [{ key: "fallback" }, { styleKey }] },
  });
  return {
    fallback: templates.find((item) => item.key === "fallback")?.content ?? defaultFallbackPrompt,
    style: templates.find((item) => item.styleKey === styleKey)?.content ?? style.prompt,
  };
}

function demoResult(panelCount: number, sourceText: string): ComicResult {
  return {
    title: sourceText ? `${sourceText.slice(0, 16)}${sourceText.length > 16 ? "…" : ""}` : "未命名故事",
    images: Array.from({ length: panelCount }, (_, index) => ({
      url: demoCases[index % demoCases.length].image,
      prompt: `演示分镜 ${index + 1}：${sourceText.slice(0, 80)}`,
      order: index + 1,
    })),
    demo: true,
  };
}

async function openAiRequest<T>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`https://api.openai.com/v1${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`AI 服务请求失败：${response.status}`);
  return response.json() as Promise<T>;
}

export async function generateComic(input: {
  sourceText: string;
  styleKey: string;
  panelCount: number;
  aspectRatio: string;
  generationId: string;
}): Promise<ComicResult> {
  if (!process.env.OPENAI_API_KEY) {
    await new Promise((resolve) => setTimeout(resolve, 900));
    return demoResult(input.panelCount, input.sourceText);
  }

  const prompts = await getPrompts(input.styleKey);
  const plan = await openAiRequest<{
    choices: { message: { content: string } }[];
  }>("/chat/completions", {
    model: process.env.OPENAI_TEXT_MODEL || "gpt-4.1-mini",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: `${prompts.fallback}\n请输出 JSON：{\"title\":\"...\",\"characterBible\":\"...\",\"frames\":[{\"scene\":\"...\",\"action\":\"...\",\"camera\":\"...\"}]}，frames 必须正好 ${input.panelCount} 项。`,
      },
      { role: "user", content: input.sourceText },
    ],
  });

  const parsed = JSON.parse(plan.choices[0].message.content) as {
    title: string;
    characterBible: string;
    frames: StoryFrame[];
  };
  const size = input.aspectRatio === "16:9" ? "1536x1024" : input.aspectRatio === "9:16" ? "1024x1536" : "1024x1024";

  const images = await Promise.all(
    parsed.frames.slice(0, input.panelCount).map(async (frame, index) => {
      const imagePrompt = [
        prompts.style,
        `角色统一设定：${parsed.characterBible}`,
        `场景：${frame.scene}`,
        `动作：${frame.action}`,
        `镜头：${frame.camera}`,
        "单幅漫画画面，无文字、无对白框、无标志、无水印。",
      ].join("\n");
      const image = await openAiRequest<{ data: { b64_json: string }[] }>("/images/generations", {
        model: process.env.OPENAI_IMAGE_MODEL || "gpt-image-2",
        prompt: imagePrompt,
        size,
      });
      const key = `${input.generationId}/panel-${index + 1}.png`;
      const url = await saveImage(Buffer.from(image.data[0].b64_json, "base64"), key);
      return { url, prompt: imagePrompt, order: index + 1 };
    }),
  );

  return { title: parsed.title, images, demo: false };
}

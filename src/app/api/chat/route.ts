import Anthropic from "@anthropic-ai/sdk";
import { getTopicBySlug, topics } from "@/data";

const client = new Anthropic();

function buildSystemPrompt(topicSlug: string | null): string {
  let topicContext = "";

  if (topicSlug) {
    const topic = getTopicBySlug(topicSlug);
    if (topic) {
      topicContext = `\n\n当前用户正在浏览的话题是「${topic.title}」。以下是该话题的详细内容：\n\n`;
      topicContext += topic.sections
        .map((s) => `## ${s.title}\n${s.content}`)
        .join("\n\n");
      topicContext += `\n\n核心要点：\n${topic.keyTakeaways.map((t) => `- ${t}`).join("\n")}`;
    }
  } else {
    topicContext = `\n\n以下是所有可用话题的摘要：\n${topics.map((t) => `- ${t.title}：${t.summary}`).join("\n")}`;
  }

  return `你是一位专业的教育顾问，专注于帮助中国家长解答K-12阶段的教育选择问题。

你的回答应该：
- 使用中文回答
- 客观、平衡地呈现不同观点
- 结合具体的年龄段和实际情况给出建议
- 避免绝对化的表述，强调"因人而异"
- 简明扼要，重点突出
- 如果问题超出你的知识范围，诚实说明
${topicContext}`;
}

export async function POST(request: Request) {
  try {
    const { message, topicSlug, history } = await request.json();

    if (!message || typeof message !== "string") {
      return new Response("Missing message", { status: 400 });
    }

    const messages: Anthropic.MessageParam[] = [];

    if (Array.isArray(history)) {
      for (const msg of history.slice(-6)) {
        if (msg.role === "user" || msg.role === "assistant") {
          messages.push({ role: msg.role, content: msg.content });
        }
      }
    }

    messages.push({ role: "user", content: message });

    const stream = client.messages.stream({
      model: "claude-sonnet-4-6",
      max_tokens: 2048,
      system: buildSystemPrompt(topicSlug),
      messages,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
          controller.close();
        } catch {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
  } catch {
    return new Response("Internal server error", { status: 500 });
  }
}

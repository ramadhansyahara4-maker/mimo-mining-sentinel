import { NextRequest } from "next/server";
import { callMiMoAPI, type ChatMessage } from "@/lib/mimo";

export async function POST(request: NextRequest) {
  try {
    const { type, topic, tone, length } = await request.json();

    const messages: ChatMessage[] = [
      {
        role: "system",
        content: `You are a professional content creator powered by Xiaomi MiMo V2.5. Generate high-quality, engaging content based on user specifications. Follow these guidelines:
- Match the requested tone and style precisely
- Use proper formatting with headings, bullet points, etc.
- Make content engaging and well-structured
- Include relevant examples or data points when appropriate
- Optimize for readability`,
      },
      {
        role: "user",
        content: `Generate the following content:
- **Type**: ${type}
- **Topic**: ${topic}
- **Tone**: ${tone || "Professional"}
- **Length**: ${length || "Medium"}

Please create compelling, well-structured content.`,
      },
    ];

    const reply = await callMiMoAPI(messages, undefined, 0.8, 4096);

    return Response.json({ content: reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}

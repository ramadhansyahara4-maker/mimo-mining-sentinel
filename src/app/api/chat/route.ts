import { NextRequest } from "next/server";
import { callMiMoAPI, type ChatMessage } from "@/lib/mimo";

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    const systemMessage: ChatMessage = {
      role: "system",
      content:
        "You are MiMo AI Assistant, a helpful, intelligent, and friendly AI assistant powered by Xiaomi MiMo V2.5. You provide clear, accurate, and well-structured responses. You can help with coding, analysis, creative writing, math, and general knowledge. Always be helpful and concise.",
    };

    const allMessages: ChatMessage[] = [systemMessage, ...messages];
    const reply = await callMiMoAPI(allMessages, undefined, 0.7, 4096);

    return Response.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}

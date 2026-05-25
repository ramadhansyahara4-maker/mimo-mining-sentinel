import { NextRequest } from "next/server";
import { callMiMoAPI, type ChatMessage } from "@/lib/mimo";

export async function POST(request: NextRequest) {
  try {
    const { code, language } = await request.json();

    const messages: ChatMessage[] = [
      {
        role: "system",
        content: `You are an expert code reviewer powered by Xiaomi MiMo V2.5. Analyze the given code thoroughly and provide:

1. **Overview**: Brief summary of what the code does
2. **Issues Found**: List bugs, errors, or potential problems with severity (🔴 Critical, 🟡 Warning, 🔵 Info)
3. **Security**: Any security vulnerabilities or concerns
4. **Performance**: Performance optimization suggestions
5. **Best Practices**: Code style and best practice recommendations
6. **Improved Code**: Provide the improved version of the code with fixes applied

Format your response in clear markdown with sections. Be thorough but concise.`,
      },
      {
        role: "user",
        content: `Please review this ${language || "code"}:\n\n\`\`\`${language || ""}\n${code}\n\`\`\``,
      },
    ];

    const reply = await callMiMoAPI(messages, undefined, 0.3, 4096);

    return Response.json({ review: reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}

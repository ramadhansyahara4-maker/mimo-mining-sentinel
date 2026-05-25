import { NextRequest } from "next/server";
import { callMiMoAPI, type ChatMessage } from "@/lib/mimo";

export async function POST(request: NextRequest) {
  try {
    const { description, language, framework } = await request.json();

    const messages: ChatMessage[] = [
      {
        role: "system",
        content: `You are an expert software engineer and code generator powered by Xiaomi MiMo V2.5. Generate clean, production-ready code based on user descriptions. Follow these guidelines:
- Write clean, well-documented code
- Follow best practices and design patterns
- Include proper error handling
- Add helpful comments for complex logic
- Use modern syntax and features
- Include necessary imports and dependencies
- Provide a brief explanation of the generated code`,
      },
      {
        role: "user",
        content: `Generate code with the following specifications:
- **Description**: ${description}
- **Language**: ${language || "TypeScript"}
- **Framework**: ${framework || "None specified"}

Please generate complete, production-ready code with explanations.`,
      },
    ];

    const reply = await callMiMoAPI(messages, undefined, 0.4, 4096);

    return Response.json({ code: reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}

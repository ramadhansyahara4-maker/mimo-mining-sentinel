export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface MiMoResponse {
  id: string;
  choices: {
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

const API_BASE_URL = process.env.MIMO_API_BASE_URL || "https://api.xiaomimimo.com/v1";
const API_KEY = process.env.MIMO_API_KEY || "";
const DEFAULT_MODEL = process.env.MIMO_MODEL || "MiMo-V2.5-Reasoning";

export async function callMiMoAPI(
  messages: ChatMessage[],
  model?: string,
  temperature: number = 0.7,
  maxTokens: number = 2048
): Promise<string> {
  const response = await fetch(`${API_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: model || DEFAULT_MODEL,
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: false,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`MiMo API error: ${response.status} - ${error}`);
  }

  const data: MiMoResponse = await response.json();
  return data.choices[0]?.message?.content || "";
}

export async function* streamMiMoAPI(
  messages: ChatMessage[],
  model?: string,
  temperature: number = 0.7,
  maxTokens: number = 2048
): AsyncGenerator<string> {
  const response = await fetch(`${API_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: model || DEFAULT_MODEL,
      messages,
      temperature,
      max_tokens: maxTokens,
      stream: true,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`MiMo API error: ${response.status} - ${error}`);
  }

  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response body");

  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() || "";

    for (const line of lines) {
      if (line.startsWith("data: ")) {
        const data = line.slice(6);
        if (data === "[DONE]") return;
        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) yield content;
        } catch {
          // skip malformed chunks
        }
      }
    }
  }
}

"use client";

interface AiMessage {
  role: "user" | "assistant";
  content: string;
}

export async function askAI(
  messages: AiMessage[],
  systemPrompt: string,
  mode: "setup" | "add" | "chat" = "chat"
): Promise<string> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, systemPrompt, mode }),
    });

    if (!res.ok) {
      const data = await res.json();
      console.error("AI error:", data.error);
      return "";
    }

    const data = await res.json();
    return data.response || "";
  } catch (err) {
    console.error("AI fetch error:", err);
    return "";
  }
}

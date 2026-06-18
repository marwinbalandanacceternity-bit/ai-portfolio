"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, Loader2, CheckCircle2 } from "lucide-react";
import { portfolioQuestions } from "@/lib/bot-questions";
import { PortfolioEntry } from "@/lib/types";
import { savePortfolioEntry } from "@/lib/portfolio-store";
import { askAI } from "@/lib/use-ai";

interface Message {
  role: "bot" | "user";
  content: string;
}

const SYSTEM_PROMPT = `You are a friendly project-recording assistant helping a developer add a project to their portfolio.

You ask questions one at a time to collect project details. The fields are:
1. Project title/name
2. Short description (1-2 sentences)
3. Category (Web, Backend, Mobile, AI/ML, Data, Game, Tool, Design, Other)
4. Tech stack (comma-separated list)
5. Role (what they did)
6. Highlights/achievements (comma-separated, optional)
7. Date (when they worked on it)
8. Live link (optional)
9. GitHub repo URL (optional)

RULES:
- Keep responses SHORT (1-2 sentences).
- Be casual and encouraging.
- If the user is confused, explain the current field with examples. Do NOT advance.
- If the user gives a valid answer, start your response with [VALID] followed by your confirmation.
- If they're confused/chatting/invalid, start with [RETRY] followed by your helpful response.
- For optional fields (highlights, link, github), if the user says "skip", "none", "no", or just presses enter, respond with [VALID] and confirm the skip.
- For category, if their answer doesn't match exactly, pick the closest one from the list.
- Never output JSON. Be natural.`;

export default function AddProjectBot({ onComplete }: { onComplete: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Let's add a new project to your portfolio! What's it called?" },
  ]);
  const [aiHistory, setAiHistory] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Let's add a new project to your portfolio! What's it called?" },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [done, setDone] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const currentQ = portfolioQuestions[step];

  const handleSend = async () => {
    const value = input.trim();
    setInput("");

    if (value) {
      setMessages((prev) => [...prev, { role: "user", content: value }]);
    }

    const userMsg = value || "(skipped)";
    const newAiHistory = [...aiHistory, { role: "user" as const, content: userMsg }];
    setAiHistory(newAiHistory);

    setIsTyping(true);

    const contextPrompt = `${SYSTEM_PROMPT}\n\nCurrent step: ${step + 1}/9\nCurrent field: "${currentQ.field}"\nQuestion: "${currentQ.question}"`;

    const aiResponse = await askAI(newAiHistory, contextPrompt, "add");

    setIsTyping(false);

    if (!aiResponse) {
      // Fallback
      const newAnswers = { ...answers, [currentQ.field]: value };
      setAnswers(newAnswers);
      advanceOrFinish(newAnswers);
      return;
    }

    const isValid = aiResponse.startsWith("[VALID]");
    const cleanResponse = aiResponse.replace(/^\[(VALID|RETRY)\]\s*/, "");

    setMessages((prev) => [...prev, { role: "bot", content: cleanResponse }]);
    setAiHistory((prev) => [...prev, { role: "assistant", content: cleanResponse }]);

    if (isValid) {
      const newAnswers = { ...answers, [currentQ.field]: value };
      setAnswers(newAnswers);
      advanceOrFinish(newAnswers);
    }
  };

  const advanceOrFinish = async (currentAnswers: Record<string, string>) => {
    const nextStep = step + 1;
    if (nextStep < portfolioQuestions.length) {
      setStep(nextStep);
      setTimeout(() => {
        const nextQ = portfolioQuestions[nextStep];
        setMessages((prev) => [...prev, { role: "bot", content: nextQ.question }]);
        setAiHistory((prev) => [...prev, { role: "assistant", content: nextQ.question }]);
      }, 600);
    } else {
      const entry: PortfolioEntry = {
        id: `manual-${Date.now()}`,
        title: currentAnswers.title || "Untitled",
        description: currentAnswers.description || "",
        techStack: (currentAnswers.techStack || "").split(",").map((s) => s.trim()).filter(Boolean),
        role: currentAnswers.role || "Developer",
        highlights: (currentAnswers.highlights || "").split(",").map((s) => s.trim()).filter(Boolean),
        category: currentAnswers.category || "Other",
        date: currentAnswers.date || new Date().toISOString().slice(0, 10),
        link: currentAnswers.link || undefined,
        github: currentAnswers.github || undefined,
        fromGitHub: false,
      };
      await savePortfolioEntry(entry);
      setDone(true);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: "bot", content: `"${entry.title}" is now in your portfolio! 🎉` },
        ]);
        setTimeout(onComplete, 1500);
      }, 600);
    }
  };

  const handleSelect = async (option: string) => {
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: option }]);

    const newAnswers = { ...answers, [currentQ.field]: option };
    setAnswers(newAnswers);

    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 400));
    setIsTyping(false);

    setMessages((prev) => [...prev, { role: "bot", content: `${option} — nice!` }]);
    setAiHistory((prev) => [
      ...prev,
      { role: "user", content: option },
      { role: "assistant", content: `${option} — nice!` },
    ]);

    advanceOrFinish(newAnswers);
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "bot" && (
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                {done && i === messages.length - 1 ? (
                  <CheckCircle2 size={16} className="text-green-400" />
                ) : (
                  <Bot size={16} className="text-accent" />
                )}
              </div>
            )}
            <div
              className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "bg-accent text-white rounded-br-md"
                  : "glass rounded-bl-md"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
              <Bot size={16} className="text-accent" />
            </div>
            <div className="glass px-4 py-3 rounded-2xl rounded-bl-md flex gap-1">
              <span className="typing-dot w-2 h-2 rounded-full bg-foreground/50" />
              <span className="typing-dot w-2 h-2 rounded-full bg-foreground/50" />
              <span className="typing-dot w-2 h-2 rounded-full bg-foreground/50" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Step progress */}
      <div className="px-4 pb-2">
        <div className="flex gap-1">
          {portfolioQuestions.map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-all ${
                i < step ? "bg-accent" : i === step ? "bg-accent/50" : "bg-surface-2"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-4 border-t border-border">
        {currentQ?.type === "select" && currentQ.options && !done ? (
          <div className="flex flex-wrap gap-2">
            {currentQ.options.map((opt) => (
              <button
                key={opt}
                onClick={() => handleSelect(opt)}
                className="px-4 py-2 rounded-xl text-sm glass hover:bg-accent/20 hover:text-accent transition-all"
              >
                {opt}
              </button>
            ))}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={currentQ?.placeholder || "Type here..."}
              className="flex-1 bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
              disabled={done}
              autoFocus
            />
            <button
              type="submit"
              disabled={isTyping || done}
              className="bg-accent hover:bg-accent/80 disabled:opacity-40 text-white p-2.5 rounded-xl transition-all"
            >
              {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

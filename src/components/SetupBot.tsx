"use client";

import { useState, useRef, useEffect } from "react";
import { Bot, Send, Loader2 } from "lucide-react";
import { profileQuestions } from "@/lib/bot-questions";
import { saveProfile, UserProfile } from "@/lib/portfolio-store";
import { askAI } from "@/lib/use-ai";

interface Message {
  role: "bot" | "user";
  content: string;
}

const SYSTEM_PROMPT = `You are a friendly, concise portfolio setup assistant. You're helping a user set up their developer portfolio website by collecting their info step by step.

You are currently asking questions one at a time. The questions in order are:
1. Their full name
2. Their professional title/role (e.g. "Full-Stack Developer", "CS Student", "Creative Technologist")
3. A short bio (2-3 sentences about themselves)
4. Their GitHub username (just the username, not the full URL)

RULES:
- Keep responses SHORT (1-2 sentences max).
- Be casual, friendly, and encouraging.
- If the user seems confused, explain what the current question is asking with examples. Do NOT advance to the next question.
- If the user gives a valid answer, confirm it warmly and I'll handle moving to the next question.
- If the user chats casually (like "hi" or "how are you"), respond briefly and steer back to the current question.
- If the answer seems wrong for the field (e.g. a URL when asked for a name), gently point it out and re-ask.
- NEVER output JSON. NEVER mention you're an AI. Just be a helpful assistant.
- Respond ONLY with your message text, nothing else.`;

export default function SetupBot({ onComplete }: { onComplete: (profile: UserProfile) => void }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hey! I'm your portfolio assistant. Let's get your site set up — it'll only take a minute. What's your name?" },
  ]);
  const [aiHistory, setAiHistory] = useState<{ role: "user" | "assistant"; content: string }[]>([
    { role: "assistant", content: "Hey! I'm your portfolio assistant. Let's get your site set up — it'll only take a minute. What's your name?" },
  ]);
  const [input, setInput] = useState("");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const value = input.trim();
    setInput("");

    setMessages((prev) => [...prev, { role: "user", content: value }]);
    const newAiHistory = [...aiHistory, { role: "user" as const, content: value }];
    setAiHistory(newAiHistory);

    setIsTyping(true);

    const currentQ = profileQuestions[step];
    const contextPrompt = `${SYSTEM_PROMPT}\n\nCurrent step: ${step + 1}/4\nCurrent question being asked: "${currentQ.question}"\nField we need: ${currentQ.id}\n\nAfter the user responds, decide:\n- If they gave a valid answer for the "${currentQ.id}" field, start your response with [VALID] followed by your friendly confirmation message.\n- If they're confused, chatting, or gave an invalid answer, start your response with [RETRY] followed by your helpful response.\n\nExtract the actual value when valid. For "name" accept any reasonable name. For "title" accept any job title/role. For "bio" accept 1+ sentences. For "githubUsername" accept a single word/handle (no URLs).`;

    const aiResponse = await askAI(newAiHistory, contextPrompt, "setup");

    setIsTyping(false);

    if (!aiResponse) {
      // Fallback if AI fails
      setMessages((prev) => [...prev, { role: "bot", content: "Got it! Let's keep going." }]);
      const newAnswers = { ...answers, [currentQ.id]: value };
      setAnswers(newAnswers);
      advanceStep(newAnswers, value);
      return;
    }

    const isValid = aiResponse.startsWith("[VALID]");
    const cleanResponse = aiResponse.replace(/^\[(VALID|RETRY)\]\s*/, "");

    setMessages((prev) => [...prev, { role: "bot", content: cleanResponse }]);
    setAiHistory((prev) => [...prev, { role: "assistant", content: cleanResponse }]);

    if (isValid) {
      // Extract the answer — for github username, try to clean it
      let extractedValue = value;
      if (currentQ.id === "githubUsername") {
        // Strip github.com URL if they pasted one
        extractedValue = value.replace(/https?:\/\/(www\.)?github\.com\//i, "").replace(/\/$/, "");
      }

      const newAnswers = { ...answers, [currentQ.id]: extractedValue };
      setAnswers(newAnswers);
      advanceStep(newAnswers, extractedValue);
    }
    // If not valid, we stay on the same step — user can try again
  };

  const advanceStep = async (currentAnswers: Record<string, string>, _lastValue: string) => {
    const nextStep = step + 1;
    if (nextStep < profileQuestions.length) {
      setStep(nextStep);
      // AI already included the next question context in its response, but let's
      // also show the next question explicitly after a small delay
      setTimeout(() => {
        const nextQ = profileQuestions[nextStep];
        setMessages((prev) => [...prev, { role: "bot", content: nextQ.question }]);
        setAiHistory((prev) => [...prev, { role: "assistant", content: nextQ.question }]);
      }, 800);
    } else {
      // All done!
      const profile: UserProfile = {
        name: currentAnswers.name || "",
        title: currentAnswers.title || "",
        bio: currentAnswers.bio || "",
        githubUsername: currentAnswers.githubUsername || "",
      };
      await saveProfile(profile);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { role: "bot", content: `You're all set, ${profile.name}! Building your portfolio now... 🚀` },
        ]);
        setTimeout(() => onComplete(profile), 1500);
      }, 800);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto w-full">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex gap-3 animate-fade-in ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            {msg.role === "bot" && (
              <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                <Bot size={16} className="text-accent" />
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

      {/* Step progress indicator */}
      <div className="px-4 pb-2">
        <div className="flex gap-1.5">
          {profileQuestions.map((_, i) => (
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
            placeholder={profileQuestions[step]?.placeholder || "Type here..."}
            className="flex-1 bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
            autoFocus
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="bg-accent hover:bg-accent/80 disabled:opacity-40 text-white p-2.5 rounded-xl transition-all"
          >
            {isTyping ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
          </button>
        </form>
      </div>
    </div>
  );
}

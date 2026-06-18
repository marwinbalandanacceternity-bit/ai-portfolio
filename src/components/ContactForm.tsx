"use client";

import { useState } from "react";
import { Send, CheckCircle2, Mail, User, MessageSquare } from "lucide-react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setSending(true);
    await fetch("/api/data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "contacts",
        data: {
          ...form,
          id: `contact-${Date.now()}`,
          date: new Date().toISOString(),
        },
      }),
    });
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  if (sent) {
    return (
      <div className="max-w-lg mx-auto px-4 py-16 text-center">
        <div className="glass rounded-2xl p-8">
          <CheckCircle2 size={48} className="text-green-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Message Sent!</h2>
          <p className="text-sm text-foreground/50">Thanks for reaching out. I&apos;ll get back to you soon.</p>
          <button
            onClick={() => setSent(false)}
            className="mt-4 text-sm text-accent hover:text-accent/80 transition-all"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-2 text-center">Get In Touch</h2>
      <p className="text-sm text-foreground/50 text-center mb-8">
        Have a question or want to work together? Drop me a message!
      </p>
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
        <div>
          <label className="text-xs text-foreground/50 mb-1 flex items-center gap-1.5">
            <User size={12} /> Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
            required
          />
        </div>
        <div>
          <label className="text-xs text-foreground/50 mb-1 flex items-center gap-1.5">
            <Mail size={12} /> Email
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com"
            className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors"
            required
          />
        </div>
        <div>
          <label className="text-xs text-foreground/50 mb-1 flex items-center gap-1.5">
            <MessageSquare size={12} /> Message
          </label>
          <textarea
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="What's on your mind?"
            rows={4}
            className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-accent transition-colors resize-none"
            required
          />
        </div>
        <button
          type="submit"
          disabled={sending}
          className="w-full bg-accent hover:bg-accent/80 disabled:opacity-40 text-white py-2.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all"
        >
          <Send size={16} />
          {sending ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}

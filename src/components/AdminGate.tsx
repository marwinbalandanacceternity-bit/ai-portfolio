"use client";

import { useState } from "react";
import { Lock, Eye, EyeOff } from "lucide-react";

const ADMIN_PASSWORD = "marwin2024";

export default function AdminGate({
  children,
  onAuth,
}: {
  children: React.ReactNode;
  onAuth: () => void;
}) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem("admin-auth", "true");
      onAuth();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="glass rounded-2xl p-8 max-w-sm w-full text-center">
        <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
          <Lock size={24} className="text-accent" />
        </div>
        <h2 className="text-xl font-bold mb-2">Admin Access</h2>
        <p className="text-sm text-foreground/50 mb-6">Enter your password to manage your portfolio.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className={`w-full bg-surface border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors ${
                error ? "border-red-500" : "border-border focus:border-accent"
              }`}
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground"
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {error && <p className="text-xs text-red-400">Wrong password</p>}
          <button
            type="submit"
            className="w-full bg-accent hover:bg-accent/80 text-white py-2.5 rounded-xl text-sm transition-all"
          >
            Unlock
          </button>
        </form>
      </div>
    </div>
  );
}

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem("admin-auth") === "true";
}

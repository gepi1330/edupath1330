"use client";

import { useState, useRef, useEffect } from "react";
import { useStore } from "@/lib/store";
import { Send, MessageCircle } from "lucide-react";
import Link from "next/link";

export function MentorChat() {
  const [input, setInput] = useState("");
  const { profile, mentorMessages, addMentorMessage } = useStore();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mentorMessages]);

  const send = async () => {
    const text = input.trim();
    if (!text) return;
    setInput("");
    addMentorMessage("user", text);
    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, profile }),
      });
      const data = await res.json();
      addMentorMessage("assistant", data.content, data.suggestions);
    } catch {
      addMentorMessage("assistant", "Sorry, I couldn't process that. Try again.");
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col rounded-2xl border border-slate-200/80 bg-white shadow-sm">
      <div className="border-b border-slate-200 px-4 py-3">
        <h2 className="flex items-center gap-2 font-semibold text-slate-800">
          <MessageCircle className="h-5 w-5 text-brand-500" /> AI Mentor
        </h2>
        <p className="text-sm text-slate-500">
          Ask about recommendations, priorities, or next steps. I react to doubts and help you change priorities.
        </p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mentorMessages.length === 0 && (
          <div className="rounded-lg bg-slate-50 p-4 text-center text-slate-600">
            <p className="mb-2">Start the conversation. Try:</p>
            <ul className="text-sm">
              <li>“I have doubts about my options”</li>
              <li>“What should I do next?”</li>
              <li>“How do I change my priorities?”</li>
            </ul>
            <Link href="/career/profile" className="mt-3 inline-block text-sm font-medium text-brand-600 hover:underline">
              Adjust my priorities →
            </Link>
          </div>
        )}
        {mentorMessages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                m.role === "user"
                  ? "bg-brand-500 text-white"
                  : "bg-slate-100 text-slate-800"
              }`}
            >
              <p className="text-sm">{m.content}</p>
              {m.suggestions && m.suggestions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {m.suggestions.map((s, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setInput(s)}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="border-t border-slate-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type your message..."
            className="input-soft flex-1"
          />
          <button type="button" onClick={send} className="btn-primary flex items-center gap-2">
            <Send className="h-4 w-4" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { buildGroundedFallbackAnswer, retrieveChunks } from "@/lib/echoKnowledge";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: Array<{ label: string; href: string }>;
}

const SUGGESTIONS = [
  "Tell me about Jinix",
  "Explain the Prehab project",
  "What AI research has he worked on?",
  "What is his experience with RAG?",
  "Can I view his resume?",
  "How can I contact Jinix?",
];

export function EchoChat({ compact = false }: { compact?: boolean }) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hi! I'm Echo, Jinix's portfolio assistant. Ask me about his projects (Prehab, Indian Catholic Matrimony, MyMoney, Parkinson's Voice Biomarkers), research papers, skills, experience or contact details.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voiceOutput, setVoiceOutput] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    setSpeechSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      const res = await fetch(`${base}/api/echo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          answer?: string;
          links?: Array<{ label: string; href: string }>;
        };
        if (data.answer) {
          const reply: ChatMessage = {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.answer,
            links: data.links,
          };
          setMessages((prev) => [...prev, reply]);
          if (voiceOutput && "speechSynthesis" in window) {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(data.answer.replace(/\*\*/g, ""));
            utter.rate = 1.02;
            window.speechSynthesis.speak(utter);
          }
          return;
        }
      }
      throw new Error("static-fallback");
    } catch {
      const retrieved = retrieveChunks(trimmed, 4);
      const answer = buildGroundedFallbackAnswer(trimmed, retrieved);
      const links = Array.from(
        new Map(retrieved.map((c) => [c.route, { label: c.title, href: c.route }])).values(),
      ).slice(0, 3);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", content: answer, links },
      ]);
      if (voiceOutput && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(answer.replace(/\*\*/g, ""));
        utter.rate = 1.02;
        window.speechSynthesis.speak(utter);
      }
    } finally {
      setLoading(false);
    }
  }

  function startVoiceInput() {
    const w = window as unknown as Record<string, unknown>;
    const SpeechRec = (w.SpeechRecognition || w.webkitSpeechRecognition) as
      | (new () => {
          lang: string;
          interimResults: boolean;
          onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
          onend: () => void;
          onerror: () => void;
          start: () => void;
        })
      | undefined;

    if (!SpeechRec) return;

    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      const transcript = e.results?.[0]?.[0]?.transcript;
      if (transcript) {
        void sendMessage(transcript);
      }
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.start();
  }

  return (
    <div
      className={`glass flex flex-col rounded-3xl ${
        compact ? "h-[460px] p-4" : "min-h-[520px] p-6 md:p-8"
      }`}
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ink/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sageDeep opacity-70" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sageDeep" />
          </span>
          <span className="font-display text-xs font-bold tracking-[0.22em] text-ink uppercase">
            ECHO AI
          </span>
          <span className="hidden text-[10px] tracking-wider text-smoke uppercase sm:inline">
            GROUNDED RAG ASSISTANT
          </span>
        </div>

        <button
          type="button"
          onClick={() => {
            setVoiceOutput((v) => !v);
            if (voiceOutput && "speechSynthesis" in window) window.speechSynthesis.cancel();
          }}
          className={`rounded-full px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
            voiceOutput ? "bg-ink text-white" : "bg-cream text-ash hover:text-ink"
          }`}
          title="Toggle spoken replies"
        >
          {voiceOutput ? "Voice On" : "Voice Off"}
        </button>
      </div>

      {/* Messages */}
      <div className="custom-scrollbar flex-1 space-y-3 overflow-y-auto py-4 pr-1">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                m.role === "user"
                  ? "bg-ink text-white"
                  : "border border-ink/10 bg-white/90 text-ink"
              }`}
            >
              {m.content}
            </div>
            {m.links && m.links.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {m.links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="rounded-full border border-ink/12 bg-cream px-3 py-1 text-[11px] font-semibold text-ink transition-colors hover:bg-peach/40"
                  >
                    {l.label} →
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="inline-flex items-center gap-2 rounded-2xl border border-ink/10 bg-white/80 px-4 py-2.5 text-xs text-ash">
            Thinking from verified portfolio…
          </div>
        )}
        {error && (
          <div className="rounded-xl bg-peach/40 px-4 py-2.5 text-xs text-ink">{error}</div>
        )}
        <div ref={endRef} />
      </div>

      {/* Suggestions */}
      <div className="flex gap-1.5 overflow-x-auto pb-2.5 custom-scrollbar">
        {SUGGESTIONS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => void sendMessage(q)}
            className="shrink-0 rounded-full border border-ink/10 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-ash transition-colors hover:border-peachDeep hover:text-ink cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendMessage(input);
        }}
        className="mt-1 flex items-center gap-2 border-t border-ink/10 pt-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about Prehab, research, skills, resume…"
          aria-label="Ask Echo AI"
          className="flex-1 rounded-full border border-ink/12 bg-white px-4 py-2.5 text-sm text-ink outline-none placeholder:text-smoke focus:border-peachDeep"
        />
        {speechSupported && (
          <button
            type="button"
            onClick={startVoiceInput}
            aria-label="Voice input"
            className={`rounded-full px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
              listening ? "bg-peachDeep text-white" : "bg-cream text-ink hover:bg-peach/40"
            }`}
          >
            {listening ? "Listening…" : "Mic"}
          </button>
        )}
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-white transition-opacity disabled:opacity-40 cursor-pointer"
        >
          Send
        </button>
      </form>
    </div>
  );
}

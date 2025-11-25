// components/ai/AIAssistant.tsx
import React, { useMemo, useState } from "react";
import type { Movie } from "@/services/tvmaze.service";

type Props = {
  catalogue: Movie[];
  onHighlight: (movies: Movie[]) => void;
};

const SUGGESTIONS = [
  "Feel-good comedies for tonight",
  "Dark crime dramas like Breaking Bad",
  "Short series under 30 minutes",
  "Popular sci-fi shows",
];

const AIAssistant: React.FC<Props> = ({ catalogue, onHighlight }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [lastCount, setLastCount] = useState<number | null>(null);

  const safeCatalogue = useMemo(
    () => (Array.isArray(catalogue) ? catalogue : []),
    [catalogue]
  );

  const handleAsk = async () => {
    if (!prompt.trim() || safeCatalogue.length === 0) return;

    setIsThinking(true);

    // Tiny delay to feel "AI-ish"
    await new Promise((res) => setTimeout(res, 600));

    const q = prompt.toLowerCase();

    let filtered = safeCatalogue;

    if (q.includes("comedy")) {
      filtered = filtered.filter((m) =>
        m.genres.some((g) => g.toLowerCase().includes("comedy"))
      );
    } else if (q.includes("drama") || q.includes("crime")) {
      filtered = filtered.filter((m) =>
        m.genres.some(
          (g) =>
            g.toLowerCase().includes("drama") ||
            g.toLowerCase().includes("crime")
        )
      );
    } else if (q.includes("sci") || q.includes("space")) {
      filtered = filtered.filter((m) =>
        m.genres.some((g) => g.toLowerCase().includes("science"))
      );
    } else if (q.includes("short") || q.includes("30")) {
      filtered = filtered.slice(0, 10);
    }

    // Always bias toward top-rated
    const sorted = [...filtered].sort((a, b) => b.rating - a.rating);
    const picks = sorted.slice(0, 8);

    onHighlight(picks);
    setLastCount(picks.length || null);
    setIsThinking(false);
  };

  const handleSuggestionClick = (text: string) => {
    setPrompt(text);
    if (!isOpen) setIsOpen(true);
  };

  if (safeCatalogue.length === 0) return null;

  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 md:bottom-6 md:right-6">
      {/* Expanded panel */}
      {isOpen && (
        <div className="pointer-events-auto mb-3 w-[92vw] max-w-sm rounded-2xl bg-zinc-900/90 p-3.5 shadow-2xl shadow-black/60 ring-1 ring-white/10 backdrop-blur-xl md:p-4">
          {/* Glow border */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl border border-red-500/20" />

          {/* Header */}
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-red-600/10 px-2.5 py-1 text-[11px] font-medium text-red-300 ring-1 ring-red-500/40">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px]">
                  ✦
                </span>
                Ask AI what to watch
              </div>
              <h3 className="mt-2 text-sm font-semibold text-white">
                Not sure what to play?
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Tell me your mood or what you liked, and I&apos;ll pick a row
                of shows for you.
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close AI assistant"
              type="button"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
                fill="none"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Prompt input */}
          <div className="mb-3 space-y-2">
            <label
              htmlFor="ai-prompt"
              className="text-[11px] font-medium uppercase tracking-wide text-zinc-400"
            >
              What are you in the mood for?
            </label>
            <div className="relative">
              <textarea
                id="ai-prompt"
                rows={3}
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full resize-none rounded-xl border-0 bg-zinc-900/80 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 ring-1 ring-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder='e.g. "dark crime shows like Breaking Bad"'
              />
              {/* Tiny status dot */}
              <span className="pointer-events-none absolute right-3 top-3 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.35)]" />
            </div>
          </div>

          {/* Suggestions */}
          <div className="mb-3 space-y-1.5">
            <p className="text-[11px] font-medium text-zinc-400">
              Try one of these:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSuggestionClick(s)}
                  className="rounded-full border border-zinc-700/80 bg-zinc-900/60 px-3 py-1 text-[11px] text-zinc-200 transition hover:border-red-500/80 hover:bg-red-600/10 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Footer: button + status */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={!prompt.trim() || isThinking}
              onClick={handleAsk}
              className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-red-900/60 transition hover:bg-red-500 disabled:cursor-not-allowed disabled:bg-red-800/60"
            >
              {isThinking ? (
                <>
                  <span className="inline-flex h-3 w-3 animate-spin rounded-full border-[2px] border-white/40 border-t-transparent" />
                  Thinking…
                </>
              ) : (
                <>
                  <span className="text-sm">✨</span>
                  Ask AI
                </>
              )}
            </button>

            <div className="flex flex-col items-end">
              {lastCount ? (
                <p className="text-[11px] text-zinc-400">
                  AI picked <span className="text-red-400">{lastCount}</span>{" "}
                  shows for you.
                </p>
              ) : (
                <p className="text-[11px] text-zinc-500">
                  AI will highlight a new row on the page.
                </p>
              )}
              <p className="text-[10px] text-zinc-500">
                Uses your current catalogue only.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating trigger button */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="
          pointer-events-auto inline-flex items-center gap-2 rounded-full
          bg-gradient-to-r from-red-600 to-red-500 px-3.5 py-2 text-xs font-semibold
          text-white shadow-xl shadow-red-900/60 ring-1 ring-red-400/70
          transition hover:from-red-500 hover:to-red-400 active:scale-95
        "
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-sm">
          ✦
        </span>
        <span className="hidden sm:inline">Ask AI what to watch</span>
        <span className="sm:hidden">Ask AI</span>
      </button>
    </div>
  );
};

export default AIAssistant;

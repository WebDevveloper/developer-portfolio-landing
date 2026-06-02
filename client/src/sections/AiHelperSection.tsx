import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import { improveMessage } from "../api/aiApi";
import { SectionHeading } from "../components/SectionHeading";
import { StatusMessage } from "../components/StatusMessage";
import type { Language } from "../types/i18n";

type AiHelperSectionProps = {
  language: Language;
  t: {
    eyebrow: string;
    title: string;
    description: string;
    draftLabel: string;
    resultLabel: string;
    improve: string;
    improving: string;
    useText: string;
    placeholderResult: string;
    defaultDraft: string;
  };
  onUseText: (text: string) => void;
};

export function AiHelperSection({
  language,
  t,
  onUseText,
}: AiHelperSectionProps) {
  const [draft, setDraft] = useState(t.defaultDraft);
  const [improvedMessage, setImprovedMessage] = useState("");
  const [isImproving, setIsImproving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(t.defaultDraft);
    setImprovedMessage("");
    setError("");
  }, [t.defaultDraft]);

  async function handleImprove() {
    if (!draft.trim() || isImproving) {
      return;
    }

    setIsImproving(true);
    setError("");

    try {
      const result = await improveMessage(draft.trim(), language);
      setImprovedMessage(result.improvedMessage);
    } catch (err) {
      setError(err instanceof Error ? err.message : "AI helper failed.");
    } finally {
      setIsImproving(false);
    }
  }

  return (
    <section id="ai-helper" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} description={t.description} />

        <div className="mt-10 grid gap-5 rounded-[2rem] border border-white bg-white/75 p-4 shadow-2xl shadow-blue-100/70 backdrop-blur dark:border-white/10 dark:bg-white/10 dark:shadow-slate-950/40 lg:grid-cols-[1fr_auto_1fr] lg:p-6">
          <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-slate-950/60">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-blue-600 dark:text-blue-300" />
              <label className="text-sm font-bold text-slate-950 dark:text-white">
                {t.draftLabel}
              </label>
            </div>

            <textarea
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              rows={8}
              className="mt-4 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800 outline-none transition-all duration-300 ease-out focus:border-blue-300 focus:ring-4 focus:ring-blue-100 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:focus:ring-blue-400/10"
            />

            <button
              type="button"
              onClick={handleImprove}
              disabled={isImproving || !draft.trim()}
              className="mt-4 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isImproving ? t.improving : t.improve}
            </button>
          </div>

          <div className="hidden items-center justify-center lg:flex">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-slate-950 text-xl text-white dark:bg-white dark:text-slate-950">
              →
            </span>
          </div>

          <div className="rounded-[1.5rem] border border-blue-100 bg-blue-50/70 p-5 dark:border-blue-400/20 dark:bg-blue-400/10">
            <div className="flex items-center justify-between gap-3">
              <label className="text-sm font-bold text-slate-950 dark:text-white">
                {t.resultLabel}
              </label>

              {improvedMessage && (
                <button
                  type="button"
                  onClick={() => onUseText(improvedMessage)}
                  className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 dark:bg-slate-950 dark:text-blue-300"
                >
                  {t.useText}
                </button>
              )}
            </div>

            <div className="mt-4 min-h-56 rounded-2xl border border-blue-100 bg-white p-4 text-sm leading-6 text-slate-700 dark:border-white/10 dark:bg-slate-950/60 dark:text-slate-200">
              {improvedMessage || t.placeholderResult}
            </div>

            {error && (
              <div className="mt-4">
                <StatusMessage type="error">{error}</StatusMessage>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

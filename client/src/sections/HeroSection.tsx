import { BrainCircuit, CheckCircle2 } from "lucide-react";

type HeroSectionProps = {
  t: {
    badge: string;
    titleStart: string;
    titleAccent: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    cards: string[][];
    workflowTitle: string;
    workflowSubtitle: string;
    workflowBadge: string;
    workflowItems: string[][];
    ruleTitle: string;
    ruleText: string;
    explainable: string;
  };
};

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-20 sm:px-6 lg:px-8 lg:pb-28 lg:pt-24"
    >
      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-500/20" />
      <div className="absolute right-10 top-32 -z-10 h-72 w-72 rounded-full bg-violet-200/50 blur-3xl dark:bg-violet-500/20" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/70 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {t.badge}
          </div>

          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-slate-950 dark:text-white sm:text-6xl lg:text-7xl">
            {t.titleStart}{" "}
            <span className="bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-transparent dark:from-blue-300 dark:to-violet-300">
              {t.titleAccent}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-blue-700"
            >
              {t.primaryCta}
            </a>

            <a
              href="#projects"
              className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:text-white"
            >
              {t.secondaryCta}
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            {t.cards.map(([title, text]) => (
              <div
                key={title}
                className="rounded-2xl border border-white bg-white/70 p-4 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:bg-white/10"
              >
                <p className="text-sm font-bold text-slate-950 dark:text-white">{title}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-2xl shadow-blue-100/70 backdrop-blur dark:border-white/10 dark:bg-white/10 dark:shadow-slate-950/40">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-950 dark:text-white">
                {t.workflowTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.workflowSubtitle}
              </p>
            </div>

            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
              {t.workflowBadge}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {t.workflowItems.map(([title, text], index) => (
              <div
                key={title}
                className="rounded-3xl border border-slate-100 bg-slate-50/80 p-5 transition-all duration-300 ease-out hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-sm font-bold text-blue-600 shadow-sm dark:bg-slate-950 dark:text-blue-300">
                  {index + 1}
                </span>

                <h3 className="mt-5 font-bold text-slate-950 dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-3xl bg-slate-950 p-5 text-white dark:bg-blue-600/20">
            <div className="flex items-center gap-2">
              <BrainCircuit className="h-5 w-5 text-blue-300" />
              <p className="text-sm font-semibold text-blue-200">{t.ruleTitle}</p>
            </div>

            <p className="mt-2 text-sm leading-6 text-slate-300">{t.ruleText}</p>

            <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              {t.explainable}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

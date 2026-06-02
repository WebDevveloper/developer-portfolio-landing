import { SectionHeading } from "../components/SectionHeading";
import { TechChip } from "../components/TechChip";
import { stackGroups } from "../data/portfolio";
import type { Language } from "../types/i18n";

type StackSectionProps = {
  language: Language;
  t: {
    eyebrow: string;
    title: string;
    description: string;
    titles: {
      frontend: string;
      backend: string;
      workflow: string;
      focus: string;
    };
  };
};

export function StackSection({ language, t }: StackSectionProps) {
  return (
    <section id="about" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article
                key={group.titleKey}
                className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-100/60 dark:border-white/10 dark:bg-white/10 dark:shadow-none"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-xl text-blue-700 dark:bg-blue-400/10 dark:text-blue-300">
                  <Icon className="h-6 w-6" />
                </span>

                <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                  {t.titles[group.titleKey]}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {group.description[language]}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <TechChip key={tag.label} label={tag.label} Icon={tag.Icon} />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

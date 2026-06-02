import { SectionHeading } from "../components/SectionHeading";
import type { Language } from "../types/i18n";

type WorkflowSectionProps = {
  language: Language;
  t: {
    eyebrow: string;
    title: string;
    description: string;
  };
};

const steps = [
  {
    titleRu: "Понять задачу",
    titleEn: "Understand the task",
    textRu: "Уточняю цель, ограничения, edge cases и ожидаемый результат.",
    textEn: "Clarify goal, constraints, edge cases and expected result.",
  },
  {
    titleRu: "Собрать MVP",
    titleEn: "Build MVP",
    textRu: "Сначала делаю рабочий сценарий, потом улучшаю структуру и UX.",
    textEn: "First make the scenario work, then improve structure and UX.",
  },
  {
    titleRu: "Интегрировать API",
    titleEn: "Integrate API",
    textRu: "Добавляю валидацию, loading, success и error состояния.",
    textEn: "Add validation, loading, success and error states.",
  },
  {
    titleRu: "Проверить результат",
    titleEn: "Review result",
    textRu: "Ревью, рефакторинг, ручная проверка и понятный README.",
    textEn: "Review, refactor, manually test and document.",
  },
];

export function WorkflowSection({ language, t }: WorkflowSectionProps) {
  return (
    <section id="workflow" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
          align="center"
        />

        <div className="mt-12 grid gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article
              key={step.titleEn}
              className="relative overflow-hidden rounded-[2rem] border border-white bg-white/80 p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10"
            >
              <span className="text-5xl font-black tracking-tight text-blue-100 dark:text-blue-400/20">
                {String(index + 1).padStart(2, "0")}
              </span>

              <h3 className="mt-6 text-lg font-bold text-slate-950 dark:text-white">
                {language === "ru" ? step.titleRu : step.titleEn}
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {language === "ru" ? step.textRu : step.textEn}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

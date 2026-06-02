import { ExternalLink, Github, MonitorPlay } from "lucide-react";
import {
  SiExpress,
  SiMysql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { SectionHeading } from "../components/SectionHeading";
import { projectCards } from "../data/portfolio";

type ProjectItem = {
  title: string;
  description: string;
  label: string;
  githubLabel: string;
  liveLabel: string;
};

type ProjectsSectionProps = {
  t: {
    eyebrow: string;
    title: string;
    description: string;
    items: ProjectItem[];
  };
};

const projectIcons = [
  [SiReact, SiExpress, SiMysql],
  [SiReact, SiTailwindcss, SiExpress],
  [SiTypescript, SiTailwindcss, SiExpress],
];

const projectTags = [
  ["React", "Express", "MySQL"],
  ["React", "Tailwind", "Mistral API"],
  ["TypeScript", "Tailwind", "Email API"],
];

const gradients = [
  "from-emerald-500 to-blue-600",
  "from-blue-500 to-violet-600",
  "from-indigo-500 to-fuchsia-600",
];

export function ProjectsSection({ t }: ProjectsSectionProps) {
  return (
    <section id="projects" className="px-5 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {t.items.map((project, index) => {
            const icons = projectIcons[index];
            const tags = projectTags[index];
            const card = projectCards[index];

            return (
              <article
                key={project.title}
                className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-blue-100/70 dark:border-white/10 dark:bg-white/10 dark:shadow-none"
              >
                <div className={`h-44 bg-gradient-to-br ${gradients[index]} p-3 text-white`}>
                  {card.screenshot ? (
                    <img
                      src={card.screenshot}
                      alt={project.title}
                      className="h-full w-full rounded-3xl object-cover object-top shadow-lg"
                    />
                  ) : (
                    <div className="flex h-full flex-col justify-between rounded-3xl border border-white/20 bg-white/15 p-4 backdrop-blur">
                      <div className="flex gap-2">
                        {icons.map((Icon, iconIndex) => (
                          <span
                            key={iconIndex}
                            className="grid h-9 w-9 place-items-center rounded-2xl bg-white/15"
                          >
                            <Icon className="h-5 w-5" />
                          </span>
                        ))}
                      </div>

                      <p className="text-2xl font-black">{project.label}</p>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-950 dark:text-white">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.github && (
                      <a
                        href={card.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition-all duration-300 ease-out hover:border-blue-200 hover:text-blue-700 dark:border-white/10 dark:text-slate-200 dark:hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                        {project.githubLabel}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {card.live ? (
                      <a
                        href={card.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-all duration-300 ease-out hover:bg-blue-700"
                      >
                        <MonitorPlay className="h-4 w-4" />
                        Live demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-500 dark:bg-white/10 dark:text-slate-400">
                        <MonitorPlay className="h-4 w-4" />
                        {project.liveLabel}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

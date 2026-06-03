import type { IconType } from "react-icons";
import {
  SiExpress,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import {
  BrainCircuit,
  Code2,
  Database,
  MailCheck,
  ShieldCheck,
  Workflow,
} from "lucide-react";

export type StackGroup = {
  titleKey: "frontend" | "backend" | "workflow" | "focus";
  description: {
    ru: string;
    en: string;
  };
  icon: React.ComponentType<{ className?: string }>;
  tags: Array<{
    label: string;
    Icon: IconType | React.ComponentType<{ className?: string }>;
  }>;
};

export const stackGroups: StackGroup[] = [
  {
    titleKey: "frontend",
    description: {
      ru: "React, TypeScript, Tailwind и адаптивные состояния интерфейса.",
      en: "React, TypeScript, Tailwind and responsive UI states.",
    },
    icon: Code2,
    tags: [
      { label: "React", Icon: SiReact },
      { label: "TypeScript", Icon: SiTypescript },
      { label: "Tailwind", Icon: SiTailwindcss },
      { label: "JavaScript", Icon: SiJavascript },
    ],
  },
  {
    titleKey: "backend",
    description: {
      ru: "Express API, валидация, email-отправка и сценарии с базой данных.",
      en: "Express APIs, validation, email delivery and database-oriented flows.",
    },
    icon: Database,
    tags: [
      { label: "Node.js", Icon: SiNodedotjs },
      { label: "Express", Icon: SiExpress },
      { label: "MySQL", Icon: SiMysql },
      { label: "PHP", Icon: SiPhp },
    ],
  },
  {
    titleKey: "workflow",
    description: {
      ru: "Git, документация, ручная проверка и читаемая структура проекта.",
      en: "Git, documentation, manual review and readable project structure.",
    },
    icon: Workflow,
    tags: [
      { label: "Git", Icon: SiGit },
      { label: "GitHub", Icon: SiGithub },
      { label: "Validation", Icon: ShieldCheck },
      { label: "Email API", Icon: MailCheck },
    ],
  },
  {
    titleKey: "focus",
    description: {
      ru: "AI-инструменты, отладка, формы, деплой и backend-практика.",
      en: "AI tools, debugging, forms, deployment and backend practice.",
    },
    icon: BrainCircuit,
    tags: [
      { label: "AI tools", Icon: BrainCircuit },
      { label: "API flows", Icon: Workflow },
      { label: "Auth", Icon: ShieldCheck },
      { label: "DB", Icon: Database },
    ],
  },
];

export const projectCards = [
  {
    github: "https://github.com/WebDevveloper/FamilyFitness",
    live: "",
    screenshot: "/projects/family-fitness.png",
  },
  {
    github: "https://github.com/WebDevveloper/ai-web-application",
    live: "",
    screenshot: "/projects/ai-chat.png",
  },
  {
    github: "https://github.com/WebDevveloper/developer-portfolio-landing",
    live: "",
    screenshot: "/projects/lending.png",
  },
];

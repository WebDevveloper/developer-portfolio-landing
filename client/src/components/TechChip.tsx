import type { ComponentType } from "react";
import type { IconType } from "react-icons";

type TechChipProps = {
  label: string;
  Icon: IconType | ComponentType<{ className?: string }>;
};

export function TechChip({ label, Icon }: TechChipProps) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-200">
      <Icon className="h-3.5 w-3.5" />
      {label}
    </span>
  );
}

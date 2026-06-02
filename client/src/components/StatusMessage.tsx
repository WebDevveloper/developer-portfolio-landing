type StatusMessageProps = {
  type: "success" | "error";
  children: string;
};

export function StatusMessage({ type, children }: StatusMessageProps) {
  const styles =
    type === "success"
      ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300"
      : "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300";

  return (
    <p className={`rounded-2xl border px-4 py-3 text-sm font-medium ${styles}`}>
      {children}
    </p>
  );
}

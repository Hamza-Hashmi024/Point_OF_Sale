import type { ReactNode } from "react";

type EmptyStateProps = {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({
  action,
  description,
  icon,
  title,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-36 flex-col items-center justify-center rounded-md border border-dashed border-stone-300 bg-stone-50 px-4 py-8 text-center">
      {icon ? <div className="mb-3 text-stone-500">{icon}</div> : null}
      <h2 className="text-sm font-semibold text-stone-950">{title}</h2>
      {description ? (
        <p className="mt-1 max-w-md text-sm text-stone-600">{description}</p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

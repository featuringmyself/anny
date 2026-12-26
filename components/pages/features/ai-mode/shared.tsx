import { cn } from "@/lib/utils";

export const AI_MODE_ACCENT = "#2462ff";

export function SectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mb-3 flex items-center gap-2 text-sm font-medium",
        className,
      )}
      style={{ color: AI_MODE_ACCENT }}
    >
      {children}
    </p>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  titleId,
  description,
}: {
  eyebrow: React.ReactNode;
  title: string;
  titleId: string;
  description: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end md:gap-10">
      <div>
        {eyebrow}
        <h2
          id={titleId}
          className="max-w-lg text-3xl font-medium tracking-tight text-balance md:text-4xl"
        >
          {title}
        </h2>
      </div>
      <p className="max-w-md border-l border-border pl-6 text-[15px] leading-relaxed text-pretty text-zinc-500 md:justify-self-end">
        {description}
      </p>
    </div>
  );
}

export function FeatureCell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={cn("border border-border bg-white p-6 md:p-7", className)}>
      {children}
    </article>
  );
}

export function ExampleBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-zinc-50 px-2.5 py-0.5 text-xs font-medium tracking-wide text-zinc-500 uppercase">
      {children}
    </span>
  );
}

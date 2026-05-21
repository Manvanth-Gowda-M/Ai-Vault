import { cn } from "@/lib/utils";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  meta?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  meta,
  actions,
  className,
}: PageHeroProps) {
  return (
    <section className={cn("pixel-panel relative overflow-hidden px-6 py-10 sm:px-8 sm:py-12", className)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,transparent,rgba(127,231,255,0.8),transparent)]" />
      <div className="pointer-events-none absolute -right-10 top-6 h-40 w-40 border border-[rgba(127,231,255,0.12)] bg-[radial-gradient(circle,rgba(127,231,255,0.16),transparent_65%)]" />
      {eyebrow ? <div className="pixel-tag mb-4 w-fit">{eyebrow}</div> : null}
      <h1 className="page-title max-w-4xl">{title}</h1>
      {description ? <p className="page-copy mt-4 max-w-3xl text-base sm:text-lg">{description}</p> : null}
      {meta ? <div className="mt-5 flex flex-wrap gap-3">{meta}</div> : null}
      {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
    </section>
  );
}

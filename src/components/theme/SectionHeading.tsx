import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-3xl">
        {eyebrow ? <div className="font-pixel text-xs text-[#a8d76c]">{eyebrow}</div> : null}
        <h2 className="section-title mt-2 text-2xl sm:text-3xl">{title}</h2>
        {description ? <p className="page-copy mt-3">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

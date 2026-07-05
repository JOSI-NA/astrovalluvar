import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type SectionTitleProps = ComponentPropsWithoutRef<"div"> & {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <div className={cn("max-w-3xl space-y-3", className)} {...props}>
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {description ? <p className="text-base text-muted-foreground">{description}</p> : null}
    </div>
  );
}

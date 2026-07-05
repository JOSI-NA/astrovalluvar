import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type StatisticsProps = ComponentPropsWithoutRef<"div"> & {
  value: string;
  label: string;
};

export function Statistics({ value, label, className, ...props }: StatisticsProps) {
  return (
    <div
      className={cn(
        "rounded-[1rem] border border-border/70 bg-card/80 px-5 py-6 text-center shadow-luxury",
        className,
      )}
      {...props}
    >
      <p className="text-3xl font-semibold text-primary">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

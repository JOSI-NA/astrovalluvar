import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = ComponentPropsWithoutRef<"span"> & {
  variant?: "default" | "outline" | "gold";
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const baseClass = "inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium";

  const variantClass = {
    default: "border-border bg-muted/70 text-muted-foreground",
    outline: "border-primary/40 text-primary bg-transparent",
    gold: "border-primary/40 bg-primary/10 text-primary shadow-[0_0_0_1px_rgba(212,175,55,0.12)]",
  }[variant];

  return <span className={cn(baseClass, variantClass, className)} {...props} />;
}

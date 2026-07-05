import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionWrapperProps = ComponentPropsWithoutRef<"section"> & {
  children: ReactNode;
};

export function SectionWrapper({ className, children, ...props }: SectionWrapperProps) {
  return (
    <section className={cn("py-20 sm:py-24", className)} {...props}>
      {children}
    </section>
  );
}

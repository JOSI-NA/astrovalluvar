import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

type MaxWidthProps = ComponentPropsWithoutRef<"div">;

export function MaxWidth({ className, children, ...props }: MaxWidthProps) {
  return (
    <div className={cn("mx-auto w-full max-w-6xl", className)} {...props}>
      {children}
    </div>
  );
}

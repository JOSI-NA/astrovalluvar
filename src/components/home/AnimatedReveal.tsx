import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type AnimatedRevealProps = HTMLAttributes<HTMLDivElement> & {
  delay?: number;
};

export function AnimatedReveal({ className, delay = 0, children, ...props }: AnimatedRevealProps) {
  return (
    <div
      className={cn("translate-y-0 opacity-100 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", className)}
      style={{ transitionDelay: `${delay}ms` }}
      {...props}
    >
      {children}
    </div>
  );
}

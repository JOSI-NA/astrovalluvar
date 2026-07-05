import type { ReactNode } from "react";

type HeroSectionProps = {
  children?: ReactNode;
};

export function HeroSection({ children }: HeroSectionProps) {
  return (
    <section id="hero" aria-label="Hero section">
      {children}
    </section>
  );
}

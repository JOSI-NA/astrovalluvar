import type { ReactNode } from "react";

type ServicesSectionProps = {
  children?: ReactNode;
};

export function ServicesSection({ children }: ServicesSectionProps) {
  return (
    <section id="services" aria-label="Services section">
      {children}
    </section>
  );
}

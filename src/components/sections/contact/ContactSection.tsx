import type { ReactNode } from "react";

type ContactSectionProps = {
  children?: ReactNode;
};

export function ContactSection({ children }: ContactSectionProps) {
  return (
    <section id="contact" aria-label="Contact section">
      {children}
    </section>
  );
}

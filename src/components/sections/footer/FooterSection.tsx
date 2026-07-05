import type { ReactNode } from "react";

type FooterSectionProps = {
  children?: ReactNode;
};

export function FooterSection({ children }: FooterSectionProps) {
  return (
    <footer aria-label="Footer section">
      {children}
    </footer>
  );
}

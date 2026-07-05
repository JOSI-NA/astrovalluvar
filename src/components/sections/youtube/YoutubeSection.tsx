import type { ReactNode } from "react";

type YoutubeSectionProps = {
  children?: ReactNode;
};

export function YoutubeSection({ children }: YoutubeSectionProps) {
  return (
    <section id="youtube" aria-label="YouTube section">
      {children}
    </section>
  );
}

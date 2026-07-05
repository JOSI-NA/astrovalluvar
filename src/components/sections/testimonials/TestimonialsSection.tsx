import type { ReactNode } from "react";

type TestimonialsSectionProps = {
  children?: ReactNode;
};

export function TestimonialsSection({ children }: TestimonialsSectionProps) {
  return (
    <section id="testimonials" aria-label="Testimonials section">
      {children}
    </section>
  );
}

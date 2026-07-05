import type { ReactNode } from "react";

type NavbarProps = {
  children?: ReactNode;
};

export function Navbar({ children }: NavbarProps) {
  return <header aria-label="Site navbar">{children}</header>;
}

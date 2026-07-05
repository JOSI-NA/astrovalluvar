import type { ReactNode } from "react";

type SiteLogoProps = {
  children?: ReactNode;
};

export function SiteLogo({ children }: SiteLogoProps) {
  return <div>{children}</div>;
}

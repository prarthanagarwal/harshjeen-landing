import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

/** The one link style that leaves for a product or profile. */
export function Visit({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="visit" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { EMAIL } from "@/lib/seo";
import { SmallPrint } from "./small-print";

export const Mail = () => <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

/** The reading page behind Privacy and Terms. */
export function Legal({
  title,
  updated,
  intro,
  children,
}: {
  title: string;
  updated: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <div className="page-container legal">
      <header>
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            HJ
          </span>
          <span>HarshJeen InfoTech</span>
        </Link>
      </header>
      <main>
        <h1>{title}</h1>
        <p className="legal-intro">{intro}</p>
        {children}
        <p className="legal-date">Last updated {updated}</p>
      </main>
      <footer>
        <SmallPrint />
      </footer>
    </div>
  );
}

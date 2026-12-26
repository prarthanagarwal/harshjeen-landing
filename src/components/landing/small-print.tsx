import { Link } from "@tanstack/react-router";

import { EMAIL } from "@/lib/seo";

export function SmallPrint() {
  return (
    <div className="small-print">
      <span>© 2026 HarshJeen InfoTech</span>
      <span>GSTIN 24GNXPP5076B1ZI</span>
      <nav aria-label="Contact and legal">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <Link to="/privacy">Privacy</Link>
        <Link to="/terms">Terms</Link>
      </nav>
    </div>
  );
}

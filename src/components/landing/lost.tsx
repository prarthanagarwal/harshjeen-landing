import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Scene } from "./scene";
import { SmallPrint } from "./small-print";

/** The 404 page: the hillside after dark, with the way home. */
export function Lost() {
  return (
    <div className="lost">
      <Scene dusk alt="" />
      <main className="page-container enter">
        <h1>There’s no page out here.</h1>
        <p>The address may be old or mistyped. Everything we make is back at home.</p>
        <Button asChild className="hero-primary h-12 rounded-lg px-6">
          <Link to="/">Go home</Link>
        </Button>
      </main>
      <footer className="page-container">
        <SmallPrint />
      </footer>
    </div>
  );
}

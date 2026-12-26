import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { Dock } from "@/components/landing/dock";
import { Founder } from "@/components/landing/founder";
import { Pane } from "@/components/landing/pane";
import { PinkyPromise } from "@/components/landing/pinky-promise";
import { Scene } from "@/components/landing/scene";
import { Shelf } from "@/components/landing/shelf";
import { ThreeInches } from "@/components/landing/three-inches";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HarshJeen InfoTech — Thoughtfully built, together." },
      {
        name: "description",
        content:
          "HarshJeen InfoTech is the parent company behind Three Inches Tall, Pane, Pinky Promise and more. Try our products on the page, and meet founder Prarthan Agarwal.",
      },
      { property: "og:title", content: "HarshJeen InfoTech — Thoughtfully built, together." },
      {
        property: "og:description",
        content:
          "The company behind Three Inches Tall, Pane, Pinky Promise and more. Try them right on the page.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      <header className="site-header page-container">
        <a className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            HJ
          </span>
          <span>HarshJeen InfoTech</span>
        </a>
        <nav className="header-nav" aria-label="Main navigation">
          <a className="nav-link work-nav" href="#our-work">
            Our work
          </a>
          <a className="nav-link" href="#founder">
            The founder
          </a>
        </nav>
      </header>

      <main>
        {/* The dock floats over everything in here and comes to rest at the end of it. */}
        <div>
          <section className="hero" aria-labelledby="company-title">
            <Scene alt="Illustrated hillside overlooking a city, with a laptop and book beneath a tree" />
            <div className="hero-copy enter">
              <h1 id="company-title">
                HarshJeen<span>InfoTech</span>
              </h1>
              <p className="hero-description">
                The parent company behind thoughtfully built apps, games and websites.
              </p>
              <div className="hero-actions">
                <Button asChild className="hero-action hero-primary h-12 rounded-lg px-4 sm:px-6">
                  <a href="#our-work">
                    Explore our work <ArrowDown aria-hidden="true" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="hero-action hero-glass h-12 rounded-lg px-4 sm:px-6"
                >
                  <a
                    href="https://www.prarthanagarwal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Meet the founder <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>
          </section>

          <section id="our-work" className="page-container work-intro" aria-labelledby="work-title">
            <h2 id="work-title">Eight products so far. Go on, touch them.</h2>
            <p>Drive, drag, type and promise. A piece of each one works right here.</p>
          </section>

          <ThreeInches />
          <Pane />
          <PinkyPromise />
          <Shelf />
          <p className="page-container work-also">
            Older and open source:{" "}
            <a href="https://github.com/PrarthanAgarwal/F.R.I.D.A.Y">F.R.I.D.A.Y</a>, an AI agent
            inspired by Tony Stark,{" "}
            <a href="https://github.com/PrarthanAgarwal/surf-time">Surf Time</a>, which tracks where
            your browsing goes, and{" "}
            <a href="https://github.com/PrarthanAgarwal/pinbasket">pinbasket</a>, which collects
            pins from Pinterest.
          </p>
          <Dock />
        </div>
        <Founder />
      </main>

      <footer className="dusk">
        <Scene dusk alt="" />
        <div className="page-container dusk-copy">
          <p className="dusk-line">One home. Many possibilities.</p>
          <div className="dusk-meta">
            <span>© 2026 HarshJeen InfoTech</span>
            <span>GSTIN 24GNXPP5076B1ZI</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { Legal, Mail } from "@/components/landing/legal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    seo(
      "/terms",
      "Terms and Conditions · HarshJeen InfoTech",
      "The short terms for using harshjeen.com, the home of the apps, games and websites by HarshJeen InfoTech.",
    ),
  component: Terms,
});

function Terms() {
  return (
    <Legal
      title="Terms and Conditions"
      updated="26 December 2026"
      intro="These terms cover this website only. By using it, you agree to them. We’ve kept them short and plain."
    >
      <h2>Who we are</h2>
      <p>
        This site belongs to HarshJeen InfoTech, run by Prarthan Agarwal in India and registered
        under GSTIN 24GNXPP5076B1ZI (“we”, “us”). You can reach us at <Mail />.
      </p>

      <h2>Using the site</h2>
      <p>
        Look around, play with everything and share it. Please don’t try to break it, overload it or
        use it for anything unlawful.
      </p>

      <h2>Our products</h2>
      <p>
        The pieces you can try here are small demonstrations and may differ from the real products.
        Nothing is sold on this site. Each product has its own website, and its own terms, prices
        and support apply when you use or buy it.
      </p>

      <h2>What belongs to whom</h2>
      <p>
        The names, artwork, writing and design here belong to us, except where we credit someone
        else, such as the photographers named beside their photos. Please ask before reusing them.
        Our open-source projects are covered by whatever licence their repositories carry.
      </p>

      <h2>Links</h2>
      <p>We link to sites run by others and aren’t responsible for what they contain.</p>

      <h2>No warranty</h2>
      <p>
        The site is provided “as is”. We try to keep it correct and running, but can’t promise it
        always will be. As far as the law allows, we aren’t liable for losses that come from using
        it. Nothing here limits rights you have that can’t be waived.
      </p>

      <h2>Changes and law</h2>
      <p>
        If these terms change, we’ll update this page and the date below. They are governed by the
        laws of India.
      </p>
    </Legal>
  );
}

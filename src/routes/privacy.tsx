import { createFileRoute } from "@tanstack/react-router";

import { Legal, Mail } from "@/components/landing/legal";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seo(
      "/privacy",
      "Privacy Policy · HarshJeen InfoTech",
      "What harshjeen.com collects, who else handles it, and how to ask for it to be deleted.",
    ),
  component: Privacy,
});

function Privacy() {
  return (
    <Legal
      title="Privacy Policy"
      updated="26 December 2026"
      intro="This site shows what HarshJeen InfoTech makes. It has no accounts, no forms, no ads and no cookies. Here is the little it does involve."
    >
      <h2>Who we are</h2>
      <p>
        HarshJeen InfoTech is run by Prarthan Agarwal in India (“we”, “us”). For anything about your
        data, email <Mail />.
      </p>

      <h2>What you do on the page</h2>
      <p>
        The games, promises and notes you try here run in your browser. Nothing you type or tap in
        them is saved or sent to us, and it is gone when you close the page.
      </p>

      <h2>Hosting and visit counts</h2>
      <p>
        The site is hosted by Vercel. Like any web host, Vercel briefly keeps server logs, including
        IP addresses, to run and protect the site. We count visits with Vercel Web Analytics, which
        records pages viewed, the referring site, your country and your browser and device type,
        without cookies and without identifying you.
      </p>

      <h2>Fonts</h2>
      <p>
        The typefaces load from Google Fonts, so your browser sends Google your IP address and
        browser type to fetch them. Google’s{" "}
        <a href="https://developers.google.com/fonts/faq/privacy">Google Fonts privacy page</a>{" "}
        explains what it does with that.
      </p>

      <h2>Emails to us</h2>
      <p>
        If you email us, we keep the conversation so we can help you and look back at it if you
        write again. We delete it if you ask.
      </p>

      <h2>Our products</h2>
      <p>
        Each app, game and website we link to handles data in its own way. Please read the policy of
        the product you use, because this one covers only this site.
      </p>

      <h2>What we don’t do</h2>
      <p>We don’t sell or rent your information, share it with advertisers, or profile you.</p>

      <h2>Your rights</h2>
      <p>
        You can ask for a copy of what we hold about you, or ask us to correct or delete it, by
        emailing <Mail />. Depending on where you live, you may also be able to complain to your
        data protection authority.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, we’ll update this page and the date below.</p>
    </Legal>
  );
}

import { useEffect, useRef, useState } from "react";

import { useInView } from "@/hooks/use-in-view";
import { Visit } from "./visit";

const hats = ["builder", "designer", "writer", "developer", "filmmaker"];

export function Founder() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, 0.4);
  const [turns, setTurns] = useState(0);
  const hat = hats[turns % hats.length];

  // Tries every hat on once, then waits for a click.
  useEffect(() => {
    if (!inView || turns >= hats.length) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const next = setTimeout(() => setTurns(turns + 1), 750);
    return () => clearTimeout(next);
  }, [inView, turns]);

  return (
    <section
      id="founder"
      className="page-container founder"
      aria-labelledby="founder-title"
      ref={section}
    >
      <img
        src="/art/prarthan.webp"
        alt="Prarthan Agarwal smiling in front of a red painting of a white cat"
        width={1280}
        height={615}
        loading="lazy"
      />
      <h2 id="founder-title">
        I’m Prarthan Agarwal and I made all of this. Today I’m wearing my{" "}
        <button type="button" onClick={() => setTurns(turns + 1)} aria-label={`${hat}, change hat`}>
          <span key={turns}>{hat}</span>
        </button>{" "}
        hat.
      </h2>
      <div className="founder-copy">
        <p>
          It started at six, on a random Sunday, when my dad bought me a computer. I’m still
          figuring out which hat I like the most.
        </p>
        <div>
          <Visit href="https://www.prarthanagarwal.com">See my portfolio</Visit>
          <Visit href="https://github.com/prarthanagarwal">GitHub</Visit>
          <Visit href="https://x.com/prarthandon">X</Visit>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

import { Visit } from "./visit";

const HOLD = 1100; // keep in step with the --hold transition in styles.css

const promises = [
  { kind: "Always closed", what: "games", when: "closed all day" },
  { kind: "Daily limit", what: "video apps", when: "to 30 minutes a day" },
  { kind: "Certain hours", what: "social apps", when: "closed from 9 PM to 7 AM" },
  { kind: "Focus session", what: "the next 45 minutes", when: "quiet" },
];

export function PinkyPromise() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [chosen, setChosen] = useState(0);
  const [state, setState] = useState<"idle" | "holding" | "promised">("idle");
  const { what, when } = promises[chosen]!;

  useEffect(() => () => clearTimeout(timer.current), []);

  // Hold and release adapted from Hold to Confirm by ddoemonn, 21st.dev.
  const press = () => {
    if (state === "promised") return setState("idle");
    setState("holding");
    timer.current = setTimeout(() => setState("promised"), HOLD);
  };
  const release = () => {
    clearTimeout(timer.current);
    setState((now) => (now === "holding" ? "idle" : now));
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key !== " " && event.key !== "Enter") return;
    event.preventDefault();
    if (event.type === "keyup") release();
    else if (!event.repeat) press();
  };

  return (
    <section
      id="pinky-promise"
      className="room pinky"
      aria-labelledby="pinky-title"
      data-state={state}
    >
      <div className="pinky-copy">
        <h3 id="pinky-title">Pinky Promise</h3>
        <p>
          A gentler way to use your iPhone less. Pick the apps that pull you away and promise to
          leave them alone, by yourself or with someone you trust.
        </p>
        <Visit href="https://www.pinky-promise.app">Meet Pinky Promise</Visit>
      </div>

      <div className="pinky-pair" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="pinky-make">
        <p className="pinky-words">
          I promise to keep <b key={what}>{what}</b> <b key={when}>{when}</b>.
        </p>
        <div className="pinky-kinds" role="group" aria-label="Kind of promise">
          {promises.map(({ kind }, index) => (
            <button
              key={kind}
              type="button"
              aria-pressed={index === chosen}
              onClick={() => {
                setChosen(index);
                setState("idle");
              }}
            >
              {kind}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="pinky-hold"
          onPointerDown={press}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onBlur={release}
          onKeyDown={onKey}
          onKeyUp={onKey}
          onContextMenu={(event) => event.preventDefault()}
          // Screen readers click without pressing first, so their click is the whole hold.
          onClick={(event) => {
            if (event.detail === 0) setState(state === "promised" ? "idle" : "promised");
          }}
        >
          <span>{state === "promised" ? "Promised. Make another" : "Hold to pinky promise"}</span>
        </button>
        <p className="sr-only" role="status">
          {state === "promised" ? `Promised: ${what}, ${when}.` : ""}
        </p>
      </div>
    </section>
  );
}

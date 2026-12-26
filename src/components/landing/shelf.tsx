import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useInView } from "@/hooks/use-in-view";
import { daysUntil, wireRules, wireToCut, WIRES, type Wire } from "@/lib/play";
import { Visit } from "./visit";

const stickers = [
  { id: "lolla", name: "Lollapalooza India", date: "2027-01-23" },
  { id: "f1", name: "Formula 1 opener", date: "2027-03-14" },
  { id: "wwc", name: "Women’s World Cup", date: "2027-06-24" },
  { id: "eclipse", name: "Total solar eclipse", date: "2027-08-02" },
  { id: "cwc", name: "Cricket World Cup", date: "2027-10-02" },
];

function My2027() {
  const [top, setTop] = useState(0);
  const [now, setNow] = useState<Date>(); // the visitor's date, unknown while rendering on the server
  useEffect(() => setNow(new Date()), []);
  const { name, date } = stickers[top]!;
  const days = now && daysUntil(date, now);

  return (
    <article id="my2027" className="tile year">
      <div className="tile-copy">
        <h3>my2027</h3>
        <p>A sticker album for everything you are looking forward to in 2027.</p>
        <Visit href="https://my2027.space">Start your album</Visit>
      </div>
      <button
        type="button"
        className="year-deck"
        aria-label="Next sticker"
        onClick={() => setTop((top + 1) % stickers.length)}
      >
        {stickers.map(({ id }, index) => (
          <img
            key={id}
            src={`/work/my2027/${id}.webp`}
            alt=""
            width={360}
            height={540}
            loading="lazy"
            style={
              { "--depth": (index - top + stickers.length) % stickers.length } as CSSProperties
            }
          />
        ))}
      </button>
      <p className="year-count" aria-live="polite">
        {name}
        <b>
          {days === undefined || days < 0
            ? new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                timeZone: "UTC",
              })
            : days === 0
              ? "Today"
              : `${days} ${days === 1 ? "day" : "days"} to go`}
        </b>
      </p>
    </article>
  );
}

const volumes = ["Glass", "Pint", "Bucket", "Waterfall", "Floods", "Tsunami"];

function CryBaby() {
  const [level, setLevel] = useState(1);
  return (
    <article id="crybaby" className="tile cry" style={{ "--level": level } as CSSProperties}>
      <div className="cry-sea" aria-hidden="true">
        <img src="/work/crybaby/log.webp" alt="" width={420} height={227} loading="lazy" />
        <svg viewBox="0 0 1200 40" preserveAspectRatio="none">
          <path d="M0 20q75-20 150 0t150 0 150 0 150 0 150 0 150 0 150 0 150 0v20H0z" />
        </svg>
      </div>
      <div className="tile-copy">
        <h3>CryBaby</h3>
        <p>Track your cries, and maybe enjoy them. On iPhone and Android.</p>
        <Visit href="https://crybaby.prarthanagarwal.com">Let it out</Visit>
      </div>
      <label className="cry-volume">
        <span>
          How much did you cry? <output>{volumes[level]}</output>
        </span>
        <input
          type="range"
          min={0}
          max={volumes.length - 1}
          value={level}
          aria-valuetext={volumes[level]}
          onChange={(event) => setLevel(Number(event.target.value))}
        />
      </label>
    </article>
  );
}

function GymBaazi() {
  return (
    <article id="gymbaazi" className="tile gym">
      <img className="gym-arms" src="/icons/gymbaazi.webp" alt="" width={128} height={128} />
      <fieldset>
        <legend>Bench press</legend>
        {["40 kg × 12", "50 kg × 10", "60 kg × 8"].map((set, index) => (
          <label key={set}>
            <input type="checkbox" />
            <span>Set {index + 1}</span>
            <b>{set}</b>
          </label>
        ))}
        <p aria-hidden="true">
          <span>Tick off your sets</span>
          <span>Done. Go drink some water.</span>
        </p>
      </fieldset>
      <div className="tile-copy">
        <h3>GymBaazi</h3>
        <p>Your no-fuss gym buddy for iPhone, with a free exercise API.</p>
        <Visit href="https://gymbaazi.prarthanagarwal.com">Start a workout</Visit>
      </div>
    </article>
  );
}

function Flowpad() {
  const [text, setText] = useState("");
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <article id="flowpad" className="tile flow">
      <textarea
        aria-label="Write something"
        placeholder="hello there, this is flowpad. start typing."
        spellCheck={false}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <p className="flow-count">
        {words} {words === 1 ? "word" : "words"}
      </p>
      <div className="tile-copy">
        <h3>Flowpad</h3>
        <p>A minimal notepad for Mac and Windows. Free, local and open source.</p>
        <Visit href="https://flowpad.prarthanagarwal.com">Get Flowpad</Visit>
      </div>
    </article>
  );
}

const ROUNDS = 3;
const SECONDS = 20;
const firstWires: Wire[] = ["yellow", "blue", "red", "white"]; // fixed, so server and browser agree
const newWires = () =>
  Array.from({ length: 4 }, () => WIRES[Math.floor(Math.random() * WIRES.length)]!);

function DateNight() {
  const tile = useRef<HTMLElement>(null);
  const inView = useInView(tile);
  const [state, setState] = useState<"ready" | "live" | "boom" | "safe">("ready");
  const [wires, setWires] = useState(firstWires);
  const [cut, setCut] = useState<number>();
  const [done, setDone] = useState(0);
  const [left, setLeft] = useState(SECONDS);
  const over = state === "boom" || state === "safe";

  // The clock starts with the first cut and waits while the card is off screen.
  useEffect(() => {
    if (state !== "live" || !inView) return;
    const tick = setTimeout(() => {
      setLeft(left - 1);
      if (left === 1) setState("boom");
    }, 1000);
    return () => clearTimeout(tick);
  }, [state, inView, left]);

  // A right cut opens the next set of wires once the ends have sprung apart.
  useEffect(() => {
    if (state !== "live" || cut === undefined) return;
    const next = setTimeout(() => {
      setWires(newWires());
      setCut(undefined);
    }, 650);
    return () => clearTimeout(next);
  }, [state, cut]);

  const snip = (place: number) => {
    if (over || cut !== undefined) return;
    setCut(place);
    if (place !== wireToCut(wires)) return setState("boom");
    setDone(done + 1);
    setState(done + 1 === ROUNDS ? "safe" : "live");
  };
  const restart = () => {
    setWires(newWires());
    setCut(undefined);
    setDone(0);
    setLeft(SECONDS);
    setState("ready");
  };

  return (
    <article id="date-night" className="tile date" ref={tile} data-state={state}>
      <div className="defuse">
        <div className="bomb">
          <div className="bomb-top">
            <span className="bomb-clock" data-low={left <= 5 || undefined}>
              {state === "boom" ? "boom" : `0:${String(left).padStart(2, "0")}`}
            </span>
            <span className="bomb-lights" aria-hidden="true">
              {Array.from({ length: ROUNDS }, (_, light) => (
                <i key={light} data-on={light < done || undefined} />
              ))}
            </span>
          </div>
          <div className="bomb-wires">
            {wires.map((wire, place) => (
              <button
                key={place}
                type="button"
                aria-label={`Cut wire ${place + 1}, ${wire}`}
                aria-disabled={over || cut !== undefined}
                data-wire={wire}
                data-cut={cut === place || undefined}
                onClick={() => snip(place)}
              >
                <svg viewBox="0 0 200 28" preserveAspectRatio="none" aria-hidden="true">
                  {/* both outlines, then both colours, so the join only shows once cut */}
                  {[0, 1].flatMap((layer) =>
                    ["M4 12C36 20 70 20 101 17", "M99 17C130 14 164 8 196 12"].map((half) => (
                      <path key={layer + half} d={half} />
                    )),
                  )}
                </svg>
              </button>
            ))}
          </div>
        </div>
        <div className="manual">
          <b>The manual</b>
          <ol>
            {wireRules.map(({ text }) => (
              <li key={text}>{text}</li>
            ))}
          </ol>
        </div>
      </div>
      <div className="defuse-status">
        <p aria-live="polite">
          {
            {
              ready: "Read from the top, then cut a wire",
              live: `Good cut. ${ROUNDS - done} more`,
              boom: cut === undefined || cut === wireToCut(wires) ? "Out of time" : "Wrong wire",
              safe: `Defused with ${left} seconds left`,
            }[state]
          }
        </p>
        {over && (
          <button type="button" onClick={restart}>
            New bomb
          </button>
        )}
      </div>
      <div className="tile-copy">
        <h3>Date Night</h3>
        <p>
          Games for two people in two places. In Defuse, one of you has the bomb and the other has
          the manual.
        </p>
        <Visit href="https://date-night-with-cutie.vercel.app">Play together</Visit>
      </div>
    </article>
  );
}

export function Shelf() {
  return (
    <div className="shelf">
      <My2027 />
      <CryBaby />
      <GymBaazi />
      <Flowpad />
      <DateNight />
    </div>
  );
}

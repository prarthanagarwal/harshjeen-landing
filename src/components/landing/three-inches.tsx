import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useInView } from "@/hooks/use-in-view";
import { Visit } from "./visit";

const maps = [
  {
    id: "pantry",
    name: "Pantry Pass",
    length: "1.52 km",
    drive: "Through a cereal box, under the running tap and around a hot oven.",
  },
  {
    id: "playroom",
    name: "Toyroom Trouble",
    length: "1.59 km",
    drive: "Wet paint, a house of cards and two loops on a bright orange track.",
  },
  {
    id: "washroom",
    name: "Washroom Wipeout",
    length: "2.35 km",
    drive: "Across a full bathtub, then back up a glass pipe on the flush.",
  },
];

export function ThreeInches() {
  const stage = useRef<HTMLDivElement>(null);
  const videos = useRef<Array<HTMLVideoElement | null>>([]);
  const inView = useInView(stage, 0.3);
  const near = useInView(stage, 0, "800px");
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    videos.current.forEach((video, index) => {
      if (index === current && inView && playing) video?.play().catch(() => setPlaying(false));
      else video?.pause();
    });
  }, [current, inView, playing]);

  const drive = (index: number) => {
    const next = videos.current[index];
    if (next) next.currentTime = 0;
    setProgress(0);
    setCurrent(index);
  };

  return (
    <section id="three-inches" className="room game" aria-labelledby="game-title" ref={stage}>
      <div className="game-films" aria-hidden="true">
        {maps.map(({ id }, index) => (
          <video
            key={id}
            ref={(el) => {
              videos.current[index] = el;
            }}
            poster={
              inView || (near && index === current) ? `/work/three-inches/${id}.webp` : undefined
            }
            data-shown={index === current || undefined}
            muted
            playsInline
            preload="none"
            onTimeUpdate={({ currentTarget: { currentTime, duration } }) => {
              if (index === current && duration) setProgress(currentTime / duration);
            }}
            onEnded={() => drive((index + 1) % maps.length)}
          >
            {/* phones only ever see the middle of the wide film, so they get just that */}
            {[
              { cut: "", media: "(min-width: 501px)" },
              { cut: "-phone", media: "(max-width: 500px)" },
            ].flatMap(({ cut, media }) =>
              ["webm", "mp4"].map((type) => (
                <source
                  key={cut + type}
                  src={`/work/three-inches/${id}${cut}.${type}`}
                  type={`video/${type}`}
                  media={media}
                />
              )),
            )}
          </video>
        ))}
      </div>

      <div className="game-copy">
        <h3 id="game-title">Three Inches Tall</h3>
        <p>
          A racing game where you are the size of a toy. Race alone, or send up to seven friends a
          link. It runs in the browser, and we are still building it.
        </p>
        <Visit href="https://threeinchestall.xyz">Play Three Inches Tall</Visit>
      </div>

      <div className="game-maps">
        {maps.map(({ id, name, length, drive: line }, index) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === current}
            onClick={() => drive(index)}
            style={{ "--progress": index === current ? progress : 0 } as CSSProperties}
          >
            <img
              src={`/work/three-inches/${id}-map.webp`}
              alt=""
              width={360}
              height={240}
              loading="lazy"
            />
            <span className="game-map-name">
              {name} <span>{length}</span>
            </span>
            <span className="game-map-line">{line}</span>
          </button>
        ))}
        <button
          type="button"
          className="game-pause"
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "Pause the film" : "Play the film"}
        >
          {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

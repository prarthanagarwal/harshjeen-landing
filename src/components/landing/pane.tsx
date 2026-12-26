import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { useInView } from "@/hooks/use-in-view";
import { Visit } from "./visit";

const photos = [
  { id: "afterglow", name: "Afterglow", by: "Tobias Reich", width: 1500, height: 1000 },
  { id: "braies", name: "Braies", by: "Finge Holden", width: 750, height: 1000 },
  { id: "boats", name: "Boats", by: "Guillaume Auceps", width: 1500, height: 999 },
  { id: "canoe", name: "Canoe", by: "Anastashia Nadya Angkasa", width: 666, height: 1000 },
  { id: "switchbacks", name: "Switchbacks", by: "Ekaterina Domracheva", width: 1500, height: 1000 },
];

export function Pane() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, 0.6);
  const touch = useRef(0);
  const [current, setCurrent] = useState(0);
  const photo = photos[current]!;
  const step = (by: number) => setCurrent((now) => (now + by + photos.length) % photos.length);

  // Like the app: arrow keys browse whenever Pane is what you are looking at.
  useEffect(() => {
    if (!inView) return;
    const browse = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if ((event.target as Element).closest?.("input, textarea")) return;
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    };
    addEventListener("keydown", browse);
    return () => removeEventListener("keydown", browse);
  }, [inView]);

  return (
    <section id="pane" className="room pane" aria-labelledby="pane-title" ref={section}>
      <div className="pane-light" aria-hidden="true">
        {photos.map(({ id }, index) => (
          <img
            key={id}
            src={`/work/pane/${id}-thumb.webp`}
            alt=""
            loading="lazy"
            data-shown={index === current || undefined}
          />
        ))}
      </div>

      <div className="pane-copy">
        <h3 id="pane-title">
          Open one photo. See the <em>whole folder.</em>
        </h3>
        <p>
          Pane is a native photo viewer for Mac. The window takes the shape of the photo, and the
          arrow keys take you through the rest.
        </p>
        <div className="pane-keys">
          <button type="button" onClick={() => step(-1)} aria-label="Previous photo">
            <ChevronLeft aria-hidden="true" />
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Next photo">
            <ChevronRight aria-hidden="true" />
          </button>
          <span>Arrow keys and swipes work too</span>
        </div>
        <Visit href="https://pane.prarthanagarwal.com">Try Pane free for 7 days</Visit>
      </div>

      <div className="pane-desk">
        <div className="pane-stage">
          <figure
            className="pane-window"
            style={{ "--shape": photo.width / photo.height } as CSSProperties}
            onTouchStart={(event) => {
              touch.current = event.touches[0]!.clientX;
            }}
            onTouchEnd={(event) => {
              const moved = event.changedTouches[0]!.clientX - touch.current;
              if (Math.abs(moved) > 40) step(moved > 0 ? -1 : 1);
            }}
          >
            {photos.map(({ id, name, width, height }, index) => (
              <img
                key={id}
                src={`/work/pane/${id}.webp`}
                srcSet={`/work/pane/${id}-small.webp ${Math.round(width * 0.75)}w, /work/pane/${id}.webp ${width}w`}
                sizes={`(max-width: 767px) ${Math.round(Math.min(86, (72 * width) / height))}vw, 55vw`}
                alt={index === current ? name : ""}
                width={width}
                height={height}
                loading="lazy"
                data-shown={index === current || undefined}
              />
            ))}
            <figcaption>
              <i aria-hidden="true" />
              <span aria-live="polite">{photo.name}</span>
              <small>
                {current + 1} of {photos.length}
              </small>
            </figcaption>
          </figure>
        </div>
        <div className="pane-strip">
          {photos.map(({ id, name }, index) => (
            <button
              key={id}
              type="button"
              aria-label={`Open ${name}`}
              aria-pressed={index === current}
              onClick={() => setCurrent(index)}
            >
              <img
                src={`/work/pane/${id}-thumb.webp`}
                alt=""
                width={112}
                height={112}
                loading="lazy"
              />
            </button>
          ))}
          <small>Photo by {photo.by}</small>
        </div>
      </div>
    </section>
  );
}

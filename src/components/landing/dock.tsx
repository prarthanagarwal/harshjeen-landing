import { useEffect, useRef, useState, type PointerEvent } from "react";

const apps = [
  { id: "three-inches", name: "Three Inches Tall" },
  { id: "pane", name: "Pane" },
  { id: "pinky-promise", name: "Pinky Promise" },
  { id: "my2027", name: "my2027" },
  { id: "crybaby", name: "CryBaby" },
  { id: "gymbaazi", name: "GymBaazi" },
  { id: "flowpad", name: "Flowpad" },
  { id: "date-night", name: "Date Night" },
];

/** Every product in one place. Swell adapted from Motiq's Magnetic Dock (MIT), 21st.dev. */
export function Dock() {
  const list = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        setOpen((now) =>
          entries.reduce(
            (ids, { target, isIntersecting }) =>
              isIntersecting ? [...ids, target.id] : ids.filter((id) => id !== target.id),
            now,
          ),
        ),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const { id } of apps) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  const swell = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    for (const item of list.current!.children as Iterable<HTMLElement>) {
      const centre = item.offsetLeft + item.offsetWidth / 2;
      const away = event.clientX - list.current!.getBoundingClientRect().left - centre;
      item.style.setProperty("--near", Math.exp(-(away * away) / 5200).toFixed(3));
    }
  };
  const settle = () => {
    for (const item of list.current!.children as Iterable<HTMLElement>)
      item.style.removeProperty("--near");
  };

  return (
    <nav className="dock" aria-label="Products">
      <ul ref={list} onPointerMove={swell} onPointerLeave={settle}>
        {apps.map(({ id, name }) => (
          <li key={id} data-open={open.includes(id) || undefined}>
            <a href={`#${id}`}>
              <img src={`/icons/${id}.webp`} alt="" width={128} height={128} data-icon={id} />
              <span>{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

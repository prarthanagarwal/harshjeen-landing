/** Whole days from today (the visitor's own date) to a "2027-08-02" style date. */
export function daysUntil(date: string, now = new Date()) {
  const [year, month, day] = date.split("-").map(Number) as [number, number, number];
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((Date.UTC(year, month - 1, day) - today) / 86_400_000);
}

export const WIRES = ["red", "blue", "yellow", "white"] as const;
export type Wire = (typeof WIRES)[number];

/** Three of Defuse's own wire rules, read from the top: the first true one names the wire to cut. */
export const wireRules: { text: string; pick(wires: Wire[]): number }[] = [
  {
    text: "Only one red? Cut it.",
    pick: (wires) =>
      wires.filter((wire) => wire === "red").length === 1 ? wires.indexOf("red") : -1,
  },
  {
    text: "More blue than yellow? Cut the lowest blue.",
    pick: (wires) =>
      wires.filter((wire) => wire === "blue").length >
      wires.filter((wire) => wire === "yellow").length
        ? wires.lastIndexOf("blue")
        : -1,
  },
  { text: "Neither? Cut the bottom wire.", pick: (wires) => wires.length - 1 },
];

export const wireToCut = (wires: Wire[]) =>
  wireRules.map((rule) => rule.pick(wires)).find((place) => place >= 0);

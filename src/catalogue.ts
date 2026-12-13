export const colours = {
  Poppy: "#d94422",
  Blue: "#375787",
  Olive: "#687349",
  Plum: "#794456",
  Ochre: "#c48320",
};
export type Colour = keyof typeof colours;
export const sizes = ["250 ml", "350 ml", "450 ml"] as const;
export type Size = (typeof sizes)[number];
export const moods = ["Playful", "Quiet", "Bold"] as const;
export type Mood = (typeof moods)[number];
export type Mug = {
  id: string;
  name: string;
  price: number;
  description: string;
  colours: Colour[];
  sizes: Size[];
  mood: Mood;
  ground: string;
  shape: "straight" | "round" | "taper";
};
export const mugs: Mug[] = [
  {
    id: "cosmos",
    name: "Cosmos",
    price: 24,
    description:
      "Open flowers wrap around a generous cup. A little patch of garden for the breakfast table.",
    colours: ["Poppy", "Blue", "Plum"],
    sizes: ["350 ml", "450 ml"],
    mood: "Playful",
    ground: "#f5ddca",
    shape: "round",
  },
  {
    id: "tide",
    name: "Tide",
    price: 22,
    description:
      "Bands of rolling colour follow the curve of a low cup. Each wave slips a little out of step with the last.",
    colours: ["Blue", "Olive", "Ochre"],
    sizes: ["250 ml", "350 ml"],
    mood: "Quiet",
    ground: "#e1e7eb",
    shape: "straight",
  },
  {
    id: "grove",
    name: "Grove",
    price: 26,
    description:
      "Sprigs of leaves reach up towards a fine line of colour at the rim.",
    colours: ["Olive", "Poppy"],
    sizes: ["350 ml", "450 ml"],
    mood: "Quiet",
    ground: "#e7e7d5",
    shape: "taper",
  },
  {
    id: "check",
    name: "Check",
    price: 20,
    description:
      "A busy little checkerboard on a straight-sided cup. Pick a colour to match your favourite tablecloth.",
    colours: ["Plum", "Poppy", "Blue"],
    sizes: ["250 ml", "350 ml"],
    mood: "Bold",
    ground: "#efe0dc",
    shape: "straight",
  },
  {
    id: "sunroom",
    name: "Sunroom",
    price: 28,
    description:
      "A single rising sun peeks over the base of a rounded cup. Turn the handle to catch the rays.",
    colours: ["Ochre", "Poppy"],
    sizes: ["350 ml", "450 ml"],
    mood: "Bold",
    ground: "#f4e6cc",
    shape: "round",
  },
  {
    id: "confetti",
    name: "Confetti",
    price: 19,
    description:
      "Little dots scatter across a tapered silhouette, with a bright handle to match.",
    colours: ["Blue", "Plum", "Olive"],
    sizes: ["250 ml", "350 ml"],
    mood: "Playful",
    ground: "#e0e5eb",
    shape: "taper",
  },
  {
    id: "ribbon",
    name: "Ribbon",
    price: 23,
    description:
      "Wide stripes run from lip to foot. The spaces between them narrow as they turn the corner.",
    colours: ["Poppy", "Olive", "Blue"],
    sizes: ["250 ml", "450 ml"],
    mood: "Bold",
    ground: "#f2dace",
    shape: "straight",
  },
  {
    id: "orbit",
    name: "Orbit",
    price: 25,
    description:
      "Fine concentric circles overlap at the edges of this rounded cup. A small study in repetition.",
    colours: ["Plum", "Ochre", "Olive"],
    sizes: ["250 ml", "350 ml", "450 ml"],
    mood: "Quiet",
    ground: "#ebe0e2",
    shape: "round",
  },
];

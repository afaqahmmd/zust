export type Project = {
  id: string;
  name: string;
  client: string;
  tags: string[];
  year: string;
  art: "orbit" | "grid" | "wave" | "shards" | "bloom";
  tone: string;
};

export const projects: Project[] = [
  {
    id: "01",
    name: "Helio Drift",
    client: "Helio Energy",
    tags: ["Identity", "WebGL"],
    year: "2026",
    art: "orbit",
    tone: "#d4ff3a",
  },
  {
    id: "02",
    name: "Noir Atlas",
    client: "Atlas Editions",
    tags: ["E-commerce", "Motion"],
    year: "2025",
    art: "grid",
    tone: "#ff5b2e",
  },
  {
    id: "03",
    name: "Soft Machines",
    client: "Kōda Robotics",
    tags: ["Product", "3D"],
    year: "2025",
    art: "wave",
    tone: "#8f7bff",
  },
  {
    id: "04",
    name: "Paper Thunder",
    client: "Thunder Records",
    tags: ["Campaign", "Sound"],
    year: "2024",
    art: "shards",
    tone: "#ece8df",
  },
  {
    id: "05",
    name: "Bloom Protocol",
    client: "Bloom Finance",
    tags: ["Platform", "Brand"],
    year: "2024",
    art: "bloom",
    tone: "#3affc4",
  },
];

export const services = [
  {
    title: "Brand Systems",
    desc: "Identities built to move — logos, type and rules that behave on every screen.",
    tone: "#d4ff3a",
  },
  {
    title: "Digital Experiences",
    desc: "Websites and products with a pulse. Fast, accessible, unforgettable.",
    tone: "#ff5b2e",
  },
  {
    title: "Motion & 3D",
    desc: "Kinetic type, real-time graphics and shaders that turn scroll into story.",
    tone: "#8f7bff",
  },
  {
    title: "Creative Engineering",
    desc: "Prototypes, tools and interactive installations from idea to production.",
    tone: "#3affc4",
  },
];

export const stats = [
  { value: 87, suffix: "+", label: "Launches shipped" },
  { value: 42, suffix: "", label: "Industry awards" },
  { value: 12, suffix: "", label: "Countries reached" },
  { value: 99, suffix: "%", label: "Coffee, by volume" },
];

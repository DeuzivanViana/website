export type Note = {
  date: string;
  title: string;
  body: string;
  tags: string[];
};

export const notes: Note[] = [
  {
    date: "2026-11-20",
    title: "Started redesigning this portfolio",
    body: "Moving from a busy layout to something calmer, with a command palette and a changelog.",
    tags: ["meta"],
  },
  {
    date: "2026-10-30",
    title: "Flipper Ino: base menu done",
    body: "Tools, settings, plugins, clock mode and Wi-Fi entries are on the OLED. Next up: the actual tools.",
    tags: ["arduino", "c++"],
  },
  {
    date: "2026-10-12",
    title: "Wrestling with gravity",
    body: "Planet Collision: thousands of particles pulling on each other until a spiral forms.",
    tags: ["simulation"],
  },
  {
    date: "2026-09-25",
    title: "Shipped two landing pages",
    body: "Fhê Soares and Anuncia Comigo are live, both in Next.js.",
    tags: ["client", "release"],
  },
];

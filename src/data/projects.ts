import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Fhê Soares",
    group: "client",
    status: "shipped",
    image: "fhe",
    description: "Landing page for a photographer, showcasing his work to a wider audience.",
    tags: ["Next.js"],
  },
  {
    name: "Anuncia Comigo",
    group: "client",
    status: "shipped",
    image: "anuncia",
    description: "Landing page for a paid traffic manager, built from a reference provided by the client.",
    tags: ["Next.js"],
  },
  {
    name: "Flipper Ino",
    group: "featured",
    status: "wip",
    image: "flipper",
    description:
      "Firmware inspired by Flipper Zero, aiming at pentest and hardware hacking features. The base menu is done.",
    tags: ["C++", "Arduino", "Adafruit"],
    repo: "DeuzivanViana/Flipper-Ino-A03",
  },
  {
    name: "Planet Collision",
    group: "featured",
    status: "shipped",
    image: "planet",
    description:
      "Newton's law of universal gravitation applied to thousands of particles until they form something like a planet.",
    tags: ["C++", "raylib"],
    repo: "DeuzivanViana/planet-collision-simulation",
  },
  {
    name: "Game of Life",
    group: "featured",
    status: "shipped",
    image: "life",
    description: "Conway's cellular automaton: a grid of cells that live or die based on a few simple rules.",
    tags: ["C++", "raylib"],
    repo: "DeuzivanViana/game-of-life-raylib",
  },
  {
    name: "Platform Game v2",
    group: "featured",
    status: "archived",
    image: "platform2",
    description:
      "2D platformer with procedural world, structure and ore generation, including rarity and depth mechanics.",
    tags: ["C++", "SDL2"],
    repo: "120c0/SDL2-The-Last-World-test",
  },
  {
    name: "Short-Link",
    status: "wip",
    image: "shortlink",
    description: "A URL shortener built from scratch, with an admin dashboard and roles for user permissions.",
    tags: ["Web app"],
  },
  {
    name: "Wallet System",
    status: "shipped",
    description: "Value transfers between two people, built to study authentication and databases.",
    tags: ["Next.js", "Supabase", "Tailwind"],
    repo: "DeuzivanViana/wallet-system",
  },
  {
    name: "Fazueli Wallet",
    status: "archived",
    image: "fazueli",
    description:
      "A simulation of a digital wallet with a database and several security mechanisms, to understand banking concepts.",
    tags: ["Next.js", "Redux", "SQLite"],
    repo: "120c0/Fazueli-Wallet",
  },
  {
    name: "Chess Board",
    status: "shipped",
    image: "chess",
    description: "A simple chess game with piece movement logic.",
    tags: ["C++", "raylib"],
  },
  {
    name: "Password Generator",
    status: "shipped",
    image: "password",
    description: "A password generator for Android.",
    tags: ["Java", "Android"],
    repo: "DeuzivanViana/Password-Generator",
  },
  {
    name: "X-File Explorer",
    status: "shipped",
    image: "xfile",
    description: "A file explorer for Android.",
    tags: ["Java", "Android"],
    repo: "DeuzivanViana/X-File-Manager",
  },
  {
    name: "Lazy Sandbox",
    status: "archived",
    image: "sandbox",
    description: "A falling-sand simulator made to practice math.",
    tags: ["Python", "Pygame"],
    repo: "DeuzivanLima/Lazy-Sandbox",
  },
  {
    name: "NooBank",
    status: "archived",
    image: "noobank",
    description: "A mobile banking interface to simulate basic banking flows.",
    tags: ["Next.js"],
    repo: "120c0/NoobBank-Mobile-Layout",
  },
  {
    name: "Basic Blog UI",
    status: "archived",
    image: "blog",
    description: "A responsive blog layout from when I was learning the fundamentals.",
    tags: ["HTML", "CSS", "JavaScript"],
    repo: "120c0/xnork-blog-site",
  },
  {
    name: "Platform Game v1",
    status: "archived",
    image: "platform",
    description: "A platformer with random world generation, to understand game physics.",
    tags: ["C++", "SDL2"],
    repo: "120c0/SDL2-2D-Game-Plataform",
  },
  {
    name: "Rocket Simulation",
    status: "archived",
    image: "rocket",
    description: "Universal gravitation and particles applied to rockets in orbit.",
    tags: ["C++", "SDL2"],
    repo: "120c0/RocketSimulator",
  },
  {
    name: "Particle System",
    status: "archived",
    image: "particle",
    description: "A small particle system exploring math concepts.",
    tags: ["C++", "SDL2"],
    repo: "120c0/SDL2-Particle-System",
  },
  {
    name: "Tile Loader",
    status: "archived",
    image: "tile",
    description: "Loads Tiled tilesets (TMX) in an unusual way I came up with.",
    tags: ["C++", "SDL2", "TinyXML"],
    repo: "120c0/SDL2-Load-TMX-From-Tiled",
  },
];

export const clientProjects = projects.filter((p) => p.group === "client");
export const featuredProjects = projects.filter((p) => p.group === "featured");
export const archivedProjects = projects.filter((p) => !p.group);

export const archiveFilters = ["All", "C++", "Next.js", "Java", "Python", "HTML"] as const;

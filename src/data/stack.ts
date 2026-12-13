import { projects } from "./projects";
import { tools } from "./tools";

const families: Record<string, string> = {
  raylib: "C++",
  SDL2: "C++",
  TinyXML: "C++",
  Arduino: "C++",
  Adafruit: "C++",
  clang: "C++",
  CMake: "C++",
  Redux: "Next.js",
  Supabase: "Next.js",
  SQLite: "Next.js",
  Tailwind: "Next.js",
  Pygame: "Python",
  Android: "Java",
  "Jetpack Compose": "Kotlin",
  Room: "Kotlin",
  Hilt: "Kotlin",
  WorkManager: "Kotlin",
  Coroutines: "Kotlin",
  "yt-dlp": "Kotlin",
  egui: "Rust",
  HID: "Rust",
  Canvas: "TypeScript",
  Vite: "TypeScript",
  CSS: "HTML",
  JavaScript: "HTML",
};

export const stackFamily = (tag: string) => families[tag] ?? tag;

const shades = ["#9FB8A0", "#7E9A84", "#C9D6C3", "#5F7A66", "#A9A9AE", "#6E6E74", "#4A4A50"];

export function getStackBreakdown() {
  const counts = new Map<string, number>();
  for (const item of [...tools, ...projects]) {
    for (const family of new Set(item.tags.map(stackFamily))) {
      counts.set(family, (counts.get(family) ?? 0) + 1);
    }
  }
  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  const total = sorted.reduce((sum, [, n]) => sum + n, 0);
  return sorted.map(([name, count], i) => ({
    name,
    count,
    share: (count / total) * 100,
    color: shades[i % shades.length],
  }));
}

export const totalProjects = projects.length + tools.length;

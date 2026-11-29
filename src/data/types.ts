export type ProjectStatus = "shipped" | "wip" | "archived";

export type Project = {
  name: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  group?: "client" | "featured";
  image?: string;
  repo?: string;
};

export type ToolScreens =
  | { kind: "window"; image: string }
  | { kind: "phones"; images: [string, string, string] }
  | { kind: "combo"; window: string; phone: string };

export type Tool = {
  name: string;
  version: string;
  platform: string;
  summary: string;
  features: string[];
  tags: string[];
  repo: string;
  screens: ToolScreens;
};

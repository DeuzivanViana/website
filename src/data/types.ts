export type ProjectStatus = "shipped" | "wip" | "archived";

export type Project = {
  name: string;
  description: string;
  status: ProjectStatus;
  tags: string[];
  group?: "client" | "featured";
  /** Written by hand, without AI writing the code. Shows a "handcrafted" tag next to the stack tags. */
  handcrafted?: boolean;
  image?: string;
  repo?: string;
};

export type ToolScreens =
  | { kind: "window"; image: string }
  | { kind: "phones"; images: [string, string, string] }
  | { kind: "combo"; window: string; phone: string }
  | { kind: "code-image" };

/** A sample project that ships with a tool, shown as a phone screenshot under the tool card. */
export type ToolExample = {
  name: string;
  stack: string;
  summary: string;
  image: string;
};

export type Tool = {
  name: string;
  version: string;
  platform: string;
  summary: string;
  features: string[];
  tags: string[];
  repo: string;
  /** Public URL of a web app. When set, the main button opens it instead of the releases page. */
  liveUrl?: string;
  screens: ToolScreens;
  examples?: ToolExample[];
};

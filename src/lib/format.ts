const toDate = (iso: string) => new Date(`${iso}T12:00:00Z`);

export const formatShortDate = (iso: string) =>
  toDate(iso).toLocaleDateString("en-US", { month: "short", day: "2-digit", timeZone: "UTC" });

export const formatLongDate = (iso: string) =>
  toDate(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export const githubUrl = (repo: string) => `https://github.com/${repo}`;

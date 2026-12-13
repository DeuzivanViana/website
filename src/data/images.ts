type ImageSize = { width: number; height: number };

const toolImageSizes: Record<string, ImageSize> = {
  "focus-1": { width: 360, height: 780 },
  "focus-2": { width: 360, height: 780 },
  "focus-3": { width: 360, height: 780 },
  "snap-1": { width: 360, height: 780 },
  "snap-2": { width: 360, height: 780 },
  "snap-3": { width: 360, height: 780 },
  "ping-home": { width: 360, height: 800 },
  "ping-devices": { width: 360, height: 800 },
  "ping-speed": { width: 360, height: 800 },
  "nf-editor": { width: 360, height: 800 },
  "nf-dashboard": { width: 360, height: 800 },
  "nf-inode": { width: 360, height: 800 },
  "nf-netspecter": { width: 360, height: 800 },
  "nf-tagshell": { width: 360, height: 800 },
  "nf-voxel": { width: 1200, height: 675 },
  "fv-2": { width: 1200, height: 950 },
  tmouse: { width: 980, height: 780 },
};

export const projectImage = (name: string) => `/images/projects/${name}.jpg`;

export function toolImage(name: string) {
  const size = toolImageSizes[name];
  if (!size) throw new Error(`Unknown tool image "${name}".`);
  return { src: `/images/tools/${name}.jpg`, ...size };
}

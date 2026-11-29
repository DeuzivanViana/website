import { siteConfig } from "@/config/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = siteConfig.title;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "~/developer",
    title: siteConfig.name,
    footer: "Rust desktop tools · Kotlin Android apps · C++ simulations",
  });
}

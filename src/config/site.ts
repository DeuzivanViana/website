const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://deuzivan.com").replace(/\/+$/, "");

export const siteConfig = {
  name: "Deuzivan",
  title: "Deuzivan — Developer",
  description:
    "Developer from Brazil building Rust desktop tools and Kotlin Android apps, with a background in C++ simulations, Next.js sites and Arduino hardware.",
  url,
  domain: new URL(url).host,
  locale: "en_US",
  language: "en",
  location: "Brazil · UTC−3",
  author: {
    name: "Deuzivan",
    github: "DeuzivanViana",
  },
  links: {
    github: "https://github.com/DeuzivanViana",
  },
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "",
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/config/site";
import { getAllPosts, toMeta } from "@/lib/blog";
import { CommandMenuProvider } from "@/components/layout/command-menu";
import { DotGrid } from "@/components/layout/dot-grid";
import { Footer } from "@/components/layout/footer";
import { Nav } from "@/components/layout/nav";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { JsonLd } from "@/components/ui/json-ld";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  alternates: {
    canonical: "/",
    types: { "application/rss+xml": [{ url: "/rss.xml", title: `${siteConfig.name} · Blog` }] },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0C",
  colorScheme: "dark",
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteConfig.url,
  inLanguage: siteConfig.language,
  author: {
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.url,
    sameAs: [siteConfig.links.github],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const posts = getAllPosts().map(toMeta);

  return (
    <html lang={siteConfig.language} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
        <JsonLd data={websiteJsonLd} />
        <DotGrid />
        <CommandMenuProvider posts={posts}>
          <Nav />
          {children}
          <Footer />
        </CommandMenuProvider>
        <RevealObserver />
        <Analytics />
      </body>
    </html>
  );
}

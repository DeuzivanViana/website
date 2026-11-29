import { siteConfig } from "@/config/site";
import { Contact } from "@/components/home/contact";
import { DailyDrivers } from "@/components/home/daily-drivers";
import { Hero } from "@/components/home/hero";
import { Notes } from "@/components/home/notes";
import { Now } from "@/components/home/now";
import { Projects } from "@/components/home/projects";
import { RecentPosts } from "@/components/home/recent-posts";
import { JsonLd } from "@/components/ui/json-ld";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: siteConfig.author.name,
    url: siteConfig.url,
    jobTitle: "Software Developer",
    homeLocation: { "@type": "Country", name: "Brazil" },
    knowsAbout: ["Rust", "Kotlin", "C++", "Next.js", "Android", "Arduino"],
    sameAs: [siteConfig.links.github],
  },
};

export default function HomePage() {
  return (
    <main id="top" className="wrap">
      <JsonLd data={personJsonLd} />
      <Hero />
      <DailyDrivers />
      <Projects />
      <RecentPosts />
      <Now />
      <Notes />
      <Contact />
    </main>
  );
}

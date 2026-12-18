import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
// Temporarily hidden; uncomment these imports and the matching JSX to restore.
// import { Achievements } from "@/components/portfolio/Achievements";
// import { Consistency } from "@/components/portfolio/Consistency";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { BackToTop } from "@/components/portfolio/BackToTop";
import { TerminalOverlay } from "@/components/portfolio/TerminalOverlay";
import { VsCodeSimulation } from "@/components/portfolio/VsCodeSimulation";
import { profile } from "@/data/profile";

const SITE_URL = "https://vivekpatne.me";
const TITLE = "Vivek Patne M | Aspiring SDE";
const DESCRIPTION =
  "Vivek Patne M — CSE-DS student at RNSIT Bengaluru. Live GitHub, LeetCode & Codeforces stats, featured full-stack projects, and contact.";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${SITE_URL}/og-image.png` },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "Aspiring SDE",
          description: profile.bio,
          url: `${SITE_URL}/`,
          email: `mailto:${profile.email}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressCountry: "IN",
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "RNS Institute of Technology, Bengaluru",
          },
          sameAs: [
            profile.codingProfiles.github.url,
            profile.codingProfiles.linkedin.url,
            profile.codingProfiles.leetcode.url,
            profile.codingProfiles.codeforces.url,
            profile.codingProfiles.codechef.url,
            profile.codingProfiles.gfg.url,
            profile.codingProfiles.hackerrank.url,
            profile.codingProfiles.atcoder.url,
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <div className="relative z-20">
        <VsCodeSimulation />
        <Nav />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          {/* Temporarily hidden: Coding Profiles and the entire Consistency dashboard.
              Uncomment these components and their imports, then restore Nav entries.
          <Achievements />
          <Consistency />
          */}
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <TerminalOverlay />
      </div>
    </div>
  );
}

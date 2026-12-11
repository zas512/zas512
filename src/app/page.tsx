import { ScrollReveal } from "@/components/scroll-reveal";
import { Bento } from "@/components/sections/bento";
import { Contact } from "@/components/sections/contact";
import { FeaturedWork } from "@/components/sections/featured-work";
import { GithubActivity } from "@/components/sections/github-activity";
import Hero from "@/components/sections/hero";
import { TechOrbit } from "@/components/sections/tech-orbit";
import { Timeline } from "@/components/sections/timeline";
import { profile } from "@/lib/data";
import {
  absoluteUrl,
  homeDescription,
  homeTitle,
  pageMetadata,
  personId,
} from "@/lib/site-seo";
import styles from "./home.module.css";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
});

const profilePage = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/"),
  name: homeTitle,
  description: homeDescription,
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    alternateName: "zas512",
    url: absoluteUrl("/"),
    jobTitle: profile.role,
    description: homeDescription,
    image: absoluteUrl(person.avatar),
    sameAs: profile.socials
      .filter(({ href }) => href.startsWith("https://"))
      .map(({ href }) => href),
  },
};

export default function Home() {
  return (
    <>
      <JsonLd data={profilePage} />
      <main className={styles.main}>
        <Hero />
        <div id="portfolio-sections" className={styles.sections}>
          <ScrollReveal />
          <FeaturedWork />
          <Bento />
          <Timeline />
          <div className={styles.engineering}>
            <TechOrbit />
            <GithubActivity />
          </div>
        </div>
      </main>
      <Contact />
    </>
  );
}
import { person } from "@/app/resources";
import { JsonLd } from "@/components/json-ld";

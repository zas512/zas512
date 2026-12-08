import { ScrollReveal } from "@/components/scroll-reveal";
import { Bento } from "@/components/sections/bento";
import { Contact } from "@/components/sections/contact";
import { FeaturedWork } from "@/components/sections/featured-work";
import { GithubActivity } from "@/components/sections/github-activity";
import Hero from "@/components/sections/hero";
import { TechOrbit } from "@/components/sections/tech-orbit";
import { Timeline } from "@/components/sections/timeline";
import styles from "./home.module.css";

export default function Home() {
  return (
    <>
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

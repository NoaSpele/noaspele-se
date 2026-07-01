import { ExperienceItem } from "@/components/ExperienceItem";
import { SocialLinks } from "@/components/SocialLinks";
import { profile } from "@/data/profile";
import { techStack } from "@/data/techStack";
import { getExperience } from "@/lib/experience-store";
import styles from "./page.module.css";

export default function Home() {
  const experience = getExperience();
  const latestJob = experience[0];

  return (
    <div className={styles.home}>
      <section>
        <h1 className={styles.introName}>{profile.name}</h1>
        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.bio}>{profile.bio}</p>
      </section>

      <section>
        <h2 className="sectionTitle">Latest experience</h2>
        <ExperienceItem job={latestJob} variant="summary" />
      </section>

      <section>
        <h2 className="sectionTitle">Tech stack</h2>
        <div className={styles.techGroup}>
          {techStack.map(({ category, items }, index) => (
            <div key={category} className={styles.techCategory}>
              <h3 className={styles.categoryTitle}>{category}</h3>
              <div className={styles.pills}>
                {items.map((item) => (
                  <span
                    key={item}
                    className={
                      index % 2 === 0 ? styles.pillAccent : styles.pillHighlight
                    }
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="sectionTitle">Contact</h2>
        <SocialLinks />
      </section>
    </div>
  );
}

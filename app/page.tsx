import Link from "next/link";
import SkillCard from "@/components/SkillCard";
import ContactForm from "@/components/ContactForm";
import { profile, skills, projects } from "@/lib/data";
import styles from "./page.module.css";

// Route: /  (app/page.tsx) — Hero → Skills cards → Featured projects → Contact section
export default function HomePage() {
  return (
    <>
      <section className={styles.hero}>
        <p className={styles.greeting}>Hello, I&apos;m</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.role}>{profile.role}</p>
        <p className={styles.intro}>{profile.intro}</p>
        <div className={styles.actions}>
          <Link href="/about" className={styles.primary}>About Me</Link>
          <Link href="/contact" className={styles.secondary}>Contact</Link>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <h2>Skills</h2>
          <Link href="/skills" className={styles.more}>View all →</Link>
        </div>
        <div className={styles.grid}>
          {skills.slice(0, 4).map((skill) => (
            <SkillCard key={skill.name} name={skill.name} level={skill.level} />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>Featured Projects</h2>
        <div className={styles.projects}>
          {projects.map((project) => (
            <article key={project.title} className={styles.project}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles.tags}>
                {project.tech.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </article>
          ))}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.project}>
            <h3>More on GitHub →</h3>
            <p>See all my repositories and coursework on GitHub.</p>
          </a>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Contact</h2>
        <p className={styles.muted}>Have a question or an opportunity? Send me a message.</p>
        <ContactForm />
      </section>
    </>
  );
}

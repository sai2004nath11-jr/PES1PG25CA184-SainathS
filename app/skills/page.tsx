import SkillCard from "@/components/SkillCard";
import { skills } from "@/lib/data";
import styles from "./page.module.css";

// Route: /skills  (app/skills/page.tsx) — reuses the SkillCard component for every skill
export default function SkillsPage() {
  return (
    <div>
      <h1 className={styles.title}>Skills</h1>
      <p className={styles.subtitle}>Technologies and tools I have worked with.</p>
      <div className={styles.grid}>
        {skills.map((skill) => (
          <SkillCard
            key={skill.name}
            name={skill.name}
            level={skill.level}
            description={skill.description}
          />
        ))}
      </div>
    </div>
  );
}

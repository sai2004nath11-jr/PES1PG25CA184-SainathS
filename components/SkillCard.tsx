import styles from "./SkillCard.module.css";

// Reusable card used on both the Home page and the Skills page.
type SkillCardProps = {
  name: string;
  level: string;
  description?: string;
};

export default function SkillCard({ name, level, description }: SkillCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <h3 className={styles.name}>{name}</h3>
        <span className={styles.level}>{level}</span>
      </div>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}

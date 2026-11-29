import Link from "next/link";
import { profile } from "@/lib/data";
import styles from "./page.module.css";

// Route: /about  (app/about/page.tsx)
const education = [
  { degree: "Master of Computer Applications (MCA)", place: "PES University, Bengaluru", year: "2025 – 2027" },
  { degree: "Bachelor of Computer Applications (BCA)", place: "Sample College, Bengaluru", year: "2022 – 2025" },
];

export default function AboutPage() {
  return (
    <div className={styles.wrapper}>
      <h1 className={styles.title}>About Me</h1>

      <div className={styles.card}>
        <div className={styles.avatar}>SS</div>
        <div>
          <h2 className={styles.name}>{profile.name}</h2>
          <p className={styles.role}>{profile.role}</p>
          <p className={styles.location}>📍 {profile.location}</p>
        </div>
      </div>

      <section className={styles.section}>
        <h2>Who I am</h2>
        <p>{profile.intro}</p>
        <p>
          I like turning ideas into working applications, learning new frameworks and writing code
          that is easy to read and maintain. Outside coursework, I practise problem solving and build
          small side projects to sharpen my skills.
        </p>
      </section>

      <section className={styles.section}>
        <h2>Education</h2>
        <ul className={styles.timeline}>
          {education.map((item) => (
            <li key={item.degree}>
              <strong>{item.degree}</strong>
              <span>{item.place}</span>
              <span className={styles.year}>{item.year}</span>
            </li>
          ))}
        </ul>
      </section>

      <Link href="/skills" className={styles.link}>See my skills →</Link>
    </div>
  );
}

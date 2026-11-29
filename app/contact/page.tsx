import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";
import styles from "./page.module.css";

// Route: /contact  (app/contact/page.tsx)
export default function ContactPage() {
  return (
    <div>
      <h1 className={styles.title}>Contact Me</h1>
      <p className={styles.subtitle}>
        Fill in the form below, or connect with me on{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.email}>GitHub</a>.
      </p>
      <ContactForm />
      <p className={styles.note}>Note: messages are not stored on this website.</p>
    </div>
  );
}

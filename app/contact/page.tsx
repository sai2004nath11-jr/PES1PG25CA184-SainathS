import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";
import styles from "./page.module.css";

// Route: /contact  (app/contact/page.tsx)
export default function ContactPage() {
  return (
    <div>
      <h1 className={styles.title}>Contact Me</h1>
      <p className={styles.subtitle}>
        Fill in the form below, or email me directly at{" "}
        <a href={`mailto:${profile.email}`} className={styles.email}>{profile.email}</a>.
      </p>
      <ContactForm />
      <p className={styles.note}>Note: messages are not stored on this website.</p>
    </div>
  );
}

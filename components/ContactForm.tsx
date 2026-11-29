"use client";

// Client Component: needs state and event handlers for required-field feedback.
// Messages are NOT stored anywhere (non-persistent form, as required by the brief).
import { useState, type FormEvent } from "react";
import styles from "./ContactForm.module.css";
import { profile } from "@/lib/data";

type Errors = { name?: string; email?: string; message?: string };

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState(false);

  function validate(): Errors {
    const e: Errors = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!email.trim()) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email address.";
    if (!message.trim()) e.message = "Message is required.";
    return e;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const e = validate();
    setErrors(e);
    setReady(Object.keys(e).length === 0);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(e) => { setName(e.target.value); setReady(false); }}
          className={errors.name ? styles.invalid : ""}
          placeholder="Your name"
        />
        {errors.name && <p className={styles.error}>{errors.name}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setReady(false); }}
          className={errors.email ? styles.invalid : ""}
          placeholder="you@example.com"
        />
        {errors.email && <p className={styles.error}>{errors.email}</p>}
      </div>

      <div className={styles.field}>
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          rows={5}
          value={message}
          onChange={(e) => { setMessage(e.target.value); setReady(false); }}
          className={errors.message ? styles.invalid : ""}
          placeholder="Write your message"
        />
        {errors.message && <p className={styles.error}>{errors.message}</p>}
      </div>

      <button type="submit" className={styles.button}>Check &amp; Continue</button>

      {ready && (
        <div className={styles.success}>
          <p>Thanks, {name}! Your details look good. Messages are not stored here, so please reach me on GitHub.</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className={styles.mailButton}>Connect on GitHub</a>
        </div>
      )}
    </form>
  );
}

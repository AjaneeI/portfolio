import styles from "./project-contact.module.css";

export function ProjectContact() {
  return (
    <aside className={styles.contact} aria-label="Contact and resume">
      <a href="mailto:ajaneeigharo@gmail.com">Email Ajanee</a>
      <a href="/resume">Review my resume</a>
    </aside>
  );
}

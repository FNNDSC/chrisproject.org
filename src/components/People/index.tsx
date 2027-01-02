import type { ReactNode } from "react";
import styles from "./styles.module.css";

type PersonProps = {
  name: string;
  role: string;
  /** File name in static/img/team. Without one, the initials are shown. */
  photo?: string;
  /** The person's own public page. */
  href?: string;
  children: ReactNode;
};

function initials(name: string): string {
  const words = name.split(" ");
  return words[0][0] + words[words.length - 1][0];
}

/** One person on the team page. */
export function Person({ name, role, photo, href, children }: PersonProps) {
  return (
    <li className={styles.person}>
      {photo ? (
        <img className={styles.face} src={`/img/team/${photo}`} alt="" />
      ) : (
        <div className={styles.face} aria-hidden="true">
          {initials(name)}
        </div>
      )}
      <div>
        <div className={styles.name}>
          {href ? <a href={href}>{name}</a> : name}
        </div>
        <div className={styles.role}>{role}</div>
        <div className={styles.about}>{children}</div>
      </div>
    </li>
  );
}

/** A grid of people. */
export function People({ children }: { children: ReactNode }) {
  return <ul className={styles.people}>{children}</ul>;
}

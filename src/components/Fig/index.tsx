import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./styles.module.css";

type Tone = "chris" | "mise" | "app" | "pacs" | "you" | "plain";

/** The name of a style → its class. */
const classes = new Map(Object.entries(styles));

/** A figure: a caption, and cards joined by arrows. Follows the page's light or dark theme. */
export function Fig({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <figure className={styles.figure}>
      <div className={styles.canvas}>{children}</div>
      <figcaption className={styles.caption}>{caption}</figcaption>
    </figure>
  );
}

/** Cards side by side; they stack on a narrow screen. */
export function Row({ children }: { children: ReactNode }): JSX.Element {
  return <div className={styles.row}>{children}</div>;
}

/** A labelled box around the cards that belong together. */
export function Group({
  title,
  tone = "plain",
  children,
}: {
  title: string;
  tone?: Tone;
  children: ReactNode;
}): JSX.Element {
  return (
    <div className={clsx(styles.group, classes.get(tone))}>
      <div className={styles.groupTitle}>{title}</div>
      <div className={styles.row}>{children}</div>
    </div>
  );
}

/** One thing in the figure. `n` numbers a step. */
export function Card({
  title,
  n,
  tone = "plain",
  children,
}: {
  title: string;
  n?: number;
  tone?: Tone;
  children?: ReactNode;
}): JSX.Element {
  return (
    <div className={clsx(styles.card, classes.get(tone))}>
      <div className={styles.cardTitle}>
        {n !== undefined && <span className={styles.number}>{n}</span>}
        {title}
      </div>
      {children && <div className={styles.cardText}>{children}</div>}
    </div>
  );
}

/** An arrow to the next card. It points down when the cards stack. */
export function Arrow({
  label,
  down = false,
}: {
  label?: string;
  down?: boolean;
}): JSX.Element {
  return (
    <div className={clsx(styles.arrow, down && styles.down)}>
      {label && <span className={styles.arrowLabel}>{label}</span>}
      <span aria-hidden="true" className={styles.arrowHead}>
        →
      </span>
    </div>
  );
}

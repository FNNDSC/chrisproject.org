import type { ReactNode } from "react";
import styles from "./styles.module.css";

/** A large drawing with a caption. Its colours follow the page's theme; on a phone it scrolls sideways. */
export function Picture({
  caption,
  children,
}: {
  caption: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <figure className={styles.picture}>
      <div className={styles.scroll}>{children}</div>
      <figcaption className={styles.caption}>
        {caption}
        <span className={styles.hint}>
          {" "}
          Swipe the picture to see all of it.
        </span>
      </figcaption>
    </figure>
  );
}

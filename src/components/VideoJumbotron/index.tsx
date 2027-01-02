import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

/**
 * Provides a video background.
 *
 * It is started from an effect, because the video can be ready before React is,
 * and an onCanPlay handler then never runs. It stays still for people who ask
 * their system for less motion.
 */
export default function VideoJumbotron({ children, ...props }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const follow = () => {
      if (still.matches) video.current?.pause();
      // A browser may refuse to play by itself. The first frame stays then.
      else video.current?.play().catch(() => undefined);
    };
    follow();
    still.addEventListener("change", follow);
    return () => {
      still.removeEventListener("change", follow);
    };
  }, []);

  return (
    <div className="container">
      <div {...props}>
        <video ref={video} playsInline loop muted className={styles.jumboVideo}>
          <source
            src={require("@site/static/video/jumbo-vid.mp4").default}
            type="video/mp4"
          />
          <source
            src={require("@site/static/video/jumbo-vid.webm").default}
            type="video/webm"
          />
          Your browser doesn't support the video element.
        </video>
        <div className={styles.jumboVideoShade} />

        <div className="row">
          {/* Adds space to the left for desktop layouts, no space on mobile */}
          <div className="col col--4" />
          <div className="col col--1" />

          <div className={`col col--6 ${styles.jumboContent}`}>{children}</div>
        </div>
      </div>
    </div>
  );
}

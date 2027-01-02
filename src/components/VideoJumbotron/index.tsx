import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

/**
 * Provides a video background: a flight through the universe view of ARGUS.
 * It stays a still picture, and is not downloaded, for people who ask their
 * system for less motion.
 */
export default function VideoJumbotron({ children, ...props }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const follow = () => {
      if (still.matches) video.current?.pause();
      // A browser may refuse to play by itself. The poster stays then.
      else video.current?.play().catch(() => undefined);
    };
    follow();
    still.addEventListener("change", follow);
    return () => still.removeEventListener("change", follow);
  }, []);

  return (
    <div className="container">
      <div {...props}>
        <video
          ref={video}
          playsInline
          loop
          muted
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          poster="/video/universe.jpg"
          className={styles.jumboVideo}
        >
          <source
            src={require("@site/static/video/universe-av1.mp4").default}
            type='video/mp4; codecs="av01.0.05M.08"'
          />
          <source
            src={require("@site/static/video/universe.mp4").default}
            type="video/mp4"
          />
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

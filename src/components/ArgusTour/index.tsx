import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

/**
 * Words beside a film of ARGUS: files, the console, a PACS pull with names
 * hidden, the universe view, and into one step of an analysis.
 *
 * No patient's details are in the film. The brain is FNNDSC/SAG-anon with the
 * skull and face removed. The PACS held TCIA's Pseudo-PHI-DICOM-Data, made-up
 * patients (https://doi.org/10.7937/s17z-r072, CC BY 4.0). The universe is a
 * real one, drawn without names.
 *
 * The film is downloaded and played only once it is on screen. For people who
 * ask their system for less motion it stays a still picture, and they can press
 * play.
 */
export default function ArgusTour({ children }) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    const follow = () => {
      if (onScreen && !still.matches) {
        // A browser may refuse to play by itself. The poster stays then.
        film.play().catch(() => undefined);
      } else {
        film.pause();
      }
    };
    const watcher = new IntersectionObserver(
      (entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
        follow();
      },
      { threshold: 0.25 },
    );
    watcher.observe(film);
    still.addEventListener("change", follow);
    return () => {
      watcher.disconnect();
      still.removeEventListener("change", follow);
    };
  }, []);

  return (
    <div className={styles.stage}>
      <div>{children}</div>
      <figure className={styles.figure}>
        <video
          ref={video}
          playsInline
          loop
          muted
          controls
          preload="none"
          width={1440}
          height={810}
          poster="/video/argus-tour.jpg"
          aria-label="A tour of ARGUS, the web interface of ChRIS, without sound"
          className={styles.film}
        >
          <source
            src={require("@site/static/video/argus-tour-av1.mp4").default}
            type='video/mp4; codecs="av01.0.08M.08"'
          />
          <source
            src={require("@site/static/video/argus-tour.mp4").default}
            type="video/mp4"
          />
        </video>
        <figcaption className={styles.credit}>
          No patient details are shown. PACS images:{" "}
          <a href="https://doi.org/10.7937/s17z-r072">Pseudo-PHI-DICOM-Data</a>,
          TCIA,{" "}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.
        </figcaption>
      </figure>
    </div>
  );
}

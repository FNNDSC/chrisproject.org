import { useEffect, useRef } from "react";
import styles from "./styles.module.css";

/**
 * The welcome words beside a film of ARGUS: files, the console, a PACS pull
 * with names hidden, the universe view, and into one step of an analysis.
 *
 * Nothing in the film is about a patient. The brain is FNNDSC/SAG-anon with the
 * skull and face removed. The PACS held TCIA's Pseudo-PHI-DICOM-Data, made-up
 * patients (https://doi.org/10.7937/s17z-r072, CC BY 4.0). The universe is a
 * real one, drawn without names.
 *
 * The film stays a still picture, and is not downloaded, for people who ask
 * their system for less motion. They can still press play.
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
    <div {...props}>
      <div className={styles.stage}>
        <div>{children}</div>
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
      </div>
    </div>
  );
}

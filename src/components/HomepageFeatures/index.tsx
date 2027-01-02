import Link from "@docusaurus/Link";
import clsx from "clsx";
import styles from "./styles.module.css";

type FeatureItem = {
  title: string;
  description: JSX.Element;
  picture: string;
};

const FeatureList: FeatureItem[] = [
  {
    title: "There may be a plugin for that",
    picture: "/img/landing/plugin-for-that.svg",
    description: (
      <>
        <em>ChRIS</em> has more than 150 plugins. They convert DICOM, remove
        patient details, label the parts of a brain with FreeSurfer or
        FastSurfer, make reports and more.{" "}
        <Link to="/docs/use/catalog">See them by purpose</Link>.
      </>
    ),
  },
  {
    title: "Bring your own program",
    picture: "/img/landing/bring-your-own.svg",
    description: (
      <>
        If your program reads files and writes files, it can be a plugin. Start
        from the <Link to="/docs/plugins/create">Python template</Link>. People
        can then run your work without installing it.
      </>
    ),
  },
  {
    title: "Runs where your data is",
    picture: "/img/landing/runs-where-data-is.svg",
    description: (
      <>
        Start it on a <Link to="/docs/run/minichris">laptop</Link>, in the{" "}
        <Link to="/docs/run/stratus">cloud</Link>, or on your hospital's own{" "}
        <Link to="/docs/run/helm">cluster</Link>, so that images do not have to
        leave the building.
      </>
    ),
  },
];

function Feature({ title, description, picture }: FeatureItem) {
  return (
    <div className={clsx("col col--4")}>
      <div className="text--center">
        <div className={styles.featurePicContainer}>
          <img src={picture} className={styles.featurePic} alt="" />
        </div>
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, _idx) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

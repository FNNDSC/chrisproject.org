import Link from "@docusaurus/Link";
import FnndscLogo from "@site/src/components/FnndscLogo";
import HomepageFeatures from "@site/src/components/HomepageFeatures";
import VideoJumbotron from "@site/src/components/VideoJumbotron";
import Layout from "@theme/Layout";
import clsx from "clsx";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import "./fixme.css";
import styles from "./index.module.css";

function HomepageHeader() {
  return (
    <header className={clsx("hero hero--primary", styles.heroBanner)}>
      <VideoJumbotron className={styles.jumbotron}>
        <h1 className="hero--title">
          Analyze medical images from your browser
        </h1>
        <p className="hero--subtitle">
          <em>ChRIS</em> runs published analysis software for you, and keeps a
          record of every step. It is free and open source.
        </p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/start/what-is-chris"
          >
            What is ChRIS?
          </Link>
          <Link
            className="button button--secondary button--outline button--lg fix-on-dark-bg"
            to="/docs/run/minichris"
          >
            Try it on your laptop
          </Link>
          <Link
            className="button button--secondary button--outline button--lg fix-on-dark-bg"
            href="https://porter.chrisproject.org"
          >
            Sign in
          </Link>
        </div>
      </VideoJumbotron>
    </header>
  );
}

function SecondSection() {
  return (
    <div className={`${styles.blueBackground} ${styles.paddedSection}`}>
      <div className="container">
        <div className="row">
          <div className="col col--1">{/*  empty space  */}</div>
          <div className="col col--4">
            <div>
              <h2>No installing</h2>
              <p>
                Each program comes packed in a container with everything it
                needs. You choose it from a list, and <em>ChRIS</em> runs it on
                a server.
              </p>
              <p>
                Every result stays together with the images it came from, the
                version of the program and the settings you used. You can show
                later how it was made.
              </p>
            </div>
          </div>
          <div className="col col--6">
            <div>
              <img src="/img/website/illus_containerize.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ThirdSection() {
  return (
    <div className={`${styles.paddedSection} ${styles.blueBackground}`}>
      <div className="container">
        <div className="row">
          <div className="col col--1">{/*  empty space  */}</div>
          <div className="col col--4">
            <div>
              <h2>One screen for the whole job</h2>
              <p>
                Upload a scan, run a program, look at the result and share it,
                all in one web page called ARGUS.
              </p>
              <p>
                <Link className={styles.lightLink} to="/docs/use/argus">
                  Take the tour
                </Link>
                {" or "}
                <Link
                  className={styles.lightLink}
                  to="/docs/tutorials/dicom-to-nifti"
                >
                  follow a first tutorial
                </Link>
              </p>
            </div>
          </div>
          <div className="col col--6">
            <Zoom classDialog="dark-zoom">
              <img
                src="/img/argus/dashboard.png"
                alt="The ARGUS dashboard, with tiles for files, analyses and the PACS"
              />
            </Zoom>
          </div>
        </div>
      </div>
    </div>
  );
}

function FourthSection() {
  return (
    <div className={`${styles.paddedSection} ${styles.darkBlueBackground}`}>
      <div className="container">
        <div className="row">
          <div className="col col--12">
            <em>ChRIS</em> is made by the Fetal-Neonatal Neuroimaging and
            Developmental Science Center at Boston Children's Hospital, with Red
            Hat and Boston University. It is part of{" "}
            <Link className={styles.lightLink} to="/docs/about/who-uses-chris">
              HARBOR
            </Link>
            , a project funded by ARPA-H.
          </div>
        </div>
        <div className="row">
          <div className="col col--12">
            <div className={styles.rowOfLogos}>
              <FnndscLogo />
              <a
                href="https://www.childrenshospital.org/research"
                rel="noopener noreferrer"
              >
                <img src="/img/3rdparty/bch_logo_white.png" alt="BCH logo" />
              </a>
              <a
                href="https://research.redhat.com/partnerships/boston-university/"
                rel="noopener noreferrer"
              >
                <img src="/img/3rdparty/redhat_rev.png" alt="Red Hat logo" />
              </a>
              <a href="https://www.bu.edu/rhcollab/" rel="noopener noreferrer">
                <img src="/img/3rdparty/bu-logo.png" alt="BU logo" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home(): JSX.Element {
  return (
    <div id="app">
      <Layout
        title="Medical image analysis from your browser"
        description="ChRIS is free, open-source software that runs medical image analysis programs from your browser and keeps a record of every step."
      >
        <HomepageHeader />
        <main>
          <SecondSection />
          <HomepageFeatures />
          <ThirdSection />
          <FourthSection />
        </main>
      </Layout>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";

function CertificationLogo({ certification }) {
  return (
    <span
      className={`certification-logo${certification.logo ? " has-logo" : ""}${certification.logoType === "wordmark" ? " wide-logo" : ""}`}
      aria-label={`${certification.issuer} logo`}
      role="img"
    >
      <span className="certification-logo-fallback" aria-hidden="true">
        {certification.mark}
      </span>
      {certification.logo && (
        <img
          src={certification.logo}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(event) => {
            event.currentTarget.parentElement?.classList.add("logo-failed");
            event.currentTarget.remove();
          }}
        />
      )}
    </span>
  );
}

const certifications = [
  {
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    mark: "O",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/29/Oracle_wordmark.svg",
    logoType: "wordmark",
    featured: true,
    link: "https://catalog-education.oracle.com/pls/certview/sharebadge?id=41F78AF02D29152DE0BA49CB5F78DF145B73EBF7F799C9BEB653B659401B9101",
  },
  {
    title: "Certified Fundamentals Cybersecurity",
    issuer: "Fortinet",
    mark: "F",
    logo: "https://cdn.simpleicons.org/fortinet/EE3124",
    link: "https://www.credly.com/badges/7ad566fc-7c36-4b0b-93f8-348402d4240f/linked_in_profile",
  },
  {
    title: "Data Analytics using R – Beginner",
    issuer: "Infosys Springboard",
    mark: "INFY",
    logo: "https://cdn.simpleicons.org/infosys/007CC3",
    link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_01384209902269235212591_shared/1-fdd57590-d555-4916-b6e1-114560d2009c.pdf",
  },
  {
    title: "Cloud Computing and Distributed Systems",
    issuer: "Indian Institute of Technology, Kanpur",
    mark: "IITK",
    logo: "https://iitk.ac.in/ipr/images/trademark/bluelogoR.png",
  },
  {
    title: "Hands-On Developers Guide to MongoDB 4.0",
    issuer: "Infosys Springboard",
    mark: "INFY",
    logo: "https://cdn.simpleicons.org/infosys/007CC3",
    link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_auth_01329502525575168043129_shared/1-edfae40f-3ea8-4f04-bcab-ec154b4fb220.pdf",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Infosys Springboard",
    mark: "INFY",
    logo: "https://cdn.simpleicons.org/infosys/007CC3",
    link: "https://infyspringboard.onwingspan.com/public-assets/infosysheadstart/cert/lex_12666306402263577000_shared/1-9276398b-682a-46f0-bcb7-3a8a6b1adb20.pdf",
  },
  {
    title: "Introduction to Generative AI",
    issuer: "Simplilearn",
    mark: "S",
    logo: "https://mma.prnewswire.com/media/2946670/5898572/Simplilearn_Logo.jpg",
    link: "https://simpli-web.app.link/e/9XHxIjTKXRb",
  },
  {
    title: "Mastercard Cybersecurity Job Simulation",
    issuer: "Forage",
    mark: "MC",
    logo: "https://cdn.simpleicons.org/mastercard/EB001B",
    link: "https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_EiiA5EzAa9rFMnAPq_1742306672706_completion_certificate.pdf",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    mark: "CISCO",
    logo: "https://cdn.simpleicons.org/cisco/049FD9",
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM",
    mark: "IBM",
    logo: "https://cdn.simpleicons.org/ibm/1F70C1",
  },
  {
    title: "C Programming and Assembly Language",
    issuer: "Indian Institute of Technology, Madras",
    mark: "IITM",
    logo: "https://commons.wikimedia.org/wiki/Special:FilePath/IIT_Madras_Logo_(Black_and_White).svg",
  },
  {
    title: "Mathematical Foundations of Machine Learning",
    issuer: "Indian Institute of Science, Bengaluru",
    mark: "IISc",
    logo: "https://www.iisc.ac.in/wp-content/uploads/2020/08/IISc_Seal_Master_logo.png",
  },
  {
    title: "Discovering the Autonomous Enterprise",
    issuer: "SAP",
    mark: "SAP",
    logo: "https://cdn.simpleicons.org/sap/0FAAFF",
    link: "https://badger.learning.sap.com/verify/xaduv-lafoc-sasag-vevin-vysys",
  },
];

export default function Certifications() {
  const [featured, ...others] = certifications;
  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <div className="certifications-header">
          <div>
            <p className="section-label">CERTIFICATIONS &amp; LEARNING</p>
            <h2>Learning that keeps moving.</h2>
          </div>
          <p className="certifications-intro">
            A growing set of credentials across AI, data, cloud computing, and
            cybersecurity.
          </p>
        </div>

        <article className="certification-featured">
          <div className="certification-feature-icon">
            <CertificationLogo certification={featured} />
          </div>
          <div className="certification-feature-copy">
            <span className="certification-kicker">FEATURED CREDENTIAL</span>
            <h3>{featured.title}</h3>
            <span className="certification-issuer">{featured.issuer}</span>
          </div>
          <span className="certification-feature-mark" aria-hidden="true">
            OCI
          </span>
          {featured.link && (
            <a
              className="certification-preview-button featured-preview-button"
              href={featured.link}
              target="_blank"
              rel="noreferrer"
            >
              Preview certificate <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
        </article>

        <div className="certification-grid">
          {others.map((certification, index) => {
            return (
              <article className="certification-card" key={certification.title}>
                <div className="certification-card-top">
                  <span className="certification-index">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                  <CertificationLogo certification={certification} />
                </div>
                <h3>{certification.title}</h3>
                <p>{certification.issuer}</p>
                {certification.link && (
                  <a
                    className="certification-preview-button"
                    href={certification.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Preview certificate <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

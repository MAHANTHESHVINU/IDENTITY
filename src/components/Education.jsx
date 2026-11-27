import {
  Atom,
  BookOpen,
  Calculator,
  Dna,
  FlaskConical,
  Globe,
  Pencil,
  Sigma,
} from "lucide-react";

const education = [
  {
    level: "UNDERGRADUATE",
    program: "Bachelor of Engineering · AIML",
    institution: "HKBK College of Engineering",
    location: "Bangalore · Affiliated with VTU, Belagavi",
    dates: "2023–2027",
    result: "8.7 CGPA",
    current: true,
  },
  {
    level: "PRE-UNIVERSITY",
    program: "PCMB",
    institution: "Vidya Jyothi PU College",
    location: "Kolar",
    dates: "2020–2022",
    result: "84.5%",
  },
  {
    level: "SECONDARY SCHOOL",
    program: "SSLC · Karnataka State Board",
    institution: "Chinmaya Grameena Vidyalaya",
    location: "Kolar",
    dates: "2019–2020",
    result: "95.6%",
  },
];

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        <div className="education-header">
          <div>
            <p className="section-label">EDUCATION</p>
            <h2>Learning, step by step.</h2>
          </div>
          <p className="education-intro">
            A foundation in engineering, AI, and machine learning, built over
            time.
          </p>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <article
              className={`education-card education-card-${index + 1}${item.current ? " current" : ""}`}
              key={item.level}
            >
              {index === 0 && (
                <div className="education-visual engineering-visual" aria-hidden="true">
                  <span className="gear gear-outer" />
                  <span className="gear gear-inner" />
                  <span className="gear-core" />
                </div>
              )}
              {index === 1 && (
                <div className="education-visual pcmb-visual" aria-hidden="true">
                  <span className="pcmb-tile physics-tile">
                    <Atom size={23} strokeWidth={1.6} />
                    <small>PHYSICS</small>
                  </span>
                  <span className="pcmb-tile chemistry-tile">
                    <FlaskConical size={22} strokeWidth={1.6} />
                    <small>CHEMISTRY</small>
                  </span>
                  <span className="pcmb-tile maths-tile">
                    <Sigma size={23} strokeWidth={1.7} />
                    <small>MATHEMATICS</small>
                  </span>
                  <span className="pcmb-tile biology-tile">
                    <Dna size={23} strokeWidth={1.6} />
                    <small>BIOLOGY</small>
                  </span>
                </div>
              )}
              {index === 2 && (
                <div className="education-visual school-tools-visual" aria-hidden="true">
                  <span><BookOpen size={22} strokeWidth={1.6} /></span>
                  <span><Calculator size={21} strokeWidth={1.6} /></span>
                  <span><Pencil size={21} strokeWidth={1.6} /></span>
                  <span><Globe size={22} strokeWidth={1.6} /></span>
                </div>
              )}
              <div className="education-track" aria-hidden="true">
                <span className="education-index">0{index + 1}</span>
                {index < education.length - 1 && (
                  <span className="education-connector" />
                )}
              </div>
              <div className="education-main">
                <p className="education-level">{item.level}</p>
                <h3>{item.program}</h3>
                <p className="education-institution">{item.institution}</p>
                <p className="education-location">{item.location}</p>
              </div>
              <div className="education-meta">
                <span className="education-dates">
                  <span className="education-meta-label">DURATION</span>
                  {item.dates}
                </span>
                <span className="education-result">
                  <span className="education-meta-label">RESULT</span>
                  {item.result}
                </span>
                {item.current && (
                  <span className="education-status">IN PROGRESS</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

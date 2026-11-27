import { ArrowUpRight, CalendarDays, MapPin, Trophy, Users } from "lucide-react";

const hackathons = [
  {
    title: "HackerRank Orchestrate",
    date: "OCT 2026",
    location: "Bengaluru",
    mark: "01",
    visual: "orchestrate",
    logo: "https://pages.hackerrank.com/hs-fs/hubfs/HR_Logo_Black-Green-Assets.png?height=456&name=HR_Logo_Black-Green-Assets.png&width=2000",
  },
  {
    title: "Astrava Hackathon",
    date: "2025",
    location: "Dr. AIT · Bengaluru",
    mark: "02",
    visual: "astrava",
    logo: "https://www.astrava.tech/logo.png",
  },
  {
    title: "Nexora Hackathon",
    date: "2025",
    location: "HKBK College of Engineering · Bengaluru",
    mark: "03",
    visual: "nexora",
  },
];

export default function Activities() {
  return (
    <section id="activities" className="section activities-section">
      <div className="container">
        <div className="activities-header">
          <div>
            <p className="section-label">HACKATHONS &amp; LEADERSHIP</p>
            <h2>Building together.</h2>
          </div>
          <p className="activities-intro">
            Learning through collaborative challenges and helping bring campus events to life.
          </p>
        </div>

        <div className="activity-columns">
          <div className="hackathon-column">
            <div className="activity-subhead">
              <Trophy size={17} aria-hidden="true" />
              <h3>Hackathon participation</h3>
            </div>
            <div className="hackathon-grid">
              {hackathons.map((item) => (
                <article className={`hackathon-card ${item.visual}`} key={item.title}>
                  <div className="hackathon-card-top">
                    <span>{item.mark}</span>
                    <span className="activity-type">PARTICIPANT</span>
                  </div>
                  <div className="hackathon-brand" aria-label={`${item.title} branding`}>
                    {item.logo ? (
                      <img src={item.logo} alt={`${item.title} logo`} loading="lazy" />
                    ) : (
                      <span className="nexora-wordmark">
                        <b>N</b><span>NEXORA</span>
                      </span>
                    )}
                  </div>
                  <h4>{item.title}</h4>
                  <div className="activity-meta">
                    <span><CalendarDays size={13} aria-hidden="true" />{item.date}</span>
                    {item.location && (
                      <span><MapPin size={13} aria-hidden="true" />{item.location}</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <article className="organizer-card">
            <div className="organizer-icon"><Users size={21} aria-hidden="true" /></div>
            <span className="activity-type">EVENT ORGANIZED</span>
            <p className="organizer-year">2026</p>
            <h3>ISTE Techsium</h3>
            <p className="organizer-role">AIML Department Office Bearer</p>
            <span className="organizer-location"><MapPin size={14} aria-hidden="true" />HKBK College of Engineering</span>
            <ArrowUpRight className="organizer-arrow" size={20} aria-hidden="true" />
          </article>
        </div>
      </div>
    </section>
  );
}

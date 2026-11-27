import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import LiveClock from "./LiveClock";

export default function Navbar() {
  return (
    <header className="navbar container">
      <a className="logo" href="#top" aria-label="Vinu home">
        <span className="logo-brand">
          <span className="logo-name">VINUMAHANTHESH G</span>
          <LiveClock />
        </span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#activities">Activities</a>
        <a href="#education">Education</a>
        <a href="#certifications">Certifications</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
        <a
          className="resume-download"
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          download="Vinumahanthesh-G-Resume.pdf"
        >
          <ArrowDownToLine size={13} aria-hidden="true" />
          Resume
        </a>
      </nav>
      <a
        className="resume-link"
        href="mailto:office.mahanthesh@gmail.com?subject=Resume%20request"
      >
        <span>Let's talk</span>
        <span className="resume-icon">
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
      </a>
    </header>
  );
}

import { ArrowDown, ArrowUpRight } from "lucide-react";
export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-status">
            <span className="availability-dot" />
            BUILDING AT THE INTERSECTION OF
          </span>
          <span className="eyebrow-fields" aria-label="AI, data, and software">
            <span>AI</span>
            <span>DATA</span>
            <span>SOFTWARE</span>
          </span>
        </p>
        <h1>
          Building useful things with <span>data &amp; code.</span>
        </h1>
        <p className="hero-description">
          AI &amp; ML Engineering student with strong programming, data
          analysis, automation, and software development skills. Experienced in
          developing data-driven applications, visualization dashboards, and
          machine learning solutions. Passionate about solving engineering
          problems through analytics, automation, and artificial intelligence.
        </p>
        <div className="hero-actions">
          <a className="button-primary" href="#work">
            <span>Explore my work</span>
            <span className="button-icon">
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </a>
          <a className="text-link" href="#education">
            <span>My education</span>
            <span className="button-icon">
              <ArrowDown size={15} aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>

      <figure className="hero-portrait">
        <img src={`${import.meta.env.BASE_URL}vinu.jpg`} alt="Portrait of Vinu" />
        <figcaption>Mr. Vinumahanthesh G</figcaption>
      </figure>
    </section>
  );
}

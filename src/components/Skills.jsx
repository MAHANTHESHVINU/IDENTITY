import {
  BarChart3,
  Brain,
  Code2,
  Database,
  Globe2,
  Network,
  UsersRound,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    category: "Programming Languages",
    Icon: Code2,
    skills: ["Python", "C", "Java", "JavaScript"],
  },
  {
    category: "AI & ML",
    Icon: Brain,
    skills: [
      "Machine learning",
      "Artificial intelligence",
      "Generative AI",
      "Predictive analytics",
    ],
  },
  {
    category: "Databases",
    Icon: Database,
    skills: ["MySQL", "MongoDB", "SQL", "DBMS"],
  },
  {
    category: "Developer Tools",
    Icon: Wrench,
    skills: ["Git", "GitHub", "CLI", "VS Code"],
  },
  {
    category: "Data Science & Analytics",
    Icon: BarChart3,
    skills: [
      "Data analytics (R)",
      "Power BI",
      "Tableau",
      "Data visualization",
      "Microsoft Excel",
      "Pandas",
      "NumPy",
      "Critical thinking",
    ],
  },
  {
    category: "Computer Science",
    Icon: Network,
    skills: [
      "Data structures",
      "Algorithms",
      "Object-oriented programming",
      "Cloud computing",
      "Distributed systems",
      "Oracle Cloud Infrastructure",
      "Cybersecurity fundamentals",
      "Debugging",
      "Software engineering",
      "SDLC",
      "Agile methodology",
      "Computer networks",
    ],
  },
  {
    category: "Soft Skills",
    Icon: UsersRound,
    skills: [
      "Problem solving",
      "Communication",
      "Quick adaptability",
      "Leadership",
      "Team collaboration",
    ],
  },
  {
    category: "Web Technologies",
    Icon: Globe2,
    skills: ["HTML5", "CSS3", "JavaScript", "REST APIs"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <p className="section-label">WHAT I BRING</p>
        <div className="skills-layout">
          <h2>Curiosity, backed by practical skills.</h2>
          <div className="skill-categories">
            {skillGroups.map(({ Icon, ...group }, index) => (
              <article className="skill-category" key={group.category}>
                <span className="skill-category-watermark" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="skill-category-heading">
                  <span className="skill-category-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="skill-category-icon-wrap" aria-hidden="true">
                    <Icon className="skill-category-icon" />
                  </span>
                  <h3>{group.category}</h3>
                </div>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

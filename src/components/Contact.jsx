import { ArrowUpRight, Mail, Phone } from "lucide-react";

function LinkedInMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7 20.45H3.67V9H7v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function GitHubMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.82 2.8 1.29 3.49.99.11-.78.42-1.29.76-1.59-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12.01 12.01 0 0 0 12 .5Z" />
    </svg>
  );
}

const contactLinks = [
  {
    label: "Email",
    href: "mailto:office.mahanthesh@gmail.com",
    value: "office.mahanthesh@gmail.com",
    Icon: Mail,
  },
  {
    label: "Phone",
    href: "tel:+918951252766",
    value: "+91 8951252766",
    Icon: Phone,
  },
  {
    label: "LinkedIn profile",
    href: "https://www.linkedin.com/in/mahantheshvinu",
    value: "linkedin.com/in/mahantheshvinu",
    Icon: LinkedInMark,
    external: true,
  },
  {
    label: "GitHub profile",
    href: "https://github.com/MAHANTHESHVINU",
    value: "github.com/MAHANTHESHVINU",
    Icon: GitHubMark,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <p className="section-label">HAVE SOMETHING IN MIND?</p>
        <h2>
          Let's make it
          <br />
          <span>meaningful.</span>
        </h2>
        <div className="contact-bottom">
          <p>
            I'm always happy to talk about ideas, collaborations, or
            opportunities. Drop me a line and let's start a conversation.
          </p>
          <div className="contact-details">
            {contactLinks.map(({ label, href, value, Icon, external }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <span className="contact-icon">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <span>{value}</span>
              </a>
            ))}
          </div>
          <a
            className="button-primary"
            href="mailto:office.mahanthesh@gmail.com"
          >
            <Mail size={16} aria-hidden="true" />
            Say hello
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

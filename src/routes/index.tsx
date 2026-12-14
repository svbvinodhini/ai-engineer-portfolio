import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import portrait from "@/assets/profile-gold-cream.jpeg.asset.json";
import { contactSubmissionSchema, type ContactSubmissionInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/")({
  component: PortfolioPage,
  head: () => ({
    meta: [
      { title: "Vinodhini S — Aspiring AI/ML Engineer" },
      {
        name: "description",
        content:
          "A portfolio of Vinodhini S, an aspiring AI/ML engineer exploring thoughtful, practical ways to build with data and machine learning.",
      },
      { property: "og:title", content: "Vinodhini S — Aspiring AI/ML Engineer" },
      {
        property: "og:description",
        content:
          "A portfolio of Vinodhini S, an aspiring AI/ML engineer exploring thoughtful, practical ways to build with data and machine learning.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const skills = [
  "Python",
  "SQL",
  "Java",
  "NumPy",
  "Pandas",
  "Scikit-learn",
  "Matplotlib",
  "Git",
  "GitHub",
  "Streamlit",
];

const projects = [
  {
    number: "01",
    name: "AI Career Assistant",
    kind: "AI · Career tools",
    summary: "A thoughtful companion for the next step in your career.",
    details:
      "Explores resume analysis, job matching, and career guidance in one approachable experience.",
    icon: Sparkles,
    accent: "violet",
  },
  {
    number: "02",
    name: "House Price Prediction",
    kind: "Machine learning · Prediction",
    summary: "Turning property details into a clearer picture of value.",
    details:
      "A house-price prediction project. Add your dataset, approach, evaluation, and verified results here.",
    icon: Code2,
    accent: "blue",
  },
  {
    number: "03",
    name: "Your next project",
    kind: "Editable project placeholder",
    summary: "A space for the next idea you bring to life.",
    details:
      "Replace this project name, description, tools, and links with a project you want recruiters to explore.",
    icon: BookOpen,
    accent: "pink",
  },
];

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;

function PortfolioPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [formValues, setFormValues] = useState<ContactSubmissionInput>({
    name: "",
    email: "",
    message: "",
    trap: "",
  });
  const [formFeedback, setFormFeedback] = useState<{ kind: "success" | "error"; text: string } | null>(
    null,
  );
  const [clientError, setClientError] = useState("");
  const serverSubmit = useServerFn(submitContact);
  const contactMutation = useMutation({
    mutationFn: (data: ContactSubmissionInput) => serverSubmit({ data }),
    onSuccess: (result) => {
      if (!result.ok) {
        setFormFeedback({ kind: "error", text: result.message });
        return;
      }

      setFormFeedback({
        kind: "success",
        text: result.notificationSent
          ? "Thanks — your message is on its way."
          : "Thanks — your message was saved, but its email notification could not be sent.",
      });
      setFormValues({ name: "", email: "", message: "", trap: "" });
      setClientError("");
    },
    onError: () => {
      setFormFeedback({
        kind: "error",
        text: "Something went wrong while sending your message. Please try again.",
      });
    },
  });

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -64px 0px", threshold: 0.08 },
    );

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormFeedback(null);
    setClientError("");
    const validation = contactSubmissionSchema.safeParse(formValues);

    if (!validation.success) {
      setClientError(validation.error.issues[0]?.message ?? "Please check your details and try again.");
      return;
    }

    contactMutation.mutate(validation.data);
  }

  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Vinodhini S, home">
            <span className="wordmark-initial">V</span>
            <span>VINODHINI S</span>
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contact">
            Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>

        <nav
          className={`mobile-nav${menuOpen ? " mobile-nav-open" : ""}`}
          id="mobile-navigation"
          aria-label="Mobile navigation"
          aria-hidden={!menuOpen}
        >
          {navItems.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} tabIndex={menuOpen ? 0 : -1}>
              {label} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </header>

      <main id="main-content">
        <section className="hero-section page-wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy" data-reveal>
            <div className="eyebrow hero-eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>AI / ML ENGINEER · OPEN TO OPPORTUNITIES</span>
            </div>

            <p className="hero-intro">Hello, I’m Vinodhini.</p>
            <h1 id="hero-title">
              Building
              <br />
              <span className="gradient-text">intelligence.</span>
              <br />
              Creating impact.
            </h1>
            <p className="hero-description">
              Aspiring AI/ML Engineer curious about the space where thoughtful technology meets
              real-world needs.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="button button-quiet" href="/resume-outline.txt" download="Vinodhini-S-Resume-Outline.txt">
                <Download size={16} aria-hidden="true" /> Download resume
              </a>
            </div>

            <div className="social-links" aria-label="Profile links">
              <a
                href="https://github.com/your-username"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile placeholder; replace with your profile URL"
              >
                <Github size={16} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <span className="social-divider" aria-hidden="true" />
              <a
                href="https://www.linkedin.com/in/your-profile"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile placeholder; replace with your profile URL"
              >
                <Linkedin size={16} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-visual" data-reveal>
            <div className="portrait-glow" aria-hidden="true" />
            <div className="portrait-frame">
              <img
                className="portrait-image"
                src={portrait.url}
                alt="Vinodhini S wearing a traditional gold-and-cream saree"
                width="900"
                height="1600"
                fetchPriority="high"
              />
              <div className="portrait-label">
                <span className="portrait-label-icon"><Sparkles size={14} aria-hidden="true" /></span>
                <span>Curious by nature. Builder by choice.</span>
              </div>
            </div>
            <div className="floating-note floating-note-top">
              <span className="note-sparkle"><Sparkles size={15} aria-hidden="true" /></span>
              <span>Learning in public</span>
            </div>
            <div className="floating-note floating-note-bottom">
              <span className="note-initial">VS</span>
              <span>Ideas → impact</span>
            </div>
          </div>

          <a className="scroll-hint" href="#about" aria-label="Scroll to about">
            <ArrowDown size={14} aria-hidden="true" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section className="section-block about-section page-wrap" id="about" aria-labelledby="about-title">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Curiosity, with a purpose." id="about-title" />
          <div className="about-grid" data-reveal>
            <p className="about-lead">
              I’m interested in making intelligent systems feel useful, understandable, and human.
            </p>
            <div className="about-body">
              <p>
                My curiosity lives at the intersection of artificial intelligence, machine learning,
                and innovation. I enjoy exploring how data can help us ask better questions and solve
                problems that matter beyond the screen.
              </p>
              <p>
                I’m growing my foundations one project at a time — learning by building, staying open
                to new ideas, and looking for meaningful ways to create impact.
              </p>
              <a className="text-link" href="#contact">
                A little more about my journey <ArrowRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="section-block skills-section page-wrap" id="skills" aria-labelledby="skills-title">
          <SectionHeading number="02" eyebrow="MY TOOLKIT" title="Tools for turning ideas into models." id="skills-title" />
          <div className="skills-panel" data-reveal>
            <div className="skills-intro">
              <div className="skills-orb" aria-hidden="true"><Code2 size={22} /></div>
              <div>
                <h3>A growing foundation</h3>
                <p>Languages, data tools, and workflows I’m exploring and using.</p>
              </div>
            </div>
            <ul className="skill-list" aria-label="Technical skills">
              {skills.map((skill, index) => (
                <li className="skill-pill" key={skill} style={{ "--skill-index": index } as React.CSSProperties}>
                  <span className="skill-dot" aria-hidden="true" />{skill}
                </li>
              ))}
            </ul>
            <div className="skills-footnote">
              <span className="footnote-line" aria-hidden="true" />
              <span>Always learning. Always building.</span>
            </div>
          </div>
        </section>

        <section className="section-block projects-section page-wrap" id="projects" aria-labelledby="projects-title">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title="Small steps. Meaningful ideas." id="projects-title" />
          <div className="projects-grid">
            {projects.map((project) => {
              const ProjectIcon = project.icon;
              const expanded = expandedProject === project.name;
              return (
                <article className={`project-card project-${project.accent}`} key={project.number} data-reveal>
                  <div className="project-art" aria-hidden="true">
                    <div className="project-art-grid" />
                    <div className="project-art-ring project-art-ring-outer" />
                    <div className="project-art-ring project-art-ring-inner" />
                    <div className="project-art-orb"><ProjectIcon size={28} strokeWidth={1.5} /></div>
                    <span className="project-number">{project.number}</span>
                    <span className="project-art-caption">{project.kind}</span>
                  </div>
                  <div className="project-content">
                    <div className="project-title-row">
                      <h3>{project.name}</h3>
                      <span className="project-arrow" aria-hidden="true"><ArrowUpRight size={17} /></span>
                    </div>
                    <p className="project-summary">{project.summary}</p>
                    {expanded && <p className="project-details">{project.details}</p>}
                    <button
                      className="project-toggle"
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setExpandedProject(expanded ? null : project.name)}
                    >
                      {expanded ? "Show less" : "Explore project"}
                      <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="projects-note"><Sparkles size={14} aria-hidden="true" /> Project details can grow as the work does.</p>
        </section>

        <section className="section-block experience-section page-wrap" id="experience" aria-labelledby="experience-title">
          <SectionHeading number="04" eyebrow="WHERE I’VE BEEN LEARNING" title="Experience, in progress." id="experience-title" />
          <div className="experience-card" data-reveal>
            <div className="experience-marker"><BriefcaseBusiness size={19} aria-hidden="true" /></div>
            <div className="experience-main">
              <div className="experience-topline">
                <div>
                  <p className="experience-kicker">INTERNSHIP</p>
                  <h3>Maincrafts</h3>
                </div>
                <span className="date-placeholder">Dates to add</span>
              </div>
              <p className="experience-role">AI / ML Intern</p>
              <div className="experience-divider" />
              <ul className="contribution-list">
                <li><span><Check size={13} aria-hidden="true" /></span>Add verified project contributions and responsibilities.</li>
                <li><span><Check size={13} aria-hidden="true" /></span>Add tools used and outcomes you can confidently share.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section-block highlights-section page-wrap" id="highlights" aria-labelledby="highlights-title">
          <SectionHeading number="05" eyebrow="THE JOURNEY SO FAR" title="Rooted in learning. Ready to grow." id="highlights-title" />
          <div className="highlights-grid" data-reveal>
            <HighlightCard icon={<BookOpen size={19} />} label="EDUCATION" title="Academic background" text="Add your institution, program, and dates." />
            <HighlightCard icon={<Award size={19} />} label="CERTIFICATIONS" title="Learning milestones" text="Add certifications and completion dates." />
            <HighlightCard icon={<Sparkles size={19} />} label="ROTARACT" title="Leadership & service" text="Add your role, chapter, and verified contributions." />
          </div>
        </section>

        <section className="contact-section page-wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact-glow" aria-hidden="true" />
          <div className="contact-heading" data-reveal>
            <p className="section-eyebrow"><span>06</span><i /> OPEN TO GOOD CONVERSATIONS</p>
            <h2 id="contact-title">Have an idea in mind?<br /><span className="gradient-text">Let’s make it matter.</span></h2>
            <p className="contact-copy">I’d love to hear about opportunities, collaborations, or a problem worth exploring.</p>
            <a className="contact-email" href="mailto:your.email@example.com">
              <Mail size={17} aria-hidden="true" /> your.email@example.com <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <div className="contact-socials">
              <a href="https://github.com/your-username" target="_blank" rel="noreferrer">
                <Github size={16} aria-hidden="true" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/your-profile" target="_blank" rel="noreferrer">
                <Linkedin size={16} aria-hidden="true" /> LinkedIn
              </a>
              <a href="/resume-outline.txt" download="Vinodhini-S-Resume-Outline.txt">
                <Download size={16} aria-hidden="true" /> Resume
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleContactSubmit} noValidate data-reveal>
            <div className="form-heading">
              <span className="form-icon"><Send size={17} aria-hidden="true" /></span>
              <div>
                <h3>Send a message</h3>
                <p>I’ll be glad to hear from you.</p>
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="contact-name">Your name</label>
              <input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                placeholder="How should I address you?"
                value={formValues.name}
                onChange={(event) => setFormValues((values) => ({ ...values, name: event.target.value }))}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                placeholder="you@example.com"
                value={formValues.email}
                onChange={(event) => setFormValues((values) => ({ ...values, email: event.target.value }))}
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-message">Your message</label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                maxLength={2000}
                placeholder="Tell me a little about what’s on your mind..."
                value={formValues.message}
                onChange={(event) => setFormValues((values) => ({ ...values, message: event.target.value }))}
                required
              />
              <span className="character-count">{formValues.message.length}/2000</span>
            </div>
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formValues.trap}
                onChange={(event) => setFormValues((values) => ({ ...values, trap: event.target.value }))}
              />
            </div>
            {(clientError || formFeedback?.kind === "error") && (
              <p className="form-feedback form-error" role="alert">{clientError || formFeedback?.text}</p>
            )}
            {formFeedback?.kind === "success" && (
              <p className="form-feedback form-success" role="status">{formFeedback.text}</p>
            )}
            <button className="button button-primary form-submit" type="submit" disabled={contactMutation.isPending}>
              {contactMutation.isPending ? "Sending…" : "Send message"}
              <Send size={15} aria-hidden="true" />
            </button>
            <p className="form-privacy">Your message is stored privately and only visible to the portfolio owner.</p>
          </form>
        </section>
      </main>

      <footer className="site-footer page-wrap">
        <a className="wordmark footer-wordmark" href="#top" aria-label="Back to top">
          <span className="wordmark-initial">V</span><span>VINODHINI S</span>
        </a>
        <p>Thoughtful technology. A little more impact.</p>
        <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={14} aria-hidden="true" /></a>
        <span className="footer-copyright">© {new Date().getFullYear()} Vinodhini S</span>
      </footer>
    </div>
  );
}

function SectionHeading({ number, eyebrow, title, id }: { number: string; eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-eyebrow"><span>{number}</span><i />{eyebrow}</p>
      <h2 id={id}>{title}</h2>
    </div>
  );
}

function HighlightCard({ icon, label, title, text }: { icon: React.ReactNode; label: string; title: string; text: string }) {
  return (
    <article className="highlight-card">
      <div className="highlight-icon" aria-hidden="true">{icon}</div>
      <p className="highlight-label">{label}</p>
      <h3>{title}</h3>
      <p className="highlight-copy">{text}</p>
    </article>
  );
}

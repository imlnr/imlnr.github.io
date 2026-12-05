import { StaticImage } from "@/components/StaticImage";
import {
  certifications,
  dateLabel,
  education,
  experience,
  personal,
  projects,
  services,
  site,
} from "@/lib/content";
import { HeroScene } from "@/components/HeroScene";
import { ProjectVisual } from "@/components/ProjectVisual";
import { ProjectDetails } from "@/components/ProjectDetails";
import { ProjectStack } from "@/components/ProjectStack";
import { Expertise } from "@/components/Expertise";
import { Contact } from "@/components/Contact";
import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { WorkProcess } from "@/components/WorkProcess";
import { ResumeLink } from "@/components/ResumeLink";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const currentRole = experience.find((item) => !item.endDate);
  const firstYear = experience
    .map((item) => item.startDate.slice(0, 4))
    .sort()[0];
  const featured = projects.filter((project) => project.featured);
  const archived = projects.filter((project) => !project.featured);
  return (
    <main id="main" tabIndex={-1}>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-eyebrow">
            <span className="status-dot" />
            {personal.hero.eyebrow}
          </div>
          <p className="hero-name">{personal.displayName}</p>
          <h1 id="hero-title">
            {personal.hero.headline.map((line, index) => (
              <span key={line} className={index === 1 ? "gradient-text" : ""}>
                {line}
              </span>
            ))}
          </h1>
          <p className="hero-description">{personal.hero.description}</p>
          <div className="professional-summary">
            {currentRole && (
              <span>
                {currentRole.role} · {currentRole.company}
              </span>
            )}
            {firstYear && (
              <span>Professional experience since {firstYear}</span>
            )}
          </div>
          {(personal.opportunities.availability ||
            personal.opportunities.workArrangements.length > 0) && (
            <p className="opportunity-summary">
              {[
                personal.opportunities.availability,
                ...personal.opportunities.workArrangements,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
          <div className="hero-actions">
            <a className="button button-primary" href="#work">
              {personal.hero.primaryAction}
            </a>
            <a className="button button-text" href="#contact">
              {personal.hero.secondaryAction}
              <Icon name="mail" size={17} />
            </a>
          </div>
          <div className="hero-socials">
            {personal.socials.map((social) => (
              <a
                href={social.url}
                key={social.label}
                target="_blank"
                rel="noreferrer"
              >
                <Icon name={social.icon} size={17} />
                {social.label}
              </a>
            ))}
            <ResumeLink>
              <Icon name="download" size={17} />
              {personal.resumeLabel}
            </ResumeLink>
          </div>
        </div>
        <HeroScene />
        <div className="hero-baseline">
          <span className="mono">
            <span className="scroll-mark" /> SCROLL TO EXPLORE
          </span>
          <div>
            {personal.hero.technologies.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <span className="mono hero-coordinate">01 / PORTFOLIO</span>
        </div>
      </section>

      <section
        id="work"
        className="section shell work-section"
        aria-label="Selected work"
        tabIndex={-1}
      >
        <SectionHeading content={site.sections.work} number="01" />
        <ProjectStack>
          {featured.map((project) => (
            <article
              id={`project-${project.slug}`}
              className={`project-card project-${project.visual}`}
              data-reveal
              key={project.id}
            >
              <div className="project-info" data-enter="first">
                <div className="project-identity">
                  <span className="eyebrow">{project.category}</span>
                  <h3>{project.title}</h3>
                  <span className="project-kind">{project.kind}</span>
                  <span className="project-role">{project.role}</span>
                </div>
                <div className="project-summary">
                  <p>{project.description}</p>
                  {project.resultSummary && (
                    <p className="project-result">
                      <strong>Built:</strong> {project.resultSummary}
                    </p>
                  )}
                  <div className="tech-list">
                    {project.technologies.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  {project.links.length > 0 && (
                    <div className="project-actions">
                      {project.links.map((link) => (
                        <a
                          className="text-link"
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <div className="project-art" data-enter="second">
                <ProjectVisual project={project} />
              </div>
              <ProjectDetails project={project} />
            </article>
          ))}
        </ProjectStack>
        {archived.length > 0 && (
          <details className="project-archive" data-reveal>
            <summary>
              <div>
                <h3>
                  {site.sections.archive.title}
                  <span className="archive-count">
                    {String(archived.length).padStart(2, "0")}
                  </span>
                </h3>
                <p>{site.sections.archive.description}</p>
              </div>
              <span className="archive-expand">
                <Icon name="plus" />
              </span>
            </summary>
            <div className="archive-grid">
              {archived.map((project) => (
                <article
                  id={`project-${project.slug}`}
                  className="archive-card"
                  key={project.id}
                >
                  {project.image && (
                    <div className="archive-image">
                      <StaticImage
                        src={project.image}
                        alt={project.imageAlt ?? project.title}
                        width={600}
                        height={360}
                        sizes="(max-width: 600px) 90vw, 45vw"
                      />
                    </div>
                  )}
                  <div>
                    <span className="eyebrow">{project.category}</span>
                    <h4>{project.title}</h4>
                    <p>{project.description}</p>
                  </div>
                  <ProjectDetails project={project} />
                </article>
              ))}
            </div>
          </details>
        )}
      </section>

      <section
        id="expertise"
        className="section shell"
        aria-label="Expertise"
        tabIndex={-1}
      >
        <SectionHeading content={site.sections.expertise} number="02" />
        <Expertise />
      </section>

      <section
        id="experience"
        className="section shell"
        aria-label="Experience"
        tabIndex={-1}
      >
        <SectionHeading content={site.sections.experience} number="03" />
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={item.id} data-reveal>
              <div className="experience-date">
                <span
                  className={`timeline-dot ${index === 0 ? "current" : ""}`}
                />
                <span className="mono">
                  {dateLabel(item.startDate)} — {dateLabel(item.endDate)}
                </span>
                <span>{item.location}</span>
                {!item.endDate && (
                  <span className="current-label">Current role</span>
                )}
              </div>
              <div className="experience-body">
                <h3>{item.role}</h3>
                <div className="company">{item.company}</div>
                <p className="experience-summary">{item.summary}</p>
                <ul>
                  {item.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="tech-list">
                  {item.technologies.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        id="services"
        className="section services-section"
        aria-label="How I can help"
      >
        <div className="shell">
          <SectionHeading content={site.sections.services} number="04" />
          <div className="services-grid">
            {services.map((service, index) => (
              <article key={service.id} className="service-card" data-reveal>
                <div className="service-top">
                  <span className="large-icon">
                    <Icon name={service.icon} size={26} />
                  </span>
                  <span className="mono">0{index + 1}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <ul>
                  {service.deliverables.map((item) => (
                    <li key={item}>
                      <Icon name="check" size={15} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <WorkProcess />

      <section
        id="about"
        className="section shell about-section"
        aria-labelledby="about-title"
        tabIndex={-1}
      >
        <div className="about-portrait" data-reveal>
          <div className="portrait-orbits" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="portrait-frame">
            <StaticImage
              src={personal.portrait}
              alt={personal.displayName}
              width={1054}
              height={1018}
              sizes="(max-width: 760px) 85vw, 400px"
            />
            <div className="portrait-caption">
              <span>{personal.displayName}</span>
              <span>
                <Icon name="pin" size={14} />
                {personal.locationShort}
              </span>
            </div>
          </div>
          <span className="portrait-note mono">
            ALWAYS CURIOUS. ALWAYS BUILDING.
          </span>
        </div>
        <div className="about-content" data-reveal>
          <span className="eyebrow">
            <span className="section-number">06</span>
            {site.sections.about.eyebrow}
          </span>
          <h2 id="about-title">{personal.about.heading}</h2>
          {personal.about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <div className="education">
            <h3>Education & learning</h3>
            {education.map((item) => (
              <div className="education-item" key={item.id}>
                <span className="education-dot" />
                <div>
                  <h4>{item.qualification}</h4>
                  <p>{item.institution}</p>
                  <span className="mono">
                    {dateLabel(item.startDate)} — {dateLabel(item.endDate)}
                  </span>
                </div>
              </div>
            ))}
            {certifications.length > 0 && (
              <ul className="certifications-list" aria-label="Certifications">
                {certifications.map((item) => {
                  const content = (
                    <>
                      <Icon name="shield" size={16} />
                      <span className="certification-title">
                        {item.title}
                        <small>
                          {item.issuer}
                          {item.issuedDate
                            ? ` · ${dateLabel(item.issuedDate)}`
                            : ""}
                        </small>
                      </span>
                    </>
                  );
                  return (
                    <li key={item.id}>
                      {item.url ? (
                        <a
                          className="certification"
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${item.issuer} · Opens in a new tab`}
                          aria-label={`${item.title}, ${item.issuer} (opens in a new tab)`}
                        >
                          {content}
                          <Icon name="external" size={14} />
                        </a>
                      ) : (
                        <span
                          className="certification"
                          title={item.issuer}
                          aria-label={`${item.title}, ${item.issuer}`}
                        >
                          {content}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
}

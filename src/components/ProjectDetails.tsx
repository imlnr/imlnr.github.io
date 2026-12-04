import type { Project } from "@/lib/content";
import { Icon } from "./Icon";

export function ProjectDetails({ project }: { project: Project }) {
  return (
    <details className="project-details" id={`details-${project.slug}`}>
      <summary aria-label={`Project details: ${project.title}`}>
        <span className="details-label">
          <span className="details-closed-label">View project details</span>
          <span className="details-open-label">Close project details</span>
        </span>
        <span className="details-toggle">
          <Icon name="plus" size={18} />
        </span>
      </summary>
      <div className="project-details-content">
        <div className="project-details-role">
          <span className="eyebrow">My contribution</span>
          <p>{project.role}</p>
        </div>
        <div className="project-details-grid">
          <div>
            <h4>The idea</h4>
            <p>{project.overview}</p>
          </div>
          <div>
            <h4>The challenge</h4>
            <p>{project.challenge}</p>
          </div>
        </div>
        {project.contributions.length > 0 && (
          <div>
            <h4>What I worked on</h4>
            <ul className="contribution-list">
              {project.contributions.map((item) => (
                <li key={item}>
                  <Icon name="check" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {project.decisions.length > 0 && (
          <div className="decisions-grid">
            {project.decisions.map((item) => (
              <div key={item.title}>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        )}
        <div className="project-outcome">
          <h4>What came together</h4>
          <p>{project.outcome}</p>
        </div>
        {project.links.length > 0 && (
          <div className="project-resource-links">
            {project.links.map((link) => (
              <a
                className="button button-small"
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
        {project.note && <p className="project-detail-note">{project.note}</p>}
      </div>
    </details>
  );
}

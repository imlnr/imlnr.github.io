import { dateLabel, type Project } from "@/lib/content";
import { Icon } from "./Icon";
import { VideoWalkthrough } from "./VideoWalkthrough";
import { StaticImage } from "./StaticImage";

export function ProjectDetails({ project }: { project: Project }) {
  const video = project.links.find((link) =>
    /https:\/\/(www\.)?(youtu\.be|youtube\.com)\//.test(link.url),
  );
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
          {project.ownership && <p>{project.ownership}</p>}
          {project.team && <p>Team: {project.team}</p>}
          {project.startDate && (
            <p>
              {dateLabel(project.startDate)}
              {project.endDate ? ` — ${dateLabel(project.endDate)}` : ""}
            </p>
          )}
          <a
            className="text-link"
            href={`#details-${project.slug}`}
            aria-label={`Permanent link to ${project.title}`}
          >
            Link to this case study <Icon name="external" size={14} />
          </a>
        </div>
        {!!project.architecture?.length && (
          <figure className="architecture-figure">
            <figcaption>
              How the pieces connect{" "}
              <span>Conceptual overview of the features described here</span>
            </figcaption>
            <ol>
              {project.architecture.map((part) => (
                <li key={part.label}>
                  <strong>{part.label}</strong>
                  <span>{part.detail}</span>
                </li>
              ))}
            </ol>
          </figure>
        )}
        {!!project.media?.length && (
          <div className="project-media">
            {project.media.map((media) => (
              <figure key={media.src}>
                {media.kind === "image" ? (
                  <StaticImage
                    src={media.src}
                    alt={media.alt}
                    width={1200}
                    height={800}
                    sizes="(max-width: 760px) 90vw, 1000px"
                  />
                ) : (
                  <video
                    controls
                    preload="none"
                    aria-label={media.alt}
                    src={media.src}
                  />
                )}
                <figcaption>{media.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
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
        {!!project.metrics?.length && (
          <dl className="project-metrics">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>{metric.label}</dt>
                <dd>{metric.value}</dd>
                {metric.context && <p>{metric.context}</p>}
              </div>
            ))}
          </dl>
        )}
        {!!project.evidence?.length && (
          <div className="project-evidence">
            <h4>Engineering evidence</h4>
            <ul>
              {project.evidence.map((link) => (
                <li key={link.url}>
                  <a
                    className="text-link"
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {link.label} <Icon name="external" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
        {video && <VideoWalkthrough url={video.url} title={project.title} />}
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

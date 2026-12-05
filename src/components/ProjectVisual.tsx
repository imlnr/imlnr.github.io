import { StaticImage } from "./StaticImage";
import { presentation, type Project } from "@/lib/content";
import { Icon } from "./Icon";
import { WorkflowDemo } from "./WorkflowDemo";

function LearningPreview() {
  const copy = presentation.learning;
  const workspace = copy.workspace;
  return (
    <figure className="project-preview learning-preview">
      <div className="learning-composition">
        <div className="learning-workspace preview-layer">
          <div className="preview-toolbar">
            <span className="preview-brand">
              <Icon name="layers" size={17} />
              {workspace.label}
            </span>
            <span className="window-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <div className="learning-workspace-body">
            <span className="preview-label">{copy.eyebrow}</span>
            <h4>{workspace.lesson}</h4>
            <div className="course-heading">
              <Icon name="layers" size={18} />
              <span>{workspace.course}</span>
            </div>
            <div className="course-modules">
              {workspace.modules.map((module, index) => (
                <div
                  key={module}
                  className={index === 1 ? "current-module" : ""}
                >
                  <span className="module-icon">
                    <Icon
                      name={
                        index === 0 ? "check" : index === 1 ? "play" : "layers"
                      }
                      size={14}
                    />
                  </span>
                  <span>{module}</span>
                  <span className="module-line" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="learning-companion">
          <div className="assistant-preview preview-layer">
            <div className="assistant-heading">
              <span className="assistant-spark">
                <Icon name="spark" size={20} />
              </span>
              <span>{workspace.assistantTitle}</span>
            </div>
            <p className="assistant-question">{workspace.assistantPrompt}</p>
            <p className="assistant-answer">{workspace.assistantResponse}</p>
            <div className="assistant-lines" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>
          <div className="access-preview preview-layer">
            <span>
              <Icon name="shield" size={17} />
              {workspace.accessLabel}
            </span>
            <div>
              {workspace.roles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <figcaption className="preview-caption">
        <Icon name="layers" size={13} />
        {copy.caption}
      </figcaption>
    </figure>
  );
}

export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "automation") return <WorkflowDemo />;
  if (project.visual === "learning") return <LearningPreview />;
  if (project.image) {
    const copy = presentation.imagePreview;
    return (
      <figure className="project-preview image-preview">
        <div
          className={`image-composition ${project.preview ? "has-detail" : ""}`}
        >
          <div className="image-overview preview-layer">
            <div className="preview-toolbar">
              <span className="preview-brand">
                <Icon name="code" size={16} />
                {project.title}
              </span>
              <span className="preview-label">{copy.overviewLabel}</span>
            </div>
            <div className="overview-window">
              <StaticImage
                src={project.image}
                alt={project.imageAlt ?? project.title}
                width={1918}
                height={865}
                sizes="(max-width: 760px) 90vw, 740px"
              />
            </div>
          </div>
          {project.preview && (
            <div className="image-detail preview-layer">
              <div
                className={`detail-window detail-${project.preview.detailPosition}`}
              >
                <StaticImage
                  src={project.image}
                  alt={project.preview.detailAlt}
                  width={1918}
                  height={865}
                  sizes="(max-width: 760px) 160vw, 850px"
                />
              </div>
              <div className="image-detail-copy">
                <span className="preview-label">{copy.detailLabel}</span>
                <h4>{project.preview.detailTitle}</h4>
                <p>{project.preview.detailDescription}</p>
              </div>
            </div>
          )}
        </div>
        <figcaption className="preview-caption">
          <span>{project.preview ? copy.caption : copy.overviewLabel}</span>
          <a href={project.image} target="_blank" rel="noreferrer">
            {copy.openLabel}
            <Icon name="expand" size={14} />
          </a>
        </figcaption>
      </figure>
    );
  }
  return (
    <div className="fallback-visual">
      <Icon name="code" size={64} />
      <strong>{project.title}</strong>
    </div>
  );
}

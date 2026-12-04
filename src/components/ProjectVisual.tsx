import Image from "next/image";
import { presentation, type Project } from "@/lib/content";
import { Icon } from "./Icon";
import { WorkflowDemo } from "./WorkflowDemo";

export function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === "automation") return <WorkflowDemo />;
  if (project.visual === "learning")
    return (
      <div className="learning-visual">
        <div className="learning-orb">
          <Icon name="spark" size={42} />
        </div>
        <div className="visual-heading">
          <span className="eyebrow">{presentation.learning.eyebrow}</span>
          <h4>{presentation.learning.title}</h4>
        </div>
        <div className="learning-features">
          {presentation.learning.features.map((item) => (
            <div key={item.label}>
              <span className="feature-icon">
                <Icon name={item.icon} />
              </span>
              <div>
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
              <span className="feature-check">
                <Icon name="check" size={15} />
              </span>
            </div>
          ))}
        </div>
        <p className="visual-caption">{presentation.learning.caption}</p>
      </div>
    );
  if (project.image)
    return (
      <div className="screenshot-visual">
        <div className="browser-frame">
          <div className="browser-bar">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>{project.title}</span>
            <Icon name="shield" size={13} />
          </div>
          <div className="project-screenshot">
            <Image
              src={project.image}
              alt={project.imageAlt ?? project.title}
              width={1200}
              height={720}
              sizes="(max-width: 760px) 90vw, 640px"
            />
          </div>
        </div>
        <span className="screenshot-label mono">{project.category}</span>
      </div>
    );
  return (
    <div className="fallback-visual">
      <Icon name="code" size={64} />
      <strong>{project.title}</strong>
    </div>
  );
}

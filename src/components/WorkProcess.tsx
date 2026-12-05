import { process } from "@/lib/content";
import { Icon } from "./Icon";
import { SectionHeading } from "./SectionHeading";

export function WorkProcess() {
  if (!process.items.length) return null;

  return (
    <section
      id="process"
      tabIndex={-1}
      className="section shell process-section"
      aria-label="How I work"
    >
      <SectionHeading content={process} number="05" />
      <div className="process-panels" data-reveal>
        {process.items.map((step, index) => (
          <details
            className="process-panel"
            name="work-process"
            key={step.id}
            open={index === 0}
          >
            <summary>
              <span className="process-icon">
                <Icon name={step.icon} size={22} />
              </span>
              <h3>{step.label}</h3>
              <span className="process-toggle">
                <Icon name="plus" size={18} />
              </span>
            </summary>
            <div className="process-body">
              <div className="process-diagram" aria-hidden="true">
                {step.diagram.map((label, i) => (
                  <div className="process-node" key={label}>
                    <Icon
                      name={
                        i === 0 ? step.icon : i === 1 ? "workflow" : "check"
                      }
                      size={24}
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
              <h4>{step.headline}</h4>
              <p>{step.description}</p>
              {step.example && (
                <p className="process-example">
                  {step.example.text}{" "}
                  <a className="text-link" href={step.example.href}>
                    {step.example.label}
                  </a>
                </p>
              )}
              <ul>
                {step.deliverables.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={15} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

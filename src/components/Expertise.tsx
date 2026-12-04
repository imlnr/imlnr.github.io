"use client";

import { useState } from "react";
import { skills } from "@/lib/content";
import { Icon } from "./Icon";

export function Expertise() {
  const [activeId, setActiveId] = useState(skills[0]?.id);
  const active =
    skills.find((category) => category.id === activeId) ?? skills[0];
  if (!active) return null;
  return (
    <div className="expertise-panel" data-category={active.id} data-reveal>
      <div
        className="expertise-tabs"
        role="group"
        aria-label="Explore areas of expertise"
      >
        {skills.map((category, index) => (
          <button
            key={category.id}
            type="button"
            aria-pressed={active.id === category.id}
            aria-controls="expertise-content"
            onClick={() => setActiveId(category.id)}
          >
            <span className="mono tab-index">0{index + 1}</span>
            <Icon name={category.icon} />
            <span>{category.label}</span>
            <span className="tab-dot" />
          </button>
        ))}
      </div>
      <div
        id="expertise-content"
        className="expertise-content"
        aria-live="polite"
        aria-atomic="true"
      >
        <div key={active.id} className="expertise-enter">
          <span className="large-icon">
            <Icon name={active.icon} size={30} />
          </span>
          <h3>{active.headline}</h3>
          <p>{active.description}</p>
          <div className="tech-list">
            {active.technologies.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="expertise-example">
            <span className="mono">IN PRACTICE</span>
            <p>{active.example}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

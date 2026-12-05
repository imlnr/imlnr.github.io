"use client";

import { useRef, useState } from "react";
import { footer, presentation, skills } from "@/lib/content";
import { Icon } from "./Icon";
import { usePreferences } from "./Preferences";
import { RainbowRibbon } from "./RainbowRibbon";

export function HeroScene() {
  const categories = skills.slice(0, 3);
  const [active, setActive] = useState(categories[0]?.id);
  const stage = useRef<HTMLDivElement>(null);
  const { motion } = usePreferences();
  const copy = presentation.hero;
  return (
    <div className="hero-art" data-rainbow-stage>
      <div className="hero-scene-viewport" aria-hidden="true">
        <div className="hero-scene-visual">
          {footer.rainbowEnabled && <RainbowRibbon className="hero-rainbow" />}
          <div className="scene-topline">
            <span className="tiny-cross">+</span>
            <span>{copy.label}</span>
            <span className="tiny-cross">+</span>
          </div>
          <div
            className="scene"
            ref={stage}
            onPointerMove={(event) => {
              if (!motion || event.pointerType !== "mouse") return;
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty(
                "--tilt-x",
                `${(event.clientY - rect.top - rect.height / 2) / -60}deg`,
              );
              event.currentTarget.style.setProperty(
                "--tilt-y",
                `${(event.clientX - rect.left - rect.width / 2) / 65}deg`,
              );
            }}
            onPointerLeave={() => {
              stage.current?.style.setProperty("--tilt-x", "0deg");
              stage.current?.style.setProperty("--tilt-y", "0deg");
            }}
          >
            <div className="scene-orbit orbit-one" />
            <div className="scene-orbit orbit-two" />
            <div className="scene-stack">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className={`scene-panel scene-panel-${index} ${active === category.id ? "is-active" : ""}`}
                >
                  <div className="panel-top">
                    <div className="window-dots">
                      <i />
                      <i />
                      <i />
                    </div>
                    <span>{category.sceneTitle.toLowerCase()}.layer</span>
                    <Icon name={category.icon} size={15} />
                  </div>
                  {index === 0 ? (
                    <div className="interface-demo">
                      <div className="mini-sidebar">
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="mini-main">
                        <span className="mini-eyebrow">
                          BUILD SOMETHING GOOD
                        </span>
                        <strong>{copy.interfaceTitle}</strong>
                        <div className="mini-chart">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </div>
                        <div className="mini-tabs">
                          {copy.interfaceLabels.map((label) => (
                            <span key={label}>{label}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : index === 1 ? (
                    <div className="api-demo">
                      {copy.apiLines.map((line, i) => (
                        <div key={line}>
                          <span className="line-number">0{i + 1}</span>
                          <code>{line}</code>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="automation-demo">
                      {copy.automationLabels.map((label, i) => (
                        <div key={label}>
                          <span className="node-icon">
                            <Icon
                              name={
                                i === 0
                                  ? "spark"
                                  : i === 1
                                    ? "workflow"
                                    : "check"
                              }
                              size={18}
                            />
                          </span>
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="panel-bottom">
                    <span className="status-dot" />
                    {category.sceneSubtitle}
                  </div>
                </div>
              ))}
            </div>
            <span className="floating-tag tag-typescript">
              <span>TS</span> Typed. Connected.
            </span>
            <span className="floating-tag tag-code">
              <Icon name="code" size={16} />
              {copy.footer}
            </span>
          </div>
        </div>
      </div>
      <div className="scene-picker">
        <p>{copy.hint}</p>
        <div
          className="scene-options"
          role="group"
          aria-label="Highlight an application layer"
        >
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={active === category.id}
              onClick={() => setActive(category.id)}
            >
              <span />
              {category.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

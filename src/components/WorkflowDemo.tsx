"use client";

import { useEffect, useRef, useState } from "react";
import { presentation } from "@/lib/content";
import { Icon } from "./Icon";
import { usePreferences } from "./Preferences";

export function WorkflowDemo() {
  const copy = presentation.workflow;
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const { motion } = usePreferences();
  function stop() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    setRunning(false);
  }
  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (!motion) {
      if (timer.current) clearInterval(timer.current);
      timer.current = null;
      setRunning(false);
    }
  }, [motion]);
  function run() {
    stop();
    if (!motion) {
      setActive((active + 1) % copy.steps.length);
      return;
    }
    setActive(0);
    setRunning(true);
    let step = 0;
    timer.current = setInterval(() => {
      step += 1;
      if (step >= copy.steps.length) {
        stop();
        return;
      }
      setActive(step);
    }, 900);
  }
  return (
    <figure className="project-preview automation-preview">
      <div className="automation-composition">
        <div className="workflow-canvas preview-layer">
          <div className="preview-toolbar">
            <span className="preview-brand">
              <Icon name="workflow" size={17} />
              {copy.canvasLabel}
            </span>
            <span className="preview-label">{copy.eyebrow}</span>
          </div>
          <div className="workflow-canvas-body">
            <h4>{copy.title}</h4>
            <div
              className="workflow-track"
              role="group"
              aria-label="Background processing steps"
            >
              <div className="workflow-wire" aria-hidden="true">
                <span
                  style={{
                    width: `${copy.steps.length > 1 ? (active / (copy.steps.length - 1)) * 100 : 100}%`,
                  }}
                />
              </div>
              {copy.steps.map((step, index) => (
                <button
                  key={step.label}
                  className={`${index <= active ? "step-reached" : ""} ${index === active ? "step-active" : ""}`}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => {
                    stop();
                    setActive(index);
                  }}
                >
                  <span className="workflow-node">
                    <Icon name={step.icon} size={22} />
                  </span>
                  <span>{step.label}</span>
                </button>
              ))}
            </div>
            <p className="workflow-hint">{copy.stepLabel}</p>
          </div>
        </div>
        <div className="workflow-inspector preview-layer">
          <span className="preview-label">{copy.eventLabel}</span>
          <code>{copy.eventName}</code>
          <div className="workflow-state">
            <span className={running ? "task-pulse" : ""} aria-hidden="true" />
            <span>{copy.steps[active]?.label}</span>
            <span className="mono">
              {active + 1} / {copy.steps.length}
            </span>
          </div>
          <p
            className="workflow-description"
            aria-live="polite"
            aria-atomic="true"
          >
            {copy.steps[active]?.description}
          </p>
          <div className="task-progress" aria-hidden="true">
            <span
              style={{ width: `${((active + 1) / copy.steps.length) * 100}%` }}
            />
          </div>
          <button
            className="button button-small run-flow"
            type="button"
            disabled={running}
            onClick={run}
          >
            <Icon name={running ? "workflow" : "play"} size={14} />
            {running
              ? "Running example…"
              : motion
                ? "Run the flow"
                : "Next step"}
          </button>
        </div>
      </div>
      <figcaption className="preview-caption">
        <Icon name="workflow" size={13} />
        {copy.caption}
      </figcaption>
    </figure>
  );
}

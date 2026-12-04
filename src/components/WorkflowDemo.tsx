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
    <div className="workflow-visual">
      <div className="visual-heading">
        <span className="eyebrow">{copy.eyebrow}</span>
        <h4>{copy.title}</h4>
      </div>
      <div
        className="workflow-track"
        role="group"
        aria-label="Background processing steps"
      >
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
      <div className="workflow-console">
        <span className="mono">
          0{active + 1} / 0{copy.steps.length}
        </span>
        <p aria-live="polite" aria-atomic="true">
          {copy.steps[active]?.description}
        </p>
      </div>
      <button
        className="button button-small run-flow"
        type="button"
        disabled={running}
        onClick={run}
      >
        <Icon name={running ? "workflow" : "play"} size={14} />
        {running ? "Running example…" : motion ? "Run the flow" : "Next step"}
      </button>
      <p className="visual-caption">{copy.caption}</p>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { footer } from "@/lib/content";
import { usePreferences } from "./Preferences";
import { RainbowRibbon } from "./RainbowRibbon";
import { Icon } from "./Icon";

export function FooterScene() {
  const { motion } = usePreferences();
  const [celebrating, setCelebrating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  useEffect(() => {
    if (!motion) {
      if (timer.current) clearTimeout(timer.current);
      setCelebrating(false);
    }
  }, [motion]);

  function celebrate() {
    if (!motion) return;
    if (timer.current) clearTimeout(timer.current);
    setCelebrating(true);
    timer.current = setTimeout(() => setCelebrating(false), 1800);
  }

  return (
    <div
      className="footer-landscape"
      data-celebrating={celebrating}
      data-rainbow-stage
    >
      <div className="footer-sky" aria-hidden="true" />
      {footer.rainbowEnabled && (
        <RainbowRibbon className="footer-rainbow" celebrating={celebrating} />
      )}
      <svg
        className="footer-waves"
        viewBox="0 0 1440 250"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="footer-wave-back"
          d="M0 150 C180 35 330 230 550 115 S920 30 1120 110 S1340 200 1440 95 V250 H0Z"
        />
        <path
          className="footer-wave-middle"
          d="M0 170 C220 250 300 75 540 170 S830 220 1050 145 S1300 100 1440 175 V250 H0Z"
        />
        <path
          className="footer-wave-front"
          d="M0 200 C190 110 360 235 580 205 S940 125 1140 205 S1350 235 1440 200 V250 H0Z"
        />
      </svg>
      <div className="footer-keepsake shell">
        <div className="footer-play-wrap">
          <button
            className="footer-play"
            type="button"
            onClick={celebrate}
            disabled={!motion}
            aria-label={motion ? footer.playLabel : footer.pausedLabel}
            title={motion ? footer.playLabel : footer.pausedLabel}
          >
            <span className="keepsake-spark spark-one">
              <Icon name="spark" size={22} />
            </span>
            <span className="keepsake-spark spark-two">
              <Icon name="spark" size={15} />
            </span>
            <span className="keepsake-face" aria-hidden="true">
              &lt;/&gt;
            </span>
          </button>
          <span className="footer-play-caption" aria-live="polite">
            {!motion
              ? footer.pausedLabel
              : celebrating
                ? footer.playingLabel
                : footer.playLabel}
          </span>
        </div>
      </div>
    </div>
  );
}

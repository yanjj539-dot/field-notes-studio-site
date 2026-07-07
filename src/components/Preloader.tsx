import { useEffect, useState } from "react";

export function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setHidden(true), reduceMotion ? 150 : 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className="preloader"
      aria-hidden={hidden}
    >
      <div>
        <div className="preloader-meta">
          <span>Field Notes Studio</span>
          <span>{hidden ? "Ready" : "Gathering"}</span>
        </div>
        <div className="preloader-track">
          <div className="preloader-line" />
        </div>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { CaseStory } from "../data";
import { formatMetric } from "../lib/format";

type CaseOverlayProps = {
  story: CaseStory | null;
  onClose: () => void;
};

export function CaseOverlay({ story, onClose }: CaseOverlayProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!story) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose, story]);

  if (!story) {
    return null;
  }

  return (
    <div className="case-overlay" role="presentation" onMouseDown={onClose}>
      <article
        className="case-overlay-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-overlay-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button ref={closeRef} type="button" className="overlay-close" onClick={onClose} aria-label="Close case story">
          <X size={20} strokeWidth={1.8} aria-hidden="true" />
        </button>

        <div className="case-overlay-copy">
          <p className="case-index">Record {story.id}</p>
          <h2 id="case-overlay-title">{story.title}</h2>
          <p>{story.description}</p>
          <p className="project-note">{story.projectNote}</p>
        </div>

        <div className="case-overlay-images">
          {story.images.map((image) => (
            <img key={image.src} src={image.src} width="680" height="520" alt={image.alt} />
          ))}
        </div>

        <dl className="case-overlay-metrics" aria-label={`${story.title} field record`}>
          {story.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{formatMetric(metric.target, metric.suffix, metric.decimals, metric.compact)}</dd>
            </div>
          ))}
        </dl>
      </article>
    </div>
  );
}

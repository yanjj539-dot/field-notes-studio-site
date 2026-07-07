import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { approachSteps } from "../data";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";
import { RevealImage } from "./RevealImage";

export function ApproachSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = approachSteps[activeIndex];

  return (
    <section id="approach" className="section section-paper approach-section" data-section>
      <div className="paper-grain" aria-hidden="true" />
      <div className="site-grid">
        <div className="approach-intro" data-reveal>
          <p className="story-bridge story-bridge-ink">Behind every case is the same field process.</p>
          <p className="eyebrow eyebrow-dark">Approach</p>
          <AnimatedText className="section-title text-ink" lines={["Our field", "process"]} />
          <p>
            The work begins on location, inside the pace and texture of the place itself.
          </p>
          <MagneticButton href="#work" className="button-ink">
            Read the archive
            <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
          </MagneticButton>
        </div>

        <div className="approach-workbench">
          <div className="approach-note-card" data-reveal>
            <RevealImage image={activeStep.image} className="approach-note-image" width={560} height={420} />
            <p>{activeStep.annotation}</p>
          </div>

          <div className="approach-rows" data-draw-line>
            {approachSteps.map((step, index) => (
              <article
                key={step.number}
                className={`approach-row ${activeIndex === index ? "is-active" : ""}`}
                data-reveal
                data-step-row
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                tabIndex={0}
              >
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

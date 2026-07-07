import { manifestoStats } from "../data";
import { AnimatedText } from "./AnimatedText";
import { CountUp } from "./CountUp";

export function ProofSection() {
  return (
    <section id="manifesto" className="section section-paper manifesto-section" data-section>
      <div className="paper-grain" aria-hidden="true" />
      <div className="site-grid manifesto-grid">
        <div data-reveal>
          <p className="eyebrow eyebrow-dark">Manifesto</p>
          <AnimatedText
            className="section-title text-ink"
            lines={["Good content", "is observed", "before it is", "produced."]}
          />
        </div>

        <div className="manifesto-copy" data-reveal>
          <p>
            We look for the details people repeat: the table before service, the maker's hands, the weather on the street, the line a customer says twice.
          </p>
        </div>

        <dl className="manifesto-stats" aria-label="FIELD NOTES STUDIO proof metrics" data-draw-line>
          {manifestoStats.map((stat) => (
            <div key={stat.label} className="manifesto-stat" data-reveal>
              <dt>{stat.label}</dt>
              <dd>
                <CountUp metric={stat} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { CaseStory, caseStories } from "../data";
import { AnimatedText } from "./AnimatedText";
import { CaseOverlay } from "./CaseOverlay";
import { CountUp } from "./CountUp";
import { MagneticButton } from "./MagneticButton";
import { RevealImage } from "./RevealImage";

export function CasesSection() {
  const [activeStory, setActiveStory] = useState<CaseStory | null>(null);

  return (
    <>
      <section id="work" className="section cases-section" data-section>
        <div className="site-grid">
          <p className="story-bridge" data-reveal>
            From observation to repeatable stories.
          </p>
          <div className="case-heading" data-reveal>
            <p className="eyebrow">Project Archive</p>
            <AnimatedText className="section-title" lines={["Campaign diaries", "from real places."]} />
          </div>
          <p className="case-heading-copy" data-reveal>
            Three field records from restaurants, routes, and makers. Each one starts with what was already there.
          </p>

          <div className="case-stack">
            {caseStories.map((story, index) => (
              <article key={story.id} className={`case-story ${index % 2 ? "case-story-reverse" : ""}`} data-case-story>
                <div className="case-copy" data-case-copy>
                  <p className="case-index">Record {story.id}</p>
                  <p className="eyebrow">{story.eyebrow}</p>
                  <h3>{story.title}</h3>
                  <p>{story.description}</p>
                  <dl className="case-metrics" aria-label={`${story.title} metrics`} data-draw-line>
                    {story.metrics.map((metric) => (
                    <div key={metric.label} title={`${metric.label} from the field record`}>
                        <dt>{metric.label}</dt>
                        <dd>
                          <CountUp metric={metric} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="case-actions">
                    <button type="button" className="text-link story-button" onClick={() => setActiveStory(story)}>
                      Open Record
                      <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                    </button>
                    <MagneticButton href="#contact" className="button-ghost case-mini-cta">
                      Start a Story
                      <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
                    </MagneticButton>
                  </div>
                </div>

                <div className="case-collage campaign-board" aria-label={`${story.title} photo board`} data-case-media>
                  {story.images.map((image, imageIndex) => (
                    <RevealImage
                      key={image.src}
                      image={image}
                      className={`case-photo case-photo-${imageIndex + 1}`}
                      caption={image.caption}
                      width={940}
                      height={720}
                      onOpen={() => setActiveStory(story)}
                    />
                  ))}
                  <p className="project-paper-note">{story.projectNote}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CaseOverlay story={activeStory} onClose={() => setActiveStory(null)} />
    </>
  );
}

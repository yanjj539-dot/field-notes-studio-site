import { fieldNotes } from "../data";
import { AnimatedText } from "./AnimatedText";
import { FilmStripGallery } from "./FilmStripGallery";

export function FieldNotesSection() {
  return (
    <section id="notes" className="section section-paper field-notes-section" data-section>
      <div className="paper-grain" aria-hidden="true" />
      <div className="site-grid">
        <div className="field-notes-heading" data-reveal>
          <p className="story-bridge story-bridge-ink">A few details we keep returning to.</p>
          <p className="eyebrow eyebrow-dark">Field Notes Archive</p>
          <AnimatedText className="section-title text-ink" lines={["Tables,", "streets,", "hands,", "weather."]} />
        </div>

        <FilmStripGallery notes={fieldNotes} />
      </div>
    </section>
  );
}

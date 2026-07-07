import { FormEvent, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";

export function FinalCTASection() {
  const [submitted, setSubmitted] = useState(false);
  const [consent, setConsent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) {
      return;
    }

    setSubmitted(true);
    setConsent(false);
    formRef.current?.reset();
  };

  return (
    <section id="contact" className="section section-dark contact-section" data-section>
      <div className="site-grid contact-grid">
        <div className="contact-copy" data-reveal>
          <p className="story-bridge">Bring us a real place. We'll find the story.</p>
          <p className="eyebrow">Contact</p>
          <AnimatedText className="section-title" lines={["Bring us", "a real place.", "We'll find", "the story."]} />
          <p>
            Tell us what you're building, where it lives, and what people already love about it.
          </p>
        </div>

        <form ref={formRef} className="contact-form" data-reveal onSubmit={handleSubmit}>
          <label className="field-label">
            Name
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label className="field-label">
            Email
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="field-label">
            Brand / Place
            <input name="brand" type="text" required autoComplete="organization" />
          </label>
          <label className="field-label">
            What should people remember?
            <textarea name="memory" required rows={5} />
          </label>

          <label className="privacy-check">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
            />
            <span>
              I agree to be contacted about this project and understand the note will only be used to reply.
            </span>
          </label>

          <div className="form-actions">
            <MagneticButton type="submit" className="button-accent" disabled={!consent}>
              Start a Story
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </MagneticButton>
            {!consent ? <p className="form-hint">Check the privacy note to send.</p> : null}
            {submitted ? (
              <p className="success-message" role="status">
                <Check size={16} strokeWidth={2} aria-hidden="true" />
                Thanks, we'll get back to you soon.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

import { ArrowDownRight, ArrowRight } from "lucide-react";
import { heroImages } from "../data";
import { AnimatedText } from "./AnimatedText";
import { MagneticButton } from "./MagneticButton";
import { ParallaxImage } from "./ParallaxImage";

export function Hero() {
  return (
    <section id="top" className="hero-section" data-section>
      <div className="paper-grain" aria-hidden="true" />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow" data-hero-support>
            Field Journal / Local Stories
          </p>
          <AnimatedText
            as="h1"
            className="hero-title"
            hero
            ariaLabel="Stories found in real places."
            lines={["Stories found", "in real places."]}
          />
        </div>

        <div className="hero-side" data-hero-support>
          <p>
            We shape restaurants, routes, makers, and local brands into content people remember because it begins with what is already there.
          </p>
          <div className="hero-actions">
            <MagneticButton href="#work" className="button-accent">
              View Field Work
              <ArrowRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact" className="button-ghost">
              Start a Story
              <ArrowDownRight size={18} strokeWidth={1.8} aria-hidden="true" />
            </MagneticButton>
          </div>
        </div>

        <div className="hero-collage" aria-label="Field Notes Studio photographic moodboard">
          {heroImages.map((image, index) => (
            <ParallaxImage
              key={image.src}
              image={image}
              className={`hero-photo hero-photo-${index + 1}`}
              caption={image.caption}
              loading={index === 0 ? "eager" : "lazy"}
              depth={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

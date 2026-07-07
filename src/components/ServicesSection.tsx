import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "../data";
import { AnimatedText } from "./AnimatedText";

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="services" className="section section-paper services-section" data-section>
      <div className="paper-grain" aria-hidden="true" />
      <div className="site-grid">
        <div className="services-heading" data-reveal>
          <p className="story-bridge story-bridge-ink">This is what the process becomes.</p>
          <p className="eyebrow eyebrow-dark">Services</p>
          <AnimatedText className="section-title text-ink" lines={["What we", "make"]} />
        </div>

        <div className="service-list" data-draw-line>
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`service-row ${activeIndex === index ? "is-active" : ""}`}
              data-reveal
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
              tabIndex={0}
            >
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <div>
                <p>{service.description}</p>
                <p className="service-detail">{service.detail}</p>
              </div>
              <img className="service-thumb" src={service.image.src} width="220" height="160" alt={service.image.alt} loading="lazy" />
              <a href="#contact" className="text-link text-link-ink">
                Discuss
                <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

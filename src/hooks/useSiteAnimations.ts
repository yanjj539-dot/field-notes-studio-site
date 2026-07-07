import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { formatMetric } from "../lib/format";

gsap.registerPlugin(ScrollTrigger);

export function useSiteAnimations() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" }, delay: 0.2 });

      heroTimeline
        .from("[data-hero-line]", {
          yPercent: 108,
          opacity: 0,
          duration: 0.92,
          stagger: 0.095,
        })
        .from(
          "[data-hero-support]",
          {
            y: 18,
            opacity: 0,
            duration: 0.68,
            stagger: 0.08,
          },
          "-=0.45",
        )
        .from(
          ".hero-collage [data-reveal-image]",
          {
            y: 26,
            opacity: 0,
            clipPath: "inset(18% 0% 18% 0% round 22px)",
            "--image-scale": 1.08,
            "--image-blur": "3px",
            duration: 0.86,
            stagger: 0.1,
          },
          "-=0.42",
        );

      gsap.utils.toArray<HTMLElement>("[data-animated-text]").forEach((element) => {
        if (element.closest(".hero-section")) {
          return;
        }

        const lines = element.querySelectorAll<HTMLElement>("[data-animated-line]");
        gsap.from(lines, {
          yPercent: 108,
          opacity: 0,
          duration: 0.82,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 84%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 18, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            ease: "power3.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: element,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-count-target]").forEach((element) => {
        const target = Number(element.dataset.countTarget || "0");
        const suffix = element.dataset.countSuffix || "";
        const decimals = Number(element.dataset.countDecimals || "0");
        const compact = element.dataset.countCompact === "true";

        ScrollTrigger.create({
          trigger: element,
          start: "top 88%",
          once: true,
          onEnter: () => {
            const state = { value: 0 };
            gsap.to(state, {
              value: target,
              duration: 1.45,
              ease: "power2.out",
              onUpdate: () => {
                element.textContent = formatMetric(state.value, suffix, decimals, compact);
              },
              onComplete: () => {
                element.textContent = formatMetric(target, suffix, decimals, compact);
              },
            });
          },
        });
      });

      const media = gsap.matchMedia();

      media.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((element) => {
          if (element.closest(".hero-section") || element.closest("[data-case-media]")) {
            return;
          }

          gsap.fromTo(
            element,
            {
              y: 24,
              opacity: 0.001,
              clipPath: "inset(16% 0% 16% 0% round 22px)",
              "--image-scale": 1.08,
              "--image-blur": "3px",
            },
            {
              y: 0,
              opacity: 1,
              clipPath: "inset(0% 0% 0% 0% round 22px)",
              "--image-scale": 1,
              "--image-blur": "0px",
              duration: 0.72,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-case-story]").forEach((story) => {
          const copy = story.querySelectorAll<HTMLElement>("[data-case-copy] > *");
          const images = story.querySelectorAll<HTMLElement>("[data-case-media] [data-reveal-image]");
          const note = story.querySelector<HTMLElement>(".project-paper-note");

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: story,
              start: "top 74%",
              toggleActions: "play none none none",
            },
          });

          timeline
            .from(copy, {
              y: 18,
              opacity: 0,
              duration: 0.58,
              stagger: 0.055,
              ease: "power3.out",
            })
            .from(
              images,
              {
                y: 22,
                opacity: 0,
                clipPath: "inset(18% 0% 18% 0% round 22px)",
                "--image-scale": 1.08,
                "--image-blur": "3px",
                duration: 0.72,
                stagger: 0.08,
                ease: "power3.out",
              },
              "-=0.18",
            );

          if (note) {
            timeline.from(
              note,
              {
                y: 14,
                opacity: 0,
                rotate: -1,
                duration: 0.48,
                ease: "power3.out",
              },
              "-=0.28",
            );
          }
        });

        gsap.utils.toArray<HTMLElement>("[data-draw-line]").forEach((element) => {
          gsap.fromTo(
            element,
            { "--line-scale": 0 },
            {
              "--line-scale": 1,
              duration: 0.82,
              ease: "power3.out",
              scrollTrigger: {
                trigger: element,
                start: "top 86%",
                toggleActions: "play none none none",
              },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>("[data-step-row]").forEach((element, index) => {
          gsap.fromTo(
            element,
            { x: index % 2 === 0 ? 12 : -8 },
            {
              x: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 78%",
                end: "bottom 35%",
                scrub: 0.7,
              },
            },
          );
        });

        const hero = document.querySelector<HTMLElement>(".hero-section");
        const parallaxItems = gsap.utils.toArray<HTMLElement>(".hero-section [data-parallax-image]");

        if (hero && parallaxItems.length > 0) {
          const movers = parallaxItems.map((element) => ({
            element,
            x: gsap.quickTo(element, "x", { duration: 0.48, ease: "power3.out" }),
            y: gsap.quickTo(element, "y", { duration: 0.48, ease: "power3.out" }),
            depth: Number(element.dataset.parallaxDepth || "1"),
          }));

          const move = (event: PointerEvent) => {
            const rect = hero.getBoundingClientRect();
            const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
            const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;

            movers.forEach((mover) => {
              const strength = Math.min(20, 5 + mover.depth * 3);
              mover.x(normalizedX * strength);
              mover.y(normalizedY * strength);
            });
          };

          const leave = () => {
            movers.forEach((mover) => {
              mover.x(0);
              mover.y(0);
            });
          };

          hero.addEventListener("pointermove", move);
          hero.addEventListener("pointerleave", leave);

          return () => {
            hero.removeEventListener("pointermove", move);
            hero.removeEventListener("pointerleave", leave);
          };
        }

        return undefined;
      });

      window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    });

    return () => {
      ctx.revert();
    };
  }, []);
}

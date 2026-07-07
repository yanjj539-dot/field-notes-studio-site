import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgress() {
  const lineRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (!lineRef.current || reducedMotion) {
      return undefined;
    }

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        gsap.set(lineRef.current, { scaleX: self.progress, transformOrigin: "left center" });
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span ref={lineRef} />
    </div>
  );
}

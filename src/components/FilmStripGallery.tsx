import { useRef, useState } from "react";
import { X } from "lucide-react";
import { FieldNote } from "../data";
import { RevealImage } from "./RevealImage";

type FilmStripGalleryProps = {
  notes: FieldNote[];
};

export function FilmStripGallery({ notes }: FilmStripGalleryProps) {
  const [active, setActive] = useState<FieldNote | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const drag = useRef({ active: false, startX: 0, scrollLeft: 0 });

  return (
    <>
      <div
        ref={stripRef}
        className="film-strip-gallery"
        onPointerDown={(event) => {
          if (!stripRef.current) {
            return;
          }

          drag.current = {
            active: true,
            startX: event.clientX,
            scrollLeft: stripRef.current.scrollLeft,
          };
          stripRef.current.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!drag.current.active || !stripRef.current) {
            return;
          }

          const distance = event.clientX - drag.current.startX;
          stripRef.current.scrollLeft = drag.current.scrollLeft - distance;
        }}
        onPointerUp={() => {
          drag.current.active = false;
        }}
        onPointerCancel={() => {
          drag.current.active = false;
        }}
      >
        {notes.map((note, index) => (
          <div key={note.src} className={`film-strip-item film-strip-item-${index + 1}`}>
            <div className="archive-meta">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{note.category}</span>
            </div>
            <RevealImage
              image={note}
              className="field-note"
              caption={note.note}
              width={760}
              height={560}
              onOpen={() => setActive(note)}
            />
            <p className="archive-caption">
              <span>{note.meta}</span>
              {note.note}
            </p>
          </div>
        ))}
      </div>

      {active ? (
        <div className="lightbox" role="presentation" onMouseDown={() => setActive(null)}>
          <figure className="lightbox-panel" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
            <button type="button" className="overlay-close" onClick={() => setActive(null)} aria-label="Close field note">
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            </button>
            <img src={active.src} width="1100" height="780" alt={active.alt} />
            <figcaption>
              <span>{active.category} / {active.meta}</span>
              {active.note}
            </figcaption>
          </figure>
        </div>
      ) : null}
    </>
  );
}

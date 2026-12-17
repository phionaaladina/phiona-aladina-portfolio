import React, { useCallback, useEffect, useRef } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Accessible image lightbox: Esc closes, arrow keys / swipe navigate,
// focus is kept inside the dialog and returned to the opener on close.
const Lightbox = ({ items, index, onClose, onChange }) => {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);
  const item = items[index];
  const total = items.length;

  const prev = useCallback(() => onChange((index - 1 + total) % total), [index, total, onChange]);
  const next = useCallback(() => onChange((index + 1) % total), [index, total, onChange]);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Tab") {
        const f = dialogRef.current.querySelectorAll("button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}: ${item.caption}`}
      ref={dialogRef}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      <button type="button" className="lightbox-btn lightbox-close" onClick={onClose} ref={closeRef} aria-label="Close photo">
        <X size={22} strokeWidth={1.75} />
      </button>
      <button type="button" className="lightbox-btn lightbox-prev" onClick={prev} aria-label="Previous photo">
        <ChevronLeft size={26} strokeWidth={1.75} />
      </button>
      <figure className="lightbox-figure">
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <span className="lightbox-count">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
          {item.caption}
        </figcaption>
      </figure>
      <button type="button" className="lightbox-btn lightbox-next" onClick={next} aria-label="Next photo">
        <ChevronRight size={26} strokeWidth={1.75} />
      </button>
    </div>
  );
};

export default Lightbox;

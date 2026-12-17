export const SECTION_IDS = ["home", "about", "work", "skills", "experience", "impact", "contact"];

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.classList.contains("a11y-no-motion");

// Scrolls to a section; the offset for the sticky header comes from
// `scroll-margin-top` on sections (see site.css).
export const scrollToId = (id, { instant = false } = {}) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: instant || prefersReducedMotion() ? "auto" : "smooth" });
  window.history.replaceState(null, "", id === "home" ? window.location.pathname : `#${id}`);
};

// onClick handler for in-page anchor links: <a href="#work" onClick={goTo("work")}>
export const goTo = (id, after) => (e) => {
  e.preventDefault();
  scrollToId(id);
  if (after) after();
};

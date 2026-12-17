import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.matchMedia = window.matchMedia || ((q) => ({
    matches: false, media: q, addEventListener() {}, removeEventListener() {},
  }));
  window.scrollTo = () => {};
});

test("renders every section on one page", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Full Stack Developer/i);
  ["home", "work", "skills", "about", "experience", "impact", "contact"].forEach((id) => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test("navigation links point to in-page sections", () => {
  render(<App />);
  const nav = screen.getByRole("navigation", { name: "Main" });
  [["work", "Projects"], ["skills", "Skills"], ["about", "About"], ["experience", "Experience"], ["contact", "Contact"]].forEach(([id, label]) => {
    expect(nav.querySelector(`a[href="#${id}"]`)).toHaveTextContent(label);
  });
});

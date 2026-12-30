import React, { act } from "react";
import { createRoot } from "react-dom/client";

jest.mock("lenis", () =>
  class MockLenis {
    raf() {}
    destroy() {}
  }
);
jest.mock("../components/ui/toaster", () => ({
  Toaster: () => null,
}));

import App from "../App";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Experience from "../components/Experience";
import Contact from "../components/Contact";

// Enable React 19 act environment flag for jsdom
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// Canvas getContext is not implemented in jsdom; stub as plain function so CRA resetMocks cannot clear it.
HTMLCanvasElement.prototype.getContext = () => null;

let container;
let root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  localStorage.clear();
});

afterEach(() => {
  act(() => {
    root.unmount();
  });
  container.remove();
  container = null;
});

function render(ui) {
  act(() => {
    root.render(ui);
  });
}

describe("Navbar component", () => {
  test("renders skip link, primary navigation links, and toggles mobile menu via click and Escape", () => {
    render(<Navbar />);

    const skipLink = container.querySelector('a[href="#main-content"]');
    expect(skipLink).not.toBeNull();

    const hrefs = Array.from(container.querySelectorAll("nav a")).map((a) =>
      a.getAttribute("href")
    );
    expect(hrefs).toEqual(
      expect.arrayContaining(["#top", "#work", "#about", "#education", "#contact"])
    );

    const menuBtn = container.querySelector('button[aria-controls="mobile-nav-menu"]');
    expect(menuBtn.getAttribute("aria-expanded")).toBe("false");

    act(() => {
      menuBtn.click();
    });
    expect(menuBtn.getAttribute("aria-expanded")).toBe("true");

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    });
    expect(menuBtn.getAttribute("aria-expanded")).toBe("false");
  });
});

describe("Hero component", () => {
  test("exposes coherent screen-reader heading text and verified CTAs", () => {
    render(<Hero />);
    const h1 = container.querySelector("h1");
    expect(h1).not.toBeNull();
    expect(h1.getAttribute("aria-label")).toBe("Bhaskar A Gowda");
    expect(h1.querySelector(".sr-only").textContent).toBe("Bhaskar A Gowda");

    const f1Link = container.querySelector('a[href="https://f1-rsai.vercel.app"]');
    expect(f1Link).not.toBeNull();
    expect(f1Link.getAttribute("rel")).toContain("noopener");
  });
});

describe("Projects component", () => {
  test("renders all 6 curated projects, supports discipline filtering, and expands project details", () => {
    render(<Projects />);

    expect(container.querySelectorAll("article")).toHaveLength(6);
    expect(container.textContent).toContain("F1-RSAI");
    expect(container.textContent).toContain("TB-Sentry");
    expect(container.textContent).not.toContain("8,271");
    expect(container.textContent).not.toMatch(/Phase 11/i);
    expect(container.textContent).not.toMatch(/ShopFloor/i);
    expect(container.textContent).not.toMatch(/Real-Time Object Detection/i);

    // External links use rel="noopener noreferrer"
    const externalLinks = Array.from(container.querySelectorAll('a[target="_blank"]'));
    expect(externalLinks.length).toBeGreaterThan(6);
    for (const a of externalLinks) {
      expect(a.getAttribute("rel")).toContain("noopener");
      expect(a.getAttribute("rel")).toContain("noreferrer");
    }

    // Filter to Full-Stack Systems (3 projects: CodeGanak, GradFund, HomieGo)
    const buttons = Array.from(container.querySelectorAll('[role="group"] button'));
    const fullStackBtn = buttons.find((b) => b.textContent.includes("Full-Stack"));
    act(() => {
      fullStackBtn.click();
    });
    expect(container.querySelectorAll("article")).toHaveLength(3);

    // Switch back to All Projects
    const allBtn = buttons.find((b) => b.textContent.includes("All Projects"));
    act(() => {
      allBtn.click();
    });
    expect(container.querySelectorAll("article")).toHaveLength(6);

    // Expand F1-RSAI details and verify research limitations / non-affiliation disclaimer
    const f1Article = container.querySelector("#project-f1-rsai");
    const f1Toggle = f1Article.querySelector('button[aria-expanded="false"]');
    act(() => {
      f1Toggle.click();
    });
    expect(f1Toggle.getAttribute("aria-expanded")).toBe("true");
    expect(f1Article.textContent).toMatch(/Jolpica/i);
    expect(f1Article.textContent).toMatch(/not affiliated/i);

    // Expand TB-Sentry details and verify non-clinical disclaimer is displayed
    const tbArticle = container.querySelector("#project-tb-sentry");
    const tbToggle = tbArticle.querySelector('button[aria-expanded="false"]');
    act(() => {
      tbToggle.click();
    });
    expect(tbToggle.getAttribute("aria-expanded")).toBe("true");
    expect(tbArticle.textContent).toMatch(/not clinically validated/i);
  });
});

describe("Experience (Education & Coursework) component", () => {
  test("renders Dayananda Sagar University and switches coursework category tabs", () => {
    render(<Experience />);
    expect(container.textContent).toContain("Dayananda Sagar University");
    expect(container.textContent).toContain("Linear Algebra & Differential Equations");

    const tabs = Array.from(container.querySelectorAll('[role="tab"]'));
    expect(tabs).toHaveLength(4);

    const csTab = tabs.find((t) => t.textContent === "Computer Science");
    act(() => {
      csTab.click();
    });
    expect(csTab.getAttribute("aria-selected")).toBe("true");
    expect(container.textContent).toContain("Design & Analysis of Algorithms");
  });
});

describe("Contact component mailto workflow & accessibility", () => {
  test("associates every form control with a matching label and validates required inputs", () => {
    render(<Contact onOpenMailto={jest.fn()} />);

    const controls = Array.from(container.querySelectorAll("input, textarea"));
    expect(controls).toHaveLength(3);
    for (const control of controls) {
      expect(control.id).toBeTruthy();
      const label = container.querySelector(`label[for="${control.id}"]`);
      expect(label).not.toBeNull();
    }

    const form = container.querySelector("form");
    act(() => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });

    const alerts = container.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBeGreaterThanOrEqual(2);
    expect(localStorage.getItem("kai_inbox")).toBeNull();
  });

  test("prepares encoded mailto draft without localStorage persistence and supports clipboard fallback", async () => {
    const onOpenMailto = jest.fn();
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      writable: true,
      configurable: true,
      value: { writeText },
    });

    render(<Contact onOpenMailto={onOpenMailto} />);

    const setInputValue = (el, val) => {
      const proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value").set;
      setter.call(el, val);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    };

    const nameInput = container.querySelector("#contact-name");
    const emailInput = container.querySelector("#contact-email");
    const msgInput = container.querySelector("#contact-message");

    act(() => {
      setInputValue(nameInput, "Hiring Manager");
      setInputValue(emailInput, "hiring@team.com");
      setInputValue(msgInput, "We would like to discuss your F1-RSAI simulation architecture.");
    });

    const form = container.querySelector("form");
    act(() => {
      form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
    });

    expect(onOpenMailto).toHaveBeenCalledTimes(1);
    const mailtoUrl = onOpenMailto.mock.calls[0][0];
    expect(mailtoUrl).toMatch(/^mailto:bhaskargowda726%40gmail\.com\?subject=/);
    expect(mailtoUrl).toContain("Hiring%20Manager");

    // Must never persist visitor PII in localStorage
    expect(localStorage.length).toBe(0);

    // Honest status message (never falsely claims email was delivered)
    const statusBox = container.querySelector('[role="status"]');
    expect(statusBox).not.toBeNull();
    expect(statusBox.textContent).toMatch(/draft has been prepared/i);
    expect(statusBox.textContent).toMatch(/nothing has been transmitted automatically/i);

    // Clipboard fallback button copies formatted draft
    const copyDraftBtn = Array.from(statusBox.querySelectorAll("button")).find((b) =>
      /copy draft/i.test(b.textContent)
    );
    await act(async () => {
      copyDraftBtn.click();
    });
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain("To: bhaskargowda726@gmail.com");
  });
});

describe("App composition", () => {
  test("displays all 6 projects exclusively in #work with no bottom scrolling project marquee", () => {
    render(<App />);
    const allArticles = container.querySelectorAll("article");
    const workArticles = container.querySelectorAll("#work article");
    expect(allArticles).toHaveLength(6);
    expect(workArticles).toHaveLength(6);

    // Only the top discipline marquee remains; no bottom scrolling project marquee
    const marquees = container.querySelectorAll(".animate-marquee");
    expect(marquees).toHaveLength(1);
    expect(marquees[0].textContent).not.toMatch(/F1-RSAI|TB-Sentry|CodeGanak|GradFund|HomieGo/i);
  });
});

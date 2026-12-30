import {
  personal,
  projects,
  skills,
  education,
  courseworkGroups,
  certifications,
  researchInterests,
} from "../portfolioData";

describe("portfolioData integrity & privacy", () => {
  test("does not expose private phone number or sensitive personal identifiers", () => {
    expect(personal.phone).toBeUndefined();
    const serialized = JSON.stringify({
      personal,
      projects,
      skills,
      education,
      courseworkGroups,
      certifications,
      researchInterests,
    });
    expect(serialized).not.toMatch(/78927/);
    expect(serialized).not.toMatch(/71873/);
    expect(serialized).not.toMatch(/kai_inbox/i);
  });

  test("retains only the four approved public contact channels", () => {
    const labels = personal.socials.map((s) => s.label);
    expect(labels).toEqual(["LinkedIn", "GitHub", "LeetCode", "Email"]);
    for (const s of personal.socials) {
      expect(s.url).toMatch(/^(https:\/\/|mailto:)/);
    }
  });

  test("contains all 8 distinct verified projects with unique slugs and IDs", () => {
    expect(projects).toHaveLength(8);
    const ids = new Set(projects.map((p) => p.id));
    const slugs = new Set(projects.map((p) => p.slug));
    expect(ids.size).toBe(8);
    expect(slugs.size).toBe(8);
  });

  test("positions F1-RSAI as #1 flagship with verified acceptance data and limitations", () => {
    const flagship = projects[0];
    expect(flagship.slug).toBe("f1-rsai");
    expect(flagship.featured).toBe("flagship");
    expect(flagship.href).toBe("https://github.com/bhaski26/f1-rsai");
    expect(flagship.liveUrl).toBe("https://f1-rsai.vercel.app");
    expect(flagship.verification).toContain("8,271");
    expect(flagship.limitations).toMatch(/Jolpica/i);
    expect(flagship.limitations).toMatch(/FastF1/i);
    expect(flagship.limitations).toMatch(/not affiliated/i);
  });

  test("positions TB-Sentry as #2 B.Tech capstone with explicit non-clinical disclaimer", () => {
    const capstone = projects[1];
    expect(capstone.slug).toBe("tb-sentry");
    expect(capstone.featured).toBe("capstone");
    expect(capstone.href).toBe("https://github.com/bhaski26/TB-Sentry");
    expect(capstone.limitations).toMatch(/not clinically validated/i);
  });

  test("uses corrected public GitHub repository URLs with no broken legacy slugs", () => {
    const urls = projects.map((p) => p.href).filter(Boolean);
    expect(urls).toContain("https://github.com/bhaski26/ShopFloor-SOP-Assistant");
    expect(urls).toContain(
      "https://github.com/bhaski26/Prediction-of-Stock-Prices-of-Top-Indian-Banks"
    );
    expect(urls).not.toContain("https://github.com/bhaski26/shop-floor-sop-assistant");
    expect(urls).not.toContain("https://github.com/bhaski26/bank-stock-prediction-lstm-finbert");

    for (const p of projects) {
      if (p.href) expect(p.href).toMatch(/^https:\/\/github\.com\/bhaski26\//);
      if (p.liveUrl) expect(p.liveUrl).toMatch(/^https:\/\//);
    }
  });

  test("preserves verified credentials with valid verification URLs", () => {
    expect(certifications.length).toBeGreaterThanOrEqual(4);
    for (const c of certifications) {
      expect(c.url).toMatch(/^https:\/\//);
      expect(c.title.trim().length).toBeGreaterThan(0);
    }
  });
});

import {
  personal,
  projects,
  skills,
  education,
  courseworkGroups,
  certifications,
  achievements,
  stats,
  marqueeTop,
  marqueeBottom,
  researchInterests,
} from "../portfolioData";

describe("portfolioData integrity, curation & privacy", () => {
  const fullSerialized = JSON.stringify({
    personal,
    projects,
    skills,
    education,
    courseworkGroups,
    certifications,
    achievements,
    stats,
    marqueeTop,
    marqueeBottom,
    researchInterests,
  });

  test("does not expose private phone number or sensitive personal identifiers", () => {
    expect(personal.phone).toBeUndefined();
    expect(fullSerialized).not.toMatch(/78927/);
    expect(fullSerialized).not.toMatch(/71873/);
    expect(fullSerialized).not.toMatch(/kai_inbox/i);
  });

  test("contains no internal development phase milestones or test count statistics in public copy", () => {
    expect(fullSerialized).not.toMatch(/8,271|8271/);
    expect(fullSerialized).not.toMatch(/\bphase\s*\d+/i);
    expect(fullSerialized).not.toMatch(/11-phase/i);
    expect(fullSerialized).not.toMatch(/passing\s+(python|frontend)\s+tests/i);
    expect(fullSerialized).not.toMatch(/regression\s+tests/i);
    expect(fullSerialized).not.toMatch(/acceptance/i);
    expect(fullSerialized).not.toMatch(/automated\s+(software\s+)?tests/i);
  });

  test("retains only the four approved public contact channels", () => {
    const labels = personal.socials.map((s) => s.label);
    expect(labels).toEqual(["LinkedIn", "GitHub", "LeetCode", "Email"]);
    for (const s of personal.socials) {
      expect(s.url).toMatch(/^(https:\/\/|mailto:)/);
    }
  });

  test("contains exactly the 6 curated projects with removed projects excluded", () => {
    expect(projects).toHaveLength(6);
    const slugs = projects.map((p) => p.slug);
    expect(slugs).toEqual([
      "f1-rsai",
      "tb-sentry",
      "codeganak",
      "indian-bank-stock-prediction",
      "gradfund",
      "homiego",
    ]);
    expect(fullSerialized).not.toMatch(/ShopFloor/i);
    expect(fullSerialized).not.toMatch(/Real-Time Object Detection/i);
    expect(stats[0]).toEqual({ value: "06", label: "Featured projects" });
  });

  test("positions F1-RSAI as #1 flagship and TB-Sentry as #2 capstone with thematic imagery and disclaimers", () => {
    const flagship = projects[0];
    expect(flagship.slug).toBe("f1-rsai");
    expect(flagship.featured).toBe("flagship");
    expect(flagship.image).toBe("/projects/f1-rsai.jpg");
    expect(flagship.href).toBe("https://github.com/bhaski26/f1-rsai");
    expect(flagship.liveUrl).toBe("https://f1-rsai.vercel.app");
    expect(flagship.limitations).toMatch(/Jolpica/i);
    expect(flagship.limitations).toMatch(/FastF1/i);
    expect(flagship.limitations).toMatch(/not affiliated/i);

    const capstone = projects[1];
    expect(capstone.slug).toBe("tb-sentry");
    expect(capstone.featured).toBe("capstone");
    expect(capstone.image).toBe("/projects/tb-sentry.jpg");
    expect(capstone.href).toBe("https://github.com/bhaski26/TB-Sentry");
    expect(capstone.limitations).toMatch(/not clinically validated/i);
  });

  test("uses local thematic photography for GradFund and HomieGo and valid GitHub URLs for all 6 projects", () => {
    const bySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
    expect(bySlug.gradfund.image).toBe("/projects/gradfund.jpg");
    expect(bySlug.homiego.image).toBe("/projects/homiego.jpg");
    expect(bySlug["indian-bank-stock-prediction"].href).toBe(
      "https://github.com/bhaski26/Prediction-of-Stock-Prices-of-Top-Indian-Banks"
    );

    for (const p of projects) {
      expect(p.href).toMatch(/^https:\/\/github\.com\/bhaski26\//);
      if (p.liveUrl) expect(p.liveUrl).toMatch(/^https:\/\//);
    }
  });

  test("preserves verified credentials with valid verification URLs", () => {
    expect(certifications).toHaveLength(4);
    for (const c of certifications) {
      expect(c.url).toMatch(/^https:\/\//);
      expect(c.title.trim().length).toBeGreaterThan(0);
    }
  });
});

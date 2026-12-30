import {
  validateContactForm,
  buildMailtoUrl,
  buildClipboardDraft,
} from "../contactMailto";

describe("contactMailto utility", () => {
  test("rejects missing email and missing message", () => {
    const res = validateContactForm({ name: "", email: "", message: "" });
    expect(res.valid).toBe(false);
    expect(res.errors.email).toMatch(/email/i);
    expect(res.errors.message).toMatch(/message/i);
  });

  test("rejects malformed email and overly short message", () => {
    const res = validateContactForm({
      name: "Alex",
      email: "not-an-email",
      message: "Hi",
    });
    expect(res.valid).toBe(false);
    expect(res.errors.email).toMatch(/valid email/i);
    expect(res.errors.message).toMatch(/10 characters/i);
  });

  test("accepts valid form data and trims whitespace", () => {
    const res = validateContactForm({
      name: "  Dr. Ada Lovelace  ",
      email: "  ada@example.org ",
      message: "  Interested in discussing F1-RSAI simulation architecture.  ",
    });
    expect(res.valid).toBe(true);
    expect(res.errors).toEqual({});
    expect(res.sanitized).toEqual({
      name: "Dr. Ada Lovelace",
      email: "ada@example.org",
      message: "Interested in discussing F1-RSAI simulation architecture.",
    });
  });

  test("constructs properly RFC-encoded mailto URL with special characters", () => {
    const url = buildMailtoUrl("bhaskargowda726@gmail.com", {
      name: "Alice & Bob",
      email: "alice+test@example.com",
      message: "Line 1: 100% ready?\nLine 2: Let's talk about F1-RSAI & TB-Sentry!",
    });

    expect(url.startsWith("mailto:bhaskargowda726%40gmail.com?subject=")).toBe(true);
    expect(url).toContain("subject=Portfolio%20Inquiry%20from%20Alice%20%26%20Bob");
    expect(url).toContain("100%25%20ready%3F%0ALine%202");
    expect(url).toContain("Reply-To%3A%20alice%2Btest%40example.com");
  });

  test("uses default subject when optional name is omitted", () => {
    const url = buildMailtoUrl("bhaskargowda726@gmail.com", {
      name: "",
      email: "reviewer@uni.edu",
      message: "Following up on your research portfolio.",
    });
    expect(url).toContain("subject=Portfolio%20Inquiry&body=");
    expect(url).not.toContain("From%3A");
  });

  test("builds readable plain-text clipboard fallback draft", () => {
    const draft = buildClipboardDraft("bhaskargowda726@gmail.com", {
      name: "Reviewer",
      email: "reviewer@example.com",
      message: "Hello Bhaskar, great simulation work.",
    });
    expect(draft).toContain("To: bhaskargowda726@gmail.com");
    expect(draft).toContain("Subject: Portfolio Inquiry from Reviewer");
    expect(draft).toContain("Reply-To: reviewer@example.com");
    expect(draft).toContain("Hello Bhaskar, great simulation work.");
  });
});

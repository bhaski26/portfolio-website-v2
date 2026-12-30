// Pure contact-form validation, RFC-safe mailto URL builder, and clipboard draft formatter.
// Intentionally keeps zero personal data in browser storage.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm({ name = "", email = "", message = "" }) {
  const errors = {};
  const trimmedEmail = String(email).trim();
  const trimmedMessage = String(message).trim();
  const trimmedName = String(name).trim();

  if (!trimmedEmail) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!trimmedMessage) {
    errors.message = "Please enter a short message.";
  } else if (trimmedMessage.length < 10) {
    errors.message = "Please include at least 10 characters so I have enough context.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    },
  };
}

export function buildMailtoUrl(recipientEmail, { name = "", email = "", message = "" }) {
  const cleanRecipient = String(recipientEmail || "").trim();
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim();
  const cleanMessage = String(message || "").trim();

  const subject = cleanName
    ? `Portfolio Inquiry from ${cleanName}`
    : "Portfolio Inquiry";

  const bodyLines = [
    cleanMessage,
    "",
    "---",
    cleanName ? `From: ${cleanName}` : null,
    cleanEmail ? `Reply-To: ${cleanEmail}` : null,
    "Sent via Bhaskar A Gowda Portfolio",
  ].filter((line) => line !== null);

  const body = bodyLines.join("\n");

  return `mailto:${encodeURIComponent(cleanRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildClipboardDraft(recipientEmail, { name = "", email = "", message = "" }) {
  const cleanRecipient = String(recipientEmail || "").trim();
  const cleanName = String(name || "").trim();
  const cleanEmail = String(email || "").trim();
  const cleanMessage = String(message || "").trim();
  const subject = cleanName
    ? `Portfolio Inquiry from ${cleanName}`
    : "Portfolio Inquiry";

  return [
    `To: ${cleanRecipient}`,
    `Subject: ${subject}`,
    cleanName ? `From: ${cleanName}` : null,
    cleanEmail ? `Reply-To: ${cleanEmail}` : null,
    "",
    cleanMessage,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

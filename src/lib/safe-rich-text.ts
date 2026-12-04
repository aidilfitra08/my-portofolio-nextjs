import type { PortfolioData } from "./portfolio-types";

export type RichTextInline =
  | { type: "text"; value: string }
  | { type: "bold"; value: string }
  | { type: "italic"; value: string }
  | { type: "code"; value: string }
  | { type: "link"; label: string; href: string };

export type RichTextBlock =
  | { type: "paragraph"; inlines: RichTextInline[] }
  | { type: "bullet-list"; items: RichTextInline[][] }
  | { type: "ordered-list"; items: RichTextInline[][] };

export interface ExtractedRichTextLink {
  label: string;
  rawUrl: string;
  safeUrl: string | null;
}

const ALLOWED_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);
// Disallow ASCII control characters (except \t, \n, \r) in rich-text values.
const DISALLOWED_CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
const ANY_CONTROL_CHARS = /[\u0000-\u001F\u007F]/;

export function sanitizeSafeUrl(rawUrl: unknown): string | null {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.startsWith("//") || ANY_CONTROL_CHARS.test(trimmed)) {
    return null;
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_URL_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

function pushText(nodes: RichTextInline[], value: string) {
  if (!value) return;
  const last = nodes[nodes.length - 1];
  if (last && last.type === "text") {
    last.value += value;
  } else {
    nodes.push({ type: "text", value });
  }
}

function findMatchingParen(input: string, openIndex: number): number {
  let depth = 0;
  for (let idx = openIndex; idx < input.length; idx++) {
    const ch = input[idx];
    if (ch === "\n" || ch === "\r") return -1;
    if (ch === "(") {
      depth += 1;
    } else if (ch === ")") {
      depth -= 1;
      if (depth === 0) return idx;
    }
  }
  return -1;
}

export function parseRichTextInline(input: string): RichTextInline[] {
  const nodes: RichTextInline[] = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    // Inline code: `code`
    if (ch === "`") {
      const end = input.indexOf("`", i + 1);
      if (end > i + 1) {
        nodes.push({ type: "code", value: input.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }

    // Bold: **text**
    if (ch === "*" && input[i + 1] === "*") {
      const end = input.indexOf("**", i + 2);
      if (end > i + 2) {
        const inner = input.slice(i + 2, end);
        if (inner.trim().length > 0) {
          nodes.push({ type: "bold", value: inner });
          i = end + 2;
          continue;
        }
      }
    }

    // Italic: *text* (avoid matching standalone "a * b")
    if (ch === "*" && input[i + 1] !== "*" && input[i + 1] !== " ") {
      let end = input.indexOf("*", i + 1);
      while (end !== -1 && input[end + 1] === "*") {
        end = input.indexOf("*", end + 2);
      }
      if (end > i + 1 && input[end - 1] !== " ") {
        const inner = input.slice(i + 1, end);
        if (inner.trim().length > 0) {
          nodes.push({ type: "italic", value: inner });
          i = end + 1;
          continue;
        }
      }
    }

    // Link: [label](url)
    if (ch === "[") {
      const closeBracket = input.indexOf("]", i + 1);
      if (closeBracket > i + 1 && input[closeBracket + 1] === "(") {
        const closeParen = findMatchingParen(input, closeBracket + 1);
        if (closeParen > closeBracket + 2) {
          const label = input.slice(i + 1, closeBracket);
          const rawUrl = input.slice(closeBracket + 2, closeParen);
          const safeUrl = sanitizeSafeUrl(rawUrl);
          if (safeUrl) {
            nodes.push({ type: "link", label, href: safeUrl });
          } else {
            pushText(nodes, label);
          }
          i = closeParen + 1;
          continue;
        }
      }
    }

    pushText(nodes, ch);
    i += 1;
  }

  return nodes;
}

export function extractLinksFromRichText(
  input: string
): ExtractedRichTextLink[] {
  const links: ExtractedRichTextLink[] = [];
  let i = 0;

  while (i < input.length) {
    // Skip inline code spans so code examples don't trigger link validation
    if (input[i] === "`") {
      const end = input.indexOf("`", i + 1);
      if (end > i + 1) {
        i = end + 1;
        continue;
      }
    }

    if (input[i] === "[") {
      const closeBracket = input.indexOf("]", i + 1);
      if (closeBracket > i + 1 && input[closeBracket + 1] === "(") {
        const closeParen = findMatchingParen(input, closeBracket + 1);
        if (closeParen > closeBracket + 2) {
          const label = input.slice(i + 1, closeBracket);
          const rawUrl = input.slice(closeBracket + 2, closeParen);
          links.push({
            label,
            rawUrl,
            safeUrl: sanitizeSafeUrl(rawUrl),
          });
          i = closeParen + 1;
          continue;
        }
      }
    }

    i += 1;
  }

  return links;
}

const BULLET_LINE = /^\s*[-*]\s+(.+)$/;
const ORDERED_LINE = /^\s*\d+\.\s+(.+)$/;

export function parseRichTextBlocks(source: string): RichTextBlock[] {
  const normalized = source.replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const blocks: RichTextBlock[] = [];

  let paragraphLines: string[] = [];
  let bulletItems: RichTextInline[][] = [];
  let orderedItems: RichTextInline[][] = [];

  const flushParagraph = () => {
    if (paragraphLines.length === 0) return;
    blocks.push({
      type: "paragraph",
      inlines: parseRichTextInline(paragraphLines.join(" ")),
    });
    paragraphLines = [];
  };

  const flushBullets = () => {
    if (bulletItems.length === 0) return;
    blocks.push({ type: "bullet-list", items: bulletItems });
    bulletItems = [];
  };

  const flushOrdered = () => {
    if (orderedItems.length === 0) return;
    blocks.push({ type: "ordered-list", items: orderedItems });
    orderedItems = [];
  };

  for (const line of lines) {
    if (line.trim() === "") {
      flushParagraph();
      flushBullets();
      flushOrdered();
      continue;
    }

    const bulletMatch = line.match(BULLET_LINE);
    if (bulletMatch) {
      flushParagraph();
      flushOrdered();
      bulletItems.push(parseRichTextInline(bulletMatch[1].trim()));
      continue;
    }

    const orderedMatch = line.match(ORDERED_LINE);
    if (orderedMatch) {
      flushParagraph();
      flushBullets();
      orderedItems.push(parseRichTextInline(orderedMatch[1].trim()));
      continue;
    }

    flushBullets();
    flushOrdered();
    paragraphLines.push(line.trim());
  }

  flushParagraph();
  flushBullets();
  flushOrdered();

  return blocks;
}

export type RichTextValidationResult =
  | { ok: true; value: string }
  | { ok: false; error: string };

export function validateSafeRichText(
  value: unknown,
  options: { fieldName: string; maxLength?: number } = { fieldName: "text" }
): RichTextValidationResult {
  const maxLength = options.maxLength ?? 4000;

  if (typeof value !== "string") {
    return {
      ok: false,
      error: `Invalid ${options.fieldName}: expected a string.`,
    };
  }

  if (DISALLOWED_CONTROL_CHARS.test(value)) {
    return {
      ok: false,
      error: `Invalid ${options.fieldName}: contains disallowed control characters.`,
    };
  }

  const normalized = value.replace(/\r\n?/g, "\n");
  if (normalized.length > maxLength) {
    return {
      ok: false,
      error: `Invalid ${options.fieldName}: exceeds maximum length of ${maxLength} characters.`,
    };
  }

  const links = extractLinksFromRichText(normalized);
  for (const link of links) {
    if (!link.safeUrl) {
      return {
        ok: false,
        error: `Invalid ${options.fieldName}: unsafe URL "${link.rawUrl}". Only http://, https://, and mailto: protocols are allowed.`,
      };
    }
  }

  return { ok: true, value: normalized };
}

function validateOptionalProjectUrl(
  value: unknown,
  fieldName: string
): RichTextValidationResult {
  if (typeof value !== "string") {
    return { ok: false, error: `Invalid ${fieldName}: expected a string.` };
  }
  const trimmed = value.trim();
  if (trimmed === "" || trimmed === "#") {
    return { ok: true, value: trimmed };
  }
  const safe = sanitizeSafeUrl(trimmed);
  if (!safe) {
    return {
      ok: false,
      error: `Invalid ${fieldName}: unsafe URL "${trimmed}". Only http://, https://, mailto:, or "#" are allowed.`,
    };
  }
  return { ok: true, value: trimmed };
}

function validateOptionalAssetUrl(
  value: unknown,
  fieldName: string
): RichTextValidationResult {
  if (typeof value !== "string") {
    return { ok: false, error: `Invalid ${fieldName}: expected a string.` };
  }
  const trimmed = value.trim();
  if (trimmed === "") {
    return { ok: true, value: "" };
  }
  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && !ANY_CONTROL_CHARS.test(trimmed)) {
    return { ok: true, value: trimmed };
  }
  const safe = sanitizeSafeUrl(trimmed);
  if (!safe) {
    return {
      ok: false,
      error: `Invalid ${fieldName}: unsafe URL "${trimmed}". Only relative paths (/...) or http://, https:// URLs are allowed.`,
    };
  }
  return { ok: true, value: trimmed };
}

export type PortfolioRichTextValidationResult =
  | { ok: true; data: PortfolioData }
  | { ok: false; error: string };

export function validatePortfolioRichTextFields(
  data: PortfolioData
): PortfolioRichTextValidationResult {
  if (!data || typeof data !== "object") {
    return { ok: false, error: "Invalid portfolio payload." };
  }

  const headerDesc = validateSafeRichText(data.header?.description ?? "", {
    fieldName: "header.description",
    maxLength: 4000,
  });
  if (!headerDesc.ok) return headerDesc;

  for (const field of [
    "greeting",
    "name",
    "title",
    "location",
    "availability",
    "focus",
    "strengths",
  ] as const) {
    const val = data.header?.[field];
    if (val !== undefined) {
      const check = validateSafeRichText(val, {
        fieldName: `header.${field}`,
        maxLength: 300,
      });
      if (!check.ok) return check;
    }
  }

  let validatedHighlights: string[] | undefined = undefined;
  if (data.header?.highlights !== undefined) {
    if (!Array.isArray(data.header.highlights)) {
      return {
        ok: false,
        error: "Invalid header.highlights: expected an array of strings.",
      };
    }
    validatedHighlights = [];
    for (let i = 0; i < data.header.highlights.length; i++) {
      const check = validateSafeRichText(data.header.highlights[i], {
        fieldName: `header.highlights[${i}]`,
        maxLength: 120,
      });
      if (!check.ok) return check;
      if (check.value.trim()) validatedHighlights.push(check.value.trim());
    }
  }

  const validatedExperience = [];
  for (let i = 0; i < (data.experience?.length ?? 0); i++) {
    const exp = data.experience[i];
    const validatedResponsibilities: string[] = [];
    for (let j = 0; j < (exp.responsibilities?.length ?? 0); j++) {
      const check = validateSafeRichText(exp.responsibilities[j], {
        fieldName: `experience[${i}].responsibilities[${j}]`,
        maxLength: 1500,
      });
      if (!check.ok) return check;
      validatedResponsibilities.push(check.value);
    }
    validatedExperience.push({
      ...exp,
      responsibilities: validatedResponsibilities,
    });
  }

  const validatedProjects = [];
  for (let i = 0; i < (data.projects?.length ?? 0); i++) {
    const project = data.projects[i];
    const descCheck = validateSafeRichText(project.description ?? "", {
      fieldName: `projects[${i}].description`,
      maxLength: 4000,
    });
    if (!descCheck.ok) return descCheck;

    const githubCheck = validateOptionalProjectUrl(
      project.github ?? "",
      `projects[${i}].github`
    );
    if (!githubCheck.ok) return githubCheck;

    const liveCheck = validateOptionalProjectUrl(
      project.live ?? "",
      `projects[${i}].live`
    );
    if (!liveCheck.ok) return liveCheck;

    validatedProjects.push({
      ...project,
      description: descCheck.value,
      github: githubCheck.value,
      live: liveCheck.value,
    });
  }

  let validatedAvatarUrl: string | undefined = undefined;
  if (data.header?.avatarUrl !== undefined) {
    const avatarCheck = validateOptionalAssetUrl(
      data.header.avatarUrl,
      "header.avatarUrl"
    );
    if (!avatarCheck.ok) return avatarCheck;
    validatedAvatarUrl = avatarCheck.value;
  }

  let validatedMetrics = data.metrics;
  if (data.metrics !== undefined) {
    if (!Array.isArray(data.metrics)) {
      return { ok: false, error: "Invalid metrics: expected an array." };
    }
    validatedMetrics = [];
    for (let i = 0; i < data.metrics.length; i++) {
      const m = data.metrics[i];
      const labelCheck = validateSafeRichText(m?.label ?? "", {
        fieldName: `metrics[${i}].label`,
        maxLength: 80,
      });
      if (!labelCheck.ok) return labelCheck;
      if (typeof m?.value !== "number" || !Number.isFinite(m.value)) {
        return {
          ok: false,
          error: `Invalid metrics[${i}].value: expected a finite number.`,
        };
      }
      const prefixCheck =
        m.prefix !== undefined
          ? validateSafeRichText(m.prefix, {
              fieldName: `metrics[${i}].prefix`,
              maxLength: 16,
            })
          : { ok: true as const, value: "" };
      if (!prefixCheck.ok) return prefixCheck;
      const suffixCheck =
        m.suffix !== undefined
          ? validateSafeRichText(m.suffix, {
              fieldName: `metrics[${i}].suffix`,
              maxLength: 24,
            })
          : { ok: true as const, value: "" };
      if (!suffixCheck.ok) return suffixCheck;
      const noteCheck =
        m.note !== undefined
          ? validateSafeRichText(m.note, {
              fieldName: `metrics[${i}].note`,
              maxLength: 200,
            })
          : { ok: true as const, value: "" };
      if (!noteCheck.ok) return noteCheck;
      validatedMetrics.push({
        label: labelCheck.value,
        value: m.value,
        ...(prefixCheck.value ? { prefix: prefixCheck.value } : {}),
        ...(suffixCheck.value ? { suffix: suffixCheck.value } : {}),
        ...(noteCheck.value ? { note: noteCheck.value } : {}),
      });
    }
  }

  let validatedFaqs = data.faqs;
  if (data.faqs !== undefined) {
    if (!Array.isArray(data.faqs)) {
      return { ok: false, error: "Invalid faqs: expected an array." };
    }
    validatedFaqs = [];
    for (let i = 0; i < data.faqs.length; i++) {
      const faq = data.faqs[i];
      const qCheck = validateSafeRichText(faq?.question ?? "", {
        fieldName: `faqs[${i}].question`,
        maxLength: 240,
      });
      if (!qCheck.ok) return qCheck;
      const aCheck = validateSafeRichText(faq?.answer ?? "", {
        fieldName: `faqs[${i}].answer`,
        maxLength: 2500,
      });
      if (!aCheck.ok) return aCheck;
      validatedFaqs.push({ question: qCheck.value, answer: aCheck.value });
    }
  }

  let validatedCertifications = data.certifications;
  if (data.certifications !== undefined) {
    if (!Array.isArray(data.certifications)) {
      return { ok: false, error: "Invalid certifications: expected an array." };
    }
    validatedCertifications = [];
    for (let i = 0; i < data.certifications.length; i++) {
      const cert = data.certifications[i];
      const nameCheck = validateSafeRichText(cert?.name ?? "", {
        fieldName: `certifications[${i}].name`,
        maxLength: 160,
      });
      if (!nameCheck.ok) return nameCheck;
      const issuerCheck = validateSafeRichText(cert?.issuer ?? "", {
        fieldName: `certifications[${i}].issuer`,
        maxLength: 120,
      });
      if (!issuerCheck.ok) return issuerCheck;
      const dateCheck = validateSafeRichText(cert?.date ?? "", {
        fieldName: `certifications[${i}].date`,
        maxLength: 60,
      });
      if (!dateCheck.ok) return dateCheck;
      const urlCheck = validateOptionalProjectUrl(
        cert?.credentialUrl ?? "",
        `certifications[${i}].credentialUrl`
      );
      if (!urlCheck.ok) return urlCheck;
      validatedCertifications.push({
        name: nameCheck.value,
        issuer: issuerCheck.value,
        date: dateCheck.value,
        ...(urlCheck.value ? { credentialUrl: urlCheck.value } : {}),
      });
    }
  }

  return {
    ok: true,
    data: {
      ...data,
      header: {
        ...data.header,
        description: headerDesc.value,
        ...(validatedHighlights !== undefined
          ? { highlights: validatedHighlights }
          : {}),
        ...(validatedAvatarUrl !== undefined
          ? { avatarUrl: validatedAvatarUrl }
          : {}),
      },
      experience: validatedExperience,
      projects: validatedProjects,
      ...(validatedMetrics !== undefined ? { metrics: validatedMetrics } : {}),
      ...(validatedFaqs !== undefined ? { faqs: validatedFaqs } : {}),
      ...(validatedCertifications !== undefined
        ? { certifications: validatedCertifications }
        : {}),
    },
  };
}

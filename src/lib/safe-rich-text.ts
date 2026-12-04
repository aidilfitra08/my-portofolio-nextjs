import {
  extractRichTextLinks,
  parseRichTextBlocks,
  parseRichTextInline,
  sanitizeSafeUrl,
  validateRichText,
  type ExtractedRichTextLink,
  type RichTextBlock,
  type RichTextInline,
  type RichTextValidationResult,
} from "dil-ui/rich-text";

import type { PortfolioData } from "./portfolio-types";

export {
  extractRichTextLinks,
  extractRichTextLinks as extractLinksFromRichText,
  parseRichTextBlocks,
  parseRichTextInline,
  sanitizeSafeUrl,
  validateRichText,
  validateRichText as validateSafeRichText,
};

export type {
  ExtractedRichTextLink,
  RichTextBlock,
  RichTextInline,
  RichTextValidationResult,
};

const ANY_CONTROL_CHARS = /[\u0000-\u001F\u007F]/;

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
  if (
    trimmed.startsWith("/") &&
    !trimmed.startsWith("//") &&
    !ANY_CONTROL_CHARS.test(trimmed)
  ) {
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

  const headerDesc = validateRichText(data.header?.description ?? "", {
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
      const check = validateRichText(val, {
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
      const check = validateRichText(data.header.highlights[i], {
        fieldName: `header.highlights[${i}]`,
        maxLength: 120,
      });
      if (!check.ok) return check;
      if (check.value.trim()) validatedHighlights.push(check.value.trim());
    }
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

  const validatedExperience = [];
  for (let i = 0; i < (data.experience?.length ?? 0); i++) {
    const exp = data.experience[i];
    const validatedResponsibilities: string[] = [];
    for (let j = 0; j < (exp.responsibilities?.length ?? 0); j++) {
      const check = validateRichText(exp.responsibilities[j], {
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
    const descCheck = validateRichText(project.description ?? "", {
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

  let validatedMetrics = data.metrics;
  if (data.metrics !== undefined) {
    if (!Array.isArray(data.metrics)) {
      return { ok: false, error: "Invalid metrics: expected an array." };
    }
    validatedMetrics = [];
    for (let i = 0; i < data.metrics.length; i++) {
      const m = data.metrics[i];
      const labelCheck = validateRichText(m?.label ?? "", {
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
          ? validateRichText(m.prefix, {
              fieldName: `metrics[${i}].prefix`,
              maxLength: 16,
            })
          : { ok: true as const, value: "" };
      if (!prefixCheck.ok) return prefixCheck;
      const suffixCheck =
        m.suffix !== undefined
          ? validateRichText(m.suffix, {
              fieldName: `metrics[${i}].suffix`,
              maxLength: 24,
            })
          : { ok: true as const, value: "" };
      if (!suffixCheck.ok) return suffixCheck;
      const noteCheck =
        m.note !== undefined
          ? validateRichText(m.note, {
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
      const qCheck = validateRichText(faq?.question ?? "", {
        fieldName: `faqs[${i}].question`,
        maxLength: 240,
      });
      if (!qCheck.ok) return qCheck;
      const aCheck = validateRichText(faq?.answer ?? "", {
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
      const nameCheck = validateRichText(cert?.name ?? "", {
        fieldName: `certifications[${i}].name`,
        maxLength: 160,
      });
      if (!nameCheck.ok) return nameCheck;
      const issuerCheck = validateRichText(cert?.issuer ?? "", {
        fieldName: `certifications[${i}].issuer`,
        maxLength: 120,
      });
      if (!issuerCheck.ok) return issuerCheck;
      const dateCheck = validateRichText(cert?.date ?? "", {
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

// Accept only internal topic/post routes. The caller adds Discourse's base path.
const positiveId = /^[1-9][0-9]*$/;
const slugPattern = /^[\p{L}\p{M}\p{N}_.\-\u200c\u200d]+$/u;

export function normalizeTopicUrl(value) {
  if (typeof value !== "string") {
    return null;
  }
  const path = value.trim();
  // Reject query strings, fragments, whitespace, backslashes and external URLs.
  if (!path.startsWith("/") || /[\s\\?#\u0000-\u001f\u007f]/u.test(path)) {
    return null;
  }
  const parts = path.replace(/\/$/, "").split("/");
  const [, kind, first, second, third] = parts;
  if (kind === "p" && parts.length === 3 && positiveId.test(first)) {
    return `/p/${first}`;
  }
  if (kind !== "t") {
    return null;
  }
  if (parts.length === 3 && positiveId.test(first)) {
    return `/t/${first}`;
  }
  if (
    (parts.length !== 4 && parts.length !== 5) ||
    !positiveId.test(second) ||
    (parts.length === 5 && !positiveId.test(third))
  ) {
    return null;
  }
  // Decode once and allow only slug characters: encoded separators, traversal,
  // double encoding and malformed percent escapes must not become route segments.
  try {
    const slug = decodeURIComponent(first);
    if (!slugPattern.test(slug) || slug === "." || slug === "..") {
      return null;
    }
    return `/t/${encodeURIComponent(slug)}/${second}${third ? `/${third}` : ""}`;
  } catch {
    return null;
  }
}

// Accept relative routes and full addresses only within the configured origin/base.
// Validate the original pathname rather than a URL parser's canonicalized path.
export function normalizeHadithTopicUrl(value, { origin, basePath = "" } = {}) {
  if (typeof value !== "string") {
    return null;
  }
  const input = value.trim();
  if (!input || /[\s\\?#\u0000-\u001f\u007f]/u.test(input)) {
    return null;
  }
  const prefix = basePath === "/" ? "" : basePath.replace(/\/$/, "");
  const stripPrefix = (path) =>
    prefix && path.startsWith(`${prefix}/`) ? path.slice(prefix.length) : path;

  if (input.startsWith("/")) {
    return normalizeTopicUrl(stripPrefix(input));
  }

  const absolute = input.match(/^https?:\/\/[^/]+(\/.*)$/i);
  if (!absolute || !origin) {
    return null;
  }
  try {
    const url = new URL(input);
    if (url.origin !== origin || url.username || url.password) {
      return null;
    }
    const path = absolute[1];
    if (prefix && !path.startsWith(`${prefix}/`)) {
      return null;
    }
    return normalizeTopicUrl(stripPrefix(path));
  } catch {
    return null;
  }
}

function validText(value, maxLength) {
  return typeof value === "string" && Boolean(value.trim()) && value.length <= maxLength;
}

function validId(id) {
  return validText(id, 128) && id === id.trim();
}

// Saved settings are authoritative, including an explicitly empty collection.
export function eligibleHadiths(records, site) {
  if (!Array.isArray(records)) {
    return [];
  }
  const counts = new Map();
  for (const record of records) {
    if (record && validId(record.id)) {
      counts.set(record.id, (counts.get(record.id) || 0) + 1);
    }
  }
  return records.flatMap((record) => {
    if (
      !record ||
      record.enabled !== true ||
      !validId(record.id) ||
      counts.get(record.id) !== 1 ||
      !validText(record.arabic, 20000) ||
      !validText(record.source, 2048)
    ) {
      return [];
    }
    return [{
      id: record.id,
      arabic: record.arabic,
      source: record.source,
      translation: validText(record.translation, 20000) ? record.translation : "",
      topicUrl: validText(record.topicUrl, 2048)
        ? normalizeHadithTopicUrl(record.topicUrl, site)
        : null,
    }];
  });
}

export function selectHadith(records, site, random = Math.random) {
  const eligible = eligibleHadiths(records, site);
  return eligible.length ? eligible[Math.floor(random() * eligible.length)] : null;
}

// Compare actual rendered dimensions; character counts are unreliable in RTL.
export function hasClippedText(body) {
  return Array.from(body.querySelectorAll("[data-rail-hadith-text]")).some(
    (text) => text.scrollHeight > text.clientHeight + 1
  );
}

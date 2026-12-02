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

// Compare actual rendered dimensions; character counts are unreliable in RTL.
export function hasClippedText(body) {
  return Array.from(body.querySelectorAll("[data-rail-hadith-text]")).some(
    (text) => text.scrollHeight > text.clientHeight + 1
  );
}

import { themePrefix } from "virtual:theme";
import Component from "@glimmer/component";

import dIcon from "discourse/helpers/d-icon";
import { i18n } from "discourse-i18n";

function safeHref(value) {
  if (typeof value !== "string") {
    return null;
  }

  const href = value.trim();

  if (!href) {
    return null;
  }

  // Accept same-site absolute paths, but not protocol-relative URLs.
  if (href.startsWith("/") && !href.startsWith("//") && !href.startsWith("/\\")) {
    try {
      const parsed = new URL(href, window.location.origin);
      return parsed.origin === window.location.origin ? href : null;
    } catch {
      return null;
    }
  }

  // External links are limited to HTTP(S).
  try {
    const parsed = new URL(href);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.href;
    }
  } catch {
    // Invalid URL.
  }

  return null;
}

function parseConfiguredLinks(value) {
  if (Array.isArray(value)) {
    return value;
  }

  // Right Sidebar Blocks passes parameter values as strings. Also accept a
  // JSON-encoded array so links can be supplied through its params editor.
  if (typeof value === "string" && value.trim()) {
    try {
      const parsed = JSON.parse(value);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
}

export default class BlockRailLinks extends Component {
  get configuredLinks() {
    const value = this.args?.links ?? this.args?.params?.links;
    return parseConfiguredLinks(value)
      .map((link) => {
        const label = typeof link?.label === "string" ? link.label.trim() : "";
        const href = safeHref(link?.url);
        return label && href ? { label, href } : null;
      })
      .filter(Boolean);
  }

  get links() {
    if (this.configuredLinks.length) {
      return this.configuredLinks;
    }

    return [
      {
        label: i18n(themePrefix("rail.all_categories")),
        href: "/categories",
      },
      {
        label: i18n(themePrefix("rail.about")),
        href: "/about",
      },
    ];
  }

  <template>
    <section class="block-rail-links">
      <h4 class="block-rail-links__title">
        {{i18n (themePrefix "rail.links_title")}}
      </h4>

      <ul class="block-rail-links__list">
        {{#each this.links as |link|}}
          <li>
            <a href={{link.href}}>
              {{dIcon "arrow-right"}}
              <span>{{link.label}}</span>
            </a>
          </li>
        {{/each}}
      </ul>
    </section>
  </template>
}

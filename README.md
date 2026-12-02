# Right Sidebar Rail Cards

A Discourse Theme Component containing three independent Ember components for
[discourse-right-sidebar-blocks](https://github.com/discourse/discourse-right-sidebar-blocks):

- `block-rail-hadith` — a random short hadith from bundled local data.
- `block-rail-hot-topics` — up to five hot topics, with weekly-top fallback.
- `block-rail-links` — configurable quick links, with default links as fallback.

The components follow the standard Discourse Theme Component layout:
`javascripts/discourse/components/*.gjs`, `common/common.scss`, and locale files.
They do not use the theme-specific `@block` registration API and do not require
changes to Discourse core, Horizon, the source theme, or the sidebar plugin.

## Installation

Install this repository as a Discourse Theme Component, then add it to the
appropriate theme or component collection as required by your Discourse setup.
Make sure `discourse-right-sidebar-blocks` is installed and enabled.

## Right Sidebar Blocks configuration

Add these entries to the plugin's `blocks` setting. The names must match the
component file basenames:

```json
[
  { "name": "block-rail-hadith" },
  { "name": "block-rail-hot-topics" },
  { "name": "block-rail-links" }
]
```

The plugin resolves each name as `component:<name>`. Each component is
independent and can be enabled, disabled, or reordered separately.

## Configuring quick links

`block-rail-links` accepts a `links` parameter. The plugin represents block
parameters as an array of `{ "name": "...", "value": "..." }` objects. Supply
the value as a JSON-encoded array:

```json
{
  "name": "block-rail-links",
  "params": [
    {
      "name": "links",
      "value": "[{\"label\":\"همه دسته‌بندی‌ها\",\"url\":\"/categories\"},{\"label\":\"راهنمای انجمن\",\"url\":\"/guidelines\"}]"
    }
  ]
}
```

Only links with a non-empty label and an accepted URL are displayed.
Same-site absolute paths (for example `/categories`) and absolute `http://` or
`https://` URLs are accepted. Protocol-relative URLs such as `//example.com`
and non-HTTP(S) schemes are rejected. If no valid configured links remain,
the component displays the default links to Categories and About.

## Behavior and network requests

### Hadith

- Selects one entry randomly when the component instance is created.
- Uses bundled local data; it makes no network request.
- Supports expanding and collapsing the text.
- Hadith content is maintained in `javascripts/discourse/data/hadiths.js`.

### Hot topics

- First requests `/hot.json`.
- If that request fails, requests `/top.json` with `period=weekly`.
- If both requests fail, displays no topic list.
- Displays at most five topics, including category, first tag, and relative activity age.
- Topic titles use Discourse's `fancy_title` value when available.

### Quick links

- Reads the `links` block parameter.
- Invalid entries are filtered.
- Uses Categories and About as defaults when no valid configured links remain.

## Styling and localization

All styles are in `common/common.scss`. They use Discourse color and typography
variables rather than the source theme's private `--mf-*` design tokens.
Translations are provided in `locales/en.yml` and `locales/fa_IR.yml`.

The plugin owns the outer `.rs-component` wrapper and its spacing. The cards
avoid adding outer margins or padding so that the plugin's layout remains in
control.

## Compatibility and verification

This package was adapted to the standard component architecture shown by the
provided `Block: User Profile` component and to the `component:<name>` resolver
contract used by Right Sidebar Blocks.

It has not yet been installed or runtime-tested on the target forum. Before
production use, verify:

1. Each component resolves by its exact name in the plugin.
2. The plugin's `blocks` setting accepts the supplied JSON configuration.
3. The links parameter arrives as the JSON string shown above.
4. Hot topics render correctly with the forum's category and tag data.
5. Persian/RTL and English/LTR layouts, light/dark color schemes, and desktop
   sidebar sizing are correct.

## License

See `LICENSE`.

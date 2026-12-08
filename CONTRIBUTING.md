# Contributing to the Pages CMS website

Keep changes focused and test them locally before submitting.

Public documentation belongs in the owning OSS or hosted repository. Build its reference artifact, then synchronize and verify this website as described in README.md. Do not edit generated Markdown or navigation here.

Use Astro, ReallySimpleDocs public integration/component APIs, and documented Basecoat markup. Keep app theme tokens in `src/styles/theme.css`.

Before submitting:

```sh
npm test
npm run build
npm run check:build
```

For UI changes, check desktop/mobile layouts, theme switching, navigation, and search in a browser.

## Rendering and copy

Use Hugeicons and the existing Basecoat theme. Keep availability notices green with an information icon and no title. Preserve keyboard focus, history, copy controls and announcements when changing documentation navigation. Check ordinary links with JavaScript disabled.

Keep public instructions concise and procedural. Give setup steps, verification and known pitfalls where relevant. Use sentence case, short examples and links at the point of use. Avoid bold in callouts and speculative troubleshooting. Keep Markdown compatible with the renderer. Use `class="badge" data-variant="outline"` for outlined contextual links.

For marketing pages follow the [page guidelines](MARKETING.md#page-guidelines).

## Product imagery

Marketing previews may use faithful static excerpts of existing app UI, as requested by the user. Match actual components, labels, icons, spacing, and states; do not invent controls or toolbars. Use screenshots or crops where a static excerpt would lose fidelity. Show app content without browser chrome. Apply rounded borders and fades with Tailwind utilities. Do not edit app data merely to stage a capture.

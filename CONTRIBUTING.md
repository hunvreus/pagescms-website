# Contributing to the Pages CMS website

Keep changes focused and test them locally before submitting.

Public documentation belongs in the owning OSS or hosted repository. Build its reference artifact, then synchronize and verify this website as described in README.md. Do not edit generated Markdown or navigation here.

Use Astro, ReallySimpleDocs public integration/component APIs, and documented Basecoat markup. Keep app theme tokens in `src/styles/theme.css`.

Run `npm run validate` to test and build with the checked-in release archive. When changing product docs, run `npm run validate:local` against the freshly generated references instead. See [local setup](README.md#run-locally) for paths.

For UI changes, check desktop/mobile layouts, theme switching, navigation, and search in a browser.

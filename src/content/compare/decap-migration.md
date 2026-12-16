### Migration checklist

1. **Keep** your existing content files, repository history, and site build. Resolve any open Decap drafts or pull requests before switching.
2. **Convert** supported settings from `config.yml` to `.pages.yml` with [Configuration → Import](/docs/migration/decap/). Review custom widgets, localization, and external media.
3. **Verify** an edit on a test branch. Check the saved diff for filenames, frontmatter, rich text, and media paths, then build the site. Once your team has verified the editing flow, retire the old admin route and any authentication setup it no longer needs.

### What we tested

A local title edit preserved the formatted Markdown body and media path, and Astro rebuilt the post successfully. This check used the Pages CMS content serializer.

A separate test of the hosted converter stopped at a custom gallery widget. Map custom widgets manually and check the result on a test branch before switching editors.

### Migration checklist

1. **Keep** your existing content files, repository history, and site build. Resolve any open Decap drafts or pull requests before switching.
2. **Convert** supported settings from `config.yml` to `.pages.yml` with [Import without AI](/docs/guides/import/) during hosted setup. Review custom widgets, localization, and external media. If you self-host, use the [configuration reference](/docs/configuration/).
3. **Verify** an edit on a test branch. Check the saved diff for filenames, frontmatter, rich text, and media paths, then build the site. Once your team has verified the editing flow, retire the old admin route and any authentication setup it no longer needs.

### What we tested

A local title edit preserved the formatted Markdown body and media path, and Astro rebuilt the post successfully. This check used the Pages CMS content serializer.

On November 5, 2026, we also ran the hosted converter on an Astro blog fixture. It kept the collection and media paths, mapped the Decap Markdown widget to a rich text field, and selected YAML frontmatter. Astro produced identical post HTML before and after adding the generated configuration. The browser editor and remote Git save path remain untested.

Replacing the Markdown widget with an unsupported custom gallery widget blocked the automatic converter before it generated a configuration. The hosted assistant can then propose an AI draft if AI generation is available. Map custom widgets manually and check the saved content in your own repository before switching.

# Acme Journal demo fixture

Fictional content for the website’s HTML product demonstration. No GitHub repository, production data, authentication, or network writes are involved. The runtime dataset is `src/content/acme-demo.json`; this directory shows its corresponding file-based project structure.

Photos are locally cached Unsplash images in `public/demo/acme/`. Source image IDs: `photo-1497366216548-37526070297c`, `photo-1600210492486-724fe5c67fb0`, `photo-1518837695005-2083093ee35b`, `photo-1470770841072-f978cf4d019e`, `photo-1511818966892-d7d671e672a2`, `photo-1441974231531-c6227db76b6e`.

Demo sequence: collection → entry → edit description (the title stays unchanged) → save → return to the updated collection. Reduced motion leaves the initial collection visible.

The collection has 18 sample articles. The entry shows its cover as a separate image field and a text-only rich body with paragraphs, a heading, links, and a list.

The edited article cover uses Unsplash photo `photo-1524758631624-e2822e304c36` (workspace.jpg).

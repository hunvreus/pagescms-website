import { blogPage } from './blog';

export default blogPage('hugo', {
  name: 'Hugo',
  title: 'CMS for Hugo | Edit Markdown and drafts with Pages CMS',
  description: 'Edit Hugo posts in a browser, keep shortcodes in Markdown and review drafts before publishing. Start with a working Hugo blog with a Pages CMS configuration.',
  heading: 'A CMS for your Hugo site.',
  intro: 'Give writers a form for the title, date and draft status. They can edit the story around a shortcode while Hugo keeps rendering it with your theme.',
  setup: {
    heading: 'Start with a draft in Hugo.',
    intro: 'Check the first line of an existing post. The starter uses YAML between <code>---</code> markers. For <code>+++</code>, set <code>format: toml-frontmatter</code> on the collection.',
    steps: [
      { title: 'Find your posts', text: 'Open your GitHub repository and choose the branch that Hugo builds. Check whether posts live in <code>content/posts</code> or another section.', preview: 'repositories' },
      { title: 'Match the front matter', text: 'Add the collection to <code>.pages.yml</code>. Keep <code>draft</code> on by default and enable shortcode preservation for the body.', preview: 'assistant' },
      { title: 'Invite a writer', text: 'Invite a writer by email. After they save, pull the commit and run <code>hugo server -D</code> to check the draft with your theme.', preview: 'invite' },
    ],
  },
  fileHeading: 'Save a draft from the editor.',
  fileText: 'A writer checks Draft in Pages CMS. The commit sets <code>draft: true</code> in the post’s front matter. Hugo leaves that story out of the next public build.',
  benefits: {
    content: 'Hugo still reads your Markdown and images from the same folders in your GitHub repository.',
    editor: 'Invite writers by email to edit a story, choose a cover and mark the post as a draft.',
    deployment: 'Each save creates a Git commit. Your usual Hugo build skips drafts until a writer clears the draft checkbox.',
  },
  starter: 'Start with four posts, their covers and the Hugo layouts. Create a fifth post, set its date and clear Draft when you want it to appear in a regular build.',
  faqs: [
    { question: 'Can I keep Hugo shortcodes?', answer: 'Yes. The starter enables hugo-shortcodes on the rich text field. Add a figure shortcode in Source, edit the surrounding paragraph and check the result in Hugo. The editor preserves the shortcode and Hugo renders it.' },
    { question: 'What if each post has its own folder?', answer: 'For leaf bundles, use {primary}/index.md as the filename template and set the tree view node to index.md. Check how your theme resolves page resources before using the starter’s shared uploads folder.' },
    { question: 'Why is a saved post missing from the site?', answer: 'Check the draft flag and the publication date. Hugo normally skips drafts and future posts. Also confirm that the build uses the branch where the writer saved the change.' },
    { question: 'Does this replace my Hugo theme?', answer: 'No. For an existing site, copy the fields you need into .pages.yml and keep your own layouts. The starter includes layouts so you can try the example on its own.' },
  ],
  closing: 'Invite a writer to your Hugo site.',
});

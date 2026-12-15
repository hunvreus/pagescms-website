import { blogPage } from './blog';

export default blogPage('jekyll', {
  name: 'Jekyll',
  title: 'CMS for Jekyll and GitHub Pages | Pages CMS',
  description: 'Write Jekyll posts in a browser with dated filenames, Liquid tags and cover images. Try a working Jekyll blog configured for Pages CMS and GitHub Pages.',
  heading: 'A CMS for Jekyll and GitHub Pages.',
  intro: 'Your writers supply a title and a story. Pages CMS creates the dated Markdown file in <code>_posts</code> and commits it to GitHub. Jekyll uses your existing layout.',
  setup: {
    heading: 'From a title to a dated post.',
    intro: 'If GitHub Pages builds from <code>docs/</code>, point your collection at <code>docs/_posts</code>. The example builds from the repository root.',
    steps: [
      { title: 'Choose the source', text: 'Open the repository and branch that contain your Jekyll source. Look for <code>_config.yml</code> and <code>_posts</code>.', preview: 'repositories' },
      { title: 'Set the filename', text: 'Use the year, month and day tokens in <code>.pages.yml</code>. Set the layout field to the name your theme expects for a post.', preview: 'assistant' },
      { title: 'Hand off the blog', text: 'Invite a writer by email. Have them add a cover and save a post, then check the dated filename in the commit.', preview: 'invite' },
    ],
  },
  fileHeading: 'Find a story by title.',
  fileText: 'Writers open “Swimming before sunrise” in Pages CMS. Jekyll reads the same post from <code>_posts/2026-11-28-swimming-before-sunrise.md</code> and uses the date in its filename.',
  benefits: {
    content: 'Your dated Markdown files stay in _posts, alongside the images and Liquid layouts in your GitHub repository.',
    editor: 'Invite writers by email to enter a title and write the post. Pages CMS adds the creation date to the filename.',
    deployment: 'Each save creates a Git commit. GitHub Pages or your current host can keep building the site with Jekyll.',
  },
  starter: 'Start with four dated posts and two Liquid layouts. To run the starter’s Jekyll 4.4.1 on GitHub Pages, use GitHub Actions as described in the README. The built-in branch build uses a different version.',
  faqs: [
    { question: 'Does every writer need a GitHub account?', answer: 'No. Connect the repository with GitHub, then invite writers by email on hosted Pages CMS. The free plan includes email invitations.' },
    { question: 'Can I backdate an article?', answer: 'The filename tokens use the creation date. Enable the filename input when creating a post to choose an earlier date. If your front matter contains a date, Jekyll uses that value ahead of the filename.' },
    { question: 'What happens to Liquid in a post?', answer: 'The example preserves output expressions and control tags in rich text. Use Source for nested expressions and raw blocks. Run bundle exec jekyll serve to check the rendered result.' },
    { question: 'How do I keep a post off the public site?', answer: 'Clear Published before saving. Jekyll skips posts with published set to false in a normal build. Anyone who can read the repository can still read the file.' },
  ],
  closing: 'Give your Jekyll blog an editor.',
});

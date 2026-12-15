import { blogPage } from './blog';

export default blogPage('nextjs', {
  name: 'Next.js',
  title: 'CMS for Next.js | Edit Markdown and MDX with Pages CMS',
  description: 'Edit Markdown posts in GitHub and build them with the Next.js App Router. Start with a working blog or configure a source editor for existing MDX files.',
  heading: 'A CMS for file-based Next.js blogs.',
  intro: 'Give writers a rich text editor for Markdown. Keep your posts in GitHub and let the Next.js App Router turn each filename into a route at build time.',
  setup: {
    heading: 'Follow a post from GitHub to a route.',
    intro: 'The starter reads YAML front matter and plain Markdown. If your site already uses MDX, keep your loader and follow the guide below for imports and JSX.',
    steps: [
      { title: 'Find your content', text: 'Open your GitHub repository and check how your app reads posts. The example reads <code>content/posts</code> on the server.', preview: 'repositories' },
      { title: 'Match the fields', text: 'Expose the title, description, date, author, cover and body in <code>.pages.yml</code>. Keep the route files under <code>app</code> outside the collection.', preview: 'assistant' },
      { title: 'Invite a writer', text: 'Send an email invitation and ask the writer to save a Markdown post. Pull the commit and run <code>npm run build</code>. Check the new link on the blog index.', preview: 'invite' },
    ],
  },
  fileHeading: 'Edit the post and keep its URL.',
  fileText: 'A writer can change the title in Pages CMS. The filename stays <code>swimming-before-sunrise.md</code>, so the App Router still builds <code>/posts/swimming-before-sunrise/</code>.',
  benefits: {
    content: 'Your Markdown posts and cover images stay in GitHub alongside your Next.js app.',
    editor: 'Invite writers by email to edit posts in a form. They can change a headline without touching a React component.',
    deployment: 'Each save creates a Git commit. Your existing Next.js build picks up the changes and generates the blog pages.',
  },
  starter: 'Start with four Markdown posts with YAML front matter. At build time, Next.js creates a route for each post and exports the blog to the out folder.',
  faqs: [
    { question: 'Can I edit MDX with imports and JSX?', answer: 'Yes. Use a code field with MDX highlighting for the body if your loader parses YAML. For files that export metadata in JavaScript, use a source-only collection. Give access to executable MDX only to trusted authors.' },
    { question: 'Does the starter run MDX?', answer: 'No. It reads .md files, parses YAML and renders the body with react-markdown. The Next.js guide covers MDX projects. The default @next/mdx integration does not parse YAML front matter on its own.' },
    { question: 'Does every new post need a route file?', answer: 'No. The starter uses one dynamic route. Its generateStaticParams function lists the Markdown files at build time, so a new post appears after a rebuild.' },
    { question: 'Do I need to deploy on Vercel?', answer: 'No. The example exports static HTML. Serve the out folder on a static host and configure it to rebuild when you push to your publishing branch.' },
  ],
  closing: 'Connect your Next.js blog.',
});

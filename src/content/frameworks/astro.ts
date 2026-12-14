import type { Framework } from '../../components/FrameworkPage.astro';
import demo from './astro-demo.json';

const astro: Framework = {
  slug: 'astro-cms',
  name: 'Astro',
  title: 'CMS for Astro | Edit Markdown in GitHub with Pages CMS',
  description: 'Give writers an editor for Astro content collections. Invite them by email, keep your Markdown in GitHub and try a working Astro blog with local images.',
  heading: 'A CMS for the Astro site you already built.',
  intro: 'Invite writers by email. They edit posts and images in a browser. You keep your Markdown, content collections and GitHub workflow.',

  demo,

  setup: {
    heading: 'From a GitHub repo to a first draft.',
    intro: 'Already have an Astro site? Keep your loader, components and hosting. The only file you add is <code>.pages.yml</code>.',
    steps: [
      { title: 'Open your Astro project', text: 'Sign in with GitHub and choose the repository and branch that hold your posts.', preview: 'repositories' },
      { title: 'Match your collection', text: 'Point Pages CMS at your Markdown folder. Use the example below or let the assistant draft fields from an existing post.', preview: 'assistant' },
      { title: 'Invite a writer for free', text: 'Send an email invitation. Your writer can open a post, replace its cover and save without a GitHub account.', preview: 'invite' },
    ],
  },

  files: {
    heading: 'The same post, in GitHub and Pages CMS.',
    text: 'Open “Swimming before sunrise” and change its description. The edit goes into the front matter of <code>swimming-before-sunrise.md</code>. The cover stays in <code>src/assets/blog</code>.',
    repo: 'astro-blog',
    collection: 'Blog',
    tree: [
      { name: 'src', depth: 0, folder: true },
      { name: 'assets/blog', depth: 1, folder: true },
      { name: 'content/blog', depth: 1, folder: true },
      ...demo.articles.slice(0, 4).map(post => ({ name: `${post.slug}.md`, depth: 2, highlight: true })),
      { name: 'content.config.ts', depth: 1 },
      { name: '.pages.yml', depth: 0 },
      { name: 'package.json', depth: 0 },
    ],
    entries: demo.articles.slice(0, 4).map(post => ({ title: post.title.en, image: post.image, date: post.date })),
  },

  comparison: {
    heading: 'Which CMS fits your Astro site?',
    lead: 'The choice comes down to where your content lives and what writers need to see as they edit.',
    columns: ['Where content lives', 'How editors work', 'Choose it when'],
    rows: [
      { name: 'Pages CMS', cells: ['Files in GitHub', 'Forms and rich text in a separate app', 'Your writers need email access to Markdown you already have.'] },
      { name: 'Keystatic', cells: ['Local files or GitHub', 'An admin area inside your Astro site', 'You want to configure the editor in TypeScript and run it locally.'] },
      { name: 'TinaCMS', href: '/compare/tina/', cells: ['Files in Git', 'Visual editing for connected components', 'Editors need to see the page layout as they write.'] },
      { name: 'Sanity', href: '/compare/sanity/', cells: ['Sanity’s Content Lake', 'A customizable studio', 'The same structured content feeds your website and other apps.'] },
    ],
    reviewed: 'December 2026',
    sources: [
      { label: 'Keystatic', href: 'https://keystatic.com/docs/installation-astro' },
      { label: 'TinaCMS', href: 'https://tina.io/docs/frameworks/astro' },
      { label: 'Sanity', href: 'https://www.sanity.io/docs/astro/introduction' },
    ],
  },

  faqs: [
    { question: 'Will this work with my existing Astro content collections?', answer: 'Yes, if they read files from GitHub. Match a glob() loader to a collection or a file() loader to a data file. Your Astro schema still runs at build time. Content fetched from a remote API stays with that provider.' },
    { question: 'Do I need an Astro integration or a server adapter?', answer: 'No. Pages CMS runs separately and commits to GitHub. Your static site can keep its existing build and hosting.' },
    { question: 'What happens to MDX components?', answer: 'Simple tags such as <Callout /> appear as source blocks in rich text. For imports, expressions or complex props, choose a code field with MDX highlighting. Pages CMS does not render your components in the editor.' },
    { question: 'Can I use Astro’s image() helper?', answer: 'Yes. The starter stores images in src/assets/blog and writes a relative path into each post. Keep posts at the same folder depth for that mapping. For images in public, store a public URL instead.' },
    { question: 'Can I review changes before they go live?', answer: 'Save to a separate branch, review the changes in GitHub and merge when ready. Pro roles can restrict a writer to that branch. On a production branch, a save can trigger a deployment if your host builds on push.' },
    { question: 'What does it cost to invite a client?', answer: 'Email invitations are free. Collaborators can edit all the content you expose by default. Pro costs US$29 per project per month and lets you limit a client to specific collections, media and branches.' },
  ],

  closing: 'Invite your first writer.',
};

export default astro;

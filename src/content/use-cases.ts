import type { Blog } from '../lib/blog-starter';
import type { SetupStep } from '../components/SetupSteps.astro';

interface UseCase {
  title: string;
  description: string;
  heading: string;
  intro: string;
  example: Blog;
  setup: string;
  steps: SetupStep[];
  detail: string;
  explanation: string;
  links: [string, string][];
  faqs: { question: string; answer: string }[];
  closing: string;
}

export const useCases = {
  'vercel-cms': {
    title: 'CMS for Vercel sites',
    description: 'Edit Markdown in the GitHub repository behind your Vercel site. Review a saved change in a Vercel preview deployment before merging it to production.',
    heading: 'A CMS for your Vercel site.',
    intro: 'Give writers an editor for the Markdown in your GitHub repository. Save on a branch, open the Vercel preview and check the page before you publish.',
    example: 'nextjs',
    setup: 'From a headline edit to a Vercel preview.',
    steps: [
      { title: 'Open the source', text: 'In Pages CMS, open the GitHub repository connected to your Vercel project. Choose a branch with preview deployments enabled.', preview: 'repositories' },
      { title: 'Edit a post', text: 'Map <code>content/posts</code> in <code>.pages.yml</code>. Change the headline and save. Pages CMS commits the Markdown file to your branch.', preview: 'editor' },
      { title: 'Check the preview', text: 'Find the commit in Vercel Deployments. Check the headline on the post and the blog index. Merge into your production branch when it’s ready.', preview: 'activity' },
    ],
    detail: 'Where does Next.js find the post?',
    explanation: 'This Next.js blog reads files from <code>content/posts</code> at build time. If your app lives in <code>apps/web</code>, set the collection path to <code>apps/web/content/posts</code> and the upload folder to <code>apps/web/public/uploads</code>. Keep <code>.pages.yml</code> at the repository root.',
    links: [['Read the deployment guide', '/docs/guides/publishing/#vercel'], ['Explore Next.js', '/nextjs-cms/']],
    faqs: [
      { question: 'Do I have to deploy Pages CMS on Vercel too?', answer: 'No. You can use the hosted editor with the GitHub repository Vercel already builds. Self-hosting the editor is a separate choice.' },
      { question: 'Does Vercel show unsaved edits?', answer: 'Vercel builds a saved commit. Your draft stays in the editor until you save. Check which branch Vercel publishes before making a change.' },
      { question: 'Why did my save skip the build?', answer: 'Match the commit in GitHub to the deployment. Check branch settings, ignored build steps and whether a monorepo change affects the project. For private repositories, check that Vercel accepts the commit author.' },
      { question: 'Can I edit content that Next.js reads from a database?', answer: 'Pages CMS edits repository files. If your pages fetch content from a database at runtime, keep using an editor connected to that database.' },
    ],
    closing: 'Connect your Vercel site.',
  },
  'github-pages-cms': {
    title: 'CMS for GitHub Pages',
    description: 'Give writers a browser editor for GitHub Pages. Map Jekyll posts and images, check the publishing source and follow an edit through GitHub Actions.',
    heading: 'A CMS for GitHub Pages.',
    intro: 'Let a writer update a Jekyll post or replace a photo without learning Git. Pages CMS saves the files to GitHub, where your usual Pages build publishes them.',
    example: 'jekyll',
    setup: 'Find the files GitHub Pages publishes.',
    steps: [
      { title: 'Check Settings → Pages', text: 'For a branch build, find the publishing branch and folder. For GitHub Actions, check which files the workflow builds and which branch triggers it.', preview: 'repositories' },
      { title: 'Map your posts', text: 'Use <code>_posts</code> for a Jekyll site at the root or <code>docs/_posts</code> for a site in <code>docs</code>. Keep the date prefix when creating posts.', preview: 'assistant' },
      { title: 'Check the live page', text: 'Replace a cover, save and follow the deployment in GitHub Actions. Open the published post and check that the new image loads.', preview: 'gallery' },
    ],
    detail: 'Keep images working under a project URL.',
    explanation: 'For a site at <code>owner.github.io/travel/</code>, this example stores the cover as <code>/assets/uploads/coast.jpg</code>. Set Jekyll’s base URL to <code>/travel</code> and render the cover with <code>{{ page.cover | relative_url }}</code> so the published path includes the project name exactly once.',
    links: [['Read the publishing guide', '/docs/guides/publishing/#github-pages'], ['Explore Jekyll', '/jekyll-cms/']],
    faqs: [
      { question: 'Do writers need GitHub accounts?', answer: 'A project manager connects the repository. Writers can accept an email invitation and edit in Pages CMS without a GitHub account.' },
      { question: 'What if my workflow publishes a gh-pages branch?', answer: 'If that branch contains generated HTML, choose the source branch in Pages CMS. The next build can overwrite changes made directly to generated files.' },
      { question: 'Can I use GitHub Pages with another framework?', answer: 'Yes. Map the files your generator reads and keep the workflow that builds and deploys them. Astro, Hugo and Eleventy can all publish static output.' },
      { question: 'Will a save publish immediately?', answer: 'A save creates a commit. If it matches the publishing branch and build rules, the next successful deployment makes the change public. Use a separate branch for review.' },
    ],
    closing: 'Open your GitHub Pages project.',
  },
  'netlify-cms': {
    title: 'CMS for Netlify sites',
    description: 'Edit Markdown and images in GitHub with Pages CMS. Check the changes in a Netlify Deploy Preview before publishing them to your production site.',
    heading: 'A CMS for your Netlify site.',
    intro: 'Let writers edit posts and images in Pages CMS. Each save creates a GitHub commit. Open a pull request to see the changes on your site with a Netlify Deploy Preview.',
    example: 'eleventy',
    setup: 'Review a new cover before it goes live.',
    steps: [
      { title: 'Choose a branch', text: 'Create a branch in the GitHub repository Netlify builds. Open that branch in Pages CMS and map your posts and images in <code>.pages.yml</code>.', preview: 'repositories' },
      { title: 'Replace the cover', text: 'Open a post, choose a photo and save. In this Eleventy blog, the image lives in <code>src/images</code> and the post stores its URL in the <code>cover</code> field.', preview: 'gallery' },
      { title: 'Review the page', text: 'Open a pull request in GitHub against the production branch. Follow the Netlify preview link and check the cover on the post. Merge when it looks right.', preview: 'activity' },
    ],
    detail: 'Which files should writers edit?',
    explanation: 'Eleventy reads <code>src/posts</code> and copies <code>src/images/coast.jpg</code> to <code>_site/images/coast.jpg</code>. Netlify publishes <code>_site</code>, so the browser needs <code>/images/coast.jpg</code>. The two media settings below tell Pages CMS where to put the photo and which path to write into the post.',
    links: [['Read the Eleventy guide', '/docs/integrations/eleventy/'], ['Netlify Deploy Previews', 'https://docs.netlify.com/deploy/deploy-types/deploy-previews/']],
    faqs: [
      { question: 'Is this the project formerly called Netlify CMS?', answer: 'No. Netlify CMS became Decap CMS. Pages CMS is a separate open-source editor for files in GitHub. You can use the hosted editor without adding an admin page to your Netlify site.' },
      { question: 'Can I keep my current Netlify build settings?', answer: 'Yes, if the site already builds from those files. For this Eleventy starter, the build command is npm run build and the publish directory is _site.' },
      { question: 'Does every save create a Deploy Preview?', answer: 'A save commits to your selected branch. With Deploy Previews enabled, Netlify builds eligible pull requests. Further saves on the same branch update the preview for that pull request.' },
      { question: 'Can my writer make edits without a GitHub account?', answer: 'Yes. A project manager can invite writers by email. A teammate with GitHub access can open and merge the pull request.' },
    ],
    closing: 'Connect your Netlify site.',
  },
  'cloudflare-pages-cms': {
    title: 'CMS for Cloudflare Pages',
    description: 'Edit Hugo posts in GitHub with Pages CMS. Share a Cloudflare Pages branch preview with your team and check images and drafts before publishing.',
    heading: 'A CMS for Cloudflare Pages.',
    intro: 'Give your team one preview link for a story in progress. Writers save Markdown to a GitHub branch. Cloudflare Pages rebuilds the site and updates the branch preview.',
    example: 'hugo',
    setup: 'Share one link through every revision.',
    steps: [
      { title: 'Choose a review branch', text: 'For a Cloudflare Pages project connected to GitHub, enable preview builds for a branch such as <code>review</code>. Select the same branch in Pages CMS.', preview: 'repositories' },
      { title: 'Save a revision', text: 'Edit an existing post and save. For a new post in this Hugo starter, clear <strong>Draft</strong> on the review branch and check the publish date so Hugo includes it.', preview: 'editor' },
      { title: 'Share the branch URL', text: 'In Cloudflare Pages, open the deployment details and copy the branch alias. Each successful preview build updates that link. Merge into the production branch to publish.', preview: 'activity' },
    ],
    detail: 'Why is a post missing from the preview?',
    explanation: 'A Cloudflare Pages preview runs your build. Hugo normally skips posts marked as drafts, even on a review branch. In this example, <code>.pages.yml</code> starts new posts with <code>draft: true</code>. The saved post has <code>draft: false</code>, so Hugo can include it once its date arrives.',
    links: [['Read the Hugo guide', '/docs/integrations/hugo/'], ['Cloudflare preview deployments', 'https://developers.cloudflare.com/pages/configuration/preview-deployments/']],
    faqs: [
      { question: 'Which preview URL should I share?', answer: 'For a project named field-notes and a branch named review, share review.field-notes.pages.dev to show the latest successful preview. To review a specific version, copy that deployment’s unique URL instead.' },
      { question: 'Is a preview private?', answer: 'Cloudflare Pages preview URLs are public by default. Configure Cloudflare Access for previews before sharing sensitive work. An invitation to the editor only controls access to Pages CMS.' },
      { question: 'Where do Hugo posts and images go?', answer: 'This starter stores posts in content/posts and images in static/uploads. Hugo builds the site into public. Cloudflare Pages serves that output after a successful deployment.' },
      { question: 'What if I use Direct Upload?', answer: 'Pages CMS still saves to GitHub. Your existing workflow needs to build and upload the result to Cloudflare Pages. A GitHub commit alone won’t start a Direct Upload.' },
    ],
    closing: 'Connect your Cloudflare Pages site.',
  },
  'static-site-cms': {
    title: 'Static site CMS for Markdown and data files',
    description: 'Add a CMS to an existing static site. Map Markdown posts, data files and images to editing forms, then keep building with Astro, Hugo, Jekyll or Eleventy.',
    heading: 'Give your static site an editor.',
    intro: 'Your site already knows how to turn files into pages. Pages CMS gives writers a form for those files, from a Markdown post to the list of speakers on your homepage.',
    example: 'eleventy',
    setup: 'What should your team be able to edit?',
    steps: [
      { title: 'A folder of posts', text: 'Use a collection for repeated content. Each file in <code>src/posts</code> becomes an entry with a title, cover image and body.', preview: 'editor' },
      { title: 'One shared file', text: 'Map a single YAML, JSON or TOML file for site settings. Give editors a field for each value your templates use, such as the footer text.', preview: 'form' },
      { title: 'Images', text: 'Choose where uploads go in Git and which URL the browser needs. In this Eleventy site, <code>src/images</code> becomes <code>/images</code>.', preview: 'gallery' },
    ],
    detail: 'One post in an Eleventy site.',
    explanation: 'The configuration on the left turns the front matter on the right into fields. When a writer saves a new title, Eleventy reads it from the same Markdown file on its next build. Your layouts and build command stay in place.',
    links: [['Find your framework', '/frameworks/'], ['Compare CMS options', '/compare/']],
    faqs: [
      { question: 'Which static site generators work with Pages CMS?', answer: 'Any generator that reads supported files in GitHub can use it. Astro, Jekyll, Hugo and Eleventy each have a working starter and a setup guide.' },
      { question: 'Do I need to add JavaScript to the public site?', answer: 'No. Writers open a separate editor. Visitors get the HTML your generator already produces.' },
      { question: 'What if my copy is inside HTML or React components?', answer: 'Move just the text you want writers to change into a Markdown or data file and read it in the template. For direct visual layout editing, a page builder is a better fit.' },
      { question: 'Where can I host the site?', answer: 'Keep any host that serves your generated site. Connect your build to changes on the publishing branch, or rebuild and upload the output yourself.' },
    ],
    closing: 'Add an editor to your static site.',
  },
  'git-based-cms': {
    title: 'Git-based CMS for GitHub repositories',
    description: 'Give writers an editor while keeping content in GitHub. See how a draft becomes a commit, review the diff on a branch and undo a published change.',
    heading: 'A Git-based CMS for GitHub.',
    intro: 'Writers work in a browser. Developers see the Markdown changes in GitHub, alongside the code. Every save creates a commit you can review or revert.',
    example: 'hugo',
    setup: 'How a draft becomes a pull request.',
    steps: [
      { title: 'Pick a branch', text: 'Create a review branch in GitHub and select it in Pages CMS. Configure the content your team edits and invite a writer by email.', preview: 'invite' },
      { title: 'Save the edit', text: 'A writer changes a title and saves. The commit goes to the selected branch. Anyone reviewing the file can see the old and new titles.', preview: 'activity' },
      { title: 'Review in GitHub', text: 'Open a pull request in GitHub. Review the diff and any build preview, then merge when your checks pass. Your publishing workflow takes it from there.', preview: 'repositories' },
    ],
    detail: 'What goes into Git?',
    explanation: 'In this Hugo blog, <code>.pages.yml</code> describes the editor. The Markdown file holds the post. A writer can change the title without changing the configuration or touching a layout. To undo a published edit, revert its commit in Git and publish the correction.',
    links: [['See the Hugo setup', '/hugo-cms/'], ['Compare Git-based editors', '/compare/decap/']],
    faqs: [
      { question: 'Does saving open a pull request?', answer: 'Saving creates a commit on the selected branch. Open the pull request in GitHub if your team reviews changes before merging.' },
      { question: 'Can I use GitLab or Bitbucket?', answer: 'Pages CMS currently connects to GitHub repositories only.' },
      { question: 'What happens if I stop using the CMS?', answer: 'Your content, media stored in Git and revision history stay in the repository. You can continue editing files in GitHub or a local editor.' },
      { question: 'When would I choose an API-based CMS?', answer: 'If several apps need to fetch the same content at runtime, a shared content service may fit better. A Git-based CMS works well when your site already reads files from a repository.' },
    ],
    closing: 'Connect your GitHub repository.',
  },
} satisfies Record<string, UseCase>;

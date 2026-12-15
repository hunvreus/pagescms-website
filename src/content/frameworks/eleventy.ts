import { blogPage } from './blog';

export default blogPage('eleventy', {
  name: 'Eleventy',
  title: 'CMS for Eleventy (11ty) | Edit Markdown with Pages CMS',
  description: 'Give writers a browser editor for Eleventy posts. Try an 11ty starter with Markdown, directory data, a Liquid post list and images copied into the build.',
  heading: 'A CMS for your Eleventy site.',
  intro: 'Writers edit Markdown and upload covers. Eleventy adds each new story to the post list using the same directory data and Liquid templates you use locally.',
  setup: {
    heading: 'Put new posts in the right collection.',
    intro: 'The starter reads <code>src/posts</code>. The directory data file gives each story the <code>posts</code> tag and a layout, so writers can leave both to Eleventy.',
    steps: [
      { title: 'Find the input folder', text: 'Open your repository. Check the input directory in your Eleventy configuration and find the posts your site builds.', preview: 'repositories' },
      { title: 'Configure the form', text: 'Set the collection path and the cover field in <code>.pages.yml</code>. Match the image output path to your passthrough copy rule.', preview: 'assistant' },
      { title: 'Invite a writer', text: 'Invite a writer to add a story and a cover. Pull the commit, run <code>npx @11ty/eleventy --serve</code> and follow the new link from the homepage.', preview: 'invite' },
    ],
  },
  fileHeading: 'Give writers a list of posts.',
  fileText: 'Writers open a story by title in Pages CMS. Eleventy gets the tag and layout from <code>src/posts/posts.json</code>, so writers can leave those details out of each post.',
  benefits: {
    content: 'Keep Markdown and images in GitHub. Eleventy still applies the layout and tags from your directory data file.',
    editor: 'Invite writers by email to edit a post and choose its cover without looking up an image path.',
    deployment: 'Each save creates a Git commit. Your next Eleventy build updates the post and the pages that list it.',
  },
  starter: 'Start with a working 11ty blog with four stories. Change a description in Pages CMS and rebuild. The homepage picks up the new text from the Markdown file.',
  faqs: [
    { question: 'Can I use a different input directory?', answer: 'Yes. Change the collection and media input paths to match the folders in your repository. The media output should match the URL after Eleventy copies the images.' },
    { question: 'Why does a post build but never appear on the homepage?', answer: 'Check the tag that your list template uses. A template reading collections.blog needs a blog tag. This starter assigns posts in the directory data file and reads collections.posts.' },
    { question: 'Can editors choose their own tags?', answer: 'Yes. Add a string field named tags with list enabled. Keep the shared collection tag in your directory data if every post belongs on the same list.' },
    { question: 'Can I keep Nunjucks or Liquid layouts?', answer: 'Yes. Pages CMS changes the files you expose. Keep your layouts and filters in the repository. The starter uses Liquid for layouts and treats the post body as plain Markdown.' },
  ],
  closing: 'Open your Eleventy posts in Pages CMS.',
});

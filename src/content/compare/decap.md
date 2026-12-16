### Can Pages CMS import a Decap configuration?

Yes. Choose [Configuration → Import](/docs/migration/decap/) to convert a Decap or Netlify CMS YAML file to a .pages.yml draft in your browser. Review the draft before saving. Custom widgets, localization and external media may need manual setup.

### Do editors need GitHub accounts?

No. Hosted Pages CMS lets you [invite editors by email](/docs/guides/collaborators/). The project manager connects the GitHub repository, and invited editors sign in to Pages CMS.

### Can I carry over unpublished Decap drafts?

Finish or migrate open drafts and pull requests before switching. Pages CMS saves commits to the selected branch and does not import Decap’s editorial queue.

### Can I keep my Netlify Git Gateway setup?

Pages CMS uses its own sign-in and GitHub integration. Existing Decap projects can still use [Netlify Git Gateway](https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/), which Netlify has deprecated.

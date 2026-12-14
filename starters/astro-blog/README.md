# Astro blog

Use Node 22.23.4 or later. Run `npm install`, then `npm run dev`. The home page renders each Markdown file in `src/content/blog`. Run `npm run build` before deploying.

Create an empty GitHub repository, then run these commands inside this folder. Replace OWNER and REPO.

```bash
git init -b main
git add .gitignore .pages.yml README.md package.json package-lock.json src
git commit -m "Start an Astro blog"
git remote add origin https://github.com/OWNER/REPO.git
git push -u origin main
```

Open https://app.pagescms.org, connect that repository and open Blog. Change the first post's description and save. Inspect the commit on GitHub. Run `git pull --ff-only` and `npm run build` to check the edit locally. The cover path is relative to a post directly inside the blog folder. Keep all posts at that depth.

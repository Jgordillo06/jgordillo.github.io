# Student Portfolio

A professional, responsive student portfolio with a browser-based content editor. Built with HTML, CSS, and JavaScript. No package install, backend, or paid services required.

## Publish on GitHub Pages

1. Open this repository’s **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Choose **main** and **/(root)**, then **Save**.
4. Wait for GitHub’s Pages deployment to finish; the Pages settings show the live URL.

For this repository, the expected project URL is **https://jgordillo06.github.io/jgordillo.github.io/**. The repository name differs from the account’s user-site name (`Jgordillo06.github.io`), so it uses a project URL with a path.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Add your own information without editing the layout

1. Open **edit.html** on your published site, or run the website locally.
2. Fill in your name, introduction, education, projects, experience, skills, and contact links.
3. Select **Preview website** to see your draft.
4. Select **Download data.js**.
5. On GitHub, choose **Add file → Upload files**, upload the downloaded `data.js` at the repository root to replace the existing file, and commit the change. If your browser names it `data (1).js`, rename it to `data.js` first.
6. GitHub Pages publishes the committed update. Refresh after deployment.

**The editor saves drafts only in your current browser. It does not automatically write to GitHub.** The public site always uses the committed `data.js`; it never shows your browser draft unless you explicitly open a draft preview. The editor is publicly accessible but visitors can only change their own browser draft, not your published website. Use **Back up draft** to move content between devices, and **Import data.json** to restore it.

All starter content is sample copy: replace it with your own truthful information before sharing your portfolio. Blank contact links and résumé links are hidden automatically. No email is published by default.

## Images, résumé, and project links

- Upload images and your résumé PDF into `assets/` using GitHub’s **Add file → Upload files**.
- In the editor, enter paths such as `assets/profile.jpg`, `assets/project.jpg`, or `assets/resume.pdf`.
- You can also upload a profile photo under 1 MB directly in the editor; it will be embedded in `data.js`.
- Project cards accept image URLs or relative paths and optional links to reports, demos, or repositories.
- Use **Full project story** for your role, process, tools, challenges, and results. Project filters are generated from your category names.

## Local preview

With Python installed, open a terminal in this folder and run:

```sh
python -m http.server 8000
```

Open http://localhost:8000 for the portfolio and http://localhost:8000/edit.html for the editor. Use a local web server for reliable editor draft previews rather than opening files directly.

## Files

- `index.html`: public portfolio
- `data.js`: all editable content
- `app.js`: content rendering, filters, mobile navigation, and project dialogs
- `style.css`: responsive visual design
- `edit.html`, `editor.js`, `editor.css`: browser content editor
- `.nojekyll`: serve static files without Jekyll processing

All navigation and assets use relative paths, so the portfolio works both at a GitHub Pages project URL and at a root domain. External links open safely in new tabs. Reduced-motion preferences are respected. The site includes keyboard navigation, visible focus indicators, and semantic page sections.

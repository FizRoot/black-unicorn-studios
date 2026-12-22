# Black Unicorn Studios website

A static, dependency-free website for GitHub Pages.

## Update your details

1. Edit the `studioEmail` value and `projects` list near the top of [`app.js`](app.js). Add your app names, descriptions, categories, Google Play URLs, and App Store URLs. Buttons appear only when you add a store link.
2. Replace the example contact address shown by `studioEmail` with an inbox you monitor.
3. Complete every highlighted `[PLACEHOLDER]` in [`privacy.html`](privacy.html) and [`terms.html`](terms.html). The privacy policy must describe each app's actual collection, sharing, advertising/analytics SDKs, audience, retention, and user choices. Confirm the final wording against your real practices and local requirements.
4. Change the studio description, copy, and visual style in `index.html` and `styles.css` as needed.

## Publish with GitHub Pages

1. Create a GitHub repository for the site and add these files at the repository root.
2. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select your publishing branch (usually `main`) and the `/(root)` folder, then save.
3. Wait for GitHub Pages to publish. The site uses relative asset links and can be hosted at either a user/org site or a project site.
4. Use the resulting HTTPS URLs for your website, privacy policy, and app store listings.

The Google Fonts stylesheet is an optional external request. If you want fully self-hosted assets, remove the font links from the HTML files and change the font variables in `styles.css` to system fonts.

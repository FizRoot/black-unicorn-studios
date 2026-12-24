# Black Unicorn Studios website

A static, dependency-free website for GitHub Pages.

## Update your details

1. Edit the `projects` list near the top of [`app.js`](app.js) when you have releases to feature. Add each app's title, description, platform store URLs, and category.
2. The contact email is set in `app.js`; the phone number is set in `index.html`.
3. The privacy page currently covers this studio website. Before releasing an app, publish accurate app-specific privacy details that describe its actual data collection, sharing, SDKs, audience, retention, and user choices. Add app-specific terms when needed.
4. Change the studio description, copy, and visual style in `index.html` and `styles.css` as needed.

## Publish with GitHub Pages

1. Create a GitHub repository for the site and add these files at the repository root.
2. In the repository, open **Settings → Pages**. Choose **Deploy from a branch**, select your publishing branch (usually `main`) and the `/(root)` folder, then save.
3. Wait for GitHub Pages to publish. The site uses relative asset links and can be hosted at either a user/org site or a project site.
4. Use the resulting HTTPS URLs for your website, privacy policy, and app store listings.

The site uses static HTML, CSS, and JavaScript files and does not need a build step.

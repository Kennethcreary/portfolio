# Kenneth Creary | Business Analysis & Product Operations

This is the review branch of the portfolio. It combines the five original Vercel projects with the newer portfolio photography, client reporting demo, and a sixth project on restaurant order fulfillment.

## Build and preview

The checked-in dist directory is ready for static hosting. The original vercel.json uses the Other preset with no install or build step and dist as the output directory. No environment variables, account credentials, database, or external scripts are needed.

Use Node.js 22.13 or newer to regenerate pages after edits and verify the result.

```sh
node build.mjs
node verify.mjs
```

Serve dist from a local HTTP origin to review the site. All links are root-relative. Each project has a dedicated index page with metadata. The five original hash-based URLs remain supported.

For the browser layout sweep, temporarily copy tests/layout.html into the locally served output and open that page. Remove the copy before packaging. It measures all eight pages at widths of 320, 375, 390, 430, 768, 1024 and 1440 pixels.

## Editing

- dist/content.js holds project descriptions, profile links, workbook samples and the two demo survey responses.
- src/home.mjs holds the introduction, impact figures, previews, work approach and biography.
- src/components.mjs holds reusable navigation, the data-driven dashboard, tables, gallery and journey controls.
- src/artifacts.mjs holds the reconstructed requirements and checks.
- build.mjs writes the homepage, six project pages, sitemap and robots file. Edit the sources above and regenerate instead of hand-editing generated markup.
- dist/app.js handles navigation, workbook switching and the image viewer. dist/style.css is the shared portfolio stylesheet.
- dist/scheduling/ is the independently pre-rendered journal with hydrated React controls. The original journal project retains the editable React component, styles and its export script. In the journal checkout, run node scripts/export-journal.mjs followed by the absolute path of the portfolio’s dist/scheduling directory as an argument. Copy the journal’s public/share.png into that directory if the share card changes.
- The portfolio and journal share the original stacked logo and locally hosted DM Sans. The font license is in dist/fonts/OFL.txt.

## Content boundaries

The restaurant times and percentage changes are estimates. The research session reduction is a team result. The scheduling result counts planned assignments in one reviewed cycle. Interactive tables and the journal use sample data. The nonprofit report is a reconstruction of two test responses. The marketplace is a prototype and the events workflow is in development.

The portfolio canonical and sharing URLs point to the intended Vercel production origin. The standalone journal links to the portfolio on Vercel. The integrated copy uses relative navigation so it can be reviewed before release. Keep QA fixtures outside the deployable output.

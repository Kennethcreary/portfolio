# Operations & Technology Portfolio

Static website files live in `dist/`. This snapshot follows the currently published portfolio and keeps the separate scheduling case study linked rather than copying it.

## Preview locally

From the repository root, run `python -m http.server 8000 --directory dist` and visit `http://localhost:8000/`.

## Deploy with Vercel

Import this repository. Use the repository root and the **Other** framework preset. The included `vercel.json` uses `dist` as the output directory and skips install and build commands. Review a preview deployment before changing production settings.

The original export ZIP remains in the repository for reference.

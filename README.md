# Romani Project archive

This repository builds the static website for
[romani-project.org](https://romani-project.org). The visual React application
is unchanged, but it no longer needs a database or application server.

## Architecture

- Vite and React build the static site.
- [`data/`](data/) contains the editable archive data as CSV tables.
- `src/data/archiveData.json` is generated from those tables.
- Large PDFs, audio, Word, and ZIP files are served from the versioned
  `archive-v1` GitHub Release. Keeping roughly 1 GB of media out of the Pages
  artifact avoids GitHub Pages' 1 GB site limit.
- GitHub Actions publishes the media release and deploys `dist/` to GitHub
  Pages.

There are no runtime API, Strapi, or database requests.

## Local development

```sh
npm ci
npm run dev
```

After editing archive CSV files:

```sh
npm run data:build
npm run build
```

The build validates and regenerates the static data bundle before compiling
the application.

## Deployment

Pushing `master` runs `.github/workflows/pages.yml`. In the repository's
**Settings → Pages**, set **Source** to **GitHub Actions**.

The first migration push also runs `.github/workflows/archive-assets.yml`.
It creates the `archive-v1` release, downloads only missing files listed in
`data/media_manifest.csv` from the legacy server, uploads them to GitHub, and
verifies that all 276 assets exist.

The repository includes `public/CNAME` for `romani-project.org`. Configure that
custom domain in **Settings → Pages** and update DNS only after the Pages
deployment and archive release both succeed.

## Rollback

The exact pre-migration application is preserved by:

- commit `452365f` (`Mark pre-static-migration baseline`)
- annotated tag `pre-static-migration-2026-07-09`

Both references were pushed before migration files were changed.

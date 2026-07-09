# Archive data

The CSV files in this directory are the editable source of truth for the
archive. They replace the former Strapi database. CSV is used because it is
both Git-diffable and directly editable with Excel, Numbers, LibreOffice, or a
text editor.

`archive.xlsx` is a generated, consolidated view of the same tables. Do not
edit it as the only copy of a change; make the change in the corresponding CSV
file so it is retained on the website.

## Tables

- `content_blocks.csv`: Language and Austria page sections.
- `accordion_sections.csv`: History and culture sections.
- `accordion_documents.csv`: Documents belonging to an accordion section.
- `dialects.csv`: One row per localized dialect.
- `dialect_texts.csv`: Audio, transcription, and translation links for a dialect.
- `dialect_materials.csv`: Learning material links for a dialect.
- `publications.csv`: Publication metadata grouped by `category_position`.
- `publication_documents.csv`: Download files belonging to a publication.
- `media_manifest.csv`: All immutable files stored in the `archive-v1` GitHub
  Release, plus their legacy source URL and file size.

All position columns are one-based and must remain consecutive within their
parent group. Related tables join on locale and position columns. File columns
contain only a release asset filename, not a URL.

## Editing

1. Edit the relevant CSV file.
2. Run `npm run data:build`.
3. Run `npm run build`.
4. Commit the CSV and the regenerated `src/data/archiveData.json`.

For a new document, upload the immutable file to the `archive-v1` release,
add it to `media_manifest.csv`, and use its exact filename in the relevant
document table. Existing files should not be replaced in place; add a new
file with a new name so old links remain reproducible.

`scripts/build_static_data.py` validates ordering, relationships, and media
references before generating the data bundle used by React.

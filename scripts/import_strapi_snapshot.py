#!/usr/bin/env python3
"""Convert a one-time Strapi JSON export into the repository CSV schema."""

from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path
from typing import Any, Iterable


SNAPSHOTS = {
    ("language", "de"): "romani-language-de.json",
    ("language", "en"): "romani-language-en.json",
    ("austria", "de"): "romani-austria-de.json",
    ("austria", "en"): "romani-austria-en.json",
    ("dialects", "de"): "romani-dialects-de.json",
    ("dialects", "en"): "romani-dialects-en.json",
    ("history", "de"): "romani-history-de.json",
    ("history", "en"): "romani-history-en.json",
    ("culture", "shared"): "romani-culture.json",
    ("publications", "shared"): "romani-publications.json",
}


def load_snapshot(snapshot_dir: Path, page: str, locale: str) -> list[dict[str, Any]]:
    path = snapshot_dir / SNAPSHOTS[(page, locale)]
    with path.open(encoding="utf-8") as handle:
        payload = json.load(handle)
    return payload["data"]


def write_csv(
    output_dir: Path,
    filename: str,
    fieldnames: list[str],
    rows: Iterable[dict[str, Any]],
) -> None:
    path = output_dir / filename
    with path.open("w", encoding="utf-8", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=fieldnames, lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


def media_attributes(media: Any) -> dict[str, Any] | None:
    if not media:
        return None
    if "attributes" in media:
        return media["attributes"]
    return media


def media_file(media: Any) -> str:
    attributes = media_attributes(media)
    if not attributes or not attributes.get("url"):
        return ""
    return Path(attributes["url"]).name


def media_array(relation: Any) -> list[dict[str, Any]]:
    if not relation:
        return []
    data = relation.get("data")
    if not data:
        return []
    return data if isinstance(data, list) else [data]


def walk_media(value: Any) -> Iterable[dict[str, Any]]:
    if isinstance(value, dict):
        if isinstance(value.get("url"), str) and value["url"].startswith("/uploads/"):
            yield value
        for child in value.values():
            yield from walk_media(child)
    elif isinstance(value, list):
        for child in value:
            yield from walk_media(child)


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--snapshot-dir", type=Path, required=True)
    parser.add_argument("--output-dir", type=Path, default=Path("data"))
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)

    content_rows: list[dict[str, Any]] = []
    for page in ("language", "austria"):
        for locale in ("de", "en"):
            for position, item in enumerate(load_snapshot(args.snapshot_dir, page, locale), 1):
                attributes = item["attributes"]
                pdfs = media_array(attributes.get("TextPDF"))
                content_rows.append(
                    {
                        "page": page,
                        "locale": locale,
                        "position": position,
                        "title": attributes.get("TextTitle") or "",
                        "description": (
                            attributes.get("TextDescription")
                            or attributes.get("TextDescriptipn")
                            or ""
                        ),
                        "document_file": media_file(pdfs[0]) if pdfs else "",
                    }
                )

    write_csv(
        args.output_dir,
        "content_blocks.csv",
        ["page", "locale", "position", "title", "description", "document_file"],
        content_rows,
    )

    accordion_rows: list[dict[str, Any]] = []
    accordion_document_rows: list[dict[str, Any]] = []
    for page, locales in (("history", ("de", "en")), ("culture", ("shared",))):
        for locale in locales:
            for section_position, item in enumerate(
                load_snapshot(args.snapshot_dir, page, locale), 1
            ):
                attributes = item["attributes"]
                accordion_rows.append(
                    {
                        "page": page,
                        "locale": locale,
                        "position": section_position,
                        "title": attributes.get("TextTitle") or "",
                        "description": attributes.get("TextDescription") or "",
                    }
                )
                documents: list[tuple[str, str]] = []
                text_pdfs = media_array(attributes.get("TextPDF"))
                if text_pdfs:
                    pdf = media_attributes(text_pdfs[0]) or {}
                    documents.append((pdf.get("name") or "", media_file(pdf)))
                for document in attributes.get("Documents") or []:
                    pdfs = media_array(document.get("PDF"))
                    if pdfs:
                        pdf = media_attributes(pdfs[0]) or {}
                        documents.append((pdf.get("name") or "", media_file(pdf)))
                for document_position, (name, filename) in enumerate(documents, 1):
                    accordion_document_rows.append(
                        {
                            "page": page,
                            "locale": locale,
                            "section_position": section_position,
                            "position": document_position,
                            "name": name,
                            "file": filename,
                        }
                    )

    write_csv(
        args.output_dir,
        "accordion_sections.csv",
        ["page", "locale", "position", "title", "description"],
        accordion_rows,
    )
    write_csv(
        args.output_dir,
        "accordion_documents.csv",
        ["page", "locale", "section_position", "position", "name", "file"],
        accordion_document_rows,
    )

    dialect_rows: list[dict[str, Any]] = []
    dialect_text_rows: list[dict[str, Any]] = []
    dialect_material_rows: list[dict[str, Any]] = []
    for locale in ("de", "en"):
        for dialect_position, item in enumerate(
            load_snapshot(args.snapshot_dir, "dialects", locale), 1
        ):
            attributes = item["attributes"]
            is_german = "Dialekt" in attributes
            dialect_rows.append(
                {
                    "locale": locale,
                    "position": dialect_position,
                    "dialect": attributes.get("Dialekt" if is_german else "Dialect") or "",
                    "denomination": attributes.get(
                        "Bezeichnung" if is_german else "Denomination"
                    )
                    or "",
                    "group": attributes.get("Gruppe" if is_german else "Group") or "",
                    "distribution": attributes.get(
                        "Verbreitung" if is_german else "Distribution"
                    )
                    or "",
                    "austria": attributes.get("AT") or "",
                    "austria_size": attributes.get(
                        "ATAnzahl" if is_german else "ATSize"
                    )
                    or "",
                    "lexic_description": attributes.get(
                        "Lexik" if is_german else "Lexic"
                    )
                    or "",
                    "lexic_url": attributes.get("LexikURL" if is_german else "LexicURL")
                    or "",
                    "learning": attributes.get("Lernen" if is_german else "Learning")
                    or "",
                    "texts": attributes.get("Texte" if is_german else "Texts") or "",
                }
            )
            for position, text in enumerate(attributes.get("Text") or [], 1):
                files = media_array(text.get("Files"))
                dialect_text_rows.append(
                    {
                        "locale": locale,
                        "dialect_position": dialect_position,
                        "position": position,
                        "title": text.get("Title") or "",
                        "title_info": text.get("TitleInfo") or "",
                        "audio_file": media_file(files[0]) if len(files) > 0 else "",
                        "transcription_file": media_file(files[1]) if len(files) > 1 else "",
                        "translation_file": media_file(files[2]) if len(files) > 2 else "",
                    }
                )
            for position, material in enumerate(attributes.get("Material") or [], 1):
                files = media_array(material.get("Files"))
                dialect_material_rows.append(
                    {
                        "locale": locale,
                        "dialect_position": dialect_position,
                        "position": position,
                        "name": material.get("Title") or "",
                        "file": media_file(files[0]) if files else "",
                    }
                )

    write_csv(
        args.output_dir,
        "dialects.csv",
        [
            "locale",
            "position",
            "dialect",
            "denomination",
            "group",
            "distribution",
            "austria",
            "austria_size",
            "lexic_description",
            "lexic_url",
            "learning",
            "texts",
        ],
        dialect_rows,
    )
    write_csv(
        args.output_dir,
        "dialect_texts.csv",
        [
            "locale",
            "dialect_position",
            "position",
            "title",
            "title_info",
            "audio_file",
            "transcription_file",
            "translation_file",
        ],
        dialect_text_rows,
    )
    write_csv(
        args.output_dir,
        "dialect_materials.csv",
        ["locale", "dialect_position", "position", "name", "file"],
        dialect_material_rows,
    )

    publication_rows: list[dict[str, Any]] = []
    publication_document_rows: list[dict[str, Any]] = []
    for category_position, item in enumerate(
        load_snapshot(args.snapshot_dir, "publications", "shared"), 1
    ):
        for position, publication in enumerate(item["attributes"]["Publications"], 1):
            publication_rows.append(
                {
                    "category_position": category_position,
                    "position": position,
                    "author": publication.get("Author")
                    or publication.get("Authors")
                    or "",
                    "title": publication.get("Title") or "",
                    "year": publication.get("Year") or "",
                    "place": publication.get("Place") or "",
                    "publisher": publication.get("Publisher") or "",
                    "url": publication.get("URL") or "",
                    "anthology_journal": publication.get("AnthologyJournal") or "",
                    "pages": publication.get("Pages") or "",
                }
            )
            for document_position, pdf in enumerate(
                media_array(publication.get("PDF")), 1
            ):
                publication_document_rows.append(
                    {
                        "category_position": category_position,
                        "publication_position": position,
                        "position": document_position,
                        "file": media_file(pdf),
                    }
                )

    write_csv(
        args.output_dir,
        "publications.csv",
        [
            "category_position",
            "position",
            "author",
            "title",
            "year",
            "place",
            "publisher",
            "url",
            "anthology_journal",
            "pages",
        ],
        publication_rows,
    )
    write_csv(
        args.output_dir,
        "publication_documents.csv",
        ["category_position", "publication_position", "position", "file"],
        publication_document_rows,
    )

    media_by_url: dict[str, dict[str, Any]] = {}
    for page, locale in SNAPSHOTS:
        for item in load_snapshot(args.snapshot_dir, page, locale):
            for media in walk_media(item):
                media_by_url[media["url"]] = media
    media_rows = [
        {
            "file": Path(url).name,
            "source_url": f"https://mlg-manager.com{url}",
            "mime_type": attributes.get("mime") or "",
            "size_kb": attributes.get("size") or "",
        }
        for url, attributes in sorted(media_by_url.items())
    ]
    write_csv(
        args.output_dir,
        "media_manifest.csv",
        ["file", "source_url", "mime_type", "size_kb"],
        media_rows,
    )


if __name__ == "__main__":
    main()

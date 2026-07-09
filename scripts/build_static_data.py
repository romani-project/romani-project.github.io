#!/usr/bin/env python3
"""Validate the CSV source of truth and generate the React data bundle."""

from __future__ import annotations

import argparse
import csv
import json
from collections import defaultdict
from pathlib import Path
from typing import Any
from urllib.parse import quote


RELEASE_BASE_URL = (
    "https://github.com/romani-project/romani-project.github.io/"
    "releases/download/archive-v1/"
)


def rows(data_dir: Path, filename: str) -> list[dict[str, str]]:
    with (data_dir / filename).open(encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def position(row: dict[str, str], field: str = "position") -> int:
    return int(row[field])


def media_url(filename: str) -> str | None:
    return f"{RELEASE_BASE_URL}{quote(filename)}" if filename else None


def validate_positions(
    records: list[dict[str, str]], group_fields: tuple[str, ...], label: str
) -> None:
    groups: dict[tuple[str, ...], list[int]] = defaultdict(list)
    for record in records:
        groups[tuple(record[field] for field in group_fields)].append(position(record))
    for group, positions in groups.items():
        expected = list(range(1, len(positions) + 1))
        if sorted(positions) != expected:
            raise ValueError(f"{label} positions for {group} are {positions}, expected {expected}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--data-dir", type=Path, default=Path("data"))
    parser.add_argument(
        "--output", type=Path, default=Path("src/data/archiveData.json")
    )
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()

    content = rows(args.data_dir, "content_blocks.csv")
    sections = rows(args.data_dir, "accordion_sections.csv")
    section_documents = rows(args.data_dir, "accordion_documents.csv")
    dialects = rows(args.data_dir, "dialects.csv")
    dialect_texts = rows(args.data_dir, "dialect_texts.csv")
    dialect_materials = rows(args.data_dir, "dialect_materials.csv")
    publications = rows(args.data_dir, "publications.csv")
    publication_documents = rows(args.data_dir, "publication_documents.csv")
    manifest = rows(args.data_dir, "media_manifest.csv")

    validate_positions(content, ("page", "locale"), "content block")
    validate_positions(sections, ("page", "locale"), "accordion section")
    validate_positions(
        section_documents,
        ("page", "locale", "section_position"),
        "accordion document",
    )
    validate_positions(dialects, ("locale",), "dialect")
    validate_positions(dialect_texts, ("locale", "dialect_position"), "dialect text")
    validate_positions(
        dialect_materials, ("locale", "dialect_position"), "dialect material"
    )
    validate_positions(publications, ("category_position",), "publication")
    validate_positions(
        publication_documents,
        ("category_position", "publication_position"),
        "publication document",
    )

    known_media = {row["file"] for row in manifest}
    referenced_media: set[str] = set()
    for table, fields in (
        (content, ("document_file",)),
        (section_documents, ("file",)),
        (
            dialect_texts,
            ("audio_file", "transcription_file", "translation_file"),
        ),
        (dialect_materials, ("file",)),
        (publication_documents, ("file",)),
    ):
        for row in table:
            referenced_media.update(row[field] for field in fields if row[field])
    missing_media = referenced_media - known_media
    if missing_media:
        raise ValueError(f"Referenced files missing from media_manifest.csv: {missing_media}")

    result: dict[str, Any] = {
        page: {"de": [], "en": []}
        for page in ("language", "austria", "history", "culture", "dialects", "publications")
    }

    for page in ("language", "austria"):
        for locale in ("de", "en"):
            page_rows = sorted(
                (r for r in content if r["page"] == page and r["locale"] == locale),
                key=position,
            )
            result[page][locale] = [
                {
                    "TextTitle": row["title"],
                    "TextDescription": row["description"],
                    "pdfUrl": media_url(row["document_file"]),
                }
                for row in page_rows
            ]

    section_documents_by_key: dict[tuple[str, str, int], list[dict[str, str]]] = (
        defaultdict(list)
    )
    for document in section_documents:
        key = (
            document["page"],
            document["locale"],
            int(document["section_position"]),
        )
        section_documents_by_key[key].append(document)

    for page in ("history", "culture"):
        source_locales = ("de", "en") if page == "history" else ("shared",)
        for source_locale in source_locales:
            page_sections = sorted(
                (
                    r
                    for r in sections
                    if r["page"] == page and r["locale"] == source_locale
                ),
                key=position,
            )
            values = []
            for section in page_sections:
                documents = sorted(
                    section_documents_by_key[
                        (page, source_locale, position(section))
                    ],
                    key=position,
                )
                values.append(
                    {
                        "Title": section["title"],
                        "Info": section["description"],
                        "PdfData": [
                            {"name": document["name"], "link": media_url(document["file"])}
                            for document in documents
                        ],
                    }
                )
            target_locales = ("de", "en") if source_locale == "shared" else (source_locale,)
            for target_locale in target_locales:
                result[page][target_locale] = values

    dialect_texts_by_key: dict[tuple[str, int], list[dict[str, str]]] = defaultdict(list)
    for text in dialect_texts:
        dialect_texts_by_key[(text["locale"], int(text["dialect_position"]))].append(
            text
        )
    dialect_materials_by_key: dict[tuple[str, int], list[dict[str, str]]] = (
        defaultdict(list)
    )
    for material in dialect_materials:
        dialect_materials_by_key[
            (material["locale"], int(material["dialect_position"]))
        ].append(material)

    for locale in ("de", "en"):
        values = []
        for dialect in sorted(
            (r for r in dialects if r["locale"] == locale), key=position
        ):
            key = (locale, position(dialect))
            values.append(
                {
                    "AT": dialect["austria"],
                    "ATSize": dialect["austria_size"],
                    "dialect": dialect["dialect"],
                    "denomination": dialect["denomination"],
                    "group": dialect["group"],
                    "distribution": dialect["distribution"],
                    "lexic": {
                        "description": dialect["lexic_description"],
                        "lexikUrl": dialect["lexic_url"],
                    },
                    "text": [
                        {
                            "title": text["title"],
                            "titleInfo": text["title_info"],
                            "audioLink": media_url(text["audio_file"]),
                            "transcriptionLink": media_url(text["transcription_file"]),
                            "transcriptTranslationLink": media_url(
                                text["translation_file"]
                            ),
                        }
                        for text in sorted(dialect_texts_by_key[key], key=position)
                    ],
                    "learning": dialect["learning"],
                    "texts": dialect["texts"],
                    "materials": [
                        {
                            "pdfName": material["name"],
                            "pdfLink": media_url(material["file"]),
                        }
                        for material in sorted(dialect_materials_by_key[key], key=position)
                    ],
                }
            )
        result["dialects"][locale] = values

    documents_by_publication: dict[tuple[int, int], list[dict[str, str]]] = defaultdict(
        list
    )
    for document in publication_documents:
        documents_by_publication[
            (
                int(document["category_position"]),
                int(document["publication_position"]),
            )
        ].append(document)
    publication_categories: list[list[dict[str, Any]]] = []
    category_count = max(int(r["category_position"]) for r in publications)
    for category_position in range(1, category_count + 1):
        category = []
        for publication in sorted(
            (
                r
                for r in publications
                if int(r["category_position"]) == category_position
            ),
            key=position,
        ):
            documents = sorted(
                documents_by_publication[
                    (category_position, position(publication))
                ],
                key=position,
            )
            category.append(
                {
                    "Author": publication["author"],
                    "Title": publication["title"],
                    "Year": publication["year"],
                    "Place": publication["place"],
                    "Publisher": publication["publisher"],
                    "URL": publication["url"],
                    "AnthologyJournal": publication["anthology_journal"],
                    "Pages": publication["pages"],
                    "PdfLinks": [media_url(document["file"]) for document in documents],
                }
            )
        publication_categories.append(category)
    result["publications"]["de"] = publication_categories
    result["publications"]["en"] = publication_categories

    rendered = json.dumps(result, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        if not args.output.exists() or args.output.read_text(encoding="utf-8") != rendered:
            raise SystemExit(
                f"{args.output} is stale; run scripts/build_static_data.py"
            )
        return
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(rendered, encoding="utf-8")


if __name__ == "__main__":
    main()

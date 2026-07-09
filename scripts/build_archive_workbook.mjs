#!/usr/bin/env node

import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const dataDir = path.resolve(process.argv[2] ?? "data");
const outputPath = path.resolve(process.argv[3] ?? "data/archive.xlsx");
const previewDir = path.resolve(process.argv[4] ?? "/tmp/romani-archive-workbook-previews");

const sources = [
  ["Content blocks", "content_blocks.csv"],
  ["Accordion sections", "accordion_sections.csv"],
  ["Accordion documents", "accordion_documents.csv"],
  ["Dialects", "dialects.csv"],
  ["Dialect texts", "dialect_texts.csv"],
  ["Dialect materials", "dialect_materials.csv"],
  ["Publications", "publications.csv"],
  ["Publication documents", "publication_documents.csv"],
  ["Media manifest", "media_manifest.csv"],
];

const columnWidths = {
  "Content blocks": [12, 10, 10, 28, 80, 50],
  "Accordion sections": [12, 10, 10, 35, 90],
  "Accordion documents": [12, 10, 18, 10, 45, 60],
  Dialects: [10, 10, 25, 42, 18, 45, 55, 30, 70, 45, 80, 80],
  "Dialect texts": [10, 18, 10, 35, 24, 50, 50, 50],
  "Dialect materials": [10, 18, 10, 45, 60],
  Publications: [18, 10, 55, 80, 12, 24, 35, 55, 50, 18],
  "Publication documents": [18, 22, 10, 65],
  "Media manifest": [65, 85, 45, 14],
};

const workbook = Workbook.create();
for (const [sheetName, filename] of sources) {
  const csvText = await fs.readFile(path.join(dataDir, filename), "utf8");
  await workbook.fromCSV(csvText, { sheetName });
  const sheet = workbook.worksheets.getItem(sheetName);
  const used = sheet.getUsedRange();
  sheet.showGridLines = false;
  sheet.freezePanes.freezeRows(1);
  used.format.font = { name: "Arial", size: 10, color: "#1F2937" };
  used.format.verticalAlignment = "top";
  used.format.wrapText = true;
  used.format.autofitColumns();
  columnWidths[sheetName].forEach((width, index) => {
    used.getColumn(index).format.columnWidth = width;
  });
  used.format.autofitRows();
  const header = used.getRow(0);
  header.format = {
    fill: "#1E4D8F",
    font: { name: "Arial", size: 10, bold: true, color: "#FFFFFF" },
    rowHeight: 24,
    verticalAlignment: "center",
  };
  used.format.borders = {
    insideHorizontal: { style: "thin", color: "#D9E2F0" },
    bottom: { style: "thin", color: "#9FB3CF" },
  };
}

await fs.mkdir(path.dirname(outputPath), { recursive: true });
await fs.mkdir(previewDir, { recursive: true });

for (const [sheetName] of sources) {
  const inspection = await workbook.inspect({
    kind: "table",
    range: `'${sheetName}'!A1:L8`,
    include: "values,formulas",
    tableMaxRows: 8,
    tableMaxCols: 12,
    maxChars: 2500,
  });
  console.log(inspection.ndjson);
  const preview = await workbook.render({
    sheetName,
    range: "A1:H12",
    scale: 1,
    format: "png",
  });
  await fs.writeFile(
    path.join(previewDir, `${sheetName.replaceAll(" ", "-").toLowerCase()}.png`),
    new Uint8Array(await preview.arrayBuffer()),
  );
}

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
  summary: "final formula error scan",
});
console.log(errors.ndjson);

const output = await SpreadsheetFile.exportXlsx(workbook);
await output.save(outputPath);
await fs.rm(`${outputPath}.inspect.ndjson`, { force: true });
console.log(outputPath);

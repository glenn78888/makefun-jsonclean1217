import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_SOURCE = `import { json } from "node:stream/consumers";

function cleanRecords(records) {
  const firstById = new Map();

  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }

  // Compare directly so extreme safe integers sort numerically without subtraction precision loss.
  return Array.from(firstById.values()).sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );
}

const records = await json(process.stdin);
process.stdout.write(\`\${JSON.stringify(cleanRecords(records))}\\n\`);
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_SOURCE, "utf8");

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_SOURCE = `import { json } from 'node:stream/consumers';

function deduplicateAndSort(records) {
  const seenIds = new Set();
  const uniqueRecords = [];

  for (const record of records) {
    const { id } = record;
    if (!seenIds.has(id)) {
      seenIds.add(id);
      uniqueRecords.push(record);
    }
  }

  // Compare directly so extreme safe integers sort numerically without subtraction precision loss.
  uniqueRecords.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return uniqueRecords;
}

const records = await json(process.stdin);
const cleaned = deduplicateAndSort(records);
process.stdout.write(\`\${JSON.stringify(cleaned)}\\n\`);
`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_SOURCE, "utf8");

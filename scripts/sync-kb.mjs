import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const KB_VERSION = "v1.7.1";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");
const KB_MD_PATH = path.join(ROOT_DIR, "kb", "knowledge.md");
const KB_JS_PATH = path.join(ROOT_DIR, "functions", "_kb.js");

function buildModuleSource(markdownText) {
  const escaped = markdownText
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");

  return (
    "// Auto-synced from kb/knowledge.md - pure ESM string module for Cloudflare Workers.\n" +
    `export const KB_VERSION = "${KB_VERSION}";\n\n` +
    `export const KNOWLEDGE_BASE = \`${escaped}\`;\n`
  );
}

const isCheckMode = process.argv.includes("--check");
const rawMd = fs.readFileSync(KB_MD_PATH, "utf8");
const normalizedMd = rawMd.replace(/\r\n/g, "\n");
const expectedJs = buildModuleSource(normalizedMd);

if (isCheckMode) {
  const actualJs = fs.existsSync(KB_JS_PATH)
    ? fs.readFileSync(KB_JS_PATH, "utf8").replace(/\r\n/g, "\n")
    : "";
  if (rawMd !== normalizedMd || actualJs !== expectedJs) {
    console.error("KB drift detected: please run `node scripts/sync-kb.mjs` to sync functions/_kb.js.");
    process.exit(1);
  }
  console.log(`KB sync check passed (${KB_VERSION}, ${normalizedMd.length} chars).`);
} else {
  if (rawMd !== normalizedMd) {
    fs.writeFileSync(KB_MD_PATH, normalizedMd, "utf8");
  }
  fs.mkdirSync(path.dirname(KB_JS_PATH), { recursive: true });
  fs.writeFileSync(KB_JS_PATH, expectedJs, "utf8");
  console.log(`Synced kb/knowledge.md -> functions/_kb.js (${KB_VERSION}, ${normalizedMd.length} chars).`);
}

import fs from "node:fs";
import path from "node:path";
import { renderMermaidSVG } from "beautiful-mermaid";
import { getTheme, listThemes } from "./themes.mjs";

const INPUT_DIR = "diagrams";
const OUTPUT_DIR = "output";

const args = process.argv.slice(2);

function getArgValue(flag, defaultValue = undefined) {
  const index = args.indexOf(flag);
  if (index === -1) return defaultValue;
  return args[index + 1] ?? defaultValue;
}

if (args.includes("--list-themes")) {
  console.log("Available themes:");
  for (const theme of listThemes()) {
    console.log(`- ${theme}`);
  }
  process.exit(0);
}

const themeName = getArgValue("--theme", "github-light");
const diagramName = getArgValue("--diagram");
const transparent = args.includes("--transparent");

const theme = getTheme(themeName);

fs.mkdirSync(OUTPUT_DIR, { recursive: true });

function collectFilesRecursively(dir) {
  if (!fs.existsSync(dir)) return [];

  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const result = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      result.push(...collectFilesRecursively(fullPath));
      continue;
    }

    if (
      entry.isFile() &&
      (entry.name.endsWith(".mmd") || entry.name.endsWith(".mermaid"))
    ) {
      result.push(fullPath);
    }
  }

  return result;
}

const files = collectFilesRecursively(INPUT_DIR);

if (files.length === 0) {
  console.log(`No diagram files found in '${INPUT_DIR}'.`);
  process.exit(0);
}

let filteredFiles = files;
if (diagramName) {
  filteredFiles = files.filter(file => {
    const relative = path.relative(INPUT_DIR, file);
    const parsed = path.parse(relative);
    return parsed.name === diagramName;
  });
  if (filteredFiles.length === 0) {
    console.log(`Diagram '${diagramName}' not found.`);
    process.exit(1);
  }
}

for (const file of filteredFiles) {
  const code = fs.readFileSync(file, "utf8");

  const relative = path.relative(INPUT_DIR, file);
  const parsed = path.parse(relative);

  const targetDir = path.join(OUTPUT_DIR, themeName, parsed.dir);
  fs.mkdirSync(targetDir, { recursive: true });

  const outPath = path.join(targetDir, `${parsed.name}.svg`);

  try {
    const svg = renderMermaidSVG(code, {
      ...theme,
      transparent,
      padding: 40,
      nodeSpacing: 24,
      layerSpacing: 40,
      componentSpacing: 24,
    });

    fs.writeFileSync(outPath, svg, "utf8");
    console.log(`Generated: ${outPath}`);
  } catch (error) {
    console.error(`Failed: ${file}`);
    console.error(error instanceof Error ? error.message : String(error));
  }
}
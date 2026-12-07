import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { SITE_CONTENT } from "../src/data/siteContent.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const srcDir = path.join(rootDir, "src");
const distDir = path.join(rootDir, "dist");

const args = process.argv.slice(2);
const checkOnly = args.includes("--check-only");
const singleBundleIdx = args.indexOf("--bundle-single");
const singleBundlePath = singleBundleIdx !== -1 ? args[singleBundleIdx + 1] : null;

function validateContent(content) {
  const errors = [];

  if (!content?.meta?.brandFull) errors.push("meta.brandFull is required.");
  if (!Array.isArray(content.companies) || content.companies.length === 0) {
    errors.push("At least one operating company is required in SITE_CONTENT.companies.");
  }

  const seenIds = new Set();
  const assetPaths = [];
  if (content.hero?.heroImage?.src) assetPaths.push(content.hero.heroImage.src);

  for (const company of content.companies || []) {
    if (!company.id || !company.name) {
      errors.push("Every company must have an id and name.");
    } else if (seenIds.has(company.id)) {
      errors.push(`Duplicate company id detected: "${company.id}".`);
    } else {
      seenIds.add(company.id);
    }

    if (company.image?.src) assetPaths.push(company.image.src);
    if (!Array.isArray(company.services) || company.services.length === 0) {
      errors.push(`Company "${company.name}" must define at least one service.`);
    }
  }

  for (const relPath of assetPaths) {
    if (relPath.startsWith("http://") || relPath.startsWith("https://") || relPath.startsWith("data:")) {
      continue;
    }
    const absPath = path.join(srcDir, relPath);
    if (!fs.existsSync(absPath)) {
      errors.push(`Referenced asset not found: src/${relPath}`);
    }
  }

  return errors;
}

function syntaxCheckJsFiles(dir) {
  const checked = [];
  const walk = (current) => {
    for (const entry of fs.readdirSync(current, { withFileTypes: true })) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) {
        execFileSync(process.execPath, ["--check", fullPath], { stdio: "pipe" });
        checked.push(path.relative(rootDir, fullPath));
      }
    }
  };
  walk(dir);
  return checked;
}

function buildSingleFileHtml(outputPath) {
  let html = fs.readFileSync(path.join(srcDir, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(srcDir, "styles/main.css"), "utf8");
  const dataJs = fs.readFileSync(path.join(srcDir, "data/siteContent.js"), "utf8");
  const renderersJs = fs.readFileSync(path.join(srcDir, "js/renderers.js"), "utf8");
  const interactionsJs = fs.readFileSync(path.join(srcDir, "js/interactions.js"), "utf8");
  const appJs = fs.readFileSync(path.join(srcDir, "js/app.js"), "utf8");

  const stripModules = (code) =>
    code
      .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
      .replace(/^\s*export\s+(?=(const|function|let|var|class)\b)/gm, "");

  let combinedJs = [
    "(function () {",
    '"use strict";',
    stripModules(dataJs),
    stripModules(renderersJs),
    stripModules(interactionsJs),
    stripModules(appJs),
    "})();"
  ].join("\n\n");

  // Inline any local image assets if present.
  const assetsDir = path.join(srcDir, "assets");
  if (fs.existsSync(assetsDir)) {
    for (const filename of fs.readdirSync(assetsDir)) {
      const ext = path.extname(filename).toLowerCase();
      if (![".jpg", ".jpeg", ".png", ".webp", ".svg"].includes(ext)) continue;
      const filePath = path.join(assetsDir, filename);
      const mime =
        ext === ".jpg" || ext === ".jpeg"
          ? "image/jpeg"
          : ext === ".png"
            ? "image/png"
            : ext === ".webp"
              ? "image/webp"
              : "image/svg+xml";
      const b64 = fs.readFileSync(filePath).toString("base64");
      combinedJs = combinedJs.replaceAll(`assets/${filename}`, `data:${mime};base64,${b64}`);
    }
  }

  html = html.replace(
    '<link rel="stylesheet" href="styles/main.css" />',
    `<style>\n${css}\n  </style>`
  );
  html = html.replace(
    '<script type="module" src="js/app.js"></script>',
    `<script>\n${combinedJs}\n  </script>`
  );

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html, "utf8");
}

function main() {
  console.log("1. Validating src/data/siteContent.js and asset references...");
  const contentErrors = validateContent(SITE_CONTENT);
  if (contentErrors.length > 0) {
    console.error("Content validation failed:");
    for (const err of contentErrors) console.error(`  - ${err}`);
    process.exit(1);
  }
  console.log(`   OK (${SITE_CONTENT.companies.length} operating companies verified)`);

  console.log("2. Running Node syntax checks on JavaScript modules...");
  const checkedFiles = syntaxCheckJsFiles(srcDir);
  console.log(`   OK (${checkedFiles.length} JS modules passed --check)`);

  if (checkOnly) {
    console.log("Check-only mode complete with 0 errors.");
    return;
  }

  console.log("3. Building production dist/ directory...");
  fs.rmSync(distDir, { recursive: true, force: true });
  fs.cpSync(srcDir, distDir, { recursive: true });
  console.log(`   OK (Output written to ${path.relative(rootDir, distDir)}/)`);

  if (singleBundlePath) {
    const resolvedOut = path.resolve(singleBundlePath);
    console.log(`4. Generating self-contained preview at ${resolvedOut}...`);
    buildSingleFileHtml(resolvedOut);
    console.log("   OK");
  }

  console.log("Build completed successfully with 0 errors.");
}

main();

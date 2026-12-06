import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const distDir = path.join(root, "dist");
const packageDir = path.join(distDir, "package");
const manifestPath = path.join(root, "module.json");

const repository = process.env.GITHUB_REPOSITORY;
const tag = process.env.GITHUB_REF_NAME;

if (!repository || !tag) {
  throw new Error("GITHUB_REPOSITORY and GITHUB_REF_NAME must be set by the GitHub Actions runner.");
}

if (!/^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(tag)) {
  throw new Error(`Tag '${tag}' must look like v2.0.0 or v2.0.0-beta.1.`);
}

const sourceManifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const tagVersion = tag.slice(1);
if (sourceManifest.version !== tagVersion) {
  throw new Error(`Tag version (${tagVersion}) does not match module.json version (${sourceManifest.version}).`);
}
if (sourceManifest.id !== "precision-grid-aligner") {
  throw new Error(`Unexpected module ID '${sourceManifest.id}'. The package folder and module ID must stay in sync.`);
}

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(packageDir, { recursive: true });

// Only ship runtime files and the documentation/license needed by end users.
const packageItems = [
  "scripts",
  "styles",
  "lang",
  "assets",
  "LICENSE",
  "README.md",
  "README.en.md",
  "CHANGELOG.md"
];
for (const item of packageItems) {
  const source = path.join(root, item);
  if (!fs.existsSync(source)) throw new Error(`Required package item is missing: ${item}`);
  fs.cpSync(source, path.join(packageDir, item), { recursive: true });
}

const baseUrl = `https://github.com/${repository}`;
const releaseManifest = {
  ...sourceManifest,
  url: baseUrl,
  manifest: `${baseUrl}/releases/latest/download/module.json`,
  download: `${baseUrl}/releases/download/${tag}/module.zip`,
  bugs: `${baseUrl}/issues`,
  changelog: `${baseUrl}/blob/main/CHANGELOG.md`
};

const manifestJson = `${JSON.stringify(releaseManifest, null, 2)}\n`;
fs.writeFileSync(path.join(packageDir, "module.json"), manifestJson);
fs.writeFileSync(path.join(distDir, "module.json"), manifestJson);

// The archive must contain module.json at its root, not an extra enclosing folder.
execFileSync("zip", ["-qr", "../module.zip", "."], { cwd: packageDir, stdio: "inherit" });

console.log(`Built Foundry package ${sourceManifest.id} ${sourceManifest.version}`);
console.log(`Manifest: ${path.join(distDir, "module.json")}`);
console.log(`Archive:  ${path.join(distDir, "module.zip")}`);

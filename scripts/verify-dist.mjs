import { access, readFile, readdir } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const distDirectory = path.resolve("dist");
const requiredFiles = ["index.html", "404.html"];

for (const filename of requiredFiles) {
  await access(path.join(distDirectory, filename), constants.R_OK);
}

const nextAssetsDirectory = path.join(distDirectory, "_next");
await access(nextAssetsDirectory, constants.R_OK);

const indexHtml = await readFile(path.join(distDirectory, "index.html"), "utf8");
const assetReferences = [
  ...indexHtml.matchAll(/(?:src|href)="([^"]*\/_next\/[^"]+)"/g),
].map((match) => match[1]);

if (assetReferences.length === 0) {
  throw new Error("dist/index.html does not reference any exported Next.js assets.");
}

const incorrectAssetReferences = assetReferences.filter(
  (reference) => !reference.startsWith("/beats-brewery/_next/"),
);

if (incorrectAssetReferences.length > 0) {
  throw new Error(
    `Found asset URLs without the /beats-brewery base path: ${incorrectAssetReferences.join(", ")}`,
  );
}

const assetGroups = await readdir(nextAssetsDirectory);

if (assetGroups.length === 0) {
  throw new Error("dist/_next is empty.");
}

console.log(
  `Verified static FTP export: ${requiredFiles.length} HTML entry files, ${assetReferences.length} base-path asset references, and ${assetGroups.length} _next asset groups.`,
);

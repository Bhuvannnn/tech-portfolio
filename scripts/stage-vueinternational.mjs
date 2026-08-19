import { access, cp, readFile, readdir, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.resolve(projectRoot, "../rahul_website/dist/client");
const target = path.join(projectRoot, "public/vueinternational");

try {
  await access(target, constants.F_OK);
  throw new Error(`${target} already exists. Remove or archive it before staging a new export.`);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

await cp(source, target, { recursive: true });

const publicPath = /(["'])\/(assets|clients|testimonials|favicon\.svg|file\.svg|globe\.svg|window\.svg|og\.png)(?=\/|["'])/g;

async function rewritePaths(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await rewritePaths(entryPath);
      continue;
    }

    if (!/\.(?:html|js|css|json|rsc)$/i.test(entry.name)) continue;
    const sourceText = await readFile(entryPath, "utf8");
    const rewritten = sourceText
      .replace(publicPath, "$1/vueinternational/$2")
      .replace(/(["'])\/(?=["'])/g, "$1/vueinternational/");

    if (rewritten !== sourceText) await writeFile(entryPath, rewritten);
  }
}

await rewritePaths(target);
console.log(`Staged VueInternational at ${target}`);

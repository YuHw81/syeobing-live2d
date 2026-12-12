// Adds this package's characters to a LangCore Live2D Studio checkout so it can be
// built as a static demo (GitHub Pages). Usage:
//   node tools/build-demo.mjs <studio-dir> [--source-url https://github.com/<owner>/<repo>]
//
// What it changes in the Studio checkout (and nothing else):
//   1. copies characters/<id>/ (rig.json, avatar, parts, LICENSE.md) to public/characters/<id>/
//   2. writes src/characters/<id>/pack.json with a local assetBase; the first character
//      gets the lowest order so the demo opens with it
//   3. points the in-app GitHub link at --source-url, so visitors can get the source of this
//      modified build (AGPL-3.0 section 13)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const studioDir = args[0] && !args[0].startsWith('--') ? path.resolve(args[0]) : null;
const srcFlag = args.indexOf('--source-url');
const sourceUrl = srcFlag >= 0 ? args[srcFlag + 1] : process.env.SOURCE_URL;

function fail(msg) {
  console.error(`build-demo: ${msg}`);
  process.exit(1);
}

if (!studioDir) fail('usage: node tools/build-demo.mjs <studio-dir> [--source-url <https url>]');
if (!fs.existsSync(path.join(studioDir, 'src', 'characters', 'registry.ts'))) {
  fail(`${studioDir} does not look like a LangCore Live2D Studio checkout`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'langcore.json'), 'utf8'));
const entries = Array.isArray(manifest.characters) ? manifest.characters : [];
if (entries.length === 0) fail('langcore.json lists no characters');

entries.forEach((entry, index) => {
  const packPath = typeof entry === 'string' ? entry : entry.pack;
  const packFile = path.join(pkgRoot, packPath);
  const pack = JSON.parse(fs.readFileSync(packFile, 'utf8'));
  const id = pack.id;
  if (!/^[a-z0-9_-]+$/.test(id ?? '')) fail(`invalid character id in ${packPath}`);

  const charDir = path.dirname(packFile);
  const publicDir = path.join(studioDir, 'public', 'characters', id);
  fs.rmSync(publicDir, { recursive: true, force: true });
  fs.mkdirSync(publicDir, { recursive: true });
  for (const name of fs.readdirSync(charDir)) {
    if (name === 'pack.json') continue;
    fs.cpSync(path.join(charDir, name), path.join(publicDir, name), { recursive: true });
  }

  // Local Studio packs resolve assets from the page root; the first character becomes the default.
  pack.assetBase = `./characters/${id}`;
  pack.order = index === 0 ? -1 : 90 + index;
  const srcPackDir = path.join(studioDir, 'src', 'characters', id);
  fs.mkdirSync(srcPackDir, { recursive: true });
  fs.writeFileSync(path.join(srcPackDir, 'pack.json'), `${JSON.stringify(pack, null, 2)}\n`);
  console.log(`build-demo: added ${id} (order ${pack.order})`);
});

if (sourceUrl) {
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/.test(sourceUrl)) fail(`bad --source-url ${sourceUrl}`);
  const brandFile = path.join(studioDir, 'src', 'components', 'BrandLinkWithGuide.tsx');
  const before = fs.readFileSync(brandFile, 'utf8');
  const pattern = /(export const GITHUB_REPO_URL = )'[^']*';/;
  if (!pattern.test(before)) fail('GITHUB_REPO_URL not found; update tools/build-demo.mjs for this Studio version');
  fs.writeFileSync(brandFile, before.replace(pattern, `$1'${sourceUrl}';`));
  console.log(`build-demo: GitHub link -> ${sourceUrl}`);
}

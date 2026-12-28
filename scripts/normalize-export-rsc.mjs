import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");

/**
 * Workaround for Next.js 16 static export on Windows:
 * `export/index.js` uses `path.relative(...)` (with `\` separators) before calling
 * `convertSegmentPathToStaticExportFilename`, which only replaces `/`. As a result,
 * `__next.$d$locale\tracks\__PAGE__.txt` becomes nested directories instead of
 * flat dot-joined files `__next.$d$locale.tracks.__PAGE__.txt`.
 */
function flattenNextSegmentDirs(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  let fixedCount = 0;

  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      const files = collectFilesRecursive(fullPath, fullPath);
      for (const relFile of files) {
        const flattenedName = `${entry.name}.${relFile.split(path.sep).join(".")}`;
        const destPath = path.join(dirPath, flattenedName);
        fs.copyFileSync(path.join(fullPath, relFile), destPath);
        fixedCount += 1;
      }
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      fixedCount += flattenNextSegmentDirs(fullPath);
    }
  }

  return fixedCount;
}

function collectFilesRecursive(rootDir, currentDir) {
  const result = [];
  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const full = path.join(currentDir, entry.name);
    if (entry.isDirectory()) {
      result.push(...collectFilesRecursive(rootDir, full));
    } else {
      result.push(path.relative(rootDir, full));
    }
  }
  return result;
}

if (fs.existsSync(OUT_DIR)) {
  const count = flattenNextSegmentDirs(OUT_DIR);
  console.log(`Normalized ${count} static RSC segment file(s) in out/.`);
}

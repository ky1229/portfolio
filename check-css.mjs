import { transform } from 'lightningcss';
import { readdirSync, readFileSync, statSync } from 'fs';
import { join } from 'path';

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.css') ? [p] : [];
  });
}

for (const file of walk('src')) {
  const code = readFileSync(file);
  try {
    const res = transform({ filename: file, code, minify: true, errorRecovery: true });
    console.log(`${file}: ${code.length} bytes -> ${res.code.length} bytes`);
    for (const w of res.warnings) console.log(`   WARN line ${w.loc.line}: ${w.message}`);
  } catch (e) {
    console.log(`FAIL ${file} line ${e.loc?.line}: ${e.message}`);
  }
}
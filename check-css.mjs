import { transform } from 'lightningcss';
import { readFileSync } from 'fs';

const order = [
  'src/index.css',
  'src/App.css',
  'src/components/Hero.css',
  'src/components/Projects.css',
  'src/components/About.css',
  'src/components/Contact.css',
];

let merged = '';
for (const f of order) {
  merged += readFileSync(f, 'utf8') + '\n';
  const out = transform({ filename: 'merged.css', code: Buffer.from(merged), minify: true, errorRecovery: true });
  console.log('after', f, '->', out.code.length, 'bytes');
}
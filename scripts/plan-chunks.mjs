import fs from 'node:fs';
const meta = JSON.parse(fs.readFileSync('handoff/meta.json', 'utf8'));
const total = meta.totalFrames, size = Number(process.argv[2] || 1800), m = [];
for (let i = 0, from = 0; from < total; i++, from += size) m.push({ i, from, to: Math.min(total - 1, from + size - 1) });
console.log('matrix=' + JSON.stringify(m));

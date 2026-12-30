// CSV column count: per line, 1 + commas outside double-quoted sections.
// A doubled double-quote inside a quoted section is one literal quote.
const fs = require('fs');
const env = process.env;
const inDir = env.MAKEFUN_INPUT_DIR || '/input';
const outDir = env.MAKEFUN_OUTPUT_DIR || '/output';
const file = fs.readdirSync(inDir).find((x: string) => x.endsWith('.in'));
const text = fs.readFileSync(inDir + '/' + file, 'utf8');
const lines = text.split('\n');
if (lines.length && lines[lines.length - 1] === '') lines.pop();
const counts: number[] = [];
for (const line of lines) {
  let commas = 0;
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') {
      if (quoted && line[i + 1] === '"') i++; // escaped quote, stay quoted
      else quoted = !quoted;
    } else if (c === ',' && !quoted) commas++;
  }
  counts.push(commas + 1);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + '/' + file.slice(0, -3) + '.out', counts.length ? counts.join('\n') + '\n' : '');

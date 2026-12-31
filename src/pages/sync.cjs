const fs = require('node:fs');
const path = require('node:path');
const parse = require('./publications.cjs');
const papers = parse(fs.readFileSync(path.join(__dirname, '../data/about.md'), 'utf8'));
if (!papers.length || !papers.some((p) => p.selected))
  throw Error('Check the paper sections in about.md');
fs.writeFileSync(
  path.join(__dirname, 'papers.json'),
  JSON.stringify(papers, null, 2) + '\n',
);

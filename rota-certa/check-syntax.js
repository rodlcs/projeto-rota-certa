const fs = require('fs');
const path = require('path');
const parser = require('./node_modules/@babel/parser');

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.isFile() && /\.(js|jsx)$/.test(entry.name)) files.push(full);
  }
}
walk(path.join(process.cwd(), 'src'));
files.push(path.join(process.cwd(), 'App.js'));
for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  parser.parse(code, { sourceType: 'module', plugins: ['jsx'] });
}
console.log(`Parsed ${files.length} files successfully.`);

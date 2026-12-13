// Builds the single-file app: dist/counsel-fee-calculator.html
// Run with: node build.js
const fs = require('fs');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, 'src/index.html'), 'utf8');
const calc = fs.readFileSync(path.join(__dirname, 'src/calc.js'), 'utf8');
const out = html.replace('<script>/*CALC*/</script>', () => '<script>\n' + calc + '\n</script>');
fs.mkdirSync(path.join(__dirname, 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'dist/counsel-fee-calculator.html'), out);
console.log('Wrote dist/counsel-fee-calculator.html');

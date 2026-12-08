/* Gera index.html autocontido a partir de index.dev.html + ui.css + ui.js */
const fs = require('fs');
const path = require('path');
const dir = __dirname;
const src = path.join(dir, 'index.dev.html');
const out = path.join(dir, 'index.html');
let html = fs.readFileSync(src, 'utf8');
const css = fs.readFileSync(path.join(dir, 'ui.css'), 'utf8');
const js = fs.readFileSync(path.join(dir, 'ui.js'), 'utf8');
const linkTag = '<link rel="stylesheet" href="ui.css">';
const scriptTag = '<script src="ui.js"></script>';
if (!html.includes(linkTag) || !html.includes(scriptTag)) {
  throw new Error('Tags externas não encontradas em index.dev.html');
}
html = html.replace(linkTag, '<style id="ui-style">\n' + css + '\n</style>');
html = html.replace(scriptTag, '<script id="ui-script">\n' + js + '\n</script>');
fs.writeFileSync(out, html, 'utf8');
console.log('index.html gerado:', html.length, 'caracteres');

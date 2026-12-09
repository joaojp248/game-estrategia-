/* Smoke test: confere se o build único está autocontido e com scripts válidos. */
const fs = require('fs');
const path = require('path');

const raiz = path.join(__dirname, '..');
const jogo = path.join(raiz, 'jogo');
const htmlPath = path.join(jogo, 'index.html');
const falhas = [];

function check(condicao, mensagem) {
  if (!condicao) falhas.push(mensagem);
}

for (const arquivo of ['index.dev.html', 'ui.css', 'ui.js', 'build.js']) {
  check(fs.existsSync(path.join(jogo, arquivo)), `fonte ausente: jogo/${arquivo}`);
}

if (!fs.existsSync(htmlPath)) {
  console.error('jogo/index.html não existe. Rode: npm run build');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');

check(html.length > 100000, 'index.html pequeno demais (build incompleto?)');
check(!/href=["']ui\.css["']/.test(html), 'index.html ainda referencia ui.css externo');
check(!/src=["']ui\.js["']/.test(html), 'index.html ainda referencia ui.js externo');
check(!/<script[^>]*\ssrc=/i.test(html), 'index.html tem <script src=...> externo');
check(!/<link[^>]*rel=["']?stylesheet/i.test(html), 'index.html tem <link rel=stylesheet> externo');
check(html.includes('<style id="ui-style">'), 'CSS embutido (ui-style) não encontrado');
check(html.includes('<script id="ui-script">'), 'JS embutido (ui-script) não encontrado');

const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map((m) => m[1])
  .filter((s) => s.trim());

check(scripts.length >= 2, `esperava ao menos 2 scripts inline, achei ${scripts.length}`);

scripts.forEach((codigo, i) => {
  try {
    new Function(codigo);
  } catch (erro) {
    falhas.push(`script inline #${i + 1} com erro de sintaxe: ${erro.message}`);
  }
});

if (falhas.length) {
  console.error('FALHAS:');
  for (const f of falhas) console.error(' - ' + f);
  process.exit(1);
}

console.log(
  `OK: index.html autocontido (${(html.length / 1024).toFixed(1)} KB), ` +
    `${scripts.length} scripts inline sem erro de sintaxe.`
);

import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import test from 'node:test';

const require = createRequire(import.meta.url);
const svgoRequire = createRequire(require.resolve('svgo'));
const selectorRequire = createRequire(svgoRequire.resolve('css-select'));
const parserPath = svgoRequire.resolve('css-what');
const parser = await import(pathToFileURL(parserPath).href);
const { parse, stringify } = parser;

test('both SVGO parser edges resolve to the patched package and no vulnerable lockfile copy survives', () => {
  assert.equal(selectorRequire.resolve('css-what'), parserPath);
  assert.equal(svgoRequire('css-what/package.json').version, '8.1.0');
  const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
  const copies = Object.entries(lock.packages).filter(([name]) => name.endsWith('/css-what'));
  assert.ok(copies.length > 0);
  for (const [, entry] of copies) assert.equal((entry as {version:string}).version, '8.1.0');
});

test('selector serialization preserves escaped boundaries and rejects raw structural delimiters', () => {
  // GHSA-4x64-245j-54h4: exercise the raw and escaped forms, including an attribute-name variant.
  assert.throws(() => parse('.scope }body{color:red}x'));
  for (const selector of [String.raw`.scope\{\} body`, String.raw`[data\{x\}="ok"]`]) {
    const ast = parse(selector), output = stringify(ast);
    assert.ok(output.includes('\\{') && output.includes('\\}'));
    assert.deepEqual(parse(output), ast);
  }
});

test('deep selector parsing and independently constructed AST serialization avoid call-stack exhaustion', () => {
  // GHSA-2xp8-p559-r942 and GHSA-9j36-46c5-8qff. Both pseudo-class forms exercise the shared parser.
  for (const name of ['not', 'is']) {
    const selector = `:${name}(`.repeat(10000) + 'a' + ')'.repeat(10000);
    assert.equal(stringify(parse(selector)), selector);
  }
  let ast: unknown = [[{type:'tag', name:'a', namespace:null}]];
  for (let depth=0; depth<10000; depth++) ast = [[{type:'pseudo', name:'not', data:ast}]];
  assert.equal(stringify(ast), ':not('.repeat(10000) + 'a' + ')'.repeat(10000));
});

test('SVGO ESM and CommonJS retain normal styling, selector matching and valid SVG output', async () => {
  const esm = await import(pathToFileURL(require.resolve('svgo')).href);
  const cjs = require('svgo');
  const fixtures = [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>.shape { fill: red }</style><rect class="shape" x="1" y="1" width="8" height="8"/></svg>',
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><style>g > rect[data-kind="primary"]:not(.muted) { fill: blue }</style><g><rect data-kind="primary" width="10" height="10"/></g></svg>',
  ];
  for (const [index, input] of fixtures.entries()) {
    const output = esm.optimize(input).data;
    assert.equal(cjs.optimize(input).data, output);
    assert.match(output, /^<svg[^>]*viewBox="0 0 10 10"/);
    assert.match(output, index === 0 ? /fill:red/ : /fill:(?:blue|#00f)/);
    assert.doesNotMatch(output, /<style/);
  }
});

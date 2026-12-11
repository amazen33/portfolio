import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { parse, type DefaultTreeAdapterMap } from 'parse5';
import { caseStudies } from '../../src/data/caseStudies';
import { caseStudyPath } from '../../src/data/caseStudyRoutes';
import { architectureNotes } from '../../src/data/architectureNotes';
import { profile } from '../../src/data/profile';

type Node = DefaultTreeAdapterMap['node'];
type Element = DefaultTreeAdapterMap['element'];
function elements(node: Node): Element[] {
  return [...('tagName' in node ? [node] : []), ...('childNodes' in node ? node.childNodes.flatMap(elements) : [])];
}
const attr = (node:Element,name:string) => node.attrs.find(item => item.name === name)?.value;
const text = (node:Node): string => 'value' in node ? node.value : 'childNodes' in node ? node.childNodes.map(text).join('') : '';
function files(directory:string):string[] { return readdirSync(directory,{withFileTypes:true}).flatMap(entry => entry.isDirectory()?files(path.join(directory,entry.name)):[path.join(directory,entry.name)]); }
const root = path.resolve('dist');
const pages = new Map(files(root).filter(file=>file.endsWith('.html')).map(file=>[file,elements(parse(readFileSync(file,'utf8')))]));

test('all case-study and note URLs are static, canonical, shareable and present in the sitemap', () => {
  const sitemap=readFileSync('dist/sitemap.xml','utf8');
  for(const route of [...caseStudies.map(item=>caseStudyPath(item.id)),...architectureNotes.map(item=>`/writing/${item.id}`)]) {
    const nodes=pages.get(path.join(root,route.slice(1)+'.html'));assert.ok(nodes,route);
    assert.ok(nodes.some(node=>node.tagName==='h1'&&text(node).trim()),route);
    assert.ok(nodes.some(node=>node.tagName==='link'&&attr(node,'rel')==='canonical'&&attr(node,'href')===profile.site+route),route);
    assert.ok(nodes.some(node=>node.tagName==='meta'&&attr(node,'property')==='og:image'&&attr(node,'content')===profile.site+'/assets/social-card.png'),route);
    assert.ok(sitemap.includes(profile.site+route),route);
  }
  assert.ok(readFileSync('dist/robots.txt','utf8').includes(profile.site+'/sitemap.xml'));
  const png=readFileSync('dist/assets/social-card.png');assert.equal(png.readUInt32BE(16),1200);assert.equal(png.readUInt32BE(20),630);
});

test('every generated page preserves navigation, valid anchors/ARIA references, and public content boundaries', () => {
  for(const [file,nodes] of pages){
    const ids=nodes.flatMap(node=>attr(node,'id')?[attr(node,'id')!]:[]);assert.equal(new Set(ids).size,ids.length,file);
    const nav=nodes.find(node=>node.tagName==='nav'&&attr(node,'aria-label')==='Main');assert.ok(nav,file);
    const links=elements(nav).filter(node=>node.tagName==='a');assert.equal(attr(links[0],'href'),'/cv',file);
    for(const link of ['/services','/credentials','/writing/psaf','https://chaos.amazen33.dev/'])assert.ok(links.some(node=>attr(node,'href')===link),`${file} ${link}`);
    const body=readFileSync(file,'utf8');assert.doesNotMatch(body,/Martin Fowler Style Index|readme-export|21\+ years overall|18\+ years relevant|spectro/i,file);
    assert.equal(nodes.filter(node=>node.tagName==='title').length,1,file);
    for(const node of nodes){
      for(const name of ['aria-labelledby','aria-describedby'])for(const ref of (attr(node,name)??'').split(/\s+/).filter(Boolean))assert.ok(ids.includes(ref),`${file} ${name} ${ref}`);
      if(node.tagName==='img')assert.notEqual(attr(node,'alt'),undefined,file);
      if(node.tagName!=='a')continue;
      const href=attr(node,'href');if(!href||/^(?:[a-z]+:|\/\/)/i.test(href))continue;
      const url=new URL(href,'https://local.test/'+path.relative(root,file).replaceAll('\\','/'));
      let target=url.pathname==='/'?path.join(root,'index.html'):path.join(root,decodeURIComponent(url.pathname.slice(1)));
      if(!path.extname(target))target+='.html';assert.ok(existsSync(target),`${file} ${href}`);
      if(url.hash){const targetNodes=pages.get(target);assert.ok(targetNodes?.some(item=>attr(item,'id')===decodeURIComponent(url.hash.slice(1))),`${file} ${href}`);}
    }
  }
});

test('practice copy and contact workflow describe the service rather than private website strategy', () => {
  const home=readFileSync('dist/index.html','utf8');assert.match(home,/Architecture Practice/);assert.doesNotMatch(home,/Presentation options|2026 GCC architecture tracks|NDA governance|export kit/i);
  const contact=pages.get(path.join(root,'contact.html'))!;
  assert.ok(contact.some(node=>node.tagName==='a'&&text(node)==='Prepare email'&&attr(node,'href')?.startsWith('mailto:')));
  assert.ok(contact.some(node=>text(node).includes('Nothing is submitted to this website')));
  const contactHtml=readFileSync('dist/contact.html','utf8');
  assert.match(contactHtml,/<!--email_off-->[\s\S]*?href="mailto:hello@amazen33\.dev\?subject=Architecture%20engagement"[\s\S]*?Prepare email[\s\S]*?<!--\/email_off-->/);
});

test('review content is discoverable in static HTML with honest maturity and source distinctions', () => {
  for(const file of ['index','about','cv']) {
    const body=readFileSync(`dist/${file}.html`,'utf8');
    assert.match(body,/Architecture leadership in practice/);
    assert.match(body,/Independent Enterprise Consultant/);
    assert.match(body,/Principal Solution Architect &amp; Technical Leader/);
  }
  const twinfra=readFileSync('dist/work/twinfra.html','utf8');
  assert.match(twinfra,/acceptance plan, not a scored compatibility matrix/);
  assert.match(twinfra,/not a validated capability/);
  assert.doesNotMatch(twinfra,/Same CLI, same SDKs|One test suite runs against real AWS|tested failover runbook/);
  assert.match(readFileSync('dist/cv.html','utf8'),/not direct employment by ELM/);
  assert.match(readFileSync('dist/writing/psaf.html','utf8'),/Executive adoption guide/);
  assert.match(readFileSync('dist/services.html','utf8'),/Example deliverable/);
  assert.match(readFileSync('dist/contact.html','utf8'),/Technical leadership conversations/);
});

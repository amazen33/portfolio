import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import test from 'node:test';
import { caseStudies } from '../src/data/caseStudies';
import { additionalCaseStudies, caseStudyDiagram, caseStudyPath, curatedCaseIds } from '../src/data/caseStudyRoutes';
import { career } from '../src/data/career';
import { profile } from '../src/data/profile';
import { architectureNotes } from '../src/data/architectureNotes';
import { twinfra } from '../src/data/twinfra';
import { work } from '../src/data/work';
import { featuredSystems } from '../src/data/featuredSystems';
import { services } from '../src/data/services';
import type { CareerRecord } from '../src/data/career';

test('Twinfra public descriptions share a planned-compatibility status rather than claiming conformance', () => {
  for (const item of [caseStudies.find(item=>item.id==='twinfra'),work.find(item=>item.slug==='twinfra'),featuredSystems.find(item=>item.id==='twinfra')]) {
    assert.ok(item); assert.equal(item.summary,twinfra.summary);
  }
  assert.match(twinfra.summary,/planned AWS API compatibility/);
  assert.match(twinfra.summary,/not a validated capability/);
  assert.equal(twinfra.compatibility.length,4);
  for(const row of twinfra.compatibility) assert.match(row.state,/Planned|Target architecture/);
  const note=architectureNotes.find(item=>item.id==='twinfra-sovereign-cloud');assert.ok(note);
  assert.doesNotMatch(JSON.stringify(note),/9 automated|6 prior|parity remains boring/);
});

test('approved positioning and client relationships preserve privacy, dates and evidence limits', () => {
  assert.equal(profile.title,'Principal Solution Architect & Technical Leader');
  assert.equal(profile.practiceTitle,'Independent Enterprise Consultant');
  const record=(id:string):CareerRecord=>{const item=career.find(item=>item.id===id);assert.ok(item);return item;};
  assert.match(record('independent-2026').relationship!,/client unnamed/);
  assert.match(record('raqmiyat').relationship!,/not direct employment by ELM/);
  assert.match(record('ntg-iotsquared').relationship!,/not the client assignment/);
  assert.deepEqual([record('raqmiyat').startDate,record('raqmiyat').endDate],['2013-11-23','2018-08-13']);
  assert.deepEqual([record('ntg-iotsquared').startDate,record('ntg-iotsquared').endDate],['2022-12-25','2023-12-24']);
  assert.match(record('beshara').dateNote!,/remains unresolved/);
  assert.equal(services.length,5);
  for(const service of services) {assert.ok(service.engagementModel);assert.ok(service.exampleDeliverable);}
});

test('all ten case studies have unique permanent routes and complete evidence fields', () => {
  assert.equal(caseStudies.length, 10);
  assert.equal(new Set(caseStudies.map(item => caseStudyPath(item.id))).size, 10);
  assert.equal(additionalCaseStudies.length, 7);
  for (const item of caseStudies) {
    assert.match(caseStudyPath(item.id), /^\/work\/[a-z0-9-]+$/);
    assert.match(caseStudyDiagram(item.id), /^flowchart /);
    for (const field of ['businessContext','myRole','architecture','security','resilience','performanceAndCost','evidence','status'] as const) assert.ok(item[field].trim(), `${item.id}: ${field}`);
    assert.ok(item.decisionsAndControls.length > 0);
    if (curatedCaseIds.has(item.id)) assert.ok(existsSync(`src/pages/work/${item.id}.astro`));
    if (item.evidenceCategory === 'enterprise') assert.match(item.evidence, /do not independently verify/);
  }
  assert.throws(() => caseStudyPath('../private'));
  assert.throws(() => caseStudyDiagram('unknown'));
});

test('professional identity remains Cairo-based remote advisory and the selected client stays unnamed', () => {
  assert.equal(profile.homeBase, 'Cairo, Egypt');
  assert.equal(profile.currentPractice, 'Remote advisory');
  assert.equal(profile.experience, '21+');
  const current = [...career].sort((a,b) => b.startDate.localeCompare(a.startDate))[0];
  assert.match(current.position, /Remote advisory/);
  assert.equal(current.location, 'Remote');
  assert.doesNotMatch(JSON.stringify({profile,career,caseStudies}), /spectro/i);
  assert.ok(career.find(item => item.id === 'beshara')?.dateNote);
});

test('project maturity distinguishes modeled hypotheses, reference implementation and local validation', () => {
  const byId = (id: string) => { const item = caseStudies.find(entry => entry.id === id); assert.ok(item); return item; };
  assert.match(byId('chaos-ai').status, /modeling prototype/);
  assert.match(byId('chaos-ai').architecture, /executes no infrastructure failures/);
  assert.match(byId('chaos-ai').performanceAndCost, /measures no/);
  assert.match(byId('streaming-rag').status, /Reference implementation/);
  assert.doesNotMatch(byId('streaming-rag').summary, /production-grade/i);
  assert.match(byId('iot-ee').status, /local/i);
  assert.match(byId('twinfra').status, /development/i);
  assert.match(byId('psaf').status, /proposal/);
  for (const note of architectureNotes) if (note.relatedCaseStudyId) assert.ok(caseStudyPath(note.relatedCaseStudyId));
});

test('credential downloads match the visually reviewed flattened extract manifest', () => {
  const manifest = JSON.parse(readFileSync('tests/fixtures/credential-assets.json','utf8')) as {files:Record<string,string>};
  const directory = 'public/credentials/sanitized';
  assert.deepEqual(readdirSync(directory).sort(), Object.keys(manifest.files).sort());
  for (const [file,digest] of Object.entries(manifest.files)) assert.equal(createHash('sha256').update(readFileSync(`${directory}/${file}`)).digest('hex'),digest,file);
});

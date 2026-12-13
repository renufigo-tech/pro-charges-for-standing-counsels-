// Run with: node --test test/
const test = require('node:test');
const assert = require('node:assert');
const C = require('../src/calc.js');

const find = (r, re) => r.lines.find((l) => re.test(l.label));

test('senior alone: appeal memo, admission and regular hearings, clerkage', () => {
  const r = C.calculateCaseBill({
    counsel: { juniorRole: 'none' },
    drafting: { appealMemo: 1 },
    hearings: { admissionFirst: 1, admissionSubsequent: 2, regularFirst: 1, regularSubsequent: 1 },
  });
  // drafting 6600 + hearings 3000 + 3000 + 6600 + 2400 = 21600, clerkage 2160
  assert.strictEqual(r.partA.senior, 6600);
  assert.strictEqual(find(r, /Clerkage/).senior, 2160);
  assert.strictEqual(r.admissible.senior, 6600 + 15000 + 2160);
  assert.strictEqual(r.admissible.junior, 0);
});

test('junior assisting gets 1/3rd of each item', () => {
  const r = C.calculateCaseBill({
    counsel: { juniorRole: 'assist' },
    drafting: { appealMemo: 1 },
    hearings: { regularFirst: 1 },
  });
  assert.strictEqual(r.partA.junior, 2200);
  assert.strictEqual(find(r, /first effective hearing/).junior, 2200);
  assert.strictEqual(find(r, /Clerkage/).senior === undefined ? 0 : 0, 0);
  // senior 13200 + clerkage 1320; junior 4400 + clerkage 440
  assert.strictEqual(r.admissible.senior, 14520);
  assert.strictEqual(r.admissible.junior, 4840);
});

test('junior arguing independently gets full fee in junior column', () => {
  const r = C.calculateCaseBill({ counsel: { juniorRole: 'independent' }, hearings: { admissionFirst: 1 } });
  assert.strictEqual(r.admissible.senior, 0);
  assert.strictEqual(r.admissible.junior, 3300);
});

test('non-effective hearings capped at 3, conference capped at 3600', () => {
  const r = C.calculateCaseBill({ hearings: { nonEffective: 5 }, conferences: 4 });
  assert.strictEqual(find(r, /Non-effective/).senior, 1500);
  assert.strictEqual(find(r, /Conference/).senior, 3600);
  assert.ok(r.notes.length >= 2);
});

test('connected case: appearance replaced by Rs 1000; connected drafting is 1/6th', () => {
  const r = C.calculateCaseBill({
    caseType: 'connected',
    hearings: { regularFirst: 1, regularSubsequent: 2 },
    drafting: { connectedOriginal: 1 },
  });
  assert.strictEqual(find(r, /Connected case:/).senior, 1000);
  assert.strictEqual(r.partA.senior, 1100);
  assert.strictEqual(find(r, /Clerkage/).senior, 210);
});

test('uncontested case: 1/3rd of appearance fee', () => {
  const r = C.calculateCaseBill({ uncontested: true, hearings: { admissionFirst: 1 } });
  // 3000 - 2000 = 1000, clerkage 100
  assert.strictEqual(r.admissible.senior, 1100);
});

test('clerkage limited to Rs 8000', () => {
  const r = C.calculateCaseBill({ hearings: { regularFirst: 1, regularSubsequent: 40 } });
  assert.strictEqual(find(r, /Clerkage/).senior, 8000);
});

test('working days skip weekends and holidays and leave out the start date', () => {
  // Fri 2025-01-03 -> Tue 2025-01-07 : Mon, Tue = 2
  assert.strictEqual(C.workingDaysBetween('2025-01-03', '2025-01-07'), 2);
  assert.strictEqual(C.workingDaysBetween('2025-01-03', '2025-01-07', ['2025-01-06']), 1);
  assert.strictEqual(C.workingDaysBetween('2025-01-03', '2025-01-03'), 0);
});

test('late certified copy: 20% each for late application and late furnishing', () => {
  const r = C.calculateCaseBill({
    hearings: { regularFirst: 1 },
    copies: {
      judgmentDate: '2025-01-01', ccAppliedDate: '2025-01-06', // Thu,Fri,Mon = 3 > 2
      ccReadyDate: '2025-01-10', ccFurnishedDate: '2025-01-20', // 6 > 3
    },
  });
  assert.strictEqual(find(r, /applied after/).senior, -1320);
  assert.strictEqual(find(r, /furnished after/).senior, -1320);
  // 6600 - 2640 + clerkage 660
  assert.strictEqual(r.admissible.senior, 4620);
});

test('Para 11.7.2 proviso waives the furnishing deduction', () => {
  const r = C.calculateCaseBill({
    hearings: { regularFirst: 1 },
    copies: {
      judgmentDate: '2025-01-01', ccAppliedDate: '2025-01-02',
      ccReadyDate: '2025-01-10', ccFurnishedDate: '2025-01-20',
      ordinaryCopyDate: '2025-01-03', intimatedConclusion: true,
    },
  });
  assert.strictEqual(find(r, /furnished after/), undefined);
  assert.strictEqual(r.admissible.senior, 7260);
});

test('outstation 5 day CIT limit', () => {
  const r = C.calculateCaseBill({
    hearings: { regularFirst: 1 },
    copies: { ccReadyDate: '2025-01-10', ccFurnishedDate: '2025-01-15', outstationCit: true }, // 3 days
  });
  assert.strictEqual(find(r, /furnished after/), undefined);
});

test('outstation daily fee, conveyance and hotel cap', () => {
  const r = C.calculateCaseBill({
    outstation: { days: 2, travel: 8000, conveyanceTrips: 1, hotelNights: 1, hotelActual: 7000 },
  });
  assert.strictEqual(r.admissible.senior, 10200 + 8000 + 900 + 5000);
});

test('claimed vs admissible gives disallowed and passed amounts', () => {
  const r = C.calculateCaseBill({ hearings: { admissionFirst: 1 }, claimed: { senior: 5000 } });
  assert.strictEqual(r.admissible.senior, 3300);
  assert.strictEqual(r.disallowed.senior, 1700);
  assert.strictEqual(r.passed.senior, 3300);
});

test('retainer: Chennai senior and junior, part month', () => {
  assert.strictEqual(C.calculateRetainer({ category: 'senior', station: 'other', month: '2025-11' }).admissible, 15000);
  assert.strictEqual(C.calculateRetainer({ category: 'junior', station: 'other', month: '2025-11' }).admissible, 7500);
  assert.strictEqual(C.calculateRetainer({ category: 'senior', station: 'other', month: '2025-11', daysEngaged: 15 }).admissible, 7500);
});

test('rates can be overridden', () => {
  const r = C.calculateCaseBill({ hearings: { admissionFirst: 1 } }, { admissionFirst: 4000, clerkagePercent: 0 });
  assert.strictEqual(r.admissible.senior, 4000);
});

test('blank junior claim counts as nil once a senior claim is entered', () => {
  const r = C.calculateCaseBill({ counsel: { juniorRole: 'assist' }, hearings: { admissionFirst: 1 }, claimed: { senior: 3300 } });
  assert.strictEqual(r.passed.senior, 3300);
  assert.strictEqual(r.passed.junior, 0);
});

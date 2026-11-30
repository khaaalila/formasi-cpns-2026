import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { englishRequirement, matchesIncome, matchesType } from '../docs/criteria.mjs';

const { rows, date } = JSON.parse(readFileSync(new URL('../docs/formasi.json', import.meta.url)));
const quota = vacancies => vacancies.reduce((sum, row) => sum + row.jumlah, 0);

test('snapshot agrees with published BKN totals', () => {
  assert.equal(date, '2026-11-30');
  assert.equal(rows.length, 6403);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  assert.equal(new Set(rows.map(row => row.instansi)).size, 15);
  assert.equal(quota(rows), 90281);
});

test('English labels distinguish required, unlisted, optional, and missing evidence', () => {
  assert.equal(rows.filter(row => englishRequirement(row.persyaratan) === 'requiredTest').length, 229);
  assert.equal(rows.filter(row => englishRequirement(row.persyaratan) === 'unlistedTest').length, 6174);
  assert.equal(englishRequirement([{ nama: 'Sertifikat IELTS', mandatory: 0 }]), 'listedTest');
  assert.equal(englishRequirement([]), 'unknownTest');
  assert.equal(englishRequirement([{ nama: 'Sertifikat bahasa Prancis', mandatory: 1 }]), 'unlistedTest');
});

test('special vacancies use the official vacancy type', () => {
  const special = rows.filter(row => matchesType(row, 'special'));
  assert.equal(special.length, 798);
  assert.equal(quota(special), 1627);
  assert.equal(special.filter(row => matchesType(row, 'PENYANDANG DISABILITAS')).length, 159);
  assert.equal(special.filter(row => matchesType(row, 'LULUSAN TERBAIK')).length, 80);
  assert.equal(special.filter(row => matchesType(row, 'PUTRA/PUTRI PAPUA')).length, 559);
});

test('income uses inclusive overlap and excludes missing amounts when filtered', () => {
  assert.equal(rows.filter(row => matchesIncome(row, 19_000_000, 19_000_000)).length, 23);
  assert.equal(rows.filter(row => matchesIncome(row, 19_000_001, 20_000_000)).length, 0);
  assert.equal(rows.filter(row => matchesIncome(row, 10_000_000, null)).length, 231);
  assert.equal(rows.filter(row => matchesIncome(row, null, 10_000_000)).length, 6344);
  const missing = rows.filter(row => row.penghasilan_min === null);
  assert.equal(missing.length, 2);
  assert(missing.every(row => matchesIncome(row, null, null) && !matchesIncome(row, 0, null)));
  const overlap = rows.filter(row => matchesIncome(row, 10_000_000, 12_000_000));
  assert.equal(overlap.length, 180);
  assert.equal(quota(overlap), 3654);
  assert.equal(overlap.filter(row => matchesType(row, 'special') && englishRequirement(row.persyaratan) === 'unlistedTest').length, 46);
  assert.equal(rows.filter(row => matchesIncome(row, 12_000_000, 10_000_000)).length, 0);
});

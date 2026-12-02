import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { competitionScore, englishRequirement, matchesIncome, matchesType, searchMatcher } from '../docs/criteria.mjs';

const { rows, date } = JSON.parse(readFileSync(new URL('../docs/formasi.json', import.meta.url)));
const quota = vacancies => vacancies.reduce((sum, row) => sum + row.jumlah, 0);

test('education search matches a single qualification and preserves general search', () => {
  const query = 's-1 pendidikan guru pendidikan anak usia dini';
  const indexed = rows.map(row => ({
    educationKeys: row.nama_pendidikan.toLowerCase().split(' | '),
    searchKey: [row.nama_jabatan, row.nama_pendidikan, row.lokasi_formasi, row.instansi].join(' ').toLowerCase()
  }));
  const options = new Set(indexed.flatMap(row => row.educationKeys));
  const expected = indexed.filter(row => row.educationKeys.includes(query));
  assert.equal(expected.length, 117);
  assert.deepEqual(indexed.filter(searchMatcher(query, options)), expected);
  assert.deepEqual(indexed.filter(searchMatcher(query.replace('s-1', 's1'), options)), expected);
  const partial = searchMatcher('s-1 pendidikan guru pendidikan anak usia', options);
  assert(partial(expected[0]));
  assert(!partial({ educationKeys: ['s-1 pendidikan agama islam', 's-2 pendidikan islam anak usia dini'] }));
  assert(searchMatcher('dosen asisten', options)({ searchKey: 'dosen tetap asisten ahli' }));
});

test('competition uses distinct eligible majors per opening and puts missing data last', () => {
  assert.equal(competitionScore(['a', 'a', 'b'], 4), 0.5);
  assert.equal(competitionScore(['a', 'b'], 1), 2);
  assert.equal(competitionScore([], 4), Infinity);
  assert.equal(competitionScore(['a'], 0), Infinity);
});

test('snapshot agrees with published BKN totals', () => {
  assert.equal(date, '2026-12-02');
  assert.equal(rows.length, 21429);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  assert.equal(new Set(rows.map(row => row.instansi)).size, 22);
  assert.equal(quota(rows), 132498);
  assert.equal(rows.filter(row => row.nama_pendidikan === '').length, 97);
});

test('English labels distinguish required, unlisted, optional, and missing evidence', () => {
  assert.equal(rows.filter(row => englishRequirement(row.persyaratan) === 'requiredTest').length, 233);
  assert.equal(rows.filter(row => englishRequirement(row.persyaratan) === 'unlistedTest').length, 21196);
  assert.equal(englishRequirement([{ nama: 'Sertifikat IELTS', mandatory: 0 }]), 'listedTest');
  assert.equal(englishRequirement([]), 'unknownTest');
  assert.equal(englishRequirement([{ nama: 'Sertifikat bahasa Prancis', mandatory: 1 }]), 'unlistedTest');
});

test('special vacancies use the official vacancy type', () => {
  const special = rows.filter(row => matchesType(row, 'special'));
  assert.equal(special.length, 1123);
  assert.equal(quota(special), 2925);
  assert.equal(special.filter(row => matchesType(row, 'PENYANDANG DISABILITAS')).length, 421);
  assert.equal(special.filter(row => matchesType(row, 'LULUSAN TERBAIK')).length, 115);
  assert.equal(special.filter(row => matchesType(row, 'PUTRA/PUTRI PAPUA')).length, 587);
});

test('income uses inclusive overlap and excludes missing amounts when filtered', () => {
  assert.equal(rows.filter(row => matchesIncome(row, 19_000_000, 19_000_000)).length, 23);
  assert.equal(rows.filter(row => matchesIncome(row, 19_000_001, 20_000_000)).length, 0);
  assert.equal(rows.filter(row => matchesIncome(row, 10_000_000, null)).length, 10153);
  assert.equal(rows.filter(row => matchesIncome(row, null, 10_000_000)).length, 21370);
  const missing = rows.filter(row => row.penghasilan_min === null);
  assert.equal(missing.length, 2);
  assert(missing.every(row => matchesIncome(row, null, null) && !matchesIncome(row, 0, null)));
  const overlap = rows.filter(row => matchesIncome(row, 10_000_000, 12_000_000));
  assert.equal(overlap.length, 10102);
  assert.equal(quota(overlap), 16266);
  assert.equal(overlap.filter(row => matchesType(row, 'special') && englishRequirement(row.persyaratan) === 'unlistedTest').length, 46);
  assert.equal(rows.filter(row => matchesIncome(row, 12_000_000, 10_000_000)).length, 0);
});

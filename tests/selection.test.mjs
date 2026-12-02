import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { matchesSelectionStages, selectionFor } from '../docs/selection.mjs';

const { rows } = JSON.parse(readFileSync(new URL('../docs/formasi.json', import.meta.url)));
const select = (instansi, nama_jabatan) => selectionFor({ jenis_pengadaan: 'CPNS', instansi, nama_jabatan });

test('stage filters distinguish the CPNS sequence from confirmed SKB methods', () => {
  assert.equal(rows.filter(row => matchesSelectionStages(row, 'skdOnly')).length, 0);
  assert(rows.every(row => matchesSelectionStages(row, 'skdSkb')));
  const matches = (instansi, stages) => matchesSelectionStages({ instansi, jenis_pengadaan: 'CPNS' }, stages);
  assert.equal(matches('Kementerian Hukum', 'catOnly'), true);
  assert.equal(matches('Badan Pemeriksa Keuangan', 'additionalTests'), true);
  assert.equal(matches('Badan Gizi Nasional', 'catOnly'), false);
  assert.equal(matches('Badan Gizi Nasional', 'additionalTests'), false);
});

test('CPNS selection information identifies agencies awaiting SKB details', () => {
  const pendingAgencies = new Set();
  for (const row of rows) {
    const selection = selectionFor(row);
    if (!selection) {
      pendingAgencies.add(row.instansi);
      continue;
    }
    assert(selection.description, row.instansi);
    assert.equal(new URL(selection.source).protocol, 'https:');
  }
  assert.deepEqual([...pendingAgencies].sort(), [
    'Badan Intelijen Negara',
    'Kementerian Imigrasi dan Pemasyarakatan',
    'Kementerian Kesehatan',
    'Kementerian Pendidikan Dasar dan Menengah'
  ]);
  assert.equal(selectionFor({ jenis_pengadaan: 'PPPK', instansi: 'Kementerian Agama' }), null);
});

test('selection details follow the job group and identify secondary sources', () => {
  assert.match(select('Mahkamah Agung RI', 'ANALIS PERKARA PERADILAN').description, /kitab kuning/);
  assert.match(select('Kementerian Luar Negeri', 'Diplomat Ahli Pertama').description, /bahasa asing/);
  assert.doesNotMatch(select('Kementerian Luar Negeri', 'Auditor Ahli Pertama').description, /bahasa asing/);
  assert.match(select('Kementerian Kehutanan', 'Polisi Kehutanan Ahli Pertama').description, /CAT 60%, kesamaptaan 30%/);
  assert.match(select('Kementerian Kelautan dan Perikanan', 'JURU MUDI KAPAL KELAS III').description, /kesamaptaan 30%/);
  assert.equal(select('Badan Pusat Statistik', 'Statistisi Ahli Pertama').copy, true);
});

test('review flag follows evidence about additional tests', () => {
  assert.equal(select('Badan Pemeriksa Keuangan', 'Auditor Ahli Pertama').needsReview, false);
  assert.equal(select('Kementerian Hukum', 'Analis Hukum Ahli Pertama').needsReview, false);
  assert.equal(select('Badan Gizi Nasional', 'Penelaah Teknis Kebijakan').needsReview, true);
  assert.equal(select('Badan Pusat Statistik', 'Statistisi Ahli Pertama').needsReview, true);
  const polri = select('Kepolisian Negara', 'Perawat Terampil');
  assert.equal(polri.needsReview, true);
  assert.equal(polri.copy, false);
  assert(polri.extraSource);
});

export const nationalSelectionSource = 'https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/';

const agencies = {
  'Badan Gizi Nasional': [
    'SKB menggunakan CAT BKN.',
    'https://www.bgn.go.id/news/pengumuman/pengumuman-seleksi-cpns-badan-gizi-nasional-tahun-anggaran-2026',
  ],
  'Badan Pemeriksa Keuangan': [
    'CAT 50%, tes psikologi lanjutan 25%, tes psikiatri 15%, dan wawancara pengguna 10%. Tes psikologi lanjutan dan psikiatri bersifat menggugurkan.',
    'https://rekrutmen-asn.bpk.go.id/wp-content/uploads/2026/11/1-S.Peng-Pengumuman-Tentang-Pengadaan-Calon-Pegawai-Negeri-Sipil-Pada-Pelaksana-Badan-Pemeriksa-Keuangan-TA-2026.pdf',
  ],
  'Badan Pengawasan Keuangan dan Pembangunan': [
    'CAT 50%, psikotes 40% (nilai minimum 61), dan wawancara 10%.',
    'https://media.pejuangpns.com/dokumen/formasi-cpns-2026/bpkp-pengumuman-42831bd0a157.pdf',
    true,
  ],
  'Badan Pusat Statistik': [
    'Bagian tahapan menyebut CAT BKN. Jadwal mencantumkan non-CAT tanpa rincian penerapannya pada formasi BPS.',
    'https://st-wp.cerehub.id/jadiasn.id/2026/11/1cd067f6-pengumuman-cpns-bps-2026.pdf',
    true,
  ],
  'Badan Siber dan Sandi Negara': [
    'CAT BKN serta seleksi potensi, kesehatan, dan penelitian personel (Litpers).',
    'https://st-wp.cerehub.id/jadiasn.id/2026/11/d3dbf9b0-pengumuman-cpns-bssn-2026.pdf',
    true,
  ],
  'Kejaksaan Republik Indonesia': [
    'CAT 50%, praktik kerja 40%, dan wawancara 10%. Tes kesehatan bersifat menggugurkan.',
    'https://rekrutmen.kejaksaan.go.id/media/pengumuman/2026/PENG-1_2026_Pengadaan_CPNS_2026_signed.pdf',
  ],
  'Kementerian Agama': [
    'CAT 50%, praktik dan sikap kerja berwawasan moderasi beragama 40%, dan wawancara moderasi beragama 10%.',
    'https://sulteng.kemenag.go.id/files/show/pengumuman-tentang-pengadaan-calon-pegawai-negeri-sipil-kementerian-agama-tahun-_50818a809afe3d50e12b7942f316d744.pdf',
  ],
  'Kementerian Hak Asasi Manusia': [
    'CAT substansi jabatan 50%, praktik kerja 40%, dan wawancara 10%.',
    'https://cdn3.kemenham.go.id/Pengumuman%20Pengadaan%20CPNS%20Kementerian%20HAM%20TA%202026.pdf',
  ],
  'Kementerian Hukum': ['SKB menggunakan CAT BKN.', 'https://casn.kemenkum.go.id/download/1'],
  'Kementerian Kehutanan': [
    'Pengumuman mencantumkan SKB CAT dan menetapkan komponen tambahan untuk jabatan kehutanan tertentu.',
    'https://media.pejuangpns.com/dokumen/formasi-cpns-2026/kemenhut-pengumuman-06dae9934beb.pdf',
    true,
  ],
  'Kementerian Kelautan dan Perikanan': [
    'CAT 50%. Untuk non-awak kapal, tes potensi dan karakter serta SJT masing-masing berbobot 10% dan 20% untuk S-2/S-1/D-IV/profesi, ditambah tes IQ 20%. Untuk D-III/SMA/SMK sederajat, bobot tes potensi dan karakter 20% serta SJT 30%.',
    'https://media.pejuangpns.com/dokumen/formasi-cpns-2026/kkp-pengumuman-34f955951cac.pdf',
    true,
  ],
  'Kementerian Kependudukan Dan Pembangunan Keluarga/Badan Kependudukan Dan Keluarga Berencana Nasional': [
    'Jadwal mencantumkan pelaksanaan SKB dengan CAT.',
    'https://st-wp.cerehub.id/jadiasn.id/2026/11/35b6910b-pengumuman-cpns-kemendukbangga-bkkbn-2026.pdf',
    true,
  ],
  'Kementerian Keuangan': [
    'CAT 50%, psikotes 30%, dan tes kesehatan dan kebugaran 20%. Kriteria kelulusan mengikuti jenis kebutuhan yang dilamar.',
    'https://rekrutmen.kemenkeu.go.id/pengumuman/fc64ddd7-7a0d-40a1-9f47-07e5f11396ef',
  ],
  'Kementerian Koperasi': [
    'SKB menggunakan CAT.',
    'https://berkas.kop.go.id/Pengumuman_Seleksi_CalonPNS_2026.pdf',
  ],
  'Kementerian Luar Negeri': [
    'CAT substansi jabatan, pemeriksaan kesehatan fisik dan psikis, esai, serta wawancara substansi.',
    'https://e-casn.kemlu.go.id/pages/faq',
  ],
  'Kementerian Pertanian': [
    'SKB berbobot 60% dari nilai akhir. Jadwal mencantumkan CAT. Rincian tes per jabatan belum terverifikasi.',
    'https://casn.pertanian.go.id/berkas/01a229d1-adaa-7c41-9d0c-3d29e7ffad16/pengumuman-cpns-kementan-tahun-2026.pdf',
  ],
  'Kepolisian Negara': [
    'Humas Polri mengonfirmasi SKB dan pemeriksaan tambahan sesuai jabatan. Salinan paparan menyebut praktik kerja, pemeriksaan kesehatan, tes psikologi, dan penelusuran mental kepribadian. Cakupan tiap tes per jabatan belum terverifikasi.',
    'https://portal.divhumas.polri.go.id/id/explore/peluang-berkarier-di-polri-750-formasi-cpns-2026-resmi-dibuka-b4936d31',
    false,
    'https://st-wp.cerehub.id/jadiasn.id/2026/11/cbe5a441-paparan-pengadaan-cpns-polri-2026.pdf',
  ],
  'Mahkamah Agung RI': [
    'CAT 50%, potensi akademik bermuatan Mahkamah Agung dan peradilan 40%, serta wawancara 10%.',
    'https://www.mahkamahagung.go.id/id/berita/7675/ma-buka-4430-formasi-seleksi-cpns-2026-1600-untuk-calon-hakim',
  ],
};

const agenciesWithUnclearAdditionalTests = new Set([
  'Badan Gizi Nasional',
  'Kementerian Pertanian',
  'Kepolisian Negara',
]);

const agenciesWithAdditionalTests = new Set([
  'Badan Pemeriksa Keuangan',
  'Kejaksaan Republik Indonesia',
  'Kementerian Agama',
  'Kementerian Hak Asasi Manusia',
  'Kementerian Keuangan',
  'Kementerian Luar Negeri',
  'Mahkamah Agung RI',
]);

const agenciesWithCatOnly = new Set(['Kementerian Hukum', 'Kementerian Koperasi']);

export function matchesSelectionStages(row, stages) {
  if (!stages) return true;
  if (row.jenis_pengadaan !== 'CPNS') return false;
  if (stages === 'skdSkb') return true;
  if (stages === 'catOnly') return agenciesWithCatOnly.has(row.instansi);
  if (stages === 'additionalTests') return agenciesWithAdditionalTests.has(row.instansi);
  return false;
}

export function selectionFor(row) {
  if (row.jenis_pengadaan !== 'CPNS' || !Object.hasOwn(agencies, row.instansi)) return null;
  let [description, source, copy = false, extraSource] = agencies[row.instansi];
  const job = row.nama_jabatan.toUpperCase();

  switch (row.instansi) {
    case 'Mahkamah Agung RI':
      if (job === 'ANALIS PERKARA PERADILAN') {
        description = 'CAT 50%, potensi akademik tertulis 25%, psikotes 15%, dan wawancara 10%. Bagi calon hakim peradilan agama, komponen 10% mencakup wawancara dan membaca kitab kuning.';
      }
      if (job === 'PENGADMINISTRASI PERKANTORAN') {
        description = 'Untuk kelompok Pengadministrasi Perkantoran/Petugas Pengamanan Persidangan, CAT 50%, kesamaptaan 30%, psikotes 10%, dan wawancara 10%. Kesamaptaan bersifat menggugurkan.';
      }
      break;
    case 'Kejaksaan Republik Indonesia': {
      const practice = {
        'JAKSA AHLI PERTAMA': 'Praktik berupa simulasi analisis berkas perkara.',
        'SANDIMAN AHLI PERTAMA': 'Praktik berupa simulasi penanganan insiden keamanan informasi.',
        'PRANATA KOMPUTER TERAMPIL': 'Praktik berupa simulasi penanganan masalah komputer, jaringan, dan pengolahan data.',
      };
      description += ' ' + (practice[job] ?? 'Untuk kelompok tenaga kesehatan, praktik berupa uji kasus sesuai jabatan.');
      break;
    }
    case 'Kementerian Luar Negeri':
      if (['DIPLOMAT AHLI PERTAMA', 'PENATA KANSELERAI AHLI PERTAMA', 'PRANATA INFORMASI DIPLOMATIK AHLI PERTAMA'].includes(job)) {
        description += ' Jabatan ini juga mengikuti tes kemampuan bahasa asing.';
      }
      break;
    case 'Kementerian Kehutanan':
      if (/^(POLISI KEHUTANAN|MANGGALA AGNI) (AHLI PERTAMA|TERAMPIL|PEMULA)$/.test(job)) {
        const cat = job === 'POLISI KEHUTANAN AHLI PERTAMA' ? 60 : 50;
        description = `CAT ${cat}%, kesamaptaan ${90 - cat}%, dan sertifikat kompetensi 10%. Tes kesehatan dinilai memenuhi atau tidak memenuhi syarat.`;
      }
      if (/^(PENGENDALI EKOSISTEM HUTAN|PENYULUH KEHUTANAN) (AHLI PERTAMA|TERAMPIL|PEMULA)$/.test(job) || job === 'PELATIH DAN PERAWAT SATWA LIAR') {
        description = 'CAT 90% dan sertifikat kompetensi 10%.';
      }
      extraSource = 'https://casn.kehutanan.go.id/pengumuman.html?id=7646a6d6-d057-4609-8fd0-f7a4ac1fb988';
      break;
    case 'Kementerian Kelautan dan Perikanan':
      if (/^(JURU (MINYAK|MUDI|MASAK)|KELASI|MASINIS III) KAPAL KELAS (I|II|III|IV)$/.test(job)) {
        description = 'Kelompok awak kapal negara mengikuti CAT 50%, tes potensi dan karakter 20%, serta pemeriksaan fisik dan kesamaptaan 30%.';
      }
      extraSource = 'https://sdmao.kkp.go.id/article/pengumuman/pengadaan-pegawai-negeri-sipil-di-lingkungan-kementerian-kelautan-dan-perikanan-tahun-anggaran-2026/detail/';
      break;
  }
  const needsReview = copy || agenciesWithUnclearAdditionalTests.has(row.instansi);
  return { description, source, copy, extraSource, needsReview };
}

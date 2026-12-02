# Pencarian Formasi CASN Nasional 2026

Cari formasi lintas instansi dalam Bahasa Indonesia atau English. Gunakan screening opsional berdasarkan pendidikan, usia, lokasi penempatan, dan jenis formasi. Hasil pencarian bisa digabung dengan filter dan diurutkan berdasarkan urutan data BKN, kuota terbesar, penghasilan tertinggi, atau persaingan terendah. Buka detail untuk melihat pendidikan lengkap, persyaratan, rentang usia, dan penghasilan jika tersedia. Preferensi bahasa dan formasi tersimpan di browser.

## Pencarian dan urutan hasil

- **Cari formasi** menerima kata kunci jabatan, pendidikan, lokasi, dan instansi. Jika pencarian diawali jenjang seperti `S-1` atau `D-IV`, jenjang dan teks jurusan dicocokkan dalam satu kualifikasi. Penulisan `S1` dan `S-1` sama-sama diterima. Nama kualifikasi lengkap yang tercantum dalam data dicocokkan persis. Misalnya, pencarian **S-1 Pendidikan Guru Pendidikan Anak Usia Dini** hanya menampilkan formasi yang mencantumkan kualifikasi tersebut.
- **Persaingan terendah** mengurutkan dari rasio terkecil, yaitu jumlah jurusan unik yang memenuhi syarat dibagi kuota. Formasi dengan rasio sama mengikuti urutan data BKN. Formasi tanpa data jurusan atau kuota positif tampil di akhir. Rasio ini merupakan perkiraan karena snapshot belum memuat jumlah pelamar.

## Data

Data terakhir diambil pada **2 Desember 2026 pukul 08.27 WIB** dari [portal SSCASN BKN](https://sscasn.bkn.go.id/daftar-formasi/). Snapshot [`docs/formasi.json`](docs/formasi.json) mencakup event **Seleksi CASN Nasional 2026** dengan **21.429 formasi**, **22 instansi**, dan **132.498 kebutuhan**. Situs membaca snapshot tersebut saat dibuka. Jumlah pelamar per formasi tidak tersedia di snapshot.

Periksa pengumuman dan ketentuan terbaru di [portal resmi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/).

### Memperbarui snapshot BKN

1. Buka daftar formasi resmi SSCASN di Firefox. Buka **Developer Tools → Network**, muat ulang halaman, lalu cari permintaan yang jalurnya diawali `/portal/api/spf`. Portal dapat menambahkan ID event ke jalur tersebut. Pastikan statusnya **200**, klik kanan permintaan dan pilih **Copy → Copy Response**. Simpan respons sebagai `/tmp/bkn-spf.json` dalam UTF-8 dan catat tanggal serta jam pengambilan dalam WIB. Akses langsung lewat `curl` pernah mendapat HTTP 403.
2. Dari direktori repositori, jalankan perintah berikut dengan tanggal pengambilan dalam format `YYYY-MM-DD`. Perintah menyaring **Seleksi CASN Nasional 2026**, mempertahankan struktur snapshot lama, dan menulis kandidat ke `/tmp/formasi-baru.json`.

   ```bash
   python3 - 2026-12-02 <<'PY'
   import json
   import sys
   from datetime import date
   from pathlib import Path

   tanggal = date.fromisoformat(sys.argv[1]).isoformat()
   lama = json.loads(Path('docs/formasi.json').read_text(encoding='utf-8'))
   respons = json.loads(Path('/tmp/bkn-spf.json').read_text(encoding='utf-8'))
   assert respons['status'] == 200 and respons['error'] is False

   tipe = {kolom: {type(baris[kolom]) for baris in lama['rows']}
           for kolom in lama['rows'][0]}
   rows = []
   for sumber in respons['data']:
       if sumber['nama_event'] != 'Seleksi CASN Nasional 2026':
           continue
       baris = {kolom: sumber[kolom] for kolom in tipe}
       if baris['nama_pendidikan'] is None:
           baris['nama_pendidikan'] = ''
       baris['persyaratan'] = [
           {kolom: syarat[kolom] for kolom in ('nama', 'mandatory')}
           for syarat in baris['persyaratan'] or []
       ]
       for kolom, nilai in baris.items():
           assert type(nilai) in tipe[kolom], (kolom, type(nilai))
       for syarat in baris['persyaratan']:
           assert type(syarat['nama']) is str and type(syarat['mandatory']) is int
       rows.append(baris)

   assert rows and len({baris['id'] for baris in rows}) == len(rows)
   instansi = len({baris['instansi'] for baris in rows})
   kuota = sum(baris['jumlah'] for baris in rows)
   snapshot = {**lama, 'date': tanggal, 'rows': rows}
   Path('/tmp/formasi-baru.json').write_text(
       json.dumps(snapshot, ensure_ascii=False, separators=(',', ':')) + '\n',
       encoding='utf-8',
   )
   print(f'{len(rows)} formasi, {instansi} instansi, {kuota} kebutuhan')
   PY
   ```

3. Cocokkan jumlah formasi dengan total di portal setelah memilih **Seleksi CASN Nasional 2026**. Periksa jumlah instansi dan total kebutuhan terhadap baris event yang sama di respons BKN. Setelah cocok, salin kandidat dengan `cp /tmp/formasi-baru.json docs/formasi.json`. Perbarui waktu dan tiga angka pada bagian **Data** di README ini, lalu sesuaikan ekspektasi berbasis data di `tests/snapshot.test.mjs`. Jalankan `node --test tests/snapshot.test.mjs` dan buka situs lokal di Firefox untuk memeriksa ringkasan, filter, dan detail formasi.
4. Commit perubahan snapshot, README, dan tes, lalu push ke `main`. Setelah GitHub Pages selesai deploy, bandingkan file yang tayang dengan snapshot lokal dari direktori repositori. Jika hasilnya berbeda, cek status deploy dan ulangi pengecekan setelah deploy berhasil.

   ```bash
   curl --compressed -fsSL "https://khaaalila.github.io/formasi-cpns-2026/formasi.json?rev=$(git rev-parse --short HEAD)" -o /tmp/formasi-tayang.json &&
     cmp docs/formasi.json /tmp/formasi-tayang.json
   ```

### Memperbarui rincian tahapan seleksi

Snapshot BKN menyediakan `jenis_pengadaan`, `instansi`, dan `nama_jabatan`. Alur umum CPNS berasal dari [pengumuman BKN](https://www.bkn.go.id/dimulai-27-november-bkn-siapkan-proses-pendaftaran-casn-2026-2027-yang-lebih-sederhana-mudah-dan-transparan/). Rincian SKB disimpan di [`docs/selection.mjs`](docs/selection.mjs) dan ditampilkan di **Lihat detail**. Modul tersebut memuat ringkasan dan tautan untuk 18 dari 22 instansi pada snapshot 2 Desember 2026. Formasi Badan Intelijen Negara, Kementerian Imigrasi dan Pemasyarakatan, Kementerian Kesehatan, dan Kementerian Pendidikan Dasar dan Menengah menampilkan alur umum CPNS, tautan BKN, dan flag **Cek lagi ke sumber** karena rincian SKB instansinya belum terverifikasi.

1. Setelah menyiapkan snapshot baru, jalankan perintah berikut dari direktori repositori untuk mendapatkan daftar instansi dan jabatan yang perlu dicocokkan.

   ```bash
   node -e 'const { rows } = require("./docs/formasi.json"); console.log([...new Set(rows.map(r => [r.jenis_pengadaan, r.instansi, r.nama_jabatan].join(" | ")))].sort().join("\n"))'
   ```

2. Buka kanal rekrutmen resmi tiap instansi. Ambil pengumuman pengadaan **CPNS 2026**, lampiran, serta perubahan atau klarifikasi terbaru. Cocokkan tahun, nomor pengumuman, dan nama instansi. Baca bagian tahapan seleksi serta tabel SKB. Catat jenis tes, bobot dalam SKB, syarat gugur, dan kelompok jabatan atau pendidikan yang disebut. Jika sumbernya salinan atau paparan, cantumkan tautannya dan beri label yang sesuai di situs.
3. Tambahkan ringkasan instansi ke `agencies` di `docs/selection.mjs` dengan nama instansi dari snapshot. Urutan nilai tiap entri adalah ringkasan, URL sumber, penanda salinan, dan URL pendamping jika ada. Tambahkan ketentuan khusus di `selectionFor` setelah mencocokkan nama jabatan, jenjang, dan kualifikasi yang berlaku. Jika satu formasi memuat beberapa kualifikasi, tuliskan syarat tiap kelompok secara eksplisit. Jika sumber hanya memuat CAT atau jadwal, tuliskan sebatas informasi tersebut. Jadwal non-CAT saja belum cukup untuk menetapkan jenis tes atau cakupannya.
4. Periksa flag **Cek lagi ke sumber**. `needsReview` bernilai `true` untuk sumber utama berupa salinan atau instansi dalam `agenciesWithUnclearAdditionalTests`. Tambahkan instansi ke daftar ini jika pengumuman resmi hanya menyebut jadwal, tidak memastikan cakupan tes tambahan, atau berbeda dengan paparan. Jika pengumuman cukup jelas tentang ada atau tidaknya tes tambahan, hapus instansi dari daftar dan gunakan tautan resmi. Formasi CPNS tanpa entri juga menampilkan flag dengan tautan BKN. Tautan sumber tetap tampil pada entri tanpa flag.
5. Jalankan `node --test tests/*.test.mjs`. Buka situs lokal di Firefox, masuk ke daftar formasi dan klik **Lihat detail**. Periksa alur umum, aturan khusus jabatan, tautan sumber, dan tampilnya flag hanya pada kasus yang perlu ditinjau. Setelah perubahan dipublikasikan, buka detail yang sama di GitHub Pages dan cek sumbernya. Jika snapshot ikut berubah, bandingkan juga file yang tayang dengan langkah pembaruan snapshot di atas.

## Menjalankan situs

Jalankan server lokal dari direktori repositori. Situs menggunakan HTML, CSS, dan JavaScript tanpa langkah build.

```bash
python3 -m http.server 8000
```

Buka [localhost:8000/docs/](http://localhost:8000/docs/).

## GitHub Pages

Situs menggunakan folder `docs/` pada branch `main`. Di **Settings → Pages**, pilih **Deploy from a branch**, branch **main**, lalu folder **/docs**. Setelah deploy selesai, buka [situs GitHub Pages](https://khaaalila.github.io/formasi-cpns-2026/).

## Cara membaca filter lanjutan

- **Formasi khusus** mencakup tiga kategori BKN, yaitu penyandang disabilitas, lulusan terbaik, dan putra/putri Papua.
- **Tes bahasa Inggris** ditandai dari teks persyaratan setiap baris dan penanda wajib BKN. “Tes Inggris tidak tercantum di BKN” berarti snapshot tidak menyebutkan tes tersebut. Periksa pengumuman instansi untuk ketentuan lengkap.
- **Tahapan tes** menyaring formasi berdasarkan urutan SKD dan SKB. **SKD saja** kosong untuk snapshot CPNS ini. **SKD → SKB** mencakup seluruh formasi CPNS. Dua pilihan yang lebih spesifik memakai pengumuman resmi yang menetapkan SKB CAT saja atau mencantumkan tes tambahan untuk seluruh formasi instansi. Perbarui daftar di `docs/selection.mjs` saat ketentuan tersebut berubah.
- **Kisaran penghasilan** mencocokkan interval yang beririsan, termasuk batas yang sama. Formasi tanpa data penghasilan tetap tampil ketika kedua batas kosong.

Jalankan seluruh tes dengan `node --test tests/*.test.mjs`, termasuk uji snapshot, pencarian kualifikasi, rasio persaingan, filter, dan tahapan seleksi.

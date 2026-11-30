# Pencarian Formasi CASN Nasional 2026

Cari formasi lintas instansi dalam Bahasa Indonesia atau English. Gunakan screening opsional berdasarkan pendidikan, usia, lokasi penempatan, dan jenis formasi. Hasil dapat dicari, digabung dengan filter, dan diurutkan berdasarkan kuota terbesar. Buka detail untuk melihat pendidikan lengkap, persyaratan, rentang usia, dan penghasilan jika tersedia. Preferensi bahasa dan formasi tersimpan di browser.

## Data

Data terakhir diambil pada **30 November 2026 pukul 18.02 WIB** dari [endpoint JSON BKN](https://api-rekrutmen.bkn.go.id/portal/api/spf). Snapshot [`docs/formasi.json`](docs/formasi.json) mencakup event **Seleksi CASN Nasional 2026** dengan **9.870 formasi**, **18 instansi**, dan **105.770 kebutuhan**. Situs membaca snapshot tersebut saat dibuka. Jumlah pelamar per formasi tidak tersedia di snapshot.

Periksa pengumuman dan ketentuan terbaru di [portal resmi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/).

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
- **Kisaran penghasilan** mencocokkan interval yang beririsan, termasuk batas yang sama. Formasi tanpa data penghasilan tetap tampil ketika kedua batas kosong.

Jalankan uji snapshot dan aturan filter dengan `node --test tests/snapshot.test.mjs`.

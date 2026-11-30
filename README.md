# Pencarian Formasi CASN Nasional 2026

Cari formasi lintas instansi dalam Bahasa Indonesia atau English. Gunakan screening opsional berdasarkan pendidikan, usia, lokasi penempatan, dan jenis formasi. Hasil dapat dicari, digabung dengan filter, dan diurutkan berdasarkan kuota terbesar. Buka detail untuk melihat pendidikan lengkap, persyaratan, rentang usia, dan penghasilan jika tersedia. Preferensi bahasa dan formasi tersimpan di browser.

## Data

Data terakhir diambil pada **30 November 2026 pukul 18.02 WIB** dari [endpoint JSON BKN](https://api-rekrutmen.bkn.go.id/portal/api/spf). Snapshot [`docs/formasi.json`](docs/formasi.json) mencakup event **Seleksi CASN Nasional 2026** dengan **9.870 formasi**, **18 instansi**, dan **105.770 kebutuhan**. Situs membaca snapshot tersebut saat dibuka. Jumlah pelamar per formasi tidak tersedia di snapshot.

Periksa pengumuman dan ketentuan terbaru di [portal resmi SSCASN](https://sscasn.bkn.go.id/daftar-formasi/).

### Memperbarui snapshot BKN

1. Buka daftar formasi resmi SSCASN di Firefox. Buka **Developer Tools → Network**, muat ulang halaman, lalu cari permintaan `/portal/api/spf`. Pastikan statusnya **200**, klik kanan permintaan dan pilih **Copy → Copy Response**. Simpan respons sebagai `/tmp/bkn-spf.json` dalam UTF-8 dan catat tanggal serta jam pengambilan dalam WIB. Akses langsung lewat `curl` pernah mendapat HTTP 403.
2. Dari direktori repositori, jalankan perintah berikut dengan tanggal pengambilan dalam format `YYYY-MM-DD`. Perintah menyaring **Seleksi CASN Nasional 2026**, mempertahankan struktur snapshot lama, dan menulis kandidat ke `/tmp/formasi-baru.json`.

   ```bash
   python3 - 2026-11-30 <<'PY'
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

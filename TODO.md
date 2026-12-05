# Tindak lanjut

Item berikut masih memerlukan validasi atau dukungan infrastruktur. Trading Live tetap dinonaktifkan sampai pemeriksaan adapter MEXC dinyatakan lulus.

- [ ] Verifikasi kontrak order MEXC Futures untuk `XAUT_USDT`: makna `priceUnit`/`volUnit` dibanding skala desimal, ukuran kontrak, leverage, mode posisi, SL/TP, fee, fill, dan perilaku timeout. Buat pengujian adapter berbasis fixture resmi atau sandbox sebelum mengizinkan Live.
- [ ] Ganti pembatasan request yang hanya berlaku per proses dengan rate limit bersama yang atomik sebelum menjalankan beberapa instance serverless/worker. Tetapkan batas berdasarkan route dan identitas pengguna.
- [ ] Kalibrasi batas spread auto-trade terhadap tick pasar dan toleransi konfigurasi; nilai saat ini memiliki floor tetap yang dapat terlalu longgar pada instrumen tertentu.
- [ ] Tentukan baseline equity tepat saat pergantian hari UTC jika scheduler terlambat atau mati; saat ini baseline hari baru memakai equity pada tick pertama yang berhasil, bukan saldo historis tengah malam.
- [ ] Tambahkan representasi candle/chart yang dapat dipakai lewat keyboard dan pembaca layar, termasuk ringkasan data alternatif.
- [ ] Periksa kecocokan `@builder.io/vite-plugin-jsx-loc` dengan Vite 7; metadata paketnya masih membatasi peer dependency ke Vite 4/5 walau build saat ini berhasil.
- [ ] Ukur LCP/INP pada jaringan seluler sebelum memecah bundle. Build saat ini memperingatkan chunk utama 724,85 kB minified (211,61 kB gzip).
- [ ] Pin GitHub Actions ke commit SHA yang diverifikasi dan jadwalkan pembaruan pin secara terkontrol.
- [ ] Jalankan pengujian responsif dan aksesibilitas pada browser/perangkat representatif; pemeriksaan sebelumnya belum mencakup perangkat fisik, Lighthouse, atau axe.

## Pemeriksaan rilis

- Jangan mengaktifkan `DIRECT_LIVE_ENABLED` sebelum seluruh validasi exchange di atas lulus dan direview.
- Migrasi database harus ditinjau, di-backup, lalu diuji pada target terpisah sebelum rilis.
- Deploy hanya setelah mendapat instruksi eksplisit dan seluruh quality gate lulus.

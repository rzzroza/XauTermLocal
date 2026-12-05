# XauTermLocal di Termux

## Status

Repositori ini adalah salinan terpisah dari XAU//TERM dengan antarmuka dan logika trading yang sama. Dukungan Android/Termux masih eksperimental. Instalasi dependency, build native, dan layanan yang diperlukan belum diverifikasi pada perangkat Android. Jangan menganggap aplikasi siap dipakai untuk Trading Live.

Termux dapat menjalankan proses Node.js untuk server aplikasi, lalu browser pada ponsel yang sama dapat membuka `http://127.0.0.1:3000`. Ponsel berfungsi sebagai host proses, bukan sekadar remote control.

## Yang tetap dibutuhkan

Termux tidak menghapus kebutuhan backend aplikasi. Server ini masih memerlukan MySQL yang dapat dijangkau, konfigurasi OAuth Manus, dan environment rahasia yang sesuai. Login OAuth dengan alamat lokal seperti `http://localhost:3000/api/oauth/callback` harus diizinkan oleh konfigurasi provider sebelum bisa digunakan. Belum ada mode database lokal atau autentikasi lokal khusus Android.

Build bergantung pada Node.js, pnpm, Vite, dan esbuild. Dukungan paket dan binary native pada versi Android/arsitektur ponsel tertentu belum diuji. Jangan menaruh nilai rahasia di file yang akan di-commit; buat `.env` dari `.env.example` hanya pada perangkat, dan jangan kirim isinya melalui issue atau chat.

## Batas Android

Android dapat menunda atau menghentikan kerja jaringan dan proses latar belakang saat perangkat idle. Termux:Boot dan `termux-wake-lock` dapat membantu menjalankan skrip setelah boot dan mengurangi deep sleep, tetapi tidak menjamin uptime. Pengaturan produsen ponsel, jaringan seluler, panas, baterai, restart, atau penghentian aplikasi tetap dapat memutus worker.

Termux bukan pengganti Windows VPS untuk MetaTrader 4/5. EA Windows tidak berjalan langsung di Termux. Untuk broker forex, integrasi membutuhkan API resmi broker atau runtime MT4/MT5 terpisah.

## Pengamanan

Sebelum build, semua flag trading tetap nonaktif:

```env
DIRECT_LIVE_ENABLED=false
AUTO_TRADE_WORKER_ENABLED=false
AUTO_TRADE_PERSISTENT_RUNTIME=false
```

Jangan mengaktifkan Live dari eksperimen Termux. Jangan membuka port server ke internet, memakai port-forwarding, atau menaruh service di tunnel publik. Server Node saat ini bind ke `0.0.0.0`; akses hanya dari perangkat sendiri sampai kontrol jaringan dan autentikasi lokal diverifikasi.

Uji dulu pada backtest dan lingkungan non-live. Sebelum penggunaan lain, verifikasi instalasi Node/pnpm, build, callback OAuth lokal, koneksi database, pemulihan setelah reboot, perilaku Doze, serta log saat jaringan terputus. Sampai pemeriksaan itu selesai, proses Termux tidak boleh menjadi satu-satunya pengaman untuk order atau posisi yang terbuka.

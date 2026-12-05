# XauTermLocal

Salinan eksperimen XAU//TERM untuk menjalankan server di perangkat sendiri, terutama Android melalui Termux. Fokusnya uji tampilan dan backtest lokal. **Belum diuji untuk Trading Live dan bukan konfigurasi produksi.**

## Jalankan di Termux

Pasang Termux dari [F-Droid](https://f-droid.org/en/packages/com.termux/) atau [rilis GitHub resmi](https://github.com/termux/termux-app). Jangan mencampur Termux atau pluginnya dari sumber berbeda.

Di Termux, jalankan:

```bash
pkg update && pkg upgrade -y
pkg install git nodejs-lts build-essential python -y
npm install -g pnpm@10.34.5

git clone https://github.com/rzzroza/XauTermLocal.git
cd XauTermLocal
pnpm install --frozen-lockfile
cp .env.example .env
pnpm dev
```

Biarkan Termux tetap berjalan. Buka Chrome atau browser mandiri lain di ponsel yang sama, lalu kunjungi <http://127.0.0.1:3000>. Jika browser mini di aplikasi menampilkan `ERR_CLEARTEXT_NOT_PERMITTED`, ketik alamat itu langsung di Chrome. Tekan `Ctrl+C` di Termux untuk menghentikan server.

Untuk mengambil pembaruan repo:

```bash
cd ~/XauTermLocal
git pull --ff-only origin main
pnpm install --frozen-lockfile
pnpm dev
```

## Yang perlu diketahui

- Tanpa konfigurasi OAuth dan MySQL yang dapat dijangkau, server dapat menyala tetapi login dan fitur yang menyimpan data tidak akan berfungsi. Belum ada mode database atau autentikasi lokal khusus.
- `.env.example` belum berisi konfigurasi rahasia yang diperlukan untuk login. Simpan nilai milikmu hanya di `.env` pada perangkat; jangan commit atau kirim isinya.
- Android dapat menunda atau menghentikan Termux saat ponsel tidur. Server ini juga bind ke `0.0.0.0`; gunakan hanya untuk uji lokal, jangan buat tunnel, port-forward, atau membukanya ke internet.
- Biarkan `DIRECT_LIVE_ENABLED=false`, `AUTO_TRADE_WORKER_ENABLED=false`, dan `AUTO_TRADE_PERSISTENT_RUNTIME=false`. Jangan masukkan API key MEXC atau gunakan Termux untuk mengirim order.
- Dukungan Termux masih eksperimental. Paket native mungkin belum cocok pada setiap versi Android atau arsitektur ponsel. Lightning CSS Android ARM64 sudah ditambahkan; jika muncul error native lain, simpan pesan error lengkap untuk diperiksa.

Daftar strategi dan batasannya ada di [`docs/strategies.md`](docs/strategies.md). Catatan Termux lebih lengkap ada di [`docs/termux.md`](docs/termux.md).

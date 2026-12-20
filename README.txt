# SHADOW KEY SYSTEM — starter project

Project ini berisi halaman antarmuka dan backend untuk menerbitkan key setelah CAPTCHA valid.
Ini **belum berupa APK siap instal**. Halaman web perlu dibungkus menjadi APK Android (misalnya WebView), dan backend perlu dipasang terlebih dahulu.

## Komponen
- `index.html`: antarmuka hitam-ungu.
- `worker.js`: backend Cloudflare Worker untuk memvalidasi token Turnstile di server dan membuat key.
- Masa berlaku key default: 24 jam.

## Setup yang diperlukan
1. Buat widget Cloudflare Turnstile dan daftarkan domain tempat halaman akan dijalankan.
2. Ganti `YOUR_TURNSTILE_SITE_KEY` di `index.html` dengan Site Key.
3. Deploy `worker.js` sebagai Cloudflare Worker.
4. Buat binding KV bernama `SHADOW_KEYS` dan hubungkan ke Worker.
5. Tambahkan secret Worker bernama `TURNSTILE_SECRET` berisi Secret Key Turnstile.
6. Ganti `https://YOUR-WORKER.workers.dev` pada `API_URL` di `index.html` dengan URL Worker kamu.
7. Host `index.html` pada domain yang terdaftar di Turnstile, lalu bungkus halaman tersebut menjadi APK Android.

## Catatan keamanan
- Secret Key hanya boleh disimpan sebagai Worker secret, jangan ditaruh di HTML/APK.
- Validasi CAPTCHA dilakukan oleh backend, bukan hanya dari tampilan aplikasi.
- Endpoint ini menerbitkan key 24 jam setelah CAPTCHA lolos. Untuk aplikasi produksi, tambahkan pembatasan permintaan, pemeriksaan penggunaan key, dan endpoint validasi key sesuai kebutuhan.
- CORS `*` cocok untuk starter/demo; batasi ke domain aplikasi saat dipublikasikan.

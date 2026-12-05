# Our Little Date ♡

Website undangan date digital dengan intro surat interaktif, semburan bunga, transisi kelopak jatuh, pemilihan jadwal, aktivitas, dress code, catatan, dan ringkasan yang bisa dibagikan melalui WhatsApp.

## Menjalankan website

Pastikan Node.js versi 20.19+ atau 22.12+ sudah terpasang.

```bash
npm install
npm run dev
```

Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`).

## Personalisasi

Buka `src/config/invitation.ts`, lalu ubah:

- `senderName`: nama pengundang.
- `recipientName`: nama pasangan.
- `whatsappNumber`: nomor WhatsApp tujuan dengan format internasional, misalnya `6281234567890`.
- `openingMessage`: pesan pada halaman pembuka.
- `closingMessage`: pesan penutup pada kartu undangan.
- `timezoneLabel`: label waktu yang ditampilkan.

Jika `whatsappNumber` dibiarkan kosong, tombol WhatsApp akan membuka WhatsApp dengan pilihan kontak secara manual. Pengguna tetap harus menekan tombol kirim di WhatsApp.

Aktivitas dan pilihan dress code juga dapat diubah pada file konfigurasi yang sama.

## Fitur

- Intro amplop/surat yang dapat diklik.
- Animasi surat terbuka, flower burst, dan kelopak bunga jatuh.
- Tampilan responsif untuk ponsel, tablet, dan desktop.
- Kalender tanggal dengan validasi tanggal lampau.
- Pemilihan beberapa aktivitas dan satu dress code.
- Catatan opsional.
- Ringkasan undangan dan berbagi melalui WhatsApp.
- Salin ringkasan ke clipboard.
- Progres form disimpan sementara di `sessionStorage`.
- Mendukung `prefers-reduced-motion`.

## Pengujian dan build

```bash
npm run typecheck
npm run build
```

## Deploy

Website ini dapat dipublikasikan sebagai situs statis di Vercel atau Netlify.

- Build command: `npm run build`
- Output directory: `dist`

Setelah deploy, bagikan URL HTTPS hasil deploy kepada pasangan. Tautan `localhost` hanya dapat dibuka di perangkat yang menjalankan server lokal.


## Animasi surat dan bunga
- `src/components/LetterIntro.tsx` mengatur urutan surat dibuka, semburan bunga, dan bunga berjatuhan.
- `src/components/intro/FlowerIllustration.tsx` berisi ilustrasi bunga SVG dengan variasi warna pink, kuning, biru, putih, coral, dan ungu.
- Ukuran, jumlah, posisi, dan durasi animasi dapat disesuaikan dari array `burstFlowers` dan `fallingFlowers` di `LetterIntro.tsx`.
- Animasi dan ukuran responsif diatur pada blok `LETTER INTRO` di `src/styles.css`.

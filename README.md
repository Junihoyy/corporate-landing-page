# Corporate Landing Page

Website profil perusahaan untuk **CV. Multikon Erindotama**, penyedia peralatan dan layanan dapur komersial. Proyek ini dibuat dengan Next.js dan dapat dijadikan titik awal untuk website profil bisnis lain. Sesuaikan konten, identitas merek, dan gambar sebelum menggunakannya untuk perusahaan Anda.

## Fitur

- Halaman Home, About, Services, dan Projects.
- Tampilan responsif untuk desktop dan perangkat seluler.
- Animasi antarmuka dan optimasi gambar.
- Komponen formulir kontak dan newsletter, dengan handler email berbasis Resend.

## Teknologi

- Next.js 16 dan React 19
- TypeScript
- Tailwind CSS 4
- Motion
- Resend untuk pengiriman email formulir

## Persyaratan

- Node.js 20.9 atau lebih baru
- npm

## Menjalankan secara lokal

1. Clone repository dan masuk ke direktori proyek:

   ```bash
   git clone https://github.com/Junihoyy/corporate-landing-page.git
   cd corporate-landing-page
   ```

2. Pasang dependencies:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

## Konfigurasi email

Untuk mengaktifkan pengiriman formulir melalui Resend, buat file `.env.local` di root proyek:

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=alamat-penerima@example.com
MAIL_FROM="Nama Website <no-reply@domain-anda.com>"
```

`MAIL_FROM` bersifat opsional. Untuk mengirim email dari domain sendiri, verifikasi domain tersebut di Resend. Jangan pernah mengunggah `.env.local` atau membagikan API key; file environment sudah dikecualikan dari Git.

Catatan: handler saat ini berada di `src/api/contact/route.ts` dan `src/api/newsletter/route.ts`. Next.js App Router hanya mendaftarkan Route Handler di dalam `src/app/api/`; pindahkan handler ke `src/app/api/contact/route.ts` dan `src/app/api/newsletter/route.ts` agar endpoint formulir aktif.

Saat ini formulir newsletter mengirim pemberitahuan email ke alamat penerima, belum menyimpan pelanggan ke mailing list.

## Perintah yang tersedia

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run lint` | Menjalankan ESLint |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan build produksi |

## Kontribusi

Kontribusi, laporan bug, dan saran pengembangan sangat dipersilakan. Silakan buat fork, kerjakan perubahan pada branch terpisah, lalu ajukan pull request. Sebelum mengajukan perubahan, jalankan:

```bash
npm run lint
npm run build
```

## Lisensi

Repository ini belum menyertakan file `LICENSE`. Tanpa lisensi, publikasi di GitHub tidak otomatis memberi izin kepada orang lain untuk menggunakan, mengubah, atau mendistribusikan kode ini. Tambahkan lisensi open source pilihan Anda sebelum mengizinkan penggunaan ulang.

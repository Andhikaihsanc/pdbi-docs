# PDBI Docs

Dokumentasi produk dan teknis Budaya Indonesia, dibuat dengan Astro dan Starlight. Isi mencakup arsitektur Flutter, alur fitur, API, penyimpanan lokal, platform, serta modul CMS dan permission.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321`.

## Build

```bash
npm run build
npm run preview
```

Screenshot aplikasi diletakkan di `public/screenshots/`. Setiap halaman sudah menyiapkan slot untuk gambar yang belum tersedia. Nama file screenshot yang dibutuhkan tercantum di `public/screenshots/README.md`.

Diagram menggunakan Mermaid. Halaman dokumentasi utama berada di `src/content/docs/mulai/`, dan peta CMS berada di `src/content/docs/cms/`.

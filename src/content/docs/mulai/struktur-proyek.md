---
title: Struktur proyek
description: Direktori utama aplikasi Flutter dan project dokumentasinya.
---

```text
pdbi_mobile/
├── lib/
│   ├── main.dart                    # Bootstrap, provider, dan route awal
│   ├── main_bottom_nav_page.dart    # Shell tab dan coachmark
│   ├── models/                      # Model response backend
│   ├── onboarding/                  # Onboarding
│   ├── pages/
│   │   ├── public/                  # Beranda, telusur, autentikasi
│   │   ├── private/                 # Tambah entri, markah, pengaturan
│   │   └── navigator/               # Nested navigator
│   ├── utils/                       # API, provider, responsive, monetisasi
│   └── widgets/                     # Form, bottom sheet, chart, media, UI
├── assets/                          # Logo, ilustrasi, icon, GeoJSON
├── android/                         # Manifest, Gradle, platform Android
├── ios/                             # Xcode project dan permission iOS
├── web/                             # Bootstrap Flutter Web
├── test/                            # Flutter tests
```

`pdbi-docs` berdiri sendiri di folder sejajar repository aplikasi. Project dokumentasi menggunakan Astro Starlight dan menyimpan isi di `src/content/docs/`.

## Penempatan fitur

- Tambahkan halaman yang terkait UI ke `lib/pages/` dan komponen yang dapat dipakai ulang ke `lib/widgets/`.
- Data response baru sebaiknya memiliki model pada `lib/models/`.
- Request backend ditempatkan pada service yang sesuai: publik atau authenticated/CMS.
- Aset yang dipakai Flutter perlu didaftarkan di `pubspec.yaml`.
- Halaman dokumentasi aplikasi dan CMS berada di `pdbi-docs/src/content/docs/` pada sibling project.

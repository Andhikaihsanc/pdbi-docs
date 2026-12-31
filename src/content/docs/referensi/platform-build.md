---
title: Platform dan build
description: Konfigurasi platform, permission perangkat, dan perintah build PDBI.
---

## Identitas aplikasi

- Nama aplikasi: Budaya Indonesia.
- Flutter package: `pdbi`.
- Android application ID: `com.bfi.pdbi`.
- Versi ada di `pubspec.yaml`; source saat dokumentasi dianalisis menunjukkan `1.0.39+44`.
- `API_DOMAIN` dapat diubah dengan `--dart-define`.

## Platform

| Platform | Catatan |
| --- | --- |
| Android | Manifest memuat internet, kamera, storage sesuai kebutuhan app, network state, iklan, dan billing. |
| iOS | `Info.plist` mendeskripsikan akses kamera, foto, penyimpanan foto, ads, dan StoreKit. |
| Web | Flutter web bootstrap tersedia di `web/`; perilaku plugin tertentu bergantung dukungan web. |
| Desktop | Scaffold Flutter tersedia; fitur native mobile tidak otomatis tersedia di target desktop. |

## Build umum

```bash
flutter build apk --release --dart-define=API_DOMAIN=https://api.example.test
flutter build appbundle --release --dart-define=API_DOMAIN=https://api.example.test
flutter build ios --release --dart-define=API_DOMAIN=https://api.example.test
```

Build Android release dapat memakai `--obfuscate` dan `--split-debug-info` sesuai proses distribusi. Simpan signing key di luar repository dan jangan menyalin kredensial ke dokumentasi.

## Bootstrap asset

`flutter_native_splash` mengatur splash Android/iOS; `flutter_launcher_icons` mengatur icon. Setelah mengubah config jalankan generator package terkait. Pastikan asset baru terdaftar pada bagian `flutter.assets` di `pubspec.yaml`.

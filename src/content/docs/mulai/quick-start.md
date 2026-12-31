---
title: Mulai cepat
description: Menyiapkan Flutter, konfigurasi API, dan menjalankan aplikasi PDBI.
---

## Prasyarat

| Tool | Catatan |
| --- | --- |
| Flutter SDK | `pubspec.yaml` meminta Flutter `>=3.47.0` dan Dart `^3.13.0`. |
| Android Studio | Android SDK dan emulator untuk target Android. |
| Xcode dan CocoaPods | Diperlukan untuk build dan menjalankan target iOS pada macOS. |
| Git | Untuk mengambil repository dan meninjau perubahan. |

## Setup

```bash
flutter pub get
flutter run
```

Pilih perangkat tertentu bila ada beberapa target:

```bash
flutter devices
flutter run -d <device-id>
```

## Domain API

Base domain dibaca melalui `API_DOMAIN` dengan fallback yang ditetapkan pada konfigurasi aplikasi. Untuk mengarahkan aplikasi ke server lain gunakan `--dart-define`:

```bash
flutter run --dart-define=API_DOMAIN=https://api.example.test
```

Konfigurasi `App-Api` berada di `lib/utils/app_config.dart`. Dokumentasi dan log tidak boleh memuat nilai header tersebut.

## Target platform

Repository menyediakan target Android, iOS, web, macOS, Linux, dan Windows. Integrasi tertentu bersifat platform khusus: AdMob dan in-app purchase terutama berjalan pada platform mobile; kamera dan pemilih berkas mengikuti kemampuan plugin pada perangkat.

Untuk build rilis Android, instruksi build memakai konfigurasi signing lokal dan `--dart-define=API_DOMAIN=...`. Jangan commit keystore atau file kredensial.

## Pemeriksaan developer

```bash
flutter analyze
flutter test
```

Perintah ini memeriksa analisis statis dan test suite Flutter yang tersedia. Detail release dan asset platform dijelaskan pada [Platform dan build](../../referensi/platform-build/).

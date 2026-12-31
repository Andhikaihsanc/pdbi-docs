---
title: Media, iklan, dan premium
description: Pemutar media, upload file, iklan, dan integrasi langganan premium.
---

## Jenis media entri

Model detail mengenali gambar, YouTube, audio, video, PDF, dan tipe yang tidak dikenali. UI menggunakan package viewer/player yang sesuai. Form entri memakai image/file picker dan menyediakan halaman capture kamera untuk foto/video.

## Iklan

`AdHelper` mengelola adaptive banner dan interstitial. Banner tampil di dekat bottom navigation bagi pengguna non-premium. `MyApp` menjadwalkan permintaan interstitial berkala; interval saat ini sepuluh menit. Interstitial iOS dinonaktifkan pada helper.

## Langganan premium

`InAppPurchaseHelper` menghubungkan pembelian App Store/Google Play dan `SubscriptionProvider` menyimpan status lokal. Produk yang dipakai di kode:

| Store | Bulanan | Tahunan |
| --- | --- | --- |
| Android | `premium_month` | `premium_year` |
| iOS | `monthly_premium` | `yearly_premium` |

UI subscription menampilkan produk dan benefit berdasar data store/aplikasi. Status lokal bukan bukti otoritatif pembelian untuk backend.

## Asset dan rendering

- Peta memakai GeoJSON provinsi lokal, `flutter_map`, dan `flutter_map_geojson`.
- Grafik dashboard memakai `fl_chart`.
- Rich text pada form memakai `flutter_quill`, lalu dikonversi ke HTML untuk payload entri.
- PDF didukung oleh viewer package yang dideklarasikan di `pubspec.yaml`.

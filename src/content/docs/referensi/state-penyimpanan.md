---
title: State dan penyimpanan lokal
description: Provider, session, status onboarding, coachmark, langganan, dan navigasi berkas.
---

## Provider

| Provider | Tanggung jawab |
| --- | --- |
| `AuthProvider` | Login/daftar/logout, signature dan expiry session, tab aktif, pencarian lintas layar, menu CMS. |
| `SubscriptionProvider` | Status premium, produk aktif, masa berlaku, downgrade tertunda, dan sinkronisasi purchase. |
| `BerkasNavigationProvider` | Riwayat navigasi folder pada pengawasan berkas. |

Sebagian state layar tetap hidup sebagai state lokal `StatefulWidget`. Provider dipakai untuk state yang lintas halaman atau perlu memicu rebuild pada shell.

## SharedPreferences keys yang digunakan

| Key | Arti |
| --- | --- |
| `termsAccepted` | Persetujuan ketentuan. |
| `privacyAccepted` | Persetujuan privasi. |
| `onboardingSeen` | Onboarding pernah diselesaikan. |
| `signature` | Signature session untuk API authenticated. |
| `expired` | Timestamp expiry session dari backend. |
| `appCoachmarkSeenPublic` | Coachmark pengguna publik sudah dilihat. |
| `appCoachmarkSeenPrivate` | Coachmark pengguna login sudah dilihat. |
| `isPremiumUser` | Status premium lokal. |
| `subscriptionExpiry` | Waktu akhir subscription. |
| `activePlanId` | ID paket yang aktif. |
| `pendingDowngradeId` | Paket downgrade yang menunggu perubahan. |

## Session

Saat bootstrap, aplikasi membaca `signature` dan `expired`. Login menyimpan nilai dari response. Logout menghapus dua key tersebut. `refresh_token` dibaca pada alur login, tetapi daftar key persistence saat ini menyimpan signature dan expired; jangan mengasumsikan refresh token dipulihkan saat startup.

Coachmark punya penyimpanan berbeda untuk publik dan private. Perubahan login mengganti urutan tab sekaligus mengubah kunci coachmark yang diperiksa.

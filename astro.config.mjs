import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.budaya-indonesia.org',
  integrations: [
    starlight({
      title: 'Dokumentasi Budaya Indonesia',
      description: 'Panduan menggunakan aplikasi Budaya Indonesia.',
      locales: { root: { label: 'Indonesia', lang: 'id' } },
      defaultLocale: 'root',
      customCss: ['./src/styles/custom.css'],
      expressiveCode: false,
      head: [
        {
          tag: 'script',
          attrs: { type: 'module', src: '/mermaid-init.js' },
        },
      ],
      logo: { src: './src/assets/logo-pdbi.png', alt: 'Budaya Indonesia', replacesTitle: true },
      sidebar: [
        { label: 'Mulai', items: [
          { label: 'Gambaran proyek', link: '/mulai/' },
          { label: 'Mulai cepat', link: '/mulai/quick-start/' },
          { label: 'Arsitektur aplikasi', link: '/mulai/arsitektur-teknis/' },
          { label: 'Alur startup', link: '/mulai/alur-startup-dan-route/' },
          { label: 'Struktur proyek', link: '/mulai/struktur-proyek/' },
        ] },
        { label: 'Fitur', items: [
          { label: 'Peta fitur', link: '/fitur/' },
          { label: 'Beranda dan eksplorasi', items: [
            { label: 'Beranda', link: '/jelajahi/beranda/' },
            { label: 'Cari entri', link: '/jelajahi/cari-entri/' },
            { label: 'Tambah entri', link: '/akun/membuat-entri/' },
            { label: 'Markah', link: '/akun/markah/' },
            { label: 'Kelola', link: '/kelola/' },
          ] },
          { label: 'Akun dan kontribusi', items: [
            { label: 'Masuk dan daftar', link: '/akun/masuk-daftar/' },
            { label: 'Lupa dan perbarui kata sandi', link: '/fitur/lupa-kata-sandi/' },
            { label: 'Menyunting entri', link: '/fitur/sunting-entri/' },
            { label: 'Profil dan pengaturan', link: '/akun/profil/' },
            { label: 'Peta dan provinsi', link: '/fitur/peta-dan-provinsi/' },
            { label: 'Entri terbaru dan pilihan', link: '/fitur/daftar-entri/' },
            { label: 'Detail, media, dan berkas entri', link: '/jelajahi/detail-entri/' },
          ] },
        ] },
        { label: 'CMS / Kelola', items: [
          { label: 'Peta CMS dan permission', link: '/cms/' },
          { label: 'Dasbor', link: '/cms/dasbor/' },
          { label: 'Pengawasan entri', link: '/cms/pengawasan-entri/' },
          { label: 'Sampah entri', link: '/cms/sampah-entri/' },
          { label: 'Laporan entri', link: '/cms/laporan-entri/' },
          { label: 'Diskusi', link: '/cms/diskusi/' },
          { label: 'Berkas', link: '/cms/berkas/' },
          { label: 'Pengguna dan peran', link: '/cms/pengguna-peran/' },
          { label: 'Doodle web dan mobile', link: '/cms/doodle/' },
          { label: 'Aktivitas dan akun', link: '/cms/aktivitas-akun/' },
        ] },
        { label: 'Integrasi', items: [
          { label: 'Ringkasan integrasi', link: '/integrasi/' },
          { label: 'API dan sesi', link: '/integrasi/api-dan-sesi/' },
          { label: 'Media dan berkas', link: '/integrasi/media-dan-berkas/' },
          { label: 'Layanan perangkat', link: '/integrasi/native-dan-perangkat/' },
        ] },
        { label: 'Panduan', items: [
          { label: 'Panduan pengembangan', link: '/panduan/' },
          { label: 'Menjalankan pada perangkat', link: '/panduan/menjalankan-perangkat/' },
          { label: 'Menambah fitur', link: '/panduan/menambah-fitur/' },
          { label: 'Pemeriksaan perubahan', link: '/panduan/pemeriksaan/' },
          { label: 'Mulai cepat Flutter', link: '/mulai/quick-start/' },
          { label: 'Platform dan build', link: '/referensi/platform-build/' },
        ] },
        { label: 'Kontribusi', link: '/kontribusi/' },
        { label: 'Referensi', items: [
          { label: 'Referensi teknis', link: '/referensi/' },
          { label: 'API dan layanan data', link: '/referensi/api-layanan/' },
          { label: 'Environment dan konfigurasi', link: '/referensi/environment/' },
          { label: 'Tumpukan teknologi', link: '/referensi/tech-stack/' },
          { label: 'Model data', link: '/referensi/model-data/' },
          { label: 'Permission CMS', link: '/referensi/permission/' },
          { label: 'State dan penyimpanan', link: '/referensi/state-penyimpanan/' },
          { label: 'Media, iklan, dan premium', link: '/referensi/media-premium/' },
          { label: 'Platform dan build', link: '/referensi/platform-build/' },
        ] },
        { label: 'Konsep', items: [
          { label: 'Konsep aplikasi', link: '/konsep/' },
          { label: 'Manajemen state', link: '/konsep/state-management/' },
          { label: 'Jaringan dan request', link: '/konsep/networking/' },
          { label: 'Penanganan error', link: '/konsep/error-handling/' },
          { label: 'Layout responsif', link: '/konsep/responsive/' },
        ] },
        { label: 'Pemecahan masalah', link: '/pemecahan-masalah/' },
        { label: 'Rilis', items: [
          { label: 'Ringkasan rilis', link: '/rilis/' },
          { label: 'Alur rilis aplikasi', link: '/rilis/alur-aplikasi/' },
        ] },
      ],
    }),
    mdx(),
  ],
});

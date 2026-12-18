# Universitas Alkadri — Sistem Administrasi Kampus

Prototipe web sistem administrasi kampus untuk universitas fiktif **Universitas Alkadri**. Sistem ini mengelola surat, arsip, pengajuan mahasiswa, agenda, dan data pegawai dalam satu dashboard, dengan dua peran pengguna: **administrator** dan **mahasiswa**.

> Proyek portofolio mata kuliah. Semua data yang tampil adalah data contoh.

## Fitur

| Modul | Keterangan |
|---|---|
| Dashboard | Ringkasan jumlah surat masuk, surat keluar, arsip, dan pengajuan |
| Surat Masuk & Surat Keluar | Pencatatan, pencarian, dan status surat |
| Arsip Digital | Penyimpanan dan klasifikasi dokumen |
| Pengajuan Surat (mahasiswa) | Mahasiswa mengajukan surat dan memantau statusnya |
| Pengajuan Mahasiswa (admin) | Admin memproses pengajuan yang masuk |
| Riwayat Pengajuan | Jejak pengajuan per mahasiswa |
| Agenda & Rapat | Jadwal rapat dan kegiatan |
| Pengumuman | Informasi kampus |
| Data Pegawai & Manajemen Pengguna | Data pegawai dan akun pengguna |
| Profil | Data akun yang sedang masuk |

## Teknologi

HTML, CSS, dan JavaScript (vanilla). Sesi login disimpan di `localStorage`/`sessionStorage`. Tidak memakai backend.

## Cara Menjalankan

1. Clone repo ini.
2. Buka `index.html` di browser, atau jalankan server lokal, misalnya `npx serve .`.

## Akun Demo

| Peran | Username | Password |
|---|---|---|
| Administrator | `admin` | `admin123` |
| Mahasiswa | `2024001` | `mhs123` |

Akun ini hanya untuk demo. Login dilakukan di sisi browser, sehingga tidak dimaksudkan untuk penggunaan nyata.

## Pengembang

Mohammed Fadhillah Ramadhon Mirza Noor Alkadri — S1 Sistem Informasi, UPN "Veteran" Yogyakarta

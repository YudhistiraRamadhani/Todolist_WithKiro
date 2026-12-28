# Requirements Document

## Introduction

Fitur ini menambahkan halaman `/tugas` pada aplikasi catatan tugas. Halaman menampilkan daftar tugas yang dibaca dari `data/tugas.json`, dilengkapi dengan filter berdasarkan status dan pencarian berdasarkan judul. Sasaran utamanya adalah freelancer yang ingin langsung melihat tugas hari ini di laptop maupun ponsel dalam waktu di bawah 5 detik.

## Glossary

| Istilah | Definisi |
|---|---|
| **Aplikasi** | Aplikasi catatan tugas berbasis Vite + React (SPA) |
| **Halaman Tugas** | Halaman di rute `/tugas` yang menampilkan daftar tugas |
| **Tugas** | Satu entri pekerjaan dengan properti: judul, status, dan prioritas |
| **Status** | Kondisi kemajuan tugas; salah satu dari: `antre`, `berjalan`, atau `selesai` |
| **Prioritas** | Tingkat kepentingan tugas; salah satu dari: `rendah`, `sedang`, atau `tinggi` |
| **Filter Status** | Kontrol UI untuk menyaring tugas berdasarkan nilai status |
| **Kolom Pencarian** | Kolom input teks untuk menyaring tugas berdasarkan kata kunci judul |
| **Hasil Kosong** | Kondisi ketika tidak ada tugas yang cocok dengan filter dan/atau pencarian aktif |
| **data/tugas.json** | Berkas JSON di `src/data/tugas.json` yang menjadi sumber data sementara |
| **Komponen Interaktif** | Komponen React yang membutuhkan state atau event handler |

## Requirements

### Requirement 1: Menampilkan Daftar Tugas

**User Story:** Sebagai pengguna, saya ingin melihat semua tugas dengan judul, status, dan prioritas sehingga saya bisa langsung mengetahui apa yang harus dikerjakan.

#### Acceptance Criteria

1.1 THE Aplikasi SHALL membaca data tugas dari berkas `data/tugas.json` saat Halaman Tugas dimuat.

1.2 THE Halaman Tugas SHALL menampilkan setiap tugas dengan informasi: judul, status, dan prioritas.

1.3 IF `data/tugas.json` tidak ditemukan atau tidak dapat dibaca, THEN THE Halaman Tugas SHALL menampilkan pesan kesalahan yang jelas kepada pengguna.

1.4 IF `data/tugas.json` berisi larik kosong, THEN THE Halaman Tugas SHALL menampilkan pesan bahwa belum ada tugas yang tersedia.

1.5 THE Halaman Tugas SHALL dapat diakses melalui rute `/tugas`.

---

### Requirement 2: Filter Berdasarkan Status

**User Story:** Sebagai pengguna, saya ingin menyaring tugas berdasarkan status sehingga saya bisa fokus pada tugas yang relevan.

#### Acceptance Criteria

2.1 THE Halaman Tugas SHALL menyediakan Filter Status dengan pilihan: Semua, Antre, Berjalan, dan Selesai.

2.2 WHEN pengguna memilih salah satu pilihan Filter Status, THE Halaman Tugas SHALL hanya menampilkan tugas dengan status yang sesuai.

2.3 WHEN pengguna memilih "Semua" pada Filter Status, THE Halaman Tugas SHALL menampilkan seluruh tugas tanpa penyaringan status.

2.4 THE Halaman Tugas SHALL menampilkan pilihan "Semua" sebagai nilai Filter Status awal saat halaman pertama kali dibuka.

---

### Requirement 3: Pencarian Berdasarkan Judul

**User Story:** Sebagai pengguna, saya ingin mencari tugas berdasarkan kata kunci judul sehingga saya bisa menemukan tugas tertentu dengan cepat.

#### Acceptance Criteria

3.1 THE Halaman Tugas SHALL menyediakan Kolom Pencarian untuk memasukkan kata kunci.

3.2 WHEN pengguna mengetik kata kunci di Kolom Pencarian, THE Halaman Tugas SHALL memfilter daftar tugas sehingga hanya menampilkan tugas yang judulnya mengandung kata kunci tersebut.

3.3 THE Halaman Tugas SHALL melakukan pencocokan pencarian tanpa memperhatikan huruf besar atau kecil.

3.4 WHEN Kolom Pencarian dikosongkan, THE Halaman Tugas SHALL menampilkan kembali seluruh tugas sesuai Filter Status yang aktif.

---

### Requirement 4: Kombinasi Filter dan Pencarian

**User Story:** Sebagai pengguna, saya ingin menggunakan filter status dan pencarian secara bersamaan sehingga saya dapat mempersempit hasil dengan tepat.

#### Acceptance Criteria

4.1 WHEN Filter Status aktif dan Kolom Pencarian terisi, THE Halaman Tugas SHALL menampilkan hanya tugas yang memenuhi kedua kriteria sekaligus.

4.2 THE Halaman Tugas SHALL memperbarui hasil secara langsung setiap kali pengguna mengubah Filter Status atau kata kunci di Kolom Pencarian.

---

### Requirement 5: Kondisi Hasil Kosong

**User Story:** Sebagai pengguna, saya ingin mendapat umpan balik yang jelas saat tidak ada tugas yang cocok sehingga saya tahu pencarian atau filter saya tidak menghasilkan apa-apa.

#### Acceptance Criteria

5.1 IF Filter Status atau Kolom Pencarian aktif dan tidak ada tugas yang cocok, THEN THE Halaman Tugas SHALL menampilkan pesan Hasil Kosong yang informatif.

5.2 THE Halaman Tugas SHALL membedakan pesan Hasil Kosong akibat filter/pencarian dari pesan ketika data memang belum tersedia sama sekali.

---

### Requirement 6: Responsif di Laptop dan Ponsel

**User Story:** Sebagai pengguna, saya ingin halaman tugas tampil baik di laptop maupun ponsel sehingga saya bisa menggunakannya dari perangkat apa pun.

#### Acceptance Criteria

6.1 THE Halaman Tugas SHALL menggunakan sistem grid Bootstrap 5 agar tampilan menyesuaikan ukuran layar laptop dan ponsel.

6.2 THE Halaman Tugas SHALL menampilkan Filter Status dan Kolom Pencarian dalam tata letak yang dapat digunakan pada layar kecil (lebar minimum 320 px).

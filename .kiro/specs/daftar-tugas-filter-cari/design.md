# Design Document — Daftar Tugas dengan Filter + Pencarian

## Overview

Halaman `/tugas` adalah SPA route baru yang menampilkan daftar tugas dari `src/data/tugas.json`. Pengguna dapat menyaring tugas berdasarkan status dan mencarinya berdasarkan judul. Semua logika filter dan pencarian berjalan sepenuhnya di sisi klien — tidak ada network request, tidak ada server.

**Keputusan desain utama:**

| Keputusan | Pilihan | Alasan |
|---|---|---|
| Sumber data | `import` statis JSON | Paling sederhana untuk tahap ini; tidak butuh fetch/async |
| State management | `useState` lokal di halaman | Scope filter + pencarian terbatas pada satu halaman, tidak perlu dibagikan |
| Filtering | Computed value (derivasi dari state) | Tidak perlu menyimpan array terpisah; selalu konsisten |
| Routing | `react-router` v8 (sudah ada) | Sudah terpasang di `package.json`, tidak perlu dependensi baru |
| Styling | Bootstrap 5 via CDN + CSS variables yang ada | Sesuai aturan stack; tidak menambah dependensi baru |

> **Catatan:** Proyek ini adalah Vite + React SPA — tidak ada Server Component sejati. Aturan "Server Component sebagai default" diterapkan sebagai: komponen yang tidak butuh `useState`/`useEffect` ditulis tanpa hook (murni presentasional). Komponen interaktif ditandai dengan komentar `// client component` di baris pertama.

---

## Architecture

```mermaid
flowchart TD
    A[main.jsx] --> B[Router]
    B --> C["App.jsx (rute /)"]
    B --> D["HalamanTugas (rute /tugas)"]
    D --> E[useTugas — baca + filter data]
    D --> F[FilterStatus — tombol filter]
    D --> G[KolomPencarian — input teks]
    D --> H[DaftarKartuTugas — render list]
    H --> I[KartuTugas × n]
    E -.->|import statis| J[src/data/tugas.json]
```

Alur data berjalan satu arah: `tugas.json` → `useTugas` → `HalamanTugas` → komponen presentasional. State filter dan kata kunci disimpan di `HalamanTugas`, diturunkan sebagai props.

---

## Components and Interfaces

### `HalamanTugas` — `src/tugas/halaman-tugas.jsx`

Komponen halaman utama. Menyimpan state, menghitung tugas yang difilter, dan merangkai semua komponen anak.

```js
// State
const [filterStatus, setFilterStatus] = useState('semua')   // 'semua' | 'antre' | 'berjalan' | 'selesai'
const [kataCari, setKataCari] = useState('')

// Derived value — tidak disimpan sebagai state
const tugasFiltered = filterTugas(semuaTugas, filterStatus, kataCari)
```

**Props:** tidak ada (halaman root).

---

### `FilterStatus` — `src/components/filter-status.jsx`

Komponen presentasional dengan event handler — ditulis sebagai komponen biasa dengan props.

```js
// Props
{
  aktif: string,           // nilai filter saat ini: 'semua' | 'antre' | 'berjalan' | 'selesai'
  onChange: (nilai) => void
}
```

Merender empat tombol Bootstrap (`btn-outline-*` / `btn-*`). Tombol yang aktif diberi class `btn-primary`, yang lain `btn-outline-secondary`.

---

### `KolomPencarian` — `src/components/kolom-pencarian.jsx`

Input teks terkontrol.

```js
// Props
{
  nilai: string,
  onChange: (teks) => void
}
```

Merender `<input type="search">` Bootstrap dengan placeholder "Cari tugas…".

---

### `DaftarKartuTugas` — `src/components/daftar-kartu-tugas.jsx`

Menerima array tugas hasil filter dan memilih tampilan yang tepat.

```js
// Props
{
  tugas: Tugas[],          // array tugas setelah difilter
  dataKosong: boolean,     // true jika tugas.json berisi [] (belum ada data sama sekali)
  error: string | null     // pesan error jika JSON gagal dibaca
}
```

Logika tampilan:
- `error !== null` → tampilkan `PesanError`
- `dataKosong === true` → tampilkan pesan "Belum ada tugas"
- `tugas.length === 0` → tampilkan `PesanHasilKosong`
- Selain itu → render `KartuTugas` untuk setiap item

---

### `KartuTugas` — `src/components/kartu-tugas.jsx`

Komponen presentasional murni. Tidak ada state, tidak ada event.

```js
// Props
{
  tugas: Tugas   // { id, judul, status, prioritas }
}
```

Merender satu card Bootstrap dengan:
- Judul sebagai `<h5>`
- Badge status dengan warna semantik (antre: secondary, berjalan: primary, selesai: success)
- Badge prioritas (rendah: info, sedang: warning, tinggi: danger)

---

### `PesanHasilKosong` — `src/components/pesan-hasil-kosong.jsx`

Komponen presentasional. Menampilkan ikon + teks "Tidak ada tugas yang cocok" beserta saran untuk mengubah filter atau kata kunci.

---

## Data Models

### Schema `src/data/tugas.json`

```json
[
  {
    "id": "1",
    "judul": "Revisi desain landing page",
    "status": "berjalan",
    "prioritas": "tinggi"
  }
]
```

| Field | Tipe | Nilai yang valid |
|---|---|---|
| `id` | `string` | unik, tidak kosong |
| `judul` | `string` | tidak kosong |
| `status` | `string` | `"antre"` \| `"berjalan"` \| `"selesai"` |
| `prioritas` | `string` | `"rendah"` \| `"sedang"` \| `"tinggi"` |

Berkas JSON perlu dibuat jika belum ada. Contoh data awal (5–8 entri) akan disertakan sebagai bagian dari implementasi.

---

## Lib — Fungsi Bantu

### `src/lib/filter-tugas.js`

```js
/**
 * Menyaring array tugas berdasarkan status dan kata kunci judul.
 * @param {Tugas[]} tugas
 * @param {string} status   - 'semua' | 'antre' | 'berjalan' | 'selesai'
 * @param {string} cari     - kata kunci bebas, case-insensitive
 * @returns {Tugas[]}
 */
export function filterTugas(tugas, status, cari) {
  return tugas
    .filter(t => status === 'semua' || t.status === status)
    .filter(t => t.judul.toLowerCase().includes(cari.toLowerCase().trim()))
}
```

Fungsi ini murni (pure function): output hanya bergantung pada input, tanpa side effect. Cocok untuk unit test berbasis contoh.

---

## Routing

`react-router` v8 sudah terpasang. `main.jsx` perlu dibungkus dengan `<BrowserRouter>` dan `App.jsx` perlu mendefinisikan routes:

```js
// main.jsx
import { BrowserRouter } from 'react-router'

// App.jsx
import { Routes, Route } from 'react-router'
import HalamanTugas from './tugas/halaman-tugas'

<Routes>
  <Route path="/" element={<Beranda />} />
  <Route path="/tugas" element={<HalamanTugas />} />
</Routes>
```

Bootstrap 5 dimuat via tag `<link>` di `index.html` — tidak ada instalasi npm baru.

---

## Error Handling

| Kondisi | Perilaku |
|---|---|
| `tugas.json` tidak ada atau gagal di-import | Error boundary atau try/catch di `useTugas`; tampilkan pesan error, bukan halaman blank |
| `tugas.json` berisi `[]` | Tampilkan pesan "Belum ada tugas yang tersedia" — dibedakan dari hasil filter kosong |
| Filter + pencarian tidak menghasilkan tugas | Tampilkan `PesanHasilKosong` dengan saran tindakan |
| Field `status`/`prioritas` di luar nilai valid | Tampilkan tugas apa adanya; tidak crash — validasi ketat ditunda ke tahap berikutnya |

---

## Testing Strategy

Karena ini adalah CRUD + UI sederhana tanpa logika domain yang kompleks, pengujian berbasis **contoh (example-based)** lebih tepat daripada property-based testing.

| Layer | Strategi | Contoh |
|---|---|---|
| `filterTugas` | Unit test contoh (Vitest) | filter status, pencarian case-insensitive, kombinasi keduanya, array kosong |
| `KartuTugas`, `PesanHasilKosong` | Rendering snapshot atau assertions | badge warna, teks yang tampil |
| `HalamanTugas` | Integration test (render + interaksi) | klik filter → list berubah, ketik pencarian → list berubah |
| Responsif | Manual / browser devtools | 320px, 768px, 1280px |

> Property-based testing tidak dipilih karena: logika filter adalah operasi string sederhana tanpa invariant domain yang bermakna untuk digenerate secara acak; contoh-contoh spesifik lebih ekspresif dan mudah di-debug untuk kasus ini.

---

## Correctness Properties

Karena logika inti fitur ini adalah operasi filter string sederhana tanpa invariant domain yang kompleks, pengujian **berbasis contoh** (Vitest) lebih tepat daripada property-based testing. Alasannya: nilai `status` dan `prioritas` adalah enum terbatas, dan pencocokan judul adalah substring case-insensitive — semua kasus tepi dapat dicakup dengan contoh eksplisit yang lebih ekspresif dan mudah di-debug.

Properti yang diverifikasi melalui contoh:

### Property 1: Idempotence Filter

Memanggil `filterTugas` dua kali dengan argumen yang sama menghasilkan array yang identik.

**Validates: Requirements 2.2, 3.2**

### Property 2: Subset Guarantee

Hasil `filterTugas` selalu merupakan subset dari array input — tidak pernah menambahkan elemen yang tidak ada di sumber.

**Validates: Requirements 2.2, 2.3, 4.1**

### Property 3: Empty Input

`filterTugas([], status, cari)` selalu mengembalikan `[]` untuk semua nilai `status` dan `cari`.

**Validates: Requirements 1.4**

### Property 4: Semua sebagai Identitas Status

`filterTugas(tugas, 'semua', '')` mengembalikan array dengan panjang yang sama dengan input.

**Validates: Requirements 2.3, 2.4**

### Property 5: Case-Insensitive Search

`filterTugas(tugas, 'semua', 'REVISI')` dan `filterTugas(tugas, 'semua', 'revisi')` menghasilkan hasil yang identik.

**Validates: Requirements 3.3**

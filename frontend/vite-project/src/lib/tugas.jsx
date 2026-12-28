/**
 * @typedef {Object} Tugas
 * @property {string} id        - Identifikasi unik tugas
 * @property {string} judul     - Judul tugas
 * @property {'antre'|'berjalan'|'selesai'} status    - Status kemajuan tugas
 * @property {'rendah'|'sedang'|'tinggi'} prioritas   - Tingkat kepentingan tugas
 */

/**
 * Membaca dan mengembalikan seluruh tugas dari data/tugas.json.
 * Mengembalikan array kosong jika berkas tidak ditemukan atau gagal dibaca.
 *
 * @returns {Tugas[]}
 */
export function bacaTugas() {
  try {
    // Vite mendukung import JSON secara statis; gunakan eager glob agar tetap sinkron
    const modules = import.meta.glob('../data/tugas.json', { eager: true })
    const kunci = Object.keys(modules)[0]
    if (!kunci) return []
    const data = modules[kunci]
    // Tangani format module default (import JSON Vite membungkus ke .default)
    const hasil = Array.isArray(data) ? data : (data?.default ?? [])
    return Array.isArray(hasil) ? hasil : []
  } catch {
    return []
  }
}

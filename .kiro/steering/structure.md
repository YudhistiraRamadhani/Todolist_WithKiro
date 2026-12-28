 Struktur Proyek

 Tata letak frontend
frontend\vite-project
src/                 sebagai wadah utama seluruh kode sumber
  app.jsx           halaman beranda
  tugas/              rute /tugas
components/         komponen yang dipakai ulang
lib/                fungsi bantu + akses data
data/               berkas data sementara (JSON)

 Konvensi penamaan
- Nama berkas: huruf kecil, pisah dengan tanda hubung
  contoh: daftar-tugas.jsx
- Nama komponen: PascalCase
  contoh: DaftarTugas
- Nama fungsi + variabel: camelCase, bahasa Inggris
- Teks yang dilihat pengguna: bahasa Indonesia

 Aturan komponen
- Server Component sebagai default
- Client Component hanya bila butuh interaksi
  (tandai dengan "use client" di baris pertama)
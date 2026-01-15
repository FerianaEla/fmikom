# FMikom - Simple website for Fakultas Matematika dan Ilmu Komputer

Ringkasan: situs sederhana dengan beranda dan halaman mahasiswa. Menggunakan AJAX (Fetch) di frontend dan PHP+MySQL (XAMPP) di backend.

Lokasi project: `c:/xampp/htdocs/fmikom`

Langkah singkat menjalankan di Windows (XAMPP):

1. Pastikan XAMPP terinstall dan Apache + MySQL berjalan.
2. Import SQL: buka phpMyAdmin (http://localhost/phpmyadmin) dan jalankan `sql/create_db.sql` untuk membuat database `fmikom_db` dan tabel `students`.
3. Buka browser ke: http://localhost/fmikom/index.html
4. Halaman `mahasiswa.html` dapat diakses di: http://localhost/fmikom/mahasiswa.html

Konfigurasi DB: jika user/password MySQL berbeda, edit `api/connection.php` dan sesuaikan variabel `$DB_HOST`, `$DB_USER`, `$DB_PASS`.

Catatan keamanan: ini contoh sederhana untuk tujuan belajar. Jangan gunakan kredensial default di produksi.

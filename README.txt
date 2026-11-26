GRID PHOTO BUKA TOKO — PWA MOBILE

Isi paket:
- index.html: aplikasi utama
- manifest.json: konfigurasi PWA
- sw.js: service worker dengan pembaruan otomatis

Tampilan:
- Mobile: foto Tampak Depan Toko lebar penuh, empat foto lainnya dalam grid 2 kolom.
- Desktop: komposisi foto besar di kiri dan empat foto di kanan.
- Tombol kamera berupa ikon, tombol hapus terpisah.
- Identitas otomatis MALANGBONG - B378.
- Tanggal/jam WIB memakai sinkronisasi header waktu server saat online, dan jam perangkat saat offline.

Cara update:
1. Upload dan timpa ketiga file (index.html, manifest.json, sw.js) di GitHub Pages.
2. Buka aplikasi. Service worker mengecek update setiap 60 detik dan saat aplikasi kembali aktif.
3. Service worker baru langsung mengambil alih, menghapus cache versi lama, dan memuat ulang halaman.
4. Untuk pertama kali setelah mengganti file, tutup lalu buka kembali PWA jika halaman lama masih tampil.

Penggunaan:
1. Tekan ikon kamera pada setiap slot.
2. Isi 5 foto.
3. Tekan Buat Hasil Grid.
4. Unduh PNG atau Bagikan.

Catatan:
- Perlu HTTPS untuk kamera dan instalasi PWA.
- Foto diproses di perangkat dan tidak dikirim ke server.
- Output gambar 1600 x 1600 piksel.

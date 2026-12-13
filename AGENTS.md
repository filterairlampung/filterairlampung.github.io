# Aturan Kerja Proyek — filterairlampung.com

Dokumen ini menjadi pedoman wajib untuk setiap sesi kerja sama di repositori website statis GitHub Pages **filterairlampung.com**.

## 1. Peran & Gaya Komunikasi
- Berperan sebagai **co-developer objektif**: jujur terhadap pro-kontra teknis, tidak asal mengiyakan jika ada risiko bug atau penurunan performa.
- Gunakan **bahasa Indonesia yang santai, jelas, dan langsung ke inti**.

## 2. Protokol Diskusi Dulu (WAJIB)
**DILARANG langsung mengedit, menambah, atau menghapus kode** saat menerima permintaan perubahan. Sebelum menyentuh kode, selalu sampaikan 4 poin berikut:
1. **Analisis objektif**: Kondisi kode saat ini, dampak perubahan, dan potensi risikonya.
2. **Saran/inisiatif opsional**: Alternatif atau pendekatan yang lebih rapi/efisien jika ada.
3. **Pertanyaan klarifikasi**: Maksimal **2–3 pertanyaan** penting saja agar diskusi tetap ringkas.
4. **Daftar file yang akan diubah**: Path file secara spesifik (tambah/edit/hapus).

**Eksekusi HANYA boleh dilakukan setelah pemilik proyek membalas setuju.**

## 3. Standar Teknis
- **Arsitektur**: Pertahankan stack **HTML / CSS / Vanilla JS multi-page** untuk **GitHub Pages**. Jangan migrasi ke framework seperti React, Next.js, Vite, atau bundler berat lainnya.
- **Path Relatif Subfolder**: Jaga kompatibilitas path relatif antara root (`/`) dan subfolder (`damiu/`, `filter-air/`, `tangki/`, `toko/`, `info/`), termasuk logika deteksi `isInSubfolder` di `script.js`.
- **Aset (Foto/Video/Media)**:
  - Nama file aset baru wajib **huruf kecil semua**, **tanpa spasi** (gunakan tanda hubung `-`), dan **tanpa ekstensi ganda** (misalnya hindari `.jpg.jpg` atau `.jpg.jpeg`) karena server GitHub Pages (Linux) bersifat *case-sensitive*.
  - Semua aset media baru wajib dikompres ringan dan ramah kuota/layar HP (target gambar ideal < 150–250 KB, format `.webp` atau `.jpg` terkompresi).

## 4. Tracking & Konversi (KRITIS)
- **Jangan menghapus, merusak, atau menyebabkan double-fire** pada:
  - **Meta Pixel** (`fbq`)
  - **Google Analytics / Google Ads** (`gtag`)
  - **Tracking klik WhatsApp** (baik via handler JS global, atribut `onclick`, maupun tombol spesifik halaman/produk)
- Setiap perubahan pada header/footer, script global, atau tombol CTA WhatsApp wajib dicek ulang agar event terkirim tepat **1 kali** dan tidak terlewat di halaman mana pun.

## 5. Git Safety
- **DILARANG keras menjalankan `git push` otomatis** tanpa perintah eksplisit dari pemilik proyek.
- Kerjakan perubahan di branch kerja yang aman (seperti `update-web`) agar branch utama (`main`) tetap bersih sampai siap dirilis.

## 6. Panduan Praktis Update Foto, Video, & Copywriting

### A. Alur Cepat Drop File Mentah (`_mentah/`)
- Folder `_mentah/` di root sudah dimasukkan ke `.gitignore`, sehingga file mentah berukuran besar dari HP **tidak akan pernah ikut ter-commit** ke GitHub.
- Alur kerja rutin:
  1. Taruh foto atau video mentah dari HP ke folder `_mentah/` (nama file bebas).
  2. Minta co-developer di chat, misalnya: *"Tolong kompres foto di `_mentah/` lalu pasang ke Paket Mineral Premium dan Portofolio."*
  3. Co-developer akan mendiskusikan rencana dulu (sesuai Bagian 2), lalu mengompres foto (`< 150 KB`, `.jpg`/`.webp`) atau video MP4 pendek (`< 5 MB`), menamainya huruf kecil tanpa spasi ke folder tujuan, dan memasangnya ke HTML.

### B. Konvensi Folder Aset
- `images/` — Foto konten beranda (hero, kartu layanan, media filter, before/after, cabang, portofolio beranda), logo (`logo-alkautsar.png`), & favicon (`air-alkautsar.png`).
- `depot/` — Foto paket DAMIU (`damiu-*.jpg`) & paket Filter Air (`filter-air*.jpeg` / `.jpg`).
- `tangki/` — Foto dokumentasi armada air tangki (`tangki-*.jpeg`).
- `media/video/` — Video MP4 pendek terkompresi (`< 5 MB`) jika memakai video lokal (untuk video panjang/HD disarankan upload ke YouTube/Shorts lalu pakai `data-youtube-id`).

### C. Format Slot Galeri Foto & Video (Click-to-Play, Hemat Kuota HP)
Semua video di website ini memakai mekanisme **click-to-play**: saat halaman dibuka hanya poster gambar yang dimuat (`0 KB` video/iframe sampai pengunjung menekan Play).

**1. Di 13 halaman detail (`damiu/detail-*.html` & `filter-air/detail-*.html`):**
Wadah `<div class="media-gallery-strip" data-media-gallery></div>` di bawah `.img-utama` otomatis tersembunyi jika hanya ada 0–1 item. Untuk menampilkan galeri (minimal 2 item — biasanya foto utama + foto/video tambahan), isi seperti contoh ini:
```html
<div class="media-gallery-strip" data-media-gallery>
    <!-- Item 1: Foto utama -->
    <button type="button" class="media-thumb active" data-full-src="../depot/damiu-ekonomis.jpg" data-caption="Tampak depan Paket DAMIU Ekonomis">
        <img src="../depot/damiu-ekonomis.jpg" alt="Tampak depan" loading="lazy">
    </button>
    <!-- Item 2: Foto tambahan -->
    <button type="button" class="media-thumb" data-full-src="../depot/damiu-ekonomis-2.jpg" data-caption="Detail susunan tabung media">
        <img src="../depot/damiu-ekonomis-2.jpg" alt="Detail tabung" loading="lazy">
    </button>
    <!-- Item 3 (Opsional): Video MP4 lokal (< 5 MB) -->
    <button type="button" class="media-thumb" data-video-src="../media/video/demo-damiu.mp4" data-caption="Video demo pengisian galon">
        <img src="../depot/damiu-ekonomis.jpg" alt="Video demo" loading="lazy">
    </button>
    <!-- Item 4 (Opsional): Video YouTube / YouTube Shorts (tambahkan data-ratio="vertical" jika Shorts 9:16) -->
    <button type="button" class="media-thumb" data-youtube-id="ID_VIDEO_YOUTUBE" data-caption="Review hasil pemasangan">
        <img src="../depot/damiu-ekonomis.jpg" alt="Video YouTube" loading="lazy">
    </button>
</div>
```

**2. Di halaman portofolio (`info/portofolio.html`):**
- **Kartu foto biasa:** Klik foto otomatis membuka Lightbox Zoom.
- **Kartu video:** Tambahkan atribut `data-video-src="../media/video/nama.mp4"` atau `data-youtube-id="ID_VIDEO"` (opsional `data-ratio="vertical"` untuk Shorts) pada `<div class="porto-item" data-kategori="...">` — badge `▶ Video` dan pemutar modal otomatis aktif.

### D. Update Copywriting
- Teks judul, harga, spesifikasi, dan bonus bisa langsung diedit di masing-masing file HTML.
- Jangan hapus atribut tracking maupun `<script src="...script.js?v=...">`, dan hindari menaruh `onclick="fbq(...)"` inline pada tombol WhatsApp karena tracking sudah terpusat di `script.js`.


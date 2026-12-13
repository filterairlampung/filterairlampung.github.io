document.addEventListener("DOMContentLoaded", function() {
    
    // ==========================================
    // 1. INJEKSI HEADER & FOOTER OTOMATIS
    // ==========================================
    const siteHeader = document.querySelector(".site-header");
    const siteFooter = document.querySelector(".site-footer");

    // Tentukan jalur relatif (apakah berada di folder utama atau di dalam subfolder seperti damiu/ & filter-air/)
    const isInSubfolder = window.location.pathname.includes('/damiu/') || 
                      window.location.pathname.includes('/filter-air/') || 
                      window.location.pathname.includes('/toko/') || 
                      window.location.pathname.includes('/tangki/') ||
                      window.location.pathname.includes('/info/');
    const basePath = isInSubfolder ? "../" : "";

    if (siteHeader) {
        siteHeader.innerHTML = `
            <div class="header-container">
                <div class="menu-toggle" id="mobile-menu">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                </div>

                <a href="${basePath}index.html" class="logo-link">
                    <img src="${basePath}images/logo-alkautsar.png" alt="Logo Al-Kautsar Bumindo" class="logo-img">
                </a>

                <nav class="main-nav">
                    <div class="sidebar-header-text">
                        Al-Kautsar Filter Air Bumindo
                    </div>
                    <ul class="nav-menu">
                        <li><a href="${basePath}index.html">Beranda</a></li>
                        
                        <!-- MENU 1: INSTALASI DAMIU -->
                        <li class="has-dropdown">
                            <a href="#">Instalasi DAMIU <span class="arrow">▼</span></a>
                            <ul class="dropdown-menu">
                                <li><a href="${basePath}damiu/katalog.html"><strong>📋 Lihat Semua Katalog DAMIU</strong></a></li>
                                <li class="has-sub-dropdown">
                                    <a href="${basePath}damiu/katalog.html#mineral">Paket DAMIU Mineral <span class="sub-arrow">▸</span></a>
                                    <ul class="sub-dropdown-menu">
                                        <li><a href="${basePath}damiu/detail-mineral-ekonomis.html">Paket Mineral Ekonomis</a></li>
                                        <li><a href="${basePath}damiu/detail-mineral-premium.html">Paket Mineral Premium</a></li>
                                        <li><a href="${basePath}damiu/detail-mineral-sultan.html">Paket Mineral Sultan</a></li>
                                    </ul>
                                </li>
                                <li class="has-sub-dropdown">
                                    <a href="${basePath}damiu/katalog.html#kombinasi">Paket Kombinasi (Mineral + RO) <span class="sub-arrow">▸</span></a>
                                    <ul class="sub-dropdown-menu">
                                        <li><a href="${basePath}damiu/detail-kombinasi-200.html">Kombinasi RO 200 GPD</a></li>
                                        <li><a href="${basePath}damiu/detail-kombinasi-500.html">Kombinasi RO 500 GPD</a></li>
                                        <li><a href="${basePath}damiu/detail-kombinasi-1000.html">Kombinasi RO 1000 GPD</a></li>
                                    </ul>
                                </li>
                                <li class="has-sub-dropdown">
                                    <a href="${basePath}damiu/katalog.html#ro">Mesin Khusus RO <span class="sub-arrow">▸</span></a>
                                    <ul class="sub-dropdown-menu">
                                        <li><a href="${basePath}damiu/detail-ro-200.html">Khusus RO 200 GPD</a></li>
                                        <li><a href="${basePath}damiu/detail-ro-500.html">Khusus RO 500 GPD</a></li>
                                        <li><a href="${basePath}damiu/detail-ro-1000.html">Khusus RO 1000 GPD</a></li>
                                    </ul>
                                </li>
                            </ul>
                        </li>

                        <!-- MENU 2: INSTALASI FILTER AIR -->
                        <li class="has-dropdown">
                            <a href="#">Instalasi Filter Air <span class="arrow">▼</span></a>
                            <ul class="dropdown-menu">
                                <li><a href="${basePath}filter-air/katalog.html"><strong>📋 Lihat Semua Katalog Filter</strong></a></li>
                                <li class="has-sub-dropdown">
                                    <a href="${basePath}filter-air/katalog.html#rumah-tangga">Filter Air Rumah Tangga <span class="sub-arrow">▸</span></a>
                                    <ul class="sub-dropdown-menu">
                                        <li><a href="${basePath}filter-air/detail-basic.html">Paket Basic (Air Keruh)</a></li>
                                        <li><a href="${basePath}filter-air/detail-premium.html">Paket Premium (Air Kuning)</a></li>
                                        <li><a href="${basePath}filter-air/detail-eksklusif.html">Paket Eksklusif (Keruh & Bau)</a></li>
                                        <li><a href="${basePath}filter-air/detail-sultan.html">Paket Sultan (Garansi Tuntas)</a></li>
                                    </ul>
                                </li>
                                <li><a href="${basePath}filter-air/katalog.html#wtp">Filter Air Industri (WTP)</a></li>
                                <li><a href="${basePath}filter-air/katalog.html#ganti-media">Jasa Penggantian Media</a></li>
                            </ul>
                        </li>

                        <!-- MENU 3: PRODUK (DINAMIS DARI GOOGLE SHEETS) -->
                        <li class="has-dropdown">
                            <a href="${basePath}toko/katalog.html">Produk <span class="arrow">▼</span></a>
                            <ul class="dropdown-menu" id="nav-kategori-produk">
                                <li><a href="${basePath}toko/katalog.html"><strong>🔥 Paling Banyak Dipesan</strong></a></li>
                                <li><a href="${basePath}toko/katalog.html?kategori=semua"><strong>📦 Semua Produk</strong></a></li>
                            </ul>
                        </li>

                        <!-- MENU PESAN AIR TANGKI -->
                        <li><a href="${basePath}tangki/katalog.html">Pesan Air Tangki</a></li>

                        <!-- MENU 4: INFO -->
                        <li class="has-dropdown">
                            <a href="#">Info <span class="arrow">▼</span></a>
                            <ul class="dropdown-menu">
                                <li><a href="${basePath}info/info.html">Profil Perusahaan</a></li>
                                <li><a href="${basePath}info/portofolio.html">Portofolio Pemasangan</a></li>
                                <li><a href="${basePath}info/testimoni.html">Testimoni Pelanggan</a></li>
                            </ul>
                        </li>
                    </ul>
                </nav>

                <a href="https://wa.me/6287811556037" class="btn-hubungi" target="_blank">Hubungi Kami</a>
            </div>
        `;
    }

    if (siteFooter) {
        siteFooter.innerHTML = `
            <div class="footer-main">
                <div class="footer-brand">
                    <img src="${basePath}images/logo-alkautsar.png" alt="Logo Al-Kautsar Bumindo" class="footer-logo">
                    <p>Spesialis jasa pemasangan depot air minum, water treatment, dan instalasi filter tabung FRP se-Provinsi Lampung. Solusi pasti untuk air jernih dan sehat.</p>
                </div>
                <div class="social-links">
                    <!-- Logo Facebook -->
                    <a href="https://www.facebook.com/share/1E2MzBoAVi/" target="_blank" title="Facebook Al-Kautsar" aria-label="Facebook">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 320 512" fill="currentColor">
                            <path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/>
                        </svg>
                    </a>

                    <!-- Logo Instagram -->
                    <a href="https://www.instagram.com/filterairlampung?obrf=dXhwenZ3cjJ3MWdr" target="_blank" title="Instagram Al-Kautsar" aria-label="Instagram">
                        <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 448 512" fill="currentColor">
                            <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/>
                        </svg>
                    </a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Al-Kautsar Filter Air Bumindo. All Rights Reserved.</p>
                <a href="#" class="scroll-top" title="Kembali ke atas">↑</a>
            </div>
        `;
    }

    // Injeksi otomatis tombol WhatsApp melayang jika halaman belum memilikinya (kecuali halaman toko)
    const isTokoPage = window.location.pathname.toLowerCase().includes('/toko/');
    if (!isTokoPage && !document.querySelector('.float-wa')) {
        const h1El = document.querySelector('main h1') || document.querySelector('h1');
        const h1Text = h1El ? h1El.textContent.trim().replace(/\s+/g, ' ') : '';
        const pesanDefault = h1Text
            ? `Halo Al-Kautsar Filter Air, saya ingin konsultasi mengenai ${h1Text}.`
            : 'Halo Al-Kautsar Filter Air, saya ingin konsultasi berdasarkan info dari website.';
        const waAnchor = document.createElement('a');
        waAnchor.href = `https://wa.me/6287811556037?text=${encodeURIComponent(pesanDefault)}`;
        waAnchor.className = 'float-wa';
        waAnchor.target = '_blank';
        waAnchor.title = 'Chat dengan CS Kami';
        waAnchor.setAttribute('aria-label', 'Chat WhatsApp Al-Kautsar Filter Air');
        waAnchor.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zM223.9 413.4c-33.1 0-65.5-8.9-94-25.7l-6.7-4-69.8 18.3L72 334.4l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
            </svg>
        `;
        document.body.appendChild(waAnchor);
    }

    // ==========================================
    // 2. LOGIKA INTERAKSI MENU (HAMBURGER & DROPDOWN)
    // ==========================================
    const mobileMenu = document.getElementById('mobile-menu');
    const mainNav = document.querySelector('.main-nav');

    if (mobileMenu && mainNav) {
        mobileMenu.addEventListener('click', function(e) {
            e.stopPropagation();
            mainNav.classList.toggle('active');
            this.classList.toggle('active');
            this.classList.toggle('is-active');
        });

        document.addEventListener('click', function(e) {
            if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && !mobileMenu.contains(e.target)) {
                mainNav.classList.remove('active');
                mobileMenu.classList.remove('active');
                mobileMenu.classList.remove('is-active');
            }
        });
    }

    // Dropdown Tingkat 1 (Mobile)
    const dropdowns = document.querySelectorAll('.has-dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector(':scope > a');
        if (link) {
            link.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                const isMobileView = window.innerWidth <= 768;

                if (isMobileView) {
                    e.preventDefault();
                    e.stopPropagation();
                    const willOpen = !dropdown.classList.contains('active');
                    dropdowns.forEach(other => {
                        if (other !== dropdown) {
                            other.classList.remove('active');
                            const otherArrow = other.querySelector(':scope > a .arrow');
                            if (otherArrow) otherArrow.innerHTML = '▼';
                        }
                    });
                    dropdown.classList.toggle('active', willOpen);
                    const arrow = this.querySelector('.arrow');
                    if (arrow) {
                        arrow.innerHTML = willOpen ? '▲' : '▼';
                    }
                } else if (href === '#' || href === '') {
                    e.preventDefault();
                }
            });
        }
    });

    // Sub-Dropdown Tingkat 2 (Mobile)
    const subDropdowns = document.querySelectorAll('.has-sub-dropdown');
    subDropdowns.forEach(subDropdown => {
        const subLink = subDropdown.querySelector(':scope > a');
        if (subLink) {
            subLink.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                const isMobileView = window.innerWidth <= 768;

                if (isMobileView) {
                    e.preventDefault();
                    e.stopPropagation();
                    const willOpen = !subDropdown.classList.contains('active');
                    subDropdown.classList.toggle('active', willOpen);
                    const subArrow = this.querySelector('.sub-arrow');
                    if (subArrow) {
                        subArrow.innerHTML = willOpen ? '▾' : '▸';
                    }
                } else if (href === '#' || href === '') {
                    e.preventDefault();
                }
            });
        }
    });
    // ==========================================
    // 3. FITUR PENCARIAN DI BERANDA (MENGARAH KE TOKO)
    // ==========================================
    const inputCariUtama = document.getElementById("input-pencarian-utama");
    const btnCariUtama = document.getElementById("btn-cari-utama");

    function arahkanKeToko() {
        if (inputCariUtama && inputCariUtama.value.trim() !== "") {
            const kataKunci = encodeURIComponent(inputCariUtama.value.trim());
            // Gunakan basePath agar aman jika kolom search ini suatu saat dipasang di halaman lain
            window.location.href = `${basePath}toko/katalog.html?cari=${kataKunci}`;
        }
    }

    if (btnCariUtama) {
        btnCariUtama.addEventListener("click", arahkanKeToko);
    }

    if (inputCariUtama) {
        inputCariUtama.addEventListener("keypress", function(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                arahkanKeToko();
            }
        });
    }
});// ==========================================
// 4. LOGIKA FORM KONSULTASI & PENGINGAT (INDEX.HTML)
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const formKonsultasi = document.getElementById("form-konsultasi-utama");
    
    // URL Web App Google Apps Script Anda (Ganti dengan URL hasil Deploy di Langkah 2)
    const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbyvCrVdW96MpZRwurjSVUo5BN6K4nRbkMqLqFE7I3_WmYwieNhsSdHqh_PoYfUSLw4o/exec"; 
    const NOMOR_WA_ADMIN = "6287811556037";

    if (formKonsultasi) {
        formKonsultasi.addEventListener("submit", function(e) {
            e.preventDefault();

            const nama = document.getElementById("reg-nama").value.trim();
            const sumber = document.getElementById("reg-sumber").value;
            const wa = document.getElementById("reg-wa").value.trim();
            const email = document.getElementById("reg-email").value.trim();
            const kota = document.getElementById("reg-kota").value;
            const kebutuhan = document.getElementById("reg-kebutuhan").value;
            const catatan = document.getElementById("reg-catatan").value.trim();

            if (!nama || !sumber || !wa || !kota || !kebutuhan || !catatan) {
                alert("Mohon lengkapi semua kolom bertanda bintang (*).");
                return;
            }

            const dataPayload = { nama, sumber, wa, email, kota, kebutuhan, catatan };

            // 1. Kirim data ke Google Sheets di balik layar (Background Fetch)
            if (WEB_APP_URL && WEB_APP_URL !== "https://script.google.com/macros/s/AKfycbyWB1q-8Y_jFzD-Jq_2r_SVtXdwtwC47IkQ-n1FCO5F_W_QEjFErAsfiT7AjZ3b1dA4/exec") {
                fetch(WEB_APP_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(dataPayload)
                }).catch(err => console.log("Catatan sinkronisasi sheets:", err));
            }

            // 2. Rangkai pesan rapi untuk langsung membuka WhatsApp Admin
            let pesanWA = `Halo Admin *Al-Kautsar Bumindo*, saya ingin berkonsultasi mengenai masalah air dan mendaftar layanan pengingat:\n\n`;
            pesanWA += `*DATA KONSULTASI & PENGINGAT:*\n`;
            pesanWA += `• *Nama:* ${nama}\n`;
            pesanWA += `• *WhatsApp:* ${wa}\n`;
            pesanWA += `• *Email:* ${email ? email : '-'}\n`;
            pesanWA += `• *Domisili:* ${kota} (Lampung)\n`;
            pesanWA += `• *Info Dari:* ${sumber}\n`;
            pesanWA += `• *Kebutuhan:* ${kebutuhan}\n`;
            pesanWA += `• *Detail Masalah Air / Catatan:* ${catatan}\n\n`;
            pesanWA += `Mohon bantuannya untuk konsultasi lebih lanjut. Terima kasih!`;

            const urlWA = `https://wa.me/${NOMOR_WA_ADMIN}?text=${encodeURIComponent(pesanWA)}`;
            
            // Lacak konversi Lead sebelum alert / membuka WhatsApp
            if (typeof window.trackWAConversion === "function") {
                window.trackWAConversion({
                    eventType: "lead",
                    content_name: `Form Konsultasi - ${kebutuhan}`,
                    content_category: "Beranda",
                    cta_location: "consultation_form"
                });
            }

            // Berikan sedikit jeda sukses lalu buka WhatsApp
            alert("Terima kasih! Data Anda telah tercatat dan pengingat aktif. Anda akan diarahkan ke WhatsApp Admin.");
            window.open(urlWA, "_blank");
            
            // Reset form
            formKonsultasi.reset();
        });
    }
});
// ==========================================
// 5. SINKRONISASI KATEGORI HEADER DARI GOOGLE SHEETS
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    // Tempelkan link Google Sheets katalog-produk Anda di sini:
    const SHEET_KATALOG_URL = "https://docs.google.com/spreadsheets/d/1agFOJb55H9IF1i7Cqn7Bbj4tMTcTNgrR7b3sHtpVJQM/edit?usp=sharing";
    const navDropdown = document.getElementById("nav-kategori-produk");
    if (!navDropdown) return;

    // Deteksi apakah halaman saat ini berada di dalam subfolder
    const inSub = window.location.pathname.includes('/damiu/') || 
                  window.location.pathname.includes('/filter-air/') || 
                  window.location.pathname.includes('/toko/') || 
                  window.location.pathname.includes('/tangki/') || 
                  window.location.pathname.includes('/info/');
    const prefixPath = inSub ? "../" : "";

    // Kategori cadangan jika link belum diisi atau internet pengguna sedang lambat
    const kategoriCadangan = [
        "Tutup Galon", "Galon", "Filter", "Segel", 
        "Kran", "UV", "Umum", "Housing", "Mesin", "Pasir", "RO"
    ];

    function renderMenuKategori(daftarKategori) {
        let html = `
            <li><a href="${prefixPath}toko/katalog.html"><strong>🔥 Paling Banyak Dipesan</strong></a></li>
            <li><a href="${prefixPath}toko/katalog.html?kategori=semua"><strong>📦 Semua Produk</strong></a></li>
            <li class="nav-divider"></li>
        `;

        daftarKategori.forEach(kat => {
            const urlKategori = `${prefixPath}toko/katalog.html?kategori=${encodeURIComponent(kat)}`;
            html += `<li><a href="${urlKategori}">${kat}</a></li>`;
        });

        navDropdown.innerHTML = html;
    }

    // Tampilkan dari memori sementara (sessionStorage) terlebih dahulu agar instan saat pindah halaman
    const cacheKategori = sessionStorage.getItem("alkautsar_kategori_nav");
    if (cacheKategori) {
        try {
            renderMenuKategori(JSON.parse(cacheKategori));
        } catch (e) {
            renderMenuKategori(kategoriCadangan);
        }
    } else {
        renderMenuKategori(kategoriCadangan);
    }

    // Tarik data terbaru dari Google Sheets di balik layar
    const matchId = SHEET_KATALOG_URL.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    if (matchId && matchId[1]) {
        const csvUrl = `https://docs.google.com/spreadsheets/d/${matchId[1]}/gviz/tq?tqx=out:csv&sheet=Sheet1`;

        fetch(csvUrl)
            .then(res => res.text())
            .then(csvText => {
                const baris = csvText.split(/\r?\n/).filter(b => b.trim() !== "");
                const kumpulanKategori = [];

                // Lewati baris pertama (Header A1:J1), ambil Kolom C (indeks ke-2 = Kategori)
                for (let i = 1; i < baris.length; i++) {
                    const kolom = baris[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
                    if (kolom.length >= 3) {
                        const namaKat = kolom[2].replace(/^"|"$/g, "").trim();
                        if (namaKat && !kumpulanKategori.includes(namaKat)) {
                            kumpulanKategori.push(namaKat);
                        }
                    }
                }

                if (kumpulanKategori.length > 0) {
                    sessionStorage.setItem("alkautsar_kategori_nav", JSON.stringify(kumpulanKategori));
                    renderMenuKategori(kumpulanKategori);
                }
            })
            .catch(err => console.warn("Menggunakan daftar kategori cadangan di navigasi:", err));
    }
});
// ==========================================
// 6. MESIN KOMENTAR & BALASAN ADMIN OTOMATIS (ANTI-BLOKIR MOBILE)
// ==========================================
document.addEventListener("DOMContentLoaded", function() {
    const komentarSection = document.querySelector(".komentar-section");
    if (!komentarSection) return;

    const KOMENTAR_APP_URL = "https://script.google.com/macros/s/AKfycbyvCrVdW96MpZRwurjSVUo5BN6K4nRbkMqLqFE7I3_WmYwieNhsSdHqh_PoYfUSLw4o/exec";

    // Normalisasi nama halaman agar identik di PC dan HP
    const pathParts = window.location.pathname.split("/").filter(Boolean);
    let halamanId = pathParts[pathParts.length - 1] || "detail-paket";
    if (!halamanId.endsWith(".html")) {
        halamanId += ".html";
    }

    komentarSection.innerHTML = `
        <h3>💬 Diskusi & Pertanyaan</h3>
        <form id="form-diskusi-paket" class="form-komentar">
            <input type="text" id="komen-nama" class="input-nama" placeholder="Nama Anda (Contoh: Pak Hendra - Pahoman)" required>
            <textarea id="komen-teks" class="input-teks" placeholder="Tulis pertanyaan atau pengalaman Anda mengenai paket ini..." required></textarea>
            <button type="submit" id="btn-submit-komen" class="btn-kirim-komentar">Kirim Pertanyaan / Ulasan</button>
        </form>
        <div id="daftar-komentar-container">
            <p style="color:#888; font-size:0.9rem;">Memuat diskusi...</p>
        </div>
    `;

    const listContainer = document.getElementById("daftar-komentar-container");
    const formDiskusi = document.getElementById("form-diskusi-paket");
    const btnSubmit = document.getElementById("btn-submit-komen");
    let daftarKomentarSaatIni = [];

    function escapeHTML(str) {
        return String(str || "").replace(/[&<>"']/g, function(m) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m];
        });
    }

    function renderKomentar(dataList) {
        if (!dataList || dataList.length === 0) {
            listContainer.innerHTML = `<p style="color:#888; font-size:0.92rem; font-style:italic;">Belum ada diskusi di paket ini. Jadilah yang pertama bertanya!</p>`;
            return;
        }

        let html = "";
        dataList.forEach(item => {
            const inisial = (item.nama || "P").trim().charAt(0).toUpperCase();
            html += `
                <div class="komentar-item">
                    <div class="komentar-avatar">${escapeHTML(inisial)}</div>
                    <div class="komentar-konten">
                        <div class="komentar-header">
                            <strong>${escapeHTML(item.nama)}</strong>
                            <span class="komentar-waktu">• ${escapeHTML(item.waktu || "Baru saja")}</span>
                        </div>
                        <p>${escapeHTML(item.komentar)}</p>
                    </div>
                </div>
            `;

            if (item.balasan && String(item.balasan).trim() !== "") {
                html += `
                    <div class="komentar-item admin-reply">
                        <div class="komentar-avatar admin-avatar">A</div>
                        <div class="komentar-konten">
                            <div class="komentar-header">
                                <strong>Admin Al-Kautsar Bumindo</strong>
                                <span class="badge-admin">Official ✓</span>
                            </div>
                            <p>${escapeHTML(item.balasan)}</p>
                        </div>
                    </div>
                `;
            }
        });

        listContainer.innerHTML = html;
    }

    // 1. Tarik daftar komentar dari Google Sheets (Support Mobile Redirect)
    function muatKomentar() {
        const urlFetch = `${KOMENTAR_APP_URL}?halaman=${encodeURIComponent(halamanId)}&t=${new Date().getTime()}`;

        fetch(urlFetch, {
            method: "GET",
            redirect: "follow" // Wajib untuk Chrome Mobile saat memanggil Google Apps Script
        })
        .then(res => res.text()) // Gunakan .text() dulu agar tidak error jika Google mengembalikan teks
        .then(text => {
            const data = JSON.parse(text);
            if (Array.isArray(data)) {
                // Filter halaman secara persis setelah normalisasi huruf kecil & ekstensi .html
                const idBersih = halamanId.replace(/\.html$/i, "").toLowerCase();
                const hasilFilter = data.filter(item => {
                    if (!item || !item.halaman) return false;
                    const itemId = String(item.halaman).trim().toLowerCase().replace(/\.html$/i, "");
                    return itemId === idBersih;
                });

                daftarKomentarSaatIni = hasilFilter;
                renderKomentar(daftarKomentarSaatIni);
            } else {
                renderKomentar(daftarKomentarSaatIni);
            }
        })
        .catch(err => {
            console.warn("Gagal memuat dari server di perangkat ini:", err);
            renderKomentar(daftarKomentarSaatIni);
        });
    }

    muatKomentar();

    // 2. Kirim komentar baru
    formDiskusi.addEventListener("submit", function(e) {
        e.preventDefault();
        const nama = document.getElementById("komen-nama").value.trim();
        const komentar = document.getElementById("komen-teks").value.trim();
        if (!nama || !komentar) return;

        btnSubmit.disabled = true;
        btnSubmit.textContent = "Mengirim...";

        const sekarang = new Date();
        const waktuFormat = `${String(sekarang.getDate()).padStart(2, '0')}-${String(sekarang.getMonth() + 1).padStart(2, '0')}-${sekarang.getFullYear()} ${String(sekarang.getHours()).padStart(2, '0')}:${String(sekarang.getMinutes()).padStart(2, '0')}`;

        const payload = {
            action: "kirim_komentar",
            halaman: halamanId,
            nama: nama,
            komentar: komentar,
            waktu: waktuFormat
        };

        // Tampilkan langsung di layar
        daftarKomentarSaatIni.unshift({
            waktu: waktuFormat,
            halaman: halamanId,
            nama: nama,
            komentar: komentar,
            balasan: ""
        });
        renderKomentar(daftarKomentarSaatIni);

        fetch(KOMENTAR_APP_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
        }).then(() => {
            formDiskusi.reset();
            btnSubmit.disabled = false;
            btnSubmit.textContent = "Kirim Pertanyaan / Ulasan";
            setTimeout(muatKomentar, 2500);
        }).catch(() => {
            btnSubmit.disabled = false;
            btnSubmit.textContent = "Kirim Pertanyaan / Ulasan";
        });
    });
});
// ==========================================
// 7. PELACAKAN KONVERSI WHATSAPP TERPUSAT (META PIXEL & GA4)
// ==========================================
(function() {
    let lastWaTrackAt = 0;
    const WA_COOLDOWN_MS = 1000;

    function detectContentCategory() {
        const path = window.location.pathname.toLowerCase();
        if (path.includes('/damiu/')) return 'DAMIU';
        if (path.includes('/filter-air/')) return 'Filter Air';
        if (path.includes('/tangki/')) return 'Air Tangki';
        if (path.includes('/toko/')) return 'Toko Retail';
        if (path.includes('/info/')) return 'Info';
        return 'Beranda';
    }

    function detectContentName(triggerEl) {
        if (triggerEl && typeof triggerEl.closest === 'function') {
            const card = triggerEl.closest('.paket-card');
            if (card) {
                const cardTitle = card.querySelector('h3');
                if (cardTitle && cardTitle.textContent.trim()) {
                    return cardTitle.textContent.trim().replace(/\s+/g, ' ');
                }
            }
        }
        const h1 = document.querySelector('main h1') || document.querySelector('h1');
        if (h1 && h1.textContent.trim()) {
            return h1.textContent.trim().replace(/\s+/g, ' ');
        }
        return (document.title || 'Al-Kautsar Filter Air').trim();
    }

    function detectCtaLocation(linkEl) {
        if (!linkEl) return 'wa_link';
        if (linkEl.classList.contains('btn-hubungi') || linkEl.closest('.site-header')) {
            return 'header_button';
        }
        if (linkEl.classList.contains('float-wa')) {
            return 'floating_wa';
        }
        if (linkEl.closest('.hero-buttons') || linkEl.closest('.hero-section')) {
            return 'hero_cta';
        }
        if (linkEl.classList.contains('btn-pesan-wa')) {
            return 'detail_primary_cta';
        }
        if (linkEl.classList.contains('btn-wa') || linkEl.closest('.paket-card')) {
            return 'catalog_card_cta';
        }
        return 'wa_link';
    }

    window.trackWAConversion = function(options) {
        const now = Date.now();
        if (now - lastWaTrackAt < WA_COOLDOWN_MS) {
            return false;
        }
        lastWaTrackAt = now;

        const opts = options || {};
        const isLead = String(opts.eventType || 'contact').toLowerCase() === 'lead';
        const contentName = opts.content_name || detectContentName(opts.element);
        const contentCategory = opts.content_category || detectContentCategory();
        const ctaLocation = opts.cta_location || (isLead ? 'wa_form' : detectCtaLocation(opts.element));

        const baseParams = {
            content_name: contentName,
            content_category: contentCategory,
            cta_location: ctaLocation
        };

        const hasValue = typeof opts.value === 'number' && !isNaN(opts.value) && opts.value > 0;
        if (hasValue) {
            baseParams.value = opts.value;
            baseParams.currency = opts.currency || 'IDR';
        }

        // Meta Pixel: Contact (klik WA) atau Lead (form / checkout toko)
        try {
            if (typeof window.fbq === 'function') {
                window.fbq('track', isLead ? 'Lead' : 'Contact', Object.assign({}, baseParams));
            }
        } catch (err) {
            console.warn('Meta Pixel tracking gagal:', err);
        }

        // GA4: whatsapp_click (klik WA) atau generate_lead (form / checkout toko)
        try {
            if (typeof window.gtag === 'function') {
                const gaParams = Object.assign({}, baseParams, { transport_type: 'beacon' });
                window.gtag('event', isLead ? 'generate_lead' : 'whatsapp_click', gaParams);
            }
        } catch (err) {
            console.warn('GA4 tracking gagal:', err);
        }

        return true;
    };

    // Tangkap seluruh klik tautan WhatsApp (wa.me) secara terpusat
    document.addEventListener('click', function(e) {
        if (!e.target || typeof e.target.closest !== 'function') return;
        const waLink = e.target.closest('a[href*="wa.me"]');
        if (!waLink) return;

        window.trackWAConversion({
            eventType: 'contact',
            element: waLink
        });
    });
})();
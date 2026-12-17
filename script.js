document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // =========================================================================
  // 0. UTILITAS UMUM
  // =========================================================================
  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hasValidCoord(item) {
    return Boolean(
      item &&
        typeof item.lat === 'number' &&
        typeof item.lng === 'number' &&
        Number.isFinite(item.lat) &&
        Number.isFinite(item.lng)
    );
  }

  // =========================================================================
  // 1. TOGGLE NAVIGASI MOBILE
  // =========================================================================
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });

    mainNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('active');
      });
    });
  }

  // =========================================================================
  // 2. KONFIGURASI SEKTOR, WARNA, FOTO & BATAS PROVINSI
  // =========================================================================
  const sectorMeta = {
    'Wisata Bahari': {
      desc: 'Resort pesisir, ekowisata pulau kecil, wisata selam atau snorkeling, marina dan wisata bahari terpadu.',
      themeClass: 'banner-theme-sky',
      bannerImg: 'https://lh3.googleusercontent.com/d/1VpKDjZbBULPM4OpC3SFNIGSQd4qgcqIe'
    },
    'Kawasan Industri': {
      desc: 'Kawasan industri pesisir, KEK, galangan kapal, manufaktur dan hilirisasi kelautan.',
      themeClass: 'banner-theme-coral',
      bannerImg: 'https://lh3.googleusercontent.com/d/1rQegluvTXVtngzwDGnYtzXQMS7NhNh1g'
    },
    'Perikanan & Garam': {
      desc: 'Budidaya perikanan laut atau payau, pengolahan hasil laut, rantai dingin dan industri garam.',
      themeClass: 'banner-theme-emerald',
      bannerImg: 'https://lh3.googleusercontent.com/d/1RHvag0030u8I3Ji3IYufyItH92BaE5U3'
    },
    'Kepelabuhanan': {
      desc: 'Pelabuhan perikanan, pelabuhan laut, terminal logistik, alur pelayaran dan penunjang maritim.',
      themeClass: 'banner-theme-amber',
      bannerImg: 'https://lh3.googleusercontent.com/d/1-35cE8qOj8mHzC--w3vYpDcUgDmiLlmi'
    },
    'Energi & Migas': {
      desc: 'Infrastruktur energi berbasis laut, regasifikasi atau LNG, karbon biru dan potensi hulu-hilir migas.',
      themeClass: 'banner-theme-violet',
      bannerImg: 'https://lh3.googleusercontent.com/d/1HWIuVxXU8tMUBgu_5QDYkCsCSX3VPvHm'
    }
  };

  const sectorImages = {
    'Wisata Bahari': 'https://lh3.googleusercontent.com/d/1VpKDjZbBULPM4OpC3SFNIGSQd4qgcqIe',
    'Kawasan Industri': 'https://lh3.googleusercontent.com/d/1rQegluvTXVtngzwDGnYtzXQMS7NhNh1g',
    'Perikanan & Garam': 'https://lh3.googleusercontent.com/d/1RHvag0030u8I3Ji3IYufyItH92BaE5U3',
    'Kepelabuhanan': 'https://lh3.googleusercontent.com/d/1-35cE8qOj8mHzC--w3vYpDcUgDmiLlmi',
    'Energi & Migas': 'https://lh3.googleusercontent.com/d/1HWIuVxXU8tMUBgu_5QDYkCsCSX3VPvHm'
  };

  const fallbackImages = {
    'Wisata Bahari': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
    'Kawasan Industri': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    'Perikanan & Garam': 'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=1000&q=85',
    'Kepelabuhanan': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=85',
    'Energi & Migas': 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=85'
  };

  const sectorColors = {
    'Wisata Bahari': '#0ea5e9',
    'Kawasan Industri': '#ef4444',
    'Perikanan & Garam': '#10b981',
    'Kepelabuhanan': '#f59e0b',
    'Energi & Migas': '#8b5cf6'
  };

  const provBounds = {
    'Banten': [[-7.15, 105.05], [-5.75, 106.75]],
    'DKI Jakarta': [[-6.38, 106.65], [-5.20, 106.98]],
    'Jawa Barat': [[-7.85, 106.35], [-5.85, 108.85]],
    'Jawa Tengah': [[-8.05, 108.55], [-6.35, 111.75]],
    'Jawa Timur': [[-8.85, 110.90], [-6.65, 114.65]],
    'Kalimantan Barat': [[-3.15, 108.40], [2.10, 114.20]],
    'Kalimantan Timur': [[-2.50, 115.20], [2.60, 119.10]]
  };

  const kawasanCategoryColors = {
    'Perikanan Tangkap': '#06b6d4',
    'Perikanan Budidaya & Garam': '#10b981',
    'Pariwisata': '#0ea5e9',
    'Kawasan Industri': '#ef4444',
    'Pelabuhan': '#f59e0b',
    'Konservasi & Pesisir': '#22c55e',
    'Energi & Pertambangan': '#8b5cf6',
    'Kawasan Lainnya': '#64748b'
  };

  function mapSektorToCard(rawSektor) {
    const s = String(rawSektor || '').toLowerCase();
    if (s.includes('wisata') || s.includes('ekowisata')) return 'Wisata Bahari';
    if (s.includes('kawasan industri') || s.includes('kawasan ekonomi khusus') || s.includes('galangan')) {
      return 'Kawasan Industri';
    }
    if (s.includes('perikanan') || s.includes('garam')) return 'Perikanan & Garam';
    if (s.includes('pelabuhan')) return 'Kepelabuhanan';
    if (s.includes('energi') || s.includes('migas') || s.includes('karbon biru')) return 'Energi & Migas';
    return 'Perikanan & Garam';
  }

  // =========================================================================
  // 3. DATABASE PROFIL INVESTASI (01-33)
  // =========================================================================
  const rawProfiles = [
    {
      no: '01',
      title: 'Pantai Sawarna',
      provinsi: 'Banten',
      lokasi: 'Desa Sawarna dan Desa Sawarna Timur (Kec. Bayah); Desa Cilograng dan Desa Cireundeu (Kec. Cilograng), Kabupaten Lebak, Banten',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'PT Legon Pari Mustika',
      luas: 'Ruang laut 10,17 Ha | Ruang darat 870 Ha',
      nilai: 'Kebutuhan investasi Rp 109 M; realisasi Rp 40 M; KKPRL terbit untuk 4 lokasi; AMDAL dan SPPL; izin usaha dalam proses',
      zonasi: 'Zona Pariwisata',
      lat: -6.977952,
      lng: 106.298097,
      coordText: 'A. Desa Sawarna (-6.977952, 106.298097); B. Desa Sawarna Timur (-6.994954, 106.355026); C. Desa Cilograng (-6.990778, 106.363533); D. Desa Cireundeu (-6.989202, 106.382724).',
      gmapsQuery: 'Pantai Legon Pari Sawarna',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',
      deskripsi: 'Kawasan wisata pesisir dengan hotel dan resort bintang 4 ke atas. Daya tarik: view sunset atau sunrise, pantai pasir putih, tebing pesisir. Belum ada bangunan wisata oleh pengelola; warung, homestay, dan gazebo dibangun masyarakat berdasarkan perjanjian. Akses jalan roda 2; air sumur; listrik PLN; internet Starlink. Tidak ditemukan terumbu karang, lamun, dan mangrove. Kedalaman surut <1 m, pasang ±6 m; kecerahan ±3 m. Kebutuhan: aksesibilitas, listrik dan telekomunikasi, air baku, fasilitas kawasan, pengolahan limbah. Catatan: nama pemrakarsa sejalan dengan Pantai Legon Pari di Desa Sawarna (bersama Pulo Manuk dan Karang Bokor).',
      subPoints: [
        { name: 'B. Desa Sawarna Timur', lat: -6.994954, lng: 106.355026, note: 'Pantai Sawarna' },
        { name: 'C. Desa Cilograng', lat: -6.990778, lng: 106.363533, note: 'Pantai Sawarna' },
        { name: 'D. Desa Cireundeu', lat: -6.989202, lng: 106.382724, note: 'Pantai Sawarna' }
      ]
    },
    {
      no: '02',
      title: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)',
      provinsi: 'Banten',
      lokasi: 'Delapan pulau kecil di perairan Banten: 2A Pulau Lima (Teluk Banten), 2B Pulau Sangiang (Selat Sunda), 2C Pulau Panjang (Teluk Banten), 2D Pulau Tunda (Kec. Tirtayasa, Kab. Serang), 2E Pulau Liwungan (Kab. Pandeglang), 2F Pulau Umang, 2G Pulau Merak Kecil, 2H Pulau Merak Besar',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Tidak dicantumkan (katalog web: LPRL Serang / mitra wisata bahari)',
      luas: 'Tidak dicantumkan (P. Tunda ±289,79 ha; P. Sangiang ±700 ha)',
      nilai: 'Tidak dicantumkan; terbuka untuk kemitraan dan investasi wisata bahari',
      zonasi: 'Tidak dicantumkan di buku (katalog web: Zona Pariwisata & Pemanfaatan Umum)',
      lat: -6.001096,
      lng: 106.155087,
      coordText: 'A. Pulau Lima Teluk Banten (-6.001096, 106.155087); B. Pulau Sangiang (-5.953682, 105.849605); C. Pulau Panjang (-5.926513, 106.152330); D. Pulau Tunda (-5.813472, 106.284578); E. Pulau Liwungan (-6.490846, 105.722278); F. Pulau Umang (-6.642694, 105.581527); G. Pulau Merak Kecil (-5.941896, 105.997494); H. Pulau Merak Besar (-5.933561, 105.989826).',
      gmapsQuery: 'Pulau Tunda Serang Banten',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
      deskripsi: 'Peluang investasi: fasilitas wisata bahari; wisata selam dan snorkeling; marina dan transportasi wisata bahari; penginapan dan amenitas; restoran dan kuliner pesisir; wisata berbasis masyarakat; ekowisata. Rincian: 2A Pulau Lima (daya dukung wisata studi IPB ~116 orang/hari); 2B Pulau Sangiang (~700 ha, cagar alam); 2C Pulau Panjang (daya dukung wisata studi IPB ~283 orang/hari); 2D Pulau Tunda (~289,79 ha, DITJEN KP3K 2017); 2E Pulau Liwungan (area penelitian terumbu karang); 2F Pulau Umang (cottage & resor menghadap laut); 2G Pulau Merak Kecil; 2H Pulau Merak Besar.',
      subPoints: [
        { name: 'B. Pulau Sangiang', lat: -5.953682, lng: 105.849605, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'C. Pulau Panjang', lat: -5.926513, lng: 106.15233, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'D. Pulau Tunda', lat: -5.813472, lng: 106.284578, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'E. Pulau Liwungan', lat: -6.490846, lng: 105.722278, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'F. Pulau Umang', lat: -6.642694, lng: 105.581527, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'G. Pulau Merak Kecil', lat: -5.941896, lng: 105.997494, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' },
        { name: 'H. Pulau Merak Besar', lat: -5.933561, lng: 105.989826, note: 'Wisata Bahari & Pulau-Pulau Kecil Banten (Klaster 8 Pulau: 2A–2H)' }
      ]
    },
    {
      no: '03',
      title: 'Ekowisata Mangrove Setapuk',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Kel. Setapuk Besar, Kec. Singkawang Utara, Kota Singkawang, Kalimantan Barat',
      sektorRaw: 'Ekowisata',
      pemrakarsa: 'Kelompok Peduli Mangrove Surya Perdana Mandiri',
      luas: 'Ruang laut 4,58 Ha (hlm. 17) atau 4,8 Ha (hlm. 19) | Ruang darat 1,63 Ha',
      nilai: 'Kebutuhan investasi Rp 5 M; realisasi (aset) Rp 750 juta; belum ada KKPRL',
      zonasi: 'Zona Perikanan Tangkap; Zona Pengelolaan Ekosistem Pesisir',
      lat: 0.982667,
      lng: 108.979287,
      coordText: '0.982667, 108.979287',
      gmapsQuery: 'Ekowisata Mangrove Setapuk Singkawang',
      deskripsi: 'Kawasan ekowisata mangrove (Rhizophora sp., Avicennia sp., kondisi baik). Gapura rusak ringan; track kayu rusak ringan–berat; gazebo, jembatan, menara, pondok rusak berat. Belum ada air dan listrik; sinyal seluler kuat. Kebutuhan: perbaikan tracking dan jembatan, listrik dan telekomunikasi, air bersih, pengolahan limbah. Kegiatan: ekowisata mangrove, wisata edukasi, wisata memancing. Dukungan pemerintah: akses jalan, bibit mangrove, jalur tracking.'
    },
    {
      no: '04',
      title: 'Taman Sinka Island',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Kel. Sedau, Kec. Singkawang Selatan, Kota Singkawang, Kalimantan Barat',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'CV Sinka Island Park',
      luas: 'Ruang laut 6,05 Ha existing + 0,84 Ha potensial | Ruang darat ~19,23 Ha',
      nilai: 'Kebutuhan investasi Rp 5 M; realisasi ~Rp 22,5 M; OPEX ~Rp 2 M/tahun; belum ada KKPRL (proses penyusunan proposal); ada izin penangkaran satwa Kemenhut',
      zonasi: 'Zona Perikanan Tangkap (wisata diperbolehkan bersyarat)',
      lat: 0.867222,
      lng: 108.9186112,
      coordText: '0.867222, 108.9186112',
      gmapsQuery: 'Sinka Island Park Singkawang',
      deskripsi: 'Wisata pantai dan resort. Aspal roda 4; mata air gunung; gardu PLN; sinyal kuat. Area pantai dan kebun binatang operasional; hotel dan restoran kurang terawat; dermaga wisata dan gazebo rusak berat. Kebutuhan: gazebo, dermaga wisata, fasilitas pantai pasir, pengaman pantai. Lokasi di Teluk Karang/Ma\'jantuh / Teluk Makjantu (~8 km selatan kota, ~3 km dari tol Pontianak–Singkawang).'
    },
    {
      no: '05',
      title: 'Kawasan Industri Ketapang',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Desa Pagar Mentimun, Kec. Matan Hilir Selatan, Kab. Ketapang, Kalimantan Barat — Proyek Strategis Nasional',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'PT Ketapang Bangun Sarana (KBS)',
      luas: 'Ruang laut 1.062,12 Ha | Ruang darat 9.601,94 Ha',
      nilai: 'CAPEX ~Rp 18,4 T; realisasi ~Rp 15,8 T; OPEX ~Rp 95 M/tahun; terbit 3 KKPRL; izin TUKS dan Tersus; perluasan izin usaha kawasan industri (2026)',
      zonasi: 'Zona Pelabuhan Laut; Zona Perikanan Tangkap; Zona Pariwisata',
      lat: -2.2322,
      lng: 110.0917,
      coordText: '-2.2322, 110.0917',
      gmapsQuery: 'Kawasan Industri Ketapang',
      deskripsi: 'PSN (Permenko Perekonomian No. 16/2025, No. 88), pintu logistik ekspor-impor. 3 jetty operasional, 2 selesai, 11 direncanakan. Tenant beroperasi: TUKS, smelter alumina; dalam pembangunan: PLTU, industri soda kaustik, pabrik aluminium. Peluang tenant baru: woodchip, CPO, pipa/pompa baja, logam non-ferous, energi hijau, advanced equipment, IKM.'
    },
    {
      no: '06',
      title: 'Pantai Ngliyep',
      provinsi: 'Jawa Timur',
      lokasi: 'Desa Kedungsalam, Kec. Donomulyo, Kab. Malang, Jawa Timur',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Perumda Jasa Yasa',
      luas: 'Ruang laut 1,25 Ha (potensial) | Ruang darat 13,5 Ha',
      nilai: 'Kebutuhan investasi Rp 24 M; OPEX ~Rp 172 juta/tahun; belum ada KKPRL; Kawasan Strategis Pariwisata Kab. Malang',
      zonasi: 'Zona Pariwisata',
      lat: -8.383636,
      lng: 112.424236,
      coordText: '-8.383636, 112.424236',
      gmapsQuery: 'Pantai Ngliyep Malang',
      deskripsi: 'Wisata pantai dan adventure; sunset/sunrise, pantai pasir putih, wisata budaya. Aspal roda 4, air tanah, listrik tersedia, sinyal lemah (perlu BTS). Gazebo, resort, camping ground operasional. Mangrove padat (Rhizophora, Avicennia). Kebutuhan: pengembangan kawasan, penguasaan lahan darat. Kajian kelayakan investasi sedang disusun; jarak ±62–65 km dari pusat Kota Malang.'
    },
    {
      no: '07',
      title: 'Industri Pengolahan Udang Terpadu Pasuruan',
      provinsi: 'Jawa Timur',
      lokasi: 'Pabrik 2 ha di Kawasan Industri Pertambak (PIER); tambak 10 ha di Rejoso, 12 km dari pabrik; Kab. Pasuruan, Jawa Timur',
      sektorRaw: 'Industri Perikanan',
      pemrakarsa: 'Kawasan Industri PIER / Mitra Investor (sesuai katalog web)',
      luas: 'Pabrik 2 Ha (PIER) dan tambak 10 Ha di Rejoso',
      nilai: 'CAPEX Rp 449,5 M; IRR 18,23%; NPV Rp 70,2 M; payback 4 tahun 3 bulan; investasi langsung atau kemitraan petani tambak; lahan PIER beli atau sewa (Rp 250 ribu/m²/tahun; tax allowance)',
      zonasi: 'Zona Industri dan Perikanan Budidaya (sesuai katalog web)',
      lat: -7.6415,
      lng: 112.8365,
      coordText: '-7.6415, 112.8365',
      gmapsQuery: 'PIER Pasuruan',
      deskripsi: 'Konsep nol limbah: udang beku 960 ton dan kitosan 90,6 ton per tahun. Dekat Tanjung Perak dan Juanda (±50 menit). Pasar ekspor: AS, Jepang, Uni Eropa, Tiongkok, ASEAN.'
    },
    {
      no: '08',
      title: 'Zona Marina, Resort & Komersial Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi, Jawa Timur',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lahan 130.000 m²; 192 tambatan (74 dry berth + 118 wet berth)',
      nilai: 'CAPEX Rp 296,8 M; IRR 23,45%; NPV Rp 1.148,8 M; payback 6 th 11 bln; nilai terminal Rp 11.353,0 M; NPVI 3,87',
      zonasi: 'Zona Pelabuhan Laut',
      lat: -8.20042,
      lng: 114.382146,
      coordText: '-8.200420, 114.382146',
      gmapsQuery: 'Boom Marina Banyuwangi',
      deskripsi: 'Destinasi wisata terpadu: marina (pelabuhan dan klub yacht), resort marina, dan zona komersial seperti toko suvenir; kawasan pantai luas dekat Pulau Bali.'
    },
    {
      no: '09',
      title: 'Zona Theme Park Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi, Jawa Timur',
      sektorRaw: 'Wisata Lainnya',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lahan 200.000 m²',
      nilai: 'CAPEX Rp 163,9 M; IRR 37,27%; NPV Rp 5.915,5 M; payback 4 th 7 bln; nilai terminal Rp 143.209,4 M; NPVI 51,55',
      zonasi: 'Tidak dicantumkan',
      lat: -8.212216,
      lng: 114.383362,
      coordText: '-8.212216, 114.383362',
      gmapsQuery: 'Boom Marina Banyuwangi',
      deskripsi: 'Taman rekreasi diminati wisatawan, terutama anak-anak dan remaja; destinasi wisata terpadu.'
    },
    {
      no: '10',
      title: 'Zona Eco Park Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi, Jawa Timur',
      sektorRaw: 'Wisata Bahari (Ekowisata)',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lahan 85.000 m²',
      nilai: 'IRR 32,72%; NPV Rp 2.052,9 M; payback 5 th 2 bln; nilai terminal Rp 48.997,2 M; CAPEX tidak dicantumkan',
      zonasi: 'Zona Pelabuhan Laut',
      lat: -8.2060778,
      lng: 114.3816917,
      coordText: '-8.2060778, 114.3816917',
      gmapsQuery: 'Boom Marina Banyuwangi',
      deskripsi: 'Ekowisata diminati wisatawan pencinta alam terbuka; lokasi unik di pulau yang dikelilingi laut.'
    },
    {
      no: '11',
      title: 'Hotel di Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi, Jawa Timur',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lahan 26.000 m²',
      nilai: 'CAPEX Rp 122,1 M; IRR 25,27%; NPV Rp 671,4 M; payback 5 th 6 bln; nilai terminal Rp 14.771,1 M; NPVI 5,50',
      zonasi: 'Tidak dicantumkan',
      lat: -8.21017,
      lng: 114.383805,
      coordText: '-8.21017, 114.383805',
      gmapsQuery: 'Boom Marina Banyuwangi',
      deskripsi: 'Akses langsung ke pantai dan pemandangan laut dari kamar; kunjungan wisatawan ke Banyuwangi terus meningkat.'
    },
    {
      no: '12',
      title: 'Pengembangan Pelabuhan Probolinggo',
      provinsi: 'Jawa Timur',
      lokasi: 'Kota Probolinggo, Jawa Timur',
      sektorRaw: 'Kepelabuhanan',
      pemrakarsa: 'BUMD PT Petrogas Jatim Utama',
      luas: 'Lahan 60 ha (reklamasi, HGB); kapasitas bongkar muat 600 ribu TEUs/tahun',
      nilai: 'CAPEX Rp 7,9 T; IRR 19,29%; NPV Rp 1,1 T; BEP 12 tahun; skema JOB atau BOT, konsesi 64 tahun sejak Desember 2017',
      zonasi: 'Zona Pelabuhan Laut; Zona Pelabuhan Perikanan',
      lat: -7.736017,
      lng: 113.214528,
      coordText: '-7.736017, 113.214528',
      gmapsQuery: 'Pelabuhan Probolinggo',
      deskripsi: 'Gerbang hinterland pertanian, perikanan, industri, Indonesia Timur; penyangga Tanjung Perak yang penuh dan sedimentasi. Terlindung (gelombang maks. 1,5 m), alur hingga -20 mLWS, terhubung tol dan kereta.'
    },
    {
      no: '13',
      title: 'LNG Hub (Regasifikasi) Probolinggo',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Probolinggo (5 ha di Pelabuhan Probolinggo), Jawa Timur',
      sektorRaw: 'Energi & Kepelabuhanan',
      pemrakarsa: 'BUMD PT Petrogas Jatim Utama',
      luas: 'Lahan 5 ha, lahan kosong eksisting',
      nilai: 'CAPEX Rp 1,4 T; IRR 14,6%; NPV Rp 515 M; BEP 7 tahun; JVC dan JOB/KSO; konsep MFP dan barge ISO-container; KSP 30 tahun',
      zonasi: 'Tidak dicantumkan',
      lat: -7.729372,
      lng: 113.226967,
      coordText: '-7.729372, 113.226967',
      gmapsQuery: 'Pelabuhan Probolinggo',
      deskripsi: 'Jatim defisit gas mulai 2028, pasokan turun tajam 2030. Permintaan Jember–Probolinggo–Banyuwangi ±156 MMSCFD. Pasokan LNG prioritas Bontang, Tangguh, Masela; distribusi pipa PGN/Pertagas atau iso-container.'
    },
    {
      no: '14',
      title: 'Tambak Udang Supra Intensif Lamongan',
      provinsi: 'Jawa Timur',
      lokasi: 'Desa Kendangsemangkon, Paciran, Kab. Lamongan, Jawa Timur',
      sektorRaw: 'Industri Perikanan (Budidaya)',
      pemrakarsa: 'Tidak dicantumkan (kemitraan dan jasa pengelolaan)',
      luas: 'Lahan 2 Ha | Lahan potensial 20.487 ha',
      nilai: 'Keuntungan Rp 4,22 M/tahun; IRR 175%; NPV Rp 13,68 M; payback 7,7 bulan',
      zonasi: 'Zona Perikanan Budidaya (menurut peta sebaran)',
      lat: -6.865275,
      lng: 112.324108,
      coordText: '-6.865275, 112.324108',
      gmapsQuery: 'Tambak Kendangsemangkon Lamongan',
      deskripsi: 'Produksi 17.047 ton (2022), tertinggi di Jawa Timur; ekspor ke AS, Jepang, Belgia.'
    },
    {
      no: '15A',
      title: 'Pelabuhan Perikanan (PPP) Pantai Puger',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Jember, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'Area 697,75 m²; kapasitas 3–5 ton/bulan',
      nilai: 'Sewa area lahan Rp 14,65 juta/tahun',
      zonasi: 'Zona Perikanan Tangkap',
      lat: -8.376592,
      lng: 113.476958,
      coordText: '-8.376592, 113.476958',
      gmapsQuery: 'PPP Pantai Puger Jember',
      deskripsi: 'Peluang untuk handling dan packing.'
    },
    {
      no: '15B',
      title: 'Pelabuhan Perikanan (PPP) Pantai Muncar',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Banyuwangi, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'Cold storage 400 ton (2 × 4.000 m²); Pabrik es 400 balok/hari (3.000 m²); Handling & packing 10 ton (2.000 m²); SPBN non-subsidi 12.000 L (500 m²); Kios ikan 50 lapak (1.000 m²)',
      nilai: 'Sewa/tahun: cold storage Rp 84,0 jt; pabrik es Rp 63,0 jt; handling Rp 42,0 jt; SPBN Rp 10,5 jt; kios Rp 21,0 jt',
      zonasi: 'Zona Pelabuhan Perikanan',
      lat: -8.442413,
      lng: 114.344928,
      coordText: '-8.442413, 114.344928',
      gmapsQuery: 'PPP Pantai Muncar Banyuwangi',
      deskripsi: 'Lima peluang usaha dengan skema sewa.'
    },
    {
      no: '15C',
      title: 'Pelabuhan Perikanan (IPP) Pantai Grajagan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Banyuwangi, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'SPBN subsidi 24.000 liter (1.000 m²)',
      nilai: 'Sewa Rp 21,0 juta/tahun',
      zonasi: 'Zona Pelabuhan Perikanan',
      lat: -8.596983,
      lng: 114.223658,
      coordText: '-8.596983, 114.223658',
      gmapsQuery: 'IPP Pantai Grajagan Banyuwangi',
      deskripsi: 'Peluang SPBN subsidi.'
    },
    {
      no: '15D',
      title: 'Pelabuhan Perikanan (IPP) Pantai Pancer',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Banyuwangi, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'Cold storage 150 ton (2.500 m²); Handling & packing 3 ton (350 m²); SPBN bersubsidi 12.000 liter (500 m²)',
      nilai: 'Sewa/tahun: cold storage Rp 52,5 jt; handling Rp 7,35 jt; SPBN Rp 10,5 jt',
      zonasi: 'Zona Pelabuhan Perikanan',
      lat: -6.884469,
      lng: 112.457361,
      coordText: '-6.884469, 112.457361',
      gmapsQuery: 'IPP Pantai Pancer Banyuwangi',
      deskripsi: 'Tiga peluang usaha dengan skema sewa.'
    },
    {
      no: '15E',
      title: 'Pelabuhan Perikanan (PPP) Pantai Mayangan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kota Probolinggo, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'Pasar Ikan Sehat 2 ton/hari (4.000 m²); Bunker/storage BBM 5.000 kl (540 m²); Cold storage 200 ton (4.000 m²)',
      nilai: 'Nilai investasi: pasar ikan Rp 7,0 M; bunker BBM Rp 3,0 M; cold storage Rp 20,0 M; skema sewa lahan',
      zonasi: 'Zona Pelabuhan Perikanan',
      lat: -7.728489,
      lng: 113.224659,
      coordText: '-7.728489, 113.224659',
      gmapsQuery: 'PPP Pantai Mayangan Probolinggo',
      deskripsi: 'Tiga peluang dengan skema sewa lahan.'
    },
    {
      no: '15F',
      title: 'Pelabuhan Perikanan (IPP) Pantai Paiton',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Probolinggo, Jawa Timur',
      sektorRaw: 'Pelabuhan Perikanan',
      pemrakarsa: 'Pengelola pelabuhan perikanan (aset pemerintah; skema sewa)',
      luas: 'Docking kapal 8 kapal 10–20 GT; Gedung processing 2.500 ton/tahun (7 × 12 m)',
      nilai: 'Sewa/tahun: docking Rp 58,0 jt; gedung processing Rp 48,0 jt (aset Pemprov Jatim)',
      zonasi: 'Zona Pelabuhan Perikanan',
      lat: -7.707583,
      lng: 113.526278,
      coordText: '-7.707583, 113.526278',
      gmapsQuery: 'IPP Pantai Paiton Probolinggo',
      deskripsi: 'Docking di sisi utara TPI baru, dekat rencana bongkar muat.'
    },
    {
      no: '16',
      title: 'Kawasan Ekonomi Khusus Gresik (JIIPE)',
      provinsi: 'Jawa Timur',
      lokasi: 'Manyar, Kabupaten Gresik, Jawa Timur',
      sektorRaw: 'Kawasan Ekonomi Khusus',
      pemrakarsa: 'Java Integrated Industrial and Ports Estate (JIIPE) / KEK Gresik',
      luas: '±1.019 ha pengembangan industri; ±1.761 ha kawasan industri eksisting; ±501 ha pelabuhan; ±146 ha KKPRL PLTS terapung',
      nilai: 'Perluasan pelabuhan 406 → 501 ha (+95 ha, PP 71/2021); PLTS terapung ±148 MWp di perairan dangkal 146,18 ha (PKKPRL)',
      zonasi: 'Zona Pelabuhan Laut',
      lat: -7.098814,
      lng: 112.591617,
      coordText: '-7.098814, 112.591617',
      gmapsQuery: 'JIIPE Gresik',
      deskripsi: 'Kawasan industri, pelabuhan, dan energi terbarukan terintegrasi dalam satu tata ruang darat–laut.'
    },
    {
      no: '17',
      title: 'Kawasan Industri i-Sentra',
      provinsi: 'Jawa Timur',
      lokasi: 'Pesisir Paciran, Kabupaten Lamongan, Jawa Timur',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Pengajuan perluasan zona pelabuhan laut ±292,65 ha',
      nilai: 'Tidak dicantumkan (peluang: perluasan zona pelabuhan dan flyover/causeway darat–laut)',
      zonasi: 'Zona Perikanan Tangkap',
      lat: -6.865544,
      lng: 112.416908,
      coordText: '-6.865544, 112.416908',
      gmapsQuery: 'Kawasan Industri i-Sentra Lamongan',
      deskripsi: 'Area perluasan berada di perairan Laut Jawa depan kawasan; causeway menghubungkan kawasan industri darat dengan zona pelabuhan.'
    },
    {
      no: '18',
      title: 'Wiraraja Industrial Estate III',
      provinsi: 'Jawa Timur',
      lokasi: 'Kabupaten Bangkalan, Jawa Timur',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Rencana reklamasi area A2 ±54 ha',
      nilai: 'Tidak dicantumkan; memerlukan KKPRL',
      zonasi: 'Zona Pelabuhan Laut',
      lat: 1.057681,
      lng: 104.128561,
      coordText: '1.057681, 104.128561',
      gmapsQuery: 'Wiraraja Industrial Estate Bangkalan',
      deskripsi: 'Batas area reklamasi berbatasan dengan alur pelayaran kapal.'
    },
    {
      no: '19',
      title: 'Budidaya Udang Terintegrasi',
      provinsi: 'Kalimantan Timur',
      lokasi: 'Kec. Muara Jawa dan Kec. Samboja, Kab. Kutai Kartanegara; KPI Kariangau, Kec. Balikpapan Barat, Kota Balikpapan, Kalimantan Timur',
      sektorRaw: 'Industri Perikanan',
      pemrakarsa: 'Investor (Masterplan; dukungan infrastruktur dan perizinan Pemda)',
      luas: 'Budidaya udang 251,75 ha (lahan masyarakat Rp 30.000–150.000/m²); KPI Kariangau 5 ha (lahan masyarakat Rp 1,5–2 juta/m²)',
      nilai: 'CAPEX Rp 843,05 M; NPV Rp 697,30 M; payback 7 th 11 bln; pendanaan 70% pinjaman, 30% ekuitas (WACC 1,070% & IRR 1,673% sesuai tertulis, perlu dicek)',
      zonasi: 'Tidak dicantumkan',
      lat: -0.866347,
      lng: 117.260678,
      coordText: '1. Kec. Muara Jawa : -0.866347, 117.260678. 2. Kec Samboja : -1.128336, 117.030792 3. KPi Kariangau : -1.186533, 116.785764',
      gmapsQuery: 'KPI Kariangau Balikpapan',
      deskripsi: 'Budidaya terpadu: pembenihan, pembesaran, pengolahan, cold storage. Dari BPPK Balikpapan ke lokasi ±86 km; Pelabuhan Kaltim Kariangau Terminal 3,7 km; Bandara Sepinggan 24,9 km. Air baku Sungai Wain (262 L/dtk) dan Waduk Samboja (200 L/dtk). Listrik PLTGU Senipah 117 MW dan PLTU Teluk Balikpapan 2×110 MW. Ada jaringan fiber optik.',
      subPoints: [
        { name: '2. Kec Samboja', lat: -1.128336, lng: 117.030792, note: 'Budidaya Udang Terintegrasi' },
        { name: '3. KPi Kariangau', lat: -1.186533, lng: 116.785764, note: 'Budidaya Udang Terintegrasi' }
      ]
    },
    {
      no: '20',
      title: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)',
      provinsi: 'Kalimantan Timur',
      lokasi: '1. Kepulauan Derawan (Kab. Berau), 2. TWA Pulau Sangalaki (Kab. Berau), 3. Pulau Miang (Kab. Kutai Timur), 4. Pangempang Coral Reef (Muara Badak, Kutai Kartanegara), 5. Pulau Segajah (Kab. Berau / Bontang), 6. Pantai Ambalat (Samboja, Kutai Kartanegara), 7. Pantai Nipah-Nipah (Penajam Paser Utara)',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Tidak dicantumkan di buku (7 destinasi wisata bahari)',
      nilai: 'Tidak dicantumkan di buku',
      zonasi: 'Tidak dicantumkan di buku',
      lat: 2.284581,
      lng: 118.242561,
      coordText: '1. Pulau Derawan (2.284581, 118.242561); 2. Pulau Sangalaki (2.085163, 118.400359); 3. Pulau Miang (0.730783, 118.012483); 4. Pangempang Muara Badak (-0.228638, 117.416484); 5. Pulau Segajah (0.151706, 117.558889); 6. Pantai Ambalat Samboja (-1.124886, 117.040972); 7. Pantai Nipah-Nipah (-1.295889, 116.760600).',
      gmapsQuery: 'Kepulauan Derawan Kalimantan Timur',
      deskripsi: '1. Kepulauan Derawan (diving, snorkeling, melihat penyu dan hiu paus); 2. TWA Pulau Sangalaki (pengamatan pari manta dan penyu hijau bertelur); 3. Pulau Miang (snorkeling, diving, hiu paus); 4. Pangempang Coral Reef (menyelam melihat terumbu karang); 5. Pulau Segajah (snorkeling dan wisata pulau pasir timbul); 6. Pantai Ambalat (bersantai di bawah pohon pinus dan glamping); 7. Pantai Nipah-Nipah (pemandangan teluk dekat wilayah IKN).',
      subPoints: [
        { name: '2. Pulau Sangalaki', lat: 2.085163, lng: 118.400359, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' },
        { name: '3. Pulau Miang', lat: 0.730783, lng: 118.012483, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' },
        { name: '4. Pangempang Muara Badak', lat: -0.228638, lng: 117.416484, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' },
        { name: '5. Pulau Segajah', lat: 0.151706, lng: 117.558889, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' },
        { name: '6. Pantai Ambalat Samboja', lat: -1.124886, lng: 117.040972, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' },
        { name: '7. Pantai Nipah-Nipah', lat: -1.295889, lng: 116.7606, note: 'Destinasi Wisata Bahari Kalimantan Timur (7 Destinasi)' }
      ]
    },
    {
      no: '21',
      title: 'Potensi Minyak dan Gas Bumi Kalimantan Timur',
      provinsi: 'Kalimantan Timur',
      lokasi: 'WK Mahakam, WK Sanga Sanga, WK East Kalimantan & Attaka, Lapangan Karamba (WK Wain PC), Blok Giga, Blok Gula & Samboja, Kalimantan Timur',
      sektorRaw: 'Migas',
      pemrakarsa: 'PT Pertamina Hulu Mahakam (PHM), PT Pertamina Hulu Sanga Sanga (PHSS), PT Pertamina Hulu Kalimantan Timur (PHKT), PT ISOG & SKK Migas',
      luas: 'Wilayah kerja berupa area (bukan titik)',
      nilai: 'Operasional hulu migas & temuan blok/sumur baru (2026)',
      zonasi: 'Tidak dicantumkan',
      lat: -1.255877,
      lng: 116.814251,
      coordText: '1. WK Mahakam: -1.255877, 116.814251; 2. WK Sanga Sanga: -0.329521, 117.428637; 3. WK East Kalimantan & Attaka: -1.269297, 116.826628; 4. Lapangan Karamba WK Wain PC: -1.224169, 116.670103; 5. Blok Giga: Belum tersedia; 6. Blok Gula & Samboja: -0.9267778, 117.2056944',
      gmapsQuery: 'Balikpapan Kalimantan Timur',
      deskripsi: 'WK Mahakam (PHM): Lapangan Handil, Bekapai, Tunu, Tambora, Peciko, Sisi Nubi, South Mahakam (termasuk pengembangan Jumelai). WK Sanga Sanga (PHSS): antara lain Lapangan Mutiara di Kutai Kartanegara. WK East Kalimantan & Attaka (PHKT): area lepas pantai; pengembangan baru Lapangan Sejadi. Lapangan Karamba (WK Wain PC, PT ISOG): bersinergi dengan infrastruktur PHKT untuk pasokan gas ke Kilang Unit V Balikpapan. Temuan & Blok Baru (2026 bersama SKK Migas): cadangan baru di Blok Giga dan Blok Gula; 13 sumur minyak baru di kawasan transmigrasi Samboja, Kutai Kartanegara.',
      subPoints: [
        { name: '2. WK Sanga Sanga', lat: -0.329521, lng: 117.428637, note: 'Potensi Minyak dan Gas Bumi Kalimantan Timur' },
        { name: '3. WK East Kalimantan & Attaka', lat: -1.269297, lng: 116.826628, note: 'Potensi Minyak dan Gas Bumi Kalimantan Timur' },
        { name: '4. Lapangan Karamba WK Wain PC', lat: -1.224169, lng: 116.670103, note: 'Potensi Minyak dan Gas Bumi Kalimantan Timur' },
        { name: '6. Blok Gula & Samboja', lat: -0.9267778, lng: 117.2056944, note: 'Potensi Minyak dan Gas Bumi Kalimantan Timur' }
      ]
    },
    {
      no: '22',
      title: 'Sentra Garam Ambulu',
      provinsi: 'Jawa Barat',
      lokasi: 'Desa Ambulu, Losari, Kabupaten Cirebon, Jawa Barat',
      sektorRaw: 'Industri Garam',
      pemrakarsa: 'PT Sentra Garam Ambulu',
      luas: 'Tambak garam 100 Ha; 12 siklus/tahun; hasil 20.000 ton/tahun',
      nilai: 'Investasi IDR 109 Miliar (di buku tertulis USD 64,1 Billion, kemungkinan salah ketik); IRR 31,1%; NPV IDR 68,8 Miliar; payback 2,86 tahun; konsesi 80 tahun; skema Sentrapreneur; proyeksi pendapatan IDR 90 Miliar',
      zonasi: 'Tidak dicantumkan',
      lat: -6.812211,
      lng: 108.803181,
      coordText: '-6.812211, 108.803181',
      gmapsQuery: 'Sentra Garam Ambulu Cirebon',
      deskripsi: 'Kawasan produksi garam modern berbasis geomembran dan teknologi tunnel; kantor dan laboratorium mutu; peralatan produksi; kemitraan inti-plasma berbasis BUMP.'
    },
    {
      no: '23',
      title: 'Pengembangan Galangan Kapal Indramayu',
      provinsi: 'Jawa Barat',
      lokasi: 'Desa Pabean Udik, Kec. Indramayu, Kab. Indramayu, Jawa Barat',
      sektorRaw: 'Galangan Kapal',
      pemrakarsa: 'Tidak dicantumkan (skema KPBU/PPP)',
      luas: 'Lahan efektif ±1,7 ha (potensi hingga 5 ha); hingga 5 jalur slipway',
      nilai: 'CAPEX Rp 200 Miliar; OPEX Rp 2,22 Miliar; IRR 13,86%; NPV Rp 285,39 Miliar; payback 6 tahun',
      zonasi: 'Tidak dicantumkan',
      lat: -6.306569,
      lng: 108.356511,
      coordText: '-6.306569, 108.356511',
      gmapsQuery: 'Pabean Udik Indramayu',
      deskripsi: 'Layanan pembangunan, docking, perbaikan, modifikasi, pengujian, dan sertifikasi kapal; target melayani ±5% kapal di Indramayu. Tahun 2024 produksi perikanan tangkap 167.441 ton dengan 6.074 kapal.'
    },
    {
      no: '24',
      title: 'Perikanan Tangkap Modern',
      provinsi: 'Jawa Barat',
      lokasi: 'Pelabuhanratu (Sukabumi); Cisolok; Pameungpeuk (Garut); Pangandaran; Indramayu; Subang; Cirebon, Jawa Barat',
      sektorRaw: 'Industri Perikanan',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.989923,
      lng: 106.54323,
      coordText: '1. Pelabuhanratu (-6.989923, 106.543230); 2. Cisolok (-6.952488, 106.441766); 3. Pameungpeuk (-7.661788, 107.686484); 4. Pangandaran (-7.682213, 108.671891); 5. Indramayu (-6.307343, 108.357077); 6. Subang (-6.243516, 107.903083); 7. Cirebon (-6.733488, 108.582203).',
      gmapsQuery: 'Pelabuhanratu Sukabumi',
      deskripsi: 'Modernisasi kapal dan smart fishing; Pelabuhan perikanan dan TPI; Cold storage dan pembekuan; Industri pengolahan ikan dan ekspor; Distribusi hasil tangkapan digital.',
      subPoints: [
        { name: '2. Cisolok', lat: -6.952488, lng: 106.441766, note: 'Perikanan Tangkap Modern' },
        { name: '3. Pameungpeuk', lat: -7.661788, lng: 107.686484, note: 'Perikanan Tangkap Modern' },
        { name: '4. Pangandaran', lat: -7.682213, lng: 108.671891, note: 'Perikanan Tangkap Modern' },
        { name: '5. Indramayu', lat: -6.307343, lng: 108.357077, note: 'Perikanan Tangkap Modern' },
        { name: '6. Subang', lat: -6.243516, lng: 107.903083, note: 'Perikanan Tangkap Modern' },
        { name: '7. Cirebon', lat: -6.733488, lng: 108.582203, note: 'Perikanan Tangkap Modern' }
      ]
    },
    {
      no: '25',
      title: 'Budidaya Laut dan Tambak Modern',
      provinsi: 'Jawa Barat',
      lokasi: 'Pantura: Indramayu, Subang, Karawang, Bekasi, Cirebon; Pansela: Sukabumi, Garut, Tasikmalaya, Cianjur, Pangandaran, Jawa Barat',
      sektorRaw: 'Industri Perikanan',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.306035,
      lng: 108.294062,
      coordText: 'Pantura: Indramayu (-6.306035, 108.294062); Subang (-6.268739, 107.681217); Karawang (-6.094073, 107.429464); Bekasi (-6.087701, 107.018406); Cirebon (-6.804645, 108.688413). Pansela: Sukabumi (-7.356641, 106.438047); Garut (-7.599377, 107.633482); Tasikmalaya (-7.787238, 108.161548); Cianjur (-7.433387, 106.811581); Pangandaran (-7.712777, 108.493443)',
      gmapsQuery: 'Indramayu Jawa Barat',
      deskripsi: 'Udang vaname intensif; Kerapu, kakap, komoditas bernilai tinggi; Rumput laut; Kerang dan komoditas laut lain; Hatchery; Budidaya berbasis IoT dan AI.',
      subPoints: [
        { name: 'Subang', lat: -6.268739, lng: 107.681217, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Karawang', lat: -6.094073, lng: 107.429464, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Bekasi', lat: -6.087701, lng: 107.018406, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Cirebon', lat: -6.804645, lng: 108.688413, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Pansela: Sukabumi', lat: -7.356641, lng: 106.438047, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Garut', lat: -7.599377, lng: 107.633482, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Tasikmalaya', lat: -7.787238, lng: 108.161548, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Cianjur', lat: -7.433387, lng: 106.811581, note: 'Budidaya Laut dan Tambak Modern' },
        { name: 'Pangandaran', lat: -7.712777, lng: 108.493443, note: 'Budidaya Laut dan Tambak Modern' }
      ]
    },
    {
      no: '26',
      title: 'Industri Pengolahan Hasil Laut dan Hilirisasi',
      provinsi: 'Jawa Barat',
      lokasi: 'Indramayu; Subang; Karawang; Cirebon; Sukabumi; Pangandaran, Jawa Barat',
      sektorRaw: 'Industri Perikanan',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.318258,
      lng: 108.326027,
      coordText: 'indramayu (-6.318258, 108.326027), subang (-6.611823, 107.730428). karawang (-6.314300, 107.316388), cirebon (-6.752872, 108.591029), sukabumi (-6.927626, 106.955705), pangandaran (-7.690529, 108.663933)',
      gmapsQuery: 'Cirebon Jawa Barat',
      deskripsi: 'Pengalengan ikan; Fillet dan ikan beku; Pengolahan udang dan cumi; Tepung dan minyak ikan; Kolagen, gelatin, bioteknologi kelautan; Pakan ikan dan udang.',
      subPoints: [
        { name: 'subang', lat: -6.611823, lng: 107.730428, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'karawang', lat: -6.3143, lng: 107.316388, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'cirebon', lat: -6.752872, lng: 108.591029, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'sukabumi', lat: -6.927626, lng: 106.955705, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'pangandaran', lat: -7.690529, lng: 108.663933, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' }
      ]
    },
    {
      no: '27',
      title: 'Garam Industri',
      provinsi: 'Jawa Barat',
      lokasi: 'Indramayu; Cirebon; Karawang, Jawa Barat',
      sektorRaw: 'Industri Garam',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.483763,
      lng: 108.529891,
      coordText: '1. Indramayu (-6.483763, 108.529891); 2. Cirebon (-6.803138, 108.667953); 3. Karawang (-6.186538, 107.584609).',
      gmapsQuery: 'Karawang Jawa Barat',
      deskripsi: 'Revitalisasi lahan garam; Teknologi geomembran; Pabrik pemurnian garam; Garam industri untuk pangan, farmasi, manufaktur.',
      subPoints: [
        { name: '2. Cirebon', lat: -6.803138, lng: 108.667953, note: 'Garam Industri' },
        { name: '3. Karawang', lat: -6.186538, lng: 107.584609, note: 'Garam Industri' }
      ]
    },
    {
      no: '28',
      title: 'Wisata Bahari Jawa Barat',
      provinsi: 'Jawa Barat',
      lokasi: 'Pangandaran; Batu Karas; Palabuhanratu; Ujung Genteng; Ciletuh; Rancabuaya; Pesisir selatan Cianjur, Jawa Barat',
      sektorRaw: 'Wisata Bahari',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -7.691963,
      lng: 108.663578,
      coordText: '1. Pangandaran (-7.691963, 108.663578); 2. Batukaras (-7.737558, 108.497589); 3. Palabuhanratu (-6.984275, 106.542303); 4. Ujung Genteng (-7.378781, 106.407675); 5. Ciletuh (-7.182413, 106.461703); 6. Rancabuaya (-7.527802, 107.477898); 7. Cianjur (-7.460468, 107.129351).',
      gmapsQuery: 'Pangandaran Jawa Barat',
      deskripsi: 'Resort dan hotel ekowisata; Marina dan wisata kapal; Selam dan snorkeling; Surfing dan olahraga air; Wisata konservasi mangrove; Wisata bahari terpadu ekonomi masyarakat.',
      subPoints: [
        { name: '2. Batukaras', lat: -7.737558, lng: 108.497589, note: 'Wisata Bahari Jawa Barat' },
        { name: '3. Palabuhanratu', lat: -6.984275, lng: 106.542303, note: 'Wisata Bahari Jawa Barat' },
        { name: '4. Ujung Genteng', lat: -7.378781, lng: 106.407675, note: 'Wisata Bahari Jawa Barat' },
        { name: '5. Ciletuh', lat: -7.182413, lng: 106.461703, note: 'Wisata Bahari Jawa Barat' },
        { name: '6. Rancabuaya', lat: -7.527802, lng: 107.477898, note: 'Wisata Bahari Jawa Barat' },
        { name: '7. Cianjur', lat: -7.460468, lng: 107.129351, note: 'Wisata Bahari Jawa Barat' }
      ]
    },
    {
      no: '29',
      title: 'Energi Baru Terbarukan Berbasis Laut',
      provinsi: 'Jawa Barat',
      lokasi: 'Perairan selatan Sukabumi, Garut, Tasikmalaya, Pangandaran; Perairan utara Jawa Barat',
      sektorRaw: 'Energi',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -7.425947,
      lng: 106.687664,
      coordText: '1. Peairan Selatan Sukambumi : -7.425947, 106.687664 2. Garut : -7.5991417, 107.6273083 3. Tasikmalaya : -7.7914333, 108.1778306 2. Pangandran : -7.805850, 108.474047',
      gmapsQuery: 'Garut Selatan Jawa Barat',
      deskripsi: 'Energi gelombang; Energi arus laut; Angin lepas pantai; PLTS terapung; Infrastruktur pendukung.',
      subPoints: [
        { name: '2. Garut', lat: -7.5991417, lng: 107.6273083, note: 'Energi Baru Terbarukan Berbasis Laut' },
        { name: '3. Tasikmalaya', lat: -7.7914333, lng: 108.1778306, note: 'Energi Baru Terbarukan Berbasis Laut' },
        { name: '2. Pangandran', lat: -7.80585, lng: 108.474047, note: 'Energi Baru Terbarukan Berbasis Laut' }
      ]
    },
    {
      no: '30',
      title: 'Ekonomi Karbon Biru dan Ekosistem Pesisir',
      provinsi: 'Jawa Barat',
      lokasi: 'Pesisir Karawang; Subang; Indramayu; Bekasi, Jawa Barat',
      sektorRaw: 'Karbon Biru',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.189883,
      lng: 107.893123,
      coordText: '-6.189883, 107.893123',
      gmapsQuery: 'Pesisir Karawang Jawa Barat',
      deskripsi: 'Restorasi mangrove; Proyek karbon biru; Konservasi lamun; Wisata edukasi pesisir; Pembiayaan jasa lingkungan.'
    },
    {
      no: '31',
      title: 'Kawasan Berikat Nusantara (KBN) Marunda',
      provinsi: 'DKI Jakarta',
      lokasi: 'Kelurahan Marunda, Kec. Cilincing, Kota Administrasi Jakarta Utara, DKI Jakarta',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'KBN (Kawasan Berikat Nusantara)',
      luas: 'Lahan saleable 215 Ha; non-saleable 130 Ha',
      nilai: 'Tidak dicantumkan; masuk RPJPN, RPJMN, RIPIN',
      zonasi: 'Zona Industri; Zona Pelabuhan Laut',
      lat: -6.101589,
      lng: 106.948233,
      coordText: '-6.101589, 106.948233',
      gmapsQuery: 'KBN Marunda Jakarta Utara',
      deskripsi: 'Infrastruktur & industri: jaringan tol laut, Giant Sea Wall, optimalisasi pelabuhan umum dan khusus, reklamasi kawasan industri; Permukiman: penataan kampung pesisir, tower rusunawa pesisir; Ekonomi pesisir: ekowisata dan pemberdayaan UMKM; Lingkungan: tanggul pantai, pompa dan pintu air, IPAL terpadu.'
    },
    {
      no: '32',
      title: 'Kawasan Industri Batang Terpadu',
      provinsi: 'Jawa Tengah',
      lokasi: 'Kec. Gringsing, Kec. Banyuputih, dan Kec. Subah, Batang, Jawa Tengah',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Kluster 1 seluas 3.100 ha (kavling industri 56,31%, RTH 18,71%, jalan–saluran 11,65%)',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Zona Pelabuhan Perikanan; Zona Pariwisata; Zona Pengelolaan Ekosistem Pesisir; Zona Perikanan Tangkap',
      lat: -6.930232,
      lng: 109.964289,
      coordText: '1. Kec. Gringsing (-6.930232, 109.964289); 2. Kec. Banyuputih (-6.921638, 109.941266); 3. Kec. Subah (-6.919813, 109.912063).',
      gmapsQuery: 'Kawasan Industri Terpadu Batang',
      deskripsi: 'Sektor: logam dasar, kimia/farmasi, makanan, tekstil, furnitur, elektronik, otomotif, pergudangan. Logistik: dry port, stasiun, pelabuhan, jalan primer–sekunder. Fasilitas: utilitas, pengolahan air dan limbah, drainase, fasilitas publik, pendidikan, perumahan.',
      subPoints: [
        { name: '2. Kec. Banyuputih', lat: -6.921638, lng: 109.941266, note: 'Kawasan Industri Batang Terpadu' },
        { name: '3. Kec. Subah', lat: -6.919813, lng: 109.912063, note: 'Kawasan Industri Batang Terpadu' }
      ]
    },
    {
      no: '33',
      title: 'Kawasan Industri Wijayakusuma (KIW)',
      provinsi: 'Jawa Tengah',
      lokasi: 'Kec. Tugu, Kec. Semarang Barat, Kec. Semarang Utara, Kota Semarang, Jawa Tengah',
      sektorRaw: 'Kawasan Industri',
      pemrakarsa: 'Pengelola KIW',
      luas: 'Rencana 660 Ha (tiga area pengembangan)',
      nilai: 'Tidak dicantumkan; 116 tenant (88 aktif), 147 plot terjual',
      zonasi: 'Zona Industri; Zona Fasilitas Umum; Zona Perikanan Tangkap; Zona Pariwisata',
      lat: -6.9743028,
      lng: 110.3279139,
      coordText: '-6.9743028, 110.3279139',
      gmapsQuery: 'Kawasan Industri Wijayakusuma Semarang',
      deskripsi: '116 tenant (88 aktif), 147 plot terjual. Jenis industri: garment, gudang dan distribusi, kayu dan furnitur, makanan dan cold storage, plastik, logam, washing dan dyeing, material konstruksi, kimia, komponen listrik.'
    }
  ];

  const profilesData = rawProfiles.map((p) => ({
    ...p,
    sektor: mapSektorToCard(p.sektorRaw)
  }));

  // =========================================================================
  // 4. LOADER DATA KAWASAN / RENCANA ZONASI (LOKAL DATA/ + FALLBACK DRIVE)
  // =========================================================================
  const allAreaJsonFile = 'data/profil_investasi_allarea.json';
  const areaSources = [
    { local: 'data/kaltim_k_pemanfaatanumum.json', driveId: '1K55AmtPLhGk13mwQ-ONIMUpKe4Sw5oJL', name: 'kaltim_k_pemanfaatanumum.json' },
    { local: 'data/kaltim_k_konservasi.json', driveId: '1zw35Ymbbh6jtcl7tOgm_oGV60Di3JwBJ', name: 'kaltim_k_konservasi.json' },
    { local: 'data/kaltim_k_alurlaut.json', driveId: '1Tzyrf1YDqvljPsC2y7OSiJZ7ZGTyiLIS', name: 'kaltim_k_alurlaut.json' },
    { local: 'data/kalbar_k_pemanfaatanumum.json', driveId: '115-5De7vHbEDyJi4M_vzXUqig8uXfyrV', name: 'kalbar_k_pemanfaatanumum.json' },
    { local: 'data/kalbar_k_kkp3k.json', driveId: '1EC5kmETvzCaQH2jebagvVOE5NvS1MzFG', name: 'kalbar_k_kkp3k.json' },
    { local: 'data/kalbar_k_kkp.json', driveId: '10jxgQ2j-_9JF0QN7bPAGztIvGxWtzvSn', name: 'kalbar_k_kkp.json' },
    { local: 'data/kalbar_k_cagaralam.json', driveId: '1TPm3ZksdeQWum-Nb63gREwdhbQ-r8T0g', name: 'kalbar_k_cagaralam.json' },
    { local: 'data/jkt_k_suakamargasatwa.json', driveId: '1rs5-RVaJ_dIvlY0ry4kYY1Q9U-USBiHW', name: 'jkt_k_suakamargasatwa.json' },
    { local: 'data/jkt_k_pemanfaatanumum.json', driveId: '1QAkD-AGPtPD4Uw4ALIk69o4P6_6LgsSm', name: 'jkt_k_pemanfaatanumum.json' },
    { local: 'data/jkt_k_konservasiperairan.json', driveId: '1HohHFTnyg2jcE77j3yMq6rYDFsXEcckZ', name: 'jkt_k_konservasiperairan.json' },
    { local: 'data/jkt_k_hutanlindung.json', driveId: '17M2dVj0BMIfzZABtKCV9z4iuJIXN_19L', name: 'jkt_k_hutanlindung.json' },
    { local: 'data/jkt_k_cagaralam.json', driveId: '1Pw64f361OdQn8Z5xi-1ljwO_9RGDf7bj', name: 'jkt_k_cagaralam.json' },
    { local: 'data/jatim_k_oemanfaatanumum.json', driveId: '1Qm4sJD6HUfE--8zgIjl5zceZmVGCQdaO', name: 'jatim_k_oemanfaatanumum.json' },
    { local: 'data/jatim_k_konservasi.json', driveId: '1KJ2OotlGtYKh3Ua9LoDmq5wpCKn6UalB', name: 'jatim_k_konservasi.json' },
    { local: 'data/jateng_ksnt_ppkt.json', driveId: '181VHOoTgxbN5B2GrtZooMbUF-brX1D_t', name: 'jateng_ksnt_ppkt.json' },
    { local: 'data/jateng_k_pemanfaatanumum.json', driveId: '1nIPQenIBGo4gYG4oiOEog1u9uQWkYLuP', name: 'jateng_k_pemanfaatanumum.json' },
    { local: 'data/jateng_k_konservasi.json', driveId: '1mV-fQDxJxTG9zCG2A5o5zIOBQk4BvNJu', name: 'jateng_k_konservasi.json' },
    { local: 'data/jabar_k_pemanfaatanumum.json', driveId: '1Gr1HgfP8mmuhqpNpnJkjiU3G4m9XTFVx', name: 'jabar_k_pemanfaatanumum.json' },
    { local: 'data/jabar_k_konservasimaritim.json', driveId: '1mz4TX7MLxiYkdKr8TCincYn-85NWW9XD', name: 'jabar_k_konservasimaritim.json' },
    { local: 'data/jabar_k_konservasilainnya.json', driveId: '1nvrwyryxib0I2N2RXwL_tRdXwwSlUwfw', name: 'jabar_k_konservasilainnya.json' },
    { local: 'data/banten_k_pemanfaatanumum.json', driveId: '18KS3qv8W9U152LL8EW6yRhcMcaKwsDzo', name: 'banten_k_pemanfaatanumum.json' },
    { local: 'data/banten_k_konservasimaritim.json', driveId: '1YtZ2dGJsjFrQruDlCURBMp4YIqjh_RZf', name: 'banten_k_konservasimaritim.json' },
    { local: 'data/banten_k_konservasilainnya.json', driveId: '1Lq93rn_nU05ZoeJhpibaQVjTTpuOyLFu', name: 'banten_k_konservasilainnya.json' }
  ];

  let allAreaFeaturesCache = null;

  function extractFeaturesFromJson(json) {
    if (!json) return [];
    if (Array.isArray(json)) {
      return json.flatMap((item) => extractFeaturesFromJson(item));
    }
    if (typeof json !== 'object') return [];
    if (json.type === 'FeatureCollection' && Array.isArray(json.features)) {
      return json.features.filter((f) => f && f.geometry);
    }
    if (json.type === 'Feature' && json.geometry) {
      return [json];
    }
    if (
      ['Point', 'MultiPoint', 'LineString', 'MultiLineString', 'Polygon', 'MultiPolygon', 'GeometryCollection'].includes(
        json.type
      )
    ) {
      return [{ type: 'Feature', properties: {}, geometry: json }];
    }
    if (Array.isArray(json.features)) {
      return json.features.filter((f) => f && f.geometry);
    }
    return [];
  }

  function utmToLngLat(easting, northing, zone = 48, isSouthern = true) {
    const a = 6378137.0;
    const f = 1 / 298.257223563;
    const k0 = 0.9996;
    const e2 = f * (2 - f);
    const e1 = (1 - Math.sqrt(1 - e2)) / (1 + Math.sqrt(1 - e2));
    const ep2 = e2 / (1 - e2);

    const x = easting - 500000.0;
    const y = isSouthern ? northing - 10000000.0 : northing;

    const m = y / k0;
    const mu = m / (a * (1 - e2 / 4 - (3 * e2 * e2) / 64 - (5 * e2 * e2 * e2) / 256));

    const phi1 =
      mu +
      ((3 * e1) / 2 - (27 * Math.pow(e1, 3)) / 32) * Math.sin(2 * mu) +
      ((21 * Math.pow(e1, 2)) / 16 - (55 * Math.pow(e1, 4)) / 32) * Math.sin(4 * mu) +
      ((151 * Math.pow(e1, 3)) / 96) * Math.sin(6 * mu) +
      ((1097 * Math.pow(e1, 4)) / 512) * Math.sin(8 * mu);

    const sinPhi1 = Math.sin(phi1);
    const cosPhi1 = Math.cos(phi1);
    const tanPhi1 = Math.tan(phi1);

    const n1 = a / Math.sqrt(1 - e2 * sinPhi1 * sinPhi1);
    const t1 = tanPhi1 * tanPhi1;
    const c1 = ep2 * cosPhi1 * cosPhi1;
    const r1 = (a * (1 - e2)) / Math.pow(1 - e2 * sinPhi1 * sinPhi1, 1.5);
    const d = x / (n1 * k0);

    const latRad =
      phi1 -
      ((n1 * tanPhi1) / r1) *
        ((d * d) / 2 -
          ((5 + 3 * t1 + 10 * c1 - 4 * c1 * c1 - 9 * ep2) * Math.pow(d, 4)) / 24 +
          ((61 + 90 * t1 + 298 * c1 + 45 * t1 * t1 - 252 * ep2 - 3 * c1 * c1) * Math.pow(d, 6)) / 720);

    const lonOrigin = ((zone - 1) * 6 - 180 + 3) * (Math.PI / 180);
    const lngRad =
      lonOrigin +
      (d -
        ((1 + 2 * t1 + c1) * Math.pow(d, 3)) / 6 +
        ((5 - 2 * c1 + 28 * t1 - 3 * c1 * c1 + 8 * ep2 + 24 * t1 * t1) * Math.pow(d, 5)) / 120) /
        cosPhi1;

    return [
      Number((lngRad * (180 / Math.PI)).toFixed(6)),
      Number((latRad * (180 / Math.PI)).toFixed(6))
    ];
  }

  function guessUtmZone(easting, northing, hintText = '') {
    const s = String(hintText || '').toLowerCase();
    if (s.includes('kalimantan timur') || s.includes('kaltim') || s.includes('50s') || s.includes('50n')) {
      return { zone: 50, isSouthern: northing > 5000000 };
    }
    if (s.includes('kalimantan barat') || s.includes('kalbar') || s.includes('49s') || s.includes('49n')) {
      return { zone: 49, isSouthern: northing > 5000000 };
    }
    if (s.includes('jawa timur') || s.includes('jatim') || s.includes('49s')) {
      return { zone: 49, isSouthern: true };
    }
    if (s.includes('jawa tengah') || s.includes('jateng')) {
      return { zone: 49, isSouthern: true };
    }
    if (easting >= 600000 && northing > 9500000) {
      return { zone: 50, isSouthern: true };
    }
    return { zone: 48, isSouthern: true };
  }

  function normalizeCoordinatePair(pair, hintText = '') {
    if (!Array.isArray(pair) || pair.length < 2) return pair;
    const x = Number(pair[0]);
    const y = Number(pair[1]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return pair;

    if (Math.abs(x) <= 180 && Math.abs(y) <= 90) {
      return pair.slice(0, 2);
    }

    if (Math.abs(x) > 180 && Math.abs(y) > 1000) {
      const { zone, isSouthern } = guessUtmZone(x, y, hintText);
      return utmToLngLat(x, y, zone, isSouthern);
    }

    return pair.slice(0, 2);
  }

  function sanitizeCoordsRecursive(coords, hintText = '') {
    if (!Array.isArray(coords) || coords.length === 0) return coords;
    if (typeof coords[0] === 'number' && typeof coords[1] === 'number') {
      return normalizeCoordinatePair(coords, hintText);
    }
    return coords.map((item) => sanitizeCoordsRecursive(item, hintText));
  }

  function sanitizeGeometry(geometry, hintText = '') {
    if (!geometry || !geometry.type) return null;
    if (geometry.type === 'GeometryCollection' && Array.isArray(geometry.geometries)) {
      const geoms = geometry.geometries.map((g) => sanitizeGeometry(g, hintText)).filter(Boolean);
      return geoms.length ? { type: 'GeometryCollection', geometries: geoms } : null;
    }
    if (!geometry.coordinates) return null;
    return {
      type: geometry.type,
      coordinates: sanitizeCoordsRecursive(geometry.coordinates, hintText)
    };
  }

  function normalizeProvName(raw) {
    const s = String(raw || '').toLowerCase();
    if (s.includes('banten')) return 'Banten';
    if (s.includes('jakarta') || s.includes('jkt') || s.includes('dki')) return 'DKI Jakarta';
    if (s.includes('jawa barat') || s.includes('jabar')) return 'Jawa Barat';
    if (s.includes('jawa tengah') || s.includes('jateng')) return 'Jawa Tengah';
    if (s.includes('jawa timur') || s.includes('jatim')) return 'Jawa Timur';
    if (s.includes('kalimantan barat') || s.includes('kalbar')) return 'Kalimantan Barat';
    if (s.includes('kalimantan timur') || s.includes('kaltim')) return 'Kalimantan Timur';
    return 'Kawasan Umum';
  }

  function extractFirstLonLat(geometry) {
    if (!geometry) return null;
    const stack = [geometry.coordinates || geometry.geometries || []];
    while (stack.length > 0) {
      const cur = stack.pop();
      if (!Array.isArray(cur) || cur.length === 0) continue;
      if (typeof cur[0] === 'number' && typeof cur[1] === 'number') {
        const [lng, lat] = normalizeCoordinatePair(cur);
        if (Number.isFinite(lng) && Number.isFinite(lat) && Math.abs(lng) <= 180 && Math.abs(lat) <= 90) {
          return [lng, lat];
        }
      } else {
        for (let i = cur.length - 1; i >= 0; i--) {
          stack.push(cur[i]);
        }
      }
    }
    return null;
  }

  function detectProvFromFeature(feature, jsonRoot, sourceLabel = '') {
    const props = (feature && feature.properties) || {};
    const candidate = [
      props.provinsi,
      props.PROVINSI,
      props.prov,
      props.PROV,
      props.wadmpr,
      props.WADMPR,
      props.sumber,
      props.file,
      props.layer,
      props.nama_file,
      props.namobj,
      props.NAMOBJ,
      feature && feature.provinsi,
      jsonRoot && (jsonRoot.provinsi || jsonRoot.name),
      sourceLabel
    ]
      .filter(Boolean)
      .join(' ');

    const norm = normalizeProvName(candidate);
    if (norm !== 'Kawasan Umum') return norm;

    const pt = extractFirstLonLat(feature && feature.geometry);
    if (pt) {
      const [lng, lat] = pt;
      if (lng >= 105.0 && lng <= 106.8 && lat >= -7.2 && lat <= -5.7) return 'Banten';
      if (lng >= 106.6 && lng <= 107.0 && lat >= -6.4 && lat <= -5.2) return 'DKI Jakarta';
      if (lng >= 106.3 && lng <= 108.9 && lat >= -7.9 && lat <= -5.8) return 'Jawa Barat';
      if (lng >= 108.5 && lng <= 111.8 && lat >= -8.1 && lat <= -6.3) return 'Jawa Tengah';
      if (lng >= 110.9 && lng <= 114.7 && lat >= -8.9 && lat <= -6.6) return 'Jawa Timur';
      if (lng >= 108.4 && lng <= 114.2 && lat >= -3.2 && lat <= 2.1) return 'Kalimantan Barat';
      if (lng >= 115.2 && lng <= 119.1 && lat >= -2.5 && lat <= 2.6) return 'Kalimantan Timur';
    }
    return 'Kawasan Umum';
  }

  function detectKawasanCategory(feature, jsonRoot, sourceLabel = '') {
    const props = (feature && feature.properties) || {};
    const labelText = [
      props.kawasan,
      props.KAWASAN,
      props.zona,
      props.ZONA,
      props.namobj,
      props.NAMOBJ,
      props.nama,
      props.NAMA,
      props.ket,
      props.KET,
      props.remark,
      props.REMARK,
      props.kategori,
      props.KATEGORI,
      props.jenis,
      props.JENIS,
      props.sumber,
      props.file,
      props.layer,
      props.nama_file,
      feature && feature.kawasan,
      feature && feature.zona,
      feature && feature.sumber,
      jsonRoot && jsonRoot.name,
      sourceLabel
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    if (labelText.includes('ptangkap') || labelText.includes('tangkap')) return 'Perikanan Tangkap';
    if (
      labelText.includes('pbubidaya') ||
      labelText.includes('budidaya') ||
      labelText.includes('garam') ||
      labelText.includes('pergaraman')
    ) {
      return 'Perikanan Budidaya & Garam';
    }
    if (labelText.includes('pariwisata') || labelText.includes('wisata')) return 'Pariwisata';
    if (labelText.includes('industri')) return 'Kawasan Industri';
    if (
      labelText.includes('pelabuhan') ||
      labelText.includes('pelabuhanikan') ||
      labelText.includes('pelabuhanlaut') ||
      labelText.includes('alurlaut')
    ) {
      return 'Pelabuhan';
    }
    if (
      labelText.includes('konservasi') ||
      labelText.includes('mangrove') ||
      labelText.includes('taman') ||
      labelText.includes('cagar') ||
      labelText.includes('lindung') ||
      labelText.includes('suaka') ||
      labelText.includes('kkp') ||
      labelText.includes('ksn')
    ) {
      return 'Konservasi & Pesisir';
    }
    if (
      labelText.includes('energi') ||
      labelText.includes('pertambangan') ||
      labelText.includes('minyak') ||
      labelText.includes('gas') ||
      labelText.includes('batubara') ||
      labelText.includes('pipa')
    ) {
      return 'Energi & Pertambangan';
    }
    return 'Kawasan Lainnya';
  }

  function simplifyRing(ring, step = 3) {
    if (!Array.isArray(ring) || ring.length <= 16) return ring;
    const out = [];
    for (let i = 0; i < ring.length; i += step) {
      out.push(ring[i]);
    }
    const first = ring[0];
    const last = ring[ring.length - 1];
    if (first && last && first[0] === last[0] && first[1] === last[1]) {
      if (out.length === 0 || out[0][0] !== first[0] || out[0][1] !== first[1]) {
        out.unshift(first);
      }
      const prev = out[out.length - 1];
      if (!prev || prev[0] !== last[0] || prev[1] !== last[1]) {
        out.push(last);
      }
      return out.length >= 4 ? out : ring;
    }
    const prev = out[out.length - 1];
    if (last && (!prev || prev[0] !== last[0] || prev[1] !== last[1])) {
      out.push(last);
    }
    return out.length >= 2 ? out : ring;
  }

  function simplifyCoords(coords, step = 3) {
    if (!Array.isArray(coords) || coords.length === 0) return coords;
    if (typeof coords[0] === 'number') return coords;
    if (typeof coords[0][0] === 'number') {
      return simplifyRing(coords, step);
    }
    return coords.map((ring) => simplifyCoords(ring, step));
  }

  function lightenFeaturesForFastRender(features, step = 3, maxFeatures = 2500) {
    const sliced = features
      .slice(0, maxFeatures)
      .map((f) => {
        if (!f || !f.geometry) return null;
        const cleanGeom = sanitizeGeometry(f.geometry);
        if (!cleanGeom || !cleanGeom.coordinates) return null;
        return {
          type: 'Feature',
          properties: {},
          geometry: {
            type: cleanGeom.type,
            coordinates: simplifyCoords(cleanGeom.coordinates, step)
          }
        };
      })
      .filter(Boolean);
    return { type: 'FeatureCollection', features: sliced };
  }

  async function tryFetchJsonFromUrls(urls) {
    for (const url of urls) {
      if (!url) continue;
      try {
        const res = await fetch(url, { cache: 'default' });
        if (!res.ok) continue;
        const text = await res.text();
        const trimmed = text.trim();
        if (!trimmed.startsWith('{') && !trimmed.startsWith('[')) continue;
        return JSON.parse(trimmed);
      } catch (_err) {
        // Coba URL kandidat berikutnya
      }
    }
    return null;
  }

  async function fetchAllAreaFeatures() {
    if (allAreaFeaturesCache) return allAreaFeaturesCache;

    const buildNormalizedEntries = (rawList, jsonRoot, label) =>
      rawList
        .map((f) => {
          const prov = detectProvFromFeature(f, jsonRoot, label);
          const category = detectKawasanCategory(f, jsonRoot, label);
          const cleanGeom = sanitizeGeometry(f.geometry, `${prov} ${label}`);
          if (!cleanGeom) return null;
          return {
            prov,
            category,
            color: kawasanCategoryColors[category] || '#0284c7',
            feature: {
              type: 'Feature',
              properties: f.properties || {},
              geometry: cleanGeom
            }
          };
        })
        .filter(Boolean);

    try {
      const res = await fetch(allAreaJsonFile, { cache: 'no-cache' });
      if (res.ok) {
        const json = await res.json();
        const rawList = extractFeaturesFromJson(json);
        if (rawList.length > 0) {
          allAreaFeaturesCache = buildNormalizedEntries(rawList, json, allAreaJsonFile);
          return allAreaFeaturesCache;
        }
      }
    } catch (_err) {
      // Lanjut ke pemuatan per file kawasan (lokal / Google Drive)
    }

    const collected = [];
    await Promise.all(
      areaSources.map(async (src) => {
        const candidateUrls = [
          src.local,
          src.driveId ? `https://drive.usercontent.google.com/download?id=${src.driveId}&export=download&confirm=t` : null,
          src.driveId ? `https://drive.google.com/uc?export=download&id=${src.driveId}` : null
        ];
        const json = await tryFetchJsonFromUrls(candidateUrls);
        if (!json) return;
        const feats = extractFeaturesFromJson(json);
        collected.push(...buildNormalizedEntries(feats, json, src.name));
      })
    );

    allAreaFeaturesCache = collected;
    return allAreaFeaturesCache;
  }

  // =========================================================================
  // 5. ISI DROPDOWN LOKASI DI FORMULIR (#fProfil)
  // =========================================================================
  const fProfilSelect = document.getElementById('fProfil');
  if (fProfilSelect) {
    profilesData.forEach((item) => {
      const opt = document.createElement('option');
      opt.value = `[Profil ${item.no} - ${item.provinsi}] ${item.title}`;
      opt.textContent = `[${item.no}] ${item.title} (${item.provinsi})`;
      fProfilSelect.appendChild(opt);
    });
  }

  // =========================================================================
  // 6. NAVIGASI BERANDA (#homeView) & HALAMAN SEKTOR (#sectorPageView)
  // =========================================================================
  const homeView = document.getElementById('homeView');
  const sectorPageView = document.getElementById('sectorPageView');
  const btnBackHome = document.getElementById('btnBackHome');
  const brandHomeLink = document.querySelector('.brand-box');
  const sectorCards = document.querySelectorAll('.sector-min-card');
  const switcherPillsContainer = document.getElementById('sectorSwitcherPills');
  const sectorPageTitle = document.getElementById('sectorPageTitle');
  const sectorPageDesc = document.getElementById('sectorPageDesc');
  const sectorPageCount = document.getElementById('sectorPageCount');
  const sectorPageSearch = document.getElementById('sectorPageSearch');
  const sectorSimpleList = document.getElementById('sectorSimpleList');

  let activeSectorName = null;
  let ovMap = null;

  if (switcherPillsContainer) {
    const sectorNames = Object.keys(sectorMeta);
    switcherPillsContainer.innerHTML = sectorNames
      .map((sec) => `<button type="button" data-sector="${escapeHtml(sec)}">${escapeHtml(sec)}</button>`)
      .join('');
    switcherPillsContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => openSectorPage(btn.dataset.sector));
    });
  }

  function renderSimpleSectorList() {
    if (!activeSectorName || !sectorSimpleList) return;
    const kw = (sectorPageSearch ? sectorPageSearch.value : '').toLowerCase().trim();

    const filtered = profilesData.filter((item) => {
      const matchSec = item.sektor === activeSectorName;
      const hay = `${item.no} ${item.title} ${item.sektorRaw} ${item.provinsi} ${item.lokasi} ${item.pemrakarsa}`.toLowerCase();
      return matchSec && (!kw || hay.includes(kw));
    });

    if (sectorPageCount) {
      sectorPageCount.textContent = `Menampilkan ${filtered.length} profil lokasi pada sektor ${activeSectorName}`;
    }

    if (filtered.length === 0) {
      sectorSimpleList.innerHTML = `<p style="color:#64748b;padding:18px 0;">Tidak ditemukan lokasi atau provinsi yang sesuai di sektor ini.</p>`;
      return;
    }

    sectorSimpleList.innerHTML = filtered
      .map(
        (item) => `
      <button type="button" class="simple-name-row" data-no="${escapeHtml(item.no)}">
        <div class="sn-left">
          <span class="sn-badge">PROFIL ${escapeHtml(item.no)}</span>
          <div>
            <span class="sn-title">${escapeHtml(item.title)}</span>
            <span class="sn-sub">${escapeHtml(item.pemrakarsa)} &bull; ${escapeHtml(item.sektorRaw)}</span>
          </div>
        </div>
        <div class="sn-right">
          <span class="sn-prov">${escapeHtml(item.provinsi)}</span>
          <span class="sn-cta">Buka Katalog &rarr;</span>
        </div>
      </button>
    `
      )
      .join('');

    sectorSimpleList.querySelectorAll('.simple-name-row').forEach((row) => {
      row.addEventListener('click', () => openDetailModal(row.dataset.no));
    });
  }

  function openSectorPage(sectorName, updateHash = true) {
    if (!sectorMeta[sectorName]) return;
    activeSectorName = sectorName;

    if (homeView) homeView.style.display = 'none';
    if (sectorPageView) sectorPageView.style.display = 'block';

    const bannerEl = document.getElementById('sectorPageBanner');
    if (bannerEl) {
      bannerEl.classList.remove(
        'banner-theme-sky',
        'banner-theme-coral',
        'banner-theme-emerald',
        'banner-theme-amber',
        'banner-theme-violet'
      );
      if (sectorMeta[sectorName].themeClass) {
        bannerEl.classList.add(sectorMeta[sectorName].themeClass);
      }
      if (sectorMeta[sectorName].bannerImg) {
        bannerEl.style.setProperty('--sector-banner-img', `url('${sectorMeta[sectorName].bannerImg}')`);
      } else {
        bannerEl.style.removeProperty('--sector-banner-img');
      }
    }

    if (sectorPageTitle) sectorPageTitle.textContent = `Sektor ${sectorName}`;
    if (sectorPageDesc) sectorPageDesc.textContent = sectorMeta[sectorName].desc;
    if (sectorPageSearch) sectorPageSearch.value = '';

    if (switcherPillsContainer) {
      switcherPillsContainer.querySelectorAll('button').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.sector === sectorName);
      });
    }

    renderSimpleSectorList();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (updateHash) {
      history.replaceState(null, '', `#sektor=${encodeURIComponent(sectorName)}`);
    }
  }

  function showHomeView(targetHash = '') {
    activeSectorName = null;
    if (sectorPageView) sectorPageView.style.display = 'none';
    if (homeView) homeView.style.display = 'block';

    if (ovMap) {
      setTimeout(() => ovMap.invalidateSize(), 150);
    }

    if (targetHash && targetHash.startsWith('#') && !targetHash.startsWith('#sektor=')) {
      const targetEl = document.querySelector(targetHash);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', window.location.pathname);
  }

  sectorCards.forEach((card) => {
    card.addEventListener('click', () => {
      const sec = card.dataset.sector || card.dataset.sektor;
      if (sec) openSectorPage(sec);
    });
  });

  if (btnBackHome) {
    btnBackHome.addEventListener('click', () => showHomeView('#sektor'));
  }

  if (brandHomeLink) {
    brandHomeLink.addEventListener('click', (e) => {
      e.preventDefault();
      showHomeView('#beranda');
    });
  }

  document.querySelectorAll('#mainNav a[data-nav="home"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (sectorPageView && sectorPageView.style.display !== 'none') {
        e.preventDefault();
        showHomeView(link.getAttribute('href'));
      }
    });
  });

  if (sectorPageSearch) {
    sectorPageSearch.addEventListener('input', renderSimpleSectorList);
  }

  // =========================================================================
  // 7. MODAL DETAIL KATALOG + PETA MINI + OVERLAY KAWASAN RZ
  // =========================================================================
  const detailModal = document.getElementById('detailModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalRzStatusPill = document.getElementById('modalRzStatusPill');
  let modalMap = null;
  let modalMarkersLayer = null;
  let modalRzLayer = null;
  let modalOpenToken = 0;

  function openDetailModal(no) {
    const item = profilesData.find((p) => p.no === no);
    if (!item || !detailModal) return;

    const currentToken = ++modalOpenToken;
    const valid = hasValidCoord(item);
    const center = valid ? [item.lat, item.lng] : [-2.5, 111.0];
    const zoom = valid ? 13 : 5;

    const bannerImg = document.getElementById('modalImg');
    const fbUrl = fallbackImages[item.sektor] || fallbackImages['Wisata Bahari'];
    if (bannerImg) {
      bannerImg.onerror = function onImgError() {
        this.onerror = null;
        this.src = fbUrl;
      };
      bannerImg.src = item.image || sectorImages[item.sektor] || fbUrl;
    }

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val || '-';
    };

    setText('modalBadge', `PROFIL ${item.no} • PROVINSI ${item.provinsi.toUpperCase()}`);
    setText('modalTitle', item.title);
    setText('modalSubtitle', item.lokasi);
    setText('mPemrakarsa', item.pemrakarsa);
    setText('mSektor', item.sektorRaw);
    setText('mLuas', item.luas);
    setText('mNilai', item.nilai);
    setText('mZonasi', item.zonasi);
    setText('mKoordinat', item.coordText);
    setText('mDeskripsi', item.deskripsi);
    setText(
      'modalMapNote',
      valid
        ? `Koordinat acuan: ${item.coordText}. Zonasi tercatat: ${item.zonasi}.`
        : `Koordinat titik belum tersedia di dokumen (${item.coordText}). Peta menampilkan cakupan kawasan.`
    );

    const gmapsLink = document.getElementById('btnModalGmaps');
    if (gmapsLink) {
      gmapsLink.href = valid
        ? `https://www.google.com/maps?q=${item.lat},${item.lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            item.gmapsQuery || `${item.title} ${item.provinsi}`
          )}`;
      gmapsLink.textContent = valid ? 'Buka di Google Maps' : 'Cari di Google Maps';
    }

    const btnModalAjukan = document.getElementById('btnModalAjukan');
    if (btnModalAjukan) {
      btnModalAjukan.onclick = () => {
        closeDetailModal();
        showHomeView('#minat');
        if (fProfilSelect) {
          fProfilSelect.value = `[Profil ${item.no} - ${item.provinsi}] ${item.title}`;
        }
      };
    }

    detailModal.classList.add('open');
    detailModal.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      if (currentToken !== modalOpenToken || typeof L === 'undefined') return;

      if (!modalMap) {
        modalMap = L.map('modalMiniMap', {
          center,
          zoom,
          preferCanvas: true
        });

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Satelit (Esri World Imagery) | LPRL Serang',
          maxZoom: 18
        }).addTo(modalMap);

        modalRzLayer = L.layerGroup().addTo(modalMap);
        modalMarkersLayer = L.layerGroup().addTo(modalMap);
      }

      modalMap.invalidateSize();
      modalMap.setView(center, zoom);
      modalRzLayer.clearLayers();
      modalMarkersLayer.clearLayers();

      if (modalRzStatusPill) {
        modalRzStatusPill.textContent = 'Memuat overlay RZ...';
      }

      fetchAllAreaFeatures().then((allFeats) => {
        if (currentToken !== modalOpenToken) return;
        modalRzLayer.clearLayers();
        const matched = allFeats.filter((f) => f.prov === item.provinsi);
        if (modalRzStatusPill) {
          modalRzStatusPill.textContent =
            matched.length > 0 ? `${matched.length} Fitur ${item.provinsi}` : 'Fitur Tidak Ditemukan';
        }
        const byCat = new Map();
        matched.forEach((entry) => {
          if (!byCat.has(entry.category)) {
            byCat.set(entry.category, { color: entry.color, features: [] });
          }
          byCat.get(entry.category).features.push(entry.feature);
        });
        byCat.forEach(({ color, features }) => {
          const lightGeo = lightenFeaturesForFastRender(features, 3, 500);
          L.geoJSON(lightGeo, {
            interactive: false,
            style: {
              color,
              weight: 1.4,
              fillColor: color,
              fillOpacity: 0.2
            }
          }).addTo(modalRzLayer);
        });
      });

      if (valid) {
        L.marker([item.lat, item.lng])
          .addTo(modalMarkersLayer)
          .bindPopup(
            `<strong>[${escapeHtml(item.no)}] ${escapeHtml(item.title)}</strong><br>${escapeHtml(item.coordText)}`
          )
          .openPopup();
      }

      if (Array.isArray(item.subPoints)) {
        item.subPoints.forEach((sp) => {
          if (typeof sp.lat !== 'number' || typeof sp.lng !== 'number') return;
          L.circleMarker([sp.lat, sp.lng], {
            radius: 6,
            color: '#fff',
            weight: 2,
            fillColor: '#0284c7',
            fillOpacity: 0.92
          })
            .addTo(modalMarkersLayer)
            .bindPopup(
              `<strong>${escapeHtml(sp.name)}</strong><br>Koordinat: ${escapeHtml(sp.lat)}, ${escapeHtml(
                sp.lng
              )}<br><small>${escapeHtml(sp.note || '')}</small>`
            );
        });
      }
    }, 200);
  }

  function closeDetailModal() {
    if (!detailModal) return;
    modalOpenToken++;
    detailModal.classList.remove('open');
    detailModal.setAttribute('aria-hidden', 'true');
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeDetailModal);
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeDetailModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetailModal();
  });

  // =========================================================================
  // 8. PETA SEBARAN UTAMA: FILTER PROVINSI + KONTROL LAYER + DAFTAR TITIK
  // =========================================================================
  const overviewMapEl = document.getElementById('overviewMap');
  const mapProvBtns = document.querySelectorAll('.map-prov-btn');
  const mapIndexList = document.getElementById('mapIndexList');
  const mapLegendTitle = document.getElementById('mapLegendTitle');
  const rzLayerStatus = document.getElementById('rzLayerStatus');

  if (overviewMapEl && typeof L !== 'undefined') {
    ovMap = L.map('overviewMap', {
      center: [-3.5, 111.5],
      zoom: 5,
      preferCanvas: true
    });

    const satLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Satelit &copy; Esri, Maxar, Earthstar Geographics | LPRL Serang', maxZoom: 18 }
    );

    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors | LPRL Serang',
      maxZoom: 19
    });

    satLayer.addTo(ovMap);

    let currentProvFilter = 'all';
    const categoryGroupMap = new Map();
    const markersLayer = L.layerGroup().addTo(ovMap);
    let markerRefs = {};

    const controlBox = L.control({ position: 'topright' });
    controlBox.onAdd = () => {
      const div = L.DomUtil.create('div', 'map-floating-panel');
      div.innerHTML = `
        <div class="modal-panel-topbar" style="margin-bottom:8px;">
          <span class="modal-panel-title">Layer Kawasan &amp; Basemap</span>
          <button type="button" class="modal-panel-toggle" id="btnToggleZonePanel">Hide</button>
        </div>
        <div class="modal-panel-body" id="ovZonePanelBody">
          <div class="map-basemap-box">
            <label><input type="radio" name="ovBasemap" value="sat" checked> Citra Satelit (Esri)</label>
            <label><input type="radio" name="ovBasemap" value="osm"> Peta Jalan (OSM)</label>
          </div>
          <div class="zone-bulk-actions">
            <button type="button" class="zone-bulk-btn" id="btnZoneAll">On Semua</button>
            <button type="button" class="zone-bulk-btn" id="btnZoneNone">Off Semua</button>
          </div>
          <div class="zone-checklist" id="ovZoneChecklist">
            <small style="color:#64748b;">Memuat daftar kawasan...</small>
          </div>
        </div>
      `;
      L.DomEvent.disableClickPropagation(div);
      L.DomEvent.disableScrollPropagation(div);
      return div;
    };
    controlBox.addTo(ovMap);

    const floatingLegend = L.control({ position: 'bottomleft' });
    floatingLegend.onAdd = () => {
      const div = L.DomUtil.create('div', 'map-floating-legend');
      div.innerHTML = `
        <div class="modal-panel-topbar">
          <span class="map-floating-legend-title" style="margin-bottom:0;">Keterangan Kawasan</span>
          <button type="button" class="modal-panel-toggle" id="btnToggleLegendPanel">Hide</button>
        </div>
        <div class="modal-panel-body map-floating-legend-list" id="ovFloatingLegendList"></div>
      `;
      L.DomEvent.disableClickPropagation(div);
      return div;
    };
    floatingLegend.addTo(ovMap);

    const btnToggleZonePanel = document.getElementById('btnToggleZonePanel');
    const ovZonePanelBody = document.getElementById('ovZonePanelBody');
    if (btnToggleZonePanel && ovZonePanelBody) {
      btnToggleZonePanel.addEventListener('click', () => {
        const hidden = ovZonePanelBody.style.display === 'none';
        ovZonePanelBody.style.display = hidden ? 'block' : 'none';
        btnToggleZonePanel.textContent = hidden ? 'Hide' : 'Show';
      });
    }

    const btnToggleLegendPanel = document.getElementById('btnToggleLegendPanel');
    const ovFloatingLegendList = document.getElementById('ovFloatingLegendList');
    if (btnToggleLegendPanel && ovFloatingLegendList) {
      btnToggleLegendPanel.addEventListener('click', () => {
        const hidden = ovFloatingLegendList.style.display === 'none';
        ovFloatingLegendList.style.display = hidden ? 'flex' : 'none';
        btnToggleLegendPanel.textContent = hidden ? 'Hide' : 'Show';
      });
    }

    document.querySelectorAll('input[name="ovBasemap"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        if (e.target.value === 'osm') {
          if (ovMap.hasLayer(satLayer)) ovMap.removeLayer(satLayer);
          osmLayer.addTo(ovMap);
        } else {
          if (ovMap.hasLayer(osmLayer)) ovMap.removeLayer(osmLayer);
          satLayer.addTo(ovMap);
        }
      });
    });

    function renderKeteranganLegend() {
      if (!ovFloatingLegendList) return;
      ovFloatingLegendList.innerHTML = Object.entries(kawasanCategoryColors)
        .map(
          ([cat, col]) => `
        <div class="map-floating-legend-row">
          <span class="zone-swatch" style="background:${escapeHtml(col)};"></span>
          <span>${escapeHtml(cat)}</span>
        </div>
      `
        )
        .join('');
    }

    function getAvailableCategoriesForCurrentProv() {
      const result = [];
      categoryGroupMap.forEach((group) => {
        if (currentProvFilter === 'all') {
          let total = 0;
          group.buckets.forEach((b) => {
            total += b.features.length;
          });
          if (total > 0) result.push(group);
        } else {
          const b = group.buckets.get(currentProvFilter);
          if (b && b.features.length > 0) result.push(group);
        }
      });
      return result.sort((a, b) => a.category.localeCompare(b.category, 'id'));
    }

    function ensureBucketLayerBuilt(group, bucket) {
      if (bucket.builtLayer) return bucket.builtLayer;
      const lightGeo = lightenFeaturesForFastRender(bucket.features, 3, 2500);
      bucket.builtLayer = L.geoJSON(lightGeo, {
        interactive: false,
        style: {
          color: group.color,
          weight: 1.5,
          fillColor: group.color,
          fillOpacity: 0.24
        }
      });
      return bucket.builtLayer;
    }

    function syncKawasanLayers() {
      categoryGroupMap.forEach((group) => {
        group.buckets.forEach((bucket, provName) => {
          const matchesProv = currentProvFilter === 'all' || provName === currentProvFilter;
          const shouldShow = matchesProv && group.checked && bucket.features.length > 0;
          if (shouldShow) {
            const layer = ensureBucketLayerBuilt(group, bucket);
            if (!ovMap.hasLayer(layer)) layer.addTo(ovMap);
          } else if (bucket.builtLayer && ovMap.hasLayer(bucket.builtLayer)) {
            ovMap.removeLayer(bucket.builtLayer);
          }
        });
      });
    }

    function renderKawasanChecklist() {
      const checklistEl = document.getElementById('ovZoneChecklist');
      if (!checklistEl) return;

      const cats = getAvailableCategoriesForCurrentProv();
      if (cats.length === 0) {
        checklistEl.innerHTML = `<small style="color:#64748b;">Tidak ada data kawasan pada provinsi ini.</small>`;
        syncKawasanLayers();
        return;
      }

      checklistEl.innerHTML = cats
        .map(
          (group) => `
        <label class="zone-check-item">
          <input type="checkbox" class="ov-cat-cb" data-cat="${encodeURIComponent(group.category)}" ${
            group.checked ? 'checked' : ''
          }>
          <span class="zone-swatch" style="background:${escapeHtml(group.color)};"></span>
          <span>${escapeHtml(group.category)}</span>
        </label>
      `
        )
        .join('');

      checklistEl.querySelectorAll('.ov-cat-cb').forEach((cb) => {
        cb.addEventListener('change', () => {
          const cat = decodeURIComponent(cb.dataset.cat);
          const group = categoryGroupMap.get(cat);
          if (!group) return;
          group.checked = cb.checked;
          syncKawasanLayers();
        });
      });

      syncKawasanLayers();
    }

    renderKeteranganLegend();

    fetchAllAreaFeatures().then((allFeats) => {
      if (rzLayerStatus) {
        rzLayerStatus.textContent =
          allFeats.length > 0
            ? `${allFeats.length} fitur kawasan termuat. Pilih provinsi, lalu ceklis kawasan di panel kanan atas.`
            : 'Data kawasan belum termuat (pastikan file Drive publik atau tersedia di folder data/).';
      }

      allFeats.forEach(({ prov, category, color, feature }) => {
        if (!categoryGroupMap.has(category)) {
          categoryGroupMap.set(category, {
            category,
            color,
            checked: false,
            buckets: new Map()
          });
        }
        const group = categoryGroupMap.get(category);
        if (!group.buckets.has(prov)) {
          group.buckets.set(prov, { features: [], builtLayer: null });
        }
        group.buckets.get(prov).features.push(feature);
      });

      const btnAll = document.getElementById('btnZoneAll');
      const btnNone = document.getElementById('btnZoneNone');

      if (btnAll) {
        btnAll.addEventListener('click', () => {
          getAvailableCategoriesForCurrentProv().forEach((group) => {
            group.checked = true;
          });
          renderKawasanChecklist();
        });
      }

      if (btnNone) {
        btnNone.addEventListener('click', () => {
          getAvailableCategoriesForCurrentProv().forEach((group) => {
            group.checked = false;
          });
          renderKawasanChecklist();
        });
      }

      renderKawasanChecklist();
    });

    function updateOverviewMap(provFilter) {
      currentProvFilter = provFilter;
      markersLayer.clearLayers();
      markerRefs = {};

      const subset =
        provFilter === 'all' ? profilesData : profilesData.filter((p) => p.provinsi === provFilter);

      if (mapLegendTitle) {
        mapLegendTitle.textContent =
          provFilter === 'all'
            ? `Daftar Titik Lokasi (${subset.length} Profil)`
            : `Titik Lokasi Provinsi ${provFilter} (${subset.length} Profil)`;
      }

      const bounds = [];

      subset.forEach((item) => {
        const col = sectorColors[item.sektor] || '#0284c7';

        if (hasValidCoord(item)) {
          const icon = L.divIcon({
            className: 'ov-pin',
            html: `<div style="background:${col};color:#fff;font-weight:800;font-size:10px;min-width:26px;height:26px;padding:0 4px;border-radius:999px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.45);">${escapeHtml(
              item.no
            )}</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
          });

          const marker = L.marker([item.lat, item.lng], { icon }).addTo(markersLayer);
          marker.bindPopup(`
            <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:220px;">
              <span style="background:${col};color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:4px;">PROFIL ${escapeHtml(
                item.no
              )} • ${escapeHtml(item.provinsi)}</span>
              <h4 style="margin:6px 0 4px;color:#0369a1;font-size:13.5px;">${escapeHtml(item.title)}</h4>
              <p style="margin:0 0 8px;font-size:11.5px;color:#475569;">${escapeHtml(item.coordText)}</p>
              <button type="button" class="popup-detail-btn" data-no="${escapeHtml(
                item.no
              )}" style="width:100%;background:#0284c7;color:#fff;border:none;padding:7px;border-radius:6px;font-weight:700;font-size:11.5px;cursor:pointer;">Buka Katalog Lengkap</button>
            </div>
          `);

          marker.on('popupopen', (e) => {
            const popupNode = e.popup.getElement();
            if (!popupNode) return;
            const btn = popupNode.querySelector('.popup-detail-btn');
            if (btn) {
              btn.onclick = () => openDetailModal(btn.dataset.no);
            }
          });

          markerRefs[item.no] = marker;
          bounds.push([item.lat, item.lng]);
        }

        if (Array.isArray(item.subPoints)) {
          item.subPoints.forEach((sp) => {
            if (typeof sp.lat !== 'number' || typeof sp.lng !== 'number') return;
            L.circleMarker([sp.lat, sp.lng], {
              radius: 7,
              color: '#ffffff',
              weight: 2,
              fillColor: col,
              fillOpacity: 0.95
            })
              .bindPopup(
                `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:210px;">
                  <span style="background:${col};color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:4px;">SUB-TITIK ${escapeHtml(
                    item.no
                  )} • ${escapeHtml(item.provinsi)}</span>
                  <h4 style="margin:6px 0 3px;color:#0369a1;font-size:13px;">${escapeHtml(sp.name)}</h4>
                  <p style="margin:0 0 6px;font-size:11.5px;color:#334155;">Koordinat: ${escapeHtml(
                    sp.lat
                  )}, ${escapeHtml(sp.lng)}<br><span style="color:#64748b;">Profil: ${escapeHtml(
                  sp.note || item.title
                )}</span></p>
                  <button type="button" class="popup-detail-btn" data-no="${escapeHtml(
                    item.no
                  )}" style="width:100%;background:#0284c7;color:#fff;border:none;padding:6px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">Buka Katalog Profil ${escapeHtml(
                  item.no
                )}</button>
                </div>`
              )
              .on('popupopen', (e) => {
                const btn = e.popup.getElement()?.querySelector('.popup-detail-btn');
                if (btn) btn.onclick = () => openDetailModal(btn.dataset.no);
              })
              .addTo(markersLayer);
            bounds.push([sp.lat, sp.lng]);
          });
        }
      });

      if (provFilter === 'all') {
        ovMap.setView([-3.5, 111.5], 5);
      } else if (provBounds[provFilter]) {
        ovMap.fitBounds(provBounds[provFilter], { padding: [30, 30], maxZoom: 10 });
      } else if (bounds.length > 0) {
        ovMap.fitBounds(bounds, { padding: [45, 45], maxZoom: 10 });
      }

      renderKawasanChecklist();

      if (mapIndexList) {
        const indexRows = [];
        subset.forEach((item) => {
          const col = sectorColors[item.sektor] || '#0284c7';
          const coordInfo = hasValidCoord(item)
            ? `${escapeHtml(item.sektorRaw)} &bull; ${escapeHtml(item.lat)}, ${escapeHtml(item.lng)}`
            : `${escapeHtml(item.sektorRaw)} &bull; Koordinat belum tersedia`;

          indexRows.push(`
            <button type="button" class="map-index-item" data-no="${escapeHtml(item.no)}">
              <span class="idx-pin" style="background:${col};">${escapeHtml(item.no)}</span>
              <span class="idx-text">
                <strong>${escapeHtml(item.title)}</strong>
                <span>${escapeHtml(item.provinsi)} &bull; ${coordInfo}</span>
              </span>
            </button>
          `);

          if (Array.isArray(item.subPoints)) {
            item.subPoints.forEach((sp) => {
              if (typeof sp.lat !== 'number' || typeof sp.lng !== 'number') return;
              indexRows.push(`
                <button type="button" class="map-index-item sub-index-item" data-no="${escapeHtml(
                  item.no
                )}" data-lat="${escapeHtml(sp.lat)}" data-lng="${escapeHtml(
                sp.lng
              )}" data-subname="${escapeHtml(sp.name)}">
                  <span class="idx-pin" style="background:${col};opacity:0.85;">${escapeHtml(item.no)}</span>
                  <span class="idx-text">
                    <strong>${escapeHtml(sp.name)}</strong>
                    <span>${escapeHtml(item.provinsi)} &bull; ${escapeHtml(sp.lat)}, ${escapeHtml(sp.lng)}</span>
                  </span>
                </button>
              `);
            });
          }
        });

        mapIndexList.innerHTML = indexRows.join('');

        mapIndexList.querySelectorAll('.map-index-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            const no = btn.dataset.no;
            const subLat = parseFloat(btn.dataset.lat);
            const subLng = parseFloat(btn.dataset.lng);
            if (!Number.isNaN(subLat) && !Number.isNaN(subLng)) {
              const col = sectorColors[profilesData.find((p) => p.no === no)?.sektor] || '#0284c7';
              ovMap.setView([subLat, subLng], 12);
              L.popup()
                .setLatLng([subLat, subLng])
                .setContent(
                  `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:200px;">
                    <span style="background:${col};color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:4px;">SUB-TITIK ${escapeHtml(
                      no
                    )}</span>
                    <h4 style="margin:6px 0 3px;color:#0369a1;font-size:13px;">${escapeHtml(
                      btn.dataset.subname
                    )}</h4>
                    <p style="margin:0 0 6px;font-size:11.5px;color:#334155;">Koordinat: ${escapeHtml(
                      subLat
                    )}, ${escapeHtml(subLng)}</p>
                    <button type="button" class="popup-detail-btn" data-no="${escapeHtml(
                      no
                    )}" style="width:100%;background:#0284c7;color:#fff;border:none;padding:6px;border-radius:6px;font-weight:700;font-size:11px;cursor:pointer;">Buka Katalog Profil ${escapeHtml(
                    no
                  )}</button>
                  </div>`
                )
                .openOn(ovMap);
              setTimeout(() => {
                document.querySelectorAll('.leaflet-popup .popup-detail-btn').forEach((b) => {
                  b.onclick = () => openDetailModal(b.dataset.no);
                });
              }, 30);
              return;
            }
            const m = markerRefs[no];
            if (m) {
              ovMap.setView(m.getLatLng(), 11);
              m.openPopup();
            } else {
              openDetailModal(no);
            }
          });
        });
      }

      setTimeout(() => ovMap.invalidateSize(), 100);
    }

    mapProvBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        mapProvBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        updateOverviewMap(btn.dataset.prov);
      });
    });

    updateOverviewMap('all');
  }

  // =========================================================================
  // 9. SLIDER ALUR PENERBITAN KKPRL (TAHAP 1–7)
  // =========================================================================
  const alurTrack = document.getElementById('alurStepsTrack');
  const alurViewport = document.getElementById('alurCarouselViewport');
  const alurPrevBtn = document.getElementById('alurPrevBtn');
  const alurNextBtn = document.getElementById('alurNextBtn');
  const alurCounter = document.getElementById('alurStepCounter');
  const alurDotsBar = document.getElementById('alurDotsBar');

  if (alurTrack) {
    const cards = Array.from(alurTrack.querySelectorAll('.alur-step-item'));
    const totalCards = cards.length;
    let alurIndex = 0;

    function getVisibleCount() {
      const w = window.innerWidth;
      if (w <= 720) return 1;
      if (w <= 1200) return 3;
      return 4;
    }

    function getMaxIndex() {
      return Math.max(0, totalCards - 1);
    }

    function updateAlurSlider() {
      const visible = getVisibleCount();
      const maxIdx = getMaxIndex();
      alurIndex = Math.min(Math.max(0, alurIndex), maxIdx);

      const gap = parseFloat(getComputedStyle(alurTrack).gap) || 16;
      const viewportWidth = alurViewport
        ? alurViewport.clientWidth
        : alurTrack.parentElement?.clientWidth || 0;
      const cardWidth = viewportWidth > 0 ? (viewportWidth - gap * (visible - 1)) / visible : 0;

      cards.forEach((card) => {
        if (cardWidth > 0) {
          card.style.flex = `0 0 ${cardWidth}px`;
          card.style.width = `${cardWidth}px`;
        }
      });

      const stepWidth = cardWidth > 0 ? cardWidth + gap : (cards[0]?.getBoundingClientRect().width || 0) + gap;
      const totalTrackWidth = totalCards * stepWidth - gap;
      const maxOffset = Math.max(0, totalTrackWidth - viewportWidth);
      const offset = Math.min(alurIndex * stepWidth, maxOffset);
      alurTrack.style.transform = `translate3d(-${offset}px, 0, 0)`;

      cards.forEach((card, idx) => {
        const isActive = idx === alurIndex;
        card.classList.toggle('highlight-step', isActive);
        card.classList.toggle('is-active-step', isActive);

        const pill = card.querySelector('.alur-num-pill');
        if (pill) {
          pill.classList.toggle('light', isActive);
        }
      });

      if (alurPrevBtn) alurPrevBtn.disabled = alurIndex <= 0;
      if (alurNextBtn) alurNextBtn.disabled = alurIndex >= maxIdx;

      if (alurCounter) {
        alurCounter.textContent = `Tahap ${alurIndex + 1} dari ${totalCards}`;
      }

      if (alurDotsBar) {
        alurDotsBar.querySelectorAll('.alur-dot-btn').forEach((d, idx) => {
          d.classList.toggle('active', idx === alurIndex);
        });
      }
    }

    function renderDots() {
      if (!alurDotsBar) return;
      const maxIdx = getMaxIndex();
      alurIndex = Math.min(Math.max(0, alurIndex), maxIdx);
      alurDotsBar.innerHTML = Array.from(
        { length: maxIdx + 1 },
        (_, i) =>
          `<button type="button" class="alur-dot-btn ${
            i === alurIndex ? 'active' : ''
          }" data-idx="${i}" aria-label="Tahap ${i + 1}"></button>`
      ).join('');

      alurDotsBar.querySelectorAll('.alur-dot-btn').forEach((dot) => {
        dot.addEventListener('click', () => {
          alurIndex = Number(dot.dataset.idx);
          updateAlurSlider();
        });
      });
    }

    if (alurPrevBtn) {
      alurPrevBtn.addEventListener('click', () => {
        alurIndex = Math.max(0, alurIndex - 1);
        updateAlurSlider();
      });
    }

    if (alurNextBtn) {
      alurNextBtn.addEventListener('click', () => {
        alurIndex = Math.min(getMaxIndex(), alurIndex + 1);
        updateAlurSlider();
      });
    }

    window.addEventListener('resize', () => {
      renderDots();
      updateAlurSlider();
    });

    renderDots();
    updateAlurSlider();
    requestAnimationFrame(updateAlurSlider);
  }

  // =========================================================================
  // 10. FORMULIR MINAT INVESTASI & KONSULTASI (#minatForm)
  // =========================================================================
  const minatForm = document.getElementById('minatForm');
  const btnWaSubmit = document.getElementById('btnWaSubmit');
  const formStatus = document.getElementById('formStatus');

  function getFormValues() {
    return {
      nama: (document.getElementById('fNama')?.value || '').trim(),
      instansi: (document.getElementById('fInstansi')?.value || '').trim(),
      email: (document.getElementById('fEmail')?.value || '').trim(),
      wa: (document.getElementById('fWa')?.value || '').trim(),
      profil: document.getElementById('fProfil')?.value || '',
      jenis: document.getElementById('fJenis')?.value || '',
      pesan: (document.getElementById('fPesan')?.value || '').trim()
    };
  }

  if (minatForm && formStatus) {
    minatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const v = getFormValues();
      const subject = encodeURIComponent(`[${v.jenis}] ${v.profil} - ${v.instansi}`);
      const body = encodeURIComponent(
        `Yth. Kepala Loka Penataan Ruang Laut Serang,\n\n` +
          `Kami menyampaikan permohonan atau minat terkait pemanfaatan ruang laut:\n\n` +
          `Nama PIC         : ${v.nama}\n` +
          `Instansi/PT      : ${v.instansi}\n` +
          `Email            : ${v.email}\n` +
          `No. Telp / WA    : ${v.wa}\n` +
          `Profil / Sektor  : ${v.profil}\n` +
          `Jenis Permohonan : ${v.jenis}\n\n` +
          `Uraian:\n${v.pesan}\n\n` +
          `Hormat kami,\n${v.nama}`
      );
      window.location.href = `mailto:lprlserang@kkp.go.id?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Membuka aplikasi email menuju lprlserang@kkp.go.id...';
    });
  }

  if (btnWaSubmit && minatForm && formStatus) {
    btnWaSubmit.addEventListener('click', () => {
      if (!minatForm.checkValidity()) {
        minatForm.reportValidity();
        return;
      }
      const v = getFormValues();
      const msg = encodeURIComponent(
        `Halo Tim LPRL Serang, saya mengajukan *${v.jenis}* dari *Katalog Profil Pemanfaatan Ruang Laut 2026*:\n\n` +
          `*Nama:* ${v.nama}\n` +
          `*Instansi/Perusahaan:* ${v.instansi}\n` +
          `*Email:* ${v.email}\n` +
          `*No. Telp/WA:* ${v.wa}\n` +
          `*Profil/Sektor:* ${v.profil}\n` +
          `*Uraian:* ${v.pesan}`
      );
      window.open(`https://wa.me/6281310898655?text=${msg}`, '_blank', 'noopener,noreferrer');
      formStatus.textContent = 'Membuka WhatsApp layanan LPRL Serang (0813-1089-8655)...';
    });
  }

  // =========================================================================
  // 11. SINKRONISASI HASH URL SAAT HALAMAN DIMUAT
  // =========================================================================
  if (window.location.hash.startsWith('#sektor=')) {
    const secParam = decodeURIComponent(window.location.hash.replace('#sektor=', ''));
    if (profilesData.some((p) => p.sektor === secParam)) {
      openSectorPage(secParam, false);
    }
  }
});
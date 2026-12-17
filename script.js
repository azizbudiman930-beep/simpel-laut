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

  function hasMultipleLocations(item) {
    return Boolean(item && Array.isArray(item.subPoints) && item.subPoints.length > 0);
  }

  function formatSingleCoord(lat, lng) {
    return `${Number(lat).toFixed(6)}, ${Number(lng).toFixed(6)}`;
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

  function buildDriveSources(driveId, sektorCard) {
    const fb = fallbackImages[sektorCard] || fallbackImages['Wisata Bahari'];
    if (!driveId) return [fb];
    return [
      `https://lh3.googleusercontent.com/d/${driveId}`,
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`,
      `https://drive.google.com/uc?export=view&id=${driveId}`,
      fb
    ];
  }

  function applyImageSources(imgEl, sources) {
    if (!imgEl || !Array.isArray(sources) || sources.length === 0) return;
    imgEl.setAttribute('referrerpolicy', 'no-referrer');
    let index = 0;

    function loadNext() {
      if (index >= sources.length) return;
      const src = sources[index++];
      imgEl.onerror = () => {
        loadNext();
      };
      imgEl.src = src;
    }

    loadNext();
  }

  // =========================================================================
  // 3. DATABASE PROFIL INVESTASI (01-33) — DIPETAKAN SESUAI NAMA FILE
  // =========================================================================
  const rawProfiles = [
    {
      no: '01',
      title: 'Pantai Sawarna',
      provinsi: 'Banten',
      lokasi: 'Desa Sawarna dan Desa Sawarna Timur (Kec. Bayah); Desa Cilograng dan Desa Cireundeu (Kec. Cilograng), Kabupaten Lebak, Banten',
      sektorRaw: 'Wisata Bahari',
      ringkasanKawasan: 'Desa Sawarna, Desa Sawarna Timur, Desa Cilograng, Desa Cireundeu',
      mainPointName: 'A. Desa Sawarna',
      pemrakarsa: 'PT Legon Pari Mustika',
      luas: 'Ruang laut 10,17 Ha | Ruang darat 870 Ha',
      nilai: 'Kebutuhan investasi Rp 109 M; realisasi Rp 40 M; KKPRL terbit untuk 4 lokasi; AMDAL dan SPPL; izin usaha dalam proses',
      zonasi: 'Zona Pariwisata',
      lat: -6.977952,
      lng: 106.298097,
      gmapsQuery: 'Pantai Legon Pari Sawarna',
      driveId: '17e-xU-9kOsyr7Cbpoo_O-cEIizx6U7TU', // 01-sawarna.jpg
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
      ringkasanKawasan: 'Pulau Lima, Pulau Sangiang, Pulau Panjang, Pulau Tunda, Pulau Liwungan, Pulau Umang, Pulau Merak Kecil, Pulau Merak Besar',
      mainPointName: 'A. Pulau Lima Teluk Banten',
      pemrakarsa: 'Tidak dicantumkan (katalog web: LPRL Serang / mitra wisata bahari)',
      luas: 'Tidak dicantumkan (P. Tunda ±289,79 ha; P. Sangiang ±700 ha)',
      nilai: 'Tidak dicantumkan; terbuka untuk kemitraan dan investasi wisata bahari',
      zonasi: 'Tidak dicantumkan di buku (katalog web: Zona Pariwisata & Pemanfaatan Umum)',
      lat: -6.001096,
      lng: 106.155087,
      gmapsQuery: 'Pulau Tunda Serang Banten',
      driveId: '1VxxTrVqTbKiIKOZ6WfvW3wa5pupPxMoQ', // 02-pulau-kecil-banten.jpg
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
      gmapsQuery: 'Ekowisata Mangrove Setapuk Singkawang',
      driveId: '1U448UF6mJerS53AhwOcAdECo8gvNnPkf', // 03-mangrove-setapuk.jpg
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
      gmapsQuery: 'Sinka Island Park Singkawang',
      driveId: '1eA7LBkPy_nNUuYE3gsUl2DGq2slhdJk0', // 04-sinka-island.jpg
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
      gmapsQuery: 'Kawasan Industri Ketapang',
      driveId: '1Ti9JMb4TfXg8RSjGZRHAPGGd-dXEvAN4', // 05-ki-ketapang.jpg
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
      gmapsQuery: 'Pantai Ngliyep Malang',
      driveId: '1X8CTM3ZpBIjZ2X9-eOepU5tu7Vhi94s4', // 06-pantai-ngliyep.jpg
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
      lat: -7.640221,
      lng: 112.821524,
      gmapsQuery: 'PIER Pasuruan',
      driveId: '1A6N55xYtqyhJ97eMEnkokIDJPuiMeldh', // 07-udang-pasuruan.jpg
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
      gmapsQuery: 'Boom Marina Banyuwangi',
      driveId: '1CBSfLEqltxS_wuqP7vIpGfcwlXYNNTjf', // 08-boom-marina-resort.jpg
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
      gmapsQuery: 'Boom Marina Banyuwangi',
      driveId: '1K94SPRRVQ7vjTAACqZHhZ28EZ_5_lfh4', // 09-boom-marina-themepark.jpg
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
      gmapsQuery: 'Boom Marina Banyuwangi',
      driveId: '1w6KN-y7szQrfGsqzU-uCMFDC5CypgzHa', // 10-boom-marina-ecopark.jpg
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
      gmapsQuery: 'Boom Marina Banyuwangi',
      driveId: '1yazJBQ-t3aJ1NRGt6JXuPzWVnWpOfqrB', // 11-boom-marina-hotel.jpg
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
      gmapsQuery: 'Pelabuhan Probolinggo',
      driveId: '1sf_LAGRvcqwIGujUDnO-Faey1xyfLJmy', // 12-pelabuhan-probolinggo.jpg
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
      gmapsQuery: 'Pelabuhan Probolinggo',
      driveId: '1gs31TBZdsdjYZbUUMvfMob24cLLI3egY', // 13-lng-probolinggo.jpg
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
      gmapsQuery: 'Tambak Kendangsemangkon Lamongan',
      driveId: '1-FE0uy6GUdEoJuSaXitAj7LufzP7IvJh', // 14-tambak-lamongan.jpg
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
      gmapsQuery: 'PPP Pantai Puger Jember',
      driveId: '19FYz-jHDiiimSjr3KYuz1grmK2ymlDOL', // 15a-ppp-puger.jpg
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
      gmapsQuery: 'PPP Pantai Muncar Banyuwangi',
      driveId: '1RXzASViGl6SL-hgMrIq8qXLLFzCag0go', // 15b-ppp-muncar.jpg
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
      gmapsQuery: 'IPP Pantai Grajagan Banyuwangi',
      driveId: '1ciDDjjUDPsU_6K6N2H1Ykw7YebzWoeXv', // 15c-ipp-grajagan.jpg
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
      gmapsQuery: 'IPP Pantai Pancer Banyuwangi',
      driveId: '1ziKfGM0fyL8Gelelt2Nj8v7GrQI8DRfs', // 15d-ipp-pancer.jpg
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
      gmapsQuery: 'PPP Pantai Mayangan Probolinggo',
      driveId: '1M5nLRRExpnR9K7WUNlhs5dR-cizth-EU', // 15e-ppp-mayangan.jpg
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
      gmapsQuery: 'IPP Pantai Paiton Probolinggo',
      driveId: '14wvNc_lJp1NSCfneE1_XjLalW2moiUH0', // 15f-ipp-paiton.jpg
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
      gmapsQuery: 'JIIPE Gresik',
      driveId: '15VYdXogdWTlxsoRJ_GTxblLi2JbwB4-B', // 16-kek-gresik.jpg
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
      gmapsQuery: 'Kawasan Industri i-Sentra Lamongan',
      driveId: '19RMbTn-V2tM8ZXeLBmH9j_BZVXbvM0kS', // 17-ki-isentra.jpg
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
      lat: -7.31668,
      lng: 112.689237,
      gmapsQuery: 'Wiraraja Industrial Estate Bangkalan',
      driveId: '1TlW7EOSJ2ggKSgcjefKLan_-QmzWByYM', // 18-wiraraja-bangkalan.jpg
      deskripsi: 'Batas area reklamasi berbatasan dengan alur pelayaran kapal.'
    },
    {
      no: '19',
      title: 'Budidaya Udang Terintegrasi',
      provinsi: 'Kalimantan Timur',
      lokasi: 'Kec. Muara Jawa dan Kec. Samboja, Kab. Kutai Kartanegara; KPI Kariangau, Kec. Balikpapan Barat, Kota Balikpapan, Kalimantan Timur',
      sektorRaw: 'Industri Perikanan',
      ringkasanKawasan: 'Kec. Muara Jawa, Kec. Samboja, KPI Kariangau',
      mainPointName: '1. Kec. Muara Jawa',
      pemrakarsa: 'Investor (Masterplan; dukungan infrastruktur dan perizinan Pemda)',
      luas: 'Budidaya udang 251,75 ha (lahan masyarakat Rp 30.000–150.000/m²); KPI Kariangau 5 ha (lahan masyarakat Rp 1,5–2 juta/m²)',
      nilai: 'CAPEX Rp 843,05 M; NPV Rp 697,30 M; payback 7 th 11 bln; pendanaan 70% pinjaman, 30% ekuitas (WACC 1,070% & IRR 1,673% sesuai tertulis, perlu dicek)',
      zonasi: 'Tidak dicantumkan',
      lat: -0.866347,
      lng: 117.260678,
      gmapsQuery: 'KPI Kariangau Balikpapan',
      driveId: '16Hidx58yO7lh1l_fmQQ2rn57ip9bxGJZ', // 19-udang-kukar.jpg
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
      ringkasanKawasan: 'Pulau Derawan, Pulau Sangalaki, Pulau Miang, Pangempang Muara Badak, Pulau Segajah, Pantai Ambalat, Pantai Nipah-Nipah',
      mainPointName: '1. Kepulauan Derawan',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Tidak dicantumkan di buku (7 destinasi wisata bahari)',
      nilai: 'Tidak dicantumkan di buku',
      zonasi: 'Tidak dicantumkan di buku',
      lat: 2.284581,
      lng: 118.242561,
      gmapsQuery: 'Kepulauan Derawan Kalimantan Timur',
      driveId: '1k08JaGuEbk_8b_rgBxasxYPt9zwQOYOs', // 20-wisata-kaltim.jpg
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
      ringkasanKawasan: 'WK Mahakam, WK Sanga Sanga, WK East Kalimantan & Attaka, Lapangan Karamba, Blok Gula & Samboja',
      mainPointName: '1. WK Mahakam',
      pemrakarsa: 'PT Pertamina Hulu Mahakam (PHM), PT Pertamina Hulu Sanga Sanga (PHSS), PT Pertamina Hulu Kalimantan Timur (PHKT), PT ISOG & SKK Migas',
      luas: 'Wilayah kerja berupa area (bukan titik)',
      nilai: 'Operasional hulu migas & temuan blok/sumur baru (2026)',
      zonasi: 'Tidak dicantumkan',
      lat: -1.255877,
      lng: 116.814251,
      gmapsQuery: 'Balikpapan Kalimantan Timur',
      driveId: '1I1WynBVyhce_ahqC0SkmCIlMWV66Uoww', // 21-migas-kaltim.jpg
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
      gmapsQuery: 'Sentra Garam Ambulu Cirebon',
      driveId: '1RdVKVAjHlRdTnQt_DQegaozY06v5H2fN', // 22-garam-ambulu.jpg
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
      gmapsQuery: 'Pabean Udik Indramayu',
      driveId: '1uWIp6I9771wCLfh_QNECG-_BSux7bSm3', // 23-galangan-indramayu.jpg
      deskripsi: 'Layanan pembangunan, docking, perbaikan, modifikasi, pengujian, dan sertifikasi kapal; target melayani ±5% kapal di Indramayu. Tahun 2024 produksi perikanan tangkap 167.441 ton dengan 6.074 kapal.'
    },
    {
      no: '24',
      title: 'Perikanan Tangkap Modern',
      provinsi: 'Jawa Barat',
      lokasi: 'Pelabuhanratu (Sukabumi); Cisolok; Pameungpeuk (Garut); Pangandaran; Indramayu; Subang; Cirebon, Jawa Barat',
      sektorRaw: 'Industri Perikanan',
      ringkasanKawasan: 'Pelabuhanratu, Cisolok, Pameungpeuk, Pangandaran, Indramayu, Subang, Cirebon',
      mainPointName: '1. Pelabuhanratu',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.989923,
      lng: 106.54323,
      gmapsQuery: 'Pelabuhanratu Sukabumi',
      driveId: '1so6aK3X_R1T0qQLipCEyK6DB-gYfj9Wx', // 24-tangkap-jabar.jpg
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
      ringkasanKawasan: 'Indramayu, Subang, Karawang, Bekasi, Cirebon, Sukabumi, Garut, Tasikmalaya, Cianjur, Pangandaran',
      mainPointName: 'Pantura: Indramayu',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.306035,
      lng: 108.294062,
      gmapsQuery: 'Indramayu Jawa Barat',
      driveId: '1akD-6HWzsquRwjvJrp9AC6XbEyJpfvGO', // 25-budidaya-jabar.jpg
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
      ringkasanKawasan: 'Indramayu, Subang, Karawang, Cirebon, Sukabumi, Pangandaran',
      mainPointName: 'Indramayu',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.318258,
      lng: 108.326027,
      gmapsQuery: 'Cirebon Jawa Barat',
      driveId: '19XWlD9_UCalyH7iS9s2aMf3O1rUufAHa', // 26-pengolahan-jabar.jpg
      deskripsi: 'Pengalengan ikan; Fillet dan ikan beku; Pengolahan udang dan cumi; Tepung dan minyak ikan; Kolagen, gelatin, bioteknologi kelautan; Pakan ikan dan udang.',
      subPoints: [
        { name: 'Subang', lat: -6.226526, lng: 107.652838, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'Karawang', lat: -6.176795, lng: 107.539331, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'Cirebon', lat: -6.752872, lng: 108.591029, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'Sukabumi', lat: -7.029098, lng: 106.544304, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' },
        { name: 'Pangandaran', lat: -7.690529, lng: 108.663933, note: 'Industri Pengolahan Hasil Laut dan Hilirisasi' }
      ]
    },
    {
      no: '27',
      title: 'Garam Industri',
      provinsi: 'Jawa Barat',
      lokasi: 'Indramayu; Cirebon; Karawang, Jawa Barat',
      sektorRaw: 'Industri Garam',
      ringkasanKawasan: 'Indramayu, Cirebon, Karawang',
      mainPointName: '1. Indramayu',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -6.483763,
      lng: 108.529891,
      gmapsQuery: 'Karawang Jawa Barat',
      driveId: '1ntC_CrYm-gPhx0gXurBCRoYbzNgxH6NO', // 27-garam-industri-jabar.jpg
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
      ringkasanKawasan: 'Pangandaran, Batu Karas, Palabuhanratu, Ujung Genteng, Ciletuh, Rancabuaya, Pesisir selatan Cianjur',
      mainPointName: '1. Pangandaran',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -7.691963,
      lng: 108.663578,
      gmapsQuery: 'Pangandaran Jawa Barat',
      driveId: '10e9sRYwZgcp1Wsc7X54we1HY6L8vsBeJ', // 28-wisata-jabar.jpg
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
      ringkasanKawasan: 'Sukabumi, Garut, Tasikmalaya, Pangandaran, Perairan utara Jawa Barat',
      mainPointName: '1. Perairan Selatan Sukabumi',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Lokasi potensial berupa wilayah',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Tidak dicantumkan',
      lat: -7.425947,
      lng: 106.687664,
      gmapsQuery: 'Garut Selatan Jawa Barat',
      driveId: '1nlIQFV8ZPuESdTYZNgSrFtHOLXssImFx', // 29-ebt-jabar.jpg
      deskripsi: 'Energi gelombang; Energi arus laut; Angin lepas pantai; PLTS terapung; Infrastruktur pendukung.',
      subPoints: [
        { name: '2. Garut', lat: -7.5991417, lng: 107.6273083, note: 'Energi Baru Terbarukan Berbasis Laut' },
        { name: '3. Tasikmalaya', lat: -7.7914333, lng: 108.1778306, note: 'Energi Baru Terbarukan Berbasis Laut' },
        { name: '4. Pangandaran', lat: -7.80585, lng: 108.474047, note: 'Energi Baru Terbarukan Berbasis Laut' }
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
      gmapsQuery: 'Pesisir Karawang Jawa Barat',
      driveId: '1zR4uoT56l1s5L5Vb2H1FVYaFAOeflH7Z', // 30-karbon-biru-jabar.jpg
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
      gmapsQuery: 'KBN Marunda Jakarta Utara',
      driveId: '17h2_a-ASjRUulF-2pwd_4v4WC5Ny0cPA', // 31-kbn-marunda.jpg
      deskripsi: 'Infrastruktur & industri: jaringan tol laut, Giant Sea Wall, optimalisasi pelabuhan umum dan khusus, reklamasi kawasan industri; Permukiman: penataan kampung pesisir, tower rusunawa pesisir; Ekonomi pesisir: ekowisata dan pemberdayaan UMKM; Lingkungan: tanggul pantai, pompa dan pintu air, IPAL terpadu.'
    },
    {
      no: '32',
      title: 'Kawasan Industri Batang Terpadu',
      provinsi: 'Jawa Tengah',
      lokasi: 'Kec. Gringsing, Kec. Banyuputih, dan Kec. Subah, Batang, Jawa Tengah',
      sektorRaw: 'Kawasan Industri',
      ringkasanKawasan: 'Kec. Gringsing, Kec. Banyuputih, Kec. Subah',
      mainPointName: '1. Kec. Gringsing',
      pemrakarsa: 'Tidak dicantumkan',
      luas: 'Kluster 1 seluas 3.100 ha (kavling industri 56,31%, RTH 18,71%, jalan–saluran 11,65%)',
      nilai: 'Tidak dicantumkan',
      zonasi: 'Zona Pelabuhan Perikanan; Zona Pariwisata; Zona Pengelolaan Ekosistem Pesisir; Zona Perikanan Tangkap',
      lat: -6.930232,
      lng: 109.964289,
      gmapsQuery: 'Kawasan Industri Terpadu Batang',
      driveId: '1ZWqmpHVfnc24h5o7w5aNMbRJbRm4oVJV', // 32-ki-batang.jpg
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
      gmapsQuery: 'Kawasan Industri Wijayakusuma Semarang',
      driveId: '17yjkIXfwRW_VijOrh728RgRAGL7-2v05', // 33-ki-wijayakusuma.jpg
      deskripsi: '116 tenant (88 aktif), 147 plot terjual. Jenis industri: garment, gudang dan distribusi, kayu dan furnitur, makanan dan cold storage, plastik, logam, washing dan dyeing, material konstruksi, kimia, komponen listrik.'
    }
  ];

  const profilesData = rawProfiles.map((p) => {
    const sektor = mapSektorToCard(p.sektorRaw);
    const imageSources = buildDriveSources(p.driveId, sektor);
    return {
      ...p,
      sektor,
      image: imageSources[0],
      imageSources
    };
  });

  function getRingkasanTanpaKoordinat(item) {
    if (item.ringkasanKawasan) {
      return `Sektor ${item.sektorRaw} • ${item.ringkasanKawasan}`;
    }
    return `Sektor ${item.sektorRaw}`;
  }

  function getAllProfilePoints(item) {
    const pts = [];
    if (hasValidCoord(item)) {
      pts.push({
        label: item.mainPointName || item.title,
        lat: item.lat,
        lng: item.lng,
        isPrimary: true
      });
    }
    if (Array.isArray(item.subPoints)) {
      item.subPoints.forEach((sp) => {
        if (typeof sp.lat === 'number' && typeof sp.lng === 'number' && Number.isFinite(sp.lat) && Number.isFinite(sp.lng)) {
          pts.push({
            label: sp.name,
            lat: sp.lat,
            lng: sp.lng,
            isPrimary: false
          });
        }
      });
    }
    return pts;
  }

  // =========================================================================
  // 4. ISI DROPDOWN LOKASI DI FORMULIR (#fProfil)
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
  // 5. NAVIGASI BERANDA (#homeView) & HALAMAN SEKTOR (#sectorPageView)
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
            <span class="sn-sub">Sektor ${escapeHtml(item.sektorRaw)}</span>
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
  // 6. MODAL DETAIL KATALOG + PETA MINI
  // =========================================================================
  const detailModal = document.getElementById('detailModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalRzStatusPill = document.getElementById('modalRzStatusPill');
  let modalMap = null;
  let modalMarkersLayer = null;
  let modalOpenToken = 0;

  function openDetailModal(no) {
    const item = profilesData.find((p) => p.no === no);
    if (!item || !detailModal) return;

    const currentToken = ++modalOpenToken;
    const points = getAllProfilePoints(item);
    const hasPoints = points.length > 0;
    const fallbackCenter = [-2.5, 111.0];
    const fallbackZoom = 5;

    const bannerImg =
      document.getElementById('modalImg') ||
      detailModal.querySelector('.modal-banner img, .modal-hero img, .detail-img img, img');
    applyImageSources(
      bannerImg,
      item.imageSources || [item.image || sectorImages[item.sektor] || fallbackImages['Wisata Bahari']]
    );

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
    setText('mDeskripsi', item.deskripsi);

    const coordRow = document.getElementById('mKoordinat')?.closest('.spec-row');
    if (coordRow) coordRow.style.display = 'none';

    const mapNoteEl = document.getElementById('modalMapNote');
    if (mapNoteEl) mapNoteEl.style.display = 'none';

    if (modalRzStatusPill) {
      modalRzStatusPill.textContent = item.sektorRaw;
    }

    const gmapsLink = document.getElementById('btnModalGmaps');
    if (gmapsLink) {
      gmapsLink.href = hasPoints
        ? `https://www.google.com/maps?q=${points[0].lat},${points[0].lng}`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            item.gmapsQuery || `${item.title} ${item.provinsi}`
          )}`;
      gmapsLink.textContent = hasPoints ? 'Buka di Google Maps' : 'Cari di Google Maps';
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

      const initialCenter = hasPoints ? [points[0].lat, points[0].lng] : fallbackCenter;
      const initialZoom = hasPoints ? 11 : fallbackZoom;

      if (!modalMap) {
        modalMap = L.map('modalMiniMap', {
          center: initialCenter,
          zoom: initialZoom,
          preferCanvas: true
        });

        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
          attribution: 'Satelit (Esri World Imagery) | LPRL Serang',
          maxZoom: 18
        }).addTo(modalMap);

        modalMarkersLayer = L.layerGroup().addTo(modalMap);
      }

      modalMap.invalidateSize();
      modalMarkersLayer.clearLayers();

      const col = sectorColors[item.sektor] || '#0284c7';
      const latLngs = [];

      points.forEach((pt) => {
        latLngs.push([pt.lat, pt.lng]);
        const singleCoordText = formatSingleCoord(pt.lat, pt.lng);

        if (pt.isPrimary && points.length === 1) {
          L.marker([pt.lat, pt.lng])
            .addTo(modalMarkersLayer)
            .bindPopup(
              `<strong>${escapeHtml(pt.label)}</strong><br><small>${escapeHtml(item.sektorRaw)}</small><br><span>${escapeHtml(singleCoordText)}</span>`
            )
            .openPopup();
        } else {
          L.circleMarker([pt.lat, pt.lng], {
            radius: pt.isPrimary ? 8 : 7,
            color: '#ffffff',
            weight: 2,
            fillColor: col,
            fillOpacity: 0.95
          })
            .addTo(modalMarkersLayer)
            .bindPopup(
              `<strong>${escapeHtml(pt.label)}</strong><br><small>${escapeHtml(item.sektorRaw)}</small><br><span>${escapeHtml(singleCoordText)}</span>`
            );
        }
      });

      if (latLngs.length > 1) {
        modalMap.fitBounds(L.latLngBounds(latLngs), {
          padding: [36, 36],
          maxZoom: 12
        });
      } else if (latLngs.length === 1) {
        modalMap.setView(latLngs[0], 13);
      } else {
        modalMap.setView(fallbackCenter, fallbackZoom);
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
  // 7. PETA SEBARAN UTAMA: 1 PROFIL = 1 TITIK AWAL + IKON BASEMAP + DAFTAR
  // =========================================================================
  const overviewMapEl = document.getElementById('overviewMap');
  const mapProvBtns = document.querySelectorAll('.map-prov-btn');
  const mapIndexList = document.getElementById('mapIndexList');
  const mapLegendTitle = document.getElementById('mapLegendTitle');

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

    const markersLayer = L.layerGroup().addTo(ovMap);
    let markerRefs = {};

    const controlBox = L.control({ position: 'topright' });
    controlBox.onAdd = () => {
      const div = L.DomUtil.create('div', 'basemap-icon-control');
      div.innerHTML = `
        <button type="button" class="basemap-icon-btn" id="btnBasemapIcon" title="Ganti Basemap" aria-label="Ganti Basemap" aria-expanded="false">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
            <polyline points="2 17 12 22 22 17"></polyline>
            <polyline points="2 12 12 17 22 12"></polyline>
          </svg>
        </button>
        <div class="basemap-popover" id="basemapPopover">
          <span class="basemap-popover-title">Basemap Peta</span>
          <div class="map-basemap-box">
            <label><input type="radio" name="ovBasemap" value="sat" checked> Citra Satelit (Esri)</label>
            <label><input type="radio" name="ovBasemap" value="osm"> Peta Jalan (OSM)</label>
          </div>
        </div>
      `;
      L.DomEvent.disableClickPropagation(div);
      L.DomEvent.disableScrollPropagation(div);
      return div;
    };
    controlBox.addTo(ovMap);

    const btnBasemapIcon = document.getElementById('btnBasemapIcon');
    const basemapPopover = document.getElementById('basemapPopover');

    if (btnBasemapIcon && basemapPopover) {
      btnBasemapIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = basemapPopover.classList.toggle('open');
        btnBasemapIcon.setAttribute('aria-expanded', String(isOpen));
      });

      document.addEventListener('click', (e) => {
        if (!basemapPopover.contains(e.target) && e.target !== btnBasemapIcon) {
          basemapPopover.classList.remove('open');
          btnBasemapIcon.setAttribute('aria-expanded', 'false');
        }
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
        if (basemapPopover && btnBasemapIcon) {
          basemapPopover.classList.remove('open');
          btnBasemapIcon.setAttribute('aria-expanded', 'false');
        }
      });
    });

    function updateOverviewMap(provFilter) {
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
        if (!hasValidCoord(item)) return;

        const col = sectorColors[item.sektor] || '#0284c7';
        const infoRingkas = getRingkasanTanpaKoordinat(item);
        const multiLoc = hasMultipleLocations(item);
        const coordHtml = multiLoc
          ? ''
          : `<p style="margin:0 0 8px;font-size:11.5px;font-weight:700;color:#0f172a;">${escapeHtml(
              formatSingleCoord(item.lat, item.lng)
            )}</p>`;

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
            <h4 style="margin:6px 0 3px;color:#0369a1;font-size:13.5px;">${escapeHtml(item.title)}</h4>
            <p style="margin:0 0 ${multiLoc ? '8px' : '3px'};font-size:11.5px;color:#475569;">${escapeHtml(
              infoRingkas
            )}</p>
            ${coordHtml}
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
      });

      if (provFilter === 'all') {
        ovMap.setView([-3.5, 111.5], 5);
      } else if (provBounds[provFilter]) {
        ovMap.fitBounds(provBounds[provFilter], { padding: [30, 30], maxZoom: 10 });
      } else if (bounds.length > 0) {
        ovMap.fitBounds(bounds, { padding: [45, 45], maxZoom: 10 });
      }

      if (mapIndexList) {
        mapIndexList.innerHTML = subset
          .map((item) => {
            const col = sectorColors[item.sektor] || '#0284c7';
            const ringkasanDaftar = item.ringkasanKawasan
              ? `${escapeHtml(item.provinsi)} &bull; Sektor ${escapeHtml(item.sektorRaw)} &bull; ${escapeHtml(item.ringkasanKawasan)}`
              : `${escapeHtml(item.provinsi)} &bull; Sektor ${escapeHtml(item.sektorRaw)}`;

            return `
              <button type="button" class="map-index-item" data-no="${escapeHtml(item.no)}">
                <span class="idx-pin" style="background:${col};">${escapeHtml(item.no)}</span>
                <span class="idx-text">
                  <strong>${escapeHtml(item.title)}</strong>
                  <span>${ringkasanDaftar}</span>
                </span>
              </button>
            `;
          })
          .join('');

        mapIndexList.querySelectorAll('.map-index-item').forEach((btn) => {
          btn.addEventListener('click', () => {
            const no = btn.dataset.no;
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
  // 8. SLIDER ALUR PENERBITAN KKPRL (TAHAP 1–7)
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
  // 9. FORMULIR MINAT INVESTASI & KONSULTASI (#minatForm)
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
  // 10. SINKRONISASI HASH URL SAAT HALAMAN DIMUAT
  // =========================================================================
  if (window.location.hash.startsWith('#sektor=')) {
    const secParam = decodeURIComponent(window.location.hash.replace('#sektor=', ''));
    if (profilesData.some((p) => p.sektor === secParam)) {
      openSectorPage(secParam, false);
    }
  }
});
document.addEventListener('DOMContentLoaded', () => {
  // 1. Toggle Navigasi Mobile
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
    mainNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mainNav.classList.remove('active'));
    });
  }

  // 2. Foto & Ilustrasi Lokasi per Sektor + Khusus Lokasi Tertentu
  const sectorImages = {
    'Wisata Bahari': 'https://lh3.googleusercontent.com/d/1VpKDjZbBULPM4OpC3SFNIGSQd4qgcqIe',
    'Kawasan Industri': 'https://lh3.googleusercontent.com/d/1rQegluvTXVtngzwDGnYtzXQMS7NhNh1g',
    'Industri Perikanan': 'https://lh3.googleusercontent.com/d/1RHvag0030u8I3Ji3IYufyItH92BaE5U3',
    'Kepelabuhanan': 'https://lh3.googleusercontent.com/d/1-35cE8qOj8mHzC--w3vYpDcUgDmiLlmi',
    'Energi & Migas': 'https://lh3.googleusercontent.com/d/1HWIuVxXU8tMUBgu_5QDYkCsCSX3VPvHm'
  };

  const fallbackImages = {
    'Wisata Bahari': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
    'Kawasan Industri': 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
    'Industri Perikanan': 'https://images.unsplash.com/photo-1534943441045-1009d7cb0bb9?auto=format&fit=crop&w=1000&q=85',
    'Kepelabuhanan': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1000&q=85',
    'Energi & Migas': 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1000&q=85'
  };

  const sectorColors = {
    'Wisata Bahari': '#0ea5e9',
    'Kawasan Industri': '#ef4444',
    'Industri Perikanan': '#10b981',
    'Kepelabuhanan': '#f59e0b',
    'Energi & Migas': '#8b5cf6'
  };

  // 3. Database 34 Profil Investasi Ruang Laut 2026
  const profilesData = [
    {
      no: '01',
      title: 'Pantai Sawarna (PT Legon Pari Mustika)',
      provinsi: 'Banten',
      lokasi: 'Desa Sawarna & Sawarna Timur (Bayah), Cilograng & Cireundeu, Kab. Lebak',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'PT Legon Pari Mustika',
      nilai: 'Kebutuhan Rp 109 M (Realisasi Rp 40 M)',
      luas: 'Ruang Laut 10,17 Ha | Ruang Darat 870 Ha',
      zonasi: 'Zona Pariwisata (Perda RZWP3K Banten) — KKPRL terbit untuk 4 lokasi',
      deskripsi: 'Pengembangan kawasan wisata pesisir terpadu dengan hotel dan resort bintang 4 ke atas, menonjolkan tebing pesisir, pantai pasir putih, serta panorama matahari terbit dan terbenam.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85',
      lat: -6.9876,
      lng: 106.3225
    },
    {
      no: '02',
      title: 'Wisata Bahari & Pulau-Pulau Kecil Banten (8 Pulau)',
      provinsi: 'Banten',
      lokasi: 'P. Lima, P. Sangiang, P. Panjang, P. Tunda, P. Liwungan, P. Umang, P. Merak Kecil & Besar',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'LPRL Serang / Mitra Wisata Bahari',
      nilai: 'Terbuka untuk Kemitraan & Investasi Wisata Bahari',
      luas: 'Klaster 8 Pulau Kecil Strategis Provinsi Banten',
      zonasi: 'Zona Pariwisata & Pemanfaatan Umum (Perda RTRW/RZ Banten)',
      deskripsi: 'Peluang pengembangan fasilitas wisata bahari, wisata selam dan snorkeling, marina & transportasi wisata bahari, amenitas penginapan, kuliner pesisir, serta ekowisata.',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85',
      lat: -5.9610,
      lng: 105.8540
    },
    {
      no: '03',
      title: 'Ekowisata Mangrove Setapuk',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Kel. Setapuk Besar, Kec. Singkawang Utara, Kota Singkawang',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Kelompok Peduli Mangrove Surya Perdana Mandiri',
      nilai: 'Kebutuhan Rp 5 M (Realisasi aset Rp 750 Juta)',
      luas: 'Ruang Laut 4,58–4,8 Ha | Ruang Darat 1,63 Ha',
      zonasi: 'Zona Pengelolaan Ekosistem Pesisir & Perikanan Tangkap (Perda RZ Kalbar)',
      deskripsi: 'Pengembangan ekowisata mangrove (Rhizophora sp., Avicennia sp.), wisata edukasi lingkungan pesisir, dan wisata memancing di muara sungai.',
      image: 'https://images.unsplash.com/photo-1584551246679-0daf3d275d0f?auto=format&fit=crop&w=1000&q=85',
      lat: 0.9632,
      lng: 108.9835
    },
    {
      no: '04',
      title: 'Taman Sinka Island (CV Sinka Island Park)',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Kel. Sedau, Kec. Singkawang Selatan, Kota Singkawang',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'CV Sinka Island Park',
      nilai: 'Kebutuhan Investasi Rp 5 M (Realisasi ~Rp 22,5 M)',
      luas: 'Ruang Laut 6,05 Ha existing + 0,84 Ha potensial | Darat ~19,23 Ha',
      zonasi: 'Zona Perikanan Tangkap (Wisata diperbolehkan bersyarat sesuai Perda)',
      deskripsi: 'Pengembangan wisata pantai pasir, revitalisasi dermaga wisata, gazebo laut, resort, dan fasilitas penunjang wisata bahari Kota Singkawang.',
      lat: 0.8545,
      lng: 108.9288
    },
    {
      no: '05',
      title: 'Kawasan Industri Ketapang (PSN)',
      provinsi: 'Kalimantan Barat',
      lokasi: 'Desa Pagar Mentimun, Kec. Matan Hilir Selatan, Kab. Ketapang',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'PT Ketapang Bangun Sarana',
      nilai: 'CAPEX ~Rp 18,4 T (Realisasi ~Rp 15,8 T | OPEX ~Rp 95 M/thn)',
      luas: 'Ruang Laut 1.062,12 Ha | Ruang Darat 9.601,94 Ha',
      zonasi: 'Zona Pelabuhan Laut, Perikanan Tangkap & Pariwisata (3 KKPRL terbit)',
      deskripsi: 'Proyek Strategis Nasional (Permenko 16/2025) sebagai pintu logistik ekspor-impor; terbuka untuk tenant smelter, woodchip, CPO, manufaktur pipa/pompa baja, dan energi hijau.',
      lat: -2.2323,
      lng: 110.0917
    },
    {
      no: '06',
      title: 'Pantai Ngliyep (Perumda Jasa Yasa)',
      provinsi: 'Jawa Timur',
      lokasi: 'Desa Kedungsalam, Kec. Donomulyo, Kab. Malang',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Perumda Jasa Yasa',
      nilai: 'Kebutuhan Investasi Rp 24 M (OPEX ~Rp 172 Jt/thn)',
      luas: 'Potensial Ruang Laut 1,25 Ha | Ruang Darat 13,5 Ha',
      zonasi: 'Zona Pariwisata (Perda RTRW Provinsi Jawa Timur)',
      deskripsi: 'Pengembangan wisata pantai pasir putih, wisata petualangan pesisir, dan wisata budaya yang didukung kajian kelayakan pemerintah daerah.',
      lat: -8.3831,
      lng: 112.4258
    },
    {
      no: '07',
      title: 'Industri Pengolahan Udang Terpadu Pasuruan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kawasan Industri PIER (2 Ha) & Tambak Rejoso (10 Ha), Kab. Pasuruan',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Kawasan Industri PIER / Mitra Investor',
      nilai: 'CAPEX Rp 449,5 M | IRR 18,23% | NPV Rp 70,2 M | Payback 4 thn 3 bln',
      luas: 'Pabrik 2 Ha (PIER) & Tambak 10 Ha di Rejoso',
      zonasi: 'Zona Industri & Perikanan Budidaya (Perda RTRW Jatim)',
      deskripsi: 'Konsep nol limbah memproduksi udang beku 960 ton/thn dan kitosan 90,6 ton/thn untuk pasar ekspor AS, Jepang, Uni Eropa, Tiongkok, dan ASEAN.',
      lat: -7.6415,
      lng: 112.8365
    },
    {
      no: '08',
      title: 'Zona Marina, Resort & Komersial Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pengelola Kawasan Boom Marina Banyuwangi',
      nilai: 'CAPEX Rp 296,8 M | IRR 23,45% | NPV Rp 1.148,8 M | Payback 6 thn 11 bln',
      luas: 'Luas Lahan 130.000 m² (13 Ha)',
      zonasi: 'Zona Pelabuhan Laut — Arsiran Zona Marina (Perda RTRW Jatim)',
      deskripsi: 'Destinasi marina terpadu berjarak dekat dari Pulau Bali dengan 192 tambatan kapal (74 dry berth + 118 wet berth), klub yacht, resort marina, dan area komersial.',
      lat: -8.2155,
      lng: 114.3845
    },
    {
      no: '09',
      title: 'Zona Theme Park Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pengelola Kawasan Boom Marina Banyuwangi',
      nilai: 'CAPEX Rp 163,9 M | IRR 37,27% | NPV Rp 5.915,5 M | Payback 4 thn 7 bln',
      luas: 'Luas Lahan 200.000 m² (20 Ha)',
      zonasi: 'Zona Pariwisata / Pengembangan Terpadu Boom Marina',
      deskripsi: 'Taman rekreasi keluarga berskala regional dan internasional di kawasan pesisir Boom Marina Banyuwangi.',
      lat: -8.2192,
      lng: 114.3822
    },
    {
      no: '10',
      title: 'Zona Eco Park Boom Marina',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pengelola Kawasan Boom Marina Banyuwangi',
      nilai: 'IRR 32,72% | NPV Rp 2.052,9 M | Payback 5 thn 2 bln',
      luas: 'Luas Lahan 85.000 m² (8,5 Ha)',
      zonasi: 'Zona Pelabuhan Laut — Arsiran Zona Eco Park',
      deskripsi: 'Ekowisata alam terbuka pada lanskap semenanjung/pulau yang dikelilingi perairan Selat Bali.',
      lat: -8.2130,
      lng: 114.3818
    },
    {
      no: '11',
      title: 'Hotel Boom Marina Banyuwangi',
      provinsi: 'Jawa Timur',
      lokasi: 'Boom Marina, Kab. Banyuwangi',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pengelola Kawasan Boom Marina Banyuwangi',
      nilai: 'CAPEX Rp 122,1 M | IRR 25,27% | NPV Rp 671,4 M | Payback 5 thn 6 bln',
      luas: 'Luas Lahan 26.000 m² (2,6 Ha)',
      zonasi: 'Zona Pariwisata / Akomodasi Boom Marina',
      deskripsi: 'Pengembangan hotel tepi pantai dengan akses langsung ke kawasan marina dan panorama laut Selat Bali.',
      lat: -8.2212,
      lng: 114.3835
    },
    {
      no: '12',
      title: 'Pengembangan Pelabuhan Probolinggo',
      provinsi: 'Jawa Timur',
      lokasi: 'Kota Probolinggo',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'BUMD PT Petrogas Jatim Utama',
      nilai: 'CAPEX Rp 7,9 T | IRR 19,29% | NPV Rp 1,1 T | BEP 12 tahun',
      luas: 'Lahan Reklamasi 60 Ha (HGB, Konsesi 64 tahun)',
      zonasi: 'Zona Pelabuhan Laut & Zona Pelabuhan Perikanan (Perda RTRW Jatim)',
      deskripsi: 'Kapasitas bongkar muat 600 ribu TEUs/tahun dengan kedalaman alur hingga -20 mLWS sebagai penyangga Tanjung Perak dan gerbang logistik Indonesia Timur.',
      lat: -7.7315,
      lng: 113.2185
    },
    {
      no: '13',
      title: 'Pelabuhan LNG Hub (Regasifikasi) Probolinggo',
      provinsi: 'Jawa Timur',
      lokasi: 'Pelabuhan Probolinggo, Kab. Probolinggo',
      sektor: 'Energi & Migas',
      pemrakarsa: 'BUMD PT Petrogas Jatim Utama',
      nilai: 'CAPEX Rp 1,4 T | IRR 14,6% | NPV Rp 515 M | BEP 7 tahun',
      luas: 'Lahan 5 Ha di Pelabuhan Probolinggo (KSP 30 tahun)',
      zonasi: 'Zona Pelabuhan Laut / Energi',
      deskripsi: 'Terminal regasifikasi LNG (skema JVC/JOB) untuk menyuplai kebutuhan industri Jember–Probolinggo–Banyuwangi ±156 MMSCFD dari pasokan Bontang, Tangguh, dan Masela.',
      lat: -7.7280,
      lng: 113.2240
    },
    {
      no: '14',
      title: 'Tambak Udang Supra Intensif Lamongan',
      provinsi: 'Jawa Timur',
      lokasi: 'Desa Kendangsemangkon, Kec. Paciran, Kab. Lamongan',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Kemitraan & Jasa Pengelolaan Tambak',
      nilai: 'Keuntungan Rp 4,22 M/thn | IRR 175% | NPV Rp 13,68 M | Payback 7,7 bln',
      luas: 'Unit Percontohan 2 Ha (dari 20.487 Ha lahan potensial)',
      zonasi: 'Zona Perikanan Budidaya (Perda RTRW Jatim)',
      deskripsi: 'Sentra budidaya udang berproduktivitas tertinggi di Jawa Timur (17.047 ton) dengan pasar ekspor ke AS, Jepang, dan Belgia.',
      lat: -6.8752,
      lng: 112.3395
    },
    {
      no: '15A',
      title: 'Pelabuhan Perikanan Pantai (PPP) Puger',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Jember',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Skema Sewa Lahan Rp 14,65 Juta / tahun',
      luas: 'Area Peluang 697,75 m²',
      zonasi: 'Zona Pelabuhan Perikanan / Perikanan Tangkap',
      deskripsi: 'Peluang investasi fasilitas handling dan packing hasil perikanan tangkap berkapasitas 3–5 ton/bulan.',
      lat: -8.3745,
      lng: 113.4735
    },
    {
      no: '15B',
      title: 'Pelabuhan Perikanan Pantai (PPP) Muncar',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Banyuwangi',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Sewa Rp 10,5 Jt – Rp 84 Jt / tahun per unit fasilitas',
      luas: 'Cold Storage 2x4.000 m², Pabrik Es 3.000 m², Handling 2.000 m², SPBN & Kios',
      zonasi: 'Zona Pelabuhan Perikanan',
      deskripsi: 'Paket investasi lengkap: Cold Storage (400 ton), Pabrik Es (400 balok/hari), SPBN non-subsidi (12.000 L), Handling & Packing (10 ton), dan 50 lapak Kios Ikan.',
      lat: -8.4312,
      lng: 114.3445
    },
    {
      no: '15C',
      title: 'Instalasi Pelabuhan Perikanan (IPP) Grajagan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Banyuwangi',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Skema Sewa Rp 21,0 Juta / tahun',
      luas: 'Luas Lahan 1.000 m²',
      zonasi: 'Zona Pelabuhan Perikanan',
      deskripsi: 'Peluang investasi pembangunan dan operasional SPBN subsidi berkapasitas 24.000 liter untuk armada nelayan selatan Banyuwangi.',
      lat: -8.5945,
      lng: 114.2265
    },
    {
      no: '15D',
      title: 'Instalasi Pelabuhan Perikanan (IPP) Pancer',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Banyuwangi',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Sewa Cold Storage Rp 52,5 Jt | SPBN Rp 10,5 Jt | Handling Rp 7,35 Jt/thn',
      luas: 'Cold Storage 2.500 m², SPBN 500 m², Handling 350 m²',
      zonasi: 'Zona Pelabuhan Perikanan',
      deskripsi: 'Peluang pengembangan Cold Storage kapasitas 150 ton, SPBN bersubsidi kapasitas 12.000 liter, dan unit handling & packing 3 ton.',
      lat: -8.5872,
      lng: 114.0045
    },
    {
      no: '15E',
      title: 'Pelabuhan Perikanan Pantai (PPP) Mayangan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kota Probolinggo',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Pasar Ikan Rp 7 M | Bunker BBM Rp 3 M | Cold Storage Rp 20 M',
      luas: 'Pasar Ikan 4.000 m², Bunker 540 m², Cold Storage 4.000 m²',
      zonasi: 'Zona Pelabuhan Perikanan',
      deskripsi: 'Peluang investasi Pasar Ikan Sehat (2 ton/hari), Bunker/Storage BBM (5.000 kl), dan Cold Storage kapasitas 200 ton dengan skema sewa lahan.',
      lat: -7.7345,
      lng: 113.2145
    },
    {
      no: '15F',
      title: 'Instalasi Pelabuhan Perikanan (IPP) Paiton',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Probolinggo',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'UPT Pelabuhan Perikanan Pemprov Jatim',
      nilai: 'Sewa Docking Rp 58 Jt/thn | Sewa Gedung Processing Rp 48 Jt/thn',
      luas: 'Sisi Utara TPI Baru & Gedung Processing 7x12 m',
      zonasi: 'Zona Pelabuhan Perikanan',
      deskripsi: 'Peluang investasi docking kapal kapasitas 8 kapal (10–20 GT) serta pengoperasian gedung processing hasil perikanan kapasitas 2.500 ton/tahun.',
      lat: -7.7065,
      lng: 113.5245
    },
    {
      no: '16',
      title: 'Kawasan Ekonomi Khusus (KEK) Gresik / JIIPE',
      provinsi: 'Jawa Timur',
      lokasi: 'Manyar, Kab. Gresik',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'Pengelola KEK Gresik (JIIPE)',
      nilai: 'Terintegrasi Industri, Pelabuhan & PLTS Terapung ±148 MWp',
      luas: 'Pelabuhan 501 Ha | PLTS Terapung 146,18 Ha (PKKPRL) | Industri ±2.780 Ha',
      zonasi: 'Zona Pelabuhan Laut & Industri Terintegrasi (PKKPRL Terbit)',
      deskripsi: 'Perluasan area pelabuhan menjadi 501 Ha serta pengembangan Pembangkit Listrik Tenaga Surya (PLTS) Terapung ±148 MWp di perairan dangkal ber-PKKPRL.',
      lat: -7.1065,
      lng: 112.6135
    },
    {
      no: '17',
      title: 'Kawasan Industri i-Sentra Lamongan',
      provinsi: 'Jawa Timur',
      lokasi: 'Pesisir Paciran, Kab. Lamongan',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'Pengelola Kawasan Industri i-Sentra',
      nilai: 'Pengembangan Infrastruktur Pelabuhan & Causeway',
      luas: 'Pengajuan Perluasan Zona Pelabuhan Laut ±292,65 Ha',
      zonasi: 'Zona Perikanan Tangkap (Pengajuan Penyesuaian Zona Pelabuhan Laut)',
      deskripsi: 'Pembangunan flyover/causeway darat-laut yang menghubungkan kawasan industri di darat langsung ke zona pelabuhan laut di perairan Laut Jawa.',
      lat: -6.8855,
      lng: 112.4265
    },
    {
      no: '18',
      title: 'Wiraraja Industrial Estate III Bangkalan',
      provinsi: 'Jawa Timur',
      lokasi: 'Kab. Bangkalan (Madura)',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'Pengelola Wiraraja Industrial Estate III',
      nilai: 'Pengembangan Reklamasi Kawasan Industri & Pelabuhan',
      luas: 'Rencana Reklamasi Area A2 seluas ±54 Ha (11 titik batas R1–R11)',
      zonasi: 'Zona Pelabuhan Laut (Berbatasan alur pelayaran kapal)',
      deskripsi: 'Rencana reklamasi area A2 seluas ±54 Ha pada koridor Selat Madura yang memerlukan penerbitan persetujuan KKPRL.',
      lat: -7.1525,
      lng: 112.7355
    },
    {
      no: '19',
      title: 'Budidaya Udang Terintegrasi & KPI Kariangau',
      provinsi: 'Kalimantan Timur',
      lokasi: 'Muara Jawa & Samboja (Kab. Kutai Kartanegara) & KPI Kariangau (Balikpapan)',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Masterplan Pemda / Kemitraan Investor',
      nilai: 'CAPEX Rp 843,05 M | NPV Rp 697,30 M | Payback 7 thn 11 bln',
      luas: 'Tambak 251,75 Ha (Kukar) & Unit Pengolahan 5 Ha (KPI Kariangau)',
      zonasi: 'Zona Perikanan Budidaya & Kawasan Peruntukan Industri (Perda Kaltim)',
      deskripsi: 'Rantai hulu-hilir terpadu mencakup hatchery, grow-out tambak udang, serta pabrik pengolahan dan cold storage berjarak 3,7 km dari Terminal Kaltim Kariangau.',
      lat: -0.9745,
      lng: 117.0725
    },
    {
      no: '20',
      title: 'Destinasi Wisata Bahari Kalimantan Timur (7 Titik)',
      provinsi: 'Kalimantan Timur',
      lokasi: 'Kep. Derawan, TWA P. Sangalaki, P. Miang, Pangempang, P. Segajah, P. Ambalat, P. Nipah-Nipah',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pemprov Kaltim & Mitra Wisata Bahari',
      nilai: 'Peluang Resort, Ekowisata & Glamping Penyangga IKN',
      luas: '7 Destinasi Utama (Berau, Kutai Timur, Kukar, Bontang, PPU)',
      zonasi: 'Zona Pariwisata & Kawasan Konservasi Perairan (Perda Kaltim)',
      deskripsi: 'Wisata selam hiu paus dan pari manta (Derawan, Sangalaki, Miang), terumbu karang Pangempang, pulau pasir timbul Segajah, serta wisata teluk dekat IKN (Nipah-Nipah).',
      lat: 2.2855,
      lng: 118.2435
    },
    {
      no: '21',
      title: 'Potensi Minyak dan Gas Bumi Kalimantan Timur',
      provinsi: 'Kalimantan Timur',
      lokasi: 'WK Mahakam (PHM), WK Sanga Sanga (PHSS), WK Attaka (PHKT), Karamba, Blok Giga & Gula',
      sektor: 'Energi & Migas',
      pemrakarsa: 'SKK Migas, PHM, PHSS, PHKT & PT ISOG',
      nilai: 'Operasional Hulu Migas & Temuan Blok Baru 2026',
      luas: 'Perairan Lepas Pantai & Delta Mahakam – Samboja',
      zonasi: 'Zona Pertambangan Minyak dan Gas Bumi (Perda RZ Kaltim)',
      deskripsi: 'Lapangan legendaris (Handil, Bekapai, Tunu, Peciko, Sisi Nubi), Lapangan Sejadi, Lapangan Karamba penyuplai Kilang Balikpapan, serta temuan baru Blok Giga, Gula & Samboja.',
      lat: -0.7855,
      lng: 117.3455
    },
    {
      no: '22',
      title: 'Sentra Garam Ambulu (PT Sentra Garam Ambulu)',
      provinsi: 'Jawa Barat',
      lokasi: 'Desa Ambulu, Kec. Losari, Kab. Cirebon',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'PT Sentra Garam Ambulu (Model Inti-Plasma BUMP)',
      nilai: 'Investasi Rp 109 M | IRR 31,1% | NPV Rp 68,8 M | Payback 2,86 thn',
      luas: 'Luas Area 100 Ha (Masa Konsesi 80 tahun)',
      zonasi: 'Zona Perikanan / Penggaraman Pesisir (Perda RTRW Jabar)',
      deskripsi: 'Tambak garam modern berbasis geomembran dan teknologi tunnel (12 siklus/tahun, kapasitas 20.000 ton garam berkualitas tinggi/tahun) beserta laboratorium mutu.',
      lat: -6.8145,
      lng: 108.8125
    },
    {
      no: '23',
      title: 'Pengembangan Galangan Kapal Indramayu',
      provinsi: 'Jawa Barat',
      lokasi: 'Desa Pabean Udik, Kec. Indramayu, Kab. Indramayu',
      sektor: 'Kepelabuhanan',
      pemrakarsa: 'Skema KPBU / Public-Private Partnership (PPP)',
      nilai: 'CAPEX Rp 200 M | OPEX Rp 2,22 M | IRR 13,86% | NPV Rp 285,39 M | Payback 6 thn',
      luas: 'Area Efektif 1,7 Ha (Potensi Pengembangan hingga 5 Ha)',
      zonasi: 'Zona Pelabuhan / Jasa Maritim (Perda RTRW Jabar)',
      deskripsi: 'Pembangunan 5 jalur slipway modern, cradle, dan winch terpusat untuk pembangunan kapal baru, docking, perbaikan, dan sertifikasi (melayani 6.074 unit kapal di Indramayu).',
      lat: -6.3115,
      lng: 108.3295
    },
    {
      no: '24',
      title: 'Perikanan Tangkap Modern Jawa Barat',
      provinsi: 'Jawa Barat',
      lokasi: 'Pelabuhanratu, Cisolok, Pameungpeuk, Pangandaran, Indramayu, Subang, Cirebon',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Pemprov Jawa Barat / Mitra Perikanan',
      nilai: 'Modernisasi Armada, Cold Storage & TPI',
      luas: '7 Sentra Pelabuhan Perikanan Pantura & Pansela Jabar',
      zonasi: 'Zona Perikanan Tangkap & Pelabuhan Perikanan (Perda RTRW Jabar)',
      deskripsi: 'Modernisasi kapal smart fishing, pembangunan cold storage, fasilitas pembekuan ikan, industri pengolahan ekspor, dan sistem distribusi digital.',
      lat: -6.9895,
      lng: 106.5445
    },
    {
      no: '25',
      title: 'Budidaya Laut dan Tambak Modern Jawa Barat',
      provinsi: 'Jawa Barat',
      lokasi: 'Pantura (Indramayu, Subang, Karawang, Bekasi, Cirebon) & Pansela (Sukabumi–Pangandaran)',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Pemprov Jawa Barat / Mitra Akuakultur',
      nilai: 'Budidaya Intensif Berbasis IoT & AI',
      luas: 'Koridor Pesisir Utara & Selatan Jawa Barat',
      zonasi: 'Zona Perikanan Budidaya (Perda RTRW Jabar)',
      deskripsi: 'Budidaya udang vaname intensif dengan IPAL, budidaya kerapu, kakap, rumput laut, kekerangan, serta pusat pembenihan (hatchery) berbasis IoT.',
      lat: -6.2445,
      lng: 107.7855
    },
    {
      no: '26',
      title: 'Industri Pengolahan Hasil Laut & Hilirisasi Jabar',
      provinsi: 'Jawa Barat',
      lokasi: 'Indramayu, Subang, Karawang, Cirebon, Sukabumi, Pangandaran',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Pemprov Jawa Barat / Investor Hilirisasi',
      nilai: 'Hilirisasi Pangan & Bioteknologi Kelautan',
      luas: '6 Kabupaten Pesisir Strategis Jawa Barat',
      zonasi: 'Zona Industri / Pengolahan Hasil Perikanan',
      deskripsi: 'Industri pengalengan ikan, fillet & ikan beku IQF, pengolahan udang dan cumi, tepung/minyak ikan, serta kolagen dan gelatin bioteknologi kelautan.',
      lat: -6.7125,
      lng: 108.5565
    },
    {
      no: '27',
      title: 'Investasi Garam Industri Jawa Barat',
      provinsi: 'Jawa Barat',
      lokasi: 'Kab. Indramayu, Kab. Cirebon, dan Kab. Karawang',
      sektor: 'Industri Perikanan',
      pemrakarsa: 'Pemprov Jawa Barat / Investor Industri Garam',
      nilai: 'Revitalisasi & Pabrik Pemurnian Garam Industri',
      luas: 'Sentra Garam Pesisir Utara Jawa Barat',
      zonasi: 'Zona Penggaraman / Industri',
      deskripsi: 'Revitalisasi lahan produksi garam berbasis geomembran serta pembangunan pabrik pemurnian garam industri untuk kebutuhan pangan, farmasi, dan manufaktur.',
      lat: -6.3425,
      lng: 108.1655
    },
    {
      no: '28',
      title: 'Investasi Pariwisata Bahari Jawa Barat',
      provinsi: 'Jawa Barat',
      lokasi: 'Pangandaran, Batu Karas, Palabuhanratu, Ujung Genteng, Ciletuh, Rancabuaya, Cianjur Selatan',
      sektor: 'Wisata Bahari',
      pemrakarsa: 'Pemprov Jawa Barat / Investor Pariwisata',
      nilai: 'Resort Ekowisata, Marina & Wisata Surfing',
      luas: '7 Destinasi Unggulan Pesisir Selatan Jawa Barat',
      zonasi: 'Zona Pariwisata Bahari (Perda RTRW Jabar)',
      deskripsi: 'Pengembangan resort dan hotel berbasis ekowisata, marina dan fasilitas kapal wisata, wisata selam, surfing, serta wisata konservasi mangrove.',
      lat: -7.6945,
      lng: 108.6535
    },
    {
      no: '29',
      title: 'Energi Baru Terbarukan (EBT) Berbasis Laut Jabar',
      provinsi: 'Jawa Barat',
      lokasi: 'Perairan Selatan (Sukabumi, Garut, Tasikmalaya, Pangandaran) & Perairan Utara Jabar',
      sektor: 'Energi & Migas',
      pemrakarsa: 'Pemprov Jawa Barat / Pengembang EBT',
      nilai: 'Kajian & Pengembangan Energi Gelombang, Arus & Angin',
      luas: 'Wilayah Perairan Selatan & Utara Jawa Barat',
      zonasi: 'Zona Energi / Pemanfaatan Ruang Laut Terbarukan',
      deskripsi: 'Pemanfaatan energi gelombang dan arus laut di pesisir selatan Jawa Barat serta studi potensi angin lepas pantai dan PLTS terapung di perairan utara.',
      lat: -7.7525,
      lng: 107.8245
    },
    {
      no: '30',
      title: 'Ekonomi Karbon Biru & Ekosistem Pesisir Jabar',
      provinsi: 'Jawa Barat',
      lokasi: 'Pesisir Karawang, Subang, Indramayu, dan Bekasi',
      sektor: 'Energi & Migas',
      pemrakarsa: 'Pemprov Jawa Barat / Mitra Karbon Biru',
      nilai: 'Pembiayaan Berbasis Jasa Lingkungan & Restorasi',
      luas: 'Koridor Mangrove & Padang Lamun Pantura Jabar',
      zonasi: 'Zona Pengelolaan Ekosistem Pesisir (Perda RTRW Jabar)',
      deskripsi: 'Restorasi dan rehabilitasi mangrove, konservasi padang lamun, pengembangan proyek kredit karbon biru, dan wisata edukasi ekosistem pesisir.',
      lat: -6.0425,
      lng: 107.2855
    },
    {
      no: '31',
      title: 'Kawasan Berikat Nusantara (KBN) Marunda',
      provinsi: 'DKI Jakarta',
      lokasi: 'Kel. Marunda, Kec. Cilincing, Kota Administrasi Jakarta Utara',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'PT Kawasan Berikat Nusantara (Persero)',
      nilai: 'Proyek Strategis RPJPN, RPJMN & RIPIN',
      luas: 'Lahan Saleable 215 Ha | Non-Saleable 130 Ha',
      zonasi: 'Zona Industri & Zona Pelabuhan Laut (Perda RTRW DKI Jakarta)',
      deskripsi: 'Pengembangan jaringan tol laut, optimalisasi pelabuhan umum/khusus, reklamasi kawasan industri, tanggul pengaman pantai (Giant Sea Wall), serta IPAL terpadu.',
      lat: -6.1015,
      lng: 106.9585
    },
    {
      no: '33',
      title: 'Kawasan Industri Batang Terpadu (KITB)',
      provinsi: 'Jawa Tengah',
      lokasi: 'Kec. Gringsing, Kec. Banyuputih, dan Kec. Subah, Kab. Batang',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'Pengelola Kawasan Industri Terpadu Batang',
      nilai: 'Kluster Industri & Logistik Terintegrasi Pelabuhan',
      luas: 'Rencana Luas Kluster 13.100 Ha (Kavling Industri 56,31%, RTH 18,71%)',
      zonasi: 'Zona Pelabuhan Perikanan, Pariwisata, Pengelolaan Ekosistem & Perikanan Tangkap (Perda Jateng)',
      deskripsi: 'Kawasan industri logam dasar, kimia/farmasi, elektronik, otomotif, dan tekstil yang terhubung langsung dengan dry port, stasiun kereta api, dan pelabuhan.',
      lat: -6.9125,
      lng: 109.9645
    },
    {
      no: '34',
      title: 'Kawasan Industri Wijayakusuma (KIW)',
      provinsi: 'Jawa Tengah',
      lokasi: 'Kec. Tugu, Kec. Semarang Barat, dan Kec. Semarang Utara, Kota Semarang',
      sektor: 'Kawasan Industri',
      pemrakarsa: 'PT Kawasan Industri Wijayakusuma',
      nilai: '116 Tenant Terdaftar (88 Perusahaan Aktif Beroperasi)',
      luas: 'Rencana Luas 660 Ha (Koridor Semarang–Kendal)',
      zonasi: 'Zona Industri, Fasilitas Umum, Perikanan Tangkap & Pariwisata (Perda Jateng)',
      deskripsi: 'Ketersediaan lahan pengembangan dalam 3 area pada koridor Semarang–Kendal dengan utilitas industri lengkap, pengolahan limbah, dan akses logistik pelabuhan.',
      lat: -6.9685,
      lng: 110.3485
    }
  ];

  // Populate Dropdown Lokasi di Formulir
  const fLokasiSelect = document.getElementById('fLokasi');
  if (fLokasiSelect) {
    profilesData.forEach(item => {
      const opt = document.createElement('option');
      opt.value = `[Profil ${item.no} - ${item.provinsi}] ${item.title}`;
      opt.textContent = `[${item.no}] ${item.title} (${item.provinsi})`;
      fLokasiSelect.appendChild(opt);
    });
  }

  // 4. Navigasi Halaman Terpisah Sektor (Home View vs Sector Page View)
  const homeView = document.getElementById('homeView');
  const sectorPageView = document.getElementById('sectorPageView');
  const backToHomeBtn = document.getElementById('backToHomeBtn');
  const brandHomeLink = document.getElementById('brandHomeLink');
  const sectorCards = document.querySelectorAll('.sector-min-card');
  const switcherPills = document.querySelectorAll('#sectorSwitcherPills button');
  const spKicker = document.getElementById('spKicker');
  const spTitle = document.getElementById('spTitle');
  const spCount = document.getElementById('spCount');
  const spSearchInput = document.getElementById('spSearchInput');
  const simpleNameList = document.getElementById('simpleNameList');

  let activeSectorName = null;
  let ovMap = null;

  function renderSimpleSectorList() {
    if (!activeSectorName || !simpleNameList) return;
    const kw = (spSearchInput ? spSearchInput.value : '').toLowerCase().trim();

    const filtered = profilesData.filter(item => {
      const matchSec = item.sektor === activeSectorName;
      const hay = `${item.no} ${item.title} ${item.provinsi} ${item.lokasi} ${item.pemrakarsa}`.toLowerCase();
      return matchSec && (!kw || hay.includes(kw));
    });

    if (spCount) {
      spCount.textContent = `Menampilkan ${filtered.length} lokasi / pemrakarsa`;
    }

    if (filtered.length === 0) {
      simpleNameList.innerHTML = `<p style="color:#64748b;padding:18px 0;">Tidak ditemukan nama lokasi atau perusahaan yang sesuai.</p>`;
      return;
    }

    // Tampilan simpel: Nomor, Nama Lokasi/Perusahaan, Provinsi -> Klik buka Katalog Bergambar
    simpleNameList.innerHTML = filtered.map(item => `
      <button type="button" class="simple-name-row" data-no="${item.no}">
        <div class="sn-left">
          <span class="sn-badge">PROFIL ${item.no}</span>
          <div>
            <span class="sn-title">${item.title}</span>
            <span class="sn-sub">${item.pemrakarsa}</span>
          </div>
        </div>
        <div class="sn-right">
          <span class="sn-prov">${item.provinsi}</span>
          <span class="sn-cta">Buka Katalog &rarr;</span>
        </div>
      </button>
    `).join('');

    simpleNameList.querySelectorAll('.simple-name-row').forEach(row => {
      row.addEventListener('click', () => openDetailModal(row.dataset.no));
    });
  }

  function openSectorPage(sectorName, updateHash = true) {
    activeSectorName = sectorName;
    if (homeView) homeView.hidden = true;
    if (sectorPageView) sectorPageView.hidden = false;

    if (spKicker) spKicker.textContent = `DIREKTORI SEKTOR • ${sectorName.toUpperCase()}`;
    if (spTitle) spTitle.textContent = `Sektor ${sectorName}`;
    if (spSearchInput) spSearchInput.value = '';

    switcherPills.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.sektor === sectorName);
    });

    renderSimpleSectorList();
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (updateHash) {
      history.replaceState(null, '', `#sektor=${encodeURIComponent(sectorName)}`);
    }
  }

  function showHomeView(targetHash = '') {
    activeSectorName = null;
    if (sectorPageView) sectorPageView.hidden = true;
    if (homeView) homeView.hidden = false;

    if (ovMap) {
      setTimeout(() => ovMap.invalidateSize(), 120);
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

  sectorCards.forEach(card => {
    card.addEventListener('click', () => openSectorPage(card.dataset.sektor));
  });

  switcherPills.forEach(btn => {
    btn.addEventListener('click', () => openSectorPage(btn.dataset.sektor));
  });

  if (backToHomeBtn) {
    backToHomeBtn.addEventListener('click', () => showHomeView('#sektor'));
  }

  if (brandHomeLink) {
    brandHomeLink.addEventListener('click', e => {
      e.preventDefault();
      showHomeView('#beranda');
    });
  }

  document.querySelectorAll('#mainNav a[data-nav="home"]').forEach(link => {
    link.addEventListener('click', e => {
      if (sectorPageView && !sectorPageView.hidden) {
        e.preventDefault();
        showHomeView(link.getAttribute('href'));
      }
    });
  });

  if (spSearchInput) {
    spSearchInput.addEventListener('input', renderSimpleSectorList);
  }

  // 5. Modal Katalog Lengkap + Foto & Citra Satelit e-Sea Map
  const detailModal = document.getElementById('detailModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  let modalMap = null;
  let modalMarker = null;

  function openDetailModal(no) {
    const item = profilesData.find(p => p.no === no);
    if (!item || !detailModal) return;

    const bannerImg = document.getElementById('modalBannerImg');
    const fbUrl = fallbackImages[item.sektor] || fallbackImages['Wisata Bahari'];
    bannerImg.onerror = function() { this.onerror = null; this.src = fbUrl; };
    bannerImg.src = item.image || sectorImages[item.sektor] || fbUrl;

    document.getElementById('modalBadge').textContent = `PROFIL ${item.no} • PROVINSI ${item.provinsi.toUpperCase()}`;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalLoc').textContent = item.lokasi;
    document.getElementById('modalPemrakarsa').textContent = item.pemrakarsa;
    document.getElementById('modalSektor').textContent = item.sektor;
    document.getElementById('modalLuas').textContent = item.luas;
    document.getElementById('modalNilai').textContent = item.nilai;
    document.getElementById('modalZonasi').textContent = item.zonasi;
    document.getElementById('modalCoord').textContent = `${item.lat.toFixed(4)}°, ${item.lng.toFixed(4)}°`;
    document.getElementById('modalDesc').textContent = item.deskripsi;

    const gmapsLink = document.getElementById('modalGmapsLink');
    if (gmapsLink) {
      gmapsLink.href = `https://www.google.com/maps?q=${item.lat},${item.lng}`;
    }

    const modalInvestBtn = document.getElementById('modalInvestBtn');
    if (modalInvestBtn) {
      modalInvestBtn.onclick = () => {
        closeDetailModal();
        showHomeView('#minat');
        if (fLokasiSelect) {
          fLokasiSelect.value = `[Profil ${item.no} - ${item.provinsi}] ${item.title}`;
        }
      };
    }

    detailModal.classList.add('open');
    detailModal.setAttribute('aria-hidden', 'false');

    setTimeout(() => {
      if (!modalMap && typeof L !== 'undefined') {
        modalMap = L.map('modalMiniMap', {
          center: [item.lat, item.lng],
          zoom: 13
        });

        L.tileLayer(
          'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
          { attribution: 'e-Sea Map Satelit (Esri World Imagery) | LPRL Serang', maxZoom: 18 }
        ).addTo(modalMap);
      }

      if (modalMap) {
        modalMap.invalidateSize();
        modalMap.setView([item.lat, item.lng], 13);
        if (modalMarker) modalMap.removeLayer(modalMarker);
        modalMarker = L.marker([item.lat, item.lng])
          .addTo(modalMap)
          .bindPopup(`<strong>[${item.no}] ${item.title}</strong><br>${item.provinsi}`)
          .openPopup();
      }
    }, 180);
  }

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove('open');
    detailModal.setAttribute('aria-hidden', 'true');
  }

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeDetailModal);
  if (detailModal) {
    detailModal.addEventListener('click', e => {
      if (e.target === detailModal) closeDetailModal();
    });
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDetailModal();
  });

  // 6. Peta Sebaran Satelit (Esri World Imagery) + Filter Provinsi & Keterangan
  const overviewMapEl = document.getElementById('overviewMap');
  const mapProvBtns = document.querySelectorAll('.map-prov-btn');
  const mapIndexList = document.getElementById('mapIndexList');
  const mapLegendTitle = document.getElementById('mapLegendTitle');

  if (overviewMapEl && typeof L !== 'undefined') {
    ovMap = L.map('overviewMap', {
      center: [-4.5, 111.5],
      zoom: 5
    });

    // Citra Satelit resolusi tinggi agar daratan, perairan & pulau kecil terlihat jelas hingga zoom dalam
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'e-Sea Map Satelit • Imagery &copy; Esri, Maxar, Earthstar Geographics | LPRL Serang', maxZoom: 18 }
    ).addTo(ovMap);

    const markersLayer = L.layerGroup().addTo(ovMap);
    const markerRefs = {};

    function updateOverviewMap(provFilter) {
      markersLayer.clearLayers();
      const subset = provFilter === 'all'
        ? profilesData
        : profilesData.filter(p => p.provinsi === provFilter);

      if (mapLegendTitle) {
        mapLegendTitle.textContent = provFilter === 'all'
          ? `Daftar Titik Lokasi (${subset.length} Profil)`
          : `Titik Lokasi Provinsi ${provFilter} (${subset.length} Profil)`;
      }

      const bounds = [];

      subset.forEach(item => {
        const col = sectorColors[item.sektor] || '#0284c7';
        const icon = L.divIcon({
          className: 'ov-pin',
          html: `<div style="background:${col};color:#fff;font-weight:800;font-size:10px;width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.45);">${item.no}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13]
        });

        const marker = L.marker([item.lat, item.lng], { icon }).addTo(markersLayer);
        marker.bindPopup(`
          <div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:220px;">
            <span style="background:${col};color:#fff;font-size:10px;font-weight:800;padding:2px 7px;border-radius:4px;">PROFIL ${item.no} • ${item.provinsi}</span>
            <h4 style="margin:6px 0 4px;color:#0369a1;font-size:13.5px;">${item.title}</h4>
            <p style="margin:0 0 8px;font-size:11.5px;color:#475569;">${item.nilai}</p>
            <button type="button" class="popup-detail-btn" data-no="${item.no}" style="width:100%;background:#0284c7;color:#fff;border:none;padding:7px;border-radius:6px;font-weight:700;font-size:11.5px;cursor:pointer;">Buka Katalog Lengkap</button>
          </div>
        `);

        marker.on('popupopen', e => {
          const popupNode = e.popup.getElement();
          if (!popupNode) return;
          const btn = popupNode.querySelector('.popup-detail-btn');
          if (btn) {
            btn.addEventListener('click', () => openDetailModal(btn.dataset.no));
          }
        });

        markerRefs[item.no] = marker;
        bounds.push([item.lat, item.lng]);
      });

      if (bounds.length > 0) {
        if (provFilter === 'all') {
          ovMap.setView([-4.5, 111.5], 5);
        } else {
          ovMap.fitBounds(bounds, { padding: [45, 45], maxZoom: 10 });
        }
      }

      if (mapIndexList) {
        mapIndexList.innerHTML = subset.map(item => {
          const col = sectorColors[item.sektor] || '#0284c7';
          return `
            <button type="button" class="map-index-item" data-no="${item.no}">
              <span class="idx-pin" style="background:${col};">${item.no}</span>
              <span class="idx-text">
                <strong>${item.title}</strong>
                <span>${item.provinsi} • ${item.sektor}</span>
              </span>
            </button>
          `;
        }).join('');

        mapIndexList.querySelectorAll('.map-index-item').forEach(btn => {
          btn.addEventListener('click', () => {
            const no = btn.dataset.no;
            const m = markerRefs[no];
            if (m) {
              ovMap.setView(m.getLatLng(), 11);
              m.openPopup();
            }
          });
        });
      }
    }

    mapProvBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        mapProvBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateOverviewMap(btn.dataset.prov);
      });
    });

    updateOverviewMap('all');
  }

  // 7. Formulir Minat Investasi -> Email & WhatsApp
  const interestForm = document.getElementById('interestForm');
  const btnWaSubmit = document.getElementById('btnWaSubmit');
  const formStatus = document.getElementById('formStatus');

  function getValues() {
    return {
      nama: document.getElementById('fNama').value.trim(),
      instansi: document.getElementById('fInstansi').value.trim(),
      telp: document.getElementById('fTelp').value.trim(),
      email: document.getElementById('fEmail').value.trim(),
      lokasi: document.getElementById('fLokasi').value,
      pesan: document.getElementById('fPesan').value.trim()
    };
  }

  if (interestForm && formStatus) {
    interestForm.addEventListener('submit', e => {
      e.preventDefault();
      const v = getValues();
      const subject = encodeURIComponent(`[Minat Investasi Ruang Laut] ${v.lokasi} - ${v.instansi}`);
      const body = encodeURIComponent(
        `Yth. Kepala Loka Penataan Ruang Laut Serang,\n\n` +
        `Kami menyampaikan minat investasi / permohonan informasi kesesuaian ruang laut (KKPRL):\n\n` +
        `Nama PIC         : ${v.nama}\n` +
        `Instansi/PT      : ${v.instansi}\n` +
        `No. Telp / WA    : ${v.telp}\n` +
        `Email            : ${v.email}\n` +
        `Lokasi Diminati  : ${v.lokasi}\n\n` +
        `Rencana Investasi:\n${v.pesan}\n\n` +
        `Hormat kami,\n${v.nama}`
      );
      window.location.href = `mailto:lprlserang@kkp.go.id?subject=${subject}&body=${body}`;
      formStatus.textContent = 'Membuka aplikasi email menuju lprlserang@kkp.go.id...';
    });
  }

  if (btnWaSubmit && interestForm && formStatus) {
    btnWaSubmit.addEventListener('click', () => {
      if (!interestForm.checkValidity()) {
        interestForm.reportValidity();
        return;
      }
      const v = getValues();
      const msg = encodeURIComponent(
        `Halo Tim LPRL Serang, saya berminat pada peluang investasi dari *Katalog Profil Investasi Ruang Laut 2026*:\n\n` +
        `*Nama:* ${v.nama}\n` +
        `*Instansi/Perusahaan:* ${v.instansi}\n` +
        `*No. Telp/WA:* ${v.telp}\n` +
        `*Email:* ${v.email}\n` +
        `*Lokasi Diminati:* ${v.lokasi}\n` +
        `*Rencana Investasi:* ${v.pesan}`
      );
      window.open(`https://wa.me/6281310898655?text=${msg}`, '_blank', 'noopener,noreferrer');
      formStatus.textContent = 'Membuka WhatsApp layanan LPRL Serang (0813-1089-8655)...';
    });
  }

  // 8. Cek Hash URL saat halaman dimuat
  if (window.location.hash.startsWith('#sektor=')) {
    const secParam = decodeURIComponent(window.location.hash.replace('#sektor=', ''));
    if (profilesData.some(p => p.sektor === secParam)) {
      openSectorPage(secParam, false);
    }
  }
});
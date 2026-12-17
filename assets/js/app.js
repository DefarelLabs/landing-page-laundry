/**
 * ============================================================================
 * KONFIGURASI UTAMA PERMANA LAUNDRY
 * Data layanan disinkronkan langsung dengan tabel `layanan` (layanan.sql /
 * database `usi8f6j1_dbkasirlaundry1`).
 * ============================================================================
 */
const PERMANA_CONFIG = {
  contact: {
    businessName: 'Permana Laundry',
    whatsappNumber: '6289691502028',
    whatsappDisplay: '0896-9150-2028',
    email: 'permanalaundry@gmail.com',
    address:
      'Jl. Pesantren I No.52, RT.002/RW.007, Kreo Selatan, Kec. Larangan, Kota Tangerang, Banten 15156',
    operationalHours: 'Senin – Minggu: 11.00 – 00.00 WIB',
    serviceModeLabel: 'Drop-Off & Ambil di Outlet',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7932.360550585235!2d106.73899692207634!3d-6.239955600911147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f101d108bbef%3A0xebab601b5e57cbb4!2sPermana%20Laundry!5e0!3m2!1sid!2sid!4v1795077276826!5m2!1sid!2sid',
  },

  // Minimal order khusus jika pesanan mengandung layanan kiloan / baju (tipe_hitungan: 'kilo')
  minOrderKiloan: 20000,

  categories: [
    { id: 'all', name: 'Semua Layanan' },
    { id: 'kiloan', name: 'Laundry Kiloan & Paket' },
    { id: 'setrika', name: 'Setrika Uap' },
    { id: 'satuan', name: 'Cuci Satuan & Apparel' },
    { id: 'bedcover', name: 'Bedcover & Linen' },
  ],

  /**
   * 17 Layanan Aktif — Sinkron 100% dengan `layanan.sql`
   * Kolom SQL: id, kode, nama, harga_per_kg, durasi_jam, tipe_hitungan, label_durasi, aktif
   */
  services: [
    // --- Kategori: Laundry Kiloan & Paket ---
    {
      sqlId: 1,
      id: 'reguler',
      kode: 'reguler',
      categoryId: 'kiloan',
      name: 'Cuci Reguler',
      price: 7000,
      durasi_jam: 72,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 3,
      badge: 'Terlaris',
      description:
        'Layanan cuci komplit standar (cuci higienis 1 mesin 1 pelanggan, pengeringan 100%, setrika uap rapi, dan lipat kemasan).',
    },
    {
      sqlId: 4,
      id: '2day',
      kode: '2day',
      categoryId: 'kiloan',
      name: 'Cuci 2 Day',
      price: 8000,
      durasi_jam: 48,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '2 Hari',
      aktif: 1,
      defaultQty: 3,
      badge: '2 Hari',
      description:
        'Pilihan pas di antara reguler dan express. Cucian bersih, kering penuh mesin dryer, dan setrika uap rapi selesai dalam 48 jam.',
    },
    {
      sqlId: 2,
      id: 'express',
      kode: 'express',
      categoryId: 'kiloan',
      name: 'Cuci Express',
      price: 10000,
      durasi_jam: 24,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '1 Hari',
      aktif: 1,
      defaultQty: 3,
      badge: 'Favorit',
      description:
        'Solusi cuci + kering + setrika uap selesai dalam 1 hari (24 jam) dengan standar kebersihan dan kerapian maksimal.',
    },
    {
      sqlId: 3,
      id: 'kilat',
      kode: 'kilat',
      categoryId: 'kiloan',
      name: 'Cuci Kilat',
      price: 14000,
      durasi_jam: 6,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '6 Jam',
      aktif: 1,
      defaultQty: 2,
      badge: 'Super Kilat',
      description:
        'Prioritas mesin cuci dan pengering khusus untuk kebutuhan mendesak. Pakaian dicuci, disetrika uap, dan siap diambil dalam 6 jam.',
    },
    {
      sqlId: 9,
      id: 'bulanan',
      kode: 'bulanan',
      categoryId: 'kiloan',
      name: 'Bulanan',
      price: 250000,
      durasi_jam: 72,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: 'Paket Bulanan',
      description:
        'Paket langganan laundry bulanan lebih hemat dan praktis untuk kebutuhan rutin keluarga maupun anak kost dengan estimasi pengerjaan 3 hari.',
    },

    // --- Kategori: Setrika Uap ---
    {
      sqlId: 6,
      id: 'setrika',
      kode: 'setrika',
      categoryId: 'setrika',
      name: 'Setrika Reguler',
      price: 6000,
      durasi_jam: 72,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 4,
      badge: 'Hemat',
      description:
        'Khusus pakaian yang sudah dicuci di rumah. Disetrika licin menggunakan boiler uap anti gosong dan dilipat rapi (3 hari).',
    },
    {
      sqlId: 7,
      id: 'setrika-e',
      kode: 'setrika-e',
      categoryId: 'setrika',
      name: 'Setrika Express',
      price: 8000,
      durasi_jam: 24,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '1 Hari',
      aktif: 1,
      defaultQty: 3,
      badge: '1 Hari',
      description:
        'Layanan setrika uap cepat selesai dalam 24 jam. Cocok untuk tumpukan kemeja dan pakaian kerja agar siap dipakai esok hari.',
    },
    {
      sqlId: 8,
      id: 'setrika-k',
      kode: 'setrika-k',
      categoryId: 'setrika',
      name: 'Setrika Kilat',
      price: 10000,
      durasi_jam: 6,
      tipe_hitungan: 'kilo',
      unit: 'kg',
      duration: '6 Jam',
      aktif: 1,
      defaultQty: 2,
      badge: 'Kilat',
      description:
        'Layanan setrika uap prioritas selesai dalam 6 jam, pakaian licin presisi dan siap langsung masuk lemari.',
    },

    // --- Kategori: Cuci Satuan & Apparel ---
    {
      sqlId: 5,
      id: 'satuan',
      kode: 'satuan',
      categoryId: 'satuan',
      name: 'Cuci Satuan',
      price: 10000,
      durasi_jam: 72,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: null,
      description:
        'Perawatan satuan per potong untuk item pakaian khusus yang membutuhkan perhatian ekstra agar warna dan bentuk tetap terjaga.',
    },
    {
      sqlId: 12,
      id: 'jas',
      kode: 'jas',
      categoryId: 'satuan',
      name: 'Blazer Jas',
      price: 25000,
      durasi_jam: 72,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: 'Formal Care',
      description:
        'Teknik pencucian khusus menjaga struktur bahu, lapisan dalam, dan kerah blazer/jas formal, di-finishing setrika uap dan hanger.',
    },
    {
      sqlId: 14,
      id: 'handuk',
      kode: 'handuk',
      categoryId: 'satuan',
      name: 'Handuk Express',
      price: 10000,
      durasi_jam: 24,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: 'Express',
      description:
        'Pencucian antibakteri dan pengeringan penuh untuk handuk mandi agar kembali lembut, higienis, bebas apek dalam 1 hari.',
    },

    // --- Kategori: Bedcover & Linen ---
    {
      sqlId: 11,
      id: 'seprai',
      kode: 'seprai',
      categoryId: 'bedcover',
      name: 'Seprai Single',
      price: 10000,
      durasi_jam: 72,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '3 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: null,
      description:
        'Cuci bersih dan setrika uap licin untuk seprai ukuran single agar tidur lebih nyaman dan segar.',
    },
    {
      sqlId: 13,
      id: 'selimut',
      kode: 'selimut',
      categoryId: 'bedcover',
      name: 'Selimut Express',
      price: 20000,
      durasi_jam: 24,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Hari',
      aktif: 1,
      defaultQty: 1,
      badge: 'Express',
      description:
        'Pencucian lembut selesai 1 hari (24 jam) menjaga kelembutan bulu dan serat selimut tanpa merusak tekstur kain.',
    },
    {
      sqlId: 16,
      id: 'bedcover2',
      kode: 'bedcover2',
      categoryId: 'bedcover',
      name: 'Bedcover 2',
      price: 30000,
      durasi_jam: 168,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Minggu',
      aktif: 1,
      defaultQty: 1,
      badge: null,
      description:
        'Perawatan pencucian tabung besar untuk bedcover ukuran medium/single agar dakron tidak menggumpal dan bersih menyeluruh.',
    },
    {
      sqlId: 17,
      id: 'bedcover3',
      kode: 'bedcover3',
      categoryId: 'bedcover',
      name: 'Queen Bed',
      price: 35000,
      durasi_jam: 168,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Minggu',
      aktif: 1,
      defaultQty: 1,
      badge: null,
      description:
        'Perawatan menyeluruh untuk bedcover ukuran Queen agar kembali mengembang empuk, higienis, dan bebas tungau.',
    },
    {
      sqlId: 15,
      id: 'bedcover1',
      kode: 'bedcover1',
      categoryId: 'bedcover',
      name: 'King Bed',
      price: 40000,
      durasi_jam: 168,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Minggu',
      aktif: 1,
      defaultQty: 1,
      badge: 'Terlaris',
      description:
        'Pencucian intensif kapasitas besar khusus bedcover ukuran King, dikeringkan sempurna dan dikemas plastik rapi.',
    },
    {
      sqlId: 10,
      id: 'bedcover',
      kode: 'bedcover',
      categoryId: 'bedcover',
      name: 'Bedcover 1 Set',
      price: 50000,
      durasi_jam: 168,
      tipe_hitungan: 'satuan',
      unit: 'pcs',
      duration: '1 Minggu',
      aktif: 1,
      defaultQty: 1,
      badge: 'Komplit',
      description:
        'Paket lengkap perawatan bedcover beserta kelengkapan seprai dan sarung bantal dalam satu penanganan higienis.',
    },
  ],

  quickBundles: [
    {
      label: 'Paket Anak Kost (3 kg)',
      items: [{ serviceId: 'reguler', qty: 3 }],
    },
    {
      label: 'Keluarga + King Bed',
      items: [
        { serviceId: 'reguler', qty: 5 },
        { serviceId: 'bedcover1', qty: 1 },
      ],
    },
    {
      label: 'Cuci Kilat 6 Jam (2 kg)',
      items: [{ serviceId: 'kilat', qty: 2 }],
    },
    {
      label: 'Kerja & Jas Formal',
      items: [
        { serviceId: 'express', qty: 2 },
        { serviceId: 'jas', qty: 1 },
      ],
    },
  ],

  stats: [
    {
      id: 'pelanggan',
      target: 500,
      current: 0,
      suffix: '+',
      label: 'Pelanggan Puas',
      sublabel: 'Keluarga & pekerja di Kota Tangerang',
    },
    {
      id: 'tepat-waktu',
      target: 99,
      current: 0,
      suffix: '%',
      label: 'Selesai Tepat Waktu',
      sublabel: 'Komitmen jadwal pengambilan transparan',
    },
    {
      id: 'rating',
      target: 4.9,
      current: 0,
      suffix: '/5',
      label: 'Rating Kepuasan',
      sublabel: 'Berdasarkan ulasan pelanggan outlet',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Antar ke Outlet',
      description:
        'Bawa pakaian kotor Anda ke outlet Permana Laundry atau konfirmasi estimasi dulu via WhatsApp.',
    },
    {
      step: '02',
      title: 'Timbang & Sortir',
      description:
        'Pakaian ditimbang transparan di depan Anda dan dipisahkan berdasarkan warna serta jenis kain.',
    },
    {
      step: '03',
      title: 'Cuci & Setrika Uap',
      description:
        'Diproses 1 mesin 1 pelanggan, dikeringkan penuh, lalu disetrika uap boiler anti gosong.',
    },
    {
      step: '04',
      title: 'Siap Diambil',
      description:
        'Anda mendapat notifikasi saat pesanan selesai dan siap diambil dalam kemasan rapi & wangi.',
    },
  ],

  testimonials: [
    {
      id: 'testi-1',
      rating: 5,
      serviceUsed: 'Cuci Reguler',
      quote:
        'Sudah langganan lebih dari setahun. Hasil lipatannya rapi banget, wanginya awet di lemari, dan belum pernah ada baju yang tertukar.',
      initials: 'AR',
      name: 'Andini Rahmawati',
      role: 'Karyawan Swasta — Tangerang',
    },
    {
      id: 'testi-2',
      rating: 5,
      serviceUsed: 'Cuci Kilat (6 Jam)',
      quote:
        'Penyelamat pas butuh kemeja kerja mendadak. Pagi taruh jam 11, sore sudah beres, wangi, dan licin setrika uap.',
      initials: 'BP',
      name: 'Bima Pratama',
      role: 'Warga Larangan, Tangerang',
    },
    {
      id: 'testi-3',
      rating: 5,
      serviceUsed: 'King Bed',
      quote:
        'Bedcover ukuran king dicuci di sini hasilnya mengembang lagi dan bersih total. Dikemas pakai plastik rapi jadi gampang disimpan.',
      initials: 'SN',
      name: 'Siti Nurhaliza',
      role: 'Ibu Rumah Tangga — Kreo Selatan',
    },
  ],

  faqs: [
    {
      question: 'Apakah cucian saya dicampur dengan pakaian pelanggan lain?',
      answer:
        'Tidak pernah. Permana Laundry menerapkan standar 1 mesin cuci untuk 1 pelanggan (tidak dicampur), sehingga kebersihan lebih terjaga dan meminimalkan risiko pakaian tertukar atau kelunturan.',
    },
    {
      question: 'Apakah tersedia layanan antar-jemput atau harus datang ke outlet?',
      answer:
        'Saat ini kami berfokus pada layanan Drop-Off & Ambil Langsung di outlet agar penimbangan digital dapat disaksikan secara transparan dan pesanan langsung diproses tanpa menunggu jadwal kurir.',
    },
    {
      question: 'Apakah ada minimal order untuk laundry di Permana Laundry?',
      answer:
        'Untuk layanan laundry kiloan dan setrika uap kiloan (yang berhubungan dengan cucian baju), minimal order adalah Rp 20.000. Namun untuk layanan satuan seperti Cuci Satuan, Seprai Single, Handuk Express, Blazer Jas, Selimut, maupun Bedcover tetap bisa dipesan meski nominalnya di bawah Rp 20.000.',
    },
    {
      question: 'Bagaimana jika hujan terus-menerus, apakah cucian tetap kering tepat waktu?',
      answer:
        'Ya, seluruh proses pengeringan di Permana Laundry menggunakan mesin pengering komersial (dryer) berkapasitas besar hingga kering 100%, sehingga pakaian tidak bergantung pada cuaca dan bebas bau apek.',
    },
  ],
};

/**
 * ============================================================================
 * ALPINE.JS APPLICATION STATE & METHODS
 * ============================================================================
 */
function laundryApp() {
  return {
    // --- Navigasi & Tema ---
    darkMode: document.documentElement.classList.contains('dark'),
    mobileMenuOpen: false,
    scrollProgress: 0,
    showBackToTop: false,
    activeSection: 'home',

    // --- Hero Machine Simulator ---
    activeMachineMode: 'wash',
    machineAutoTimer: null,
    heroMachineModes: [
      {
        id: 'wash',
        label: '1. Cuci Higienis',
        rpm: '800 RPM',
        temp: 'Air UV 40°C',
        detail: '1 mesin 1 pelanggan dengan deterjen antibakteri lembut di serat kain.',
      },
      {
        id: 'dry',
        label: '2. Kering 100%',
        rpm: 'Dryer Pro',
        temp: 'Sirkulasi 60°C',
        detail: 'Pengeringan penuh tanpa jemur matahari, bebas debu jalanan & bau apek.',
      },
      {
        id: 'iron',
        label: '3. Setrika Uap',
        rpm: 'Steam Boiler',
        temp: 'Uap Halus',
        detail: 'Licin presisi tanpa risiko kain mengilap atau gosong, siap pakai.',
      },
    ],

    // --- Marquee & Data Statis ---
    marqueeHighlights: [
      '1 Mesin 1 Pelanggan',
      'Timbangan Digital Akurat',
      'Setrika Uap Boiler Anti Gosong',
      'Pengeringan Penuh 100% Bebas Apek',
      'Cuci Kilat 6 Jam',
      '17 Pilihan Layanan Lengkap',
    ],

    stats: PERMANA_CONFIG.stats.map((s) => ({ ...s })),
    statsAnimated: false,
    processSteps: PERMANA_CONFIG.processSteps,

    // --- Services & Filter ---
    categories: PERMANA_CONFIG.categories,
    services: PERMANA_CONFIG.services.filter((s) => s.aktif === 1),
    activeCategory: 'all',
    serviceSearch: '',

    // --- Kalkulator Estimasi Harga & Minimal Order ---
    minOrderKiloan: PERMANA_CONFIG.minOrderKiloan,
    selectedServiceId: 'reguler',
    inputQty: 3,
    cart: [],
    calculatorFeedback: '',
    feedbackTimer: null,
    toastMessage: '',
    toastTimer: null,
    pricePulse: false,
    copySuccess: false,
    orderNote: '',
    quickBundles: PERMANA_CONFIG.quickBundles,

    // --- Testimoni, FAQ & Kontak ---
    testimonials: PERMANA_CONFIG.testimonials,
    faqs: PERMANA_CONFIG.faqs,
    openFaqIndex: 0,
    contact: PERMANA_CONFIG.contact,

    // --- Lifecycle Init ---
    init() {
      const handleScroll = () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight =
          document.documentElement.scrollHeight - document.documentElement.clientHeight;
        this.scrollProgress =
          docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
        this.showBackToTop = scrollTop > 450;

        const sectionIds = ['home', 'about', 'services', 'check-price', 'testimoni', 'contact'];
        for (let i = sectionIds.length - 1; i >= 0; i--) {
          const el = document.getElementById(sectionIds[i]);
          if (el && scrollTop >= el.offsetTop - 160) {
            this.activeSection = sectionIds[i];
            break;
          }
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      handleScroll();

      this.startMachineAutoCycle();

      this.$watch('selectedServiceId', () => {
        const srv = this.selectedService;
        if (srv) {
          this.inputQty = srv.defaultQty || (srv.unit === 'pcs' ? 1 : 3);
        }
      });

      if (this.$refs.statsContainer) {
        const statsObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !this.statsAnimated) {
                this.statsAnimated = true;
                this.animateStats();
                statsObserver.disconnect();
              }
            });
          },
          { threshold: 0.3 }
        );
        statsObserver.observe(this.$refs.statsContainer);
      }
    },

    // --- Hero Machine Simulator Controls ---
    startMachineAutoCycle() {
      if (this.machineAutoTimer) clearInterval(this.machineAutoTimer);
      this.machineAutoTimer = setInterval(() => {
        const ids = this.heroMachineModes.map((m) => m.id);
        const nextIdx = (ids.indexOf(this.activeMachineMode) + 1) % ids.length;
        this.activeMachineMode = ids[nextIdx];
      }, 4500);
    },

    selectMachineMode(modeId) {
      this.activeMachineMode = modeId;
      this.startMachineAutoCycle();
    },

    // --- Computed Getters ---
    get currentMachineMode() {
      return (
        this.heroMachineModes.find((m) => m.id === this.activeMachineMode) ||
        this.heroMachineModes[0]
      );
    },

    get heroPreviewServices() {
      const targetCodes = ['reguler', 'express', 'kilat'];
      return targetCodes
        .map((code) => this.services.find((s) => s.kode === code))
        .filter(Boolean);
    },

    get filterableCategories() {
      return this.categories.filter((c) => c.id !== 'all');
    },

    get filteredServices() {
      const keyword = this.serviceSearch.trim().toLowerCase();
      if (keyword !== '') {
        return this.services.filter(
          (s) =>
            s.name.toLowerCase().includes(keyword) ||
            s.kode.toLowerCase().includes(keyword) ||
            s.description.toLowerCase().includes(keyword) ||
            s.duration.toLowerCase().includes(keyword)
        );
      }
      if (this.activeCategory === 'all') {
        return this.services;
      }
      return this.services.filter((s) => s.categoryId === this.activeCategory);
    },

    get selectedService() {
      return this.services.find((s) => s.id === this.selectedServiceId) || this.services[0];
    },

    get selectedServiceSubtotal() {
      const srv = this.selectedService;
      const qty = parseFloat(this.inputQty);
      if (!srv || isNaN(qty) || qty <= 0) return 0;
      return srv.price * qty;
    },

    // Validasi preview saat memilih layanan kiloan di bawah Rp 20.000
    get isSelectedBelowMinOrder() {
      const srv = this.selectedService;
      if (!srv || srv.tipe_hitungan !== 'kilo') return false;
      const subtotal = this.selectedServiceSubtotal;
      return subtotal > 0 && subtotal < this.minOrderKiloan;
    },

    get selectedMinOrderShortage() {
      if (!this.isSelectedBelowMinOrder) return 0;
      return this.minOrderKiloan - this.selectedServiceSubtotal;
    },

    get quickQtyPresets() {
      const srv = this.selectedService;
      if (!srv) return [2, 3, 5];
      if (srv.kode === 'bulanan' || srv.unit === 'pcs') {
        return [1, 2, 3, 5];
      }
      return [2, 3, 5, 10];
    },

    get dynamicQtyLabel() {
      const srv = this.selectedService;
      if (!srv) return 'Estimasi Berat (kg)';
      if (srv.kode === 'bulanan') return 'Jumlah Paket (kg / paket)';
      return srv.unit === 'pcs' ? 'Jumlah Item (pcs)' : 'Estimasi Berat (kg)';
    },

    get totalEstimate() {
      return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    },

    get hasKiloanItem() {
      return this.cart.some((item) => item.tipe_hitungan === 'kilo');
    },

    get kiloanSubtotal() {
      return this.cart
        .filter((item) => item.tipe_hitungan === 'kilo')
        .reduce((sum, item) => sum + item.price * item.qty, 0);
    },

    // Minimal Rp 20.000 aktif hanya jika ada layanan kiloan/baju dalam keranjang
    get isBelowMinOrder() {
      return (
        this.cart.length > 0 &&
        this.hasKiloanItem &&
        this.totalEstimate < this.minOrderKiloan
      );
    },

    get minOrderShortage() {
      if (!this.isBelowMinOrder) return 0;
      return this.minOrderKiloan - this.totalEstimate;
    },

    get maxEstimatedDuration() {
      if (this.cart.length === 0) return '-';
      const longest = this.cart.reduce((prev, curr) =>
        (curr.durasi_jam || 0) > (prev.durasi_jam || 0) ? curr : prev
      );
      return `${longest.duration} (${longest.durasi_jam} Jam)`;
    },

    get formattedOrderSummaryText() {
      if (this.cart.length === 0 || this.isBelowMinOrder) return '';

      const itemLines = this.cart
        .map(
          (item, idx) =>
            `${idx + 1}. ${item.name} (${item.qty} ${item.unit} × ${this.formatRupiah(
              item.price
            )}) = ${this.formatRupiah(item.price * item.qty)}`
        )
        .join('\n');

      const noteLine = this.orderNote.trim()
        ? `\nCatatan Khusus: ${this.orderNote.trim()}`
        : '';

      return [
        `Halo *${this.contact.businessName}*, saya ingin konfirmasi estimasi pesanan laundry:`,
        '',
        '*Rincian Layanan:*',
        itemLines,
        '',
        `Estimasi Selesai: Maks. ${this.maxEstimatedDuration}`,
        `Metode: ${this.contact.serviceModeLabel}${noteLine}`,
        `*Total Estimasi: ${this.formatRupiah(this.totalEstimate)}*`,
        '',
        'Saya akan segera mengantar cucian ke outlet. Terima kasih!',
      ].join('\n');
    },

    get whatsappDirectUrl() {
      const message = `Halo ${this.contact.businessName}, saya ingin bertanya mengenai layanan laundry di outlet.`;
      return `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
    },

    get whatsappCheckoutUrl() {
      if (this.cart.length === 0 || this.isBelowMinOrder) return '#check-price';
      return `https://wa.me/${this.contact.whatsappNumber}?text=${encodeURIComponent(
        this.formattedOrderSummaryText
      )}`;
    },

    // --- Methods ---
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      document.documentElement.classList.toggle('dark', this.darkMode);
      localStorage.setItem('permana_laundry_theme', this.darkMode ? 'dark' : 'light');
    },

    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    categoryCount(catId) {
      if (catId === 'all') return this.services.length;
      return this.services.filter((s) => s.categoryId === catId).length;
    },

    servicesByCategory(catId) {
      return this.services.filter((s) => s.categoryId === catId);
    },

    formatRupiah(value) {
      return 'Rp ' + Math.round(value).toLocaleString('id-ID');
    },

    selectServiceForCalculator(serviceId) {
      this.selectedServiceId = serviceId;
      const section = document.getElementById('check-price');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },

    quickAddService(serviceId) {
      const srv = this.services.find((s) => s.id === serviceId);
      if (!srv) return;
      const qty = srv.defaultQty || (srv.unit === 'pcs' ? 1 : 3);
      const existing = this.cart.find((item) => item.id === srv.id);
      if (existing) {
        existing.qty = Math.round((existing.qty + qty) * 10) / 10;
      } else {
        this.cart.push({
          id: srv.id,
          kode: srv.kode,
          name: srv.name,
          price: srv.price,
          unit: srv.unit,
          tipe_hitungan: srv.tipe_hitungan,
          duration: srv.duration,
          durasi_jam: srv.durasi_jam,
          qty: Math.round(qty * 10) / 10,
        });
      }
      this.selectedServiceId = srv.id;
      this.triggerPricePulse();

      if (this.isBelowMinOrder) {
        this.showToast(
          `⚠️ Minimal order kiloan ${this.formatRupiah(
            this.minOrderKiloan
          )} (kurang ${this.formatRupiah(this.minOrderShortage)} lagi)`
        );
      } else {
        this.showToast(`+ ${srv.name} (${qty} ${srv.unit}) masuk ke kalkulator!`);
      }
    },

    addToCart() {
      const service = this.selectedService;
      const qty = parseFloat(this.inputQty);
      if (!service || isNaN(qty) || qty <= 0) return;

      const existing = this.cart.find((item) => item.id === service.id);
      if (existing) {
        existing.qty = Math.round((existing.qty + qty) * 10) / 10;
      } else {
        this.cart.push({
          id: service.id,
          kode: service.kode,
          name: service.name,
          price: service.price,
          unit: service.unit,
          tipe_hitungan: service.tipe_hitungan,
          duration: service.duration,
          durasi_jam: service.durasi_jam,
          qty: Math.round(qty * 10) / 10,
        });
      }

      this.triggerPricePulse();

      if (this.isBelowMinOrder) {
        this.showFeedback(
          `⚠️ "${service.name}" ditambahkan, tapi total belum mencapai minimal order ${this.formatRupiah(
            this.minOrderKiloan
          )} untuk layanan kiloan (kurang ${this.formatRupiah(
            this.minOrderShortage
          )} lagi). Tambah berat/layanan lain atau pilih Cuci Satuan.`
        );
        this.showToast(
          `⚠️ Kurang ${this.formatRupiah(this.minOrderShortage)} lagi untuk minimal order`
        );
      } else {
        this.showFeedback(
          `✓ "${service.name}" (${qty} ${service.unit}) ditambahkan ke estimasi.`
        );
        this.showToast(`✓ ${service.name} ditambahkan ke estimasi`);
      }
    },

    incrementItem(id) {
      const item = this.cart.find((i) => i.id === id);
      if (!item) return;
      const step = item.unit === 'pcs' || item.kode === 'bulanan' ? 1 : 0.5;
      item.qty = Math.round((item.qty + step) * 10) / 10;
      this.triggerPricePulse();
    },

    decrementItem(id) {
      const item = this.cart.find((i) => i.id === id);
      if (!item) return;
      const step = item.unit === 'pcs' || item.kode === 'bulanan' ? 1 : 0.5;
      const nextQty = Math.round((item.qty - step) * 10) / 10;
      if (nextQty <= 0) {
        this.removeFromCart(id);
      } else {
        item.qty = nextQty;
        this.triggerPricePulse();
      }
    },

    removeFromCart(id) {
      this.cart = this.cart.filter((i) => i.id !== id);
      this.triggerPricePulse();
    },

    clearCart() {
      this.cart = [];
      this.calculatorFeedback = '';
      this.showToast('Daftar estimasi dikosongkan');
    },

    applyQuickBundle(bundle) {
      const newCart = [];
      bundle.items.forEach((bItem) => {
        const srv = this.services.find((s) => s.id === bItem.serviceId);
        if (srv) {
          newCart.push({
            id: srv.id,
            kode: srv.kode,
            name: srv.name,
            price: srv.price,
            unit: srv.unit,
            tipe_hitungan: srv.tipe_hitungan,
            duration: srv.duration,
            durasi_jam: srv.durasi_jam,
            qty: bItem.qty,
          });
        }
      });
      this.cart = newCart;
      this.triggerPricePulse();
      this.showFeedback(`✓ Simulasi "${bundle.label}" diterapkan.`);
      this.showToast(`✓ Simulasi "${bundle.label}" aktif`);
    },

    handleCheckoutClick(event) {
      if (this.cart.length === 0) {
        if (event) event.preventDefault();
        this.showToast('Silakan tambahkan layanan terlebih dahulu.');
        return;
      }
      if (this.isBelowMinOrder) {
        if (event) event.preventDefault();
        this.showFeedback(
          `⚠️ Pesanan belum bisa diproses karena layanan kiloan/baju memiliki minimal order ${this.formatRupiah(
            this.minOrderKiloan
          )} (kurang ${this.formatRupiah(this.minOrderShortage)} lagi).`
        );
        this.showToast(
          `⚠️ Minimal order kiloan ${this.formatRupiah(this.minOrderKiloan)}`
        );
      }
    },

    async copyEstimateToClipboard() {
      if (this.cart.length === 0) return;
      if (this.isBelowMinOrder) {
        this.showFeedback(
          `⚠️ Belum bisa disalin: minimal order layanan kiloan adalah ${this.formatRupiah(
            this.minOrderKiloan
          )} (kurang ${this.formatRupiah(this.minOrderShortage)} lagi).`
        );
        this.showToast(
          `⚠️ Minimal order kiloan ${this.formatRupiah(this.minOrderKiloan)}`
        );
        return;
      }
      try {
        await navigator.clipboard.writeText(this.formattedOrderSummaryText);
        this.copySuccess = true;
        this.showToast('✓ Rincian estimasi berhasil disalin!');
        setTimeout(() => {
          this.copySuccess = false;
        }, 2200);
      } catch (err) {
        this.showToast('Gagal menyalin teks ke clipboard');
      }
    },

    triggerPricePulse() {
      this.pricePulse = true;
      setTimeout(() => {
        this.pricePulse = false;
      }, 340);
    },

    showFeedback(text) {
      this.calculatorFeedback = text;
      if (this.feedbackTimer) clearTimeout(this.feedbackTimer);
      this.feedbackTimer = setTimeout(() => {
        this.calculatorFeedback = '';
      }, 4200);
    },

    showToast(text) {
      this.toastMessage = text;
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        this.toastMessage = '';
      }, 3200);
    },

    animateStats() {
      const duration = 1400;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        this.stats.forEach((stat) => {
          const isDecimal = !Number.isInteger(stat.target);
          const val = stat.target * eased;
          stat.current = isDecimal ? val.toFixed(1) : Math.round(val);
        });

        if (progress < 1) {
          requestAnimationFrame(step);
        }
      };

      requestAnimationFrame(step);
    },

    observeReveal(el, delay = 0) {
      if (!el) return;
      el.style.transitionDelay = `${delay}ms`;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.classList.add('is-visible');
              observer.unobserve(el);
              setTimeout(() => {
                el.style.transitionDelay = '0ms';
              }, delay + 750);
            }
          });
        },
        { threshold: 0.12 }
      );

      observer.observe(el);
    },

    handleSpotlight(event) {
      const card = event.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const tiltX = ((y - centerY) / centerY) * -3.5;
      const tiltY = ((x - centerX) / centerX) * 3.5;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    },

    resetSpotlight(event) {
      const card = event.currentTarget;
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    },
  };
}

window.laundryApp = laundryApp;

export type InfoPage = {
  title: string;
  description: string;
  points: string[];
};

export const pages: Record<string, InfoPage> = {
  fitur: {
    title: 'Fitur Kelolaa',
    description: 'Semua fitur penting untuk mengelola operasional dan keuangan bisnis UMKM dalam satu aplikasi.',
    points: ['Invoice & penjualan profesional','Pembelian dan pengeluaran terkontrol','Stok barang real-time','Kas & bank terpantau','Laporan keuangan otomatis','Dashboard bisnis yang mudah dipahami'],
  },
  solusi: {
    title: 'Solusi Kelolaa',
    description: 'Kelolaa membantu pemilik bisnis bekerja lebih rapi, hemat waktu, dan lebih percaya diri dalam mengambil keputusan.',
    points: ['Kurangi pencatatan manual','Data bisnis tersentralisasi','Pantau untung-rugi lebih cepat','Proses tagihan dan pembayaran lebih tertata'],
  },
  harga: {
    title: 'Harga Kelolaa',
    description: 'Satu harga transparan untuk semua fitur utama, tanpa paket bertingkat yang membingungkan.',
    points: ['Kelolaa Full Access: Rp149.000 / bulan','Rp1.490.000 / tahun (hemat 2 bulan)','Termasuk support pelanggan lokal','Tanpa biaya setup'],
  },
  blog: {
    title: 'Blog Kelolaa',
    description: 'Insight praktis seputar keuangan, operasional, dan pertumbuhan usaha untuk UMKM Indonesia.',
    points: ['Cara membuat invoice yang rapi untuk UMKM','Tips mengelola arus kas usaha kecil','Cara membaca laporan laba rugi dengan mudah'],
  },
  'tentang-kami': {
    title: 'Tentang Kami',
    description: 'Kelolaa hadir untuk membantu UMKM Indonesia mengelola bisnis lebih modern, rapi, dan efisien.',
    points: ['Misi: mempermudah pengelolaan bisnis UMKM','Fokus: produk sederhana, kuat, dan relevan','Komitmen: dukungan lokal yang responsif'],
  },
};

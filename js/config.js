/* =========================================================
   KONFIGURASI UNDANGAN
   Ubah nilai-nilai di bawah ini sesuai kebutuhan.
   ========================================================= */
const CONFIG = {
  // Tanggal & jam pemberkatan dipakai sebagai target countdown
  // Format: "YYYY-MM-DDTHH:mm:ss" (WIB / GMT+7)
  weddingDateTime: "2026-10-25T07:00:00+07:00",

  // Jumlah foto di folder assets/images/gallery-01.jpg ... gallery-16.jpg
  galleryCount: 16,

  // Pembagian foto galeri ke dalam 3 baris marquee (berjalan otomatis).
  // Total nomor di sini harus sesuai dengan galleryCount di atas.
  galleryGroups: [
    { from: 1, to: 5 },
    { from: 6, to: 10 },
    { from: 11, to: 16 }
  ],

  // URL Web App Google Apps Script (lihat google-apps-script/Code.gs & README.md)
  // Setelah deploy, tempel URL-nya di sini, contoh:
  // "https://script.google.com/macros/s/AKfycb.../exec"
  scriptURL: "https://script.google.com/macros/s/AKfycbxKRWeJDz96k9IuSM_4BFyB2EG4mB3j0hmBnwMqGFvA9nVvTHd67jJ_jI9e-Hd_pXEZrw/exec",

  // Berapa kali RSVP+stats dicek ulang otomatis (tanpa refresh), dalam detik.
  rsvpPollSeconds: 15,

  // Jumlah ucapan yang ditampilkan per halaman sebelum tombol "Selanjutnya".
  wishesPerPage: 10,

  // Link live streaming (YouTube/Instagram/Zoom, dll). Kosongkan ("") kalau
  // tidak ada live streaming -- section-nya otomatis akan disembunyikan.
  liveStreamingURL: "https://www.youtube.com/live/dzolfwJqS-E?si=YeIrwT5yeBMPqsgY",

  // Footer iklan "Order Undangan Digital" -- nomor WhatsApp tujuan.
  footerAdWhatsApp: "6281246211461",

  // Batas terakhir tamu boleh main game (setelah tanggal ini, game ditutup
  // otomatis meskipun tamu belum pernah main). Format sama seperti weddingDateTime.
  gameEndDate: "2026-10-23T23:59:59+07:00",

  // Tanggal pengumuman pemenang skor terbaik (cuma ditampilkan sebagai info teks).
  gameAnnounceDate: "2026-10-28T00:00:00+07:00",

  // Jumlah nama teratas yang ditampilkan di papan peringkat game.
  leaderboardTopCount: 10,

  // TOKEN KEAMANAN — harus SAMA PERSIS dengan ALLOWED_TOKEN di
  // google-apps-script/Code.gs. Tanpa token yang cocok, backend akan
  // menolak semua data (RSVP & skor game) untuk mencegah orang lain
  // mengirim data sampah langsung ke sheet-mu lewat URL Apps Script.
  // Ganti string di bawah ini dan di Code.gs dengan string acak yang sama.
  submitToken: "GANTI_INI_DENGAN_TOKEN_RAHASIA_MILIKMU"
};

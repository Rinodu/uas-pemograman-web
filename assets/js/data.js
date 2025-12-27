// Data materi disimpan statis (tanpa database).
// Kamu boleh edit judul/ringkasan/latihan agar sesuai gaya dosenmu.

window.MATERI = [
  {
    id: 1,
    title: "Pengenalan Web & Setup Lingkungan",
    tag: "Dasar",
    summary: "Memahami cara kerja web (client-server), peran HTML/CSS/JS, serta setup editor dan struktur proyek statis.",
    goals: [
      "Menjelaskan konsep client, server, HTTP/HTTPS, dan browser rendering",
      "Membuat struktur folder proyek web statis",
      "Menjalankan file HTML langsung di browser"
    ],
    points: [
      "Perbedaan website statis vs dinamis",
      "Tools minimal: VS Code + Live Server (opsional)",
      "Struktur file yang rapi memudahkan navigasi"
    ],
    exercises: [
      "Buat folder proyek dengan struktur assets/css dan assets/js",
      "Buat halaman index.html dengan header, main, footer"
    ],
    refs: [
      "MDN: Getting started with the web",
      "MDN: How the web works"
    ]
  },
  {
    id: 2,
    title: "HTML Dasar: Struktur Dokumen",
    tag: "HTML",
    summary: "Mempelajari elemen dasar HTML (headings, paragraf, link, gambar, list) dan struktur semantic.",
    goals: [
      "Menggunakan elemen dasar HTML dengan benar",
      "Menerapkan semantic HTML (header, nav, main, section, footer)",
      "Memahami atribut penting (alt, href, lang)"
    ],
    points: [
      "Semantic membantu aksesibilitas & SEO dasar",
      "Gunakan alt pada gambar",
      "Gunakan heading berurutan (h1-h2-h3)"
    ],
    exercises: [
      "Buat halaman materi sederhana dengan semantic layout",
      "Tambahkan navigasi link antar halaman"
    ],
    refs: ["MDN: HTML basics", "MDN: Semantics"]
  },
  {
    id: 3,
    title: "HTML Lanjutan: Tabel, Form, dan Media",
    tag: "HTML",
    summary: "Membuat tabel yang rapi, form input dasar, serta menyisipkan audio/video dengan atribut penting.",
    goals: [
      "Membuat tabel dengan thead/tbody dan caption",
      "Membuat form dengan label yang benar",
      "Memahami input types (email, password, number)"
    ],
    points: [
      "Selalu gunakan <label> untuk input",
      "Validasi dasar bisa dibantu atribut required/minlength",
      "Gunakan caption pada tabel untuk konteks"
    ],
    exercises: [
      "Buat tabel jadwal pertemuan",
      "Buat form kontak sederhana (tanpa kirim ke server)"
    ],
    refs: ["MDN: HTML tables", "MDN: Your first form"]
  },
  {
    id: 4,
    title: "CSS Dasar: Selector, Box Model, Typography",
    tag: "CSS",
    summary: "Menguasai selector, cascade, box model, dan styling teks agar tampilan rapi dan konsisten.",
    goals: [
      "Memahami cascade & specificity",
      "Mengatur margin/padding/border dengan box model",
      "Membuat sistem typography sederhana"
    ],
    points: [
      "Gunakan class untuk styling utama (hindari inline style)",
      "Konsisten dengan spacing dan ukuran font",
      "Gunakan max-width agar nyaman dibaca"
    ],
    exercises: [
      "Styling halaman index: card, grid, dan spacing",
      "Buat style untuk tombol dan link"
    ],
    refs: ["MDN: CSS first steps", "MDN: Box model"]
  },
  {
    id: 5,
    title: "CSS Layout: Flexbox",
    tag: "CSS",
    summary: "Menyusun layout modern menggunakan Flexbox untuk header/nav, alignment, dan komponen UI.",
    goals: [
      "Menggunakan display:flex untuk layout",
      "Mengatur align-items, justify-content, gap",
      "Membuat header responsif"
    ],
    points: [
      "Flexbox cocok untuk 1 dimensi (baris/kolom)",
      "Gunakan gap daripada margin antar item",
      "Wrap untuk navigasi di layar kecil"
    ],
    exercises: [
      "Buat topbar dengan brand dan menu",
      "Atur tombol tema agar sejajar"
    ],
    refs: ["MDN: Flexbox", "CSS Tricks: Flexbox guide"]
  },
  {
    id: 6,
    title: "CSS Layout: Grid & Responsive Design",
    tag: "CSS",
    summary: "Menggunakan CSS Grid dan media query untuk tampilan rapi di mobile hingga desktop.",
    goals: [
      "Membuat grid 2 kolom dan turun jadi 1 kolom saat mobile",
      "Memakai media query yang efektif",
      "Mengatur komponen agar tidak overflow"
    ],
    points: [
      "Grid cocok untuk 2 dimensi",
      "Mobile-first bisa jadi strategi yang lebih aman",
      "Uji dengan devtools responsive mode"
    ],
    exercises: [
      "Buat daftar materi jadi grid",
      "Tambahkan breakpoint untuk layar < 920px"
    ],
    refs: ["MDN: CSS Grid", "MDN: Media queries"]
  },
  {
    id: 7,
    title: "JavaScript Dasar: Variabel, Tipe Data, Operator",
    tag: "JavaScript",
    summary: "Dasar pemrograman JS: variabel, tipe data, operator, kondisi, dan loop.",
    goals: [
      "Memahami let/const",
      "Menggunakan if/else dan loop dasar",
      "Mengenal array & object"
    ],
    points: [
      "Gunakan const jika tidak berubah",
      "Array untuk daftar, object untuk data terstruktur",
      "Hindari implicit coercion yang membingungkan"
    ],
    exercises: [
      "Buat array data materi sederhana",
      "Console.log data untuk memastikan benar"
    ],
    refs: ["MDN: JavaScript basics", "MDN: Grammar and types"]
  },
  {
    id: 8,
    title: "DOM Manipulation: Render Konten ke Halaman",
    tag: "JavaScript",
    summary: "Mengambil elemen DOM, membuat elemen baru, dan menampilkan daftar materi secara otomatis dari data statis.",
    goals: [
      "Menggunakan querySelector dengan aman",
      "Membuat elemen HTML via JS",
      "Render list dari array object"
    ],
    points: [
      "Pisahkan data (data.js) dan logic (app.js)",
      "Gunakan textContent untuk mencegah HTML injection",
      "Cek null saat element tidak ditemukan"
    ],
    exercises: [
      "Render kartu materi di index.html",
      "Buat quick navigation otomatis"
    ],
    refs: ["MDN: DOM", "MDN: Document.querySelector"]
  },
  {
    id: 9,
    title: "Event Handling: Click, Input, dan UX Dasar",
    tag: "JavaScript",
    summary: "Menangani event pengguna: klik, input pencarian, perubahan select, serta pola UX sederhana.",
    goals: [
      "Memasang event listener",
      "Membuat fitur pencarian dan filter",
      "Membuat tombol tema (dark/light)"
    ],
    points: [
      "Debounce sederhana bisa membantu search (opsional)",
      "Simpan preferensi tema di localStorage",
      "Pastikan tombol punya aria-label"
    ],
    exercises: [
      "Buat search + filter topik",
      "Buat toggle theme dan simpan preferensi"
    ],
    refs: ["MDN: Events", "MDN: addEventListener", "MDN: localStorage"]
  },
  {
    id: 10,
    title: "Form & Validasi Client-side",
    tag: "JavaScript",
    summary: "Validasi form di sisi client: required, pattern, serta validasi manual menggunakan JS.",
    goals: [
      "Memahami constraint validation",
      "Membuat validasi sederhana menggunakan JS",
      "Memberikan feedback error yang jelas"
    ],
    points: [
      "Validasi client-side tidak menggantikan server-side (konsep)",
      "Tampilkan error dekat field terkait",
      "Cegah submit default untuk demo"
    ],
    exercises: [
      "Buat form kontak di halaman tentang (opsional)",
      "Tambahkan validasi minimal: nama & email"
    ],
    refs: ["MDN: Constraint validation", "MDN: Form validation"]
  },
  {
    id: 11,
    title: "Web Storage: localStorage untuk Preferensi",
    tag: "JavaScript",
    summary: "Menyimpan data kecil di browser: tema, terakhir membuka pertemuan, atau progress baca.",
    goals: [
      "Menyimpan dan membaca localStorage",
      "Menggunakan JSON.stringify/parse",
      "Mengelola fallback saat data tidak ada"
    ],
    points: [
      "localStorage menyimpan string",
      "Jangan simpan data sensitif",
      "Bersihkan key agar tidak berantakan"
    ],
    exercises: [
      "Simpan tema di localStorage",
      "Simpan pertemuan terakhir dibuka"
    ],
    refs: ["MDN: Web Storage API"]
  },
  {
    id: 12,
    title: "Fetch API (Statis): Ambil File JSON Lokal (Opsional)",
    tag: "JavaScript",
    summary: "Mengenal konsep fetch untuk mengambil data. Untuk website statis, bisa untuk membaca file JSON (opsional).",
    goals: [
      "Memahami Promise dan async/await",
      "Memanggil fetch dan menangani error",
      "Membedakan jaringan vs file lokal"
    ],
    points: [
      "Fetch file lokal sering butuh server lokal (Live Server)",
      "Tangani error dengan try/catch",
      "Gunakan await response.json()"
    ],
    exercises: [
      "Ubah data materi ke JSON dan fetch (opsional)",
      "Tampilkan pesan error jika fetch gagal"
    ],
    refs: ["MDN: Fetch API", "MDN: async/await"]
  },
  {
    id: 13,
    title: "Aksesibilitas & Praktik UI Dasar",
    tag: "Best Practice",
    summary: "Membuat web yang lebih mudah diakses: semantic HTML, kontras, fokus keyboard, dan label.",
    goals: [
      "Memakai semantic HTML dan heading yang benar",
      "Menambahkan skip link dan aria-label seperlunya",
      "Menjaga kontras dan ukuran font"
    ],
    points: [
      "Aksesibilitas meningkatkan kualitas UX",
      "Fokus keyboard harus terlihat",
      "Gunakan teks yang jelas (bukan cuma warna)"
    ],
    exercises: [
      "Tambahkan skip link (sudah ada di template)",
      "Uji tab navigation di browser"
    ],
    refs: ["MDN: Accessibility", "WAI: ARIA basics"]
  },
  {
    id: 14,
    title: "Deployment & Hosting Website Statis",
    tag: "Deploy",
    summary: "Mempublikasikan website statis menggunakan GitHub Pages / Netlify, serta (opsional) custom domain/subdomain.",
    goals: [
      "Memahami konsep hosting statis",
      "Mempublish website agar bisa diakses publik",
      "Menggunakan struktur file yang benar agar tidak broken"
    ],
    points: [
      "Pastikan relative path benar (assets/...)",
      "Tes lokal dulu sebelum deploy",
      "Gunakan GitHub Pages atau Netlify untuk cepat"
    ],
    exercises: [
      "Deploy via GitHub Pages",
      "Buka link publik dan cek semua halaman"
    ],
    refs: ["GitHub Pages docs", "Netlify docs"]
  }
];

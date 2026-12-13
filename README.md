# PSDA-ARENA

Laboratorium praktikum interaktif untuk mata kuliah **Pengantar Struktur Data dan Algoritma (PSDA)**. Seluruh materi inti, mulai dari struktur linear, sorting, searching, pohon, sampai graf, dijalankan **langkah demi langkah** di satu antarmuka bergaya Neo-Brutalist.

Berjalan sepenuhnya di browser (client-side). Tanpa server, tanpa build, tanpa dependensi.

Coba jalankan BFS dan DFS pada graf yang sama. Catat urutan simpul yang dikunjungi, lalu bandingkan isi antrean BFS dengan tumpukan DFS pada langkah pertama ketika urutannya berbeda.

## Fitur

### Empat zona

| Zona | Isi | Yang bisa dilakukan |
|------|-----|---------------------|
| 1. Struktur Linear | Stack, Queue, Doubly Linked List | Push/Pop, Enqueue/Dequeue (penanda FRONT/REAR), sisip depan/belakang dan hapus node dengan panah `prev`/`next` |
| 2. Sorting dan Search | Bubble, Selection, Insertion, Quick, Merge Sort; Linear dan Binary Search | Grafik batang, penghitung perbandingan (C) dan swap (S), penanda LOW/MID/HIGH, data acak atau hampir terurut |
| 3. Binary Search Tree | Insert, Cari, Hapus, Pre-order, In-order, Post-order | Animasi turun ke cabang kiri/kanan, output traversal ditampilkan bertahap |
| 4. Graf dan Lintasan | BFS, DFS, Dijkstra | Peta 8 gedung kampus berbobot, pilih titik awal dan tujuan, tabel jarak, jalur akhir disorot |

### Fitur di semua zona

- **Maju Satu Langkah** (tombol atau tombol `Spasi`), plus Mundur, Reset, Putar Otomatis, Selesai, dan pengatur kecepatan.
- **Pseudocode langsung** dengan baris aktif yang disorot.
- **Inspektor memori**: isi array, stack, queue, tabel jarak, dan penghitung C/S.
- **Narator**: penjelasan bahasa manusia untuk tiap langkah.
- **Badge Big-O** sesuai algoritma yang dipilih.
- **Mode Kuis**: simulasi berhenti sebelum tiap langkah supaya audiens bisa menebak dulu.
- Tema terang atau gelap mengikuti pengaturan perangkat.

## Menjalankan

```bash
git clone https://github.com/rrasa/PSDA-ARENA.git
cd PSDA-ARENA
```

Lalu buka `index.html` di browser. Tidak perlu `npm install`. Koneksi internet hanya dipakai untuk memuat Google Fonts (Space Grotesk dan JetBrains Mono).

Untuk hosting gratis, aktifkan **GitHub Pages** (Settings, Pages, pilih branch `main` dan folder `/root`).

## Struktur proyek

```
PSDA-ARENA/
├── index.html        # Kerangka UI
├── css/
│   └── style.css     # Desain Neo-Brutalist
└── js/
    ├── core.js       # State global, pseudocode, notasi Big-O
    ├── zona1.js      # Stack, Queue, Doubly Linked List
    ├── zona2.js      # Sorting dan Searching
    ├── zona3.js      # Binary Search Tree
    ├── zona4.js      # Graf: BFS, DFS, Dijkstra
    ├── render.js     # Renderer SVG/HTML dan mesin langkah
    └── ui.js         # Kontrol per zona dan inisialisasi
```

> Berkas JS dimuat sebagai skrip biasa (bukan ES module) agar bisa dibuka langsung lewat `file://`. Urutan tag `<script>` di `index.html` harus dipertahankan.

## Cara kerja

Setiap algoritma ditulis sebagai **generator** (`function*`) yang meng-`yield` satu *snapshot* state di tiap langkah penting:

```js
function* bubble(a) {
  for (let p = 0; p < a.length - 1; p++)
    for (let j = 0; j < a.length - 1 - p; j++) {
      yield Y(sn(a, { [j]: 'y', [j + 1]: 'y' }), 2, 'Bandingkan a[j] dengan a[j+1]');
      if (a[j] > a[j + 1]) { /* swap, lalu yield lagi */ }
    }
}
```

Hasilnya dikumpulkan menjadi daftar langkah, lalu antarmuka tinggal menampilkan langkah ke-*i*. Karena itu maju, mundur, putar otomatis, dan reset bekerja seragam di semua zona, dan kode algoritma tetap terbaca seperti buku teks.

## Sistem desain

| Warna | Kode | Arti |
|-------|------|------|
| Cyber Yellow | `#FFE600` | Sedang dibandingkan, baris pseudocode aktif |
| Signal Coral | `#FF5A36` | Swap, penghapusan, frontier |
| Electric Mint | `#4ADE80` | Sudah terurut, ditemukan, jalur akhir |
| Electric Blue | `#38BDF8` | Queue, BFS, anak kiri |
| Violet | `#C084FC` | Stack, DFS, anak kanan |

Garis tepi `3px solid`, bayangan keras `5px 5px 0`, font **Space Grotesk** untuk antarmuka dan **JetBrains Mono** untuk data dan kode.

## Menambah algoritma baru

1. Tulis generator baru di berkas zona yang sesuai, yang me-`yield` `Y(snapshot, nomorBarisPseudocode, 'narasi')`.
2. Tambahkan pseudocode-nya ke objek `PC` dan notasi kompleksitasnya ke `BIG` di `js/core.js`.
3. Daftarkan sebagai opsi di fungsi `setup()` dalam `js/ui.js`, lalu sambungkan ke fungsi `go*` zona tersebut.

## Rencana pengembangan

- [ ] Circular Queue
- [ ] Mode grid labirin untuk BFS/DFS
- [ ] Tampilan Adjacency Matrix dan Adjacency List
- [ ] Panel benchmark berdampingan (dua algoritma pada dataset yang sama)
- [ ] Animasi geser, slide-in, dan garis panah yang tergambar bertahap

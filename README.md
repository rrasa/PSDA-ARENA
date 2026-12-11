# PSDA-ARENA

Laboratorium praktikum interaktif Struktur Data dan Algoritma (Neo-Brutalist, client-side).

## Menjalankan
Buka `index.html` di browser (tanpa server, tanpa instalasi). Internet hanya dipakai untuk Google Fonts.

## Struktur
- `index.html` - kerangka UI
- `css/style.css` - desain Neo-Brutalist
- `js/core.js` - state global, pseudocode, Big-O
- `js/zona1.js` - Stack, Queue, Doubly Linked List
- `js/zona2.js` - Bubble, Selection, Insertion, Quick, Merge Sort, Linear dan Binary Search
- `js/zona3.js` - BST: insert, cari, hapus, traversal
- `js/zona4.js` - graf kampus: BFS, DFS, Dijkstra
- `js/render.js` - renderer dan mesin Maju Satu Langkah
- `js/ui.js` - kontrol tiap zona

Semua algoritma berupa generator `function*` yang meng-yield snapshot state per langkah. Urutan `<script>` di index.html harus dipertahankan.

## Pintasan
Spasi = Maju Satu Langkah.

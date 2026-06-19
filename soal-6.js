// Data inventaris awal (tidak boleh diubah)
const inventoryAwal = [
    "Pedang",
    "Perisai",
    "Potion"
];

// 1. Menggunakan Spread Operator untuk menyalin semua isi lama + tambah item baru
const inventoryBaru = [
  ...inventoryAwal, // Salin seluruh isi inventoryAwal
  "Armor",          // Tambah item baru
  "Elixir"          // Tambah item baru
];

// --- Contoh tambahan menggunakan DESTRUCTURING (sesuai syarat soal) ---
// Memisahkan item pertama, kedua, dan sisanya dari inventaris baru
const [item1, item2, ...itemLainnya] = inventoryBaru;

// Menampilkan hasil
console.log("Inventory Awal :", inventoryAwal); // Tetap sama, tidak berubah
console.log("Inventory Baru :", inventoryBaru);
console.log("Pemisahan dengan Destructuring:");
console.log("- Item pertama:", item1);
console.log("- Item kedua  :", item2);
console.log("- Item lainnya:", itemLainnya);
// hasil nomer 06 //
//Inventory Awal : [ 'Pedang', 'Perisai', 'Potion' ]
//Inventory Baru : [ 'Pedang', 'Perisai', 'Potion', 'Armor', 'Elixir' ]
//Pemisahan dengan Destructuring:
//- Item pertama: Pedang
//- Item kedua  : Perisai
//- Item lainnya: [ 'Potion', 'Armor', 'Elixir' ]
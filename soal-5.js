// Data awal sesuai soal
const timMerah = ["Ari", "Bima"];
const timBiru = ["Citra", "Dewi"];

// Membuat array baru dengan Spread Operator
// ...timMerah = mengambil semua isi array timMerah
// ...timBiru = mengambil semua isi array timBiru
const gabunganTim = [
  ...timMerah,
  "Kapten", // Nilai tambahan disisipkan di tengah
  ...timBiru
];

// Menampilkan hasil
console.log("Hasil Gabungan Tim:", gabunganTim);
// hasil nomer 05 //
//Hasil Gabungan Tim: [ 'Ari', 'Bima', 'Kapten', 'Citra', 'Dewi' ]
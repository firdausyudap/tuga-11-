// Data awal array nilai
const nilai = [85, 92, 78, 95, 88];

// 1. Ambil nilai pertama (nilai1), kedua (nilai2), dan terakhir
// 2. Abaikan nilai ketiga dengan membiarkan posisi koma kosong (, ,)
// 3. Simpan sisa nilai ke variabel baru menggunakan Rest Element (...sisaNilai)
const [nilai1, nilai2, , ...sisaNilai] = nilai;

// Mengambil nilai terakhir dari array asli untuk ditampilkan
const nilaiTerakhir = nilai[nilai.length - 1];

// 4. Tampilkan hasilnya
console.log("=== ANALISIS NILAI SISWA ===");
console.log("Nilai Pertama  :", nilai1);
console.log("Nilai Kedua    :", nilai2);
console.log("Nilai Terakhir :", nilaiTerakhir);
console.log("Sisa Nilai     :", sisaNilai);
// hasil nomer 02 //
 //=== ANALISIS NILAI SISWA ===
//Nilai Pertama  : 85
//Nilai Kedua    : 92
//Nilai Terakhir : 88
//Sisa Nilai     : [ 95, 88 ]
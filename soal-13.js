const party = [
    { nama: "Ari", role: "Tank", hp: 3000 },
    { nama: "Bima", role: "Mage", hp: 1500 },
    { nama: "Citra", role: "Support", hp: 1800 }
];

// Menggunakan Rest Parameter (...anggota) untuk menerima jumlah argumen yang fleksibel
function buatPartyBaru(namaParty, ...anggota) {
    // Membuat salinan anggota menggunakan Spread Operator (Deep Clone sederhana)
    const salinanAnggota = [...anggota];

    console.log(`=== PARTY: ${namaParty} ===`);
    
    // Menampilkan daftar menggunakan Destructuring pada parameter forEach
    salinanAnggota.forEach(({ nama, role, hp }) => {
        console.log(`- ${nama} (${role}) | HP: ${hp}`);
    });
    
    console.log("========================\n");
}

// Memanggil function dengan menyebarkan (spread) array party asli
buatPartyBaru("Ksatria Berani", ...party);
// hasil nomer 13 //
//=== PARTY: Ksatria Berani ===
//- Ari (Tank) | HP: 3000
//- Bima (Mage) | HP: 1500
//- Citra (Support) | HP: 1800
//========================


function buatLaporanSekolah(namaSekolah, ...siswa) {
    const jumlahSiswa = siswa.length;

    // 1. Menghitung rata-rata nilai
    // Menggunakan map untuk mengambil nilai saja, lalu reduce untuk menjumlahkan
    const totalNilai = siswa.reduce((acc, { nilai }) => acc + nilai, 0);
    const rataRata = (totalNilai / jumlahSiswa).toFixed(2);

    // 2. Mencari nilai tertinggi dan terendah menggunakan Spread Operator
    const daftarNilai = siswa.map(({ nilai }) => nilai);
    const nilaiTertinggi = Math.max(...daftarNilai);
    const nilaiTerendah = Math.min(...daftarNilai);

    // 3. Mencari objek siswa berdasarkan nilai (Destructuring hasil find)
    const siswaTerbaik = siswa.find(s => s.nilai === nilaiTertinggi);
    const siswaTerendah = siswa.find(s => s.nilai === nilaiTerendah);

    // 4. Mengambil daftar nama seluruh siswa (Array Destructuring / Map)
    const daftarNama = siswa.map(({ nama }) => nama);

    console.log(`Laporan Akademik: ${namaSekolah}`);
    console.log(`- Jumlah Siswa: ${jumlahSiswa}`);
    console.log(`- Rata-rata Nilai: ${rataRata}`);
    console.log(`- Nilai Tertinggi: ${siswaTerbaik.nama} (${nilaiTertinggi})`);
    console.log(`- Nilai Terendah: ${siswaTerendah.nama} (${nilaiTerendah})`);
    console.log(`- Daftar Siswa: ${daftarNama.join(", ")}`);
    console.log("------------------------------------------\n");
}

// Contoh Pemanggilan
buatLaporanSekolah(
    "SMA Harapan Bangsa",
    { nama: "Andi", nilai: 85, kelas: "12A" },
    { nama: "Budi", nilai: 92, kelas: "12A" },
    { nama: "Caca", nilai: 78, kelas: "12B" },
    { nama: "Deni", nilai: 95, kelas: "12B" }
);
// hasil nomer 13 //
//Laporan Akademik: SMA Harapan Bangsa
//- Jumlah Siswa: 4
//- Rata-rata Nilai: 87.50
//- Nilai Tertinggi: Deni (95)
//- Nilai Terendah: Caca (78)
//- Daftar Siswa: Andi, Budi, Caca, Deni
//------------------------------------------


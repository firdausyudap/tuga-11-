const checkout = (...barang) => {
    const jumlahBarang = barang.length;
    const [barangPertama] = barang; // Menggunakan Destructuring untuk mendapatkan barang pertama

    console.log(`Jumlah barang: ${jumlahBarang}`);
    console.log(`Daftar barang: ${barang.join(', ')}`);
    console.log(`Barang pertama yang dibeli: ${barangPertama}`);
};

// Contoh penggunaan
checkout("Buku", "Pensil", "Penghapus");
// hasil nomer 09 //
//Jumlah barang: 3
//Daftar barang: Buku, Pensil, Penghapus
//Barang pertama yang dibeli: Buku
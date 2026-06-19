const hitungTotal = (...angka) => {
    const total = angka.reduce((acc, curr) => acc + curr, 0); // Menggunakan reduce untuk menjumlahkan angka
    return total;
};

// Contoh penggunaan
console.log(hitungTotal(10, 20, 30)); // Output: 60
console.log(hitungTotal(5, 10, 15, 20, 25)); // Output: 75
// hasil nomer 10 // 
//60
//75
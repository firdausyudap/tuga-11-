// Data awal
const karakter = {
    nama: "Citra",
    level: 10,
    attack: 100,
    defense: 80
};

// Buat object baru dengan spread operator
const karakterUpgrade = {
    ...karakter,          // salin semua properti dari karakter
    level: karakter.level + 1,     // level naik 1
    attack: karakter.attack + 20,  // attack naik 20
    defense: karakter.defense + 10 // defense naik 10
};

// Tampilkan hasil
console.log("Karakter asli:", karakter);
console.log("Karakter upgrade:", karakterUpgrade);
// hasil nomer 04 //
//Karakter asli: { nama: 'Citra', level: 10, attack: 100, defense: 80 }
//Karakter upgrade: { nama: 'Citra', level: 11, attack: 120, defense: 90 }
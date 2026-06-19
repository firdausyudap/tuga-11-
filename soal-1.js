// Data awal objek hero
const hero = {
    nama: "GatotKaca",
    kelas: "Tank",
    level: 25,
    hp: 5000,
    mana: 800
};

// 1. Ambil nilai "nama", "kelas", dan "hp"
// 2. Simpan "mana" ke variabel bernama "energi" (: energi)
// 3. Tambahkan nilai default "guild = 'Tanpa Guild'"
const { nama, kelas, hp, mana: energi, guild = "Tanpa Guild" } = hero;

// 4. Tampilkan seluruh hasilnya
console.log("=== PROFIL KARAKTER GAME ===");
console.log("Nama   :", nama);
console.log("Kelas  :", kelas);
console.log("HP     :", hp);
console.log("Energi :", energi);
console.log("Guild  :", guild);
// hasil nomer 01 //
//=== PROFIL KARAKTER GAME ===
//Nama   : GatotKaca
//Kelas  : Tank
//HP     : 5000
//Energi : 800
//Guild  : Tanpa Guild
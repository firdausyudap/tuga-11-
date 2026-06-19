// Data awal
const akun = {
    nama: "Fikri",
    email: "fikri@email.com"
};

const profil = {
    umur: 20,
    kota: "Bandung"
};

// Menggabungkan object
const pengguna = {
    ...akun,
    ...profil
};

// Menampilkan hasil
console.log(pengguna)
// hasil nomer 07 //
//Inventory Awal : [ 'Pedang', 'Perisai', 'Potion' ]
//Inventory Baru : [ 'Pedang', 'Perisai', 'Potion', 'Armor', 'Elixir' ]
//Pemisahan dengan Destructuring:
//- Item pertama: Pedang
//- Item kedua  : Perisai
//- Item lainnya: [ 'Potion', 'Armor', 'Elixir' ]
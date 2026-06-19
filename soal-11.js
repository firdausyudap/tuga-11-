const tim = [
    {
        nama: "Ari",
        role: "Tank"
    },
    {
        nama: "Bima",
        role: "Mage"
    },
    {
        nama: "Citra",
        role: "Support"
    }
];

// Menggunakan destructuring array
const [pemainPertama, pemainKedua, pemainKetiga] = tim;

// Mengambil nama pemain pertama
const { nama: namaPertama } = pemainPertama;

// Mengambil role pemain kedua
const { role: roleKedua } = pemainKedua;

// Mengambil nama pemain ketiga
const { nama: namaKetiga } = pemainKetiga;

console.log("Nama pemain pertama:", namaPertama);
console.log("Role pemain kedua:", roleKedua);
console.log("Nama pemain ketiga:", namaKetiga);
// hasil nomer 11 //
//Nama pemain pertama: Ari
//Role pemain kedua: Mage
//Nama pemain ketiga: Citra
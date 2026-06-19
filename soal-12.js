const ranking = [
    "Ari",
    "Bima",
    "Citra",
    "Dewi",
    "Eko"
];

// Menggunakan destructuring untuk juara 1, 2, 3 dan sisa peserta
const [juara1, juara2, juara3, ...pesertaLain] = ranking;

console.log("Juara 1:", juara1);
console.log("Juara 2:", juara2);
console.log("Juara 3:", juara3);
console.log("Sisa peserta:", pesertaLain);
// hasil nomer 12 //
//Juara 1: Ari
//Juara 2: Bima
//Juara 3: Citra
//Sisa peserta: [ 'Dewi', 'Eko' ]
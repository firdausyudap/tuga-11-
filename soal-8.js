// Data awal
const user = {
    nama: "Budi",
    umur: 18,
    kota: "Jakarta"
};

// Membuat object baru dengan data yang diperbarui
const userBaru = {
    ...user,
    umur: 19,
    kota: "Bandung"
};

// Menampilkan hasil
console.log("Data Asli:");
console.log(user);

console.log("Data Baru:");
console.log(userBaru);
// hasil nomer 08 //
//Data Asli:
//{
   // nama: "Budi",
   // umur: 18,
   // kota: "Jakarta"
//}

//Data Baru:
//{
  //  nama: "Budi",
   // umur: 19,
   // kota: "Bandung"
//}
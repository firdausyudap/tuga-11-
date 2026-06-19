function buatTim(ketua, wakil, ...anggota) {
    // Validasi jumlah anggota minimal 3 orang menggunakan Rest Parameter
    if (anggota.length < 3) {
        return "Gagal: Anggota tim minimal harus 3 orang (seluar ketua & wakil)!";
    }

    // Mengembalikan object menggunakan Shorthand Property (ES6)
    return {
        ketua,      // Sama dengan ketua: ketua
        wakil,      // Sama dengan wakil: wakil
        anggota,    // Merupakan array dari sisa argumen (Rest Parameter)
        totalTim: anggota.length + 2 // Ketua + Wakil + Sisa Anggota
    };
}

// Contoh Penggunaan
const timSukses = buatTim("Eko", "Fani", "Gani", "Hana", "Iwan", "Joko");

// Destructuring hasil object untuk ditampilkan
if (typeof timSukses === "object") {
    const { ketua, wakil, anggota, totalTim } = timSukses;
    console.log(`Tim Baru Terbentuk!`);
    console.log(`Ketua: ${ketua}`);
    console.log(`Wakil: ${wakil}`);
    console.log(`Anggota Utama: ${anggota[0]} & ${anggota[1]} dkk.`);
    console.log(`Total Personel: ${totalTim}`);
} else {
    console.log(timSukses);
}
// hasil nomer bonus //
//Tim Baru Terbentuk!
//Ketua: Eko
//Wakil: Fani
//Anggota Utama: Gani & Hana dkk.
//Total Personel: 6
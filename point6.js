function tampilkanBuku(judul, penulis, tahun) {
   return `${judul} oleh ${penulis} (${tahun})`;
}
 
console.log(tampilkanBuku("Laskar Pelangi", "Andrea Hirata")); 
 
// Arrow function 
const hitungTotal = (harga, jumlah) => harga * jumlah; 
console.log(hitungTotal(75000, 3)); // 225000 
 
// Default parameter 
function infoBuku(
   judul = "Tidak diketahui",
   penulis = "Anonim"
) {
   return `${judul} oleh ${penulis}`;
}

console.log(infoBuku()); // "Tidak diketahui oleh Anonim"
console.log(infoBuku("Bumi Manusia", "Pramoedya Ananta Toer")); // "Bumi Manusia oleh Pramoedya Ananta Toer"
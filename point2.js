let buku = { 
  id: 1, 
  judul: "Bumi Manusia", 
  penulis: "Pramoedya Ananta Toer", 
  harga: 95000, 
  diskon: true,
  detail: {
    tahun: 1980,
    halaman: 535,
    penerbit: "Hasta Mitra"
  } 
}; 
 
// Mengakses properti object 
console.log(buku.judul);
console.log(buku["penulis"]);      
console.log(buku.detail.tahun);
console.log(buku.detail.penerbit);   
console.log(`Diskon: ${buku.diskon ? "Ada" : "Tidak Ada"}`);

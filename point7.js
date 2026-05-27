function prosesData(judul, callback) { 
  console.log(`Memproses buku "${judul}"...`); 
  const hasil = judul.toUpperCase(); 
  callback(hasil); 
} 
 
prosesData("Laskar Pelangi", function(hasil) { 
  console.log("Hasil:", hasil); // Hasil: LASKAR PELANGI 
}); 
 
// Callback dalam operasi asynchronous 
setTimeout(() => {
   console.log("Loading selesai");
}, 5000);
ambilDataBuku() 
  .then((buku) => { 
    console.log("Data buku:", buku); 
  }) 
  .catch((error) => { 
    console.error("Error:", error); 
  }); 
 
  function ambilDataBuku() { 
  return new Promise((resolve) => { 
    setTimeout(() => { 
      resolve({
        judul: "Bumi Manusia",
        penulis: "Pramoedya",
        harga: 95000
      }); 
    }, 1500); 
  }); 
} 
 
async function tampilkanBuku() {
   try {
      console.log("Mengambil data buku...");
      const buku = await ambilDataBuku();
      console.log("Data buku:", buku);
      console.log(`Harga: Rp ${buku.harga}`);
   } catch (error) {
      console.error("Terjadi error:", error);
   }
} 

tampilkanBuku();
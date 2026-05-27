const berhasil = false;
setTimeout(function() { 
  console.log("Data buku berhasil dimuat setelah 2 detik"); 
}, 2000); 
 
function ambilDataBuku() { 
  return new Promise((resolve, reject) => { 
    setTimeout(() => { 
      const berhasil = true; // ubah ke false untuk simulasi gagal 
 
      if (berhasil) { 
        resolve({
        judul: "Laskar Pelangi",
        penulis: "Andrea Hirata",
        harga: 75000
        }); 
      } else { 
        reject("Gagal mengambil data buku"); 
      } 
    }, 1500); 
  }); 
} 
 
ambilDataBuku() 
  .then((buku) => {
   console.log(
      `${buku.judul} oleh ${buku.penulis}`
    );
  }) 
  .catch((error) => { 
    console.error("Error:", error); 
  });
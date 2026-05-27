let daftarBuku = ["Laskar Pelangi", "Bumi Manusia", "Sang Pemimpi"]; 
daftarBuku.push("Negeri 5 Menara");

// For loop 
for (let i = 0; i < daftarBuku.length; i++) { 
  console.log(`${i + 1}. ${daftarBuku[i]}`); 
} 

console.log("\n");
// For...of loop (modern JavaScript)
for (let buku of daftarBuku) {
   console.log(`Buku tersedia: ${buku}`);
}
const readline = require("readline");

// Membuat interface untuk input/output terminal
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Array penyimpanan data buku sementara
let daftarBuku = [];

// Fungsi menambah buku
function tambahBuku(judul, penulis = "Unknown") {
  const buku = {
    id: daftarBuku.length + 1,
    judul,
    penulis
  };

  daftarBuku.push(buku);

  console.log(`\nBuku "${judul}" berhasil ditambahkan.`);
}

// Fungsi menampilkan semua buku
function tampilkanBuku() {
  console.log("\n===== DAFTAR BUKU =====");

  if (daftarBuku.length === 0) {
    console.log("Belum ada buku.");
  } else {
    daftarBuku.forEach((buku) => {
      console.log(
        `${buku.id}. ${buku.judul} - ${buku.penulis}`
      );
    });
  }

  console.log("=======================\n");
}

// Fungsi simulasi mengambil data buku (async)
function ambilDataBuku() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data awal berhasil dimuat dari server.");
    }, 1500);
  });
}

// Fungsi utama
async function main() {
  console.log("===== APLIKASI MANAJEMEN BUKU =====");

  // Simulasi memuat data awal
  const pesan = await ambilDataBuku();

  console.log(pesan);

  // Input judul buku
  rl.question("Masukkan judul buku: ", (judul) => {

    // Validasi judul kosong
    if (judul.trim() === "") {
      console.log("Judul buku tidak boleh kosong.");
      rl.close();
      return;
    }

    // Input penulis buku
    rl.question("Masukkan penulis buku: ", (penulis) => {

      tambahBuku(judul, penulis);
      tampilkanBuku();

      // Tutup interface
      rl.close();
    });
  });
}

// Menjalankan program
main();
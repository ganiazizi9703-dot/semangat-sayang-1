// Mendapatkan elemen tombol dari HTML menggunakan ID
const tombol = document.getElementById('tombolAksi');

// Mendapatkan elemen paragraf output
const output = document.getElementById('pesanOutput');

// Menambahkan 'event listener' ke tombol
// Fungsi ini akan dijalankan SETIAP KALI tombol diklik
tombol.addEventListener('click', function() {
    // Mengubah konten teks dari elemen output
    output.textContent = 'Tombol sudah diklik! JavaScript berfungsi.';
    
    // Mengubah warna tombol sebentar
    tombol.style.backgroundColor = '#2ecc71'; // Warna hijau
    
    // Mengembalikan warna tombol setelah 1 detik
    setTimeout(() => {
        tombol.style.backgroundColor = '#e74c3c'; // Warna merah
    }, 1000);
});
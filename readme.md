# Praktikum 5 - JavaScript
Nama  : M. Rafi Al Hakim 
NIM   : 312410403
Kelas : TI.24.A.3

## Tujuan
1. Mempelajari dasar penulisan dan penggunaan JavaScript.  
2. Mengetahui cara kerja JavaScript di dalam dokumen HTML.  
3. Membuat contoh program JavaScript sederhana.  
4. Melakukan manipulasi elemen HTML menggunakan JavaScript.


## Langkah-Langkah Praktikum

# 1. Pengenalan JavaScript
Pada bagian ini dibuat contoh kode JavaScript yang diletakkan di tag `<head>` dan `<body>`.  
Program menampilkan pesan menggunakan `alert` dan menulis teks dengan `document.write()`.

# Hasil:
Muncul pop-up alert “Javascript pada tag head.” lalu di halaman tampil tulisan **Hello World**.

# 2. Pemakaian Alert
Membuat program menggunakan `window.alert()` untuk menampilkan pesan sederhana di layar.

# Hasil:
Muncul kotak dialog berisi teks “Selamat datang di JavaScript!”

# 3. Method dalam Objek
Mencoba method `document.write()` untuk menampilkan teks langsung di halaman browser.

# 4. Pemakaian Prompt
Menggunakan fungsi `prompt()` agar pengguna bisa mengetik nama.  
Nama yang dimasukkan kemudian ditampilkan dengan `document.write()`.

# Hasil:
User mengisi nama → muncul teks “Hai [nama], selamat belajar JavaScript!”

# 5. Fungsi dan Pemanggilan
Membuat sebuah fungsi `pesan()` yang dijalankan otomatis saat halaman dimuat (`onload`).

# Hasil:
Saat halaman dibuka, langsung muncul alert berisi pesan “Memanggil fungsi di dalam body onload”.

# 6. Operasi Aritmatika
Membuat fungsi `test(val1,val2)` untuk menampilkan hasil operasi:
- Perkalian  
- Pembagian  
- Penjumlahan  
- Pengurangan  
- Modulus  
Program dijalankan lewat tombol `onclick`.

# 7. Seleksi Kondisi (if..else)
Program meminta input nilai dari pengguna menggunakan `prompt()`, lalu menampilkan hasil apakah lulus atau tidak.

# Hasil:
Jika nilai ≥ 60 maka tampil “Anda Lulus”, kalau kurang dari itu “Anda Tidak Lulus”.

# 8. Operator Switch
Membuat percabangan `switch` berdasarkan angka yang dimasukkan.  
Setiap angka akan menampilkan teks berbeda.

# Hasil:  
Input 1 → “Anda memilih angka SATU”, dan seterusnya.

# 9. Form Input
Membuat form sederhana yang berisi input teks dan textarea.

# 10. Form Button
Membuat tombol dengan event `onclick` untuk menampilkan pesan alert saat tombol diklik.

# Hasil:
Klik tombol → muncul alert “Tombol telah diklik!”

# 11. Checkbox dan Perhitungan Otomatis
Membuat form dengan beberapa checkbox (kopi, teh, susu) yang memiliki harga masing-masing.  
Ketika checkbox dicentang, total harga akan dihitung otomatis.

# 12. Tugas Validasi Form
Bagian ini adalah tugas akhir dari praktikum.  
Form dibuat dengan beberapa input: Nama, Email, Umur, Alamat, dan Jenis Kelamin.  
Validasi dilakukan menggunakan JavaScript eksternal (`eksternal.js`).

# Aturan Validasi:
- Semua data wajib diisi.  
- Umur minimal 17 tahun.  
- Format email harus benar (mengandung @ dan .).  

# Hasil:
- Jika ada data kosong → muncul alert “Semua data wajib diisi!”.  
- Jika umur < 17 → alert “Umur minimal 17 tahun!”.  
- Jika format email salah → alert “Format email tidak valid!”.  
- Jika semua benar → muncul alert “Data berhasil dikirim!” dengan isi data yang dimasukkan.

# Kesimpulan
Dari praktikum ini saya belajar bahwa:
- JavaScript sangat berguna untuk membuat halaman web menjadi interaktif.  
- Event seperti `onclick`, `onload`, dan `onsubmit` bisa digunakan untuk menambahkan aksi tertentu.  
- Kode JavaScript bisa ditulis langsung di HTML atau dipisahkan di file eksternal agar lebih rapi.  
- Dengan JavaScript, kita juga bisa membuat validasi form agar input yang dikirim lebih aman dan benar.


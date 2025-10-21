function validasi() {
  var nama = document.forms["formTugas"]["nama"].value;
  var email = document.forms["formTugas"]["email"].value;
  var umur = document.forms["formTugas"]["umur"].value;
  var alamat = document.forms["formTugas"]["alamat"].value;
  var jenisKelamin = document.forms["formTugas"]["gender"].value;

  // cek field kosong
  if (nama == "" || email == "" || umur == "" || alamat == "" || jenisKelamin == "") {
    alert("Semua data wajib diisi!");
    return false;
  }

  // validasi umur minimal
  if (umur < 17) {
    alert("Umur minimal 17 tahun!");
    return false;
  }

  // validasi email sederhana
  var polaEmail = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(polaEmail)) {
    alert("Format email tidak valid!");
    return false;
  }

  // jika semua valid
  alert(
    "Data berhasil dikirim!\n" +
    "Nama: " + nama +
    "\nEmail: " + email +
    "\nUmur: " + umur +
    "\nAlamat: " + alamat +
    "\nJenis Kelamin: " + jenisKelamin
  );
  return true;
}

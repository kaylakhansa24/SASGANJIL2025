function hitung() {
  // menampung nilai harga
  let harga = Number(document.getElementById("harga").value)
  
  // menampung nilai jumlah 
  let jumlah = Number(document.getElementById("jumlah").value)
  
  // menampung nilai diskon 
  let diskon = Number(document.getElementById("diskon").value)
  
  // langkah 1: hitung subtotal
  let subtotal = harga * jumlah
  
  //langkah 2: menghitung diskon
  let potongan = subtotal * (diskon / 100)
  // langlah 3: menghitung layanan,misal 2%
  let layanan = subtotal * (2 / 100)
  
  let ongkir = 10000
  
  let aplikasi = 1000
  
  // lanhkah 4: hitung total
  let total = subtotal - potongan + layanan + ongkir + aplikasi
  
  // langkah 5: menampilkan hasil
  document.getElementById("hasil").innerHTML = `
Subtotal: Rp ${subtotal} <br>
Diskon (${diskon}%): -Rp ${potongan} <br>
Biaya layanan  : Rp (${layanan}) <br>
Biaya ongkir: Rp ${10000} <br>
Biaya aplikasi : Rp ${1000} <br>
Total Bayar : Rp ${total}
`
}
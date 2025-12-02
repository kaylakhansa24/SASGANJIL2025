function cekKelulusan() {
  let nilaiInput = document.getElementById("nilai").value;
  let hadirInput = document.getElementById("hadir").value;
  let hasil = "";
  if (!nilaiInput || !hadirInput) {
    hasil = "Harus Isi BB Dan TB";
    document.getElementById("hasil").innerHTML = hasil;
    document.getElementById("hasil").style.color = "c039"
    return;
  }
  
  if (
    (nilaiInput >= 100 * hadirInput >= 45) ||
    (nilaiInput >= 160 && hadirInput >= 45) ||
    (nilaiInput >= 160 && hadirInput >= 40)
    
  ) {
    hasil = "BMI:18.5(Normal"
    
    
  }
  if (
    (nilaiInput <= 170 && hadirInput >= 80) ||
    (nilaiInput <= 160 && hadirInput >= 50
    ) ||
    (nilaiInput <= 140 && hadirInput >= 40) 
    
  ) {
    hasil = "BMI:90(Kelebihan Berat Badan)"
    
    
  }
  else {
    hasil = "BMI:10(Kekurangan berat badan)"
  }
  document.getElementById("hasil").innerHTML = hasil
}
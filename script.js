function kirimPesan() {
  const nama = document.getElementById("nama").value || "Anonim";
  const pesan = document.getElementById("pesan").value;

  if (!pesan.trim()) return alert("Pesan tidak boleh kosong!");

  try {
    db.ref("pesan").push({
      nama: nama,
      pesan: pesan,
      waktu: Date.now()
    });
    document.getElementById("pesan").value = "";
  } catch (e) {
    // Fallback ke localStorage
    let data = JSON.parse(localStorage.getItem("pesan")) || [];
    data.push({ nama, pesan, waktu: Date.now() });
    localStorage.setItem("pesan", JSON.stringify(data));
  }
}

function tampilPesan(data) {
  const daftar = document.getElementById("daftarPesan");
  daftar.innerHTML = "";
  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<b>${item.nama}</b><br>${item.pesan}`;
    daftar.appendChild(div);
  });
}

// Ambil dari Firebase
try {
  db.ref("pesan").on("value", snapshot => {
    const arr = [];
    snapshot.forEach(child => arr.push(child.val()));
    tampilPesan(arr.reverse());
  });
} catch (e) {
  const data = JSON.parse(localStorage.getItem("pesan")) || [];
  tampilPesan(data.reverse());
}

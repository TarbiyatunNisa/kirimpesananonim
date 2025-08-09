if (localStorage.getItem("adminLogged") !== "true") {
  window.location.href = "login.html";
}

function logout() {
  localStorage.removeItem("adminLogged");
}

function hapusPesan(id) {
  if (confirm("Hapus pesan ini?")) {
    try {
      db.ref("pesan").child(id).remove();
    } catch (e) {
      let data = JSON.parse(localStorage.getItem("pesan")) || [];
      data = data.filter((_, i) => i !== id);
      localStorage.setItem("pesan", JSON.stringify(data));
      location.reload();
    }
  }
}

function exportJSON() {
  try {
    db.ref("pesan").once("value").then(snapshot => {
      const data = [];
      snapshot.forEach(child => data.push(child.val()));
      downloadFile(data);
    });
  } catch (e) {
    const data = JSON.parse(localStorage.getItem("pesan")) || [];
    downloadFile(data);
  }
}

function downloadFile(data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pesan.json";
  a.click();
}

try {
  db.ref("pesan").on("value", snapshot => {
    const daftar = document.getElementById("daftarPesan");
    daftar.innerHTML = "";
    snapshot.forEach(child => {
      const data = child.val();
      const div = document.createElement("div");
      div.className = "message";
      div.innerHTML = `<b>${data.nama}</b><br>${data.pesan}<br>
        <button onclick="hapusPesan('${child.key}')">Hapus</button>`;
      daftar.appendChild(div);
    });
  });
} catch (e) {
  const data = JSON.parse(localStorage.getItem("pesan")) || [];
  const daftar = document.getElementById("daftarPesan");
  data.forEach((d, i) => {
    const div = document.createElement("div");
    div.className = "message";
    div.innerHTML = `<b>${d.nama}</b><br>${d.pesan}<br>
      <button onclick="hapusPesan(${i})">Hapus</button>`;
    daftar.appendChild(div);
  });
}

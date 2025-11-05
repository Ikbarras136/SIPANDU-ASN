// SIPANDU ASN JavaScript
let pegawaiList = JSON.parse(localStorage.getItem("pegawaiList") || "[]");

function saveAll() {
  localStorage.setItem("pegawaiList", JSON.stringify(pegawaiList));
}

function renderPegawai() {
  const tbody = document.getElementById("pegawaiTabel");
  tbody.innerHTML = "";
  pegawaiList.forEach((p, i) => {
    tbody.innerHTML += `<tr><td>${i + 1}</td><td>${p.nama}</td><td>${p.nip}</td><td>${p.tglLahir}</td><td>${p.jabatan}</td><td>${p.pangkat}</td><td>${p.tmtPangkat}</td><td>${p.tmtKgb}</td><td>${p.noTelepon}</td><td><button onclick="editPegawai(${i})">Edit</button><button onclick="deletePegawai(${i})">Hapus</button></td></tr>`;
  });
}

function editPegawai(i) {
  const p = pegawaiList[i];
  document.getElementById("nama").value = p.nama;
  document.getElementById("nip").value = p.nip;
  document.getElementById("tglLahir").value = p.tglLahir;
  document.getElementById("jabatan").value = p.jabatan;
  document.getElementById("pangkat").value = p.pangkat;
  document.getElementById("tmtPangkat").value = p.tmtPangkat;
  document.getElementById("tmtKgb").value = p.tmtKgb;
  document.getElementById("noTelepon").value = p.noTelepon;
  document.getElementById("editingIndex").value = i;
  document.getElementById("submitBtn").textContent = "Simpan";
}

function deletePegawai(i) {
  if(confirm("Yakin hapus?")) {
    pegawaiList.splice(i,1);
    saveAll();
    renderPegawai();
  }
}

document.getElementById("pegawaiForm").addEventListener("submit", e => {
  e.preventDefault();
  const data = {
    nama: nama.value,
    nip: nip.value,
    tglLahir: tglLahir.value,
    jabatan: jabatan.value,
    pangkat: pangkat.value,
    tmtPangkat: tmtPangkat.value,
    tmtKgb: tmtKgb.value,
    noTelepon: noTelepon.value
  };
  const idx = parseInt(editingIndex.value);
  if(idx >= 0){ pegawaiList[idx]=data; editingIndex.value=-1; }
  else pegawaiList.push(data);
  saveAll();
  renderPegawai();
  e.target.reset();
  submitBtn.textContent="Tambah";
});

function showTab(id) {
  document.querySelectorAll("#content section").forEach(s=>s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  document.querySelectorAll("nav button").forEach(b=>b.classList.remove("active"));
  event.target.classList.add("active");
}

function toggleMode() {
  document.body.classList.toggle("dark");
  const btn=document.getElementById("toggleMode");
  btn.textContent=document.body.classList.contains("dark")?"☀️ Mode Terang":"🌙 Mode Gelap";
}

renderPegawai();

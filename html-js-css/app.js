const $ = s => document.querySelector(s);

// Navigasi antar halaman
document.querySelectorAll("nav button").forEach(btn => btn.onclick = () => {
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("aktif", b === btn));
  document.querySelectorAll("main > section").forEach(s => s.hidden = s.id !== btn.dataset.hal);
});

// Daftar gejala
$("#daftar-gejala").innerHTML = Object.entries(GEJALA).map(([kode, teks]) =>
  `<label><input type="checkbox" value="${kode}"><b>${kode}</b><span>${teks}</span></label>`
).join("");

const terpilih = () => [...document.querySelectorAll("#daftar-gejala input:checked")].map(i => i.value);

$("#daftar-gejala").onchange = () => {
  $("#jumlah").textContent = terpilih().length;
  $("#hasil").innerHTML = "";
};

$("#cari").oninput = e => {
  const q = e.target.value.toLowerCase();
  document.querySelectorAll("#daftar-gejala label").forEach(l =>
    l.hidden = !l.textContent.toLowerCase().includes(q));
};

$("#reset").onclick = () => {
  document.querySelectorAll("#daftar-gejala input").forEach(i => i.checked = false);
  $("#cari").value = "";
  $("#cari").oninput({ target: $("#cari") });
  $("#daftar-gejala").onchange();
};

$("#diagnosa-btn").onclick = () => {
  const fakta = terpilih();
  const kotak = $("#hasil");
  if (!fakta.length) {
    kotak.innerHTML = `<div class="kartu peringatan">Pilih minimal satu gejala.</div>`;
    return;
  }
  const { jejak, hasil } = forwardChaining(fakta);

  const kesimpulan = hasil.length
    ? hasil.map(a => `<div class="kartu sukses">
        <small>${a.kode}</small><h3>${a.nama}</h3>
        <p><b>Solusi:</b> ${a.solusi}</p>
        <small>${a.dariJurnal ? "Solusi dari jurnal (Tabel 5)" : "Solusi usulan, tidak tercantum di jurnal"}</small>
      </div>`).join("")
    : `<div class="kartu peringatan">Tidak ada aturan yang terpenuhi. Periksa lagi gejalanya atau hubungi teknisi.</div>`;

  // Tampilkan proses: hanya aturan yang minimal satu syaratnya cocok
  const baris = jejak.filter(j => j.cocok.length).map(j => {
    const status = hasil.includes(j.aturan) ? "Kesimpulan"
      : j.terpenuhi ? "Terpenuhi, tercakup aturan lain" : "Tidak terpenuhi";
    const syarat = j.aturan.syarat.map(g =>
      `<span class="chip ${j.cocok.includes(g) ? "ya" : ""}">${g}</span>`).join("");
    return `<tr><td>${j.aturan.kode}</td><td>${syarat}</td>
      <td>${j.cocok.length}/${j.aturan.syarat.length}</td><td>${status}</td></tr>`;
  }).join("");

  kotak.innerHTML = `${kesimpulan}
    <h3>Proses forward chaining</h3>
    <p><b>Fakta awal:</b> ${fakta.join(", ")}</p>
    <div class="gulir"><table>
      <tr><th>Aturan</th><th>Syarat (IF)</th><th>Cocok</th><th>Status</th></tr>${baris}
    </table></div>`;
  kotak.scrollIntoView({ behavior: "smooth" });
};

// Halaman basis aturan
$("#tabel-aturan").innerHTML = `<tr><th>No</th><th>IF</th><th>THEN</th></tr>` +
  ATURAN.map((a, i) => `<tr><td>${i + 1}</td><td>${a.syarat.join(" AND ")}</td>
    <td><b>${a.kode}</b> ${a.nama}</td></tr>`).join("");

// Halaman pengujian: dihitung langsung oleh mesin inferensi
let benar = 0;
const barisUji = DATA_UJI.map((d, i) => {
  const kode = forwardChaining(d.gejala).hasil.map(a => a.kode);
  const valid = kode.length === 1 && kode[0] === d.pakar;
  if (valid) benar++;
  return `<tr><td>${i + 1}</td><td>${d.opd}</td><td>${d.gejala.join(", ")}</td>
    <td>${d.pakar}</td><td>${kode.join(", ") || "-"}</td><td>${valid ? "1 (Valid)" : "0"}</td></tr>`;
}).join("");
$("#tabel-uji").innerHTML =
  `<tr><th>No</th><th>OPD</th><th>Gejala</th><th>Pakar</th><th>Sistem</th><th>Nilai</th></tr>${barisUji}`;
$("#akurasi").textContent =
  `Akurasi = ${benar} / ${DATA_UJI.length} × 100% = ${(benar / DATA_UJI.length * 100).toFixed(0)}%`;

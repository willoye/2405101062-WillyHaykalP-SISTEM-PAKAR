// Sumber: Zaki dkk. (2023), Jurnal TEKNOSI Vol. 9 No. 3, hlm. 227-236

// Tabel 2: gejala
const GEJALA = {
  GG01: "Koneksi internet di OPD mati total",
  GG02: "Tidak bisa ping ke router distribusi Diskominfotik",
  GG03: "Lampu indikator loss pada modem menyala",
  GG04: "Redaman kabel tinggi",
  GG05: "Lampu indikator power pada modem tidak menyala",
  GG06: "Tidak bisa ping ke router OPD",
  GG07: "Lampu power router tidak menyala / tidak normal",
  GG08: "Lampu power switch tidak menyala / tidak normal",
  GG09: "Komputer user tidak mendapatkan akses internet",
  GG10: "Lampu power hub tidak menyala / tidak normal",
  GG11: "Tidak ada internet saat memakai access point",
  GG12: "SSID access point tidak terbaca oleh perangkat",
  GG13: "Lampu power access point tidak menyala",
  GG14: "Perangkat access point tidak merespon",
  GG15: "Lampu port LAN di hub ke komputer tidak menyala",
  GG16: "Lampu LAN card pada komputer tidak menyala",
  GG17: "Status network connection: cable unplugged",
  GG18: "Kabel LAN tidak terpasang dengan baik / rusak",
  GG19: "Lampu port LAN router yang ke switch tidak menyala",
  GG20: "Lampu port LAN switch yang ke router tidak menyala",
  GG21: "Tidak bisa ping ke router distribusi",
  GG22: "Lampu port LAN router yang ke modem tidak menyala",
  GG23: "Lampu port LAN modem yang ke router tidak menyala",
  GG24: "Status SSID access point: no internet / limited access",
  GG25: "Lampu LAN pada access point tidak menyala",
  GG26: "Lampu port LAN switch yang ke access point tidak menyala",
  GG27: "Lampu indikator LAN card pada komputer tidak menyala",
  GG28: "Kabel LAN dari hub ke komputer berfungsi dengan baik",
  GG29: "Internet tidak stabil, sangat lambat, latency tinggi",
  GG30: "Loading halaman lambat saat browsing",
  GG31: "Ping ke router OPD putus-putus",
  GG32: "Ping ke router distribusi putus-putus",
  GG33: "Tidak bisa ping ke google atau 8.8.8.8",
  GG34: "Perangkat tidak mendapat IP dinamis (DHCP) dari router OPD",
  GG35: "Perangkat bisa internet setelah dipasang IP statis"
};

// Tabel 1 (gangguan) + Tabel 3 (aturan).
// dariJurnal: true = solusi ada di Tabel 5; false = usulan tambahan.
const ATURAN = [
  ["PG01","Kabel Fiber Optic rusak / bermasalah","01 02 03 04","Perbaikan kabel FO oleh pihak provider (Transnet).",true],
  ["PG02","Router distribusi mati / bermasalah","01 02","Laporkan ke teknisi Diskominfotik untuk memeriksa router distribusi.",false],
  ["PG03","Modem mati / rusak","01 02 05","Periksa kabel power dan adaptor modem; ganti modem bila tetap mati.",false],
  ["PG04","Kabel LAN modem ke router tidak tersambung","01 02 18 22 23","Pasang ulang atau ganti kabel LAN dari modem ke router.",false],
  ["PG05","Router mati / rusak","01 06 07 08","Periksa sumber listrik router; ganti router bila rusak.",false],
  ["PG06","Kabel LAN router ke switch tidak tersambung","01 06 18 19 20","Pasang ulang atau ganti kabel LAN dari router ke switch.",false],
  ["PG07","Switch mati / rusak","01 06 08","Melakukan penggantian switch.",true],
  ["PG08","Modem, router, dan switch hang","01 06","Restart modem, router, dan switch secara berurutan.",false],
  ["PG09","Looping","29 30 31 21","Cari dan lepas kabel yang membentuk loop pada switch/hub.",false],
  ["PG10","Kabel LAN switch ke access point tidak tersambung","11 18 24 25 26","Pasang ulang atau ganti kabel LAN dari switch ke access point.",false],
  ["PG11","Access point rusak / mati","11 12 13","Penggantian perangkat access point.",true],
  ["PG12","Access point hang","11 14","Restart perangkat access point.",true],
  ["PG13","Collision","29 34 35","Periksa DHCP server dan konflik alamat IP; hubungi teknisi.",false],
  ["PG14","Hub mati / rusak","06 09 10","Periksa power hub; ganti hub bila rusak.",false],
  ["PG15","Kabel LAN hub ke komputer tidak tersambung","09 15 16 17 18","Memperbaiki kabel LAN.",true],
  ["PG16","LAN card komputer rusak / bermasalah","09 16 27 28","Periksa driver; ganti LAN card bila rusak.",false],
  ["PG17","Overload bandwidth / internet limited access","29 30 32 21","Batasi pemakaian bandwidth; laporkan bila terus terjadi.",false],
  ["PG18","Gangguan massal (GAMAS) di seluruh OPD","01 33","Laporkan ke Diskominfotik dan tunggu pemulihan.",false]
].map(([kode, nama, gejala, solusi, dariJurnal]) => ({
  kode, nama, solusi, dariJurnal, syarat: gejala.split(" ").map(n => "GG" + n)
}));

// Tabel 6: 11 data uji (OPD, diagnosa pakar, gejala)
const DATA_UJI = [
  ["Dinas Sosial","PG07","01 06 08"],
  ["DPPA","PG01","01 02 03 04"],
  ["Satpol PP","PG15","09 15 16 17 18"],
  ["PSDA","PG11","11 12 13"],
  ["KPID","PG15","09 15 16 17 18"],
  ["Dinas Pangan","PG01","01 02 03 04"],
  ["DPMD","PG01","01 02 03 04"],
  ["DLH","PG11","11 12 13"],
  ["KESBANGPOL","PG12","11 14"],
  ["Bapenda","PG01","01 02 03 04"],
  ["Biro Umum","PG07","01 06 08"]
].map(([opd, pakar, g]) => ({ opd, pakar, gejala: g.split(" ").map(n => "GG" + n) }));

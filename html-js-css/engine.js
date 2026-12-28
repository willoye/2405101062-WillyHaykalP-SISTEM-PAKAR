// Forward chaining satu tahap (tanpa tingkatan):
// fakta (gejala) -> cocokkan semua aturan IF-THEN -> kesimpulan (gangguan).
// Tidak ada kesimpulan antara, bobot, atau persentase keyakinan.
function forwardChaining(fakta) {
  const memori = new Set(fakta);

  const jejak = ATURAN.map(a => {
    const cocok = a.syarat.filter(g => memori.has(g));
    return { aturan: a, cocok, terpenuhi: cocok.length === a.syarat.length };
  });

  const terpenuhi = jejak.filter(j => j.terpenuhi).map(j => j.aturan);

  // Bila syarat suatu aturan sudah tercakup penuh oleh aturan lain yang juga
  // terpenuhi (mis. PG02 di dalam PG01), pakai aturan yang lebih lengkap.
  const hasil = terpenuhi.filter(a => !terpenuhi.some(b =>
    b.syarat.length > a.syarat.length && a.syarat.every(g => b.syarat.includes(g))
  ));

  return { jejak, terpenuhi, hasil };
}

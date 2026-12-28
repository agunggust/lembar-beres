/* Mesin toko. Isi tokonya ada di katalog.js. */
{
const aman = s => String(s ?? "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const angka = n => (n < 0 ? "-" : "") + String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+$)/g, ".");
const rp = n => (n < 0 ? "-Rp" : "Rp") + angka(Math.abs(n));
const digit = s => Number(String(s).replace(/\D/g, "").slice(0, 10) || 0);
const jumlah = (a, f) => a.reduce((t, x) => t + f(x), 0);

/* ---------- demo ---------- */
const kotak = (jalur, nilai, label) =>
  `<input type="text" inputmode="numeric" autocomplete="off" id="f-${jalur.replace(/\./g, "-")}" data-jalur="${jalur}" value="${angka(nilai)}" aria-label="${aman(label)}">`;

const DEMO = {
  budget: {
    awal: () => ({ gaji: 5000000, pos: [["Kos", 1200000], ["Makan", 1500000], ["Transport", 400000], ["Tabungan", 750000], ["Hiburan", 350000]] }),
    atas: d => `<div class="modal"><span>Gaji sebulan</span>${kotak("gaji", d.gaji, "Gaji sebulan")}</div>`,
    lebar: [36, 40, 24], kepala: ["Pos", "Rencana", "Dari gaji"],
    baris: d => d.pos.map((p, i) => [aman(p[0]), kotak(`pos.${i}.1`, p[1], p[0]), `<span data-persen="${i}"></span>`]),
    hitung: d => {
      const total = jumlah(d.pos, p => p[1]), sisa = d.gaji - total;
      return { rinci: [["Total rencana", rp(total)]], utama: [sisa < 0 ? "Gajinya kurang" : "Sisa gaji", sisa],
        persen: d.pos.map(p => d.gaji ? Math.round(p[1] / d.gaji * 100) + "%" : "-") };
    }
  },
  acara: {
    awal: () => ({ iuran: 150000, orang: [["Rani", true], ["Bagas", true], ["Dewi", false], ["Yoga", true], ["Putri", false]], keluar: 275000 }),
    atas: d => `<div class="modal"><span>Iuran per orang</span>${kotak("iuran", d.iuran, "Iuran per orang")}</div>
      <div class="modal"><span>Uang keluar</span>${kotak("keluar", d.keluar, "Uang keluar")}</div>`,
    lebar: [50, 50], kepala: ["Peserta", "Status bayar"],
    baris: d => d.orang.map((o, i) => [aman(o[0]), `<label class="cek"><input type="checkbox" id="f-orang-${i}" data-jalur="orang.${i}.1"${o[1] ? " checked" : ""}>Lunas</label>`]),
    hitung: d => {
      const lunas = d.orang.filter(o => o[1]).length;
      return { rinci: [["Uang masuk", rp(lunas * d.iuran)], ["Belum dibayar", `${rp((d.orang.length - lunas) * d.iuran)} (${d.orang.length - lunas} orang)`]],
        utama: ["Saldo kas", lunas * d.iuran - d.keluar] };
    }
  },
  jualan: {
    awal: () => ({ barang: [["Es kopi susu", 24, 15000, 7000], ["Roti bakar", 10, 12000, 6500], ["Teh manis", 18, 5000, 1500]] }),
    atas: () => "",
    lebar: [30, 17, 28, 25], kepala: ["Barang", "Laku", "Harga", "Modal"],
    baris: d => d.barang.map((b, i) => [aman(b[0]), kotak(`barang.${i}.1`, b[1], b[0] + ", jumlah laku"), kotak(`barang.${i}.2`, b[2], b[0] + ", harga jual"), kotak(`barang.${i}.3`, b[3], b[0] + ", modal")]),
    hitung: d => {
      const omzet = jumlah(d.barang, b => b[1] * b[2]), modal = jumlah(d.barang, b => b[1] * b[3]);
      return { rinci: [["Omzet", rp(omzet)], ["Modal", rp(modal)]], utama: [omzet < modal ? "Rugi hari ini" : "Untung hari ini", omzet - modal] };
    }
  }
};

/* Angka yang diketik pengunjung cuma disimpan di browsernya sendiri */
const KUNCI = "toko-coba-v1";
let simpanan = {};
try { simpanan = JSON.parse(localStorage.getItem(KUNCI)) || {}; } catch {}
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(simpanan)); } catch {} };
const sebentuk = (a, b) => typeof a === typeof b && (typeof a !== "object" || (b && Object.keys(a).length === Object.keys(b).length && Object.keys(a).every(k => sebentuk(a[k], b[k]))));
const data = jenis => {
  const awal = DEMO[jenis].awal();
  return sebentuk(awal, simpanan[jenis]) ? simpanan[jenis] : awal;
};

const nota = p => {
  const D = DEMO[p.coba];
  if (!D) return "";
  const d = data(p.coba);
  return `<div><div class="rangkap"><div class="nota" data-demo="${p.coba}">
    <div class="kop"><b>${aman(p.nama)}</b><button type="button" class="ulang" id="ulang">Reset angka</button></div>
    ${D.atas(d)}
    <table><thead><tr>${D.kepala.map((k, i) => `<th scope="col" style="width:${D.lebar[i]}%">${k}</th>`).join("")}</tr></thead>
    <tbody>${D.baris(d).map(r => `<tr>${r.map(s => `<td>${s}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="hasil" aria-live="polite"></div>
  </div></div><p class="petunjuk">Yang bertulisan tangan bisa kamu ganti. Angka di halaman ini cuma contoh.</p></div>`;
};

const hitungUlang = () => {
  const el = document.querySelector("[data-demo]");
  if (!el) return;
  const jenis = el.dataset.demo, h = DEMO[jenis].hitung(data(jenis)), [label, nilai] = h.utama;
  el.querySelector(".hasil").innerHTML = h.rinci.map(([a, b]) => `<div><span>${a}</span><span>${b}</span></div>`).join("")
    + `<div class="utama${nilai < 0 ? " minus" : ""}"><span>${label}</span><span>${rp(nilai)}</span></div>`;
  el.querySelectorAll("[data-persen]").forEach(s => { s.textContent = h.persen[s.dataset.persen]; });
};

/* ---------- pembayaran ---------- */
const linkSah = s => { try { const u = new URL(String(s).trim()); return u.protocol === "https:" ? u.href : ""; } catch { return ""; } };
const beli = p => {
  const link = linkSah(p.linkBayar);
  return link
    ? `<a class="tombol" id="beli" href="${aman(link)}" target="_blank" rel="noopener">Beli ${rp(p.harga)}</a>
       <p class="catatan">Bayarnya di halaman Mayar. Link unduhan datang otomatis setelah pembayaran terkonfirmasi.</p>`
    : `<button type="button" class="tombol" id="beli" disabled>Belum bisa dibeli</button>
       <p class="catatan">Pembayaran buat template ini lagi disiapin.</p>`;
};

/* ---------- halaman ---------- */
const kepala = `${TOKO.modeContoh ? `<div class="contoh"><p>Toko ini masih contoh. Produk dan harganya belum final, dan belum bisa dibeli.</p></div>` : ""}
<header><div class="isi"><a class="nama" href="#beranda">${aman(TOKO.nama)}</a>
<nav aria-label="Menu"><a href="#template">Template</a><a href="#cara-beli">Cara beli</a><a href="#tanya">Tanya</a></nav></div></header>`;

const kaki = () => {
  const { whatsapp, email } = TOKO.kontak, wa = String(whatsapp).replace(/\D/g, "");
  const cara = [
    wa && `WhatsApp: <a href="https://wa.me/${wa}" target="_blank" rel="noopener">+${wa}</a>`,
    email && `Email: <a href="mailto:${aman(email)}">${aman(email)}</a>`
  ].filter(Boolean);
  return `<footer class="band" id="kontak"><div class="isi"><a class="nama" href="#beranda">${aman(TOKO.nama)}</a>
    <p>${cara.join("<br>") || "Kontak penjual belum diisi."}</p></div></footer>`;
};

const kartu = p => {
  const h = DEMO[p.coba] && DEMO[p.coba].hitung(DEMO[p.coba].awal());
  return `<li><a href="#${aman(p.id)}">${h ? `<span class="angka"><small>${h.utama[0]}</small><strong>${angka(h.utama[1])}</strong></span>` : ""}
    <div class="ket"><h3>${aman(p.nama)}</h3><span>${aman(p.ringkas)}</span>
    <span class="bawah"><span class="harga">${rp(p.harga)}</span><span class="lihat">${h ? "Coba dan lihat isinya" : "Lihat isinya"}</span></span></div></a></li>`;
};

const beranda = () => `${kepala}<main>
<section class="band depan" id="beranda"><div class="isi dua"><div class="kata"><h1>${aman(TOKO.judul)}</h1><p>${aman(TOKO.kalimat)}</p>
<a class="tombol" href="#${aman(TOKO.produk[0].id)}">Lihat ${aman(TOKO.produk[0].nama.toLowerCase())}</a></div>${nota(TOKO.produk[0])}</div></section>
<section class="band" id="template"><div class="isi"><h2>Semua template</h2><ul class="rak">${TOKO.produk.map(kartu).join("")}</ul></div></section>
<section class="band cara" id="cara-beli"><div class="isi"><h2>Cara belinya</h2><ol>
<li><h3>Coba di halaman produk</h3><p>Ganti angkanya sampai kamu yakin templatenya pas.</p></li>
<li><h3>Bayar lewat Mayar</h3><p>Bisa QRIS, transfer bank, atau e-wallet. Satu pembayaran buat satu template.</p></li>
<li><h3>Unduh filenya</h3><p>Link unduhan datang otomatis setelah pembayaran terkonfirmasi.</p></li></ol></div></section>
<section class="band" id="tanya"><div class="isi"><h2 style="margin-bottom:22px">Yang sering ditanyain</h2>${TOKO.tanya.map(([t, j]) => `<details><summary>${aman(t)}</summary><p>${aman(j)}</p></details>`).join("")}</div></section>
</main>${kaki()}`;

const rincian = p => `${kepala}<main>
<section class="band depan"><div class="isi"><a class="balik" href="#template">Kembali ke semua template</a>
<div class="dua atas"><div class="rinci"><h1>${aman(p.nama)}</h1><p>${aman(p.ringkas)}</p><p class="harga">${rp(p.harga)}</p>${beli(p)}</div>${nota(p)}</div></div></section>
<section class="band"><div class="isi dalam"><div><h2>Isi filenya</h2><ul>${p.isi.map(x => `<li>${aman(x)}</li>`).join("")}</ul></div>
<div><h2>Cocok buat siapa</h2><p>${aman(p.cocok)}</p><p>Filenya format .xlsx, bisa dibuka di Microsoft Excel atau Google Sheets.</p></div></div></section>
</main>${kaki()}`;

const wadah = document.getElementById("toko");
let tampil = null;
const buka = pertama => {
  const id = location.hash.slice(1), p = TOKO.produk.find(x => x.id === id), layar = p ? p.id : "beranda";
  if (layar !== tampil) {
    tampil = layar;
    wadah.innerHTML = p ? rincian(p) : beranda();
    document.title = p ? `${p.nama} - ${TOKO.nama}` : TOKO.nama;
    hitungUlang();
  }
  if (p || !id || id === "beranda") { if (!pertama || p) scrollTo(0, 0); }
  else document.getElementById(id)?.scrollIntoView();
};

wadah.addEventListener("input", e => {
  const el = e.target, jalur = el.dataset.jalur;
  if (!jalur) return;
  const jenis = el.closest("[data-demo]").dataset.demo, d = data(jenis), kunci = jalur.split("."), akhir = kunci.pop();
  let nilai = el.checked;
  if (el.type === "text") {
    /* rapihin titik ribuan tanpa ngelempar kursor */
    const kanan = el.value.slice(el.selectionEnd).replace(/\D/g, "").length;
    nilai = digit(el.value);
    el.value = angka(nilai);
    let i = el.value.length, n = 0;
    while (i > 0 && n < kanan) if (/\d/.test(el.value[--i])) n++;
    el.setSelectionRange(i, i);
  }
  kunci.reduce((o, k) => o[k], d)[akhir] = nilai;
  simpanan[jenis] = d;
  simpan();
  hitungUlang();
});
wadah.addEventListener("focusin", e => { if (e.target.matches("input[type=text]")) e.target.select(); });
wadah.addEventListener("click", e => {
  if (e.target.id === "ulang") {
    delete simpanan[e.target.closest("[data-demo]").dataset.demo];
    simpan(); tampil = null;
    const y = scrollY; buka(true); scrollTo(0, y);
    document.getElementById("ulang")?.focus({ preventScroll: true });
    return;
  }
  /* pencet link yang hash-nya sama kayak sekarang tetap harus pindah */
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); buka(); }
});
addEventListener("hashchange", () => buka());
buka(true);
}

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

const demo = p => {
  const D = DEMO[p.coba];
  if (!D) return "";
  const d = data(p.coba);
  return `<div class="kertas" data-demo="${p.coba}">
    <div class="kop"><h2>Coba hitungannya</h2><button type="button" class="ulang" id="ulang">Reset angka</button></div>
    ${D.atas(d)}
    <table><thead><tr>${D.kepala.map((k, i) => `<th scope="col" style="width:${D.lebar[i]}%">${k}</th>`).join("")}</tr></thead>
    <tbody>${D.baris(d).map(r => `<tr>${r.map(s => `<td>${s}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <div class="hasil" aria-live="polite"></div>
    <p class="petunjuk">Yang bertulisan pulpen bisa kamu ganti. Angkanya cuma disimpan di browsermu.</p>
  </div>`;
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
const usul = (ya, teks) => ya && TOKO.modeContoh ? `<p class="usulan">${teks}</p>` : "";
const beli = p => {
  const link = p.siap && linkSah(p.linkBayar);
  if (link) return `<a class="tombol" href="${aman(link)}" target="_blank" rel="noopener">Beli ${rp(p.harga)}</a><p class="kecil">Bayarnya di halaman Mayar. Link unduhan dikirim otomatis setelah pembayaran terkonfirmasi.</p>`;
  return `<button type="button" class="tombol" disabled>Belum bisa dibeli</button><p class="kecil">${p.siap ? "Pembayarannya lagi disiapin." : "Filenya belum dibuat. Yang bisa dipakai baru hitungan contohnya."}</p>`;
};

/* ---------- isi file asli ---------- */
const kelas = j => [j.replace(">", "").split("").join(" "), j.includes(">") ? "r" : ""].filter(Boolean).join(" ");
const tabel = L => {
  const K = L.kol.length, huruf = i => String.fromCharCode(65 + i);
  return `<table class="sel" style="width:${30 + L.kol.reduce((a, b) => a + b, 0) * 5.75}px"><thead><tr><th style="width:30px"></th>${L.kol.map((l, i) => `<th style="width:${l * 5.75}px">${huruf(i)}</th>`).join("")}</tr></thead>
  <tbody${K === 2 ? ' class="lipat"' : ""}>${L.baris.map((b, r) => `<tr><th>${r + 1}</th>${r < 2
    ? `<td colspan="${K}" class="${kelas(b[0][1])}">${aman(b[0][0])}</td>`
    : b.map(s => Array.isArray(s) ? `<td class="${kelas(s[1])}">${aman(s[0])}</td>` : `<td>${aman(s)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
};
const lembarProduk = p => (typeof LEMBAR === "object" && LEMBAR[p.id]) || [];
const pilihLembar = (p, nama) => {
  const L = lembarProduk(p).find(x => x.nama === nama), g = document.getElementById("gulir");
  if (!L || !g) return;
  g.innerHTML = tabel(L); g.scrollTop = g.scrollLeft = 0;
  g.setAttribute("aria-label", "Isi sheet " + nama);
  document.getElementById("ket").textContent = (p.lembar && p.lembar[nama]) || "";
  document.querySelectorAll("[data-lembar]").forEach(t => t.setAttribute("aria-pressed", t.dataset.lembar === nama));
};
const berkas = p => {
  const L = lembarProduk(p);
  if (!L.length) return "";
  return `<section class="jarak bagian"><div class="lebar"><h2>Isi filenya, sheet demi sheet</h2><div class="berkas">
    <ol class="langkah">${(p.langkah || []).map(([j, t, s]) => `<li><button type="button" data-lembar="${aman(s)}"><span><b>${aman(j)}</b><span>${aman(t)}</span></span></button></li>`).join("")}</ol>
    <div><div class="buku"><div class="gulir" id="gulir" tabindex="0" role="region"></div>
    <div class="tab">${L.map(x => `<button type="button" data-lembar="${aman(x.nama)}">${aman(x.nama)}</button>`).join("")}</div></div>
    <p class="ket" id="ket" aria-live="polite"></p></div></div></div></section>`;
};

/* ---------- halaman ---------- */
const kepala = `${TOKO.modeContoh ? `<div class="draf jarak"><p class="lebar">Toko ini masih contoh. Harga dan aturannya belum final, dan belum bisa beli.</p></div>` : ""}
<header class="jarak"><div class="lebar"><a class="nama" href="#beranda">${aman(TOKO.nama)}</a>
<nav aria-label="Menu"><a href="#template">Template</a><a href="#cara-beli">Cara beli</a></nav></div></header>`;

const kontak = () => {
  const { whatsapp, email } = TOKO.kontak, wa = String(whatsapp).replace(/\D/g, "");
  return [
    wa && `WhatsApp: <a href="https://wa.me/${wa}" target="_blank" rel="noopener">+${wa}</a>`,
    email && `Email: <a href="mailto:${aman(email)}">${aman(email)}</a>`
  ].filter(Boolean).join("<br>") || "Kontak penjual belum diisi.";
};
const kaki = () => `<footer class="jarak"><div class="lebar"><a class="nama" href="#beranda">${aman(TOKO.nama)}</a><p>${kontak()}</p></div></footer>`;

const map = (p, i) => {
  const intip = p.siap && lembarProduk(p).find(x => x.nama === "Bulan ini");
  return `<a class="map ${aman(p.warna)}${intip ? " satu" : ""}" href="#${aman(p.id)}"><span class="kuping" style="left:${[5, 34, 58][i % 3]}%">${p.siap ? "Udah jadi" : "Lagi dibuat"}</span>
    <div class="jarak dalam"><div class="lebar"><div><h2>${aman(p.nama)}</h2><p>${aman(p.ringkas)}</p>
    ${p.siap ? `<p class="harga">${rp(p.harga)}</p>` : `<p>Filenya belum ada, tapi hitungannya udah bisa dicoba.</p>`}</div>
    ${intip ? `<div class="intip" aria-hidden="true">${tabel(intip)}</div>` : ""}</div></div></a>`;
};

const beranda = () => `${kepala}<main>
<section class="jarak buka" id="beranda"><h1 class="lebar">${aman(TOKO.kalimat)}</h1></section>
<section id="template" aria-label="Semua template">${TOKO.produk.map(map).join("")}</section>
<section class="jarak info" id="cara-beli"><div class="lebar"><h2>Cara beli</h2><p class="ket">${aman(TOKO.caraBeli)}</p></div></section>
</main>${kaki()}`;

const isiRinci = x => Array.isArray(x) ? `<ul>${x.map(t => `<li>${aman(t)}</li>`).join("")}</ul>` : `<p>${aman(x)}</p>`;
const rincian = p => {
  const L = p.lisensi, R = p.refund;
  const baris = [
    ...(p.rincian || []).map(([j, x]) => [aman(j), isiRinci(x)]),
    L && ["Lisensi", `<h3>Boleh</h3><p>${aman(L.boleh)}</p><h3>Nggak boleh</h3><p>${aman(L.jangan)}</p>${usul(L.usulan, "Ini masih usulan, belum final.")}`],
    R && ["Kalau filenya bermasalah", `<p>${aman(R.teks)}</p>${usul(R.usulan, "Ini masih usulan, belum final.")}`],
    p.tanya && ["Yang mungkin kamu tanyain", p.tanya.map(([t, j]) => `<h3>${aman(t)}</h3><p>${aman(j)}</p>`).join("")]
  ].filter(Boolean);
  const sampul = [...(p.sampul || []), ...(p.siap ? [["Harga", rp(p.harga)]] : [["Status", "lagi dibuat"]])];
  return `${kepala}<main>
<section class="terbuka jarak ${aman(p.warna)}"><a class="kuping" href="#template">Semua template</a><div class="lebar dua">
<div class="kiri"><div class="sampul"><h1>${aman(p.nama)}</h1><dl>${sampul.map(([a, b]) => `<div><dt>${aman(a)}</dt><dd>${aman(b)}</dd></div>`).join("")}</dl></div>
<div class="beli"><p class="ringkas">${aman(p.ringkas)}</p>${beli(p)}</div></div>
<div class="kanan">${demo(p)}</div></div></section>
${p.cerita ? `<section class="jarak bagian"><div class="lebar"><p class="cerita">${aman(p.cerita)}</p></div></section>` : ""}
${berkas(p)}
${baris.length ? `<section class="jarak bagian"><div class="lebar"><h2>Baca dulu sebelum beli</h2><dl class="rinci">${baris.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>` : ""}
${p.siap ? `<section class="tutup jarak ${aman(p.warna)}"><div class="lebar"><div><h2>${aman(p.nama)}</h2><p class="angka">${rp(p.harga)}</p></div><div>${beli(p)}</div></div></section>` : ""}
</main>${kaki()}`;
};

const wadah = document.getElementById("toko");
let tampil = null;
const buka = pertama => {
  const id = location.hash.slice(1), p = TOKO.produk.find(x => x.id === id), layar = p ? p.id : "beranda";
  if (layar !== tampil) {
    tampil = layar;
    wadah.innerHTML = p ? rincian(p) : beranda();
    document.title = p ? `${p.nama} - ${TOKO.nama}` : TOKO.nama;
    hitungUlang();
    if (p) pilihLembar(p, "Bulan ini");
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
  const t = e.target.closest("[data-lembar]");
  if (t) {
    pilihLembar(TOKO.produk.find(x => x.id === tampil), t.dataset.lembar);
    if (t.closest(".langkah") && matchMedia("(max-width:959px)").matches) document.querySelector(".buku").scrollIntoView({ block: "start" });
    return;
  }
  /* pencet link yang hash-nya sama kayak sekarang tetap harus pindah */
  const a = e.target.closest('a[href^="#"]');
  if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); buka(); }
});
addEventListener("hashchange", () => buka());
buka(true);
}

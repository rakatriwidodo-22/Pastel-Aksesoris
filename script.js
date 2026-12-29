const WA = "6285716062862"; // ganti dengan nomor WhatsApp toko
const STORAGE_KEY = "toko_si_kecil_produk_v3";

// [nama, kategori, harga, emoji, warna, foto]
const DEFAULT_PRODUK = [
  ["Gelang Kupu-Kupu Hitam Fuchsia", "Gelang", 15000, "🦋", "#fce7f3", "images/01-gelang-kupu-kupu-hitam-fuchsia.jpg"],
  ["Gelang Bunga Ungu Kristal", "Gelang", 15000, "🌸", "#f3e8ff", "images/02-gelang-bunga-ungu-kristal.jpg"],
  ["Gelang Merah Lime", "Gelang", 12000, "📿", "#dcfce7", "images/03-gelang-merah-lime.jpg"],
  ["Gelang Smiley Biru Muda Dobel", "Gelang", 18000, "😊", "#e0f2fe", "images/04-gelang-smiley-biru-muda-dobel.jpg"],
  ["Gelang Oranye", "Gelang", 12000, "🧡", "#ffedd5", "images/05-gelang-oranye.jpg"],
  ["Gelang Smiley Warna-Warni", "Gelang", 15000, "🌈", "#fef9c3", "images/06-gelang-smiley-warna-warni.jpg"],
  ["Gelang Smiley Ungu Dobel", "Gelang", 18000, "💜", "#f3e8ff", "images/07-gelang-smiley-ungu-dobel.jpg"],
  ["Gelang Pink Biru Dobel", "Gelang", 18000, "🎀", "#fce7f3", "images/08-gelang-pink-biru-dobel.jpg"],
  ["Gelang Mint Biru", "Gelang", 12000, "💎", "#ccfbf1", "images/09-gelang-mint-biru.jpg"],
  ["Gelang Mutiara Pink", "Gelang", 15000, "🦪", "#fce7f3", "images/10-gelang-mutiara-pink.jpg"],
  ["Gelang Smiley Pink Dobel", "Gelang", 18000, "😊", "#fce7f3", "images/11-gelang-smiley-pink-dobel.jpg"],
  ["Gelang Smiley Pink Lime", "Gelang", 15000, "✨", "#ecfccb", "images/12-gelang-smiley-pink-lime.jpg"],
  ["Gelang Hati Mutiara Fuchsia", "Gelang", 16000, "💖", "#fae8ff", "images/13-gelang-hati-mutiara-fuchsia.jpg"],
  ["Gelang Permen Pink", "Gelang", 14000, "🍬", "#ffe4e6", "images/14-gelang-permen-pink.jpg"],
  ["Cincin Kupu Ungu Muda", "Cincin", 10000, "🦋", "#f3e8ff", "images/01-cincin-kupu-ungu-muda.jpg"],
  ["Cincin Hitam Mutiara", "Cincin", 10000, "🖤", "#f1f5f9", "images/02-cincin-hitam-mutiara.jpg"],
  ["Cincin Mint Mutiara", "Cincin", 10000, "💎", "#ccfbf1", "images/03-cincin-mint-mutiara.jpg"],
  ["Cincin Hijau Smiley", "Cincin", 10000, "😊", "#dcfce7", "images/04-cincin-hijau-smiley.jpg"],
  ["Cincin Ungu Pink Mutiara", "Cincin", 12000, "🌸", "#fae8ff", "images/05-cincin-ungu-pink-mutiara.jpg"],
  ["Cincin Mint Ungu", "Cincin", 10000, "💜", "#e0f2fe", "images/06-cincin-mint-ungu.jpg"],
  ["Cincin Bintang Biru", "Cincin", 10000, "⭐", "#e0f2fe", "images/07-cincin-bintang-biru.jpg"],
  ["Cincin Smiley Kuning", "Cincin", 10000, "😊", "#fef9c3", "images/08-cincin-smiley-kuning.jpg"],
  ["Cincin Kupu Hologram", "Cincin", 12000, "🦋", "#f3e8ff", "images/09-cincin-kupu-hologram.jpg"],
  ["Cincin Bintang Pink", "Cincin", 10000, "⭐", "#fce7f3", "images/10-cincin-bintang-pink.jpg"],
  ["Cincin Bintang Merah", "Cincin", 10000, "⭐", "#ffe4e6", "images/11-cincin-bintang-merah.jpg"],
  ["Cincin Hati Hijau", "Cincin", 10000, "💚", "#dcfce7", "images/12-cincin-hati-hijau.jpg"],
  ["Cincin Bulan Ungu", "Cincin", 10000, "🌙", "#f3e8ff", "images/13-cincin-bulan-ungu.jpg"],
  ["Cincin Pink Ungu", "Cincin", 10000, "🎀", "#fce7f3", "images/14-cincin-pink-ungu.jpg"],
  ["Cincin Bunga Ungu", "Cincin", 10000, "🌸", "#f3e8ff", "images/15-cincin-bunga-ungu.jpg"],
  ["Cincin Smiley Pink", "Cincin", 10000, "😊", "#fce7f3", "images/16-cincin-smiley-pink.jpg"],
  ["Cincin Kupu Hitam", "Cincin", 10000, "🦋", "#f1f5f9", "images/17-cincin-kupu-hitam.jpg"],
  ["Cincin Smiley Ungu", "Cincin", 10000, "😊", "#f3e8ff", "images/18-cincin-smiley-ungu.jpg"],
  ["Cincin Hitam Ungu", "Cincin", 10000, "💜", "#f3e8ff", "images/19-cincin-hitam-ungu.jpg"],
  ["Cincin Smiley Biru", "Cincin", 10000, "😊", "#e0f2fe", "images/20-cincin-smiley-biru.jpg"],
];

const KATEGORI_UTAMA = ["Gelang", "Cincin", "Gantungan Aksesoris"];

function loadProduk() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn("Gagal membaca localStorage:", e);
  }
  return DEFAULT_PRODUK.map(item => [...item]);
}

function saveProduk() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(produk));
  } catch (e) {
    console.warn("Gagal menyimpan ke localStorage:", e);
  }
}

let produk = loadProduk();
let kategori = "Semua";

const nav = document.getElementById("kat");
const grid = document.getElementById("grid");
const cari = document.getElementById("cari");
const jumlah = document.getElementById("jumlah");
document.getElementById("tahun").textContent = new Date().getFullYear();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderKategori() {
  const daftarKat = ["Semua", ...new Set([...KATEGORI_UTAMA, ...produk.map(p => p[1])])];
  if (!daftarKat.includes(kategori)) kategori = "Semua";
  nav.innerHTML = daftarKat
    .map(c => `<button type="button">${escapeHtml(c)}</button>`)
    .join("");

  const datalist = document.getElementById("kat-suggestions");
  if (datalist) {
    datalist.innerHTML = [...new Set([...KATEGORI_UTAMA, ...produk.map(p => p[1])])]
      .map(c => `<option value="${escapeHtml(c)}">`)
      .join("");
  }
}

function kartu([nama, kat, harga, emoji, warna, foto]) {
  const pesan = encodeURIComponent("Halo, saya mau pesan " + nama);
  const media = foto
    ? `<img src="${escapeHtml(foto)}" alt="${escapeHtml(nama)}" loading="lazy">`
    : escapeHtml(emoji);
  return `<article>
    <div class="pic" style="background:${escapeHtml(warna)}" aria-hidden="true">${media}</div>
    <div class="info">
      <span class="kat-tag">${escapeHtml(kat)}</span>
      <h2>${escapeHtml(nama)}</h2>
      <span class="harga">Rp${Number(harga).toLocaleString("id-ID")}</span>
      <a class="btn-wa" href="https://wa.me/${WA}?text=${pesan}" target="_blank" rel="noopener">Pesan</a>
    </div>
  </article>`;
}

function render() {
  nav.querySelectorAll("button").forEach(b =>
    b.setAttribute("aria-pressed", b.textContent === kategori));
  const q = cari.value.trim().toLowerCase();
  const hasil = produk.filter(([nama, kat]) =>
    (kategori === "Semua" || kat === kategori) && nama.toLowerCase().includes(q));
  jumlah.textContent = `Menampilkan ${hasil.length} produk`;
  grid.innerHTML = hasil.map(kartu).join("") ||
    '<p class="kosong">Produk tidak ditemukan. Coba kata lain atau pilih "Semua".</p>';
}

nav.addEventListener("click", e => {
  if (e.target.tagName === "BUTTON") {
    kategori = e.target.textContent;
    render();
  }
});
cari.addEventListener("input", render);

const btnToggleSearch = document.getElementById("btn-toggle-search");
const searchDrawer = document.getElementById("search-drawer");
if (btnToggleSearch && searchDrawer) {
  btnToggleSearch.addEventListener("click", () => {
    searchDrawer.hidden = !searchDrawer.hidden;
    if (!searchDrawer.hidden) cari.focus();
  });
}

// Inisialisasi awal katalog
renderKategori();
render();

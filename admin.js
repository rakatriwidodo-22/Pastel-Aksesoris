// Kredensial admin (hanya untuk pengelola toko, pembeli tidak perlu login)
const AUTH_KEY = "toko_si_kecil_admin_auth";
const ADMIN_USER = "admin";
const ADMIN_PASS = "admin123";

const modalLogin = document.getElementById("modal-login");
const modalAdmin = document.getElementById("modal-admin");
const btnAdminOpen = document.getElementById("btn-admin-open");
const formLogin = document.getElementById("form-login");
const loginError = document.getElementById("login-error");
const btnLogout = document.getElementById("btn-logout");

const formProduk = document.getElementById("form-produk");
const formProdukTitle = document.getElementById("form-produk-title");
const prodIndex = document.getElementById("prod-index");
const prodNama = document.getElementById("prod-nama");
const prodKat = document.getElementById("prod-kat");
const prodHarga = document.getElementById("prod-harga");
const prodEmoji = document.getElementById("prod-emoji");
const prodWarna = document.getElementById("prod-warna");
const prodFoto = document.getElementById("prod-foto");
const prodFotoPreview = document.getElementById("prod-foto-preview");
const prodFotoImg = document.getElementById("prod-foto-img");
const btnHapusFoto = document.getElementById("btn-hapus-foto");
const btnBatalEdit = document.getElementById("btn-batal-edit");
let currentFotoData = "";

const btnResetDefault = document.getElementById("btn-reset-default");
const adminList = document.getElementById("admin-list");
const adminCount = document.getElementById("admin-count");
const adminCari = document.getElementById("admin-cari");
const adminStats = document.getElementById("admin-stats");
const adminToast = document.getElementById("admin-toast");

function showToast(msg) {
  if (!adminToast) return;
  adminToast.textContent = msg;
  adminToast.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => { adminToast.hidden = true; }, 2500);
}

function isLoggedIn() {
  return sessionStorage.getItem(AUTH_KEY) === "1";
}

function openModal(el) {
  el.hidden = false;
}

function closeModal(el) {
  el.hidden = true;
}

document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = document.getElementById(btn.getAttribute("data-close"));
    if (target) closeModal(target);
  });
});

[modalLogin, modalAdmin].forEach(backdrop => {
  backdrop.addEventListener("click", e => {
    if (e.target === backdrop) closeModal(backdrop);
  });
});

btnAdminOpen.addEventListener("click", () => {
  if (isLoggedIn()) {
    renderAdminList();
    openModal(modalAdmin);
  } else {
    loginError.hidden = true;
    formLogin.reset();
    openModal(modalLogin);
    document.getElementById("login-user").focus();
  }
});

formLogin.addEventListener("submit", e => {
  e.preventDefault();
  const user = document.getElementById("login-user").value.trim();
  const pass = document.getElementById("login-pass").value;

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    sessionStorage.setItem(AUTH_KEY, "1");
    closeModal(modalLogin);
    renderAdminList();
    openModal(modalAdmin);
  } else {
    loginError.textContent = "Username atau password salah.";
    loginError.hidden = false;
  }
});

btnLogout.addEventListener("click", () => {
  sessionStorage.removeItem(AUTH_KEY);
  resetFormProduk();
  closeModal(modalAdmin);
});

function setFotoPreview(dataUrl) {
  currentFotoData = dataUrl || "";
  if (currentFotoData) {
    prodFotoImg.src = currentFotoData;
    prodFotoPreview.hidden = false;
  } else {
    prodFotoImg.src = "";
    prodFotoPreview.hidden = true;
    prodFoto.value = "";
  }
}

prodFoto.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const img = new Image();
    img.onload = () => {
      const max = 400;
      let { width, height } = img;
      if (width > max || height > max) {
        if (width > height) {
          height = Math.round((height * max) / width);
          width = max;
        } else {
          width = Math.round((width * max) / height);
          height = max;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(img, 0, 0, width, height);
      setFotoPreview(canvas.toDataURL("image/jpeg", 0.8));
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

btnHapusFoto.addEventListener("click", () => setFotoPreview(""));

function resetFormProduk() {
  formProduk.reset();
  prodIndex.value = "-1";
  prodWarna.value = "#fce7f3";
  setFotoPreview("");
  formProdukTitle.textContent = "Tambah Produk Baru";
  btnBatalEdit.hidden = true;
}

btnBatalEdit.addEventListener("click", resetFormProduk);

function renderAdminList() {
  if (adminStats) {
    const counts = KATEGORI_UTAMA.map(k => ({
      label: k,
      total: produk.filter(p => p[1] === k).length
    }));
    adminStats.innerHTML = [
      `<div class="stat-card"><span>Total Produk</span><strong>${produk.length}</strong></div>`,
      ...counts.map(c => `<div class="stat-card"><span>${escapeHtml(c.label)}</span><strong>${c.total}</strong></div>`)
    ].join("");
  }

  const q = adminCari ? adminCari.value.trim().toLowerCase() : "";
  const filtered = produk
    .map((item, idx) => ({ item, idx }))
    .filter(({ item }) => !q || item[0].toLowerCase().includes(q) || item[1].toLowerCase().includes(q));

  adminCount.textContent = filtered.length;
  if (filtered.length === 0) {
    adminList.innerHTML = '<p class="kosong">Tidak ada produk yang cocok.</p>';
    return;
  }
  adminList.innerHTML = filtered.map(({ item: [nama, kat, harga, emoji, warna, foto], idx }) => {
    const media = foto
      ? `<img src="${escapeHtml(foto)}" alt="${escapeHtml(nama)}">`
      : escapeHtml(emoji);
    return `
    <div class="admin-item">
      <div class="admin-item-pic" style="background:${escapeHtml(warna)}">${media}</div>
      <div class="admin-item-info">
        <strong>${escapeHtml(nama)}</strong>
        <span>${escapeHtml(kat)} &bull; Rp${Number(harga).toLocaleString("id-ID")}</span>
      </div>
      <div class="admin-item-actions">
        <button type="button" class="btn-sm-edit" data-edit="${idx}">Edit</button>
        <button type="button" class="btn-sm-del" data-del="${idx}">Hapus</button>
      </div>
    </div>
  `;
  }).join("");
}

if (adminCari) {
  adminCari.addEventListener("input", renderAdminList);
}

formProduk.addEventListener("submit", e => {
  e.preventDefault();
  const item = [
    prodNama.value.trim(),
    prodKat.value.trim(),
    Number(prodHarga.value) || 0,
    prodEmoji.value.trim() || "🎁",
    prodWarna.value || "#fce7f3",
    currentFotoData
  ];
  const idx = parseInt(prodIndex.value, 10);
  if (idx >= 0 && idx < produk.length) {
    produk[idx] = item;
    showToast("Perubahan produk berhasil disimpan.");
  } else {
    produk.unshift(item);
    showToast("Produk baru berhasil ditambahkan.");
  }
  saveProduk();
  renderKategori();
  render();
  renderAdminList();
  resetFormProduk();
});

adminList.addEventListener("click", e => {
  const editIdx = e.target.getAttribute("data-edit");
  const delIdx = e.target.getAttribute("data-del");

  if (editIdx !== null) {
    const idx = parseInt(editIdx, 10);
    const [nama, kat, harga, emoji, warna, foto] = produk[idx];
    prodIndex.value = idx;
    prodNama.value = nama;
    prodKat.value = kat;
    prodHarga.value = harga;
    prodEmoji.value = emoji;
    prodWarna.value = warna;
    setFotoPreview(foto || "");
    formProdukTitle.textContent = "Edit Produk";
    btnBatalEdit.hidden = false;
    prodNama.focus();
  } else if (delIdx !== null) {
    const idx = parseInt(delIdx, 10);
    const nama = produk[idx][0];
    if (confirm(`Hapus produk "${nama}"?`)) {
      produk.splice(idx, 1);
      if (parseInt(prodIndex.value, 10) === idx) resetFormProduk();
      saveProduk();
      renderKategori();
      render();
      renderAdminList();
    }
  }
});

btnResetDefault.addEventListener("click", () => {
  if (confirm("Kembalikan daftar produk ke bawaan awal?")) {
    produk = DEFAULT_PRODUK.map(item => [...item]);
    saveProduk();
    renderKategori();
    render();
    renderAdminList();
    resetFormProduk();
  }
});

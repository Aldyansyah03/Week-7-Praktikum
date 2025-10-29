// script.js — Interaksi SPA sederhana (tema, navigasi, artikel, form)

// Tahun otomatis
document.getElementById('year').textContent = new Date().getFullYear();

// Alert sederhana
document.getElementById('btn-alert').addEventListener('click', () => {
  alert('Selamat datang di Simple Nature! 🌿');
});

// Toggle tema (dark/light)
const root = document.documentElement;
const THEME_KEY = 'sn-theme';
const themeBtn = document.getElementById('btn-theme');

function applyTheme(mode){
  if(mode === 'light'){ root.classList.add('light'); themeBtn.setAttribute('aria-pressed','false'); }
  else { root.classList.remove('light'); themeBtn.setAttribute('aria-pressed','true'); }
  localStorage.setItem(THEME_KEY, mode);
}
// init
applyTheme(localStorage.getItem(THEME_KEY) || 'dark');
// toggle
themeBtn.addEventListener('click', ()=> applyTheme(root.classList.contains('light') ? 'dark' : 'light'));

// Navigasi Home/Artikel
document.getElementById('navHome').addEventListener('click', (e)=>{ e.preventDefault(); showHome(); });
document.getElementById('navArtikel').addEventListener('click', (e)=>{ e.preventDefault(); showList(); });

function showHome(){
  document.getElementById('beranda').hidden = false;
  document.getElementById('artikel').hidden = false;
  document.getElementById('halamanArtikel').hidden = true;
}
function showList(){
  document.getElementById('beranda').hidden = true;
  document.getElementById('artikel').hidden = false;
  document.getElementById('halamanArtikel').hidden = true;
}

// Data artikel gunung
const dataGunung = {
  prau: {
    judul: "Gunung Prau — Negeri di Atas Awan",
    gambar: "https://i.pinimg.com/736x/07/62/b4/0762b450f2ab3106648fd140946ca098.jpg",
    isi1: "Gunung Prau terletak di kawasan Dieng, Jawa Tengah (2.565 mdpl). Jalurnya ramah untuk pemula dan terkenal dengan sunrise spektakuler di atas awan.",
    isi2: "Jalur populer: Patak Banteng & Dieng. Waktu tempuh ke puncak sekitar 2–3 jam."
  },
  bromo: {
    judul: "Gunung Bromo — Lautan Pasir & Sunrise",
    gambar: "https://i.pinimg.com/736x/a9/0b/46/a90b46ebe4b9737dfc8d7fe36fa9d3bf.jpg",
    isi1: "Gunung Bromo (2.329 mdpl) di Jawa Timur adalah gunung berapi aktif dengan lautan pasir dan panorama sunrise yang memukau.",
    isi2: "Destinasi populer untuk wisata jeep, pendakian singkat, dan fotografi lanskap."
  },
  merapi: {
    judul: "Gunung Merapi — Ikon Yogyakarta",
    gambar: "https://i.pinimg.com/736x/01/11/ee/0111eecdd96e468b1885a202268eb737.jpg",
    isi1: "Merapi (2.930 mdpl) adalah gunung api aktif dengan pemandangan menakjubkan dan jalur menantang.",
    isi2: "Disarankan mendaki melalui jalur Selo dan selalu perhatikan status aktivitas vulkanik."
  },
  semeru: {
    judul: "Gunung Semeru — Atap Pulau Jawa",
    gambar: "https://i.pinimg.com/736x/67/07/5e/67075e74a6fbf5ee07705b7b68fd4fc6.jpg",
    isi1: "Semeru (3.676 mdpl) adalah gunung tertinggi di Pulau Jawa, terkenal dengan kawah Jonggring Saloko yang aktif.",
    isi2: "Ranu Kumbolo di jalur pendakiannya menjadi tempat favorit untuk berkemah."
  },
  rinjani: {
    judul: "Gunung Rinjani — Segara Anak & Punggungan Epik",
    gambar: "https://i.pinimg.com/736x/7a/1d/01/7a1d01d5a4ef5899a20a0db1ac1d562f.jpg",
    isi1: "Rinjani (3.726 mdpl) di Lombok menyuguhkan pemandangan danau kaldera Segara Anak dan panorama pegunungan yang megah.",
    isi2: "Pendakian dilakukan dari jalur Sembalun atau Senaru, dengan pemandangan sunrise yang menakjubkan."
  }
};

// Klik kartu → buka artikel
document.querySelectorAll('.card[data-gunung]').forEach(card=>{
  card.addEventListener('click', ()=>{
    const key = card.getAttribute('data-gunung');
    bukaArtikel(key);
  });
});

function bukaArtikel(key){
  const g = dataGunung[key];
  if(!g) return;
  document.getElementById('beranda').hidden = true;
  document.getElementById('artikel').hidden = true;
  const page = document.getElementById('halamanArtikel');
  page.hidden = false;
  document.getElementById('judulGunung').textContent = g.judul;
  const img = document.getElementById('gambarGunung');
  img.src = g.gambar; img.alt = key;
  document.getElementById('isiGunung1').textContent = g.isi1;
  document.getElementById('isiGunung2').textContent = g.isi2;
  window.scrollTo({top:0, behavior:'smooth'});
}

// Tombol kembali
document.getElementById('btnKembali').addEventListener('click', showList);

// Validasi form sederhana
const form = document.getElementById('contactForm');
const statusEl = document.getElementById('status');
function setError(el, msg){ el.nextElementSibling.textContent = msg; }
function clearError(el){ el.nextElementSibling.textContent = ''; }

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const nama = document.getElementById('nama');
  const email = document.getElementById('email');
  const pesan = document.getElementById('pesan');
  let valid = true;

  if(!nama.value.trim()){ setError(nama,'Nama wajib diisi'); valid=false; } else clearError(nama);
  const emailVal = email.value.trim();
  if(!emailVal){ setError(email,'Email wajib diisi'); valid=false; }
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)){ setError(email,'Format email tidak valid'); valid=false; }
  else clearError(email);
  if(!pesan.value.trim()){ setError(pesan,'Pesan tidak boleh kosong'); valid=false; } else clearError(pesan);

  if(valid){
    statusEl.textContent = 'Terima kasih! Pesan Anda sudah terkirim (simulasi).';
    form.reset();
    setTimeout(()=> statusEl.textContent = '', 3500);
  } else {
    statusEl.textContent = '';
  }
});

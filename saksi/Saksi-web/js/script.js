// ---------- 1. Bagian muncul pelan-pelan saat di-scroll ----------
// IntersectionObserver memberi tahu kita kapan sebuah elemen masuk ke layar.
const pengamat = new IntersectionObserver((daftar) => {
  daftar.forEach((item) => {
    if (item.isIntersecting) {
      item.target.classList.add("tampil");
      pengamat.unobserve(item.target); // cukup sekali
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".reveal").forEach((el) => pengamat.observe(el));

// ---------- 2. Kuis: kamu tipe saksi yang mana? ----------
// Tiap pilihan = [teks, tipe]. Tipe yang paling sering dipilih jadi hasilnya.
const SOAL = [
  { q: "Foto temanmu diedit jadi meme dan beredar di grup kelas. Kamu...", o: [
    ["Kirim stiker ketawa, toh semua orang juga gitu", "pengikut"],
    ["Baca doang, gak bales apa-apa", "penonton"],
    ["Tulis di grup: “hapus, ini gak lucu”", "pembela"],
    ["Screenshot dulu, lalu kasih tau guru BK", "pelapor"] ] },
  { q: "Ada teman yang selalu dijauhi saat kerja kelompok. Kamu...", o: [
    ["Ikut milih yang lain biar aman", "pengikut"],
    ["Pura-pura gak lihat", "penonton"],
    ["Ajak dia gabung ke kelompokmu", "pembela"],
    ["Cerita ke wali kelas supaya kelompok dibagi adil", "pelapor"] ] },
  { q: "Temanmu diejek soal penampilannya di depan banyak orang. Kamu...", o: [
    ["Ketawa kecil biar gak canggung", "pengikut"],
    ["Menunduk dan berharap cepat selesai", "penonton"],
    ["Bilang ke yang ngejek: udah, cukup", "pembela"],
    ["Temuin dia setelahnya, tawarin temenin ngomong ke guru", "pelapor"] ] },
  { q: "Ada akun anonim yang meledek teman sekelasmu. Kamu...", o: [
    ["Like, anggap lucu-lucuan", "pengikut"],
    ["Scroll aja", "penonton"],
    ["Komen: ini bukan lucu, hapus", "pembela"],
    ["Report akun dan simpan buktinya", "pelapor"] ] },
  { q: "Korban cerita ke kamu, tapi takut dibilang tukang ngadu. Kamu...", o: [
    ["Ikut bilang: dia emang suka lebay", "pengikut"],
    ["Bilang: udahlah, jangan dipikirin", "penonton"],
    ["Temenin dia ke mana pun dia butuh", "pembela"],
    ["Bilang melapor itu minta bantuan, lalu temenin ke guru BK", "pelapor"] ] },
];

const HASIL = {
  penonton: { t: "Si Penonton 👀", x: "Kamu gak ikut menyakiti, tapi diam bisa terasa seperti dukungan untuk pelaku dan kesepian untuk korban. Langkah kecil: kirim satu pesan pribadi ke korban." },
  pengikut: { t: "Si Pengikut 🐑", x: "Kamu ikut arus supaya aman, dan itu manusiawi. Tapi tawamu bisa jadi bensin buat pelaku. Mulai dari berhenti ikut menertawakan, itu sudah perubahan besar." },
  pembela:  { t: "Si Pembela 🛡️", x: "Kamu berani bersuara. Pastikan tetap aman: jangan hadapi sendirian, ajak teman, dan libatkan orang dewasa kalau situasinya makin berat." },
  pelapor:  { t: "Si Pelapor 📣", x: "Kamu paham bahwa bantuan orang dewasa bisa mengubah keadaan. Tambah satu langkah lagi: dampingi korban supaya ia gak merasa sendirian." },
};

const kotak = document.getElementById("kuis-isi");
let nomor = 0;
let skor = {};

function tampilSoal() {
  const s = SOAL[nomor];
  kotak.innerHTML =
    `<p class="progres">Soal ${nomor + 1} dari ${SOAL.length}</p><h3>${s.q}</h3>` +
    s.o.map((o) => `<button class="opsi" data-tipe="${o[1]}">${o[0]}</button>`).join("");
}

function tampilHasil() {
  const tipe = Object.keys(skor).sort((a, b) => skor[b] - skor[a])[0];
  const h = HASIL[tipe];
  kotak.innerHTML =
    `<div class="hasil"><p class="progres">Hasilmu</p><h3>${h.t}</h3><p>${h.x}</p>` +
    `<p>Hasil ini cuma gambaran kecenderungan, bukan penilaian tentang kamu sebagai orang.</p>` +
    `<div class="aksi"><a href="../../game/index.html" class="btn-play">Coba main SAKSI</a>` +
    `<button class="btn-ghost" id="ulang">Ulangi kuis</button></div></div>`;
  document.getElementById("ulang").onclick = mulai;
}

function mulai() {
  nomor = 0;
  skor = {};
  tampilSoal();
}

// Satu pendengar untuk semua tombol pilihan (event delegation)
kotak.addEventListener("click", (e) => {
  const tombol = e.target.closest(".opsi");
  if (!tombol) return;
  const tipe = tombol.dataset.tipe;
  skor[tipe] = (skor[tipe] || 0) + 1;
  nomor++;
  nomor < SOAL.length ? tampilSoal() : tampilHasil();
});

mulai();

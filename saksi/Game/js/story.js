
const m = (w, x, i) => ({ w, x, i });

const COL = {
  Azka: "#ff7a59", Artha: "#d9a400", Yuki: "#2aa7c9",
  Cila: "#2e9e6a", Sarah: "#b16cf0", "Bu Nurlaela": "#4a7bd0",
};


const STK = {
  peduli:   { img: "stickers/ga_peduli.jpg",  t: "peduli apa gwe",     c: "#ffffff" },
  ketawa:   { img: "stickers/ketawa.jpg",     t: "ketawa",             c: "#ffffff" },
  cringe:   { img: "stickers/cringe.jpeg",    t: "cringe dek",         c: "#ffffff" },
  gaknanya: { img: "stickers/ga_nanya.jpeg",  t: "gak ada yang nanya", c: "#ffffff" },
  stop:     { img: "stickers/stop.jpeg",      t: "stop, gak lucu",     c: "#ffffff" },
  peluk:    { img: "stickers/peluk.jpeg",     t: "kamu gak sendirian", c: "#ffffff" },
};

const C = [
  // ---------- Bab 1 ----------
  { h: "Bab 1 · Jumat malam, grup “X RPL 2 SULTAN 🔥”", b: [
    m("Azka", "WOII AWKOAWKOAW GUYS LIAT INI 😭😭😭"),
    m("Azka", "📷 foto_diary_sarah.jpg"),
    m("Azka", "isinya “pengen bgt diajak nongkrong” 😭 sedih amat sumpah HAHAHA"),
    m("Artha", "LMAOOO 💀💀"),
    m("Yuki", "kasian sih tp lucu bgt gk kuat dah gw 😭"),
    m("sys", "Sarah sudah membaca ✓✓"),
    { c: "Kamu balas apa?", s: 10, o: [
      { l: "stk:ketawa", t: -2, a: 8, f: "tawa", r: [
        m("Azka", "eh tumben lu nimbrung, asik lu 🔥"),
        m("Azka", "ternyata Sarah kesepian gitu ya HAHAHA"),
        m("Artha", "real 💀")] },
      { l: "woi udh dong, hapus. serius itu gk lucu.", t: 2, a: -6, f: "bela", r: [
        m("Azka", "dih sok suci amat lu??"),
        m("Azka", "stk:peduli"),
        m("Cila", "...iya sih kelewatan bgt. tp Azka emg gitu org nya, bercanda doang"),
        m("sys", "Cila mulai ragu. Satu suara bisa menggeser banyak orang.")] },
      { l: "📸 screenshot diam-diam", t: 0, a: 0, f: "bukti", r: [
        m("sys", "Screenshot tersimpan lengkap dengan jam kirimnya. Ini bukti penting nanti.")] },
      { l: "cuma baca, diam", t: -1, a: 0, r: [
        m("sys", "Kamu cuma baca. Diam juga dihitung sebagai pilihan.")] },
    ] },
  ] },

  // ---------- Bab 2 ----------
  { h: "Bab 2 · DM dari Sarah 🔒", b: [
    m("Sarah", "hei..."),
    m("Sarah", "tadi di kelas kamu sempet nyamperin aku ya. makasih...", "dekati"),
    m("Sarah", "tadi di kelas kamu ikut liat buku aku ya... :(", "ikut"),
    m("Sarah", "kamu liat chat grup tadi kan?"),
    m("Sarah", "aku liat kamu ketawa jg tadi :(", "tawa"),
    m("Sarah", "makasih bgt udh nyuruh mereka hapus tadi...", "bela"),
    m("Sarah", "jujur, kamu di pihak siapa sih?"),
    { c: "Balas Sarah:", s: 12, o: [
      { l: "udh lah gk usah dipikirin. anggep aja gk ada.", t: -1, a: 0, r: [
        m("Sarah", "oh. oke."),
        m("sys", "“Gak usah dipikirin” sering terdengar seperti “masalahmu kecil”.")] },
      { l: "lu gk salah apa2. gw di pihak lu, serius.", t: 2, a: 0, r: [
        m("Sarah", "...makasih ya. serius."),
        m("Sarah", "stk:peluk"),
        m("Sarah", "aku takut bsk masuk sekolah")] },
      { l: "mau gw temenin ngomong ke Bu Nurlaela?", t: 2, a: 0, f: "bk", r: [
        m("Sarah", "boleh? aku takut dibilang tukang ngadu"),
        m("sys", "Melapor bukan ngadu. Melapor berarti minta bantuan orang dewasa yang bisa menghentikan masalahnya.")] },
      { l: "cuma baca, diam", t: -2, a: 0, r: [
        m("Sarah", "..."),
        m("sys", "Sarah mengetik, lalu berhenti. Pesan itu tidak pernah terkirim.")] },
    ] },
  ] },

  // ---------- Bab 3 ----------
  { h: "Bab 3 · Sabtu pagi, medsos 📱", b: [
    m("sys", "Akun @rimba.rpl2 memposting meme tentang Sarah. ❤ 514  💬 119"),
    m("Azka", "@kamu repost dong, lg rame nih 🔥"),
    m("Artha", "ayo bro, jgn cupu 💀"),
    m("Artha", "stk:cringe"),
    { c: "Postingan itu...", s: 10, o: [
      { l: "🔁 repost", t: -3, a: 10, f: "repost", r: [
        m("sys", "Postinganmu ikut menyebar. ❤ 514 jadi 1,4 rb. Yang sudah tersebar di internet susah ditarik lagi.")] },
      { l: "report akun + kirim ke guru BK", t: 1, tb: 1, a: -4, f: "lapor", r: [
        m("sys", "Akun dilaporkan. Azka belum tahu itu kamu.")] },
      { l: "stk:stop", t: 1, a: -6, f: "bela", r: [
        m("Cila", "❤ (menyukai komentarmu)"),
        m("Azka", "santai bro, bercanda doang"),
        m("Azka", "stk:gaknanya"),
        m("sys", "“Bercanda” hanya berlaku kalau semua orang merasa lucu, termasuk yang jadi bahannya.")] },
      { l: "scroll doang", t: -1, a: 0, r: [
        m("sys", "Kamu menggulir layar. Angka like-nya terus naik.")] },
    ] },
  ] },

  // ---------- Bab 4 ----------
  { h: "Bab 4 · Senin, ruang BK", b: [
    m("sys", "Sarah tidak masuk. Bu Nurlaela memanggil beberapa siswa."),
    m("Cila", "...kita kelewatan gk sih?"),
    m("Yuki", "gw jg ngerasa gitu sih, tp Azka..."),
    m("sys", "Semua orang menunggu seseorang bicara duluan."),
    { c: "Giliranmu bicara:", s: 12, o: [
      { l: "jujur ke Bu Nurlaela, bawa bukti", t: 2, tb: 1, a: -3, f: "lapor", r: [
        m("Bu Nurlaela", "Makasih ya udah berani ngomong. Ini ngebantu Sarah banget, dan kamu gak bakal dibiarkan sendirian.")] },
      { l: "ajak Cila & Yuki ikut jujur bareng", t: 2, a: 5, f: "tim", r: [
        m("Cila", "oke. gw ikut."),
        m("Yuki", "yaudah, gw jg."),
        m("sys", "Aura-mu naik. Ternyata banyak yang cuma menunggu ada yang mulai.")] },
      { l: "“gk tau apa2, Bu.”", t: -2, a: 2, r: [
        m("Bu Nurlaela", "Baik. Kalau kamu ingat sesuatu, pintu ruangan ini selalu terbuka.")] },
      { l: "diam, nunggu orang lain duluan", t: -1, a: 0, r: [
        m("sys", "Semua orang menunggu semua orang. Ruangan itu hening lama sekali.")] },
    ] },
  ] },
];

// k = skor trust minimal, need = harus pernah melapor / mengajak teman / menawarkan ke BK
const E = [
  { k: 6, need: 1, t: "REAL ONE 🔥",
    x: "Kamu berpihak di saat itu gak populer, dan kamu gak jalan sendirian. Dari pesan pribadi sampai ruang BK, tiap langkah kecilmu bikin orang lain jadi lebih berani." },
  { k: 3, t: "Mulai bener 🌱",
    x: "Kamu udah bergerak, dan itu penting. Perundungannya belum selesai, tapi Sarah tahu ada yang peduli. Langkah berikutnya: libatkan orang dewasa yang bisa bertindak." },
  { k: -2, t: "Telat sadar 😶",
    x: "Kamu gak memulai semuanya, tapi diam dan ikut-ikutan bikin perundungan terasa normal. Belum terlambat: dekati Sarah hari ini atau ngobrol sama guru BK." },
  { k: -99, t: "Penonton doang 👀",
    x: "Tawa dan diamnya banyak orang bikin Sarah merasa sendirian. Perundungan tumbuh subur kalau saksinya milih gak terlibat. Kamu masih bisa milih jalan lain." },
];
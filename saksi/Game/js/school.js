
const SCH = (() => {
  const T = 32; // ukuran satu petak (px)
  // "#" tembok, "d" meja, "." lantai. 
  const MAP = [
    "####################",
    "#..........#.......#",
    "#.d.d.d.d..#.......#",
    "#..........#.......#",
    "#.d.d.d.d..#.......#",
    "#..................#",
    "#.d.d.d.d..#.......#",
    "#..........#.......#",
    "#.d.d.d.d..#.......#",
    "#..........#.......#",
    "#..........#.......#",
    "####################",
  ];
 
  const NPC = {
    Azka: { p: [4, 3], c: "#ff7a59",
      say: ["Eh, liat buku si Sarah nih. Cringe parah 😭", "Lu mau ikut baca ga? wkwk"],
      o: [["wkwk, mana coba", "ikut", "Nah gitu dong, asik lu 🔥"],
          ["balikin dong bukunya", "tegur", "Dih santai, bercanda doang."],
          ["(pergi aja)", "", "..."]] },
    Sarah: { p: [2, 3], c: "#b16cf0",
      say: ["...", "Aku nggak apa-apa kok."],
      o: [["Mau keluar sebentar? Ke lapangan?", "dekati", "...boleh. Makasih ya."],
          ["(diam)", "", "..."]] },
    Artha: { p: [5, 3], c: "#d9a400", say: ["Azka emang gitu. Seru kan wkwk"] },
    Yuki: { p: [8, 7], c: "#2aa7c9", say: ["Gue sih nggak enak sama Sarah. Tapi ya... lo tau Azka."] },
    Cila: { p: [9, 9], c: "#2e9e6a",
      say: ["Gue pengen bilang sesuatu ke guru, tapi takut sendirian."],
      o: [["Bareng aku aja. Nanti kita ke Bu Nurlaela.", "ajak_cila", "Oke. Kalau ada kamu, gue berani."],
          ["Mending diem aja deh.", "", "Iya... mungkin."]] },
    "Bu Nurlaela": { p: [15, 2], c: "#4a7bd0",
      say: ["Ibu lihat ada keramaian di kelasmu. Ada yang mau kamu ceritakan?"],
      o: [["Ada yang kurang enak di kelas, Bu.", "lapor_awal", "Terima kasih sudah cerita. Ibu akan perhatikan."],
          ["Nggak ada, Bu.", "", "Baik. Kalau ada apa-apa, ruangan Ibu selalu terbuka."]] },
  };
  const KEY = { ArrowUp: "up", w: "up", ArrowDown: "down", s: "down", ArrowLeft: "left", a: "left", ArrowRight: "right", d: "right" };
  const keys = {}, flags = {}, talked = new Set();
  const me = { x: 15 * T + 16, y: 8 * T + 16, r: 8 };
  let ctx, busy = true, onDone;

  const solid = (px, py) => (MAP[Math.floor(py / T)] || "")[Math.floor(px / T)] !== ".";
  const near = () => Object.keys(NPC).find(k => Math.hypot(me.x - NPC[k].x, me.y - NPC[k].y) < 46);

  function move(ax, ay) {
    const nx = me.x + ax, ny = me.y + ay, r = me.r;
    const hitWall = [[-r, -r], [r, -r], [-r, r], [r, r]].some(([a, b]) => solid(nx + a, ny + b));
    const hitNpc = Object.values(NPC).some(n => { const d = Math.hypot(nx - n.x, ny - n.y); return d < 22 && d < Math.hypot(me.x - n.x, me.y - n.y); });
    if (!hitWall && !hitNpc) { me.x = nx; me.y = ny; }
  }

  function update() {
    if (busy) return;
    const dx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0), dy = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    const n = Math.hypot(dx, dy) || 1;
    move(dx / n * 2.4, 0); move(0, dy / n * 2.4);
  }

  function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
  }

  function dot(x, y, color, letter, name) {
    ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fillStyle = color; ctx.fill();
    ctx.textAlign = "center"; ctx.fillStyle = "#fff"; ctx.font = "800 13px sans-serif"; ctx.fillText(letter, x, y + 4.5);
    ctx.fillStyle = "#1d1740"; ctx.font = "700 10px sans-serif"; ctx.fillText(name, x, y - 16);
  }

  function draw() {
    MAP.forEach((row, y) => [...row].forEach((c, x) => {
      ctx.fillStyle = c === "#" ? "#3b3568" : c === "d" ? "#8b6f4e" : x < 11 ? "#d9d2f3" : "#cfe3d4";
      ctx.fillRect(x * T, y * T, T, T);
      if (c === "d") { ctx.fillStyle = "#a88a64"; ctx.fillRect(x * T + 3, y * T + 3, T - 6, T - 14); }
    }));
    ctx.fillStyle = "#625c8a"; ctx.font = "700 12px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("KELAS X RPL 2", 40, 22); ctx.fillText("LORONG", 14 * T, 22);
    Object.entries(NPC).forEach(([k, n]) => dot(n.x, n.y, n.c, k[0], k));
    dot(me.x, me.y, "#d42a63", "K", "Kamu");
    const k = near();
    if (k && !busy) { ctx.fillStyle = "#1d1740"; ctx.font = "800 11px sans-serif"; ctx.textAlign = "center"; ctx.fillText("tekan E", NPC[k].x, NPC[k].y + 28); }
  }

  function panel(html, onBtn, label) {
    const d = $("dlg"); d.hidden = false; d.innerHTML = html + `<button class="go" id="nx">${label}</button>`; $("nx").onclick = onBtn;
  }
  const goal = () => { $("goal").textContent = `Ngobrol dengan 3 orang (${talked.size}/3). Gerak: panah atau WASD. Bicara: E.`; };

  function dialog(k) {
    const n = NPC[k], d = $("dlg"); let i = 0; busy = true;
    Object.keys(keys).forEach(key => { keys[key] = false; }); // lepas tombol gerak yang masih "tertahan"
    const close = () => { d.hidden = true; busy = false; $("talk").blur(); for (const k in keys) keys[k] = false; talked.add(k); goal(); if (talked.size >= 3) bell(); };
    const line = () => {
      if (i < n.say.length) return panel(`<b>${k}</b><p>${n.say[i]}</p>`, () => { i++; line(); }, "Lanjut");
      if (!n.o) return close();
      d.innerHTML = `<b>${k}</b><p>Kamu bilang...</p>` + n.o.map((o, j) => `<button class="o" data-j="${j}">${o[0]}</button>`).join("");
      d.querySelectorAll(".o").forEach(b => b.onclick = () => {
        const o = n.o[+b.dataset.j]; if (o[1]) flags[o[1]] = 1;
        panel(`<b>${k}</b><p>${o[2]}</p>`, close, "Oke");
      });
    };
    line();
  }

  function bell() {
    busy = true;
    panel("<b>🔔 Bel pulang</b><p>Hari ini selesai. Tapi malamnya, ponselmu bergetar...</p>", () => {
      $("dlg").hidden = true; window.SCHOOL = flags; onDone();
    }, "Lanjut ke malam");
  }

  function start(done) {
    onDone = done; ctx = $("cv").getContext("2d");
    Object.values(NPC).forEach(n => { n.x = n.p[0] * T + 16; n.y = n.p[1] * T + 16; });
    $("school-phase").hidden = false; goal();
    addEventListener("keydown", e => {
      if (KEY[e.key]) { keys[KEY[e.key]] = true; e.preventDefault(); }
      if (e.key.toLowerCase() === "e" && !busy && near()) { e.preventDefault(); dialog(near()); }
    });
    addEventListener("keyup", e => { if (KEY[e.key]) keys[KEY[e.key]] = false; });
    document.querySelectorAll(".dpad button").forEach(b => {
      const set = v => () => { keys[b.dataset.k] = v; };
      b.onpointerdown = set(true); b.onpointerup = b.onpointerleave = b.onpointercancel = set(false);
    });
    $("talk").onclick = () => { if (!busy && near()) dialog(near()); };
    panel("<b>Jumat, jam istirahat</b><p>Ada keramaian di dekat meja Sarah. Jalan-jalan, dekati teman-temanmu, dan dengar apa yang terjadi.</p>", () => { $("dlg").hidden = true; busy = false; }, "Mulai");
    loop();
  }
  return { start, me, update };
})();
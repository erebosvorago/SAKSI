// Pengatur alur: sekolah dulu, lalu pindah ke chat malam hari.
SCH.start(() => {
  $("school-phase").hidden = true;
  $("chat-phase").hidden = false;
  st = { t: 0, a: 0, f: { ...window.SCHOOL } };
  intro();
});

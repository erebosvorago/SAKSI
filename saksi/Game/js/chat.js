// Mesin fase chat (malam hari, setelah pulang sekolah)
let st,q;

// Stiker: teks "stk:nama" diubah jadi tampilan stiker (datanya ada di STK, story.js)
const isStk = x => typeof x === "string" && x.startsWith("stk:");
function stikerHTML(x) {
  const s = STK[x.slice(4)];
  const isi = s.img ? `<img src="${s.img}" alt="${s.t}">` : `<span class="e">${s.e}</span><b>${s.t}</b>`;
  return `<div class="stiker" style="--sb:${s.c || "#ffd23f"}">${isi}</div>`;
}
const fmt = x => isStk(x) ? stikerHTML(x) : x;
const lab = x => isStk(x) ? `🖼️ Kirim stiker “${STK[x.slice(4)].t}”` : x;

const cl=v=>Math.max(0,Math.min(100,v));
function stats(){const t=cl(50+st.t*6),a=cl(50+st.a*3);$("tb").style.width=t+"%";$("ab").style.width=a+"%";$("tv").textContent=t;$("av").textContent=a}
const sc=()=>{const c=$("chat");c.scrollTop=c.scrollHeight};
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const nm=w=>`<small><i class="dot" style="background:${COL[w]||"#999"}"></i>${w}</small>`;
async function say(w,x){const c=$("chat");
 if(w==="sys"){c.insertAdjacentHTML("beforeend",`<div class="sys">${x}</div>`);sc();return wait(x.length>70?1500:900)}
 const d=document.createElement("div");d.className="b";d.innerHTML=nm(w)+`<span class="d"><i></i><i></i><i></i></span>`;c.append(d);sc();
 await wait(650);d.className=isStk(x)?"b stk":"b";d.innerHTML=nm(w)+fmt(x);sc();return wait(450)}
function choose(x){return new Promise(res=>{
 const act=$("act"),relax=$("relax").checked,last=x.o.length-1;let done=false,to;
 act.innerHTML=`<p class="q">${x.c}</p>${relax?"":`<div class="tm"><i id="ti"></i></div>`}`+x.o.map((o,i)=>`<button class="o" data-i="${i}">${lab(o.l)}</button>`).join("");
 const pick=(i,late)=>{if(done)return;done=true;clearTimeout(to);const o=x.o[i];act.innerHTML="";
  const c=$("chat");if(late)c.insertAdjacentHTML("beforeend",`<div class="sys">⏱ waktu habis. Kamu memilih diam.</div>`);
  c.insertAdjacentHTML("beforeend",`<div class="b me${isStk(o.l)?" stk":""}">${fmt(o.l)}</div>`);sc();
  st.t+=o.t+(o.tb&&st.f.bukti?o.tb:0);st.a+=o.a;if(o.f)st.f[o.f]=1;stats();q.unshift(...o.r);res()};
 act.querySelectorAll(".o").forEach(b=>b.onclick=()=>pick(+b.dataset.i));
 if(!relax){const ti=$("ti");ti.style.transition=`width ${x.s}s linear`;requestAnimationFrame(()=>requestAnimationFrame(()=>ti.style.width="0"));to=setTimeout(()=>pick(last,true),x.s*1000)}})}
function ending(){const e=E.find(e=>st.t>=e.k&&(!e.need||st.f.lapor||st.f.tim||st.f.bk));
 const au=cl(50+st.a*3),tr=cl(50+st.t*6);
 const extra=au<50&&tr>=60?"Aura-mu turun sedikit, tapi yang kamu dapat lebih mahal: dipercaya.":"";
 $("chat").insertAdjacentHTML("beforeend",`<div class="end"><h2>${e.t}</h2><p>${e.x}</p><p>Trust Sarah ${tr}, Aura ${au}. ${extra}</p><p><b>Refleksi:</b> kalau ini terjadi di kelasmu, langkah pertama apa yang paling mungkin kamu ambil?</p><p class="note">Kalau kamu atau temanmu mengalami perundungan: ceritakan ke guru BK, wali kelas, atau orang tua. Kamu juga bisa melapor ke layanan SAPA 129 (Kemen PPPA). Itu bukan kesalahanmu.</p></div>`);sc();
 $("act").innerHTML=`<button class="go" id="re">Main lagi, pilih beda</button>`;$("re").onclick=start}
async function run(){while(q.length){const x=q.shift();
 if(x.i&&!st.f[x.i])continue;
 if(x.h){$("chat").insertAdjacentHTML("beforeend",`<div class="chap">${x.h}</div>`);sc();await wait(900)}
 else if(x.w)await say(x.w,x.x);
 else if(x.o)await choose(x)}
 ending()}
function start(){st={t:0,a:0,f:{...window.SCHOOL}};q=C.flatMap(c=>[{h:c.h},...c.b]);$("chat").innerHTML="";$("act").innerHTML="";stats();run()}
function intro(){$("chat").innerHTML=`<div class="end"><h2>Kamu cuma saksi. Atau bukan?</h2><p>Kamu masuk ke grup chat kelasmu. Ada kejadian yang menimpa Sarah. Pilih balasanmu sebelum timer habis. Kalau waktu habis, kamu memilih diam.</p><p>Tiap pilihan mengubah <b>Trust Sarah</b> dan <b>Aura</b>-mu di kelas. Kadang jalan yang benar bikin aura turun dulu.</p><p class="note">Cerita fiktif tentang perundungan di sekolah, tanpa adegan kekerasan grafis.</p></div>`;
 $("act").innerHTML=`<button class="go" id="s">Gaskeun</button>`;$("s").onclick=start;stats()}

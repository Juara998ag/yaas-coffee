gsap.registerPlugin(ScrollTrigger);
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const C=(typeof CONFIG!=='undefined'&&CONFIG)||{};
/* teks bersih: string tidak kosong, selain itu pakai cadangan */
const T=(v,d='')=>(typeof v==='string'&&v.trim())?v.trim():d;
const A=v=>Array.isArray(v)?v:[];
/* semua teks dari config dimasukkan lewat textContent (aman dari injeksi HTML) */
const set=(sel,txt)=>{const e=$(sel);if(e)e.textContent=txt};
const pending=(sel,txt)=>{const e=$(sel);e.textContent=txt;e.classList.add('ph')};
const mk=(tag,txt,cls)=>{const e=document.createElement(tag);e.textContent=txt;if(cls)e.className=cls;return e};

/* ---------- nama tamu dari URL: ?to=Nama+Tamu ---------- */
const q=new URLSearchParams(location.search);
const guest=T(q.get('to')||q.get('nama')).slice(0,120);
set('#guest',guest||'Tamu Undangan');
if(guest)$('#n').value=guest;

/* ---------- identitas ---------- */
const eventName=T(C.namaAcara,'Grand Opening'), shop=T(C.namaToko,'Yaa’s Coffee');
document.title=eventName+' — '+shop;
const TX=C.teks||{};
set('#cPre',T(TX.pembukaCover,"You're Invited"));
set('#cTitle',eventName);
set('#cTo',T(TX.kepada,'Kepada Yth.'));
set('#open',T(TX.tombolBuka,'Buka Undangan'));
set('#hPre',T(TX.heroPembuka,'A New Beginning'));
set('#hTag',T(TX.tagline));
{const w=eventName.split(/\s+/),h=$('#hTitle'),a=mk('span',w[0],'hh');a.style.display='block';h.append(a);
 if(w.length>1)h.append(mk('em',w.slice(1).join(' '),'hh'))}
set('#wTitle',T(TX.judulSambutan,'Selamat Datang'));
A(C.sambutan).filter(Boolean).forEach(t=>{const p=mk('p',T(t));p.setAttribute('data-r','');$('#wBody').append(p)});

/* ---------- logo (path dari config) ---------- */
const LG=C.logo||{};
$$('.logo').forEach(el=>{
  el.textContent='';
  const add=(src,cls)=>{if(!src)return;const i=new Image();i.src=src;i.alt='';if(cls)i.className=cls;el.append(i)};
  add(LG.latar);
  if(el.dataset.logo==='static'){add(LG.utuh);el.lastChild&&(el.lastChild.alt=shop)}
  else A(LG.layer).forEach(s=>add(s,'l'));
});

/* ---------- tanggal & waktu (satu sumber: config.js) ---------- */
const ZONES={WIB:['Asia/Jakarta',7],WITA:['Asia/Makassar',8],WIT:['Asia/Jayapura',9]};
const zName=T(C.zonaWaktu,'WIB').toUpperCase(), [tz,off]=ZONES[zName]||ZONES.WIB, zLabel=ZONES[zName]?zName:'WIB';
const pt=s=>{const m=/^(\d{1,2})[:.](\d{2})$/.exec(T(s));return m&&+m[1]<24&&+m[2]<60?[+m[1],+m[2]]:null};
function mkDate(tgl,jam){
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(T(tgl));if(!m)return null;
  const [y,mo,dd]=[+m[1],+m[2],+m[3]], chk=new Date(Date.UTC(y,mo-1,dd));
  if(chk.getUTCFullYear()!==y||chk.getUTCMonth()!==mo-1||chk.getUTCDate()!==dd)return null;
  const [h,mi]=jam||[0,0];return new Date(Date.UTC(y,mo-1,dd,h-off,mi));
}
const tMulai=pt(C.jamMulai), tSelesai=pt(C.jamSelesai);
const start=mkDate(C.tanggal,tMulai);
const end=start&&tSelesai?mkDate(C.tanggal,tSelesai):null;
const pad=n=>String(n).padStart(2,'0'), hm=t=>pad(t[0])+'.'+pad(t[1]);
const fmt=o=>new Intl.DateTimeFormat('id-ID',{timeZone:tz,...o}).format(start);

const dateTxt=start?fmt({weekday:'long',day:'numeric',month:'long',year:'numeric'}):'';
const timeTxt=tMulai?hm(tMulai)+(tSelesai?' – '+hm(tSelesai):'')+' '+zLabel:'';
if(dateTxt)set('#dDate',dateTxt);else pending('#dDate','Tanggal acara akan segera diumumkan');
if(timeTxt)set('#dTime',timeTxt);else pending('#dTime','Waktu acara akan segera diumumkan');
if(dateTxt){const e=$('#hDate');e.textContent=fmt({day:'numeric',month:'long',year:'numeric'});e.style.display='block'}

/* ---------- lokasi (teks saja) ---------- */
set('#dVenue',shop+' — '+T(C.jenisUsaha,'Coffee and Eatery'));$('#lVenue').textContent=$('#dVenue').textContent;
const adr=T(C.alamat), note=T(C.catatanLokasi);
if(adr){set('#dAddr',adr+(note?' · '+note:''));set('#lAddr',adr)}
else{pending('#dAddr','Alamat akan segera diumumkan');pending('#lAddr','Alamat akan segera diumumkan')}
$('#dAddr').classList.add('muted');
if(note)set('#lNote',note);else $('#lNote').remove();
const ig=T(C.instagram).replace(/^@/,'').replace(/[^\w.]/g,'');
if(ig){const a=mk('a','@'+ig,'ig');a.href='https://instagram.com/'+ig;a.target='_blank';a.rel='noopener';$('#lIg').append(a)}else $('#lIg').remove();

/* ---------- rundown ---------- */
const rd=A(C.rundown).filter(r=>r&&(T(r.jam)||T(r.acara)));
rd.forEach(r=>{const a=document.createElement('article');a.append(mk('time',T(r.jam)),mk('h3',T(r.acara)));$('#tl').append(a)});
if(T(C.catatanRundown))set('#rNote',T(C.catatanRundown));else $('#rNote').remove();

/* ---------- galeri ---------- */
set('#gTitle',T(C.judulGaleri,'Galeri'));
const ph=A(C.foto).filter(p=>T(p));
ph.forEach(p=>{const f=document.createElement('figure'),i=new Image();i.src=p;i.alt=shop;i.loading='lazy';f.append(i);$('#gal').append(f)});

/* ---------- penutup ---------- */
A(C.penutup).filter(Boolean).forEach((t,i)=>{const p=mk('p',t);p.setAttribute('data-r','');p.style.cssText='font-family:var(--serif);font-style:italic;font-size:1.5rem'+(i?';margin-top:8px;opacity:.85':'');$('#clBody').append(p)});
set('#clTag',T(C.penutupTagline));

/* ---------- visibilitas section ---------- */
const V=C.tampilkan||{};
const hide={hero:V.hero===false,sambutan:V.sambutan===false||!$('#wBody').children.length,
 countdown:V.countdown===false||!start,detail:V.detail===false,rundown:V.rundown===false||!rd.length,
 galeri:V.galeri===false||!ph.length,lokasi:V.lokasi===false,rsvp:V.rsvp===false,penutup:V.penutup===false};
$$('[data-sec]').forEach(s=>{if(hide[s.dataset.sec])s.remove()});
const has=s=>!!$(s);

/* ---------- countdown ---------- */
const CD=C.countdown||{}, cdb=$$('#cd b');
set('#cdTitle',T(CD.judul,'Hitung Mundur'));
function tick(){
  if(!has('#cd'))return;
  const now=Date.now(), msg=$('#cdMsg');
  if(now>=start){
    $('#cd').style.display='none';msg.style.display='block';
    msg.textContent=(end&&now>=end)?T(CD.pesanSelesai,'Acara telah selesai.'):T(CD.pesanMulai,'Acara telah dimulai.');return;
  }
  $('#cd').style.display='';msg.style.display='none';
  const s=Math.floor((start-now)/1000),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];
  v.forEach((n,i)=>{const t=pad(n);if(cdb[i].textContent!==t){
    gsap.fromTo(cdb[i],{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.5,ease:'power3.out'});cdb[i].textContent=t}});
}
tick();setInterval(tick,1000);

/* ---------- musik ---------- */
const M=C.musik||{}, vol=Math.min(1,Math.max(0,Number.isFinite(+M.volume)?+M.volume:.6));
const isPreview=q.get('preview')==='1';
const audio=(T(M.file)&&!isPreview)?new Audio(M.file):null;
if(audio){audio.loop=M.ulang!==false;audio.volume=vol;
  $('#snd').onclick=()=>{audio.paused?audio.play():audio.pause();$('#snd').style.opacity=audio.paused?.5:1}}

/* ---------- judul stage ---------- */
$('#stageTitle').replaceChildren(...eventName.split(/\s+/).map(w=>{
  const wd=document.createElement('span');wd.style.cssText='display:inline-block;overflow:hidden';
  [...w].forEach(c=>{const s=document.createElement('span');s.className='c';s.append(mk('i',c));wd.append(s)});return wd}));

/* ---------- animasi cover ---------- */
gsap.from('#cover .logo,#cover .eyebrow,#cover h1,#cover small,#cover .guest,#cover .btn',{y:26,opacity:0,duration:1.1,ease:'power3.out',stagger:.12,delay:.2,clearProps:'opacity,transform'});
gsap.to('#cover .ring',{scale:1.06,duration:4,yoyo:true,repeat:-1,ease:'sine.inOut',stagger:.6});

/* ---------- buka undangan ---------- */
$('#open').onclick=()=>{
  if(audio){audio.play().catch(()=>{});$('#snd').style.display='block'}
  const st=$('#stage');st.style.display='flex';
  const tl=gsap.timeline();
  tl.to('#cover',{opacity:0,scale:1.04,duration:.9,ease:'power2.inOut',onComplete:()=>$('#cover').remove()})
    .from('#stageLogo',{scale:.55,opacity:0,borderRadius:'38% 62% 55% 45%/48% 40% 60% 52%',duration:1.3,ease:'elastic.out(1,.6)'},.3)
    .to('#stageLogo',{borderRadius:'50%',duration:.8},'<.5')
    .from('#stageLogo .l',{scale:.4,opacity:0,y:18,duration:.9,ease:'back.out(1.8)',stagger:.11},'<-.6')
    .from('#stage .c i',{yPercent:110,duration:.9,ease:'power4.out',stagger:.045},'-=.3')
    .to({}, {duration:.9})
    .to('#stage',{yPercent:-100,duration:1.1,ease:'power4.inOut',onComplete:()=>{st.remove();document.body.classList.remove('lock');ScrollTrigger.refresh()}});
  if(has('#hero'))tl.from('.hh',{y:40,opacity:0,duration:1.1,ease:'power3.out',stagger:.14},'-=.5')
    .from('#hero .logo',{scale:.8,opacity:0,duration:1.2,ease:'power3.out'},'<');
};

/* ---------- scroll reveal ---------- */
ScrollTrigger.batch('[data-r]',{start:'top 98%',once:true,
  onEnter:b=>gsap.fromTo(b,{y:34,opacity:0},{y:0,opacity:1,duration:1,ease:'power3.out',stagger:.14})});
gsap.set('[data-r]',{opacity:0});

if(has('#tl')){
  gsap.to('.tl .line i',{scaleY:1,ease:'none',scrollTrigger:{trigger:'#tl',start:'top 70%',end:'bottom 70%',scrub:true}});
  $$('#tl article').forEach(a=>ScrollTrigger.create({trigger:a,start:'top 72%',onEnter:()=>{a.classList.add('on');gsap.from(a.children,{x:24,opacity:0,duration:.8,stagger:.1,ease:'power3.out'})}}));
}
$$('#gal figure').forEach(f=>{
  gsap.fromTo(f,{clipPath:'inset(100% 0 0 0 round 22px)'},{clipPath:'inset(0% 0 0 0 round 22px)',duration:1.3,ease:'power4.inOut',scrollTrigger:{trigger:f,start:'top 88%',once:true}});
  gsap.fromTo(f.firstElementChild,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:f,scrub:true}});
});
if(has('#hero'))gsap.to('.orb',{yPercent:25,ease:'none',scrollTrigger:{trigger:'#hero',scrub:true,start:'top top',end:'bottom top'}});

/* ---------- RSVP ----------
   Tanpa backend, data TIDAK disimpan di website. Jika config.rsvp.nomorWhatsApp diisi,
   tombol membuka WhatsApp dengan pesan siap kirim (tamu sendiri yang menekan Kirim). */
if(has('#rsvp')){
  const RV=C.rsvp||{}, num=T(RV.nomorWhatsApp).replace(/\D/g,'');
  $('#rsvp button[type=submit]').textContent=num?'Kirim Konfirmasi via WhatsApp':'Konfirmasi';
  if(!num)$('#rNoteInfo').textContent='Konfirmasi online belum diaktifkan. Silakan hubungi pihak '+shop+' secara langsung.';
  else $('#rNoteInfo').textContent='Konfirmasi dikirim lewat WhatsApp Anda sendiri. Website ini tidak menyimpan data kehadiran.';
  $('#rsvp').addEventListener('submit',e=>{e.preventDefault();
    if(!num){$('#note').textContent='Konfirmasi belum dapat dikirim dari website ini. Silakan hubungi pihak '+shop+' langsung.';return}
    const hadir=$('#rsvp input[name=a]:checked').value==='hadir';
    const msg=['Halo '+shop+',','',(hadir?'Saya akan hadir':'Mohon maaf, saya tidak dapat hadir')+' di '+eventName+'.',
      'Nama: '+$('#n').value.trim(),hadir?'Jumlah tamu: '+$('#j').value:'',$('#m').value.trim()?'Pesan: '+$('#m').value.trim():''].filter((x,i)=>x||i===1).join('\n');
    $('#note').textContent='Membuka WhatsApp… Tekan Kirim di WhatsApp untuk menyelesaikan konfirmasi.';
    window.open('https://wa.me/'+num+'?text='+encodeURIComponent(msg),'_blank','noopener');
  });
}

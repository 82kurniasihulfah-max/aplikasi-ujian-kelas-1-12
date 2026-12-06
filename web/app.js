// Ujian Kelas 1-12 — offline (Capacitor). Jawaban bisa diganti sampai klik Yakin lalu terkunci.
const SUBJECTS=[
 {id:'matematika',label:'Matematika',short:'MTK',hint:'Hitung & logika'},
 {id:'bahasa-inggris',label:'Bahasa Inggris',short:'English',hint:'Grammar & reading'},
 {id:'bahasa-indonesia',label:'Bahasa Indonesia',short:'B. Indonesia',hint:'Tata bahasa & bacaan'},
 {id:'pjok',label:'PJOK',short:'PJOK',hint:'Olahraga & kesehatan'},
 {id:'bahasa-arab',label:'Bahasa Arab',short:'Arab',hint:'Kosakata & nahwu'},
 {id:'ipa',label:'IPA',short:'IPA',hint:'Sains & alam sekitar'},
 {id:'ips',label:'IPS',short:'IPS',hint:'Sosial & lingkungan'},
 {id:'pai',label:'Pendidikan Agama Islam',short:'PAI',hint:'Akhlak & ibadah'},
 {id:'ppkn',label:'PPKn',short:'PPKn',hint:'Pancasila & negara'},
 {id:'informatika',label:'Informatika',short:'Info',hint:'Komputer & digital'},
 {id:'seni-budaya',label:'Seni Budaya',short:'Seni',hint:'Rupa, musik & tari'},
 {id:'sejarah',label:'Sejarah',short:'Sej',hint:'Peristiwa & tokoh'},
];
const DIFF=[{id:'mudah',label:'Mudah',short:'Easy'},{id:'sedang',label:'Sedang',short:'Medium'},{id:'sulit',label:'Sulit',short:'Hard'}];
const LET=['A','B','C','D'];
const $=id=>document.getElementById(id);
let sel={grade:null,subject:null,difficulty:'sedang'};
let session=null;
let histFilter='',histSort='terbaru';

function subjLabel(id){return (SUBJECTS.find(s=>s.id===id)||{}).label||id;}
const ESSAY_STOP=new Set(["adalah","merupakan","tersebut","dari","pada","yang","dengan","untuk","tentang","diri","dll","yakni","yaitu","sehingga","karena","apabila","meski","walaupun","agar","supaya","bila","jika","kepada","oleh","sebagai","para","adapun","ialah","yaitu"]);
const ESSAY_SYN={ramadhan:"ramadan",ramadan:"ramadan",shalat:"salat",sholat:"salat",solat:"salat",salat:"salat",menahan:"tahan",tahan:"tahan",bertahan:"tahan",berpuasa:"puasa",puasa:"puasa",lapar:"makan",makan:"makan",memakan:"makan",haus:"minum",minum:"minum",meminum:"minum",menunaikan:"tunaikan",tunaikan:"tunaikan",mengerjakan:"kerja",mengerjakan:"kerja",kerja:"kerja",menjaga:"jaga",jaga:"jaga",melaksanakan:"laksana",melaksanakan:"laksana",laksana:"laksana",menyampaikan:"menyampai",perantara:"menyampai",mengambil:"mencabut",kebaikan:"baik"};
function essayNorm(w){w=(w||'').toLowerCase();if(ESSAY_SYN[w])w=ESSAY_SYN[w];if(w.length>5&&w.endsWith('nya'))w=w.slice(0,-3);if(w.length>6&&w.endsWith('kan'))w=w.slice(0,-3);if(w.startsWith('ber')&&w.length>6)w=w.slice(3);else if(w.startsWith('ter')&&w.length>6)w=w.slice(3);if(ESSAY_SYN[w])w=ESSAY_SYN[w];return w;}
function tokenize(s){return (s||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).map(essayNorm).filter(w=>w.length>3&&!ESSAY_STOP.has(w));}
function essayCorrect(st,sa){st=(st||'').trim();sa=(sa||'').trim();if(!st||!sa||st.length<10)return false;const tok=[...new Set(tokenize(sa))];if(!tok.length)return st.length>=20;const set=new Set(tokenize(st));const hit=tok.filter(t=>set.has(t)).length;const ratio=tok.length?hit/tok.length:0;if(tok.length>=4)return hit>=3&&ratio>=0.25;if(tok.length===3)return hit>=2&&ratio>=0.5;if(tok.length===2)return hit>=2;return hit>=1;}
function scorePct(a,b){return b?Math.round(a/b*100):0;}
const APP_VERSION='6.4.0',APP_BUILD=10;
function getAttempts(){try{return JSON.parse(localStorage.getItem('attempts')||'[]');}catch(e){return[];}}
function setAttempts(a){try{localStorage.setItem('attempts',JSON.stringify(a.slice(0,100)));}catch(e){}}
function getSettings(){try{return Object.assign({useTimer:false,timerMinutes:30,passScore:75,showKalah:true,showWrongInHistory:true},JSON.parse(localStorage.getItem('settings')||'{}'));}catch(e){return{useTimer:false,timerMinutes:30,passScore:75,showKalah:true,showWrongInHistory:true};}}
function setSettings(v){try{localStorage.setItem('settings',JSON.stringify(v));}catch(e){}}
function getProfile(){try{return Object.assign({name:'Siswa',avatar:'🎓',gradeLabel:'Kelas 5',school:'',bio:''},JSON.parse(localStorage.getItem('profile')||'{}'));}catch(e){return{name:'Siswa',avatar:'🎓',gradeLabel:'Kelas 5',school:'',bio:''};}}
function setProfile(v){try{localStorage.setItem('profile',JSON.stringify(v));}catch(e){}}
function fmtDT(ts){try{return new Intl.DateTimeFormat('id-ID',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(ts));}catch(e){return ''+ts;}}
function fmtDur(sec){sec=Math.max(0,Math.floor(sec||0));if(sec<60)return sec+' detik';const m=Math.floor(sec/60),r=sec%60;return r?m+' mnt '+r+' dtk':m+' mnt';}
function renderSetup(){
  const gg=$('gradeGrid'); gg.innerHTML='';
  for(let g=1;g<=12;g++){const b=document.createElement('button');b.type='button';b.textContent=''+g;if(sel.grade===g)b.className='sel';b.onclick=()=>{sel.grade=g;['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();};gg.appendChild(b);}
  const sl=$('subjectList'); sl.innerHTML='';
  SUBJECTS.forEach(s=>{const b=document.createElement('button');b.type='button';if(sel.subject===s.id)b.className='sel';b.innerHTML=`<span class="sh">${s.short}</span><span class="t"><b>${s.label}</b><span>${s.hint}</span></span>`;b.onclick=()=>{sel.subject=s.id;['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();};sl.appendChild(b);});
  const lr=$('lvlRow'); lr.innerHTML='';
  DIFF.forEach(d=>{const b=document.createElement('button');b.type='button';b.className=sel.difficulty===d.id?'sel':'';b.innerHTML=`<b>${d.label}</b><span>${d.short}</span>`;b.onclick=()=>{sel.difficulty=d.id;['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();};lr.appendChild(b);});
  const st=getSettings();
  if($('setTimer')){$('setTimer').checked=!!st.useTimer;$('setTimerMin').value=st.timerMinutes;$('setShowKalah').checked=!!st.showKalah;$('setShowWrong').checked=!!st.showWrongInHistory;$('setKkm').value=st.passScore;}
  document.querySelectorAll('.hf').forEach(b=>{b.onclick=()=>{histFilter=b.dataset.f;document.querySelectorAll('.hf').forEach(x=>x.classList.toggle('sel',x===b));renderHist();};});
  if($('histSort'))$('histSort').onchange=()=>{histSort=$('histSort').value;renderHist();};
  $('startBtn').disabled=!(sel.grade&&sel.subject);
  renderProfile();
  renderHist();
}
function renderProfile(){
  const pr=getProfile(); const box=$('profileCard'); if(!box)return;
  box.innerHTML=`<div class="avatar">${String(pr.avatar||'🎓').slice(0,2)}</div><div style="flex:1;min-width:0"><b>${pr.name}</b><div class="mut">${pr.gradeLabel}${pr.school?' • '+pr.school:''}</div>${pr.bio?`<div class="mut">${pr.bio}</div>`:''}<div class="mut">v${APP_VERSION} • Build ${APP_BUILD}</div></div><button type="button" class="ghost small" id="editProfileBtn">Edit Profil</button>`;
  const btn=$('editProfileBtn');
  btn.onclick=()=>{
    const cur=getProfile();
    const form=document.createElement('div');form.className='profileForm';
    form.innerHTML=`<input id="pfName" placeholder="Nama" value="${cur.name}"><input id="pfGrade" placeholder="Kelas" value="${cur.gradeLabel}"><input id="pfSchool" placeholder="Sekolah" value="${cur.school||''}"><input id="pfAvatar" placeholder="Emoji avatar 🎓" value="${cur.avatar}"><input id="pfBio" placeholder="Bio singkat" value="${cur.bio||''}"><button type="button" class="primary" id="pfSave">Simpan Profil</button>`;
    box.appendChild(form);
    $('pfSave').onclick=()=>{setProfile({name:$('pfName').value.trim()||'Siswa',gradeLabel:$('pfGrade').value.trim()||'Kelas 5',school:$('pfSchool').value.trim(),avatar:$('pfAvatar').value.trim()||'🎓',bio:$('pfBio').value.trim()});renderProfile();};
  };
}
function renderHist(){
  const atRaw=getAttempts(); const ul=$('histList'); ul.innerHTML='';
  const st=getSettings(); const kkm0=st.passScore;
  let at=atRaw.filter(a=>histFilter==='lulus'?a.score>=(a.passScore??kkm0):histFilter==='kalah'?a.score<(a.passScore??kkm0):true);
  at=[...at].sort((a,b)=>histSort==='terlama'?a.finishedAt-b.finishedAt:histSort==='skorTinggi'?b.score-a.score||b.finishedAt-a.finishedAt:histSort==='skorRendah'?a.score-b.score||b.finishedAt-a.finishedAt:b.finishedAt-a.finishedAt);
  if(!at.length){const li=document.createElement('li');li.textContent='Belum ada riwayat untuk filter ini.';ul.appendChild(li);return;}
  const total=atRaw.length,avg=total?Math.round(atRaw.reduce((x,y)=>x+y.score,0)/total):0,best=total?Math.max(...atRaw.map(a=>a.score)):0;
  const head=document.createElement('li');head.innerHTML=`<span>${total} main • Rata-rata ${avg} • Terbaik ${best}</span><b>v${APP_VERSION}</b>`;ul.appendChild(head);
  at.forEach(a=>{
    const li=document.createElement('li');li.style.flexDirection='column';
    const kkm=a.passScore??kkm0, passed=a.score>=kkm;
    li.innerHTML=`<div style="display:flex;justify-content:space-between;gap:10px"><span>${subjLabel(a.subject)} • Kelas ${a.grade} • ${a.difficulty}<br><small>${fmtDT(a.finishedAt)}${a.durationSec!=null?' • '+fmtDur(a.durationSec):''}${a.timerUsed?' • Timer '+a.timerMinutes+' mnt':''}</small></span><b style="color:${passed?'#0f7a3d':'#b3261e'}">${a.score} • ${a.correctCount}/${a.total}${st.showKalah?' • '+(passed?'Lulus':'Kalah'):''}</b></div><button type="button" class="ghost small" style="margin-top:6px">Buka detail</button>`;
    const det=document.createElement('div');det.hidden=true;det.className='histList-detail';
    if(!a.review){det.textContent='Detail soal tidak tersedia untuk history lama.';}
    else{
      const rows=a.review.map((r,i)=>({...r,i}));
      const wrong=rows.filter(r=>!r.ok);
      const shown=st.showWrongInHistory?[...wrong,...rows.filter(r=>r.ok)]:rows;
      det.innerHTML=(wrong.length?`<p><b>Salah: ${wrong.length} soal</b> — ditampilkan paling atas</p>`:'<p>Semua benar!</p>')+shown.map(r=>r.essay?`<p><b>${r.i+1}. ${r.question}</b> ${r.ok?'• Benar':'• Belum tepat'}.<br>Jawaban kamu: ${r.studentEssay||'Tidak menjawab'}<br><b>Kunci: ${r.sampleAnswer||'-'}</b></p>`:`<p><b>${r.i+1}. ${r.question}</b> ${r.ok?'• Benar':'• Salah'}<br>Jawaban kamu: ${r.chosen>=0?LET[r.chosen]+'. '+(r.options[r.chosen]||''): 'Tidak menjawab'}<br><b>Kunci: ${LET[r.correctIndex]}. ${r.options[r.correctIndex]}</b></p>`).join('');
    }
    li.appendChild(det);
    li.querySelector('button').onclick=(ev)=>{det.hidden=!det.hidden;ev.target.textContent=det.hidden?'Buka detail':'Tutup';};
    ul.appendChild(li);
  });
}
function startExam(){
  $('err').hidden=true;
  const ex=window.buildExam(sel.grade,sel.subject,sel.difficulty);
  const qs=[...ex.mcq,...ex.essay];
  // acak urutan tapi pertahankan label jenis untuk feedback
  // shuffle ringan:
  for(let i=qs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[qs[i],qs[j]]=[qs[j],qs[i]];}
  // v6: acak juga urutan pilihan A-D, kunci tetap benar
  qs.forEach(function(q){ if(q.kind!=='essay' && q.options && q.options.length>1){ const idx=q.options.map(function(_,i){return i;}); for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]];} q.options=idx.map(function(i){return q.options[i];}); q.correctIndex=idx.indexOf(q.correctIndex); } });
  const st0=getSettings();
  session={grade:sel.grade,subject:sel.subject,difficulty:sel.difficulty,qs,idx:0,selAns:null,essayDraft:'',locked:false,answers:Array(qs.length).fill(-1),essayAnswers:Array(qs.length).fill(''),correctCount:0,finished:false,score:0,startedAt:Date.now(),timerEnabled:!!st0.useTimer,timerMinutes:st0.timerMinutes||30,endsAt:st0.useTimer?Date.now()+(st0.timerMinutes||30)*60000:null,passScore:st0.passScore||75,timerId:null,timeUp:false};
  if(session.timerEnabled){session.timerId=setInterval(()=>{if(!session)return;const left=Math.max(0,Math.floor((session.endsAt-Date.now())/1000));const tb=$('timerBar');if(tb){tb.hidden=false;tb.className='timerBar'+(left<=60?' urgent':'');tb.textContent='Sisa waktu: '+String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');}if(left<=0){clearInterval(session.timerId);session.timeUp=true;finish();}},1000);}
  $('setup').hidden=true; $('result').hidden=true; $('exam').hidden=false;
  renderQuestion();
  window.scrollTo({top:0,behavior:'smooth'});
}
function curQ(){return session.qs[session.idx];}
function renderQuestion(){
  const q=curQ(); const isEssay=q.kind==='essay';
  $('metaPill').textContent=`${subjLabel(session.subject)} • Kelas ${session.grade}`;
  $('metaCount').textContent=`Soal ${session.idx+1} dari ${session.qs.length} • ${isEssay?'Uraian':'Pilihan Ganda'}${q.video?' • Bervideo':''}${q.figure?' • Bergambar':''} • ${session.difficulty}`;
  $('bar').style.width=((session.idx+(session.locked?1:0))/session.qs.length*100)+'%';
  $('qtext').textContent=q.question;
  const body=$('body'); body.innerHTML='';
  if(q.video){const _v=document.createElement('div'); _v.className='qvideo'; _v.innerHTML=`<div class="qvideo-hd">▶ Video soal (offline) — perhatikan baik-baik, lalu jawab.</div>${String(q.video).endsWith('.gif')?`<img class="qfig-video" src="${q.video}" alt="video soal" loading="eager">`:`<video class="qfig-video" src="${q.video}" controls loop muted playsinline preload="auto"></video>`}`; body.appendChild(_v);}
  if(q.figure){const _fig=document.createElement('div'); _fig.className='qfig'; _fig.innerHTML=q.figure; body.appendChild(_fig);}
  if(isEssay){
    const ta=document.createElement('textarea'); ta.className='essay'; ta.value=session.essayDraft; ta.disabled=session.locked; ta.placeholder='Tulis jawaban lengkap di sini...';
    ta.oninput=()=>{session.essayDraft=ta.value; $('confirmBtn').disabled=ta.value.trim().length<5;};
    body.appendChild(ta);
  }else{
    q.options.forEach((opt,i)=>{
      const b=document.createElement('button'); b.type='button'; b.className='opt';
      const isSel=session.selAns===i; const isOk=q.correctIndex===i;
      if(session.locked){ if(isOk&&isSel)b.className+=' ok'; else if(isOk)b.className+=' ok'; else if(isSel)b.className+=' bad'; }
      else if(isSel)b.className+=' sel';
      b.innerHTML=`<span class="L">${LET[i]}</span><span>${opt}</span>`;
      b.disabled=session.locked;
      b.onclick=()=>{if(session.locked)return; session.selAns=i; renderQuestion();};
      body.appendChild(b);
    });
  }
  const fb=$('feedback');
  if(session.locked){
    const ok = isEssay? session.answers[session.idx]===1 : session.selAns!==null && session.selAns===q.correctIndex;
    fb.hidden=false; fb.className='feedback '+(ok?'good':'bad');
    const myAns=isEssay? (session.essayAnswers[session.idx]||'Tidak menjawab') : (session.selAns!==null&&session.selAns>=0?LET[session.selAns]+'. '+(q.options[session.selAns]||''): 'Tidak menjawab');
    const rightAns=isEssay? (q.sampleAnswer||q.explanation||'-') : (LET[q.correctIndex]+'. '+q.options[q.correctIndex]);
    let html= ok?`<b>✅ Benar!</b> ${q.explanation||'Jawaban terkunci.'}`:(isEssay?`<b>⚠️ Belum tepat.</b> Jawaban kamu: ${myAns}<br>Yang benar: <b>${rightAns}</b><br>${q.explanation||''}`:`<b>❌ Salah!</b> Jawaban kamu: ${myAns}<br>Yang benar: <b>${rightAns}</b><br>${q.explanation||''}`);
    if(isEssay){ if(q.sampleAnswer)html+=`<div style="margin-top:6px"><b>Kunci jawaban:</b> ${q.sampleAnswer}</div>`; if(q.gradingGuide)html+=`<div><b>Cara penilaian:</b> ${q.gradingGuide}</div>`; }
    else html+=`<div style="margin-top:6px"><b>Kunci:</b> ${LET[q.correctIndex]}. ${q.options[q.correctIndex]}</div>`;
    fb.innerHTML=html;
    $('hint').hidden=true; $('confirmBtn').hidden=true; $('nextBtn').hidden=false;
    $('nextBtn').textContent= session.idx===session.qs.length-1?'Lihat Hasil':'Soal Berikutnya';
  }else{
    fb.hidden=true; $('hint').hidden=false; $('confirmBtn').hidden=false; $('nextBtn').hidden=true;
    $('confirmBtn').disabled = isEssay? (session.essayDraft||'').trim().length<5 : session.selAns===null;
  }
}
function confirm(){
  if(!session||session.locked)return;
  const q=curQ(); const isEssay=q.kind==='essay';
  if(isEssay){
    const d=(session.essayDraft||'').trim(); if(d.length<5)return;
    const ok=essayCorrect(d,q.sampleAnswer||q.explanation||'');
    session.answers[session.idx]=ok?1:0; session.essayAnswers[session.idx]=d;
    if(ok)session.correctCount++;
  }else{
    if(session.selAns===null)return;
    const ok=session.selAns===q.correctIndex;
    session.answers[session.idx]=session.selAns;
    if(ok)session.correctCount++;
  }
  session.locked=true; session.score=scorePct(session.correctCount,session.qs.length);
  renderQuestion();
}
function nextQ(){
  if(session.idx>=session.qs.length-1){finish();return;}
  session.idx++; session.selAns=null; session.essayDraft=session.essayAnswers[session.idx]||''; session.locked=false;
  renderQuestion(); window.scrollTo({top:0,behavior:'smooth'});
}
function finish(){
  session.finished=true; session.score=scorePct(session.correctCount,session.qs.length);
  if(session.timerId)clearInterval(session.timerId);
  const st=getSettings(); const kkm=session.passScore||st.passScore;
  const finishedAt=Date.now();
  const review=session.qs.map((q,i)=>{const essay=q.kind==='essay';const chosen=session.answers[i];const ok=essay?chosen===1:chosen===q.correctIndex;return{question:q.question,options:q.options||[],correctIndex:q.correctIndex,explanation:q.explanation||'',sampleAnswer:q.sampleAnswer||'',gradingGuide:q.gradingGuide||'',essay,chosen,studentEssay:session.essayAnswers[i]||'',ok};});
  const at=getAttempts(); at.unshift({id:''+finishedAt,subject:session.subject,grade:session.grade,difficulty:session.difficulty,score:session.score,total:session.qs.length,correctCount:session.correctCount,finishedAt,startedAt:session.startedAt,durationSec:Math.max(0,Math.floor((finishedAt-(session.startedAt||finishedAt))/1000)),passScore:kkm,passed:session.score>=kkm,timerUsed:!!session.timerEnabled,timerMinutes:session.timerEnabled?session.timerMinutes:0,review});
  setAttempts(at);
  $('exam').hidden=true; $('result').hidden=false;
  $('finalScore').textContent=session.score;
  $('resultSub').textContent=`${session.correctCount} dari ${session.qs.length} benar • ${subjLabel(session.subject)} • Kelas ${session.grade} • ${session.difficulty}`;
  const pass=session.score>=kkm; const bd=$('badge'); const st2=getSettings(); bd.textContent=st2.showKalah?(pass?'Lulus • KKM '+kkm:'Kalah / Remedial • KKM '+kkm):('Nilai '+session.score+' • KKM '+kkm); bd.className='badge '+(pass?'pass':'rem');
  const ol=$('review'); ol.innerHTML='';
  session.qs.forEach((q,i)=>{
    const li=document.createElement('li'); const essay=q.kind==='essay';
    const chosen=session.answers[i];
    const ok=essay? chosen===1 : chosen===q.correctIndex;
    li.style.borderColor=ok?'#0f7a3d':'#b3261e';
    let h=`<b>${i+1}. [${essay?'Uraian':'PG'}] ${q.question}</b><br>`;
    if(q.figure) h+=`<div class="qfig qfig-sm">${q.figure}</div>`;
    if(essay){h+=`Jawaban kamu: ${session.essayAnswers[i]||'Tidak menjawab'}<br><b>Kunci: ${q.sampleAnswer||q.explanation||'-'}</b><br>Penilaian: ${q.gradingGuide||''}`;}
    else{h+=`Jawaban kamu: ${chosen>=0?LET[chosen]+'. '+(q.options[chosen]||''): 'Tidak menjawab'}<br><b>Kunci: ${LET[q.correctIndex]}. ${q.options[q.correctIndex]}</b><br>${q.explanation||''}`;}
    li.innerHTML=h; ol.appendChild(li);
  });
  renderHist();
  window.scrollTo({top:0,behavior:'smooth'});
}
$('startBtn').onclick=startExam;
$('confirmBtn').onclick=confirm;
$('nextBtn').onclick=nextQ;
$('cancelBtn').onclick=()=>{session=null;$('exam').hidden=true;$('setup').hidden=false;['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();};
$('againBtn').onclick=()=>{$('result').hidden=true;startExam();};
$('backBtn').onclick=()=>{session=null;$('result').hidden=true;$('setup').hidden=false;['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();};
$('clearHist').onclick=()=>{setAttempts([]);renderHist();};
['setTimer','setTimerMin','setShowKalah','setShowWrong','setKkm'].forEach(id=>{const el=$(id);if(el)el.onchange=()=>{setSettings({useTimer:$('setTimer').checked,timerMinutes:Math.min(120,Math.max(5,parseInt($('setTimerMin').value||'30',10))),showKalah:$('setShowKalah').checked,showWrongInHistory:$('setShowWrong').checked,passScore:Math.min(100,Math.max(0,parseInt($('setKkm').value||'75',10)))});};});
renderSetup();

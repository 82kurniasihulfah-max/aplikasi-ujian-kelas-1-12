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

function subjLabel(id){return (SUBJECTS.find(s=>s.id===id)||{}).label||id;}
function tokenize(s){return (s||'').toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>3);}
function essayCorrect(st,sa){st=(st||'').trim();sa=(sa||'').trim();if(!st||!sa||st.length<10)return false;const tok=[...new Set(tokenize(sa))];if(!tok.length)return st.length>=20;const set=new Set(tokenize(st));const hit=tok.filter(t=>set.has(t)).length;return hit/tok.length>=0.3;}
function scorePct(a,b){return b?Math.round(a/b*100):0;}
function getAttempts(){try{return JSON.parse(localStorage.getItem('attempts')||'[]');}catch(e){return[];}}
function setAttempts(a){try{localStorage.setItem('attempts',JSON.stringify(a.slice(0,50)));}catch(e){}}
function renderSetup(){
  const gg=$('gradeGrid'); gg.innerHTML='';
  for(let g=1;g<=12;g++){const b=document.createElement('button');b.type='button';b.textContent=''+g;if(sel.grade===g)b.className='sel';b.onclick=()=>{sel.grade=g;renderSetup();};gg.appendChild(b);}
  const sl=$('subjectList'); sl.innerHTML='';
  SUBJECTS.forEach(s=>{const b=document.createElement('button');b.type='button';if(sel.subject===s.id)b.className='sel';b.innerHTML=`<span class="sh">${s.short}</span><span class="t"><b>${s.label}</b><span>${s.hint}</span></span>`;b.onclick=()=>{sel.subject=s.id;renderSetup();};sl.appendChild(b);});
  const lr=$('lvlRow'); lr.innerHTML='';
  DIFF.forEach(d=>{const b=document.createElement('button');b.type='button';b.className=sel.difficulty===d.id?'sel':'';b.innerHTML=`<b>${d.label}</b><span>${d.short}</span>`;b.onclick=()=>{sel.difficulty=d.id;renderSetup();};lr.appendChild(b);});
  $('startBtn').disabled=!(sel.grade&&sel.subject);
  renderHist();
}
function renderHist(){
  const at=getAttempts(); const ul=$('histList'); ul.innerHTML='';
  if(!at.length){const li=document.createElement('li');li.textContent='Belum ada riwayat.';ul.appendChild(li);return;}
  at.forEach(a=>{const li=document.createElement('li');li.innerHTML=`<span>${subjLabel(a.subject)} • Kelas ${a.grade} • ${a.difficulty}</span><b>${a.score} • ${a.correctCount}/${a.total}</b>`;ul.appendChild(li);});
}
function startExam(){
  $('err').hidden=true;
  const ex=window.buildExam(sel.grade,sel.subject,sel.difficulty);
  const qs=[...ex.mcq,...ex.essay];
  // acak urutan tapi pertahankan label jenis untuk feedback
  // shuffle ringan:
  for(let i=qs.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[qs[i],qs[j]]=[qs[j],qs[i]];}
  session={grade:sel.grade,subject:sel.subject,difficulty:sel.difficulty,qs,idx:0,selAns:null,essayDraft:'',locked:false,answers:Array(qs.length).fill(-1),essayAnswers:Array(qs.length).fill(''),correctCount:0,finished:false,score:0};
  $('setup').hidden=true; $('result').hidden=true; $('exam').hidden=false;
  renderQuestion();
  window.scrollTo({top:0,behavior:'smooth'});
}
function curQ(){return session.qs[session.idx];}
function renderQuestion(){
  const q=curQ(); const isEssay=q.kind==='essay';
  $('metaPill').textContent=`${subjLabel(session.subject)} • Kelas ${session.grade}`;
  $('metaCount').textContent=`Soal ${session.idx+1} dari ${session.qs.length} • ${isEssay?'Uraian':'Pilihan Ganda'}${q.figure?' • Bergambar':''} • ${session.difficulty}`;
  $('bar').style.width=((session.idx+(session.locked?1:0))/session.qs.length*100)+'%';
  $('qtext').textContent=q.question;
  const body=$('body'); body.innerHTML='';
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
    fb.hidden=false; fb.className='feedback '+(session.answers[session.idx]===1?'good':'bad');
    const ok = isEssay? session.answers[session.idx]===1 : session.selAns!==null && session.selAns===q.correctIndex;
    let html=`<b>${ok?'Benar!':'Belum tepat.'}</b> ${q.explanation||'Jawaban terkunci, lanjut ke soal berikutnya.'}`;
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
  const at=getAttempts(); at.unshift({id:''+Date.now(),subject:session.subject,grade:session.grade,difficulty:session.difficulty,score:session.score,total:session.qs.length,correctCount:session.correctCount,finishedAt:Date.now()});
  setAttempts(at);
  $('exam').hidden=true; $('result').hidden=false;
  $('finalScore').textContent=session.score;
  $('resultSub').textContent=`${session.correctCount} dari ${session.qs.length} benar • ${subjLabel(session.subject)} • Kelas ${session.grade} • ${session.difficulty}`;
  const pass=session.score>=75; const bd=$('badge'); bd.textContent=pass?'Lulus • KKM 75':'Remedial • KKM 75'; bd.className='badge '+(pass?'pass':'rem');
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
$('cancelBtn').onclick=()=>{session=null;$('exam').hidden=true;$('setup').hidden=false;renderSetup();};
$('againBtn').onclick=()=>{$('result').hidden=true;startExam();};
$('backBtn').onclick=()=>{session=null;$('result').hidden=true;$('setup').hidden=false;renderSetup();};
$('clearHist').onclick=()=>{setAttempts([]);renderHist();};
renderSetup();

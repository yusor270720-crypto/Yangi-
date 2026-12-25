const $=id=>document.getElementById(id);
const ASSET=n=>{
  if(!n)return '';
  if(n.includes('/')||/\.(webp|jpe?g|png)$/i.test(n))return n.startsWith('assets/')?n:`assets/${n}`;
  return `assets/${n}.jpeg`;
};
const pillars=[
  ['Shahodat','Alloh yagona ekaniga va Muhammad ﷺ Uning rasuli ekaniga guvohlik berish.','shahodat.jpeg'],
  ['Namoz','Har kuni besh vaqt namozni ado etish.','namoz.jpeg'],
  ['Zakot','Shartlari topilganda mol-dunyodan belgilangan ulushni haqdorlarga berish.','zakot.jpeg'],
  ['Ro‘za','Ramazon oyida tongdan quyosh botguncha ro‘za tutish.','roza.jpeg'],
  ['Haj','Imkon topgan musulmon umrida bir marta haj qilish.','haj.jpeg']
];
const prayers=[
  ['Bomdod','Tong yorishgandan quyosh chiqishidan oldingacha.','dawn','1_odam.jpeg'],
  ['Peshin','Quyosh zavoldan o‘tgandan keyin boshlanadi.','noon','1_odam.jpeg'],
  ['Asr','Kunning ikkinchi yarmidagi namoz vaqti.','afternoon','1_odam.jpeg'],
  ['Shom','Quyosh botishi bilan kiradi.','sunset','25_muhammad.jpeg'],
  ['Xufton','Shom shafag‘i yo‘qolgach kiradi.','night','2_idris.jpeg']
];
const duas=[
  ['Uyg‘onganda','الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ','Bizni uyqudan keyin uyg‘otgan Allohga hamd bo‘lsin.','uygonganda.jpeg','Sahih al-Buxoriy 6312'],
  ['Ovqatdan oldin','بِسْمِ اللَّهِ','Allohning nomi bilan.','ovqatdan_oldin.jpeg','Sahih al-Buxoriy 5376'],
  ['Ovqatdan keyin','الْحَمْدُ لِلَّهِ','Allohga hamd bo‘lsin.','ovqatdan_keyin.jpeg','Sahih Muslim 2734'],
  ['Uydan chiqishda','بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ','Allohning nomi bilan, Allohga tavakkal qildim.','uydan_chiqishda.jpeg','Abu Dovud 5095'],
  ['Safarga chiqqanda','سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ','Buni bizga bo‘ysundirgan Zot pokdir.','safarda.jpeg','Qur’on, Zuxruf 43:13–14'],
  ['Uyqudan oldin','بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا','Allohim, Sening noming bilan uxlayman va uyg‘onaman.','uyqudan_oldin.jpeg','Sahih al-Buxoriy 6324']
];
const audios={greet:'Barakalla! Juda yaxshi topding!',try:'Hechqisi yo‘q. Yana bir bor harakat qilib ko‘r!',next:'Keyingi savolga o‘tamiz!'};
let audioTexts={},current=0,score=0,answered=false,mediaRecorder=null,chunks=[],recording=false,activeKey='',quizMode='prophet',mIndex=0,mAnswered=false,pillarIndex=0,pillarAnswered=false;
const DB='ilm-olami-audio-v2',STORE='recordings';
function openDB(){return new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(STORE);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function dbPut(k,v){const d=await openDB();return new Promise((ok,no)=>{const t=d.transaction(STORE,'readwrite');t.objectStore(STORE).put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)})}
async function dbGet(k){const d=await openDB();return new Promise((ok,no)=>{const r=d.transaction(STORE).objectStore(STORE).get(k);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)})}
async function dbDel(k){const d=await openDB();return new Promise(ok=>{const t=d.transaction(STORE,'readwrite');t.objectStore(STORE).delete(k);t.oncomplete=ok})}
async function migrateLegacyAudio(){try{const old=await new Promise((ok,no)=>{const r=indexedDB.open('ilm-olami-audio-v1');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);r.onupgradeneeded=()=>{r.transaction.abort();no(new Error('No legacy DB'))}});if(!old.objectStoreNames.contains('recordings'))return;const tx=old.transaction('recordings'),store=tx.objectStore('recordings');for(const [oldKey,newKey] of [['q-nuh','q-p3'],['q-solih','q-p5'],['q-yusuf','q-p11']]){const val=await new Promise(resolve=>{const r=store.get(oldKey);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null)});if(val&&!await dbGet(newKey))await dbPut(newKey,val)}old.close()}catch(e){}}
async function speak(key){try{let blob=await dbGet(key);if(blob){let u=URL.createObjectURL(blob),a=new Audio(u);return new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;URL.revokeObjectURL(u);resolve()};const timer=setTimeout(finish,3000);a.onended=()=>{clearTimeout(timer);finish()};a.onerror=()=>{clearTimeout(timer);finish();fallbackSpeak(key)};a.play().catch(()=>{clearTimeout(timer);finish();fallbackSpeak(key)})})}return fallbackSpeak(key)}catch(e){return fallbackSpeak(key)}}
function fallbackSpeak(key){try{let t=audioTexts[key]||key||'';if(!t||!('speechSynthesis'in window))return Promise.resolve();speechSynthesis.cancel();return new Promise(resolve=>{let done=false;const finish=()=>{if(done)return;done=true;resolve()};const timer=setTimeout(finish,2500);let u=new SpeechSynthesisUtterance(t);u.lang='uz-UZ';u.rate=.92;u.pitch=1.04;u.onend=()=>{clearTimeout(timer);finish()};u.onerror=()=>{clearTimeout(timer);finish()};speechSynthesis.speak(u)})}catch(e){return Promise.resolve()}}
function show(id){document.querySelectorAll('.screen').forEach(x=>x.classList.remove('active'));$(id).classList.add('active');window.scrollTo(0,0)}
document.querySelectorAll('[data-home]').forEach(b=>b.onclick=()=>show('home'));
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>show(b.dataset.open));
if(typeof PROPHET_STORIES!=='undefined'){PROPHET_STORIES.forEach(s=>{audioTexts['q-'+s.id]=s.question;audioTexts['story-'+s.id]=s.description})}
if(typeof MANNERS_QUESTIONS!=='undefined'){MANNERS_QUESTIONS.forEach((m,i)=>audioTexts['m-'+i]=m.q)}
Object.assign(audioTexts,audios);
duas.forEach(d=>audioTexts['dua-'+d[3]]=d[0]+'. '+d[2]);
prayers.forEach((p,i)=>audioTexts['prayer-'+i]=p[0]+'. '+p[1]);
pillars.forEach((p,i)=>audioTexts['pillar-'+i]=p[0]+'. '+p[1]);

function renderProphets(){
  if(typeof PROPHET_STORIES==='undefined'||!$('storyCards'))return;
  $('storyCards').innerHTML=`<div style="grid-column:1/-1;margin-bottom:8px"><button type="button" class="primary" id="startAllProphets">1-payg‘ambardan ketma-ket boshlash (1 / 25)</button></div>`+PROPHET_STORIES.map(s=>`<article class="story-card"><img src="${ASSET(s.correct)}" alt="${s.name}"><div class="inside"><h3>${s.name} alayhissalom</h3><p>${s.title}</p><button type="button" data-prophet="${s.id}">Mashqni boshlash →</button></div></article>`).join('');
  const startAll=$('startAllProphets');if(startAll)startAll.onclick=()=>startProphet(0);
  document.querySelectorAll('[data-prophet]').forEach(b=>b.onclick=()=>startProphet(PROPHET_STORIES.findIndex(s=>s.id===b.dataset.prophet)));
}
function startProphet(i){
  quizMode='prophet';current=Math.max(0,i);score=0;renderProphetQuestion();show('quiz');speak('q-'+PROPHET_STORIES[current].id);
}
function renderProphetQuestion(){
  answered=false;
  const s=PROPHET_STORIES[current];
  if($('playStory'))$('playStory').style.display='none';
  if($('storyText'))$('storyText').style.display='none';
  if($('sourceText'))$('sourceText').style.display='none';
  $('questionText').textContent=s.question;
  $('progress').textContent=(current+1)+' / '+PROPHET_STORIES.length;
  $('feedback').textContent='';$('feedback').className='feedback';
  $('nextBtn').disabled=true;
  $('nextBtn').textContent=current===PROPHET_STORIES.length-1?'Natijani ko‘rish':'Keyingisi ➜';
  $('answers').innerHTML=s.options.map(o=>`<button type="button" class="answer" data-choice="${o.img}"><img src="${ASSET(o.img)}" alt="${o.label}"><span>${o.label}</span></button>`).join('');
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>chooseProphet(b.dataset.choice,b));
}
async function chooseProphet(img,btn){
  if(answered)return;answered=true;
  const s=PROPHET_STORIES[current];
  document.querySelectorAll('[data-choice]').forEach(b=>{b.disabled=true;if(b.dataset.choice===s.correct)b.classList.add('correct')});
  $('nextBtn').disabled=false;
  if(img===s.correct){score++;$('feedback').textContent=audios.greet;$('feedback').className='feedback good';speak('greet')}
  else{btn.classList.add('wrong');$('feedback').textContent=audios.try;$('feedback').className='feedback try';speak('try')}
}
if($('playQuestion'))$('playQuestion').onclick=()=>speak('q-'+PROPHET_STORIES[current].id);
if($('nextBtn'))$('nextBtn').onclick=()=>{
  if(!answered)return;
  if(current<PROPHET_STORIES.length-1){current++;renderProphetQuestion();speak('q-'+PROPHET_STORIES[current].id)}
  else{$('questionText').textContent='Barakalla!';if($('storyText')){$('storyText').style.display='block';$('storyText').textContent=`${PROPHET_STORIES.length} savoldan ${score} tasiga to‘g‘ri javob berding.`;}$('answers').innerHTML='';$('feedback').textContent='';$('nextBtn').disabled=true}
};

function renderPrayers(){if(!$('prayerCards'))return;$('prayerCards').innerHTML=prayers.map((p,i)=>`<article class="prayer-card"><div class="prayer-art ${p[2]}"><img src="${ASSET(p[3])}" alt="${p[0]}"></div><div class="inside"><h3>${p[0]}</h3><p>${p[1]}</p><button type="button" data-prayer="${i}">🔊 Tinglash</button></div></article>`).join('');document.querySelectorAll('[data-prayer]').forEach(b=>b.onclick=()=>speak('prayer-'+b.dataset.prayer))}
function renderPillars(){if(!$('pillarCards'))return;$('pillarCards').innerHTML=pillars.map((p,i)=>`<article class="pillar-card"><img src="${ASSET(p[2])}" alt="${p[0]}"><div class="inside"><h3>${i+1}. ${p[0]}</h3><p>${p[1]}</p><button type="button" data-pillar-audio="${i}">🔊 Tinglash</button></div></article>`).join('');document.querySelectorAll('[data-pillar-audio]').forEach(b=>b.onclick=()=>speak('pillar-'+b.dataset.pillarAudio))}
if($('pillarQuizBtn'))$('pillarQuizBtn').onclick=()=>{pillarIndex=0;pillarAnswered=false;renderPillarQuestion()};
function renderPillarQuestion(){let p=pillars[pillarIndex];$('pillarQuiz').innerHTML=`<div class="pillar-question"><h3>${pillarIndex+1}/5. ${p[1]}</h3><button type="button" class="audio-btn" id="pillarListen">🔊 Tinglash</button><div class="answers" id="pillarAnswers">${pillars.map((x,i)=>`<button type="button" class="answer" data-pillar="${i}"><img src="${ASSET(x[2])}"><span>${x[0]}</span></button>`).join('')}</div><p id="pillarFeedback" class="feedback"></p><button type="button" id="pillarNext" class="primary" disabled>Keyingisi ➜</button></div>`;$('pillarListen').onclick=()=>fallbackSpeak(p[1]);document.querySelectorAll('[data-pillar]').forEach(b=>b.onclick=()=>{if(pillarAnswered)return;pillarAnswered=true;let ok=Number(b.dataset.pillar)===pillarIndex;document.querySelectorAll('[data-pillar]').forEach(x=>{x.disabled=true;if(Number(x.dataset.pillar)===pillarIndex)x.classList.add('correct')});$('pillarFeedback').textContent=ok?audios.greet:audios.try;$('pillarFeedback').className='feedback '+(ok?'good':'try');$('pillarNext').disabled=false});$('pillarNext').onclick=()=>{pillarAnswered=false;if(pillarIndex<4){pillarIndex++;renderPillarQuestion()}else $('pillarQuiz').innerHTML='<h3>Barakalla! Besh ruknni takrorladingiz.</h3>'}}
function renderDuas(){if(!$('duaCards'))return;$('duaCards').innerHTML=duas.map(d=>`<article class="dua-card"><img src="${ASSET(d[3])}" alt="${d[0]}"><div class="inside"><h3>${d[0]}</h3><div class="arabic" dir="rtl">${d[1]}</div><p>${d[2]}</p><small>${d[4]}</small><br><button type="button" data-dua="${d[3]}">🔊 Duoni tinglash</button></div></article>`).join('');document.querySelectorAll('[data-dua]').forEach(b=>b.onclick=()=>speak('dua-'+b.dataset.dua))}

function renderManner(){if(typeof MANNERS_QUESTIONS==='undefined'||!MANNERS_QUESTIONS.length||!$('mannersProgress'))return;mAnswered=false;let m=MANNERS_QUESTIONS[mIndex];$('mannersProgress').textContent=(mIndex+1)+' / '+MANNERS_QUESTIONS.length;$('mannersBar').style.width=((mIndex+1)/MANNERS_QUESTIONS.length*100)+'%';$('mQuestionText').textContent=m.q;$('mFeedback').textContent='';$('mNext').disabled=true;$('mAnswers').innerHTML=m.options.map((o,i)=>`<button type="button" class="answer" data-m="${i}"><img src="${ASSET(o.img)}" alt="${o.label}"><span>${o.label}</span></button>`).join('');document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{if(mAnswered)return;mAnswered=true;let chosen=m.options[Number(b.dataset.m)];document.querySelectorAll('[data-m]').forEach(x=>{x.disabled=true;let opt=m.options[Number(x.dataset.m)];if(opt.correct)x.classList.add('correct')});if(chosen.correct){$('mFeedback').textContent=audios.greet;$('mFeedback').className='feedback good';speak('greet')}else{b.classList.add('wrong');$('mFeedback').textContent=audios.try;$('mFeedback').className='feedback try';speak('try')}$('mNext').disabled=false})}
if($('mNext'))$('mNext').onclick=()=>{if(typeof MANNERS_QUESTIONS!=='undefined'&&mIndex<MANNERS_QUESTIONS.length-1){mIndex++;renderManner();speak('m-'+mIndex)}else{$('mQuestionText').textContent='Barakalla! Odob mashqini tugatding!';$('mAnswers').innerHTML='';$('mFeedback').textContent='';$('mNext').disabled=true}};
renderManner();

const modal=$('parentModal');let parentUnlocked=false;
function openParent(){if(!modal)return;modal.classList.add('open');modal.setAttribute('aria-hidden','false');$('pinGate').hidden=false;$('parentTools').hidden=true;$('pinInput').value='';$('pinError').textContent='';parentUnlocked=false}
function closeParent(){if(!modal)return;modal.classList.remove('open');modal.setAttribute('aria-hidden','true');if(recording&&mediaRecorder)mediaRecorder.stop()}
if($('parentOpen'))$('parentOpen').onclick=openParent;
if($('parentClose'))$('parentClose').onclick=closeParent;
if($('parentDone'))$('parentDone').onclick=closeParent;
if(modal)modal.addEventListener('click',e=>{if(e.target===modal)closeParent()});
const PINKEY='ilm-olami-parent-pin';
if($('setupPin'))$('setupPin').onclick=()=>{let old=localStorage.getItem(PINKEY);let currentPin=prompt(old?'Avvalgi PIN-kodni kiriting:':'Yangi PIN-kod yarating (kamida 4 raqam):');if(old&&currentPin!==old){$('pinError').textContent='Avvalgi PIN noto‘g‘ri.';return}let n=prompt('Yangi PIN-kodni kiriting (kamida 4 raqam):');if(!n||!/^[0-9]{4,8}$/.test(n)){alert('PIN 4–8 ta raqamdan iborat bo‘lsin.');return}let c=prompt('PIN-kodni qayta kiriting:');if(n!==c){alert('PIN-kodlar mos kelmadi.');return}localStorage.setItem(PINKEY,n);alert('PIN-kod saqlandi.');};
if($('pinSubmit'))$('pinSubmit').onclick=()=>{let p=localStorage.getItem(PINKEY);if(!p){$('pinError').textContent='Avval PIN yaratish tugmasini bosing.';return}if($('pinInput').value===p){parentUnlocked=true;$('pinGate').hidden=true;$('parentTools').hidden=false;refreshAudioPanel()}else $('pinError').textContent='PIN-kod noto‘g‘ri.'};
function refreshAudioPanel(){let sel=$('audioKey'),old=sel.value;sel.innerHTML=Object.entries(audioTexts).map(([k,v])=>`<option value="${k}">${k.startsWith('q-')?'Payg‘ambar savoli: ':k.startsWith('story-')?'Qissa: ':k.startsWith('m-')?'Odob savoli: ':k.startsWith('dua-')?'Duo: ':'Ibora: '}${v}</option>`).join('');if(old)sel.value=old;activeKey=sel.value;$('audioText').textContent=audioTexts[activeKey]||'';updateAudioButtons()}
if($('audioKey'))$('audioKey').onchange=()=>{activeKey=$('audioKey').value;$('audioText').textContent=audioTexts[activeKey]||'';$('audioUpload').value='';updateAudioButtons()};
async function updateAudioButtons(){let b=await dbGet(activeKey);$('playRecorded').disabled=!b;$('deleteRecorded').disabled=!b;$('recordStatus').textContent=b?'Saqlangan ovoz mavjud':'Hali yozuv yo‘q'}
if($('recordBtn'))$('recordBtn').onclick=async()=>{if(recording){mediaRecorder.stop();return}if(!parentUnlocked)return;if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){alert('Ovoz yozish uchun HTTPS va mos brauzer kerak.');return}try{let stream=await navigator.mediaDevices.getUserMedia({audio:true});chunks=[];mediaRecorder=new MediaRecorder(stream);mediaRecorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};mediaRecorder.onstop=async()=>{let blob=new Blob(chunks,{type:mediaRecorder.mimeType||'audio/webm'});await dbPut(activeKey,blob);stream.getTracks().forEach(t=>t.stop());recording=false;$('recordBtn').textContent='● Ovoz yozish';$('recordBtn').classList.remove('recording');updateAudioButtons()};mediaRecorder.start();recording=true;$('recordBtn').textContent='■ Yozishni tugatish';$('recordBtn').classList.add('recording');$('recordStatus').textContent='Yozilmoqda…'}catch(e){alert('Mikrofonga ruxsat berilmadi. Brauzer sozlamalarini tekshiring.')}};
if($('playRecorded'))$('playRecorded').onclick=()=>speak(activeKey);
if($('deleteRecorded'))$('deleteRecorded').onclick=async()=>{await dbDel(activeKey);updateAudioButtons()};
if($('audioUpload'))$('audioUpload').onchange=async e=>{let f=e.target.files[0];if(f){await dbPut(activeKey,f);updateAudioButtons();e.target.value=''}};
renderProphets();renderPrayers();renderPillars();renderDuas();migrateLegacyAudio();
if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

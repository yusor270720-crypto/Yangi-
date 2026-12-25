const $ = id => document.getElementById(id);

// --- XAVFSIZ RASM FALLBACK ---
function handleImgError(img, labelText, bg = '#e4eff8', fg = '#154e7c') {
  const step = Number(img.dataset.errStep || '0');
  const raw = img.dataset.origSrc || img.getAttribute('src') || '';
  if (!img.dataset.origSrc) img.dataset.origSrc = raw;

  const base = raw.replace(/\.(jpeg|jpg|png|webp)$/i, '');
  const exts = ['.jpg', '.png', '.webp', '.jpeg'];

  if (step < exts.length) {
    img.dataset.errStep = String(step + 1);
    const nextSrc = base + exts[step];
    if (nextSrc !== img.getAttribute('src')) {
      img.src = nextSrc;
      return;
    }
  }
  img.onerror = null;
  const safeText = String(labelText || 'Rasm').replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 220"><rect width="320" height="220" fill="${bg}"/><circle cx="160" cy="92" r="34" fill="#ffffff" fill-opacity="0.7"/><text x="160" y="102" font-family="sans-serif" font-size="30" text-anchor="middle" fill="${fg}">✨</text><text x="160" y="162" font-family="sans-serif" font-size="22" font-weight="700" text-anchor="middle" fill="${fg}">${safeText}</text></svg>`;
  img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// --- MAHALLIY SAQLASH ---
const STORE_IMG_PREFIX = 'ilm_img_';
const STORE_AUD_PREFIX = 'ilm_aud_';
const PIN_KEY = 'ilm_parent_pin';
const START_DATE_KEY = 'ilm_start_date_ms';
const DAY_OFFSET_KEY = 'ilm_day_offset';

function safeGet(k) {
  try { return localStorage.getItem(k); } catch { return null; }
}
function safeSet(k, v) {
  try { localStorage.setItem(k, v); return true; } catch { return false; }
}
function safeDel(k) {
  try { localStorage.removeItem(k); } catch {}
}

// --- KUNLIK 15 TA + TAKROR HISOBI ---
function getCurrentDayNumber() {
  const nowDay = Math.floor(Date.now() / 86400000);
  let startDay = Number(safeGet(START_DATE_KEY));
  if (!startDay) {
    startDay = nowDay;
    safeSet(START_DATE_KEY, String(startDay));
  }
  const offset = Number(safeGet(DAY_OFFSET_KEY) || '0');
  return Math.max(1, (nowDay - startDay) + 1 + offset);
}

function getDailyMannersPool() {
  const total = MANNERS.length;
  const day = getCurrentDayNumber();
  const dailyCount = 15;
  const newEnd = Math.min(total, day * dailyCount);
  const newStart = Math.max(0, newEnd - dailyCount);

  const newItems = MANNERS.slice(newStart, newEnd);
  const prevPool = MANNERS.slice(0, newStart);

  const reviewItems = [];
  if (prevPool.length > 0) {
    const reviewCount = Math.min(6, prevPool.length);
    const seed = day * 37;
    for (let i = 0; i < reviewCount; i++) {
      const idx = (seed + i * 7) % prevPool.length;
      reviewItems.push(prevPool[idx]);
    }
  }

  const combined = [...newItems, ...reviewItems];
  const unique = [];
  const seen = new Set();
  for (const item of combined) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      unique.push(item);
    }
  }
  return { day, list: unique };
}

function updateHomeMannersSubtitle() {
  const { day, list } = getDailyMannersPool();
  const sub = $('mannersSub');
  if (sub) {
    sub.textContent = `${day}-kun: ${list.length} ta mashq (yangi + takror)`;
  }
}

// --- OVOZ ---
let currentAudio = null;
function speakOrPlay(audioKey, fallbackText) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  const saved = safeGet(STORE_AUD_PREFIX + audioKey);
  if (saved) {
    currentAudio = new Audio(saved);
    currentAudio.play().catch(() => {});
    return;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(fallbackText);
    u.lang = 'uz-UZ';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = $(id);
  if (el) el.classList.add('active');
  if (id === 'home') updateHomeMannersSubtitle();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

document.addEventListener('click', e => {
  const homeBtn = e.target.closest('[data-home]');
  if (homeBtn) {
    showScreen('home');
    return;
  }
  const openBtn = e.target.closest('[data-open]');
  if (openBtn) {
    const target = openBtn.dataset.open;
    if (target === 'prophets') startProphetsQuiz();
    else if (target === 'prayers') { renderPrayers(); showScreen('prayers'); }
    else if (target === 'pillars') { renderPillars(); showScreen('pillars'); }
    else if (target === 'manners') startMannersQuiz();
    else showScreen(target);
  }
});

// ======================================================
// 1. 25 PAYG'AMBAR
// ======================================================
let pIndex = 0;
function startProphetsQuiz() {
  pIndex = 0;
  renderProphetQuestion();
  showScreen('quiz');
}

function renderProphetQuestion() {
  const item = PROPHETS[pIndex];
  $('progress').textContent = `${pIndex + 1} / ${PROPHETS.length}`;
  $('questionText').textContent = item.q;
  $('feedback').textContent = '';
  $('feedback').className = 'feedback';
  $('nextBtn').disabled = true;

  const wrongPool = shuffle(PROPHETS.filter(p => p.id !== item.id)).slice(0, 3);
  const options = shuffle([item, ...wrongPool]);

  const box = $('answers');
  box.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ans-card';
    const img = document.createElement('img');
    img.src = opt.img;
    img.alt = opt.label;
    img.onerror = () => handleImgError(img, opt.label);

    const row = document.createElement('div');
    row.className = 'ans-label-row';
    row.innerHTML = `<span class="ans-label">${opt.label}</span>`;

    btn.appendChild(img);
    btn.appendChild(row);

    btn.addEventListener('click', () => {
      if (!$('nextBtn').disabled) return;
      const all = box.querySelectorAll('.ans-card');
      all.forEach(b => b.disabled = true);
      if (opt.id === item.id) {
        btn.classList.add('correct');
        $('feedback').textContent = 'Barakalla! To‘g‘ri topding!';
        $('feedback').className = 'feedback ok';
        speakOrPlay('p_ok', 'Barakalla! To‘g‘ri topding!');
        $('nextBtn').disabled = false;
      } else {
        btn.classList.add('wrong');
        $('feedback').textContent = 'Yana urinib ko‘r!';
        $('feedback').className = 'feedback err';
        speakOrPlay('p_err', 'Yana urinib ko‘r!');
        setTimeout(() => {
          all.forEach(b => b.disabled = false);
          btn.classList.remove('wrong');
        }, 700);
      }
    });
    box.appendChild(btn);
  });

  $('playQuestion').onclick = () => speakOrPlay(`prophet_${item.id}`, item.q);
}

$('nextBtn').addEventListener('click', () => {
  if (pIndex < PROPHETS.length - 1) {
    pIndex++;
    renderProphetQuestion();
  } else {
    showScreen('home');
  }
});

// ======================================================
// 2. NAMOZ VAQTLARI
// ======================================================
function renderPrayers() {
  const box = $('prayerCards');
  box.innerHTML = '';
  PRAYERS.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'info-card';
    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.onerror = () => handleImgError(img, p.name, '#fff4e5', '#a65c00');

    const body = document.createElement('div');
    body.className = 'info-body';
    body.innerHTML = `
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <button type="button" class="audio-pill">🔊 Tinglash</button>
    `;
    body.querySelector('button').onclick = () => speakOrPlay(`prayer_${idx}`, `${p.name}. ${p.desc}`);

    card.appendChild(img);
    card.appendChild(body);
    box.appendChild(card);
  });
}

// ======================================================
// 3. ISLOM RUKNLARI
// ======================================================
function renderPillars() {
  const box = $('pillarCards');
  box.innerHTML = '';
  PILLARS.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'info-card';
    const img = document.createElement('img');
    img.src = p.img;
    img.alt = p.name;
    img.onerror = () => handleImgError(img, p.name, '#fef3e7', '#b4690e');

    const body = document.createElement('div');
    body.className = 'info-body';
    body.innerHTML = `
      <h3>${idx + 1}. ${p.name}</h3>
      <p>${p.desc}</p>
      <button type="button" class="audio-pill">🔊 Tinglash</button>
    `;
    body.querySelector('button').onclick = () => speakOrPlay(`pillar_${p.id}`, `${p.name}. ${p.desc}`);

    card.appendChild(img);
    card.appendChild(body);
    box.appendChild(card);
  });
}

let plIndex = 0;
$('pillarQuizBtn').addEventListener('click', () => {
  plIndex = 0;
  renderPillarQuestion();
  showScreen('pillarQuizScreen');
});

function renderPillarQuestion() {
  const item = PILLARS[plIndex];
  $('pProgress').textContent = `${plIndex + 1} / ${PILLARS.length}`;
  $('pQuestionText').textContent = item.desc;
  $('pFeedback').textContent = '';
  $('pFeedback').className = 'feedback';
  $('pNextBtn').disabled = true;

  const wrongPool = shuffle(PILLARS.filter(x => x.id !== item.id)).slice(0, 3);
  const options = shuffle([item, ...wrongPool]);

  const box = $('pAnswers');
  box.innerHTML = '';
  options.forEach(opt => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ans-card';
    const img = document.createElement('img');
    img.src = opt.img;
    img.alt = opt.name;
    img.onerror = () => handleImgError(img, opt.name, '#fef3e7', '#b4690e');

    const row = document.createElement('div');
    row.className = 'ans-label-row';
    row.innerHTML = `<span class="ans-label">${opt.name}</span>`;

    btn.appendChild(img);
    btn.appendChild(row);

    btn.addEventListener('click', () => {
      if (!$('pNextBtn').disabled) return;
      const all = box.querySelectorAll('.ans-card');
      all.forEach(b => b.disabled = true);
      if (opt.id === item.id) {
        btn.classList.add('correct');
        $('pFeedback').textContent = 'Barakalla! To‘g‘ri!';
        $('pFeedback').className = 'feedback ok';
        speakOrPlay('pl_ok', `Barakalla! Bu ${item.name}.`);
        $('pNextBtn').disabled = false;
      } else {
        btn.classList.add('wrong');
        $('pFeedback').textContent = 'Yana urinib ko‘r!';
        $('pFeedback').className = 'feedback err';
        speakOrPlay('pl_err', 'Yana urinib ko‘r!');
        setTimeout(() => {
          all.forEach(b => b.disabled = false);
          btn.classList.remove('wrong');
        }, 700);
      }
    });
    box.appendChild(btn);
  });

  $('pPlayQuestion').onclick = () => speakOrPlay(`pillar_q_${item.id}`, item.desc);
}

$('pNextBtn').addEventListener('click', () => {
  if (plIndex < PILLARS.length - 1) {
    plIndex++;
    renderPillarQuestion();
  } else {
    showScreen('pillars');
  }
});

// ======================================================
// 4. ODOB-AXLOQ (KUNLIK 15 TA + TAKROR)
// ======================================================
let mIndex = 0;
let mSessionList = [];

function startMannersQuiz() {
  const { list } = getDailyMannersPool();
  mSessionList = list;
  mIndex = 0;
  renderMannerQuestion();
  showScreen('manners');
}

function getMannerOptKey(mId, optIdx) {
  return `m_${mId}_opt_${optIdx}`;
}

function renderMannerQuestion() {
  const { day } = getDailyMannersPool();
  const item = mSessionList[mIndex] || MANNERS[0];
  $('mannersProgress').textContent = `${day}-kun • ${mIndex + 1} / ${mSessionList.length}`;
  $('mQuestionText').textContent = item.q;
  $('mFeedback').textContent = '';
  $('mFeedback').className = 'feedback';
  $('mNext').disabled = true;

  const optsWithIdx = shuffle(item.options.map((o, idx) => ({ ...o, origIdx: idx })));
  const box = $('mAnswers');
  box.innerHTML = '';

  optsWithIdx.forEach(opt => {
    const key = getMannerOptKey(item.id, opt.origIdx);
    const imgSrc = safeGet(STORE_IMG_PREFIX + key) || opt.img;

    const card = document.createElement('div');
    card.className = 'ans-card';
    const img = document.createElement('img');
    img.src = imgSrc;
    img.alt = opt.label;
    img.onerror = () => handleImgError(img, opt.label, '#e6f4ea', '#1b6b3a');

    const row = document.createElement('div');
    row.className = 'ans-label-row';
    row.innerHTML = `
      <span class="ans-label">${opt.label}</span>
      <button type="button" class="ans-voice-btn" title="Ovozni eshitish">🔊</button>
    `;

    card.appendChild(img);
    card.appendChild(row);

    card.querySelector('.ans-voice-btn').addEventListener('click', ev => {
      ev.stopPropagation();
      speakOrPlay(key, opt.voice || opt.label);
    });

    card.addEventListener('click', () => {
      if (!$('mNext').disabled) return;
      speakOrPlay(key, opt.voice || opt.label);

      if (opt.ok) {
        card.classList.add('correct');
        $('mFeedback').textContent = `To‘g‘ri! ${opt.label} — yaxshi odob.`;
        $('mFeedback').className = 'feedback ok';
        $('mNext').disabled = false;
      } else {
        card.classList.add('wrong');
        $('mFeedback').textContent = `${opt.label} — noto‘g‘ri. Yana tanlang.`;
        $('mFeedback').className = 'feedback err';
        setTimeout(() => card.classList.remove('wrong'), 700);
      }
    });

    box.appendChild(card);
  });

  $('mPlayQuestion').onclick = () => speakOrPlay(`m_${item.id}_q`, item.q);
}

$('mNext').addEventListener('click', () => {
  if (mIndex < mSessionList.length - 1) {
    mIndex++;
    renderMannerQuestion();
  } else {
    showScreen('home');
  }
});

// ======================================================
// 5. OTA-ONA PANELI
// ======================================================
function updateDayInfoText() {
  const { day, list } = getDailyMannersPool();
  const el = $('dayInfoText');
  if (el) {
    el.textContent = `Hozirgi kun: ${day}-kun • Bugungi savollar: ${list.length} ta (jami baza: ${MANNERS.length} ta)`;
  }
}

function populateParentSelectors() {
  updateDayInfoText();
  const mSel = $('pMannerSelect');
  mSel.innerHTML = '';
  MANNERS.forEach(m => {
    const o = document.createElement('option');
    o.value = m.id;
    o.textContent = `${m.id}. ${m.q}`;
    mSel.appendChild(o);
  });
  populateTargetSelector();
}

function populateTargetSelector() {
  const mId = Number($('pMannerSelect').value);
  const item = MANNERS.find(m => m.id === mId);
  const tSel = $('pTargetSelect');
  tSel.innerHTML = '';

  const qOpt = document.createElement('option');
  qOpt.value = `m_${mId}_q`;
  qOpt.textContent = `Savol: ${item.q}`;
  tSel.appendChild(qOpt);

  item.options.forEach((opt, idx) => {
    const o = document.createElement('option');
    o.value = getMannerOptKey(mId, idx);
    o.textContent = `Variant ${idx + 1}: ${opt.label} (${opt.ok ? 'To‘g‘ri' : 'Noto‘g‘ri'})`;
    tSel.appendChild(o);
  });
  refreshParentPreview();
}

function refreshParentPreview() {
  const key = $('pTargetSelect').value;
  const imgData = safeGet(STORE_IMG_PREFIX + key);
  const audData = safeGet(STORE_AUD_PREFIX + key);

  const imgEl = $('pImagePreview');
  if (imgData) {
    imgEl.src = imgData;
    imgEl.style.display = 'block';
    $('pImageHint').textContent = 'Shaxsiy rasm saqlangan';
  } else {
    imgEl.style.display = 'none';
    $('pImageHint').textContent = key.endsWith('_q')
      ? 'Savol uchun faqat ovoz qo‘yishingiz mumkin'
      : 'Standart rasm ishlatilmoqda (yangi yuklang)';
  }

  $('playRecorded').disabled = !audData;
  $('deleteRecorded').disabled = !audData;
  $('recordStatus').textContent = audData ? 'Ovoz saqlangan.' : 'Hali shaxsiy ovoz qo‘yilmagan.';
}

$('nextDayBtn').addEventListener('click', () => {
  const cur = Number(safeGet(DAY_OFFSET_KEY) || '0');
  safeSet(DAY_OFFSET_KEY, String(cur + 1));
  updateDayInfoText();
  updateHomeMannersSubtitle();
  if ($('manners').classList.contains('active')) startMannersQuiz();
});

$('resetDayBtn').addEventListener('click', () => {
  const nowDay = Math.floor(Date.now() / 86400000);
  safeSet(START_DATE_KEY, String(nowDay));
  safeSet(DAY_OFFSET_KEY, '0');
  updateDayInfoText();
  updateHomeMannersSubtitle();
  if ($('manners').classList.contains('active')) startMannersQuiz();
});

$('pMannerSelect').addEventListener('change', populateTargetSelector);
$('pTargetSelect').addEventListener('change', refreshParentPreview);

$('pImageUpload').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const key = $('pTargetSelect').value;
  const reader = new FileReader();
  reader.onload = () => {
    if (safeSet(STORE_IMG_PREFIX + key, reader.result)) {
      refreshParentPreview();
      if ($('manners').classList.contains('active')) renderMannerQuestion();
    } else {
      alert('Rasm hajmi katta. Kichikroq rasm tanlang.');
    }
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

$('audioUpload').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  const key = $('pTargetSelect').value;
  const reader = new FileReader();
  reader.onload = () => {
    if (safeSet(STORE_AUD_PREFIX + key, reader.result)) {
      refreshParentPreview();
    } else {
      alert('Ovoz fayli hajmi katta.');
    }
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

let mediaRec = null;
let recChunks = [];
$('recordBtn').addEventListener('click', async () => {
  const btn = $('recordBtn');
  if (mediaRec && mediaRec.state === 'recording') {
    mediaRec.stop();
    btn.textContent = '● Ovoz yozish';
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recChunks = [];
    mediaRec = new MediaRecorder(stream);
    mediaRec.ondataavailable = ev => recChunks.push(ev.data);
    mediaRec.onstop = () => {
      const blob = new Blob(recChunks, { type: 'audio/webm' });
      const reader = new FileReader();
      reader.onload = () => {
        const key = $('pTargetSelect').value;
        safeSet(STORE_AUD_PREFIX + key, reader.result);
        refreshParentPreview();
      };
      reader.readAsDataURL(blob);
      stream.getTracks().forEach(t => t.stop());
    };
    mediaRec.start();
    btn.textContent = '■ To‘xtatish';
    $('recordStatus').textContent = 'Yozilmoqda...';
  } catch {
    $('recordStatus').textContent = 'Mikrofonga ruxsat berilmadi.';
  }
});

$('playRecorded').addEventListener('click', () => {
  const key = $('pTargetSelect').value;
  const data = safeGet(STORE_AUD_PREFIX + key);
  if (data) new Audio(data).play();
});

$('deleteRecorded').addEventListener('click', () => {
  const key = $('pTargetSelect').value;
  safeDel(STORE_AUD_PREFIX + key);
  refreshParentPreview();
});

$('resetCustomMedia').addEventListener('click', () => {
  if (!confirm('Barcha yuklangan rasm va ovozlarni o‘chirasizmi?')) return;
  Object.keys(localStorage).forEach(k => {
    if (k.startsWith(STORE_IMG_PREFIX) || k.startsWith(STORE_AUD_PREFIX)) {
      localStorage.removeItem(k);
    }
  });
  refreshParentPreview();
  if ($('manners').classList.contains('active')) renderMannerQuestion();
});

$('parentOpen').addEventListener('click', () => {
  $('parentModal').classList.add('open');
  $('pinError').textContent = '';
  $('pinGate').hidden = false;
  $('parentTools').hidden = true;
  populateParentSelectors();
});

$('parentClose').addEventListener('click', () => $('parentModal').classList.remove('open'));
$('parentDone').addEventListener('click', () => {
  $('parentModal').classList.remove('open');
  if ($('manners').classList.contains('active')) renderMannerQuestion();
});

$('setupPin').addEventListener('click', () => {
  const v = $('pinInput').value.trim();
  if (v.length < 4) {
    $('pinError').textContent = 'Kamida 4 ta raqam kiriting.';
    return;
  }
  safeSet(PIN_KEY, v);
  $('pinGate').hidden = true;
  $('parentTools').hidden = false;
});

$('pinSubmit').addEventListener('click', () => {
  const saved = safeGet(PIN_KEY);
  const v = $('pinInput').value.trim();
  if (!saved || v === saved) {
    $('pinGate').hidden = true;
    $('parentTools').hidden = false;
  } else {
    $('pinError').textContent = 'PIN-kod noto‘g‘ri.';
  }
});

updateHomeMannersSubtitle();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

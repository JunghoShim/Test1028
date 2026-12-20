/* =========================================================
   데일리 실전 영어 — 앱 로직
   - 4개 파트 탭, 오늘의 학습 할당량 체크리스트(localStorage)
   - 쉐도잉 트랙: 1.0x / 0.85x 재생, 스크립트 토글
   - 핵심 청크 카드: 예문 펼침 + 오디오 + 암기 배지
   - 실전 롤플레이 Q&A: 답안 타이핑 → 모범 답변 & 뉘앙스 팁
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.APP_DATA;
  var mainEl = document.getElementById('main');
  if (!DATA || !Array.isArray(DATA.parts)) {
    mainEl.innerHTML = '<p class="noscript">학습 데이터를 불러오지 못했어요. 페이지를 새로고침해 주세요.</p>';
    return;
  }

  var KEY = 'daily-english-v1';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- 날짜/공통 유틸 ---------- */
  function pad2(n) { return String(n).padStart(2, '0'); }
  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  var TODAY = dateKey();
  var WD = ['일', '월', '화', '수', '목', '금', '토'];

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function findPart(pid) {
    for (var i = 0; i < DATA.parts.length; i++) if (DATA.parts[i].id === pid) return DATA.parts[i];
    return null;
  }

  /* ---------- 아이콘 (인라인 SVG) ---------- */
  var IC = {
    play: '<svg class="ic-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.53.85l10.4-6.8a1 1 0 0 0 0-1.7L9.53 4.35A1 1 0 0 0 8 5.2Z"/></svg>',
    pause: '<svg class="ic-pause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.4" height="14" rx="1.4"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.4"/></svg>',
    check: '<svg class="ic-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7"/></svg>',
    chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    bulb: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>',
    headphones: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    msg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12Z"/></svg>',
    star: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg>',
    list: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8 10 1.8 1.8L13 8.5"/><path d="M15 10.5h2"/><path d="M8 15.5h9"/></svg>'
  };

  /* ---------- 상태 저장 (기기별 localStorage) ---------- */
  function defaultState() {
    return { theme: 'auto', lastPart: 'foundation', daily: {}, memo: {}, drafts: {} };
  }
  var state;
  try {
    state = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    state = defaultState();
  }
  if (!state.daily || typeof state.daily !== 'object') state.daily = {};
  if (!state.memo || typeof state.memo !== 'object') state.memo = {};
  if (!state.drafts || typeof state.drafts !== 'object') state.drafts = {};

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }

  /* ---------- 학습 기록 계산 ---------- */
  var TOTAL_ITEMS = DATA.parts.reduce(function (s, p) { return s + p.quota.length; }, 0);

  function checksFor(pid, date) {
    var day = state.daily[date || TODAY];
    var arr = day && day[pid];
    return Array.isArray(arr) ? arr : [];
  }
  function countChecked(pid, date) {
    var arr = checksFor(pid, date), p = findPart(pid), n = 0;
    for (var i = 0; i < p.quota.length; i++) if (arr[i]) n++;
    return n;
  }
  function setChecked(pid, idx, val, date) {
    var k = date || TODAY;
    var day = state.daily[k] || (state.daily[k] = {});
    var p = findPart(pid);
    var arr = Array.isArray(day[pid]) ? day[pid] : [];
    while (arr.length < p.quota.length) arr.push(false);
    arr[idx] = !!val;
    day[pid] = arr;
    save();
  }
  function partDone(pid, date) {
    var p = findPart(pid);
    return countChecked(pid, date) === p.quota.length;
  }
  function dayAttended(date) {
    for (var i = 0; i < DATA.parts.length; i++) if (partDone(DATA.parts[i].id, date)) return true;
    return false;
  }
  function dayItemsDone(date) {
    var n = 0;
    DATA.parts.forEach(function (p) { n += countChecked(p.id, date); });
    return n;
  }
  function totalAttendanceDays() {
    return Object.keys(state.daily).filter(function (d) { return dayAttended(d); }).length;
  }
  function streakDays() {
    var n = 0, d = new Date();
    if (!dayAttended(dateKey(d))) d.setDate(d.getDate() - 1);
    while (dayAttended(dateKey(d))) {
      n++;
      d.setDate(d.getDate() - 1);
      if (n > 3660) break;
    }
    return n;
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2800);
  }

  /* =========================================================
     화면 템플릿
     ========================================================= */
  function tabHtml(p) {
    return '<button class="tab-btn" type="button" role="tab" id="tab-' + p.id + '" data-part="' + p.id + '" aria-selected="false" aria-controls="part-' + p.id + '">' +
      '<span class="tab-num">' + esc(p.num) + '</span>' +
      '<span class="tab-name">' + esc(p.name) + '<span class="tab-check" aria-hidden="true">' + IC.check + '</span></span>' +
      '<span class="tab-bar" aria-hidden="true"><i></i></span>' +
      '</button>';
  }

  function heroHtml(p) {
    return '<section class="hero" data-part="' + p.id + '">' +
      '<div class="hero-top"><span class="hero-num">PART ' + esc(p.num) + '</span><span class="hero-en">' + esc(p.en) + '</span></div>' +
      '<h2>' + esc(p.name) + '</h2>' +
      '<p class="hero-tag">' + esc(p.tag) + '</p>' +
      '<p class="hero-desc">' + esc(p.desc) + '</p>' +
      '<div class="hero-progress">' +
        '<div class="hero-progress-row"><span>오늘 이 파트 할당량</span><b class="js-part-pct">0%</b></div>' +
        '<div class="bar-track"><i class="js-part-bar"></i></div>' +
      '</div>' +
      '</section>';
  }

  function quotaHtml(p) {
    var items = p.quota.map(function (q, i) {
      return '<li><label class="quota-item">' +
        '<input class="js-check" type="checkbox" data-part="' + p.id + '" data-idx="' + i + '">' +
        '<span class="quota-box" aria-hidden="true">' + IC.check + '</span>' +
        '<span class="quota-txt">' + esc(q) + '</span>' +
        '</label></li>';
    }).join('');
    return '<section class="card quota-card" data-part="' + p.id + '" aria-labelledby="quota-h-' + p.id + '">' +
      '<div class="quota-head">' +
        '<div><span class="eyebrow">TODAY\'S GOAL</span><h3 id="quota-h-' + p.id + '">오늘의 학습 할당량</h3></div>' +
        '<span class="quota-pct"><b class="js-part-pct">0%</b>이 파트 달성</span>' +
      '</div>' +
      '<div class="bar-track"><i class="js-part-bar"></i></div>' +
      '<ul class="quota-list">' + items + '</ul>' +
      '<div class="stats-row">' +
        '<div class="stat"><b class="js-today-rate">0%</b><span>오늘 달성률</span></div>' +
        '<div class="stat"><b class="js-streak">0일</b><span>연속 출석</span></div>' +
        '<div class="stat"><b class="js-total-days">0일</b><span>누적 출석일</span></div>' +
        '<div class="stat"><b class="js-memo-count">0/6</b><span>암기한 청크</span></div>' +
      '</div>' +
      '<div class="week-row js-week" aria-label="최근 7일 출석 현황"></div>' +
      '<p class="save-note"><b>모든 항목을 체크하면 오늘 출석 인정!</b> 기록은 이 기기의 브라우저(localStorage)에만 저장돼서, 지인과 각자 폰에서 따로 쌓여요.</p>' +
      '</section>';
  }

  function shadowHtml(p) {
    var s = p.shadow;
    var speakers = s.speakers.map(function (sp, i) {
      return '<span class="speaker-chip"><span class="spk-dot' + (i === 1 ? ' b' : '') + '">' + esc(sp.name.charAt(0)) + '</span>' + esc(sp.name) + ' · ' + esc(sp.voice) + '</span>';
    }).join('');
    var lines = s.lines.map(function (l) {
      var isB = s.speakers[1] && l.spk === s.speakers[1].name;
      return '<li class="script-line' + (isB ? ' is-b' : '') + '">' +
        '<span class="line-spk"><span class="spk-dot' + (isB ? ' b' : '') + '">' + esc(l.spk.charAt(0)) + '</span>' + esc(l.spk) + '</span>' +
        '<p class="line-en">' + esc(l.en) + '</p>' +
        '<div class="line-row"><span class="pron-tag">발음</span><span class="line-pron">' + esc(l.ko) + '</span></div>' +
        '<p class="line-mean">' + esc(l.mean) + '</p>' +
        '</li>';
    }).join('');
    return '<section class="card shadow-card" data-part="' + p.id + '">' +
      '<div class="shadow-head">' +
        '<div class="badge-line"><span class="pill-badge">' + IC.headphones + ' 실전 쉐도잉 트랙</span></div>' +
        '<h4>' + esc(s.title) + '</h4>' +
        '<p class="shadow-sub">' + esc(s.subtitle) + '</p>' +
        '<div class="speakers">' + speakers + '</div>' +
      '</div>' +
      '<div class="player">' +
        '<div class="speed-row">' +
          '<button type="button" class="play-btn js-shadow-play" data-part="' + p.id + '" data-rate="1" aria-label="1.0x 원어민 속도로 재생">' + IC.play + IC.pause + '<span class="spd">1.0x 원어민 속도</span></button>' +
          '<button type="button" class="play-btn js-shadow-play" data-part="' + p.id + '" data-rate="0.85" aria-label="0.85x 천천히 듣기로 재생">' + IC.play + IC.pause + '<span class="spd">0.85x 천천히 듣기</span></button>' +
        '</div>' +
        '<div class="player-progress">' +
          '<div class="range-wrap"><input type="range" class="shadow-range js-shadow-range" data-part="' + p.id + '" min="0" max="100" step="0.5" value="0" aria-label="쉐도잉 오디오 재생 위치"></div>' +
          '<span class="time-label js-shadow-time">0:00 / 0:00</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="script-toggle js-script-toggle" aria-expanded="false" aria-controls="script-' + p.id + '">' +
        '<span class="label">스크립트 보기</span>' + IC.chevron +
      '</button>' +
      '<ol class="script-list" id="script-' + p.id + '" hidden>' + lines + '</ol>' +
      '<p class="shadow-foot">' + IC.bulb + '<span><b>이렇게 연습해요.</b> 1.0x로 전체 흐름을 잡고 → 0.85x로 한 문장씩 따라 말해 보세요. 발음은 원어민이 실제로 이어서 말할 때 들리는 소리(연음)를 한글로 옮겼어요.</span></p>' +
      '</section>';
  }

  function chunksHtml(p) {
    var cards = p.chunks.map(function (c, i) {
      return '<article class="chunk-card" data-chunk="' + c.id + '">' +
        '<div class="chunk-top">' +
          '<div><span class="chunk-label">CHUNK ' + pad2(i + 1) + '</span>' +
          '<h4 class="chunk-title">' + esc(c.chunk) + '<span>' + esc(c.chunkKo) + '</span></h4></div>' +
          '<button type="button" class="memo-btn js-memo" data-chunk="' + c.id + '" aria-pressed="false" aria-label="' + esc(c.chunk) + ' 암기 체크">' +
            '<span class="ic-check-off">' + IC.check + '</span><span class="ic-check-on">' + IC.check + '</span><span class="memo-label">암기</span>' +
          '</button>' +
        '</div>' +
        '<div class="chunk-body">' +
          '<p class="chunk-example">' + esc(c.example) + '</p>' +
          '<div class="line-row"><span class="pron-tag">발음</span><span class="line-pron">' + esc(c.exampleKo) + '</span></div>' +
          '<p class="line-mean">' + esc(c.exampleMean) + '</p>' +
          '<div class="chunk-foot">' +
            '<button type="button" class="audio-btn js-audio" data-src="' + esc(c.audio) + '" aria-label="예문 원어민 오디오 재생">' + IC.play + IC.pause + '<span>원어민 듣기</span></button>' +
          '</div>' +
        '</div>' +
        '<p class="chunk-tip">' + IC.bulb + '<span>' + esc(c.tip) + '</span></p>' +
        '</article>';
    }).join('');
    return '<section data-part="' + p.id + '">' +
      '<div class="sec-head">' +
        '<span class="sec-icon">' + IC.layers + '</span>' +
        '<div class="sec-titles"><span class="sec-kicker">CORE CHUNKS</span><h3>핵심 청크 카드</h3></div>' +
        '<span class="sec-count js-memo-badge">0/6 암기</span>' +
      '</div>' +
      '<div class="chunk-grid" style="margin-top:10px">' + cards + '</div>' +
      '</section>';
  }

  function rpHtml(p) {
    var isBiz = p.id === 'business';
    var cards = p.roleplays.map(function (r, i) {
      return '<article class="rp-card" data-part="' + p.id + '" data-rp="' + r.id + '">' +
        '<div class="rp-head"><span class="rp-step">ROLE-PLAY ' + pad2(i + 1) + '</span><h4 class="rp-situation">' + esc(r.situation) + '</h4></div>' +
        '<div class="rp-q">' +
          '<div class="rp-block-head"><span class="who">상대방 질문</span>' +
            '<button type="button" class="audio-btn small js-audio" data-src="' + esc(r.qAudio) + '" aria-label="상대방 질문 원어민 오디오 재생">' + IC.play + IC.pause + '<span>질문 듣기</span></button>' +
          '</div>' +
          '<p class="rp-en">' + esc(r.q) + '</p>' +
          '<div class="line-row"><span class="pron-tag">발음</span><span class="line-pron">' + esc(r.qKo) + '</span></div>' +
          '<p class="line-mean">' + esc(r.qMean) + '</p>' +
        '</div>' +
        '<div class="rp-input-wrap">' +
          '<label class="sr-only" for="ta-' + r.id + '">내 영어 답변 입력</label>' +
          '<textarea class="rp-input js-draft" id="ta-' + r.id + '" data-rp="' + r.id + '" rows="3" placeholder="여기에 영어로 답을 직접 적어 보세요…" spellcheck="false" autocapitalize="sentences"></textarea>' +
          '<span class="rp-count js-count" aria-hidden="true">0자</span>' +
        '</div>' +
        '<button type="button" class="reveal-btn js-reveal" aria-expanded="false" aria-controls="ans-' + r.id + '">' +
          '<span class="label">모범 답변 &amp; 뉘앙스 팁 보기</span>' + IC.chevron +
        '</button>' +
        '<div class="rp-answer" id="ans-' + r.id + '" hidden>' +
          '<div class="rp-block-head"><span class="who">모범 답변' + (isBiz ? ' · 일잘러 3단 공식' : '') + '</span>' +
            '<button type="button" class="audio-btn small js-audio" data-src="' + esc(r.aAudio) + '" aria-label="모범 답변 원어민 오디오 재생">' + IC.play + IC.pause + '<span>답변 듣기</span></button>' +
          '</div>' +
          '<p class="rp-en">' + esc(r.a) + '</p>' +
          '<div class="line-row"><span class="pron-tag">발음</span><span class="line-pron">' + esc(r.aKo) + '</span></div>' +
          '<p class="line-mean">' + esc(r.aMean) + '</p>' +
          (r.formula ? '<div class="formula-box">' +
            '<p class="formula-title">' + IC.star + ' 일잘러 3단 공식 — 결론 → 액션 → 대안</p>' +
            '<ol class="formula-list">' + r.formula.map(function (f, k) {
              return '<li><span class="formula-step">' + (k + 1) + '</span><span>' + esc(f) + '</span></li>';
            }).join('') + '</ol></div>' : '') +
          '<div class="tip-box"><span class="tip-icon">' + IC.bulb + '</span><div><h5>뉘앙스 팁</h5><p>' + esc(r.tip) + '</p></div></div>' +
        '</div>' +
        '</article>';
    }).join('');
    return '<section data-part="' + p.id + '">' +
      '<div class="sec-head">' +
        '<span class="sec-icon">' + IC.msg + '</span>' +
        '<div class="sec-titles"><span class="sec-kicker">ROLE-PLAY Q&amp;A</span><h3>실전 롤플레이 Q&amp;A</h3></div>' +
        '<span class="sec-count">' + p.roleplays.length + '문제</span>' +
      '</div>' +
      '<div class="rp-list" style="margin-top:10px">' + cards + '</div>' +
      '</section>';
  }

  /* =========================================================
     오디오 재생
     ========================================================= */
  var shadowPlayers = {};
  var oneShot = null;

  function fmtTime(t) {
    t = Math.max(0, Math.floor(t || 0));
    return Math.floor(t / 60) + ':' + pad2(t % 60);
  }

  function initShadowPlayers() {
    DATA.parts.forEach(function (p) {
      var pid = p.id;
      var view = document.getElementById('part-' + pid);
      var audio = new Audio();
      audio.preload = 'none';
      audio.src = p.shadow.audio;

      var s = {
        pid: pid,
        audio: audio,
        btns: $$('.js-shadow-play', view),
        range: $('.js-shadow-range', view),
        timeEl: $('.js-shadow-time', view),
        rate: 1,
        duration: 0,
        dragging: false
      };
      shadowPlayers[pid] = s;

      function paint() {
        var d = s.duration || audio.duration || 0;
        var c = audio.currentTime || 0;
        var pct = d ? Math.min(100, (c / d) * 100) : 0;
        if (s.range) {
          s.range.value = pct;
          s.range.style.setProperty('--p', pct + '%');
        }
        if (s.timeEl) s.timeEl.textContent = fmtTime(c) + ' / ' + fmtTime(d);
      }
      s.paint = paint;

      audio.addEventListener('loadedmetadata', function () { s.duration = audio.duration || 0; paint(); });
      audio.addEventListener('durationchange', function () { s.duration = audio.duration || 0; paint(); });
      audio.addEventListener('timeupdate', function () { if (!s.dragging) paint(); });
      ['play', 'pause', 'waiting', 'playing', 'canplay'].forEach(function (ev) {
        audio.addEventListener(ev, function () { syncShadow(s); });
      });
      audio.addEventListener('ended', function () {
        try { audio.currentTime = 0; } catch (e) {}
        paint();
        syncShadow(s);
      });
      audio.addEventListener('error', function () {
        syncShadow(s);
        toast('쉐도잉 오디오를 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.');
      });

      if (s.range) {
        s.range.addEventListener('pointerdown', function () { s.dragging = true; });
        s.range.addEventListener('input', function () {
          var d = s.duration || audio.duration || 0;
          if (d) {
            audio.currentTime = (parseFloat(s.range.value) / 100) * d;
            paint();
          }
        });
        s.range.addEventListener('change', function () { s.dragging = false; });
        s.range.addEventListener('pointerup', function () { s.dragging = false; });
      }
      paint();
    });
  }

  function syncShadow(s) {
    var playing = !s.audio.paused && !s.audio.ended;
    var loading = playing && s.audio.readyState < 3;
    s.btns.forEach(function (b) {
      var rate = parseFloat(b.dataset.rate);
      var active = Math.abs(rate - s.rate) < 0.001;
      b.classList.toggle('is-playing', playing && active);
      b.classList.toggle('is-loading', loading && active);
    });
  }

  function onShadowPlay(pid, rate) {
    var s = shadowPlayers[pid];
    if (!s) return;
    stopOneShot();
    Object.keys(shadowPlayers).forEach(function (k) {
      if (k !== pid) shadowPlayers[k].audio.pause();
    });
    var audio = s.audio;

    if (s.rate === rate && !audio.paused) {
      audio.pause();
      syncShadow(s);
      return;
    }
    s.rate = rate;
    audio.playbackRate = rate;
    audio.defaultPlaybackRate = rate;
    try {
      audio.preservesPitch = true;
      audio.webkitPreservesPitch = true;
    } catch (e) {}
    try {
      if (audio.ended) audio.currentTime = 0;
      var pr = audio.play();
      if (pr && pr.catch) {
        pr.catch(function () {
          toast('재생을 시작하지 못했어요. 버튼을 한 번 더 눌러 주세요.');
          syncShadow(s);
        });
      }
    } catch (e) {
      toast('재생을 시작하지 못했어요. 버튼을 한 번 더 눌러 주세요.');
    }
    syncShadow(s);
  }

  function stopOneShot() {
    if (!oneShot) return;
    var cur = oneShot;
    oneShot = null;
    try {
      cur.audio.pause();
      cur.audio.currentTime = 0;
    } catch (e) {}
    cur.btn.classList.remove('is-playing', 'is-loading');
  }

  function onAudioBtn(btn) {
    var src = btn.dataset.src;
    if (oneShot && oneShot.btn === btn && !oneShot.audio.paused) {
      stopOneShot();
      return;
    }
    stopOneShot();
    Object.keys(shadowPlayers).forEach(function (k) { shadowPlayers[k].audio.pause(); });

    var audio = new Audio(src);
    audio.preload = 'auto';
    var cur = { audio: audio, btn: btn };
    oneShot = cur;
    btn.classList.add('is-loading');

    audio.addEventListener('playing', function () {
      if (oneShot === cur) {
        btn.classList.remove('is-loading');
        btn.classList.add('is-playing');
      }
    });
    audio.addEventListener('pause', function () {
      if (oneShot === cur) btn.classList.remove('is-playing', 'is-loading');
    });
    audio.addEventListener('ended', function () {
      if (oneShot === cur) {
        oneShot = null;
        btn.classList.remove('is-playing', 'is-loading');
      }
    });
    audio.addEventListener('error', function () {
      if (oneShot === cur) {
        oneShot = null;
        btn.classList.remove('is-playing', 'is-loading');
        toast('오디오를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.');
      }
    });
    try {
      var pr = audio.play();
      if (pr && pr.catch) {
        pr.catch(function () {
          if (oneShot === cur) {
            oneShot = null;
            btn.classList.remove('is-playing', 'is-loading');
            toast('재생을 시작하지 못했어요. 버튼을 한 번 더 눌러 주세요.');
          }
        });
      }
    } catch (e) {
      oneShot = null;
      btn.classList.remove('is-loading');
    }
  }

  /* =========================================================
     인터랙션 핸들러
     ========================================================= */
  var currentPart = 'foundation';

  function switchPart(pid, opts) {
    opts = opts || {};
    if (!findPart(pid)) return;
    var same = currentPart === pid;
    currentPart = pid;
    state.lastPart = pid;
    save();
    try { history.replaceState(null, '', '#' + pid); } catch (e) {}
    if (!opts.silent) {
      refresh();
      window.scrollTo(0, 0);
    }
    if (same) refresh();
  }

  function onCheck(cb) {
    var pid = cb.dataset.part;
    var idx = parseInt(cb.dataset.idx, 10);
    var wasDone = partDone(pid);
    setChecked(pid, idx, cb.checked);
    refresh();
    var p = findPart(pid);
    if (!wasDone && partDone(pid)) {
      toast('🎉 오늘의 「' + p.name + '」 할당량 완료! 오늘 출석으로 인정됐어요.');
    }
  }

  function onMemo(btn) {
    var cid = btn.dataset.chunk;
    var on = !state.memo[cid];
    if (on) state.memo[cid] = true;
    else delete state.memo[cid];
    save();
    refresh();
    if (on) toast('암기 완료! 이 기기에 배지가 저장됐어요.');
  }

  function onDraft(ta) {
    state.drafts[ta.dataset.rp] = ta.value;
    save();
    var c = ta.closest('.rp-input-wrap').querySelector('.js-count');
    if (c) c.textContent = ta.value.trim().length + '자';
  }

  function toggleReveal(btn) {
    var card = btn.closest('.rp-card');
    var panel = card.querySelector('.rp-answer');
    var open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.classList.toggle('is-open', open);
    btn.querySelector('.label').textContent = open ? '모범 답변 & 뉘앙스 팁 가리기' : '모범 답변 & 뉘앙스 팁 보기';
    if (open) {
      requestAnimationFrame(function () {
        var r = panel.getBoundingClientRect();
        if (r.bottom > window.innerHeight) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }
  }

  function toggleScript(btn) {
    var card = btn.closest('.shadow-card');
    var list = card.querySelector('.script-list');
    var open = list.hidden;
    list.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.querySelector('.label').textContent = open ? '스크립트 가리기' : '스크립트 보기';
  }

  /* ---------- 테마 (자동 → 밝게 → 어둡게) ---------- */
  var THEMES = ['auto', 'light', 'dark'];
  var THEME_LABEL = { auto: '자동(기기 설정)', light: '밝게', dark: '어둡게' };
  function applyTheme() {
    var t = THEMES.indexOf(state.theme) >= 0 ? state.theme : 'auto';
    document.documentElement.dataset.theme = t;
    var btn = document.getElementById('themeBtn');
    if (btn) {
      btn.title = '화면 테마: ' + THEME_LABEL[t] + ' (눌러서 변경)';
      btn.setAttribute('aria-label', '화면 테마 바꾸기 — 현재 ' + THEME_LABEL[t]);
    }
  }

  /* ---------- 전체 갱신 ---------- */
  function renderWeek() {
    var now = new Date();
    var html = '';
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var k = dateKey(d);
      var done = dayAttended(k);
      var today = k === TODAY;
      html += '<div class="week-day' + (done ? ' is-done' : '') + (today ? ' is-today' : '') + '" title="' + k + '">' +
        '<span class="wd">' + WD[d.getDay()] + '</span>' +
        '<span class="week-dot">' + (done ? IC.check : d.getDate()) + '</span>' +
        '</div>';
    }
    $$('.js-week').forEach(function (el) { el.innerHTML = html; });
  }

  function refresh() {
    DATA.parts.forEach(function (p) {
      var done = countChecked(p.id);
      var pct = Math.round((done / p.quota.length) * 100);
      var sel = p.id === currentPart;
      var tab = document.getElementById('tab-' + p.id);
      var view = document.getElementById('part-' + p.id);

      tab.setAttribute('aria-selected', sel ? 'true' : 'false');
      tab.tabIndex = sel ? 0 : -1;
      tab.querySelector('.tab-bar i').style.width = pct + '%';
      tab.classList.toggle('is-done', done === p.quota.length);

      view.hidden = !sel;
      $$('.js-part-pct', view).forEach(function (el) { el.textContent = pct + '%'; });
      $$('.js-part-bar', view).forEach(function (el) { el.style.width = pct + '%'; });
      $$('.js-check', view).forEach(function (cb) {
        cb.checked = !!checksFor(p.id)[parseInt(cb.dataset.idx, 10)];
      });

      var mc = 0;
      p.chunks.forEach(function (c) {
        var on = !!state.memo[c.id];
        if (on) mc++;
        var btn = view.querySelector('.js-memo[data-chunk="' + c.id + '"]');
        if (btn) {
          btn.setAttribute('aria-pressed', on ? 'true' : 'false');
          var lab = btn.querySelector('.memo-label');
          if (lab) lab.textContent = on ? '암기 완료' : '암기';
          var card = btn.closest('.chunk-card');
          if (card) card.classList.toggle('is-memo', on);
        }
      });
      $$('.js-memo-count', view).forEach(function (el) { el.textContent = mc + '/' + p.chunks.length; });
      $$('.js-memo-badge', view).forEach(function (el) { el.textContent = mc + '/' + p.chunks.length + ' 암기'; });
    });

    var rate = Math.round((dayItemsDone(TODAY) / TOTAL_ITEMS) * 100);
    $$('.js-today-rate').forEach(function (el) { el.textContent = rate + '%'; });
    var st = streakDays();
    $$('.js-streak').forEach(function (el) { el.textContent = st + '일'; });
    var td = totalAttendanceDays();
    $$('.js-total-days').forEach(function (el) { el.textContent = td + '일'; });
    renderWeek();
  }

  /* =========================================================
     초기화
     ========================================================= */
  function onReset() {
    var ok = window.confirm('이 기기에 저장된 학습 기록(할당량 체크·출석·암기 배지·롤플레이 답변 메모)을 모두 지울까요?');
    if (!ok) return;
    state.daily = {};
    state.memo = {};
    state.drafts = {};
    save();
    $$('.js-draft').forEach(function (ta) {
      ta.value = '';
      var c = ta.closest('.rp-input-wrap').querySelector('.js-count');
      if (c) c.textContent = '0자';
    });
    refresh();
    toast('학습 기록을 초기화했어요.');
  }

  function init() {
    applyTheme();

    var tabsEl = document.getElementById('tabs');
    tabsEl.innerHTML = DATA.parts.map(tabHtml).join('');
    mainEl.innerHTML = DATA.parts.map(function (p) {
      return '<section class="part-view" id="part-' + p.id + '" data-part="' + p.id + '" role="tabpanel" aria-labelledby="tab-' + p.id + '" hidden>' +
        heroHtml(p) + quotaHtml(p) + shadowHtml(p) + chunksHtml(p) + rpHtml(p) +
        '</section>';
    }).join('');

    initShadowPlayers();

    // 저장해 둔 롤플레이 답변 복원
    DATA.parts.forEach(function (p) {
      p.roleplays.forEach(function (r) {
        var ta = document.getElementById('ta-' + r.id);
        if (!ta) return;
        ta.value = state.drafts[r.id] || '';
        var c = ta.closest('.rp-input-wrap').querySelector('.js-count');
        if (c) c.textContent = ta.value.trim().length + '자';
      });
    });

    // 시작 파트: URL 해시 → 마지막 파트 → 기초
    var hash = (location.hash || '').replace('#', '');
    if (findPart(hash)) currentPart = hash;
    else if (findPart(state.lastPart)) currentPart = state.lastPart;
    else currentPart = DATA.parts[0].id;

    refresh();

    // 이벤트 (위임)
    document.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('.tab-btn'))) { switchPart(t.dataset.part); return; }
      if ((t = e.target.closest('.js-shadow-play'))) { onShadowPlay(t.dataset.part, parseFloat(t.dataset.rate)); return; }
      if ((t = e.target.closest('.js-script-toggle'))) { toggleScript(t); return; }
      if ((t = e.target.closest('.js-audio'))) { onAudioBtn(t); return; }
      if ((t = e.target.closest('.js-memo'))) { onMemo(t); return; }
      if ((t = e.target.closest('.js-reveal'))) { toggleReveal(t); return; }
      if ((t = e.target.closest('#themeBtn'))) {
        var i = THEMES.indexOf(state.theme);
        state.theme = THEMES[(i + 1) % THEMES.length];
        save();
        applyTheme();
        toast('화면 테마: ' + THEME_LABEL[state.theme]);
        return;
      }
      if ((t = e.target.closest('#resetBtn'))) { onReset(); return; }
    });

    document.addEventListener('change', function (e) {
      var cb = e.target.closest('.js-check');
      if (cb) onCheck(cb);
    });

    document.addEventListener('input', function (e) {
      var ta = e.target.closest('.js-draft');
      if (ta) onDraft(ta);
    });

    tabsEl.addEventListener('keydown', function (e) {
      var keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (keys.indexOf(e.key) < 0) return;
      var ids = DATA.parts.map(function (p) { return p.id; });
      var i = ids.indexOf(currentPart);
      if (e.key === 'ArrowRight') i = (i + 1) % ids.length;
      else if (e.key === 'ArrowLeft') i = (i - 1 + ids.length) % ids.length;
      else if (e.key === 'Home') i = 0;
      else i = ids.length - 1;
      e.preventDefault();
      switchPart(ids[i]);
      var tab = document.getElementById('tab-' + ids[i]);
      if (tab) tab.focus();
    });

    window.addEventListener('hashchange', function () {
      var h = (location.hash || '').replace('#', '');
      if (findPart(h) && h !== currentPart) switchPart(h, { silent: false });
    });

    // PWA 설치 배너 (지원 브라우저만)
    var installBtn = document.getElementById('installBtn');
    var deferredPrompt = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });
    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        try {
          deferredPrompt.userChoice.then(function () {
            deferredPrompt = null;
            installBtn.hidden = true;
          });
        } catch (err) { deferredPrompt = null; installBtn.hidden = true; }
      });
    }
    window.addEventListener('appinstalled', function () {
      if (installBtn) installBtn.hidden = true;
      toast('홈 화면에 추가됐어요! 이제 앱처럼 열 수 있어요.');
    });

    // 서비스 워커 (오프라인 캐시)
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').catch(function () { /* file:// 등은 무시 */ });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

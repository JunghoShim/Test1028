/* =========================================================
   데일리 실전 영어 — 앱 로직
   - 홈(파트 선택) → 1주차 Day 1~7 목록 → 일차 학습 화면 (해시 라우팅)
   - 일차 학습: 할당량 체크 → 쉐도잉 트랙(1.0x/0.85x·스크립트 토글)
     → 핵심 청크 카드(예문 펼침·오디오·암기 체크) → 실전 롤플레이 Q&A
   - 학습 기록은 기기별 localStorage (daily-english-v2)
   ========================================================= */
(function () {
  'use strict';

  var DATA = window.APP_DATA;
  var mainEl = document.getElementById('main');
  var BASE_TITLE = '데일리 실전 영어 — 기초 · 일상 · 여행 · 비즈니스 4단계';
  if (!DATA || !Array.isArray(DATA.parts)) {
    mainEl.innerHTML = '<p class="noscript">학습 데이터를 불러오지 못했어요. 페이지를 새로고침해 주세요.</p>';
    return;
  }

  var KEY = 'daily-english-v2';
  var LEGACY_KEY = 'daily-english-v1';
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
  function findDay(pid, n) {
    var p = findPart(pid);
    if (!p) return null;
    for (var i = 0; i < p.days.length; i++) if (p.days[i].day === n) return p.days[i];
    return null;
  }
  function dkey(pid, n) { return pid + '-d' + n; }
  function totalDayCount() {
    return DATA.parts.reduce(function (s, p) { return s + p.days.length; }, 0);
  }

  /* ---------- 아이콘 (인라인 SVG) ---------- */
  var IC = {
    play: '<svg class="ic-play" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.2v13.6a1 1 0 0 0 1.53.85l10.4-6.8a1 1 0 0 0 0-1.7L9.53 4.35A1 1 0 0 0 8 5.2Z"/></svg>',
    pause: '<svg class="ic-pause" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4.4" height="14" rx="1.4"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.4"/></svg>',
    check: '<svg class="ic-check" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5 9.5 17 19 7"/></svg>',
    chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    bulb: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z"/></svg>',
    headphones: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="13" width="4.5" height="7" rx="2"/><rect x="17" y="13" width="4.5" height="7" rx="2"/></svg>',
    layers: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
    msg: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12Z"/></svg>',
    star: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z"/></svg>',
    list: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="m8 10 1.8 1.8L13 8.5"/><path d="M15 10.5h2"/><path d="M8 15.5h9"/></svg>',
    book: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z"/></svg>'
  };

  /* ---------- 상태 저장 (기기별 localStorage) ---------- */
  function defaultState() {
    return { theme: 'auto', checks: {}, completedAt: {}, memo: {}, drafts: {} };
  }

  function migrateLegacy() {
    var old;
    try { old = JSON.parse(localStorage.getItem(LEGACY_KEY) || 'null'); } catch (e) { old = null; }
    if (!old || typeof old !== 'object') return null;
    var st = defaultState();
    st.theme = old.theme || 'auto';
    if (old.memo && typeof old.memo === 'object') st.memo = old.memo;
    if (old.drafts && typeof old.drafts === 'object') st.drafts = old.drafts;
    // v1: daily[날짜][파트id] = [체크...] → 파트별 Day 1 체크로 합침
    if (old.daily && typeof old.daily === 'object') {
      var dates = Object.keys(old.daily).sort();
      DATA.parts.forEach(function (p) {
        var quotaLen = p.days[0].quota.length;
        var merged = [];
        var lastComplete = null, any = false;
        dates.forEach(function (date) {
          var arr = old.daily[date] && old.daily[date][p.id];
          if (!Array.isArray(arr)) return;
          var full = true;
          for (var i = 0; i < quotaLen; i++) {
            if (arr[i]) { merged[i] = true; any = true; } else { full = false; }
          }
          if (full) lastComplete = date;
        });
        if (!any) return;
        var checks = [];
        for (var j = 0; j < quotaLen; j++) checks.push(!!merged[j]);
        st.checks[dkey(p.id, 1)] = checks;
        if (lastComplete) st.completedAt[dkey(p.id, 1)] = lastComplete;
      });
    }
    return st;
  }

  var state;
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) state = Object.assign(defaultState(), JSON.parse(raw));
    else {
      state = migrateLegacy() || defaultState();
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }
  } catch (e) {
    state = defaultState();
  }
  if (!state.checks || typeof state.checks !== 'object') state.checks = {};
  if (!state.completedAt || typeof state.completedAt !== 'object') state.completedAt = {};
  if (!state.memo || typeof state.memo !== 'object') state.memo = {};
  if (!state.drafts || typeof state.drafts !== 'object') state.drafts = {};

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 저장 불가 환경은 무시 */ }
  }

  /* ---------- 학습 기록 계산 ---------- */
  function checksFor(pid, n) {
    var arr = state.checks[dkey(pid, n)];
    return Array.isArray(arr) ? arr : [];
  }
  function countChecked(pid, n) {
    var d = findDay(pid, n);
    if (!d) return 0;
    var arr = checksFor(pid, n), c = 0;
    for (var i = 0; i < d.quota.length; i++) if (arr[i]) c++;
    return c;
  }
  function dayDone(pid, n) {
    var d = findDay(pid, n);
    return !!d && countChecked(pid, n) === d.quota.length;
  }
  function setChecked(pid, n, idx, val) {
    var d = findDay(pid, n);
    if (!d) return;
    var key = dkey(pid, n);
    var arr = Array.isArray(state.checks[key]) ? state.checks[key].slice() : [];
    while (arr.length < d.quota.length) arr.push(false);
    arr[idx] = !!val;
    state.checks[key] = arr;
    var all = true;
    for (var i = 0; i < d.quota.length; i++) if (!arr[i]) all = false;
    if (all) {
      if (!state.completedAt[key]) state.completedAt[key] = TODAY;
    } else {
      delete state.completedAt[key];
    }
    save();
  }
  function partDoneCount(pid) {
    var p = findPart(pid), c = 0;
    for (var i = 0; i < p.days.length; i++) if (dayDone(pid, p.days[i].day)) c++;
    return c;
  }
  function totalDoneDays() {
    var c = 0;
    DATA.parts.forEach(function (p) { c += partDoneCount(p.id); });
    return c;
  }
  function memoCount() {
    return Object.keys(state.memo).filter(function (k) { return !!state.memo[k]; }).length;
  }
  function attendedDate(date) {
    var keys = Object.keys(state.completedAt);
    for (var i = 0; i < keys.length; i++) if (state.completedAt[keys[i]] === date) return true;
    return false;
  }
  function streakDays() {
    var n = 0, d = new Date();
    if (!attendedDate(dateKey(d))) d.setDate(d.getDate() - 1);
    while (attendedDate(dateKey(d))) {
      n++;
      d.setDate(d.getDate() - 1);
      if (n > 3660) break;
    }
    return n;
  }
  function nextDayFor(pid) {
    var p = findPart(pid);
    for (var i = 0; i < p.days.length; i++) if (!dayDone(pid, p.days[i].day)) return p.days[i].day;
    return p.days[p.days.length - 1].day;
  }

  /* ---------- 토스트 ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3000);
  }

  /* =========================================================
     화면 템플릿
     ========================================================= */
  function homeHtml() {
    var done = totalDoneDays(), total = totalDayCount();
    var cards = DATA.parts.map(function (p) {
      var pd = partDoneCount(p.id), pt = p.days.length, pct = Math.round((pd / pt) * 100);
      var next = nextDayFor(p.id);
      var cta = pd >= pt ? ('1주차 완료 · Day ' + pt + ' 복습하기') : (pd === 0 ? 'Day 1부터 시작하기' : '이어서 학습하기 · Day ' + next);
      var dots = p.days.map(function (d) {
        return '<span class="day-dot' + (dayDone(p.id, d.day) ? ' is-done' : '') + '"></span>';
      }).join('');
      return '<a class="part-card" href="#/' + p.id + '" data-part="' + p.id + '">' +
        '<div class="part-card-top"><span class="part-num">' + esc(p.num) + '</span><span class="part-en">' + esc(p.en) + '</span></div>' +
        '<h3 class="part-name">' + esc(p.name) + '</h3>' +
        '<p class="part-tag">' + esc(p.tag) + '</p>' +
        '<p class="part-desc">' + esc(p.desc) + '</p>' +
        '<div class="part-progress">' +
          '<div class="part-progress-row"><span>1주차 진행률</span><b>' + pd + '/' + pt + '일 완료</b></div>' +
          '<div class="bar-track"><i style="width:' + pct + '%"></i></div>' +
          '<div class="day-dots" aria-hidden="true">' + dots + '</div>' +
        '</div>' +
        '<span class="part-cta"><span>' + esc(cta) + '</span>' + IC.arrow + '</span>' +
        '</a>';
    }).join('');
    return '<section class="home-view">' +
      '<section class="home-hero">' +
        '<span class="eyebrow">1주차 커리큘럼 · DAY 1–7</span>' +
        '<h2>어떤 영어부터 시작할까요?</h2>' +
        '<p class="home-desc">4개 파트, 각 7일 코스(총 ' + total + '일). 파트를 고르면 1일차부터 실전 쉐도잉 · 핵심 청크 · 롤플레이로 매일 10분씩 학습해요.</p>' +
        '<div class="home-stats">' +
          '<div class="stat"><b>' + done + '/' + total + '</b><span>완료한 Day</span></div>' +
          '<div class="stat"><b>' + streakDays() + '일</b><span>연속 학습</span></div>' +
          '<div class="stat"><b>' + memoCount() + '개</b><span>암기한 청크</span></div>' +
        '</div>' +
      '</section>' +
      '<div class="sec-head home-sec-head"><span class="sec-icon">' + IC.book + '</span><div class="sec-titles"><span class="sec-kicker">PART 01 – 04</span><h3>파트 선택</h3></div><span class="sec-count">총 ' + total + '일</span></div>' +
      '<div class="part-grid">' + cards + '</div>' +
      '</section>';
  }

  function partScreenHtml(p) {
    var done = partDoneCount(p.id), total = p.days.length, pct = Math.round((done / total) * 100);
    var cards = p.days.map(function (d) {
      var cnt = countChecked(p.id, d.day), qn = d.quota.length;
      var isDone = cnt === qn;
      var status = isDone
        ? '<span class="day-status is-done">' + IC.check + ' <span>완료</span></span>'
        : (cnt > 0 ? '<span class="day-status is-progress">' + cnt + '/' + qn + ' 진행 중</span>' : '<span class="day-status">학습 전</span>');
      return '<li><a class="day-card' + (isDone ? ' is-done' : '') + '" href="#/' + p.id + '/day/' + d.day + '" data-day="' + d.day + '">' +
        '<span class="day-index"><small>DAY</small><b>' + d.day + '</b></span>' +
        '<span class="day-main">' +
          '<span class="day-title">Day ' + d.day + ' · ' + esc(d.title) + '</span>' +
          '<span class="day-key">' + esc(d.keywords) + '</span>' +
          '<span class="day-meta">쉐도잉 ' + d.shadow.lines.length + '줄 · 청크 ' + d.chunks.length + '개 · 롤플레이 ' + d.roleplays.length + '개</span>' +
        '</span>' + status + '</a></li>';
    }).join('');
    return '<section class="part-screen" data-part="' + p.id + '">' +
      '<div class="top-nav"><a class="back-btn" href="#/home">← 파트 선택으로</a><span class="top-nav-pos">1주차 · DAY 1–7</span></div>' +
      '<section class="hero">' +
        '<div class="hero-top"><span class="hero-num">PART ' + esc(p.num) + '</span><span class="hero-en">' + esc(p.en) + '</span></div>' +
        '<h2>' + esc(p.name) + '</h2>' +
        '<p class="hero-tag">' + esc(p.tag) + '</p>' +
        '<p class="hero-desc">' + esc(p.desc) + '</p>' +
        '<div class="hero-progress">' +
          '<div class="hero-progress-row"><span>1주차 진행률</span><b>' + done + '/' + total + '일 완료</b></div>' +
          '<div class="bar-track"><i style="width:' + pct + '%"></i></div>' +
        '</div>' +
      '</section>' +
      '<div class="sec-head"><span class="sec-icon">' + IC.list + '</span><div class="sec-titles"><span class="sec-kicker">WEEK 1 · DAY 1–7</span><h3>1주차 일차 목록</h3></div><span class="sec-count">' + done + '/' + total + ' 완료</span></div>' +
      '<ol class="day-list">' + cards + '</ol>' +
      '</section>';
  }

  function quotaHtml(day) {
    var items = day.quota.map(function (q, i) {
      return '<li><label class="quota-item">' +
        '<input class="js-check" type="checkbox" data-idx="' + i + '">' +
        '<span class="quota-box" aria-hidden="true">' + IC.check + '</span>' +
        '<span class="quota-txt">' + esc(q) + '</span>' +
        '</label></li>';
    }).join('');
    return '<section class="card quota-card">' +
      '<div class="quota-head">' +
        '<div><span class="eyebrow">DAY ' + day.day + ' · GOAL</span><h3 id="quota-h">오늘 이 일차의 할당량</h3></div>' +
        '<span class="quota-pct"><b class="js-day-pct">0%</b>이 일차 달성</span>' +
      '</div>' +
      '<div class="bar-track"><i class="js-day-bar"></i></div>' +
      '<ul class="quota-list">' + items + '</ul>' +
      '<div class="stats-row">' +
        '<div class="stat"><b class="js-day-rate">0%</b><span>이 일차 달성률</span></div>' +
        '<div class="stat"><b class="js-streak">0일</b><span>연속 학습</span></div>' +
        '<div class="stat"><b class="js-total-days">0/' + totalDayCount() + '</b><span>누적 완료 Day</span></div>' +
        '<div class="stat"><b class="js-memo-count">0/' + day.chunks.length + '</b><span>암기한 청크</span></div>' +
      '</div>' +
      '<div class="week-row js-week" aria-label="최근 7일 학습 현황"></div>' +
      '<p class="save-note"><b>모든 항목을 체크하면 이 일차 완료!</b> 완료한 Day는 1주차 목록과 홈 진행률에 바로 반영돼요. 기록은 이 기기의 브라우저(localStorage)에만 저장돼요.</p>' +
      '</section>';
  }

  function shadowHtml(p, day) {
    var s = day.shadow;
    var uid = dkey(p.id, day.day);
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
    return '<section class="card shadow-card">' +
      '<div class="shadow-head">' +
        '<div class="badge-line"><span class="pill-badge">' + IC.headphones + ' 실전 쉐도잉 트랙</span></div>' +
        '<h4>' + esc(s.title) + '</h4>' +
        '<p class="shadow-sub">' + esc(s.subtitle) + '</p>' +
        '<div class="speakers">' + speakers + '</div>' +
      '</div>' +
      '<div class="player">' +
        '<div class="speed-row">' +
          '<button type="button" class="play-btn js-shadow-play" data-rate="1" aria-label="1.0x 원어민 속도로 재생">' + IC.play + IC.pause + '<span class="spd">1.0x 원어민 속도</span></button>' +
          '<button type="button" class="play-btn js-shadow-play" data-rate="0.85" aria-label="0.85x 천천히 듣기로 재생">' + IC.play + IC.pause + '<span class="spd">0.85x 천천히 듣기</span></button>' +
        '</div>' +
        '<div class="player-progress">' +
          '<div class="range-wrap"><input type="range" class="shadow-range js-shadow-range" min="0" max="100" step="0.5" value="0" aria-label="쉐도잉 오디오 재생 위치"></div>' +
          '<span class="time-label js-shadow-time">0:00 / 0:00</span>' +
        '</div>' +
      '</div>' +
      '<button type="button" class="script-toggle js-script-toggle" aria-expanded="false" aria-controls="script-' + uid + '">' +
        '<span class="label">스크립트 보기</span>' + IC.chevron +
      '</button>' +
      '<ol class="script-list" id="script-' + uid + '" hidden>' + lines + '</ol>' +
      '<p class="shadow-foot">' + IC.bulb + '<span><b>이렇게 연습해요.</b> 1.0x로 전체 흐름을 잡고 → 0.85x로 한 문장씩 따라 말해 보세요. 발음은 원어민이 실제로 이어서 말할 때 들리는 소리(연음)를 한글로 옮겼어요.</span></p>' +
      '</section>';
  }

  function chunksHtml(p, day) {
    var cards = day.chunks.map(function (c, i) {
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
    return '<section>' +
      '<div class="sec-head">' +
        '<span class="sec-icon">' + IC.layers + '</span>' +
        '<div class="sec-titles"><span class="sec-kicker">CORE CHUNKS</span><h3>핵심 청크 카드</h3></div>' +
        '<span class="sec-count js-memo-badge">0/' + day.chunks.length + ' 암기</span>' +
      '</div>' +
      '<div class="chunk-grid" style="margin-top:10px">' + cards + '</div>' +
      '</section>';
  }

  function rpHtml(p, day) {
    var isBiz = p.id === 'business';
    var cards = day.roleplays.map(function (r, i) {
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
            '<p class="formula-title">' + IC.star + ' 일잘러 3단 공식 — 결론 먼저(BLUF) → 다음 액션·마감 → 대안</p>' +
            '<ol class="formula-list">' + r.formula.map(function (f, k) {
              return '<li><span class="formula-step">' + (k + 1) + '</span><span>' + esc(f) + '</span></li>';
            }).join('') + '</ol></div>' : '') +
          '<div class="tip-box"><span class="tip-icon">' + IC.bulb + '</span><div><h5>뉘앙스 팁</h5><p>' + esc(r.tip) + '</p></div></div>' +
        '</div>' +
        '</article>';
    }).join('');
    return '<section>' +
      '<div class="sec-head">' +
        '<span class="sec-icon">' + IC.msg + '</span>' +
        '<div class="sec-titles"><span class="sec-kicker">ROLE-PLAY Q&amp;A</span><h3>실전 롤플레이 Q&amp;A</h3></div>' +
        '<span class="sec-count">' + day.roleplays.length + '문제</span>' +
      '</div>' +
      '<div class="rp-list" style="margin-top:10px">' + cards + '</div>' +
      '</section>';
  }

  function dayScreenHtml(p, day) {
    var n = day.day, last = p.days.length;
    var prev = n > 1
      ? '<a class="pager-btn" href="#/' + p.id + '/day/' + (n - 1) + '">← Day ' + (n - 1) + '</a>'
      : '<span class="pager-btn is-disabled">← Day 1</span>';
    var next = n < last
      ? '<a class="pager-btn" href="#/' + p.id + '/day/' + (n + 1) + '">Day ' + (n + 1) + ' →</a>'
      : '<a class="pager-btn" href="#/' + p.id + '">1주차 목록 →</a>';
    return '<section class="day-screen" id="day-view" data-part="' + p.id + '" data-day="' + n + '">' +
      '<div class="top-nav"><a class="back-btn" href="#/' + p.id + '">← 1주차 목록으로</a><span class="top-nav-pos">DAY ' + n + ' / ' + last + '</span></div>' +
      '<section class="hero day-hero">' +
        '<div class="hero-top"><span class="hero-num">PART ' + esc(p.num) + '</span><span class="hero-en">' + esc(p.name) + ' · ' + esc(p.en) + ' · 1주차</span></div>' +
        '<h2>Day ' + n + ' · ' + esc(day.title) + '</h2>' +
        '<p class="hero-tag">' + esc(day.keywords) + '</p>' +
        '<div class="day-hero-badges"><span class="day-badge js-day-status">학습 전</span><span class="day-badge ghost">' + esc(day.shadow.title) + '</span></div>' +
      '</section>' +
      quotaHtml(day) + shadowHtml(p, day) + chunksHtml(p, day) + rpHtml(p, day) +
      '<div class="day-foot-nav">' + prev + '<a class="pager-btn center" href="#/' + p.id + '">1주차 목록</a>' + next + '</div>' +
      '</section>';
  }

  /* =========================================================
     오디오 재생
     ========================================================= */
  var player = null;
  var oneShot = null;

  function fmtTime(t) {
    t = Math.max(0, Math.floor(t || 0));
    return Math.floor(t / 60) + ':' + pad2(t % 60);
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

  function stopAllAudio() {
    if (player) {
      try { player.audio.pause(); } catch (e) {}
    }
    stopOneShot();
  }

  function initShadowPlayer(day) {
    var root = document.getElementById('day-view');
    if (!root) return;
    var audio = new Audio();
    audio.preload = 'none';
    audio.src = day.shadow.audio;

    var s = {
      audio: audio,
      btns: $$('.js-shadow-play', root),
      range: $('.js-shadow-range', root),
      timeEl: $('.js-shadow-time', root),
      rate: 1,
      duration: 0,
      dragging: false
    };
    player = s;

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

  function onShadowPlay(rate) {
    var s = player;
    if (!s) return;
    stopOneShot();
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

  function onAudioBtn(btn) {
    var src = btn.dataset.src;
    if (oneShot && oneShot.btn === btn && !oneShot.audio.paused) {
      stopOneShot();
      return;
    }
    stopOneShot();
    if (player) { try { player.audio.pause(); syncShadow(player); } catch (e) {} }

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
     라우팅: #/home · #/<part> · #/<part>/day/<n>
     ========================================================= */
  var currentRoute = { view: 'home' };

  function parseHash() {
    var h = (location.hash || '').replace(/^#\/?/, '');
    if (!h || h === 'home') return { view: 'home' };
    var seg = h.split('/').filter(Boolean).map(function (s) { try { return decodeURIComponent(s); } catch (e) { return s; } });
    if (seg[0] === 'part' && seg[1]) seg = seg.slice(1);
    var p = findPart(seg[0]);
    if (!p) return { view: 'home' };
    if (seg[1] === 'day' && seg[2]) {
      var n = parseInt(seg[2], 10);
      if (findDay(p.id, n)) return { view: 'day', pid: p.id, day: n };
    }
    if (seg.length === 2 && /^[1-7]$/.test(seg[1])) {
      return { view: 'day', pid: p.id, day: parseInt(seg[1], 10) };
    }
    return { view: 'part', pid: p.id };
  }

  function renderWeek() {
    var now = new Date();
    var html = '';
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var k = dateKey(d);
      var done = attendedDate(k);
      var today = k === TODAY;
      html += '<div class="week-day' + (done ? ' is-done' : '') + (today ? ' is-today' : '') + '" title="' + k + '">' +
        '<span class="wd">' + WD[d.getDay()] + '</span>' +
        '<span class="week-dot">' + (done ? IC.check : d.getDate()) + '</span>' +
        '</div>';
    }
    $$('.js-week').forEach(function (el) { el.innerHTML = html; });
  }

  function refreshDay() {
    var view = document.getElementById('day-view');
    if (!view || currentRoute.view !== 'day') return;
    var pid = currentRoute.pid, n = currentRoute.day;
    var day = findDay(pid, n);
    if (!day) return;
    var qn = day.quota.length, done = countChecked(pid, n);
    var pct = Math.round((done / qn) * 100);
    var isDone = done === qn;
    var arr = checksFor(pid, n);
    $$('.js-check', view).forEach(function (cb) { cb.checked = !!arr[parseInt(cb.dataset.idx, 10)]; });
    $$('.js-day-pct', view).forEach(function (el) { el.textContent = pct + '%'; });
    $$('.js-day-bar', view).forEach(function (el) { el.style.width = pct + '%'; });
    $$('.js-day-rate', view).forEach(function (el) { el.textContent = pct + '%'; });
    $$('.js-streak', view).forEach(function (el) { el.textContent = streakDays() + '일'; });
    $$('.js-total-days', view).forEach(function (el) { el.textContent = totalDoneDays() + '/' + totalDayCount(); });
    $$('.js-day-status', view).forEach(function (el) {
      el.textContent = isDone ? '완료' : (done > 0 ? '진행 중 · ' + done + '/' + qn : '학습 전');
      el.classList.toggle('is-done', isDone);
      el.classList.toggle('is-progress', !isDone && done > 0);
    });
    var mc = 0;
    day.chunks.forEach(function (c) {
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
    $$('.js-memo-count', view).forEach(function (el) { el.textContent = mc + '/' + day.chunks.length; });
    $$('.js-memo-badge', view).forEach(function (el) { el.textContent = mc + '/' + day.chunks.length + ' 암기'; });
    renderWeek();
  }

  function restoreDrafts(day) {
    day.roleplays.forEach(function (r) {
      var ta = document.getElementById('ta-' + r.id);
      if (!ta) return;
      ta.value = state.drafts[r.id] || '';
      var c = ta.closest('.rp-input-wrap').querySelector('.js-count');
      if (c) c.textContent = ta.value.trim().length + '자';
    });
  }

  function render() {
    stopAllAudio();
    player = null;
    var route = parseHash();
    currentRoute = route;
    var html;
    if (route.view === 'part') {
      var p1 = findPart(route.pid);
      html = partScreenHtml(p1);
      document.title = p1.name + ' · 1주차 Day 1–7 — 데일리 실전 영어';
    } else if (route.view === 'day') {
      var p2 = findPart(route.pid), d = findDay(route.pid, route.day);
      html = dayScreenHtml(p2, d);
      document.title = 'Day ' + d.day + ' · ' + d.title + ' — ' + p2.name + ' · 데일리 실전 영어';
    } else {
      html = homeHtml();
      document.title = BASE_TITLE;
    }
    mainEl.innerHTML = html;
    if (route.view === 'day') {
      var p3 = findPart(route.pid), d3 = findDay(route.pid, route.day);
      initShadowPlayer(d3);
      restoreDrafts(d3);
      refreshDay();
    }
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  /* ---------- 인터랙션 핸들러 ---------- */
  function onCheck(cb) {
    if (currentRoute.view !== 'day') return;
    var pid = currentRoute.pid, n = currentRoute.day;
    var day = findDay(pid, n);
    var idx = parseInt(cb.dataset.idx, 10);
    var wasDone = dayDone(pid, n);
    setChecked(pid, n, idx, cb.checked);
    refreshDay();
    if (!wasDone && dayDone(pid, n)) {
      toast('🎉 Day ' + n + ' · ' + day.title + ' 완료! 1주차 목록과 홈 진행률에 반영됐어요.');
    }
  }

  function onMemo(btn) {
    var cid = btn.dataset.chunk;
    var on = !state.memo[cid];
    if (on) state.memo[cid] = true;
    else delete state.memo[cid];
    save();
    refreshDay();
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

  function onReset() {
    var ok = window.confirm('이 기기에 저장된 학습 기록(할당량 체크·완료한 Day·암기 배지·롤플레이 답변 메모)을 모두 지울까요?');
    if (!ok) return;
    state.checks = {};
    state.completedAt = {};
    state.memo = {};
    state.drafts = {};
    save();
    render();
    toast('학습 기록을 초기화했어요.');
  }

  /* =========================================================
     초기화
     ========================================================= */
  function init() {
    applyTheme();
    render();

    document.addEventListener('click', function (e) {
      var t;
      if ((t = e.target.closest('.js-shadow-play'))) { onShadowPlay(parseFloat(t.dataset.rate)); return; }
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

    window.addEventListener('hashchange', function () { render(); });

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
        var hadController = !!navigator.serviceWorker.controller;
        navigator.serviceWorker.register('./sw.js').catch(function () { /* file:// 등은 무시 */ });
        // 새 버전 서비스 워커가 기존 방문자의 캐시를 교체하면 바로 새 화면으로 새로고침
        var reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', function () {
          if (!hadController || reloaded) return;
          reloaded = true;
          location.reload();
        });
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

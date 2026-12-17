/* 건국종합건설(주) — 인터랙션 */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 헤더 상태 ---------- */
  var header = document.getElementById("header");
  var hero = document.querySelector(".hero");
  function onScroll() {
    var solid = window.scrollY > 40;
    header.classList.toggle("is-solid", solid);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 모바일 드로어 ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var drawer = document.getElementById("drawer");
  function setDrawer(open) {
    drawer.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    drawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }
  menuBtn.addEventListener("click", function () {
    setDrawer(!drawer.classList.contains("is-open"));
  });
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setDrawer(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) setDrawer(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 940 && drawer.classList.contains("is-open")) setDrawer(false);
  });

  /* ---------- 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 숫자 카운트 ---------- */
  var counters = document.querySelectorAll("[data-count]");
  function runCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (reduceMotion) { el.textContent = target.toLocaleString("ko-KR") + (el.dataset.suffix || ""); return; }
    var start = performance.now();
    var dur = 1100;
    function tick(now) {
      var p = Math.min((now - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString("ko-KR");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { el.textContent = reduceMotion ? el.textContent : "0"; cio.observe(el); });
  }

  /* ---------- 공사실적 필터 + 더 보기 ---------- */
  var grid = document.getElementById("projectGrid");
  var filters = Array.prototype.slice.call(document.querySelectorAll(".filter"));
  var moreBtn = document.getElementById("moreBtn");
  var countEl = document.getElementById("projectCount");
  var cards = Array.prototype.slice.call(grid.querySelectorAll(".project"));
  var STEP = window.innerWidth < 700 ? 6 : 9;
  var currentCat = "all";
  var limit = STEP;

  var LABELS = {
    all: "전체", public: "공공·업무", medical: "의료",
    education: "교육", welfare: "복지·주거", commercial: "상업·산업"
  };

  function matches(card) {
    return currentCat === "all" || card.getAttribute("data-cat") === currentCat;
  }

  function render() {
    var matched = cards.filter(matches);
    matched.forEach(function (card, i) {
      var show = i < limit;
      card.classList.toggle("is-hidden", !show);
      card.style.animationDelay = show ? Math.min(i, 8) * 0.03 + "s" : "";
    });
    countEl.textContent = LABELS[currentCat] + " " + matched.length + "건";
    var rest = matched.length - limit;
    if (rest > 0) {
      moreBtn.style.display = "";
      moreBtn.textContent = "공사실적 더 보기 (" + rest + ")";
    } else {
      moreBtn.style.display = "none";
    }
  }

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      currentCat = btn.getAttribute("data-filter");
      limit = STEP;
      render();
    });
  });

  moreBtn.addEventListener("click", function () {
    limit += STEP;
    render();
  });

  render();
  window.addEventListener("resize", function () {
    var nextStep = window.innerWidth < 700 ? 6 : 9;
    if (nextStep !== STEP) { STEP = nextStep; if (limit < STEP) limit = STEP; render(); }
  });

  /* ---------- 섹션 내비 활성 표시 ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a"));
  var targets = navLinks.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);
  if ("IntersectionObserver" in window && targets.length) {
    var nio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    targets.forEach(function (t) { nio.observe(t); });
  }

  /* ---------- 견적 문의 폼 ---------- */
  var form = document.getElementById("quoteForm");
  var status = document.getElementById("formStatus");
  var copyBtn = document.getElementById("copyBtn");
  var MAIL = "dong217300@naver.com";

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function compose() {
    var lines = [
      "[건국종합건설 견적 문의]",
      "",
      "· 기관/업체명 : " + (val("org") || "-"),
      "· 담당자 : " + (val("name") || "-"),
      "· 연락처 : " + (val("phone") || "-"),
      "· 공사 종류 : " + val("type"),
      "· 현장 위치 : " + (val("site") || "-"),
      "",
      "· 문의 내용",
      (val("msg") || "-"),
      "",
      "— 홈페이지 간편 견적 문의에서 보냄"
    ];
    return lines.join("\n");
  }

  function markInvalid(id, bad) {
    var el = document.getElementById(id);
    if (!el) return;
    if (bad) { el.setAttribute("aria-invalid", "true"); el.style.borderColor = "#C0432F"; }
    else { el.removeAttribute("aria-invalid"); el.style.borderColor = ""; }
  }

  ["name", "phone"].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener("input", function () { markInvalid(id, false); if (status) status.textContent = ""; });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = false;
    if (!val("name")) { markInvalid("name", true); bad = true; }
    if (!val("phone")) { markInvalid("phone", true); bad = true; }
    if (bad) {
      status.textContent = "담당자 성함과 연락처를 입력해 주세요.";
      status.style.color = "#C0432F";
      return;
    }
    markInvalid("name", false); markInvalid("phone", false);
    var subject = "[견적 문의] " + (val("org") || val("name")) + " · " + val("type");
    var url = "mailto:" + MAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(compose());
    status.style.color = "";
    status.textContent = "메일 앱을 열었습니다. 전송 전에 내용을 확인해 주세요.";
    window.location.href = url;
  });

  copyBtn.addEventListener("click", function () {
    var text = compose();
    function done() {
      status.style.color = "";
      status.textContent = "문의 내용을 복사했습니다. 문자나 메일에 붙여넣어 보내 주세요.";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); }
      catch (err) { status.textContent = "복사가 차단되었습니다. 내용을 직접 선택해 주세요."; }
      document.body.removeChild(ta);
    }
  });

  /* ---------- 연도 ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 부드러운 앵커 이동 (헤더 높이 보정) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 940 ? 72 : 60);
      window.scrollTo({ top: top, behavior: reduceMotion ? "auto" : "smooth" });
      history.replaceState(null, "", id);
    });
  });
})();

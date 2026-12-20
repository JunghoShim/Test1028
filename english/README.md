# 데일리 실전 영어 — 4파트 영어 공부 PWA

> 기초 · 일상 · 여행 · 비즈니스 4단계 / 매일 10분, 바로 써먹는 실전 영어

- **라이브 URL**: https://junghoshim.github.io/Test1028/english/
- **배포 위치**: GitHub `JunghoShim/Test1028` 저장소의 `gh-pages` 브랜치 `english/` 폴더 (GitHub Pages, 완전 무료)
- **이 폴더가 원본(소스)** 이다. 수정 후에는 `english/` 폴더째 gh-pages에 복사·푸시한다.
- 폰에서 링크를 열고 **홈 화면에 추가**하면 앱처럼(PWA, standalone) 열린다. (iPhone: 공유 → 홈 화면에 추가 / Android: 메뉴 → 앱 설치)

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 앱 셸 (헤더 · 파트 탭 · 메인 · 푸터 · 토스트) |
| `styles.css` | 모바일 퍼스트 스타일. 라이트/다크 자동(`prefers-color-scheme`) + 헤더 버튼으로 자동→밝게→어둡게 수동 전환 |
| `data.js` | 학습 콘텐츠 전체 (`window.APP_DATA`) — `work/english-tmp/content.json`에서 생성 |
| `app.js` | 탭 전환, localStorage 학습 기록, 쉐도잉/청크/롤플레이 플레이어와 인터랙션 |
| `manifest.json` | PWA 매니페스트 (앱 이름, 아이콘 192/512/maskable, standalone, `start_url: "./"`) |
| `sw.js` | 서비스 워커 — 앱 셸 + 오디오 44개 프리캐시(`daily-english-v2`). `Range` 요청은 네트워크로 통과시켜 iOS Safari 미디어 호환 |
| `icons/` | `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-16/32/64.png` |
| `audio/` | `speech` 명령으로 만든 원어민 mp3 44개 |

## 콘텐츠 구성 (4개 파트 공통 구조)

| 파트 | 쉐도잉 대화 (2인) | 핵심 청크 | 롤플레이 Q&A |
|---|---|---|---|
| 01 기초 Foundation | 첫 만남, 5분 수다 — Emma(Aoede) · Ryan(Charon), 10줄 | 6개 (f1~f6) | 2개 (rp-f1, rp-f2) |
| 02 일상 Daily Life | 주말 약속 잡기 — Mia(Kore) · Jake(Achird), 10줄 | 6개 (d1~d6) | 2개 (rp-d1, rp-d2) |
| 03 여행 Travel | 호텔 체크인, 그리고 길 묻기 — Jenny(Kore) · Daniel(Charon), 10줄 | 6개 (t1~t6) | 2개 (rp-t1, rp-t2) |
| 04 비즈니스 Business | CET·KST 일정 조율과 회의 팔로업 — Claire(Aoede) · Ben(Achird), 12줄 | 6개 (b1~b6) | 2개 (rp-b1, rp-b2) — 일잘러 3단 공식(결론→액션→대안) |

- 모든 대사·예문·질문·모범 답변에 **연음 한글 발음 + 한국어 뜻**이 붙어 있다.
- 오디오 44개 = 쉐도잉 대화 4 + 청크 예문 24 + 롤플레이 질문 8 + 롤플레이 모범 답변 8. (모두 `speech` 명령, TTS 표기 보정: CET→"C E T", KST→"K S T", Q1→"Q one")
- 쉐도잉 길이: foundation 28.9s / daily 30.6s / travel 34.2s / business 52.8s

## 학습 기능

1. **오늘의 학습 할당량 체크리스트** — 파트별 4개 항목. 하나의 파트에서 4개를 모두 체크하면 그날 출석 인정.
   - 기기별 `localStorage` 키 `daily-english-v1` 에 날짜별 체크(`daily`), 암기 배지(`memo`), 롤플레이 답변 메모(`drafts`)를 저장.
   - 상단 통계: 오늘 달성률(전체 16항목 기준), 연속 출석일, 누적 출석일, 파트별 암기한 청크 수 + 최근 7일 출석 점.
   - 지인들이 각자 폰으로 링크를 열면 브라우저별로 기록이 따로 쌓인다. 푸터의 "학습 기록 초기화"로 지울 수 있다.
2. **실전 쉐도잉 트랙** — 2인 대화 mp3, `1.0x 원어민 속도` / `0.85x 천천히 듣기` 버튼(같은 파일의 playbackRate 전환), 재생 위치 슬라이더, `스크립트 보기/가리기` 토글(처음엔 숨김 → 펼치면 대사별 발음·뜻).
3. **핵심 청크 카드** — 청크 + 예문이 처음부터 펼쳐진 상태. 예문별 연음 발음·뜻·원어민 오디오 버튼·한 줄 팁, `암기` 배지(누르면 "암기 완료"로 저장).
4. **실전 롤플레이 Q&A** — 상대방 질문(영어·발음·뜻·질문 듣기)을 보고 답변을 직접 타이핑(초안 자동 저장, 글자 수 표시) → `모범 답변 & 뉘앙스 팁 보기` → 모범 답변(영어·발음·뜻·답변 듣기) + 뉘앙스 팁. 비즈니스 파트는 **일잘러 3단 공식**(① 결론 먼저 ② 다음 액션·마감 ③ 대안 제시) 박스가 함께 나온다.

## 수정·재배포 방법

원본 데이터는 `work/english-tmp/content.json` 하나다.

```bash
# 1) 내용을 고친 뒤 데이터/오디오 재생성 (오디오 44개 재생성 포함, 약 1분)
python3 work/english-tmp/build.py
# 2) sw.js 자산 목록 갱신 + 누락 검사
python3 work/english-tmp/finalize.py
# 3) 배포 (gh-pages 브랜치의 english/ 폴더만 교체)
cd work/english-tmp/test1028-gh && git checkout -- . && git pull origin gh-pages
cp -r /workspace/deliverables/english-study-pwa/. english/
git add english && git commit -m "데일리 실전 영어 업데이트" && git push origin gh-pages
```

- 파일을 바꿀 때는 `sw.js`의 `CACHE` 값을 올려야(`daily-english-v3` …) 기존 방문자의 캐시가 갱신된다.
- GitHub Pages 빌드 확인: `gh api repos/JunghoShim/Test1028/pages/builds/latest --jq '.status'` → `built`.
- 같은 저장소의 다른 경로(`/valuex/`, `/konkuk/`, `/foodbridge/`)는 건드리지 않는다.
- 검증 스크립트: `work/english-tmp/local_test.py`(로컬), `work/english-tmp/live_test.py`(라이브, 모바일 390×844 Playwright). 실행 시 `LD_LIBRARY_PATH=/workspace/.browserlibs/root/usr/lib/x86_64-linux-gnu` 필요.
- 검증 결과·스크린샷: `deliverables/english-study-pwa-verify/` (`local_verify.json`, `live_verify.json`, `live_390_*.png`, `browser_live_*.png`).

/* 데일리 실전 영어 — 학습 데이터 (content.json에서 생성) */
window.APP_DATA = {
 "app": {
  "name": "데일리 실전 영어",
  "subtitle": "기초 · 일상 · 여행 · 비즈니스 4단계",
  "tagline": "매일 10분, 바로 써먹는 실전 영어",
  "description": "기초 · 일상 · 여행 · 비즈니스 4단계로 매일 10분, 실전 영어를 익히는 무료 학습 웹앱"
 },
 "parts": [
  {
   "id": "foundation",
   "num": "01",
   "name": "기초",
   "en": "Foundation",
   "tag": "필수 뼈대 문장",
   "desc": "현재 · 과거 · 미래, 질문하기, 부탁하기까지 영어의 뼈대가 되는 문장을 몸에 익혀요.",
   "quota": [
    "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
    "핵심 청크 6개 예문 소리 내어 읽기",
    "롤플레이 2개에 직접 영어로 답 써 보기",
    "오늘 배운 뼈대 문장 1개로 내 문장 만들기"
   ],
   "shadow": {
    "id": "shadow-foundation",
    "title": "첫 만남, 5분 수다",
    "subtitle": "새로 만난 친구와의 스몰토크 — 현재 · 과거 · 미래 · 질문 · 부탁",
    "audio": "audio/shadow-foundation.mp3",
    "speakers": [
     {
      "name": "Emma",
      "voice": "Aoede",
      "desc": "여성 · 밝고 가벼운 목소리"
     },
     {
      "name": "Ryan",
      "voice": "Charon",
      "desc": "남성 · 차분한 목소리"
     }
    ],
    "lines": [
     {
      "spk": "Emma",
      "en": "Hi Ryan! How are you today?",
      "ko": "하이 라이언! 하우 아 유 투데이?",
      "mean": "안녕 라이언! 오늘 기분 어때?"
     },
     {
      "spk": "Ryan",
      "en": "I'm good, thanks. I started a new job this week.",
      "ko": "아임 굿, 땡스. 아이 스타리드 어 뉴 잡 디스 위크.",
      "mean": "잘 지내, 고마워. 이번 주에 새 일을 시작했어."
     },
     {
      "spk": "Emma",
      "en": "Oh, nice! What do you do?",
      "ko": "오, 나이스! 왓 두 유 두?",
      "mean": "오, 좋네! 무슨 일 해?"
     },
     {
      "spk": "Ryan",
      "en": "I work at a small design studio. I'm learning English in the evening.",
      "ko": "아이 워캣 어 스몰 디자인 스튜디오. 아임 러닝 잉글리시 인 디 이브닝.",
      "mean": "작은 디자인 스튜디오에서 일해. 저녁에는 영어를 배우고 있어."
     },
     {
      "spk": "Emma",
      "en": "That's great. Do you have time tomorrow? We're going to a cafe.",
      "ko": "댓츠 그레잇. 두 유 해브 타임 투마로우? 위어 고잉투 어 캐페.",
      "mean": "멋지다. 내일 시간 있어? 우리 카페에 갈 거야."
     },
     {
      "spk": "Ryan",
      "en": "Tomorrow? Sorry, I can't. I have a meeting in the morning.",
      "ko": "투마로우? 쏘리, 아이 캔트. 아이 해버 미팅 인 더 모닝.",
      "mean": "내일? 미안, 못 가. 아침에 회의가 있어."
     },
     {
      "spk": "Emma",
      "en": "No problem. Could you send me a message tonight?",
      "ko": "노 프라블럼. 쿠쥬 센 미 어 메시지 투나잇?",
      "mean": "괜찮아. 오늘 밤에 나한테 메시지 보내 줄 수 있어?"
     },
     {
      "spk": "Ryan",
      "en": "Sure, I will. What's your phone number?",
      "ko": "슈어, 아이 윌. 왓처 폰 넘버?",
      "mean": "물론이지. 네 전화번호 뭐야?"
     },
     {
      "spk": "Emma",
      "en": "It's on my card. Let's meet on Saturday.",
      "ko": "잇츠 온 마이 카드. 레츠 미턴 새터데이.",
      "mean": "내 명함에 있어. 토요일에 만나자."
     },
     {
      "spk": "Ryan",
      "en": "Sounds good! I'll text you.",
      "ko": "사운즈 굿! 아일 텍스츄.",
      "mean": "좋아! 문자할게."
     }
    ]
   },
   "chunks": [
    {
     "id": "f1",
     "chunk": "I'm learning ~",
     "chunkKo": "~을 배우고 있어요",
     "example": "I'm learning English these days.",
     "exampleKo": "아임 러닝 잉글리시 디즈 데이즈.",
     "exampleMean": "요즘 영어를 배우고 있어요.",
     "tip": "지금 하고 있는 일은 be동사 + -ing로 말해요.",
     "audio": "audio/chunk-f1.mp3"
    },
    {
     "id": "f2",
     "chunk": "I started ~ last week.",
     "chunkKo": "지난주에 ~을 시작했어요",
     "example": "I started a new job last week.",
     "exampleKo": "아이 스타리드 어 뉴 잡 래스 위크.",
     "exampleMean": "지난주에 새 일을 시작했어요.",
     "tip": "이미 끝난 과거 일은 동사 뒤에 -ed. start → started.",
     "audio": "audio/chunk-f2.mp3"
    },
    {
     "id": "f3",
     "chunk": "I'm going to ~ tomorrow.",
     "chunkKo": "내일 ~할 거예요",
     "example": "I'm going to call you tomorrow.",
     "exampleKo": "아임 고나 콜 유 투마로우.",
     "exampleMean": "내일 전화드릴게요.",
     "tip": "going to는 빠른 말에서 '고나'처럼 들려요.",
     "audio": "audio/chunk-f3.mp3"
    },
    {
     "id": "f4",
     "chunk": "Could you ~?",
     "chunkKo": "~해 주시겠어요?",
     "example": "Could you say that again?",
     "exampleKo": "쿠쥬 세이 댓 어겐?",
     "exampleMean": "다시 한번 말씀해 주시겠어요?",
     "tip": "Can you보다 한 단계 더 정중한 부탁 표현이에요.",
     "audio": "audio/chunk-f4.mp3"
    },
    {
     "id": "f5",
     "chunk": "Do you have ~?",
     "chunkKo": "~ 있으세요?",
     "example": "Do you have a minute?",
     "exampleKo": "두 유 해버 미닛?",
     "exampleMean": "잠깐 시간 있으세요?",
     "tip": "have a는 '해버'로 이어져 들려요.",
     "audio": "audio/chunk-f5.mp3"
    },
    {
     "id": "f6",
     "chunk": "What do you do?",
     "chunkKo": "무슨 일을 하세요?",
     "example": "Nice to meet you. What do you do?",
     "exampleKo": "나이스 투 미츄. 왓 두 유 두?",
     "exampleMean": "만나서 반가워요. 무슨 일을 하세요?",
     "tip": "직업을 물을 때 가장 흔한 질문이에요. 'What do you do for work?'도 같아요.",
     "audio": "audio/chunk-f6.mp3"
    }
   ],
   "roleplays": [
    {
     "id": "rp-f1",
     "situation": "새로 만난 사람과 첫인사",
     "q": "Hi! I'm Alex. What's your name?",
     "qKo": "하이! 아임 알렉스. 왓츠 유어 네임?",
     "qMean": "안녕하세요! 저는 알렉스예요. 이름이 뭐예요?",
     "qAudio": "audio/rp-f1-q.mp3",
     "a": "Hi Alex, I'm Sujin. Nice to meet you!",
     "aKo": "하이 알렉스, 아임 수진. 나이스 투 미츄!",
     "aMean": "안녕 알렉스, 나는 수진이야. 만나서 반가워!",
     "aAudio": "audio/rp-f1-a.mp3",
     "tip": "이름 다음에 'Nice to meet you.'를 바로 붙이면 대화가 자연스럽게 이어져요. 'My name is ~'보다 'I'm ~'이 회화에서 더 흔해요."
    },
    {
     "id": "rp-f2",
     "situation": "친구에게 도움 부탁하기",
     "q": "Hey, you look busy. Do you need any help?",
     "qKo": "헤이, 유 룩 비지. 두 유 니드 애니 헬프?",
     "qMean": "어이, 바빠 보이네. 뭐 도와줄 거 있어?",
     "qAudio": "audio/rp-f2-q.mp3",
     "a": "Yes, please. Could you help me with this box?",
     "aKo": "예스, 플리즈. 쿠쥬 헬프 미 위드 디스 박스?",
     "aMean": "응, 그래 줘. 이 상자 좀 도와줄 수 있어?",
     "aAudio": "audio/rp-f2-a.mp3",
     "tip": "'Could you help me with + 물건' 형태로 통째로 외워 두면 바로 써먹을 수 있어요. 'Yes, please.'로 시작하면 부탁이 훨씬 부드러워져요."
    }
   ]
  },
  {
   "id": "daily",
   "num": "02",
   "name": "일상",
   "en": "Daily Life",
   "tag": "약속 · 카페·식당 · 스몰토크 · 감정",
   "desc": "약속을 잡고, 카페에서 주문하고, 근황과 감정을 나누는 매일 쓰는 표현을 익혀요.",
   "quota": [
    "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
    "핵심 청크 6개 예문 소리 내어 읽기",
    "롤플레이 2개에 직접 영어로 답 써 보기",
    "친구에게 'How have you been?'으로 안부 묻기"
   ],
   "shadow": {
    "id": "shadow-daily",
    "title": "주말 약속 잡기",
    "subtitle": "오랜만에 만난 친구와 수다 — 약속 · 카페 · 근황 · 감정",
    "audio": "audio/shadow-daily.mp3",
    "speakers": [
     {
      "name": "Mia",
      "voice": "Kore",
      "desc": "여성 · 단단하고 또렷한 목소리"
     },
     {
      "name": "Jake",
      "voice": "Achird",
      "desc": "남성 · 친근한 목소리"
     }
    ],
    "lines": [
     {
      "spk": "Mia",
      "en": "Hey Jake! It's been a while. How have you been?",
      "ko": "헤이 제이크! 잇스 빈 어 와일. 하우 해브 유 빈?",
      "mean": "어이 제이크! 오랜만이야. 그동안 어떻게 지냈어?"
     },
     {
      "spk": "Jake",
      "en": "Pretty good, thanks. I've been really busy with work lately.",
      "ko": "프리티 굿, 땡스. 아입 빈 리얼리 비지 위드 웍 레이틀리.",
      "mean": "꽤 괜찮아, 고마워. 요즘 일 때문에 정말 바빴어."
     },
     {
      "spk": "Mia",
      "en": "Same here. Do you want to grab a coffee this weekend?",
      "ko": "세임 히어. 두 유 원투 그래버 커피 디스 위켄드?",
      "mean": "나도 그래. 이번 주말에 커피 한잔할래?"
     },
     {
      "spk": "Jake",
      "en": "Sure! How about Saturday afternoon?",
      "ko": "슈어! 하우 어바웃 새터데이 애프터눈?",
      "mean": "좋지! 토요일 오후 어때?"
     },
     {
      "spk": "Mia",
      "en": "Saturday works for me. Where should we meet?",
      "ko": "새터데이 웍스 펄 미. 웨어 슈드 위 밋?",
      "mean": "토요일 좋아. 어디서 만날까?"
     },
     {
      "spk": "Jake",
      "en": "There's a nice cafe near the station. The latte is amazing.",
      "ko": "데어저 나이스 캐페 니어 더 스테이션. 더 라테이즈 어메이징.",
      "mean": "역 근처에 좋은 카페가 있어. 라테가 정말 맛있어."
     },
     {
      "spk": "Mia",
      "en": "Sounds great. By the way, how do you feel about your new job?",
      "ko": "사운즈 그레잇. 바이 더 웨이, 하우 두 유 필 어바웃 유어 뉴 잡?",
      "mean": "좋아. 그나저나 새 회사는 어떻게 느껴져?"
     },
     {
      "spk": "Jake",
      "en": "Honestly, I'm a little stressed, but I'm excited too.",
      "ko": "아너슬리, 아임 어 리를 스트레스드, 벗 아임 익사이티드 투.",
      "mean": "솔직히 좀 스트레스받지만, 설레기도 해."
     },
     {
      "spk": "Mia",
      "en": "I get that. Let's talk about it on Saturday. My treat!",
      "ko": "아이 겟 댓. 레츠 토카바우릿 온 새터데이. 마이 트릿!",
      "mean": "그럴 만해. 토요일에 이야기하자. 내가 살게!"
     },
     {
      "spk": "Jake",
      "en": "You're the best! See you then.",
      "ko": "유어 더 베스트! 시 유 덴.",
      "mean": "네가 최고야! 그때 봐."
     }
    ]
   },
   "chunks": [
    {
     "id": "d1",
     "chunk": "How have you been?",
     "chunkKo": "그동안 어떻게 지냈어요?",
     "example": "Hey, it's been a while. How have you been?",
     "exampleKo": "헤이, 잇스 빈 어 와일. 하우 해브 유 빈?",
     "exampleMean": "어이, 오랜만이야. 그동안 어떻게 지냈어?",
     "tip": "오랜만에 만난 사람에게 첫마디로 쓰는 인사말이에요.",
     "audio": "audio/chunk-d1.mp3"
    },
    {
     "id": "d2",
     "chunk": "Do you want to grab a coffee?",
     "chunkKo": "커피 한잔할래요?",
     "example": "Do you want to grab a coffee after work?",
     "exampleKo": "두 유 원투 그래버 커피 애프터 웍?",
     "exampleMean": "퇴근하고 커피 한잔할래요?",
     "tip": "want to는 '원투'. grab은 '빠르게 한잔하다'는 가벼운 느낌이에요.",
     "audio": "audio/chunk-d2.mp3"
    },
    {
     "id": "d3",
     "chunk": "How about Saturday afternoon?",
     "chunkKo": "토요일 오후 어때요?",
     "example": "I'm free this weekend. How about Saturday afternoon?",
     "exampleKo": "아임 프리 디스 위켄드. 하우 어바웃 새터데이 애프터눈?",
     "exampleMean": "이번 주말에 시간 돼. 토요일 오후 어때요?",
     "tip": "How about + 시간/장소?로 가볍게 제안해요.",
     "audio": "audio/chunk-d3.mp3"
    },
    {
     "id": "d4",
     "chunk": "It's on me.",
     "chunkKo": "내가 살게요.",
     "example": "Don't worry about the bill. It's on me.",
     "exampleKo": "돈트 워리 어바웃 더 빌. 잇츠 온 미.",
     "exampleMean": "계산 걱정 마. 내가 낼게.",
     "tip": "'My treat!'도 같은 뜻이에요. 가볍게 한턱 쏠 때 쓰는 표현.",
     "audio": "audio/chunk-d4.mp3"
    },
    {
     "id": "d5",
     "chunk": "I'm a little ~",
     "chunkKo": "나 좀 ~해",
     "example": "I'm a little nervous, but I'm excited.",
     "exampleKo": "아임 어 리를 너버스, 벗 아임 익사이티드.",
     "exampleMean": "좀 긴장되지만 설레요.",
     "tip": "감정을 부드럽게 말할 때 a little을 넣으면 자연스러워요.",
     "audio": "audio/chunk-d5.mp3"
    },
    {
     "id": "d6",
     "chunk": "I've been busy with ~",
     "chunkKo": "요즘 ~ 때문에 바빴어요",
     "example": "I've been really busy with work lately.",
     "exampleKo": "아입 빈 리얼리 비지 위드 웍 레이틀리.",
     "exampleMean": "요즘 일 때문에 정말 바빴어요.",
     "tip": "과거부터 지금까지 이어진 일은 have been + -ing/형용사로 말해요.",
     "audio": "audio/chunk-d6.mp3"
    }
   ],
   "roleplays": [
    {
     "id": "rp-d1",
     "situation": "친구와 주말 약속 잡기",
     "q": "Are you free this Saturday?",
     "qKo": "아 유 프리 디스 새터데이?",
     "qMean": "이번 토요일 시간 있어?",
     "qAudio": "audio/rp-d1-q.mp3",
     "a": "Yes, I'm free. How about meeting at two?",
     "aKo": "예스, 아임 프리. 하우 어바웃 미팅 앳 투?",
     "aMean": "응, 시간 있어. 2시에 만나는 거 어때?",
     "aAudio": "audio/rp-d1-a.mp3",
     "tip": "제안할 때는 'How about + -ing?'가 가장 부드러워요. 'Does two o'clock work for you?'를 덧붙이면 더 배려한 느낌이 들어요."
    },
    {
     "id": "rp-d2",
     "situation": "카페에서 주문하기",
     "q": "Hi, what can I get for you?",
     "qKo": "하이, 왓 캔 아이 겟 펄 유?",
     "qMean": "안녕하세요, 뭐 드릴까요?",
     "qAudio": "audio/rp-d2-q.mp3",
     "a": "I'll have an iced americano, please.",
     "aKo": "아일 해브 언 아이스더메리카노, 플리즈.",
     "aMean": "아이스 아메리카노 한 잔 주세요.",
     "aAudio": "audio/rp-d2-a.mp3",
     "tip": "주문은 'I'll have ~, please.' 또는 'Can I get ~?'가 정석이에요. 사이즈를 붙이면 'I'll have a large iced americano, please.'"
    }
   ]
  },
  {
   "id": "travel",
   "num": "03",
   "name": "여행",
   "en": "Travel",
   "tag": "공항·입국 · 호텔 · 식당 · 길 묻기",
   "desc": "공항에서 호텔, 식당, 길 찾기까지 여행지에서 바로 쓰는 문장을 익혀요.",
   "quota": [
    "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
    "핵심 청크 6개 예문 소리 내어 읽기",
    "롤플레이 2개에 직접 영어로 답 써 보기",
    "숙소·식당·길에서 쓸 문장 3개 골라 입으로 말하기"
   ],
   "shadow": {
    "id": "shadow-travel",
    "title": "호텔 체크인, 그리고 길 묻기",
    "subtitle": "호텔 프런트에서 — 체크인 · 요청 · 식당 추천 · 길 안내",
    "audio": "audio/shadow-travel.mp3",
    "speakers": [
     {
      "name": "Jenny",
      "voice": "Kore",
      "desc": "여성 · 단단하고 또렷한 목소리"
     },
     {
      "name": "Daniel",
      "voice": "Charon",
      "desc": "남성 · 차분한 목소리"
     }
    ],
    "lines": [
     {
      "spk": "Daniel",
      "en": "Good evening! Welcome to the Harbor Hotel. How can I help you?",
      "ko": "굿 이브닝! 웰컴 투 더 하버 호텔. 하우 캐나이 헬프 유?",
      "mean": "안녕하세요! 하버 호텔에 오신 걸 환영합니다. 무엇을 도와드릴까요?"
     },
     {
      "spk": "Jenny",
      "en": "Hi, I have a reservation under the name Kim. I'd like to check in.",
      "ko": "하이, 아이 해버 레저베이션 언더 더 네임 킴. 아드 라이크 투 체크 인.",
      "mean": "안녕하세요, 김이라는 이름으로 예약했어요. 체크인하고 싶습니다."
     },
     {
      "spk": "Daniel",
      "en": "Welcome, Ms. Kim. May I see your passport, please?",
      "ko": "웰컴, 미즈 킴. 메이 아이 시 유어 패스포트, 플리즈?",
      "mean": "환영합니다, 김 선생님. 여권 좀 보여 주시겠어요?"
     },
     {
      "spk": "Jenny",
      "en": "Here you are. Is breakfast included?",
      "ko": "히어 유 아. 이즈 브렉퍼스트 인클루디드?",
      "mean": "여기 있습니다. 조식도 포함인가요?"
     },
     {
      "spk": "Daniel",
      "en": "Yes, it's from seven to ten on the second floor. Here's your key card.",
      "ko": "예스, 잇스 프럼 세븐 투 텐 온 더 세컨드 플로어. 히어즈 유어 키 카드.",
      "mean": "네, 2층에서 7시부터 10시까지입니다. 여기 키 카드 있습니다."
     },
     {
      "spk": "Jenny",
      "en": "Great. Also, could you recommend a good restaurant nearby?",
      "ko": "그레잇. 올소, 쿠쥬 레커멘더 굿 레스토랑 니어바이?",
      "mean": "좋아요. 그리고 근처에 괜찮은 식당 좀 추천해 주시겠어요?"
     },
     {
      "spk": "Daniel",
      "en": "Sure. There's a great seafood place just around the corner.",
      "ko": "슈어. 데어저 그레잇 씨푸드 플레이스 저스트 어라운드 더 코너.",
      "mean": "물론이죠. 모퉁이만 돌면 훌륭한 해산물 집이 있어요."
     },
     {
      "spk": "Jenny",
      "en": "Perfect. And how do I get to the subway station from here?",
      "ko": "퍼펙트. 앤 하우 두 아이 겟투 더 서브웨이 스테이션 프럼 히어?",
      "mean": "완벽해요. 여기서 지하철역까지는 어떻게 가요?"
     },
     {
      "spk": "Daniel",
      "en": "Just go out the front door and turn left. It's about five minutes on foot.",
      "ko": "저스트 고 아웃 더 프런트 도어 앤 턴 레프트. 잇츠 어바웃 파이브 미닛슨 풋.",
      "mean": "정문으로 나가서 왼쪽으로 도세요. 걸어서 5분쯤 걸려요."
     },
     {
      "spk": "Jenny",
      "en": "Thank you so much. You've been very helpful.",
      "ko": "땡큐 쏘 머치. 유브 빈 베리 헬프풀.",
      "mean": "정말 감사합니다. 많은 도움이 됐어요."
     }
    ]
   },
   "chunks": [
    {
     "id": "t1",
     "chunk": "I have a reservation under ~",
     "chunkKo": "~ 이름으로 예약했어요",
     "example": "Hi, I have a reservation under the name Kim.",
     "exampleKo": "하이, 아이 해버 레저베이션 언더 더 네임 킴.",
     "exampleMean": "안녕하세요, 김이라는 이름으로 예약했어요.",
     "tip": "호텔·식당 체크인에서 이름만 바꿔 말하면 돼요.",
     "audio": "audio/chunk-t1.mp3"
    },
    {
     "id": "t2",
     "chunk": "Could you recommend a good ~?",
     "chunkKo": "괜찮은 ~ 추천해 주시겠어요?",
     "example": "Could you recommend a good local restaurant?",
     "exampleKo": "쿠쥬 레커멘더 굿 로컬 레스토랑?",
     "exampleMean": "현지에서 괜찮은 식당 좀 추천해 주시겠어요?",
     "tip": "recommend a는 '레커멘더'로 이어져 들려요.",
     "audio": "audio/chunk-t2.mp3"
    },
    {
     "id": "t3",
     "chunk": "How do I get to ~?",
     "chunkKo": "~에는 어떻게 가요?",
     "example": "Excuse me, how do I get to the airport?",
     "exampleKo": "엑스큐즈 미, 하우 두 아이 겟투 디 에어포트?",
     "exampleMean": "실례합니다, 공항에는 어떻게 가요?",
     "tip": "get to는 '겟투'. 길을 물을 때 첫 문장으로 좋아요.",
     "audio": "audio/chunk-t3.mp3"
    },
    {
     "id": "t4",
     "chunk": "Is ~ included?",
     "chunkKo": "~도 포함인가요?",
     "example": "Is breakfast included in the price?",
     "exampleKo": "이즈 브렉퍼스트 인클루디드 인 더 프라이스?",
     "exampleMean": "가격에 조식도 포함인가요?",
     "tip": "호텔·투어에서 추가 요금 여부를 확인할 때 써요.",
     "audio": "audio/chunk-t4.mp3"
    },
    {
     "id": "t5",
     "chunk": "Could I get the check, please?",
     "chunkKo": "계산서 주시겠어요?",
     "example": "Everything was delicious. Could I get the check, please?",
     "exampleKo": "에브리씽 워즈 딜리셔스. 쿠다이 겟 더 체크, 플리즈?",
     "exampleMean": "다 맛있었어요. 계산서 주시겠어요?",
     "tip": "미국은 check, 영국은 bill이에요. 'Can I pay by card?'도 함께 외워 두세요.",
     "audio": "audio/chunk-t5.mp3"
    },
    {
     "id": "t6",
     "chunk": "Where can I find ~?",
     "chunkKo": "~은 어디에 있나요?",
     "example": "Where can I find the baggage claim?",
     "exampleKo": "웨어 캔 아이 파인드 더 배기지 클레임?",
     "exampleMean": "수하물 찾는 곳은 어디에 있나요?",
     "tip": "공항·역에서 무엇이든 위치를 물을 때 바로 쓸 수 있어요.",
     "audio": "audio/chunk-t6.mp3"
    }
   ],
   "roleplays": [
    {
     "id": "rp-t1",
     "situation": "호텔 체크인 — 늦은 체크아웃 요청",
     "q": "How many nights are you staying?",
     "qKo": "하우 매니 나잇츠 아 유 스테잉?",
     "qMean": "며칠 묵으실 건가요?",
     "qAudio": "audio/rp-t1-q.mp3",
     "a": "Three nights. I'd like a late checkout on Sunday, if possible.",
     "aKo": "쓰리 나잇츠. 아드 라이크 어 레잇 체크아웃 온 선데이, 이프 파서블.",
     "aMean": "3박이에요. 가능하면 일요일에 늦게 체크아웃하고 싶어요.",
     "aAudio": "audio/rp-t1-a.mp3",
     "tip": "'I'd like + 명사, if possible.'는 호텔에서 어떤 요청이든 부드럽게 만들어 줘요. 'Is late checkout available?'도 좋아요."
    },
    {
     "id": "rp-t2",
     "situation": "식당에서 계산하기",
     "q": "Is everything okay with your meal?",
     "qKo": "이즈 에브리씽 오케이 위드 유어 밀?",
     "qMean": "음식은 괜찮으신가요?",
     "qAudio": "audio/rp-t2-q.mp3",
     "a": "Yes, it's delicious. Could I get the check, please? Can I pay by card?",
     "aKo": "예스, 잇츠 딜리셔스. 쿠다이 겟 더 체크, 플리즈? 캔 아이 페이 바이 카드?",
     "aMean": "네, 맛있어요. 계산서 주시겠어요? 카드로 계산할 수 있나요?",
     "aAudio": "audio/rp-t2-a.mp3",
     "tip": "칭찬 한마디('It's delicious.') 뒤에 계산 부탁을 붙이면 자연스러워요. check(미국) = bill(영국)."
    }
   ]
  },
  {
   "id": "business",
   "num": "04",
   "name": "비즈니스",
   "en": "Business",
   "tag": "일정 조율(CET/KST) · 회의록 · BLUF 보고",
   "desc": "타임존을 넘나드는 일정 조율부터 팔로업, 결론 먼저 보고(BLUF)까지 일잘러의 문장을 익혀요.",
   "quota": [
    "쉐도잉 트랙을 1.0x로 3번 듣고, 0.85x로 따라 말하기",
    "핵심 청크 6개 예문 소리 내어 읽기",
    "롤플레이 2개에 '결론 → 액션 → 대안' 3단 공식으로 답 써 보기",
    "CET ↔ KST 시간 변환을 말로 직접 계산해 보기"
   ],
   "shadow": {
    "id": "shadow-business",
    "title": "CET·KST 일정 조율과 회의 팔로업",
    "subtitle": "베를린-서울 동료의 통화 — 타임존 · 안건 · BLUF 보고 · 회의록",
    "audio": "audio/shadow-business.mp3",
    "speakers": [
     {
      "name": "Claire",
      "voice": "Aoede",
      "desc": "여성 · 밝고 가벼운 목소리"
     },
     {
      "name": "Ben",
      "voice": "Achird",
      "desc": "남성 · 친근한 목소리"
     }
    ],
    "lines": [
     {
      "spk": "Claire",
      "en": "Hi Ben, do you have a minute to align on the Q1 launch?",
      "ko": "하이 벤, 두 유 해버 미닛 투 어라인 온 더 큐원 론치?",
      "mean": "안녕 벤, Q1 런치 건으로 잠깐 얘기할 시간 있어요?"
     },
     {
      "spk": "Ben",
      "en": "Sure, Claire. Just to confirm, CET is eight hours behind KST, right?",
      "ko": "슈어, 클레어. 저스트 투 컌펌, 씨이티 이즈 에이트 아워즈 비하인드 케이에스티, 라이트?",
      "mean": "그럼요, 클레어. 확인차 말씀드리면, CET가 KST보다 8시간 느린 거 맞죠?"
     },
     {
      "spk": "Claire",
      "en": "That's right. So 10 a.m. my time is 6 p.m. your time. Is that too late for you?",
      "ko": "댓츠 라이트. 쏘 텐 에이엠 마이 타임 이즈 식스 피엠 유어 타임. 이즈 댓 투 레이트 펄 유?",
      "mean": "맞아요. 그래서 제 시간 오전 10시가 거기는 오후 6시예요. 너무 늦지 않아요?"
     },
     {
      "spk": "Ben",
      "en": "Six would be fine on Tuesday, but I have a call at six thirty. Could we push it to seven?",
      "ko": "식스 우드 비 파인 온 튜즈데이, 벗 아이 해버 콜 앳 식스 써리. 쿠드 위 푸싯 투 세븐?",
      "mean": "화요일 6시면 괜찮은데, 6시 반에 통화가 있어요. 7시로 미룰 수 있을까요?"
     },
     {
      "spk": "Claire",
      "en": "Seven your time works for me. That's 11 a.m. here. Let's do it.",
      "ko": "세븐 유어 타임 웍스 펄 미. 댓츠 일레븐 에이엠 히어. 레츠 두 잇.",
      "mean": "거기 7시면 저도 괜찮아요. 여기는 오전 11시네요. 그렇게 하죠."
     },
     {
      "spk": "Ben",
      "en": "Great. I'll send a calendar invite with the agenda. Please review the draft before then.",
      "ko": "그레잇. 아일 센더 캘린더 인바이트 위드 디 어젠다. 플리즈 리뷰 더 드래프트 비포 덴.",
      "mean": "좋아요. 안건을 넣어 캘린더 초대를 보낼게요. 그 전에 초안을 검토해 주세요."
     },
     {
      "spk": "Claire",
      "en": "Will do. What's the main goal of the meeting? Just to align on the timeline?",
      "ko": "윌 두. 왓츠 더 메인 고럴브 더 미팅? 저스트 투 어라인 온 더 타임라인?",
      "mean": "그럴게요. 회의의 핵심 목표가 뭐예요? 일정만 맞추는 건가요?"
     },
     {
      "spk": "Ben",
      "en": "Yes. I'll give a quick update first. Bottom line, we're on track for the March launch. Then I'd like to agree on the next steps and owners.",
      "ko": "예스. 아일 기버 퀵 업데이트 펄스트. 바텀 라인, 위어 온 트랙 펄 더 마치 론치. 덴 아드 라이크 투 어그리 온 더 넥스트 스텝스 앤 오너스.",
      "mean": "네. 먼저 짧게 현황을 공유할게요. 결론부터 말하면 3월 출시는 순조로워요. 그다음 다음 단계와 담당자를 정하고 싶어요."
     },
     {
      "spk": "Claire",
      "en": "Sounds good. If the budget isn't approved by Friday, should we have a backup plan?",
      "ko": "사운즈 굿. 이프 더 버짓 이즌트 어프루브드 바이 프라이데이, 슈드 위 해버 백업 플랜?",
      "mean": "좋아요. 금요일까지 예산이 승인되지 않으면, 예비 계획도 세워 둬야 할까요?"
     },
     {
      "spk": "Ben",
      "en": "Good point. Let's include Plan B in the deck so we have an alternative ready.",
      "ko": "굿 포인트. 레츠 인클루드 플랜 비 인 더 덱 쏘 위 해버 얼터너티브 레디.",
      "mean": "좋은 지적이에요. 대안을 준비해 둘 수 있게 발표 자료에 플랜 B도 넣죠."
     },
     {
      "spk": "Claire",
      "en": "Perfect. Can you send me the minutes after the meeting?",
      "ko": "퍼펙트. 캔 유 센미 더 미닛츠 애프터 더 미팅?",
      "mean": "좋아요. 회의 후에 회의록 보내 줄 수 있어요?"
     },
     {
      "spk": "Ben",
      "en": "Of course. I'll summarize the decisions and action items within an hour.",
      "ko": "오브 코스. 아일 썸머라이즈 더 디시전스 앤 액션 아이템스 위씬 언 아워.",
      "mean": "당연하죠. 한 시간 안에 결정 사항과 실행 항목을 요약해서 보낼게요."
     }
    ]
   },
   "chunks": [
    {
     "id": "b1",
     "chunk": "Just to confirm, ~",
     "chunkKo": "확인차 말씀드리면, ~",
     "example": "Just to confirm, CET is eight hours behind KST, right?",
     "exampleKo": "저스트 투 컌펌, 씨이티 이즈 에이트 아워즈 비하인드 케이에스티, 라이트?",
     "exampleMean": "확인차 말씀드리면, CET가 KST보다 8시간 느린 거 맞죠?",
     "tip": "CET(중부유럽시간)는 겨울 기준 KST보다 8시간 느려요. 회의 전 시간 확인은 필수!",
     "audio": "audio/chunk-b1.mp3"
    },
    {
     "id": "b2",
     "chunk": "Could we push it to ~?",
     "chunkKo": "~로 미룰 수 있을까요?",
     "example": "Could we push it to three p.m. KST?",
     "exampleKo": "쿠드 위 푸싯 투 쓰리 피엠 케이에스티?",
     "exampleMean": "한국 시간 오후 3시로 미룰 수 있을까요?",
     "tip": "push it to + 시간. 일정을 조율할 때 부드럽게 대안을 요청해요.",
     "audio": "audio/chunk-b2.mp3"
    },
    {
     "id": "b3",
     "chunk": "I'll send a calendar invite.",
     "chunkKo": "캘린더 초대를 보낼게요.",
     "example": "I'll send a calendar invite with the agenda by noon.",
     "exampleKo": "아일 센더 캘린더 인바이트 위드 디 어젠다 바이 눈.",
     "exampleMean": "정오까지 안건을 담아 캘린더 초대를 보낼게요.",
     "tip": "약속이 정해지면 바로 '누가 · 무엇을 · 언제까지'를 말해요.",
     "audio": "audio/chunk-b3.mp3"
    },
    {
     "id": "b4",
     "chunk": "Bottom line, ~",
     "chunkKo": "결론부터 말하면, ~",
     "example": "Bottom line, we're on track for the March launch.",
     "exampleKo": "바텀 라인, 위어 온 트랙 펄 더 마치 론치.",
     "exampleMean": "결론부터 말하면, 3월 출시는 순조롭습니다.",
     "tip": "BLUF(Bottom Line Up Front) — 보고의 첫 문장은 항상 결론이에요.",
     "audio": "audio/chunk-b4.mp3"
    },
    {
     "id": "b5",
     "chunk": "I'll follow up with ~ by ~",
     "chunkKo": "~까지 ~에게 팔로업할게요",
     "example": "I'll follow up with the vendor by Friday.",
     "exampleKo": "아일 팔로 업 위드 더 벤더 바이 프라이데이.",
     "exampleMean": "금요일까지 업체에 팔로업할게요.",
     "tip": "follow up with + 사람 + by + 마감시간. 다음 액션을 분명하게!",
     "audio": "audio/chunk-b5.mp3"
    },
    {
     "id": "b6",
     "chunk": "If ~, we could ~ instead.",
     "chunkKo": "~라면, 대신 ~할 수 있어요",
     "example": "If the budget isn't approved, we could use Plan B instead.",
     "exampleKo": "이프 더 버짓 이즌트 어프루브드, 위 쿠드 유즈 플랜 비 인스테드.",
     "exampleMean": "예산이 승인되지 않으면, 대신 플랜 B를 쓸 수 있어요.",
     "tip": "리스크를 말한 뒤 대안을 붙이면 보고가 훨씬 단단해져요.",
     "audio": "audio/chunk-b6.mp3"
    }
   ],
   "roleplays": [
    {
     "id": "rp-b1",
     "situation": "해외 파트너와 미팅 일정 조율 (CET ↔ KST)",
     "q": "Tuesday at 10 a.m. CET works for us. Does that work for you?",
     "qKo": "튜즈데이 앳 텐 에이엠 씨이티 웍스 펄 어스. 더즈 댓 웍 펄 유?",
     "qMean": "화요일 CET 오전 10시면 저희는 괜찮습니다. 괜찮으신가요?",
     "qAudio": "audio/rp-b1-q.mp3",
     "a": "Tuesday 10 a.m. CET is 6 p.m. KST, which is a bit tight for me. Could we move it to 11 a.m. CET, which is 7 p.m. KST? If that doesn't work, I'll share my update by email before the meeting.",
     "aKo": "튜즈데이 텐 에이엠 씨이티 이즈 식스 피엠 케이에스티, 위치 이즈 어 빗 타이트 펄 미. 쿠드 위 무빗 투 일레븐 에이엠 씨이티, 위치 이즈 세븐 피엠 케이에스티? 이프 댓 더즌트 웍, 아일 셰어 마이 업데이트 바이 이메일 비포 더 미팅.",
     "aMean": "화요일 CET 오전 10시는 KST 오후 6시라 저한테는 좀 빠듯해요. CET 오전 11시, 즉 KST 오후 7시로 옮길 수 있을까요? 안 되면 회의 전에 제 업데이트를 이메일로 공유할게요.",
     "aAudio": "audio/rp-b1-a.mp3",
     "tip": "거절만 하지 말고 시간 변환과 대안까지 붙이는 게 일잘러의 화법! 'CET는 KST보다 8시간 느리다'(겨울 기준)를 기억해 두세요.",
     "formula": [
      "결론 먼저 — 'a bit tight for me' + 10 a.m. CET = 6 p.m. KST",
      "다음 액션·마감 — 'Could we move it to 11 a.m. CET (7 p.m. KST)?'",
      "대안 제시 — 'If that doesn't work, I'll share my update by email.'"
     ]
    },
    {
     "id": "rp-b2",
     "situation": "진행 보고 & 팔로업 (팀장에게)",
     "q": "Where are we on the launch?",
     "qKo": "웨어 아 위 온 더 론치?",
     "qMean": "출시는 어디까지 진행됐나요?",
     "qAudio": "audio/rp-b2-q.mp3",
     "a": "Bottom line, we're on track for the March launch. I'll send the revised timeline by Wednesday, and the design review is set for Thursday. If the budget slips, we can launch the core features first and add the rest in April.",
     "aKo": "바텀 라인, 위어 온 트랙 펄 더 마치 론치. 아일 센더 더 리바이즈드 타임라인 바이 웬즈데이, 앤 더 디자인 리뷰 이즈 셋 펄 써스데이. 이프 더 버짓 슬립스, 위 캔 론치 더 코어 피처스 펄스트 앤 애드 더 레스트 인 에이프럴.",
     "aMean": "결론부터 말하면, 3월 출시는 순조롭습니다. 수정된 일정표는 수요일까지 보내고, 디자인 리뷰는 목요일로 잡혀 있습니다. 예산이 늦어지면 핵심 기능을 먼저 출시하고 나머지는 4월에 추가할 수 있습니다.",
     "aAudio": "audio/rp-b2-a.mp3",
     "tip": "일잘러는 보고를 '결론 → 다음 액션·마감 → 대안' 순서로 말해요. 리스크를 먼저 꺼내고 대안을 붙이면 신뢰가 올라가요.",
     "formula": [
      "결론 먼저(BLUF) — 'Bottom line, we're on track for the March launch.'",
      "다음 액션·마감 — 'I'll send the revised timeline by Wednesday.'",
      "대안 제시 — 'If the budget slips, we can launch the core features first.'"
     ]
    }
   ]
  }
 ]
};

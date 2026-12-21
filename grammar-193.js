// Context-specific notes from the missingDirect audit at bb921b4736d4b67ade992285796f1352924f0556.
(function(){
 const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
 const notes={
  "let's check the web alignment at both ends of the nip roller": {
    "name": "web alignment",
    "type": "문장별 학습 해설",
    "meaning": "web은 연속 이송되는 필름·종이 원단이고 nip roller는 원단을 눌러 이송하는 압착 롤러이다. 양쪽 끝에서 정렬 상태를 확인하는 문맥이다.",
    "example": "Check the web alignment before engaging the rollers.",
    "translation": "롤러를 작동시키기 전에 원단 정렬 상태를 확인하세요."
  },
  "we need to account for the material left in the circulation line": {
    "name": "account for",
    "type": "문장별 학습 해설",
    "meaning": "물질수지나 사용량을 산정할 때 남은 재료까지 고려한다는 뜻이다. left는 material을 수식하는 과거분사이다.",
    "example": "Account for the liquid remaining in the tank.",
    "translation": "탱크에 남은 액체까지 고려하세요."
  },
  "we should verify the unwind brake response during deceleration": {
    "name": "unwind brake response",
    "type": "문장별 학습 해설",
    "meaning": "unwind brake는 원단을 풀어 주는 장치의 제동부이고 deceleration은 감속이다. 감속 중 제동 반응을 확인한다.",
    "example": "Monitor the unwind tension during a speed change.",
    "translation": "속도 변경 중 원단 풀림 장력을 관찰하세요."
  },
  "let's segregate the rolls produced before the process stabilized": {
    "name": "segregate",
    "type": "문장별 학습 해설",
    "meaning": "품질관리에서 의심 제품을 정상 제품과 분리한다는 뜻이다. produced 이하가 rolls를 수식한다.",
    "example": "Segregate the rolls made during the trial.",
    "translation": "시험 생산 중 만들어진 롤을 분리하세요."
  },
  "we need to establish the minimum stable speed for this formulation": {
    "name": "establish",
    "type": "문장별 학습 해설",
    "meaning": "시험을 통해 기준값을 확정한다는 뜻이다. formulation은 재료의 배합 조성이다.",
    "example": "Establish a safe operating range for the new mixture.",
    "translation": "새 배합물의 안전 운전 범위를 확정하세요."
  },
  "let's track how long it takes for the oven to recover after a line stop": {
    "name": "how long it takes",
    "type": "문장별 학습 해설",
    "meaning": "it takes + 시간 + for A to 동사는 A가 동작하는 데 걸리는 시간을 나타낸다. recover는 온도 등 운전 조건 회복을 뜻한다.",
    "example": "Record how long it takes for the dryer to reach its setpoint.",
    "translation": "건조기가 설정값에 도달하는 데 걸리는 시간을 기록하세요."
  },
  "we should review the scrap breakdown before deciding where to improve the process": {
    "name": "scrap breakdown",
    "type": "문장별 학습 해설",
    "meaning": "breakdown은 여기서 고장이 아니라 폐기물의 유형별·원인별 내역이다. before 뒤에는 동명사 deciding을 쓴다.",
    "example": "Review the downtime breakdown before changing the schedule.",
    "translation": "일정을 변경하기 전에 비가동 시간의 원인별 내역을 검토하세요."
  },
  "we need to distinguish splice losses from normal startup waste": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "두 유형을 구분하는 구조이다. splice losses는 원단 연결 과정의 손실이다.",
    "example": "Distinguish trimming waste from rejected finished goods.",
    "translation": "가장자리 절단 폐기물과 불합격 완제품을 구분하세요."
  },
  "let's mark the splice location so the downstream operator can remove it": {
    "name": "so + 주어 + can",
    "type": "문장별 학습 해설",
    "meaning": "후속 작업자가 연결 부위를 제거할 수 있도록 표시한다는 목적을 나타낸다. downstream은 공정 후단이다.",
    "example": "Mark the damaged section so the next operator can find it.",
    "translation": "다음 작업자가 찾을 수 있도록 손상 구간을 표시하세요."
  },
  "we need to account for edge trim when comparing theoretical and actual yield": {
    "name": "edge trim / yield",
    "type": "문장별 학습 해설",
    "meaning": "edge trim은 가장자리 절단분, yield는 수율이다. when comparing은 비교할 때라는 뜻이다.",
    "example": "Include edge trim in the material balance.",
    "translation": "물질수지 계산에 가장자리 절단분을 포함하세요."
  },
  "is the defect visible under transmitted light or only reflected light": {
    "name": "transmitted / reflected light",
    "type": "문장별 학습 해설",
    "meaning": "transmitted light는 시료를 통과한 빛, reflected light는 표면에서 반사된 빛이다. under는 관찰 조명 조건을 나타낸다.",
    "example": "Inspect the film under reflected light first.",
    "translation": "먼저 반사광 아래에서 필름을 검사하세요."
  },
  "the peel values are sensitive to the dwell time before testing": {
    "name": "be sensitive to",
    "type": "문장별 학습 해설",
    "meaning": "특정 변수에 따라 값이 민감하게 달라진다는 뜻이다. peel values는 박리 측정값, dwell time은 시험 전 대기 시간이다.",
    "example": "Adhesion results are sensitive to humidity.",
    "translation": "접착력 결과는 습도에 민감합니다."
  },
  "can we check the repeatability of the thickness gauge": {
    "name": "repeatability",
    "type": "문장별 학습 해설",
    "meaning": "같은 조건에서 반복 측정했을 때 결과가 얼마나 일관적인지를 뜻한다. gauge는 측정기이다.",
    "example": "Check the repeatability of the scale using the same weight.",
    "translation": "같은 분동으로 저울의 반복성을 확인하세요."
  },
  "we should retain a control sample from the same master roll": {
    "name": "retain a control sample",
    "type": "문장별 학습 해설",
    "meaning": "비교 기준이 될 시료를 보관한다는 뜻이다. master roll은 후속 가공 전 대형 원단 롤이다.",
    "example": "Retain a reference sample from each batch.",
    "translation": "각 배치에서 기준 시료를 보관하세요."
  },
  "we need to establish whether the defect is periodic or randomly distributed": {
    "name": "whether A or B",
    "type": "문장별 학습 해설",
    "meaning": "두 가능성 중 어느 쪽인지를 확인하는 간접의문문이다. periodic은 일정한 주기로 반복됨을 뜻한다.",
    "example": "Determine whether the marks recur at regular intervals.",
    "translation": "자국이 일정 간격으로 반복되는지 확인하세요."
  },
  "can we correlate the defects with the roll position and timestamp": {
    "name": "correlate A with B",
    "type": "문장별 학습 해설",
    "meaning": "두 자료 사이의 관련성을 분석한다는 뜻이다. 상관관계가 곧 인과관계인 것은 아니다.",
    "example": "Correlate the temperature readings with the defect reports.",
    "translation": "온도 측정값과 결함 보고서의 관련성을 분석하세요."
  },
  "we should verify repeatability before interpreting the trend": {
    "name": "before -ing",
    "type": "문장별 학습 해설",
    "meaning": "추세를 해석하기 전에 반복성을 확인해야 한다는 순서를 나타낸다. interpreting은 데이터를 해석한다는 뜻이다.",
    "example": "Verify the calibration before comparing the readings.",
    "translation": "측정값을 비교하기 전에 교정 상태를 확인하세요."
  },
  "we should compare the machine-direction and cross-direction tensile values": {
    "name": "machine direction / cross direction",
    "type": "문장별 학습 해설",
    "meaning": "원단 진행 방향과 그에 직각인 폭 방향을 구분한다. tensile values는 인장 시험 측정값이다.",
    "example": "The film stretches more in the cross direction.",
    "translation": "필름은 폭 방향으로 더 많이 늘어납니다."
  },
  "is the test method capable of detecting a shift this small": {
    "name": "be capable of -ing",
    "type": "문장별 학습 해설",
    "meaning": "어떤 일을 할 능력이나 성능이 있는지를 나타낸다. this small은 이 정도로 작은이라는 뜻이다.",
    "example": "Is the sensor capable of detecting a change this slight?",
    "translation": "센서가 이 정도로 미세한 변화를 감지할 수 있나요?"
  },
  "please distinguish the nominal coating thickness from the measured dry film thickness": {
    "name": "nominal / measured",
    "type": "문장별 학습 해설",
    "meaning": "nominal은 명목상 지정된 값이고 measured는 실제 측정값이다. dry film thickness는 건조 도막 두께이다.",
    "example": "Compare the nominal width with the measured width.",
    "translation": "명목 폭과 실제 측정 폭을 비교하세요."
  },
  "i want to become comfortable handling a business call in english": {
    "name": "comfortable -ing",
    "type": "문장별 학습 해설",
    "meaning": "어떤 행동에 익숙하고 부담을 느끼지 않는다는 뜻이다. become은 그러한 상태로 변함을 나타낸다.",
    "example": "I'm getting comfortable speaking up in meetings.",
    "translation": "회의에서 적극적으로 말하는 것이 점점 편해지고 있어요."
  },
  "my goal is to pay off the mortgage before my sixty-fifth birthday": {
    "name": "pay off",
    "type": "문장별 학습 해설",
    "meaning": "대출이나 빚을 완전히 갚는다는 뜻이다. mortgage는 주택담보대출이다.",
    "example": "We hope to pay off the car loan early.",
    "translation": "자동차 대출을 조기에 모두 갚고 싶어요."
  },
  "i want to build a business that can operate without me being there every day": {
    "name": "without + 목적격 + -ing",
    "type": "문장별 학습 해설",
    "meaning": "내가 매일 현장에 있지 않아도라는 조건이다. being은 상태를 나타내는 동명사이다.",
    "example": "The shop can run without me checking every order.",
    "translation": "제가 모든 주문을 확인하지 않아도 가게가 운영될 수 있어요."
  },
  "i want to be able to handle an entire business call in english without notes": {
    "name": "be able to / without notes",
    "type": "문장별 학습 해설",
    "meaning": "능력을 나타내는 표현이고 without notes는 메모 없이란 뜻이다. entire는 통화 전체를 강조한다.",
    "example": "I want to be able to explain the problem without a script.",
    "translation": "대본 없이 문제를 설명할 수 있고 싶어요."
  },
  "i'd like to establish a savings habit that doesn't depend on how much i earn": {
    "name": "depend on",
    "type": "문장별 학습 해설",
    "meaning": "무엇에 의존한다는 뜻이다. how much I earn은 수입이 얼마나 되는지를 나타내는 명사절이다.",
    "example": "My exercise routine shouldn't depend on the weather.",
    "translation": "운동 습관이 날씨에 좌우되지 않았으면 좋겠어요."
  },
  "i want to reach a point where i can choose work based on interest rather than necessity": {
    "name": "reach a point where",
    "type": "문장별 학습 해설",
    "meaning": "특정 상태나 단계에 도달한다는 뜻이다. rather than은 두 선택을 대비한다.",
    "example": "I hope to reach a point where I can work fewer hours.",
    "translation": "근무 시간을 줄일 수 있는 단계에 도달하고 싶어요."
  },
  "my goal is to finish a project that i can proudly put my name on": {
    "name": "put one's name on",
    "type": "문장별 학습 해설",
    "meaning": "자신의 이름을 걸고 책임지거나 자랑스럽게 인정할 수 있다는 의미이다.",
    "example": "I only want to put my name on work I believe in.",
    "translation": "제가 믿는 결과물에만 제 이름을 걸고 싶어요."
  },
  "i want to build a business that doesn't depend on one major customer": {
    "name": "major customer",
    "type": "문장별 학습 해설",
    "meaning": "매출에서 중요한 비중을 차지하는 주요 고객이다. that 이하가 사업의 특성을 설명한다.",
    "example": "We need a business that serves several industries.",
    "translation": "여러 산업에 제품을 공급하는 사업이 필요해요."
  },
  "i'd like to own my home outright before i reach retirement age": {
    "name": "own outright",
    "type": "문장별 학습 해설",
    "meaning": "부채나 다른 소유자의 권리가 없이 완전히 소유한다는 뜻이다.",
    "example": "She hopes to own the property outright someday.",
    "translation": "그녀는 언젠가 그 부동산을 완전히 소유하고 싶어 해요."
  },
  "i'm trying to turn my professional experience into something i can teach others": {
    "name": "turn A into B",
    "type": "문장별 학습 해설",
    "meaning": "A를 B로 발전시키거나 전환하는 구조이다. something 뒤에 목적격 관계대명사가 생략되었다.",
    "example": "I'm turning my repair experience into a training course.",
    "translation": "수리 경험을 교육 과정으로 발전시키고 있어요."
  },
  "i want to visit my parents more often once i retire": {
    "name": "once + 현재형",
    "type": "문장별 학습 해설",
    "meaning": "미래에 어떤 시점이 되면이라는 뜻으로, 시간 부사절에서는 현재형 retire를 쓴다.",
    "example": "Once I finish this project, I'll visit my sister.",
    "translation": "이 프로젝트를 끝내면 누나를 방문할 거예요."
  },
  "i'm looking forward to having enough time to learn a musical instrument": {
    "name": "look forward to -ing",
    "type": "문장별 학습 해설",
    "meaning": "기대한다는 뜻으로 to는 전치사이므로 having처럼 동명사를 뒤에 쓴다.",
    "example": "I'm looking forward to practicing the guitar again.",
    "translation": "다시 기타를 연습할 생각에 기대돼요."
  },
  "i dream of having a small workshop with enough space to build things": {
    "name": "dream of -ing",
    "type": "문장별 학습 해설",
    "meaning": "어떤 일을 하고 싶다는 꿈을 나타낸다. enough space to는 무엇을 하기에 충분한 공간이다.",
    "example": "I dream of having a room where I can record music.",
    "translation": "음악을 녹음할 수 있는 방을 갖는 꿈을 꿔요."
  },
  "i hope i can eventually take my family on a trip without borrowing money": {
    "name": "take someone on a trip",
    "type": "문장별 학습 해설",
    "meaning": "누군가와 여행을 가거나 여행에 데려간다는 뜻이다. eventually는 언젠가 결국이라는 의미이다.",
    "example": "I'd love to take my parents on a weekend trip.",
    "translation": "부모님을 모시고 주말 여행을 가고 싶어요."
  },
  "i'm looking forward to the day when i can choose work based on interest rather than income": {
    "name": "the day when",
    "type": "문장별 학습 해설",
    "meaning": "when은 특정 날을 설명하는 관계부사이다. based on은 선택 기준을 나타낸다.",
    "example": "I look forward to the day when I can work from anywhere.",
    "translation": "어디서든 일할 수 있는 날을 기대해요."
  },
  "i want to spend a summer abroad without putting my career on hold": {
    "name": "put A on hold",
    "type": "문장별 학습 해설",
    "meaning": "일시적으로 중단하거나 보류한다는 뜻이다. abroad는 해외에서라는 부사이다.",
    "example": "I don't want to put my studies on hold.",
    "translation": "학업을 잠시 중단하고 싶지는 않아요."
  },
  "i'd rather have a peaceful home than impress people with expensive possessions": {
    "name": "would rather A than B",
    "type": "문장별 학습 해설",
    "meaning": "B보다 A를 더 원한다는 선호 표현이다. rather와 than 뒤에는 동사원형이 온다.",
    "example": "I'd rather save for a trip than buy another gadget.",
    "translation": "전자기기를 또 사기보다는 여행을 위해 저축하고 싶어요."
  },
  "i dream of having a small workshop where i can make things for a living": {
    "name": "for a living",
    "type": "문장별 학습 해설",
    "meaning": "생계를 위해라는 뜻이다. where는 작업장에서 할 수 있는 일을 설명한다.",
    "example": "He restores old furniture for a living.",
    "translation": "그는 오래된 가구를 복원해 생계를 유지해요."
  },
  "i hope my children feel free to pursue a career they genuinely enjoy": {
    "name": "feel free to",
    "type": "문장별 학습 해설",
    "meaning": "거리낌 없이 자유롭게 행동할 수 있다는 뜻이다. pursue a career는 진로를 추구한다는 의미이다.",
    "example": "I hope you feel free to explore different career paths.",
    "translation": "다양한 진로를 자유롭게 탐색할 수 있길 바라요."
  },
  "i hope my parents get to enjoy their retirement without financial worries": {
    "name": "get to + 동사",
    "type": "문장별 학습 해설",
    "meaning": "어떤 기회나 혜택을 누리게 된다는 뜻이다. retirement는 은퇴 생활을 가리킨다.",
    "example": "I hope we get to spend more time together next year.",
    "translation": "내년에 함께 더 많은 시간을 보낼 수 있길 바라요."
  },
  "i want to spend the rest of my life with you": {
    "name": "the rest of one's life",
    "type": "문장별 학습 해설",
    "meaning": "남은 인생 전체를 의미한다. spend는 시간을 보내다는 뜻으로 쓰였다.",
    "example": "I want to share the next chapter of my life with you.",
    "translation": "내 인생의 다음 장을 너와 함께하고 싶어."
  },
  "i'd rather propose somewhere meaningful to both of us": {
    "name": "propose / meaningful to",
    "type": "문장별 학습 해설",
    "meaning": "propose는 여기서 청혼하다이다. meaningful to는 누구에게 의미가 있는지를 나타낸다.",
    "example": "I'd rather celebrate somewhere special to us.",
    "translation": "우리에게 특별한 장소에서 기념하고 싶어."
  },
  "let's talk about what marriage would mean for us": {
    "name": "what ... would mean",
    "type": "문장별 학습 해설",
    "meaning": "결혼이 우리에게 무엇을 의미할지라는 가정적 간접의문문이다.",
    "example": "Let's discuss what moving in together would mean for us.",
    "translation": "함께 사는 것이 우리에게 어떤 의미인지 이야기하자."
  },
  "i want to build a life with you, not just plan a wedding": {
    "name": "not just",
    "type": "문장별 학습 해설",
    "meaning": "단지 B만이 아니라 더 큰 목표인 A를 강조한다. wedding은 결혼식, marriage는 결혼 관계이다.",
    "example": "I want to solve the problem, not just end the argument.",
    "translation": "말다툼만 끝내는 게 아니라 문제를 해결하고 싶어."
  },
  "i'd rather choose the wedding date together after we get engaged": {
    "name": "get engaged",
    "type": "문장별 학습 해설",
    "meaning": "약혼 상태가 되다는 뜻이다. after 시간절에는 미래를 말해도 현재형 get을 쓴다.",
    "example": "We can look for a venue after we get engaged.",
    "translation": "약혼하고 나서 예식장을 찾아볼 수 있어."
  },
  "would you mind taking a few photos from a distance": {
    "name": "Would you mind -ing?",
    "type": "문장별 학습 해설",
    "meaning": "상대에게 정중하게 행동을 부탁하는 표현이다. from a distance는 떨어진 거리에서라는 뜻이다.",
    "example": "Would you mind taking a photo without the flash?",
    "translation": "플래시 없이 사진을 찍어 주시겠어요?"
  },
  "i don't want either of us to feel rushed into saying yes": {
    "name": "rush someone into -ing",
    "type": "문장별 학습 해설",
    "meaning": "충분히 생각할 시간 없이 결정을 재촉한다는 뜻이다. either of us는 두 사람 중 어느 한 사람이다.",
    "example": "I don't want to rush you into making a decision.",
    "translation": "네가 결정을 서두르도록 재촉하고 싶지 않아."
  },
  "i wanted to ask you somewhere that means something to both of us": {
    "name": "mean something to",
    "type": "문장별 학습 해설",
    "meaning": "누군가에게 특별한 의미가 있다는 뜻이다. ask는 청혼하는 맥락에서 쓰였다.",
    "example": "This park means a lot to both of us.",
    "translation": "이 공원은 우리 둘에게 큰 의미가 있어."
  },
  "we can take our time figuring out what kind of wedding we want": {
    "name": "take one's time -ing",
    "type": "문장별 학습 해설",
    "meaning": "서두르지 않고 충분한 시간을 들여 한다는 뜻이다. figure out은 알아내거나 결정한다는 의미이다.",
    "example": "Take your time choosing the ring you like.",
    "translation": "마음에 드는 반지를 천천히 골라."
  },
  "i don't want you to feel pressured to answer right away": {
    "name": "feel pressured to",
    "type": "문장별 학습 해설",
    "meaning": "무엇을 해야 한다는 압박을 느끼는 표현이다. right away는 즉시라는 뜻이다.",
    "example": "You shouldn't feel pressured to agree today.",
    "translation": "오늘 동의해야 한다는 부담을 느낄 필요는 없어."
  },
  "can we talk about this without blaming each other": {
    "name": "without -ing",
    "type": "문장별 학습 해설",
    "meaning": "어떤 행동을 하지 않은 채라는 뜻이다. each other는 서로를 가리킨다.",
    "example": "Can we discuss the plan without interrupting each other?",
    "translation": "서로 말을 끊지 않고 계획을 이야기할 수 있을까?"
  },
  "i need a few minutes to collect my thoughts": {
    "name": "collect one's thoughts",
    "type": "문장별 학습 해설",
    "meaning": "흩어진 생각을 정리한다는 관용적 표현이다. to 이하가 필요한 시간의 목적을 나타낸다.",
    "example": "Give me a moment to collect my thoughts.",
    "translation": "잠깐 생각을 정리할 시간을 줘."
  },
  "i want to understand what upset you": {
    "name": "what upset you",
    "type": "문장별 학습 해설",
    "meaning": "what이 upset의 주어인 간접의문문이다. upset은 여기서 속상하게 하다는 뜻이다.",
    "example": "I'd like to know what made you uncomfortable.",
    "translation": "무엇 때문에 불편했는지 알고 싶어."
  },
  "could we focus on what happened rather than bringing up everything from the past": {
    "name": "bring up",
    "type": "문장별 학습 해설",
    "meaning": "화제를 꺼낸다는 구동사이다. rather than은 현재 사건에 집중하는 것과 과거 일을 꺼내는 것을 대비한다.",
    "example": "Let's not bring up unrelated arguments.",
    "translation": "관련 없는 말다툼 이야기는 꺼내지 말자."
  },
  "let's come back to this when we're both calmer": {
    "name": "come back to",
    "type": "문장별 학습 해설",
    "meaning": "이야기나 문제로 다시 돌아온다는 뜻이다. calmer는 calm의 비교급이다.",
    "example": "Let's come back to this after dinner.",
    "translation": "저녁 먹고 이 이야기를 다시 하자."
  },
  "i need to know that my boundaries matter to you": {
    "name": "boundaries / matter to",
    "type": "문장별 학습 해설",
    "meaning": "boundaries는 대인관계의 개인적 한계나 기준이고 matter to는 중요하게 여겨진다는 뜻이다.",
    "example": "Your feelings matter to me even when we disagree.",
    "translation": "의견이 달라도 네 감정은 나에게 중요해."
  },
  "i need you to listen before offering a solution": {
    "name": "need someone to",
    "type": "문장별 학습 해설",
    "meaning": "상대방이 어떤 행동을 해 주기를 필요로 한다는 구조이다. offer a solution은 해결책을 제안한다는 뜻이다.",
    "example": "I need you to hear me out before responding.",
    "translation": "답하기 전에 내 말을 끝까지 들어 줘."
  },
  "let's finish talking about one issue before bringing up another": {
    "name": "finish -ing",
    "type": "문장별 학습 해설",
    "meaning": "하던 행동을 마친다는 뜻이다. another는 또 다른 문제를 가리키며 issue가 생략되어 있다.",
    "example": "Let's finish discussing the budget before moving on.",
    "translation": "다음으로 넘어가기 전에 예산 논의를 끝내자."
  },
  "i can disagree with your decision without questioning your character": {
    "name": "disagree with / question",
    "type": "문장별 학습 해설",
    "meaning": "disagree with는 의견이나 결정에 동의하지 않는다는 뜻이다. question은 여기서 인격을 의심하거나 문제 삼는다는 의미이다.",
    "example": "I disagree with the choice, not with your intentions.",
    "translation": "네 의도가 아니라 그 선택에 동의하지 않는 거야."
  },
  "could you tell me what you heard me say": {
    "name": "hear someone + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "누가 말하는 것을 듣는 구조이다. 자신이 한 말이 상대에게 어떻게 전달됐는지 확인하려는 질문이다.",
    "example": "Tell me what you heard me promise.",
    "translation": "내가 무엇을 약속했다고 들었는지 말해 줘."
  },
  "could you lower the sound effects without changing the dialogue volume": {
    "name": "lower / without -ing",
    "type": "문장별 학습 해설",
    "meaning": "lower는 음량을 낮추다는 뜻이다. 대사 음량은 바꾸지 않고 효과음만 조절하는 상황이다.",
    "example": "Lower the music volume without muting the voices.",
    "translation": "음성을 음소거하지 말고 음악 볼륨을 낮춰 줘."
  },
  "lower the frame rate cap if the laptop gets too hot": {
    "name": "frame rate cap",
    "type": "문장별 학습 해설",
    "meaning": "초당 화면 표시 횟수의 상한이다. if 절은 노트북이 지나치게 뜨거워질 때라는 조건이다.",
    "example": "Set a lower frame rate cap to reduce heat.",
    "translation": "발열을 줄이기 위해 프레임률 상한을 낮게 설정해."
  },
  "i need to remap the controls for left-handed use": {
    "name": "remap the controls",
    "type": "문장별 학습 해설",
    "meaning": "키나 버튼에 할당된 기능을 다시 지정한다는 뜻이다. left-handed는 왼손잡이용이라는 의미이다.",
    "example": "I remapped the jump button to a different key.",
    "translation": "점프 버튼을 다른 키에 할당했어."
  },
  "my custom key bindings disappeared after the patch": {
    "name": "key bindings / patch",
    "type": "문장별 학습 해설",
    "meaning": "key bindings는 키와 게임 동작의 연결 설정이고 patch는 소프트웨어 수정 업데이트이다.",
    "example": "Save your key bindings before installing the patch.",
    "translation": "패치를 설치하기 전에 키 설정을 저장해."
  },
  "the game doesn't remember my custom key bindings after an update": {
    "name": "remember settings",
    "type": "문장별 학습 해설",
    "meaning": "프로그램이 저장된 설정을 유지하거나 불러온다는 뜻으로 remember를 쓴다.",
    "example": "The app doesn't remember my audio settings.",
    "translation": "앱이 내 오디오 설정을 기억하지 못해."
  },
  "i can hear the voice chat but none of the game sound effects": {
    "name": "none of",
    "type": "문장별 학습 해설",
    "meaning": "특정 집합 중 하나도 없다는 뜻이다. but 뒤에 I can hear가 생략되어 있다.",
    "example": "I can hear the music but none of the dialogue.",
    "translation": "음악은 들리는데 대사는 하나도 안 들려."
  },
  "my custom key bindings disappeared after the reset": {
    "name": "reset",
    "type": "문장별 학습 해설",
    "meaning": "설정을 기본 상태 등으로 되돌리는 작업이다. disappear는 설정이 더 이상 보이지 않는 상태를 표현한다.",
    "example": "My sensitivity settings disappeared after the reset.",
    "translation": "초기화한 뒤 감도 설정이 사라졌어."
  },
  "i can feel a slight delay when the controller is connected over bluetooth": {
    "name": "over Bluetooth",
    "type": "문장별 학습 해설",
    "meaning": "블루투스라는 통신 방식을 통해라는 뜻이다. slight delay는 미세한 지연을 나타낸다.",
    "example": "The headset works over Bluetooth but has noticeable lag.",
    "translation": "헤드셋은 블루투스로 작동하지만 눈에 띄는 지연이 있어."
  },
  "i backed up my key bindings before reinstalling the game": {
    "name": "back up",
    "type": "문장별 학습 해설",
    "meaning": "데이터의 복사본을 만들어 보관한다는 구동사이다. reinstalling은 재설치하는 행동이다.",
    "example": "Back up your saved games before reinstalling.",
    "translation": "재설치하기 전에 저장된 게임 데이터를 백업해."
  },
  "i need to recalibrate the joystick's center position": {
    "name": "recalibrate",
    "type": "문장별 학습 해설",
    "meaning": "측정이나 입력 기준을 다시 보정한다는 뜻이다. joystick's는 조이스틱의 소유격이다.",
    "example": "Recalibrate the controller if the cursor drifts.",
    "translation": "커서가 저절로 움직이면 컨트롤러를 다시 보정해."
  },
  "is this medicine available in a liquid form": {
    "name": "available in",
    "type": "문장별 학습 해설",
    "meaning": "제품이 특정 형태로 제공되는지를 나타낸다. liquid form은 액상 제형이다.",
    "example": "Is this supplement available in chewable form?",
    "translation": "이 보충제는 씹어 먹는 형태로 나오나요?"
  },
  "could you print the instructions in larger type": {
    "name": "in larger type",
    "type": "문장별 학습 해설",
    "meaning": "더 큰 활자로라는 뜻이다. type은 여기서 글자의 인쇄 크기를 가리킨다.",
    "example": "Could you print the label in larger type?",
    "translation": "라벨을 더 큰 글자로 인쇄해 주시겠어요?"
  },
  "does this medication need to be refrigerated after opening": {
    "name": "need to be + 과거분사",
    "type": "문장별 학습 해설",
    "meaning": "무엇을 할 필요가 있는지 수동태로 묻는다. refrigerated는 냉장 보관된다는 뜻이다.",
    "example": "Does this sample need to be refrigerated overnight?",
    "translation": "이 시료를 하룻밤 냉장 보관해야 하나요?"
  },
  "can the pharmacist check for interactions with my other prescriptions": {
    "name": "check for / interactions",
    "type": "문장별 학습 해설",
    "meaning": "check for는 존재 여부를 확인한다는 뜻이다. interactions는 약물 상호작용이다.",
    "example": "Could you check for possible interactions with my supplements?",
    "translation": "제 보충제와의 상호작용 가능성을 확인해 주시겠어요?"
  },
  "is the measuring device included with this liquid medicine": {
    "name": "be included with",
    "type": "문장별 학습 해설",
    "meaning": "제품을 구매할 때 특정 구성품이 함께 제공되는지를 묻는 수동태이다.",
    "example": "Is a dosing syringe included with this medicine?",
    "translation": "이 약에 투약용 주사기가 함께 제공되나요?"
  },
  "could you print the medication instructions in a larger font": {
    "name": "font",
    "type": "문장별 학습 해설",
    "meaning": "글꼴을 가리키지만 larger font는 일상적으로 더 큰 글자 크기를 뜻한다.",
    "example": "Please print the appointment details in a larger font.",
    "translation": "예약 정보를 더 큰 글씨로 인쇄해 주세요."
  },
  "does the pharmacy have a record of my last refill": {
    "name": "have a record of",
    "type": "문장별 학습 해설",
    "meaning": "특정 기록을 보유한다는 뜻이다. refill은 처방약의 재조제·재수령을 가리킨다.",
    "example": "Do you have a record of my previous prescription?",
    "translation": "제 이전 처방 기록이 있나요?"
  },
  "can you check whether these two prescriptions contain the same active ingredient": {
    "name": "active ingredient",
    "type": "문장별 학습 해설",
    "meaning": "약효를 내는 유효성분이다. whether는 두 처방약의 성분이 같은지를 묻는 명사절을 이끈다.",
    "example": "Do these products contain the same active ingredient?",
    "translation": "이 제품들은 같은 유효성분을 포함하고 있나요?"
  },
  "do you accept unused medication for safe disposal": {
    "name": "for safe disposal",
    "type": "문장별 학습 해설",
    "meaning": "안전한 폐기라는 목적을 나타낸다. accept는 회수 대상 물품을 받아 준다는 뜻이다.",
    "example": "Do you accept expired batteries for recycling?",
    "translation": "재활용을 위해 사용기한이 지난 배터리를 받나요?"
  },
  "is this medication available in a form that's easier to swallow": {
    "name": "easier to swallow",
    "type": "문장별 학습 해설",
    "meaning": "삼키기가 더 쉽다는 뜻이다. that's 이하가 form을 수식한다.",
    "example": "Is there a tablet that's easier to swallow?",
    "translation": "더 쉽게 삼킬 수 있는 알약이 있나요?"
  },
  "is the rental car return accessible from this exit": {
    "name": "accessible from",
    "type": "문장별 학습 해설",
    "meaning": "특정 지점에서 접근할 수 있다는 뜻이다. rental car return은 렌터카 반납 장소이다.",
    "example": "Is the parking lot accessible from the main road?",
    "translation": "주차장에 큰길에서 진입할 수 있나요?"
  },
  "will the shuttle driver help load a folded wheelchair": {
    "name": "help + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "동작을 도와준다는 구조로 help 뒤의 to는 생략할 수 있다. folded는 접힌 상태를 뜻한다.",
    "example": "Can the driver help load my suitcase?",
    "translation": "기사님이 제 여행가방을 싣는 것을 도와주실 수 있나요?"
  },
  "does the airport shuttle stop at both the departure and arrival levels": {
    "name": "both A and B",
    "type": "문장별 학습 해설",
    "meaning": "두 곳 모두를 가리킨다. levels는 공항 건물의 층을 뜻한다.",
    "example": "Does the bus stop at both terminals?",
    "translation": "버스가 두 터미널 모두에 정차하나요?"
  },
  "is there a covered walkway between the parking garage and the terminal": {
    "name": "covered walkway",
    "type": "문장별 학습 해설",
    "meaning": "지붕이 있는 보행 통로이다. between은 두 장소 사이를 나타낸다.",
    "example": "Is there a covered walkway to the station?",
    "translation": "역으로 가는 지붕 있는 보행로가 있나요?"
  },
  "can i pay for the airport bus with a contactless credit card": {
    "name": "pay for A with B",
    "type": "문장별 학습 해설",
    "meaning": "A의 요금을 B라는 결제수단으로 지불한다는 구조이다. contactless는 비접촉식이다.",
    "example": "Can I pay for the ticket with my phone?",
    "translation": "휴대폰으로 표를 결제할 수 있나요?"
  },
  "is there a shuttle that stops at the off-site rental car center": {
    "name": "off-site",
    "type": "문장별 학습 해설",
    "meaning": "주된 시설의 부지 밖에 위치한 것을 뜻한다. that 이하가 shuttle을 설명한다.",
    "example": "Is there a bus to the off-site parking lot?",
    "translation": "외부 주차장으로 가는 버스가 있나요?"
  },
  "does the airport train run in both directions from this platform": {
    "name": "run in both directions",
    "type": "문장별 학습 해설",
    "meaning": "운행 수단이 양방향으로 다닌다는 뜻이다. platform은 승강장이다.",
    "example": "Do trains run in both directions from here?",
    "translation": "여기서 기차가 양방향으로 운행하나요?"
  },
  "can i walk between these terminals without going outside": {
    "name": "without going outside",
    "type": "문장별 학습 해설",
    "meaning": "밖으로 나가지 않고라는 뜻이다. between은 터미널 사이의 이동을 나타낸다.",
    "example": "Can we reach the hotel without crossing the street?",
    "translation": "길을 건너지 않고 호텔에 갈 수 있나요?"
  },
  "where is the closest elevator to the departures level": {
    "name": "closest to",
    "type": "문장별 학습 해설",
    "meaning": "어떤 대상이나 장소에 가장 가까운이라는 뜻이다. departures level은 출발층이다.",
    "example": "Where is the closest elevator to the baggage claim area?",
    "translation": "수하물 수취 구역에서 가장 가까운 엘리베이터는 어디인가요?"
  },
  "is the terminal connector accessible with a luggage cart": {
    "name": "accessible with",
    "type": "문장별 학습 해설",
    "meaning": "특정 보조 수단이나 장비를 가지고 이용할 수 있는지를 나타낸다. connector는 터미널 연결 통로이다.",
    "example": "Is this walkway accessible with a stroller?",
    "translation": "이 통로를 유모차로 이용할 수 있나요?"
  },
  "could we review the daylighting study before finalizing the facade": {
    "name": "daylighting study / facade",
    "type": "문장별 학습 해설",
    "meaning": "daylighting은 자연광 유입을 활용하는 설계이고 facade는 건물 외관 또는 입면이다. finalizing은 최종 확정한다는 뜻이다.",
    "example": "Review the daylighting study before choosing the glazing.",
    "translation": "유리 사양을 선택하기 전에 자연채광 검토 결과를 확인하세요."
  },
  "let's verify the rough opening dimensions against the window schedule": {
    "name": "rough opening / against",
    "type": "문장별 학습 해설",
    "meaning": "rough opening은 창틀 설치 전 구조체 개구부이다. against는 창호 일람표를 대조 기준으로 삼는다는 뜻이다.",
    "example": "Check the door openings against the door schedule.",
    "translation": "문 개구부를 문 일람표와 대조하세요."
  },
  "we need to account for thermal movement at the expansion joint": {
    "name": "thermal movement",
    "type": "문장별 학습 해설",
    "meaning": "온도 변화에 따른 재료의 팽창·수축을 뜻한다. expansion joint는 그 변위를 수용하는 신축이음이다.",
    "example": "Allow for thermal movement in the cladding design.",
    "translation": "외장재 설계에서 열변형을 고려하세요."
  },
  "let's check the structural grid against the proposed partition layout": {
    "name": "structural grid",
    "type": "문장별 학습 해설",
    "meaning": "기둥 등 구조 요소의 위치를 정하는 기준 그리드이다. partition layout은 칸막이 배치 계획이다.",
    "example": "Compare the partition layout with the column grid.",
    "translation": "칸막이 배치를 기둥 그리드와 비교하세요."
  },
  "could you identify the conflicts between the ductwork and the lighting fixtures": {
    "name": "conflicts between",
    "type": "문장별 학습 해설",
    "meaning": "여기서 conflict는 설비 요소 간 공간 간섭이다. ductwork는 덕트 설비 전체를 뜻한다.",
    "example": "Identify conflicts between the pipes and ceiling supports.",
    "translation": "배관과 천장 지지대 사이의 간섭을 확인하세요."
  },
  "can we preserve the structural grid while revising the circulation routes": {
    "name": "while -ing",
    "type": "문장별 학습 해설",
    "meaning": "두 작업이 동시에 이루어지거나 한 조건을 유지한 채 다른 작업을 한다는 뜻이다. circulation routes는 사람의 이동 동선이다.",
    "example": "Keep the main entrance while revising the floor plan.",
    "translation": "평면도를 수정하면서 주출입구는 유지하세요."
  },
  "we need to verify the finished floor elevation at the accessible entrance": {
    "name": "finished floor elevation",
    "type": "문장별 학습 해설",
    "meaning": "마감된 바닥 표면의 기준 높이이다. accessible entrance는 접근성을 확보한 출입구를 뜻한다.",
    "example": "Confirm the finished floor elevation at the doorway.",
    "translation": "출입문 위치의 마감 바닥 높이를 확인하세요."
  },
  "let's coordinate the mechanical penetrations before releasing the structural drawings": {
    "name": "mechanical penetrations",
    "type": "문장별 학습 해설",
    "meaning": "기계설비가 구조체를 통과하는 개구부이다. release는 도면을 공식 배포한다는 뜻이다.",
    "example": "Coordinate pipe openings before issuing the drawings.",
    "translation": "도면을 발행하기 전에 배관 개구부를 조율하세요."
  },
  "could you update the door schedule to reflect the revised hardware sets": {
    "name": "reflect / hardware sets",
    "type": "문장별 학습 해설",
    "meaning": "reflect는 변경 내용을 문서에 반영한다는 뜻이다. hardware sets는 문에 적용되는 철물 구성이다.",
    "example": "Update the specification to reflect the new finishes.",
    "translation": "새 마감재를 반영해 시방서를 수정하세요."
  },
  "we need to coordinate the slab openings before the structural drawings are issued": {
    "name": "before + 수동태",
    "type": "문장별 학습 해설",
    "meaning": "도면이 발행되기 전에라는 시간절이다. slab openings는 바닥 슬래브의 개구부이다.",
    "example": "Confirm the service openings before the drawings are issued.",
    "translation": "도면이 발행되기 전에 설비 개구부를 확인하세요."
  }
};
 Object.assign(target,notes);
})();

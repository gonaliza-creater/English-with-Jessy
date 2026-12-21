// Context-specific notes from missingDirect audit at 377b11429ee50951583cf58b714ffa1a140ad5e4.
(function(){
const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
const notes={
  "can we run the trial on a narrower web to limit material waste": {
    "name": "run a trial / web",
    "type": "문장별 학습 해설",
    "meaning": "run a trial은 시험 가동을 실시한다는 뜻이다. web은 연속 원단이며 to limit은 폐기량을 줄이려는 목적을 나타낸다.",
    "example": "Can we run the trial on a short roll first?",
    "translation": "먼저 짧은 롤로 시험 가동할 수 있을까요?"
  },
  "let's leave a buffer between the last production order and the cleaning shift": {
    "name": "leave a buffer",
    "type": "문장별 학습 해설",
    "meaning": "buffer는 여기서 일정 사이의 여유 시간이다. between A and B는 두 작업 사이를 지정한다.",
    "example": "Leave a buffer before the maintenance window.",
    "translation": "정비 시간 전에 일정 여유를 두세요."
  },
  "we should schedule the narrow-width jobs after the wide-width campaign": {
    "name": "schedule / campaign",
    "type": "문장별 학습 해설",
    "meaning": "campaign은 같은 생산 조건으로 묶어 연속 진행하는 작업 기간이다. schedule A after B는 B 이후 A를 배정한다는 뜻이다.",
    "example": "Schedule the narrow rolls after the current campaign.",
    "translation": "현재 연속 생산 작업 이후에 폭이 좁은 롤을 배정하세요."
  },
  "can we release the next batch without mixing two adhesive lots": {
    "name": "release a batch / without -ing",
    "type": "문장별 학습 해설",
    "meaning": "release는 배치를 다음 단계로 넘기도록 승인한다는 뜻이다. without mixing은 접착제 로트 혼합을 피한다는 조건이다.",
    "example": "Can we release the order without combining the remaining lots?",
    "translation": "남은 로트를 합치지 않고 주문분을 출고 승인할 수 있을까요?"
  },
  "could we schedule the trial run between two compatible orders": {
    "name": "compatible orders / between",
    "type": "문장별 학습 해설",
    "meaning": "compatible은 생산 조건이 서로 맞아 전환 부담이 적다는 뜻이다. Could we는 협의형 제안이다.",
    "example": "Could we fit the test between two compatible coating jobs?",
    "translation": "조건이 호환되는 두 코팅 작업 사이에 시험을 넣을 수 있을까요?"
  },
  "we should compare the actual web speed against the encoder reading": {
    "name": "compare A against B",
    "type": "문장별 학습 해설",
    "meaning": "against는 비교 기준을 나타낸다. encoder reading은 엔코더가 측정한 값이다.",
    "example": "Compare the measured length against the counter reading.",
    "translation": "실측 길이를 카운터 표시값과 비교하세요."
  },
  "can we trace the downtime to a particular product changeover": {
    "name": "trace A to B",
    "type": "문장별 학습 해설",
    "meaning": "문제의 발생 원인을 B까지 추적한다는 뜻이다. downtime은 설비 정지 시간이고 changeover는 생산 품종 전환이다.",
    "example": "Trace the delay to its original work order.",
    "translation": "지연의 원인을 최초 작업지시까지 추적하세요."
  },
  "let's track the time spent cleaning the coating head separately from changeover time": {
    "name": "time spent -ing / separately from",
    "type": "문장별 학습 해설",
    "meaning": "time spent cleaning은 청소에 사용된 시간이다. separately from은 전환 시간과 별도로 집계하라는 뜻이다.",
    "example": "Track the time spent flushing the hoses separately.",
    "translation": "호스 세척에 사용된 시간을 별도로 집계하세요."
  },
  "can we assign the rework hours to the original manufacturing order": {
    "name": "assign A to B / rework",
    "type": "문장별 학습 해설",
    "meaning": "재작업 시간을 최초 제조 지시의 실적으로 귀속한다는 뜻이다. rework는 불량이나 미완료품을 다시 가공하는 작업이다.",
    "example": "Assign the extra labor to the original job.",
    "translation": "추가 노동시간을 최초 작업에 귀속하세요."
  },
  "we should account for the material remaining in the coating system at shutdown": {
    "name": "account for / remaining",
    "type": "문장별 학습 해설",
    "meaning": "account for는 사용량 계산에 빠짐없이 반영한다는 뜻이다. remaining은 설비 안에 남은 소재를 수식한다.",
    "example": "Account for the adhesive left in the supply line.",
    "translation": "공급 라인에 남은 접착제도 계산에 반영하세요."
  },
  "the batch record is incomplete because the start-up approval signature is missing": {
    "name": "batch record / missing",
    "type": "문장별 학습 해설",
    "meaning": "batch record는 배치별 생산 기록이다. is missing은 있어야 할 가동 승인 서명이 없다는 상태를 표현한다.",
    "example": "The inspection record is incomplete because the date is missing.",
    "translation": "날짜가 누락되어 검사 기록이 불완전합니다."
  },
  "we need to distinguish planned idle time from unscheduled downtime": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "계획된 유휴 시간과 예기치 않은 정지 시간을 구별한다는 뜻이다.",
    "example": "Distinguish scheduled cleaning from equipment failures.",
    "translation": "계획된 청소와 설비 고장을 구분하세요."
  },
  "let's record the actual line speed separately from the target speed": {
    "name": "actual / target",
    "type": "문장별 학습 해설",
    "meaning": "actual은 실측값, target은 목표값이다. separately from은 두 값을 구분해 기록하라는 의미다.",
    "example": "Record the actual output separately from the forecast.",
    "translation": "실제 생산량을 예상 생산량과 별도로 기록하세요."
  },
  "we need to reconcile the actual coated length with the production log": {
    "name": "reconcile A with B",
    "type": "문장별 학습 해설",
    "meaning": "두 기록을 대조하여 차이를 확인하고 일치 여부를 검증한다는 뜻이다. coated length는 코팅된 원단 길이다.",
    "example": "Reconcile the material usage with the inventory log.",
    "translation": "소재 사용량을 재고 기록과 대조해 확인하세요."
  },
  "let's record the line speed at the point where the defect first appeared": {
    "name": "at the point where",
    "type": "문장별 학습 해설",
    "meaning": "결함이 처음 나타난 시점 또는 지점을 지정하는 관계절이다. appeared는 결함 발생을 나타낸다.",
    "example": "Mark the position where the wrinkle first appeared.",
    "translation": "주름이 처음 발생한 위치를 표시하세요."
  },
  "we ran out of empty cores before the last roll was finished": {
    "name": "run out of / core",
    "type": "문장별 학습 해설",
    "meaning": "run out of는 필요한 물품이 바닥났다는 뜻이다. core는 원단을 감는 지관이다. was finished는 수동태다.",
    "example": "We ran out of labels during packing.",
    "translation": "포장 중에 라벨이 떨어졌습니다."
  },
  "we need to record the usable width after trimming both edges": {
    "name": "usable width / after -ing",
    "type": "문장별 학습 해설",
    "meaning": "usable width는 양쪽 가장자리 제거 후 실제 사용할 수 있는 폭이다. after trimming은 작업의 선후 관계를 나타낸다.",
    "example": "Measure the usable length after removing the damaged section.",
    "translation": "손상 구간을 제거한 후 사용 가능한 길이를 측정하세요."
  },
  "we need to account for the material used during line threading": {
    "name": "line threading / account for",
    "type": "문장별 학습 해설",
    "meaning": "line threading은 가동 전 원단을 롤러 경로에 통과시키는 작업이다. used during은 그 과정에서 사용된 소재를 수식한다.",
    "example": "Include the film consumed during threading in the scrap report.",
    "translation": "원단 끼우기 작업에서 소모된 필름을 폐기 보고서에 포함하세요."
  },
  "the web tension changes whenever the unwind diameter gets smaller": {
    "name": "whenever / unwind diameter",
    "type": "문장별 학습 해설",
    "meaning": "whenever는 특정 상황이 생길 때마다라는 뜻이다. unwind diameter는 풀림 롤의 직경이다.",
    "example": "Check the tension whenever the roll diameter changes.",
    "translation": "롤 직경이 변할 때마다 장력을 확인하세요."
  },
  "we need to separate startup scrap from material rejected during steady production": {
    "name": "separate A from B / startup scrap",
    "type": "문장별 학습 해설",
    "meaning": "startup scrap은 초기 가동 때 발생한 폐기물이다. rejected during은 정상 생산 중 불합격된 소재를 수식한다.",
    "example": "Separate setup waste from defects found during the run.",
    "translation": "셋업 폐기물과 생산 중 발견된 불량품을 구분하세요."
  },
  "not only is the fixture easier to clean, but it also requires fewer adjustments": {
    "name": "not only 도치 / fixture",
    "type": "문장별 학습 해설",
    "meaning": "Not only가 문장 앞에 오면 is와 주어가 도치된다. fixture는 작업물을 고정하는 지그이며 fewer는 셀 수 있는 조정 횟수를 수식한다.",
    "example": "Not only is the jig lighter, but it also fits the new part.",
    "translation": "지그가 더 가벼울 뿐 아니라 새 부품에도 맞습니다."
  },
  "not only did the humidity fluctuate, but the air pressure also dropped": {
    "name": "not only did / fluctuate",
    "type": "문장별 학습 해설",
    "meaning": "과거 일반동사는 not only 뒤에서 did와 주어의 도치를 사용한다. fluctuate는 습도가 일정하지 않고 오르내렸다는 뜻이다.",
    "example": "Not only did the temperature rise, but the cooling flow also decreased.",
    "translation": "온도가 상승했을 뿐 아니라 냉각 유량도 감소했습니다."
  },
  "not only can the camera detect scratches, but it can also identify misplaced labels": {
    "name": "not only can / misplaced",
    "type": "문장별 학습 해설",
    "meaning": "조동사 can이 not only 뒤에서 주어보다 앞에 온다. misplaced labels는 잘못된 위치에 붙은 라벨이다.",
    "example": "Not only can the sensor detect gaps, but it can also flag overlaps.",
    "translation": "센서가 간격을 감지할 뿐 아니라 겹침도 표시할 수 있습니다."
  },
  "what concerns me is the residue that remains after the peel test": {
    "name": "what concerns me / residue",
    "type": "문장별 학습 해설",
    "meaning": "what concerns me는 내가 우려하는 사항을 주어로 만든다. residue는 박리 시험 후 남은 잔류물이다.",
    "example": "What concerns me is the adhesive left on the panel.",
    "translation": "제가 우려하는 것은 패널에 남은 접착제입니다."
  },
  "what concerns me is how quickly the coating loses its gloss": {
    "name": "how quickly / lose gloss",
    "type": "문장별 학습 해설",
    "meaning": "how quickly절은 광택이 얼마나 빨리 줄어드는지를 표현한다. 직접 질문과 달리 주어와 동사가 평서문 어순이다.",
    "example": "What concerns me is how quickly the surface dries.",
    "translation": "제가 우려하는 것은 표면이 얼마나 빨리 마르는지입니다."
  },
  "what concerns me is that the defect only appears near the end of the roll": {
    "name": "that절 / near the end",
    "type": "문장별 학습 해설",
    "meaning": "that절은 우려하는 사실을 설명한다. near the end of는 롤의 끝 부분이라는 위치를 지정한다.",
    "example": "What concerns me is that the bubbles appear only at startup.",
    "translation": "기포가 초기 가동 시에만 나타나는 것이 우려됩니다."
  },
  "what concerns me is the lack of traceability for the rejected batch": {
    "name": "lack of / traceability",
    "type": "문장별 학습 해설",
    "meaning": "lack of는 부족 또는 부재를 뜻한다. traceability는 배치의 이력과 소재 출처를 추적할 수 있는 능력이다.",
    "example": "The lack of traceability makes the complaint harder to investigate.",
    "translation": "추적성이 부족해 고객 불만의 원인을 조사하기가 더 어렵습니다."
  },
  "what concerns me is whether the sample was conditioned long enough": {
    "name": "whether / condition a sample",
    "type": "문장별 학습 해설",
    "meaning": "whether는 충분히 처리되었는지 여부를 나타낸다. condition은 시료를 정해진 온습도 등 시험 환경에 맞추는 전처리다.",
    "example": "Check whether the sample was conditioned overnight.",
    "translation": "시료가 밤사이 전처리되었는지 확인하세요."
  },
  "what concerns me is the gap between the two laboratories' readings": {
    "name": "gap between / laboratories'",
    "type": "문장별 학습 해설",
    "meaning": "gap은 두 시험기관의 측정값 차이이다. laboratories'는 복수명사 laboratories의 소유격이다.",
    "example": "Compare the two technicians' measurements.",
    "translation": "두 기술자의 측정값을 비교하세요."
  },
  "what concerns me is that our inspection misses defects under clear film": {
    "name": "miss defects / under",
    "type": "문장별 학습 해설",
    "meaning": "miss는 검사 과정에서 결함을 발견하지 못한다는 뜻이다. under clear film은 투명 필름 아래의 결함 위치를 뜻한다.",
    "example": "The camera misses small bubbles beneath the liner.",
    "translation": "카메라가 라이너 아래의 작은 기포를 놓칩니다."
  },
  "what concerns me is the unstable tension during a roll change": {
    "name": "unstable tension / during",
    "type": "문장별 학습 해설",
    "meaning": "unstable은 일정하지 않다는 뜻이며 tension은 원단 장력이다. during은 롤 교체 과정 중을 나타낸다.",
    "example": "Monitor the unstable tension during the splice.",
    "translation": "원단 연결 작업 중 불안정한 장력을 모니터링하세요."
  },
  "what concerns me is how the supplier handles returned material": {
    "name": "how절 / handle",
    "type": "문장별 학습 해설",
    "meaning": "how the supplier handles는 공급업체가 반품 소재를 어떻게 처리하는지 뜻한다. handle은 여기서 업무상 처리하다이다.",
    "example": "Ask how the supplier handles quarantined stock.",
    "translation": "공급업체가 격리 재고를 어떻게 처리하는지 물어보세요."
  },
  "what concerns me is the absence of a documented acceptance limit": {
    "name": "absence of / acceptance limit",
    "type": "문장별 학습 해설",
    "meaning": "absence of는 무엇이 없다는 뜻이다. documented acceptance limit은 문서로 정해진 합격 판정 한계값이다.",
    "example": "We need a documented limit for surface defects.",
    "translation": "표면 결함에 대한 문서화된 한계값이 필요합니다."
  },
  "the last thing i want is to release a batch with incomplete test records": {
    "name": "the last thing I want / release",
    "type": "문장별 학습 해설",
    "meaning": "the last thing I want는 가장 피하고 싶은 일을 강조한다. with incomplete test records는 배치의 시험 기록이 미완성인 상태를 뜻한다.",
    "example": "The last thing I want is to ship material without approval.",
    "translation": "승인 없이 소재를 출하하는 것은 가장 피하고 싶은 일입니다."
  },
  "were it not for the optical sensor, this defect would be difficult to detect": {
    "name": "were it not for / detect",
    "type": "문장별 학습 해설",
    "meaning": "If it were not for의 if를 생략한 가정법 도치다. 현재 광학 센서가 없다면 결함을 발견하기 어렵다는 의미다.",
    "example": "Were it not for the camera, the tiny scratch would be hard to spot.",
    "translation": "카메라가 없다면 미세한 흠집을 발견하기 어려울 것입니다."
  },
  "the more i learn about home ownership, the better prepared i feel to buy a place": {
    "name": "the more, the better / prepared",
    "type": "문장별 학습 해설",
    "meaning": "상관 비교급은 지식이 늘수록 준비가 더 된다고 느끼는 관계를 나타낸다. a place는 여기서 집을 의미한다.",
    "example": "The more I learn about mortgages, the more confident I feel.",
    "translation": "주택담보대출을 배울수록 자신감이 생겨요."
  },
  "the more i invest in my health, the stronger my confidence becomes": {
    "name": "invest in / stronger",
    "type": "문장별 학습 해설",
    "meaning": "invest in은 돈뿐 아니라 시간과 노력을 건강에 쓰는 뜻도 있다. stronger는 자신감의 증가를 나타낸다.",
    "example": "The more I exercise regularly, the more energetic I feel.",
    "translation": "규칙적으로 운동할수록 활력이 넘쳐요."
  },
  "the more i explore different careers, the clearer my priorities become": {
    "name": "explore careers / priorities",
    "type": "문장별 학습 해설",
    "meaning": "explore는 직업 선택지를 알아보고 경험한다는 뜻이다. priorities는 무엇을 더 중요하게 생각하는지 나타낸다.",
    "example": "The more jobs I research, the clearer my career goals become.",
    "translation": "직업을 조사할수록 진로 목표가 뚜렷해져요."
  },
  "the more i simplify my daily routine, the more energy i have for creative work": {
    "name": "simplify / energy for",
    "type": "문장별 학습 해설",
    "meaning": "일상에서 불필요한 절차를 줄인다는 뜻이다. energy for는 창작에 사용할 수 있는 체력이나 집중력을 나타낸다.",
    "example": "Simplify your routine to make room for writing.",
    "translation": "글을 쓸 여유를 만들도록 일과를 단순화하세요."
  },
  "the more i listen to my parents' stories, the closer i feel to them": {
    "name": "feel closer to / parents'",
    "type": "문장별 학습 해설",
    "meaning": "closer는 물리적 거리가 아니라 정서적 친밀감이다. parents'는 부모님의 이야기를 나타내는 복수 소유격이다.",
    "example": "I feel closer to my grandparents when we talk about their childhood.",
    "translation": "조부모님의 어린 시절 이야기를 나누면 더 가까워진 기분이에요."
  },
  "the more i build an emergency fund, the less vulnerable i feel to setbacks": {
    "name": "emergency fund / vulnerable to",
    "type": "문장별 학습 해설",
    "meaning": "emergency fund는 예상치 못한 지출에 대비한 비상자금이다. vulnerable to는 어려움에 취약하다는 뜻이다.",
    "example": "An emergency fund helps me feel less vulnerable to sudden expenses.",
    "translation": "비상자금이 있으면 갑작스러운 지출에 덜 취약하다고 느껴요."
  },
  "the more i travel independently, the better i become at adapting to change": {
    "name": "become better at -ing / adapt to",
    "type": "문장별 학습 해설",
    "meaning": "become better at은 특정 활동에 능숙해진다는 뜻이다. adapt to change는 변화에 적응하다는 표현이다.",
    "example": "I became better at navigating unfamiliar cities.",
    "translation": "낯선 도시에서 길을 찾는 데 더 능숙해졌어요."
  },
  "the more i ask for constructive feedback, the easier it becomes to improve my skills": {
    "name": "ask for / constructive feedback",
    "type": "문장별 학습 해설",
    "meaning": "constructive feedback은 개선에 도움이 되는 의견이다. it becomes easier to는 행동이 더 쉬워짐을 나타낸다.",
    "example": "Ask for feedback that helps you improve your presentation.",
    "translation": "발표를 개선하는 데 도움이 되는 의견을 요청하세요."
  },
  "if it weren't for my fear of failure, i'd be taking more creative risks": {
    "name": "if it weren't for / take risks",
    "type": "문장별 학습 해설",
    "meaning": "현재 실패에 대한 두려움이 없다면 더 과감하게 창작에 도전할 것이라는 가정법이다. I'd는 I would다.",
    "example": "If it weren't for my schedule, I'd be taking more art classes.",
    "translation": "일정만 아니면 미술 수업을 더 많이 듣고 있을 텐데요."
  },
  "were it not for my family's encouragement, i might abandon my plan to study abroad": {
    "name": "were it not for / abandon",
    "type": "문장별 학습 해설",
    "meaning": "현재 가족의 격려가 없다면 유학 계획을 포기할 수도 있다는 가정법 도치다. might는 가능성을 나타낸다.",
    "example": "Were it not for my mentor's support, I might give up on the project.",
    "translation": "멘토의 지원이 없다면 프로젝트를 포기할지도 몰라요."
  },
  "i'm setting aside my saturday mornings for english conversation practice": {
    "name": "set aside / for",
    "type": "문장별 학습 해설",
    "meaning": "set aside는 특정 목적으로 시간이나 돈을 따로 확보하는 뜻이다. 여기서는 토요일 오전 시간을 회화 연습용으로 비워 둔다.",
    "example": "I'm setting aside Sunday afternoon for reading.",
    "translation": "일요일 오후 시간을 독서용으로 비워 두고 있어요."
  },
  "i'm setting aside a portion of my income for professional training": {
    "name": "set aside / a portion of",
    "type": "문장별 학습 해설",
    "meaning": "a portion of는 전체 중 일부라는 뜻이다. professional training은 업무 역량을 높이기 위한 교육이다.",
    "example": "I set aside part of each paycheck for a certification course.",
    "translation": "급여를 받을 때마다 일부를 자격증 과정에 쓰려고 따로 모아요."
  },
  "i want to pay off the mortgage before i reach retirement age": {
    "name": "pay off / mortgage",
    "type": "문장별 학습 해설",
    "meaning": "pay off는 빚을 전액 상환한다는 뜻이다. mortgage는 주택을 담보로 한 대출이다.",
    "example": "I hope to pay off my car loan next year.",
    "translation": "내년에 자동차 대출을 전액 상환하고 싶어요."
  },
  "i finally paid off the loan that financed my first business": {
    "name": "pay off / finance",
    "type": "문장별 학습 해설",
    "meaning": "paid off는 빚을 전부 갚았다는 과거 표현이다. that financed는 첫 사업에 자금을 댄 대출을 수식한다.",
    "example": "I paid off the loan that covered my equipment costs.",
    "translation": "장비 비용을 충당했던 대출을 전액 갚았어요."
  },
  "if i were you, i'd define success before chasing a bigger salary": {
    "name": "if I were you / chase",
    "type": "문장별 학습 해설",
    "meaning": "상대방의 입장이라면 무엇을 할지 조언하는 가정법이다. chase는 여기서 더 높은 급여를 추구한다는 뜻이다.",
    "example": "If I were you, I'd decide what matters before accepting a promotion.",
    "translation": "나라면 승진을 수락하기 전에 무엇이 중요한지 정할 거예요."
  },
  "would it be possible to collect my oversized baggage in the arrivals hall": {
    "name": "would it be possible to / oversized baggage",
    "type": "문장별 학습 해설",
    "meaning": "가능 여부를 정중하게 묻는 구조다. oversized baggage는 일반 수하물 규격을 넘는 짐이며 collect는 수령하다이다.",
    "example": "Would it be possible to pick up my stroller near the baggage carousel?",
    "translation": "수하물 컨베이어 근처에서 유모차를 받을 수 있을까요?"
  },
  "would it be possible to wait here until the last shuttle arrives": {
    "name": "until / last shuttle",
    "type": "문장별 학습 해설",
    "meaning": "until은 어떤 사건까지 행동이 계속됨을 나타낸다. 마지막 셔틀이 도착할 때까지 기다려도 되는지 묻는다.",
    "example": "Would it be possible to stay inside until the taxi arrives?",
    "translation": "택시가 올 때까지 실내에 있어도 될까요?"
  },
  "do you happen to know which exit has an elevator to the curb": {
    "name": "happen to know / which exit",
    "type": "문장별 학습 해설",
    "meaning": "혹시 아는지 완곡하게 묻는다. which exit이 has의 주어이며 curb는 도로 가장자리 승하차 구역을 가리킨다.",
    "example": "Do you happen to know which entrance has a ramp?",
    "translation": "혹시 어느 입구에 경사로가 있는지 아세요?"
  },
  "do you happen to know whether this shuttle accepts contactless cards": {
    "name": "whether / contactless cards",
    "type": "문장별 학습 해설",
    "meaning": "whether는 셔틀이 결제를 받는지 여부를 묻는 간접의문절이다. contactless cards는 단말기에 갖다 대는 비접촉식 카드다.",
    "example": "Do you happen to know whether the bus accepts mobile payments?",
    "translation": "혹시 버스가 모바일 결제를 받는지 아세요?"
  },
  "do you happen to know where the oversized baggage counter is": {
    "name": "where 간접의문문 / counter",
    "type": "문장별 학습 해설",
    "meaning": "where 뒤에 주어 the oversized baggage counter와 동사 is가 평서문 어순으로 온다. counter는 업무 창구다.",
    "example": "Do you happen to know where the lost baggage desk is?",
    "translation": "혹시 분실 수하물 창구가 어디인지 아세요?"
  },
  "do you happen to know how often the parking tram runs": {
    "name": "how often / run",
    "type": "문장별 학습 해설",
    "meaning": "how often은 운행 빈도를 묻는다. run은 여기서 교통수단이 운행한다는 뜻이다.",
    "example": "Do you happen to know how often the airport train runs?",
    "translation": "혹시 공항 열차가 얼마나 자주 운행하는지 아세요?"
  },
  "do you happen to know if the rental car return has moved": {
    "name": "if / has moved",
    "type": "문장별 학습 해설",
    "meaning": "if는 조건이 아니라 변경되었는지 여부를 나타낸다. has moved는 현재 반납 장소가 달라졌을 가능성을 표현한다.",
    "example": "Do you happen to know if the pickup location has changed?",
    "translation": "혹시 승차 장소가 바뀌었는지 아세요?"
  },
  "do you happen to know which road avoids the construction zone": {
    "name": "which road / avoid",
    "type": "문장별 학습 해설",
    "meaning": "which road가 간접의문절의 주어다. avoid는 공사 구역을 통과하지 않고 우회한다는 뜻이다.",
    "example": "Do you happen to know which route avoids the toll road?",
    "translation": "혹시 유료도로를 피하는 경로가 어느 것인지 아세요?"
  },
  "do you happen to know when the terminal connector reopens": {
    "name": "when / reopen",
    "type": "문장별 학습 해설",
    "meaning": "when절은 터미널 연결 통로 또는 교통편이 언제 재개되는지를 묻는다. reopen은 닫혔던 시설이 다시 열리다이다.",
    "example": "Do you happen to know when the walkway reopens?",
    "translation": "혹시 보행 통로가 언제 다시 열리는지 아세요?"
  },
  "do you happen to know where i can meet a prearranged driver": {
    "name": "where I can / prearranged",
    "type": "문장별 학습 해설",
    "meaning": "간접의문문은 I can의 어순을 유지한다. prearranged는 미리 예약하거나 약속해 둔 것을 뜻한다.",
    "example": "Do you happen to know where I can meet my shuttle driver?",
    "translation": "혹시 셔틀 운전기사를 어디서 만날 수 있는지 아세요?"
  }
};
for(const [key,note] of Object.entries(notes))if(!target[key])target[key]=note;
})();

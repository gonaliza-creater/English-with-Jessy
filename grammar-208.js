// Context-specific notes for existing rows from the audit at 55d8e1430c98caea374d2c5a4b4736abfbd75943.
(function(){
const target=window.jessyGrammarExtra=window.jessyGrammarExtra||{};
const notes={
  "could you hand me a screwdriver": {
    "name": "hand + 사람 + 물건",
    "type": "문장별 학습 해설",
    "meaning": "hand는 여기서 물건을 손으로 건네주다라는 동사다. me는 받는 사람이고 a screwdriver는 건네는 물건이다.",
    "example": "Could you hand me the wrench?",
    "translation": "렌치를 건네주시겠어요?"
  },
  "could you tighten this handle": {
    "name": "tighten / handle",
    "type": "문장별 학습 해설",
    "meaning": "tighten은 헐거운 것을 단단히 조이다라는 뜻이다. handle은 문이나 도구의 손잡이를 가리킨다.",
    "example": "The cabinet handle needs tightening.",
    "translation": "수납장 손잡이를 조여야 해요."
  },
  "let's measure the opening first": {
    "name": "measure the opening",
    "type": "문장별 학습 해설",
    "meaning": "opening은 여기서 문이나 창문 등을 설치할 빈 공간이다. measure는 치수를 재다라는 뜻이다.",
    "example": "Measure the doorway before ordering the cabinet.",
    "translation": "수납장을 주문하기 전에 출입구 치수를 재세요."
  },
  "is this replacement part compatible": {
    "name": "compatible / replacement part",
    "type": "문장별 학습 해설",
    "meaning": "compatible은 기존 제품과 호환되는 상태를 말한다. 호환 대상을 명시할 때 compatible with를 쓴다.",
    "example": "Is this filter compatible with my vacuum?",
    "translation": "이 필터는 제 청소기와 호환되나요?"
  },
  "we should turn off the water supply first": {
    "name": "turn off the water supply",
    "type": "문장별 학습 해설",
    "meaning": "turn off는 흐르는 물이나 전원 등을 차단하다라는 구동사다. water supply는 여기서 수도 공급을 뜻한다.",
    "example": "Turn off the water supply before replacing the faucet.",
    "translation": "수도꼭지를 교체하기 전에 수도를 잠그세요."
  },
  "let's unplug the appliance before inspecting it": {
    "name": "unplug / before + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "unplug는 전원 플러그를 뽑다라는 뜻이다. before inspecting it은 그 가전제품을 점검하기 전에라는 시간 관계를 나타낸다.",
    "example": "Unplug the toaster before cleaning it.",
    "translation": "토스터를 청소하기 전에 전원 플러그를 뽑으세요."
  },
  "can this appliance be repaired": {
    "name": "can + be + 과거분사",
    "type": "문장별 학습 해설",
    "meaning": "can be repaired는 수리가 가능한지를 나타내는 조동사 수동태다. 수리 주체가 아닌 가전제품에 초점을 둔다.",
    "example": "Can this cracked screen be replaced?",
    "translation": "이 깨진 화면을 교체할 수 있나요?"
  },
  "is the repair covered under the appliance warranty": {
    "name": "be covered under a warranty",
    "type": "문장별 학습 해설",
    "meaning": "covered는 여기서 보증 범위에 포함되어 비용 지원을 받을 수 있다는 뜻이다. under는 적용되는 보증 조건을 나타낸다.",
    "example": "Labor is not covered under this warranty.",
    "translation": "이 보증에는 수리 인건비가 포함되지 않아요."
  },
  "how much will the replacement parts cost": {
    "name": "How much will ... cost?",
    "type": "문장별 학습 해설",
    "meaning": "cost는 비용이 들다라는 동사다. how much는 향후 교체 부품에 드는 금액을 묻는다.",
    "example": "How much will a new battery cost?",
    "translation": "새 배터리는 얼마인가요?"
  },
  "could you give me a written repair estimate": {
    "name": "written repair estimate",
    "type": "문장별 학습 해설",
    "meaning": "estimate는 확정 청구서가 아니라 예상 수리비 견적이다. written은 구두가 아닌 서면 형태임을 강조한다.",
    "example": "I'd like a written estimate before approving the repair.",
    "translation": "수리를 승인하기 전에 서면 견적서를 받고 싶어요."
  },
  "let's check whether the leak has stopped": {
    "name": "whether / has stopped",
    "type": "문장별 학습 해설",
    "meaning": "whether는 누수가 멈췄는지 여부를 나타낸다. has stopped는 현재까지 누수가 멈춘 상태인지 확인하는 현재완료다.",
    "example": "Check whether the pipe is still dripping.",
    "translation": "배관에서 여전히 물이 떨어지는지 확인하세요."
  },
  "could you review the maintenance manual": {
    "name": "review / maintenance manual",
    "type": "문장별 학습 해설",
    "meaning": "review는 자료를 검토하다라는 뜻이다. maintenance manual은 설비의 유지보수 절차와 기준을 담은 설명서다.",
    "example": "Review the inspection checklist with the technician.",
    "translation": "기술자와 함께 점검표를 검토하세요."
  },
  "could you confirm the replacement part number": {
    "name": "confirm / part number",
    "type": "문장별 학습 해설",
    "meaning": "confirm은 정보가 맞는지 확인하다라는 뜻이다. part number는 교체품의 규격을 식별하는 부품 번호다.",
    "example": "Confirm the model number before ordering the motor.",
    "translation": "모터를 주문하기 전에 모델 번호를 확인하세요."
  },
  "we need to contact the equipment manufacturer": {
    "name": "contact + 대상",
    "type": "문장별 학습 해설",
    "meaning": "contact는 연락하다라는 타동사이므로 뒤에 to를 붙이지 않는다. equipment manufacturer는 설비 제조사를 뜻한다.",
    "example": "Contact the supplier about the damaged sensor.",
    "translation": "손상된 센서에 대해 공급업체에 문의하세요."
  },
  "how long will the machine be out of service": {
    "name": "out of service",
    "type": "문장별 학습 해설",
    "meaning": "설비가 고장이나 정비로 가동되지 않는 상태를 뜻한다. how long은 그 상태가 지속될 시간을 묻는다.",
    "example": "The elevator will be out of service until noon.",
    "translation": "엘리베이터는 정오까지 운행하지 않습니다."
  },
  "could you estimate the repair downtime": {
    "name": "repair downtime",
    "type": "문장별 학습 해설",
    "meaning": "downtime은 설비가 정상 생산을 하지 못하는 정지 시간이다. estimate는 그 기간을 추산하다라는 뜻이다.",
    "example": "Unexpected downtime affected our output.",
    "translation": "예상치 못한 설비 정지 시간이 생산량에 영향을 미쳤습니다."
  },
  "we need to reschedule production during maintenance": {
    "name": "reschedule / during",
    "type": "문장별 학습 해설",
    "meaning": "reschedule은 이미 잡힌 일정을 다시 조정하다라는 뜻이다. during maintenance는 정비가 진행되는 기간을 나타낸다.",
    "example": "We rescheduled the trial run for Friday.",
    "translation": "시험 가동 일정을 금요일로 변경했습니다."
  },
  "we should update the preventive maintenance schedule": {
    "name": "preventive maintenance",
    "type": "문장별 학습 해설",
    "meaning": "preventive maintenance는 고장 후 수리와 달리 고장을 방지하기 위한 예방 정비다. update는 기존 일정을 최신 상태로 수정한다는 뜻이다.",
    "example": "Add the belt inspection to the preventive maintenance schedule.",
    "translation": "예방 정비 일정에 벨트 점검을 추가하세요."
  },
  "let's review the repair report at the next meeting": {
    "name": "at the next meeting",
    "type": "문장별 학습 해설",
    "meaning": "at은 여기서 검토가 이루어질 회의라는 특정 행사 시점을 나타낸다. repair report는 수리 결과와 조치 기록이다.",
    "example": "We'll discuss the root cause at the next meeting.",
    "translation": "다음 회의에서 근본 원인을 논의하겠습니다."
  },
  "i'd like to get to know you better": {
    "name": "get to know",
    "type": "문장별 학습 해설",
    "meaning": "get to know는 시간을 두고 상대를 알아 가다라는 뜻이다. better는 이미 아는 상대를 더 깊이 이해하고 싶다는 의미다.",
    "example": "I'd love to get to know your family.",
    "translation": "네 가족과도 더 가까워지고 싶어."
  },
  "would you like to go on a date with me": {
    "name": "go on a date",
    "type": "문장별 학습 해설",
    "meaning": "go on a date는 연애 목적으로 데이트하다라는 뜻이다. would you like to는 상대의 의사를 존중하며 제안하는 표현이다.",
    "example": "Would you like to go out for coffee sometime?",
    "translation": "언제 같이 커피 마시러 갈래요?"
  },
  "are you looking for a serious relationship": {
    "name": "look for / serious relationship",
    "type": "문장별 학습 해설",
    "meaning": "look for는 원하는 대상을 찾고 있다라는 뜻이다. serious relationship은 가벼운 만남보다 진지한 교제를 뜻한다.",
    "example": "I'm not looking for anything casual right now.",
    "translation": "지금은 가벼운 만남을 원하지 않아요."
  },
  "may i kiss you": {
    "name": "May I + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "may I는 상대방의 허락을 구하는 표현이다. 여기서는 신체 접촉에 앞서 동의를 묻는다.",
    "example": "May I hold your hand?",
    "translation": "네 손을 잡아도 될까?"
  },
  "i need some time to think": {
    "name": "time to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "some time은 일정한 여유 시간을 뜻한다. to think는 그 시간이 필요한 목적을 설명하며 즉답을 피할 때 쓸 수 있다.",
    "example": "I need a moment to collect my thoughts.",
    "translation": "생각을 정리할 시간이 잠깐 필요해요."
  },
  "can we talk about what happened yesterday": {
    "name": "what happened / talk about",
    "type": "문장별 학습 해설",
    "meaning": "what happened yesterday는 어제 일어난 일을 뜻하는 명사절이다. talk about 뒤에 대화 주제로 놓인다.",
    "example": "Let's talk about what went wrong.",
    "translation": "무엇이 잘못됐는지 이야기하자."
  },
  "i don't want jealousy to damage our relationship": {
    "name": "want + 목적어 + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "jealousy는 질투이고 damage는 손상시키다라는 뜻이다. don't want A to B는 A가 B하는 것을 원하지 않는다는 구조다.",
    "example": "I don't want stress to affect our friendship.",
    "translation": "스트레스가 우리 우정에 영향을 주지 않았으면 해."
  },
  "i want to build trust between us": {
    "name": "build trust",
    "type": "문장별 학습 해설",
    "meaning": "build trust는 관계 속에서 신뢰를 점차 쌓는다는 자연스러운 어휘 결합이다. between us는 두 사람 사이를 뜻한다.",
    "example": "Honest conversations help build trust.",
    "translation": "솔직한 대화는 신뢰를 쌓는 데 도움이 돼."
  },
  "let's plan our household budget together": {
    "name": "household budget",
    "type": "문장별 학습 해설",
    "meaning": "household budget은 가족의 생활비와 저축 등을 포함한 가계 예산이다. together는 공동으로 계획한다는 의미다.",
    "example": "Let's review our monthly expenses together.",
    "translation": "우리 월 지출을 함께 검토하자."
  },
  "let's celebrate our wedding anniversary": {
    "name": "wedding anniversary",
    "type": "문장별 학습 해설",
    "meaning": "anniversary는 특정 사건의 해마다 돌아오는 기념일이다. wedding anniversary는 결혼기념일을 뜻한다.",
    "example": "We booked a table for our anniversary.",
    "translation": "기념일을 위해 식당 자리를 예약했어요."
  },
  "let's discuss our plans for retirement": {
    "name": "plans for retirement",
    "type": "문장별 학습 해설",
    "meaning": "plans for는 어떤 목적이나 시기에 대비한 계획을 뜻한다. retirement는 직업 생활을 마친 은퇴 시기다.",
    "example": "We should discuss where we'd like to live after retirement.",
    "translation": "은퇴 후 어디에서 살고 싶은지 이야기해 보자."
  },
  "we need to agree on how to support our parents": {
    "name": "agree on / how to",
    "type": "문장별 학습 해설",
    "meaning": "agree on은 구체적인 방안에 합의하다라는 뜻이다. how to support는 부모님을 어떤 방식으로 부양하거나 도울지를 나타낸다.",
    "example": "Let's agree on how to share the caregiving duties.",
    "translation": "돌봄 부담을 어떻게 나눌지 합의하자."
  },
  "could we set aside some savings every month": {
    "name": "set aside",
    "type": "문장별 학습 해설",
    "meaning": "set aside는 돈이나 시간을 특정 목적으로 따로 떼어 두다라는 구동사다. 여기서는 매달 저축할 돈을 마련하는 뜻이다.",
    "example": "Let's set aside money for emergencies.",
    "translation": "비상시에 쓸 돈을 따로 모아 두자."
  },
  "i want to work through this together": {
    "name": "work through",
    "type": "문장별 학습 해설",
    "meaning": "work through는 어려움이나 문제를 단계적으로 다루어 해결해 나가다라는 뜻이다. this는 두 사람이 겪는 상황을 가리킨다.",
    "example": "We can work through our disagreements calmly.",
    "translation": "우리의 의견 차이를 차분히 풀어 갈 수 있어."
  },
  "thank you for standing by me": {
    "name": "stand by someone",
    "type": "문장별 학습 해설",
    "meaning": "stand by는 여기서 누군가의 곁을 지키며 지지하다라는 뜻이다. thank you for 뒤에는 동명사가 온다.",
    "example": "She stood by me during a difficult year.",
    "translation": "그녀는 힘든 한 해 동안 내 곁을 지켜 줬어."
  },
  "could you cover my shift tomorrow": {
    "name": "cover a shift",
    "type": "문장별 학습 해설",
    "meaning": "cover는 여기서 다른 사람 대신 근무하다라는 뜻이다. shift는 교대 근무 시간대를 가리킨다.",
    "example": "I'll cover your shift on Saturday.",
    "translation": "토요일에 네 근무를 대신할게."
  },
  "could you show me how this process works": {
    "name": "how + 주어 + 동사",
    "type": "문장별 학습 해설",
    "meaning": "how this process works는 공정이 어떻게 작동하는지를 뜻하는 간접의문문이다. how 뒤에 평서문 어순을 쓴다.",
    "example": "Can you show me how this scanner works?",
    "translation": "이 스캐너가 어떻게 작동하는지 보여 주시겠어요?"
  },
  "i'm still getting used to our team's workflow": {
    "name": "get used to + 명사",
    "type": "문장별 학습 해설",
    "meaning": "get used to는 새로운 환경에 익숙해지다라는 뜻이다. 여기서 to는 전치사이며 workflow는 팀의 작업 흐름이다.",
    "example": "I'm getting used to the new scheduling system.",
    "translation": "새 일정 관리 시스템에 익숙해지고 있어요."
  },
  "could we double-check each other's work": {
    "name": "double-check / each other's",
    "type": "문장별 학습 해설",
    "meaning": "double-check는 오류를 막기 위해 다시 확인하다라는 뜻이다. each other's는 서로 상대방의 것을 뜻하는 소유격이다.",
    "example": "Let's double-check each other's calculations.",
    "translation": "서로의 계산을 다시 확인합시다."
  },
  "let's keep this discussion professional": {
    "name": "keep + 목적어 + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "keep this discussion professional은 논의를 직업적이고 예의 있는 상태로 유지한다는 구조다. professional은 여기서 감정적 공격을 피하는 태도를 뜻한다.",
    "example": "Let's keep our feedback constructive.",
    "translation": "피드백은 건설적으로 합시다."
  },
  "could you let me finish my explanation": {
    "name": "let + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "let me finish는 내가 끝마치도록 허용해 달라는 뜻이다. let 뒤 목적격 me와 동사원형 finish가 온다.",
    "example": "Please let me explain what happened.",
    "translation": "무슨 일이 있었는지 제가 설명하게 해 주세요."
  },
  "we should clarify who owns each task": {
    "name": "own a task / 간접의문문",
    "type": "문장별 학습 해설",
    "meaning": "own은 업무 맥락에서 물건을 소유한다는 뜻이 아니라 담당 책임을 진다는 뜻이다. who owns each task는 각 업무 담당자가 누구인지를 나타낸다.",
    "example": "Let's clarify who owns the final approval.",
    "translation": "최종 승인 책임자가 누구인지 명확히 합시다."
  },
  "could you give me constructive feedback on my work": {
    "name": "constructive feedback on",
    "type": "문장별 학습 해설",
    "meaning": "constructive feedback은 개선에 도움이 되는 의견이다. on my work는 피드백 대상이며 feedback은 보통 불가산명사로 쓴다.",
    "example": "I'd appreciate feedback on my presentation.",
    "translation": "제 발표에 대한 피드백을 주시면 감사하겠습니다."
  },
  "let's give credit to everyone who helped": {
    "name": "give credit to",
    "type": "문장별 학습 해설",
    "meaning": "give credit to는 기여한 사람의 공로를 인정하다라는 뜻이다. who helped는 everyone을 수식한다.",
    "example": "We should give credit to the design team.",
    "translation": "디자인팀의 공로를 인정해야 합니다."
  },
  "could we keep the office noise down": {
    "name": "keep the noise down",
    "type": "문장별 학습 해설",
    "meaning": "keep ... down은 소음이나 수준을 낮게 유지하다라는 표현이다. 사무실에서 정중하게 소리를 줄이자고 요청할 때 쓴다.",
    "example": "Please keep the volume down during the call.",
    "translation": "통화 중에는 음량을 낮춰 주세요."
  },
  "would you like to grab lunch with the team": {
    "name": "grab lunch",
    "type": "문장별 학습 해설",
    "meaning": "grab lunch는 가볍게 점심을 먹다라는 일상적인 미국식 표현이다. grab은 여기서 물리적으로 움켜쥐다라는 뜻이 아니다.",
    "example": "Want to grab coffee after the meeting?",
    "translation": "회의 후에 커피 한잔할래요?"
  },
  "let's stay in touch after you leave": {
    "name": "stay in touch",
    "type": "문장별 학습 해설",
    "meaning": "stay in touch는 연락을 계속 주고받다라는 관용표현이다. after you leave는 퇴사 등으로 떠난 이후를 나타낸다.",
    "example": "Let's stay in touch when you move abroad.",
    "translation": "해외로 이사 가도 계속 연락하자."
  },
  "i need to focus on this task for a while": {
    "name": "focus on / for a while",
    "type": "문장별 학습 해설",
    "meaning": "focus on은 주의를 특정 대상에 집중하다라는 뜻이다. for a while은 잠시 동안이라는 지속 시간을 나타낸다.",
    "example": "I need to focus on the report this afternoon.",
    "translation": "오늘 오후에는 보고서에 집중해야 해요."
  },
  "could we resolve this issue without involving the whole team": {
    "name": "without + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "without involving은 팀 전체를 관여시키지 않고라는 뜻이다. resolve는 문제를 해결하다라는 비교적 격식 있는 동사다.",
    "example": "Can we settle this without interrupting production?",
    "translation": "생산을 중단하지 않고 이 문제를 해결할 수 있을까요?"
  },
  "could you clarify my priorities for this week": {
    "name": "clarify priorities",
    "type": "문장별 학습 해설",
    "meaning": "clarify는 불명확한 것을 분명하게 하다라는 뜻이다. priorities는 먼저 처리해야 할 중요 업무들이다.",
    "example": "Which of these requests should take priority?",
    "translation": "이 요청들 중 어느 것을 우선해야 하나요?"
  },
  "let me know if you encounter any obstacles": {
    "name": "let me know if / encounter",
    "type": "문장별 학습 해설",
    "meaning": "let me know는 알려 달라는 표현이다. if는 장애물이 생길 경우라는 조건을 나타내고 encounter는 문제를 맞닥뜨리다라는 뜻이다.",
    "example": "Let me know if you run into any delays.",
    "translation": "지연 문제가 생기면 알려 주세요."
  },
  "could we discuss a more realistic deadline": {
    "name": "realistic deadline",
    "type": "문장별 학습 해설",
    "meaning": "realistic은 실제 여건에서 달성 가능한이라는 뜻이다. more는 기존 마감일보다 현실적인 대안을 논의하자는 비교 의미다.",
    "example": "We need a realistic timeline for the installation.",
    "translation": "설치에 현실적인 일정이 필요합니다."
  },
  "let's focus on preventing the problem from recurring": {
    "name": "prevent A from + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "prevent A from B-ing는 A가 B하는 일을 막다라는 구조다. recur는 문제가 다시 발생하다라는 뜻이다.",
    "example": "The new check prevents the defect from recurring.",
    "translation": "새 점검 절차는 결함의 재발을 방지합니다."
  },
  "do i have the authority to approve this expense": {
    "name": "authority to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "authority는 공식적인 권한을 뜻한다. to approve는 어떤 권한인지 설명하며 비용 승인 권한을 묻는 문장이다.",
    "example": "Who has the authority to sign this contract?",
    "translation": "이 계약에 서명할 권한은 누구에게 있나요?"
  },
  "could you provide guidance on this decision": {
    "name": "provide guidance on",
    "type": "문장별 학습 해설",
    "meaning": "guidance는 판단을 돕는 지침이나 조언으로 보통 불가산명사다. on은 조언받고자 하는 결정의 주제를 나타낸다.",
    "example": "I'd welcome your guidance on handling the complaint.",
    "translation": "불만 사항을 처리하는 방법에 대해 조언해 주시면 좋겠습니다."
  },
  "let's schedule a one-on-one meeting": {
    "name": "one-on-one meeting",
    "type": "문장별 학습 해설",
    "meaning": "one-on-one은 두 사람이 개별적으로 진행하는 것을 뜻한다. 상사와 부하 직원의 면담 등에 쓰인다.",
    "example": "We have a one-on-one check-in every month.",
    "translation": "매달 일대일 면담을 합니다."
  },
  "i'd like to discuss my career development": {
    "name": "career development",
    "type": "문장별 학습 해설",
    "meaning": "career development는 장기적인 직업 능력 개발과 경력 성장을 뜻한다. discuss는 뒤에 about 없이 주제를 바로 목적어로 취한다.",
    "example": "I'd like to discuss opportunities for advancement.",
    "translation": "승진이나 성장 기회에 대해 이야기하고 싶습니다."
  },
  "could we review my performance objectives": {
    "name": "performance objectives",
    "type": "문장별 학습 해설",
    "meaning": "performance objectives는 평가 기간에 달성해야 하는 구체적 업무 목표다. review는 목표의 적절성과 진행 상황을 검토하다라는 뜻이다.",
    "example": "Let's update your performance objectives for next quarter.",
    "translation": "다음 분기 업무 성과 목표를 갱신합시다."
  },
  "i need more specific feedback to improve": {
    "name": "specific feedback / to부정사 목적",
    "type": "문장별 학습 해설",
    "meaning": "specific은 막연하지 않고 구체적이라는 뜻이다. to improve는 더 나아지기 위해라는 목적을 나타낸다.",
    "example": "Could you point out one area I need to improve?",
    "translation": "제가 개선해야 할 부분 한 가지를 짚어 주시겠어요?"
  },
  "i'd like to raise a workplace concern confidentially": {
    "name": "raise a concern / confidentially",
    "type": "문장별 학습 해설",
    "meaning": "raise a concern은 우려나 문제를 공식적으로 제기하다라는 뜻이다. confidentially는 내용을 비밀로 유지하는 방식으로라는 의미다.",
    "example": "I'd like to report this incident confidentially.",
    "translation": "이 사건을 비공개로 신고하고 싶습니다."
  },
  "thank you for trusting me with this responsibility": {
    "name": "trust someone with something",
    "type": "문장별 학습 해설",
    "meaning": "trust A with B는 A를 믿고 B를 맡기다라는 뜻이다. with this responsibility는 맡겨진 책임을 나타낸다.",
    "example": "Thank you for trusting me with the project.",
    "translation": "저를 믿고 프로젝트를 맡겨 주셔서 감사합니다."
  },
  "can i audit a course without receiving academic credit": {
    "name": "audit a course / academic credit",
    "type": "문장별 학습 해설",
    "meaning": "대학에서 audit a course는 정규 학점을 받지 않고 수업을 청강하다라는 뜻이다. 회계 감사를 뜻하는 audit와 구별한다.",
    "example": "I'd like to audit the lecture this semester.",
    "translation": "이번 학기에 그 강의를 청강하고 싶어요."
  },
  "is the prerequisite waived for transfer students": {
    "name": "prerequisite / be waived",
    "type": "문장별 학습 해설",
    "meaning": "prerequisite는 수강 전 충족해야 할 선수과목 등의 요건이다. be waived는 해당 요건이 면제된다는 수동태다.",
    "example": "The fee may be waived for eligible applicants.",
    "translation": "자격을 충족하는 지원자는 수수료가 면제될 수 있어요."
  },
  "can i change my major without extending my graduation date": {
    "name": "change one's major / without",
    "type": "문장별 학습 해설",
    "meaning": "major는 대학 전공이며 change my major는 전공을 바꾸다라는 뜻이다. without extending은 졸업 시기를 늦추지 않고라는 조건이다.",
    "example": "Can I switch majors and still graduate on time?",
    "translation": "전공을 바꾸고도 제때 졸업할 수 있나요?"
  },
  "can i audit the course without receiving academic credit": {
    "name": "audit the course / the",
    "type": "문장별 학습 해설",
    "meaning": "audit는 대학 수업을 학점 없이 청강하다라는 뜻이다. the course는 이미 대화에서 언급한 특정 과목을 가리킨다.",
    "example": "Is permission required to audit this course?",
    "translation": "이 과목을 청강하려면 허가가 필요한가요?"
  },
  "how many fittings are included in the price": {
    "name": "fitting / be included in",
    "type": "문장별 학습 해설",
    "meaning": "fitting은 의류를 몸에 맞춰 입어 보고 조정할 부분을 확인하는 과정이다. included in the price는 별도 비용 없이 가격에 포함된다는 뜻이다.",
    "example": "Does the package include a final fitting?",
    "translation": "패키지에 최종 피팅이 포함되나요?"
  },
  "could i try walking in the dress before deciding": {
    "name": "try + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "try walking은 실제 걸어 보는 시험적 행동을 뜻한다. before deciding은 드레스 선택을 확정하기 전이라는 의미다.",
    "example": "Try sitting down in the gown before buying it.",
    "translation": "드레스를 사기 전에 입은 채 앉아 보세요."
  },
  "is the train detachable": {
    "name": "train / detachable",
    "type": "문장별 학습 해설",
    "meaning": "웨딩드레스에서 train은 바닥에 길게 늘어진 뒷자락을 뜻하며 기차가 아니다. detachable은 분리할 수 있는이라는 형용사다.",
    "example": "Does this gown have a detachable train?",
    "translation": "이 드레스는 뒷자락을 분리할 수 있나요?"
  },
  "when will the final alterations be finished": {
    "name": "alterations / will be finished",
    "type": "문장별 학습 해설",
    "meaning": "alterations는 의류의 길이나 치수를 맞추는 수선 작업이다. will be finished는 작업이 언제 완료될지를 묻는 미래 수동태다.",
    "example": "The alterations should be ready by Thursday.",
    "translation": "수선은 목요일까지 완료될 예정이에요."
  },
  "we need to account for the bend allowance before cutting the blank": {
    "name": "account for / bend allowance",
    "type": "문장별 학습 해설",
    "meaning": "account for는 계산에 반영하다라는 뜻이다. bend allowance는 판금 절곡부의 전개 길이 계산에 반영하는 굽힘 여유 길이이며 blank는 가공 전 소재다.",
    "example": "Account for material thickness when calculating the flat pattern.",
    "translation": "전개도를 계산할 때 소재 두께를 반영하세요."
  },
  "can you confirm that my middle name matches the reservation": {
    "name": "match / that절",
    "type": "문장별 학습 해설",
    "meaning": "match는 두 정보가 일치하다라는 뜻이다. that절은 확인할 내용으로, 항공권 예약 정보와 중간 이름의 일치 여부를 묻는다.",
    "example": "Make sure the name matches your passport.",
    "translation": "이름이 여권과 일치하는지 확인하세요."
  },
  "can i check this stroller at the gate instead of at the counter": {
    "name": "check a stroller / instead of",
    "type": "문장별 학습 해설",
    "meaning": "check는 항공 여행에서 짐을 위탁하다라는 뜻이다. gate는 탑승구이며 instead of는 카운터 대신 탑승구에서라는 대안을 나타낸다.",
    "example": "Can I gate-check my folding stroller?",
    "translation": "접이식 유모차를 탑승구에서 위탁할 수 있나요?"
  },
  "is the bag drop deadline different from the check-in deadline": {
    "name": "bag drop deadline / different from",
    "type": "문장별 학습 해설",
    "meaning": "bag drop은 위탁수하물을 맡기는 절차다. different from은 두 마감 시각이 서로 다른지 비교하는 표현이다.",
    "example": "The boarding deadline is different from the departure time.",
    "translation": "탑승 마감 시각은 출발 시각과 달라요."
  },
  "can you print both boarding passes on separate sheets": {
    "name": "both / separate sheets",
    "type": "문장별 학습 해설",
    "meaning": "both는 탑승권 두 장 모두를 뜻한다. on separate sheets는 각각 다른 종이에 인쇄해 달라는 요청이다.",
    "example": "Please print the receipts on separate sheets.",
    "translation": "영수증을 각각 다른 종이에 인쇄해 주세요."
  },
  "is there a charge to change my seat at the counter": {
    "name": "a charge to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "charge는 여기서 서비스 수수료다. to change my seat는 어떤 서비스에 대한 비용인지 설명한다.",
    "example": "Is there a fee to upgrade my seat?",
    "translation": "좌석을 업그레이드하는 데 수수료가 있나요?"
  },
  "could you make sure the luggage receipt shows the correct final destination": {
    "name": "make sure / final destination",
    "type": "문장별 학습 해설",
    "meaning": "make sure는 정보가 정확한지 확인하다라는 표현이다. final destination은 수하물이 최종적으로 도착해야 할 목적지다.",
    "example": "Make sure the baggage tag shows Seattle.",
    "translation": "수하물 태그에 시애틀이 표시되어 있는지 확인해 주세요."
  },
  "can you confirm that both passengers are checked in": {
    "name": "be checked in",
    "type": "문장별 학습 해설",
    "meaning": "are checked in은 두 승객의 탑승 수속이 완료된 상태라는 뜻이다. both는 두 명 모두를 가리킨다.",
    "example": "We're checked in, but we still need to drop off our bags.",
    "translation": "탑승 수속은 끝났지만 아직 짐을 맡겨야 해요."
  },
  "is there a separate counter for passengers traveling with oversized baggage": {
    "name": "oversized baggage / traveling with",
    "type": "문장별 학습 해설",
    "meaning": "oversized baggage는 일반 규격을 초과하는 수하물이다. traveling with는 passengers를 수식하며 해당 짐을 가지고 여행하는 승객을 뜻한다.",
    "example": "Where should I take my oversized suitcase?",
    "translation": "규격을 초과한 여행 가방은 어디로 가져가야 하나요?"
  },
  "could you check if there's an empty seat next to my child": {
    "name": "check if / next to",
    "type": "문장별 학습 해설",
    "meaning": "check if는 어떤 조건이 충족되는지 확인해 달라는 표현이다. next to는 바로 옆이라는 위치 관계를 나타낸다.",
    "example": "Could you check if there's a seat next to my husband?",
    "translation": "제 남편 옆에 빈자리가 있는지 확인해 주시겠어요?"
  },
  "can i check the bag to an intermediate destination instead of the final airport": {
    "name": "check a bag to / intermediate destination",
    "type": "문장별 학습 해설",
    "meaning": "check a bag to는 짐을 특정 공항까지 위탁하다라는 뜻이다. intermediate destination은 최종 목적지 이전의 경유지를 말한다.",
    "example": "Can I collect my bag during the layover?",
    "translation": "경유 중에 짐을 찾을 수 있나요?"
  },
  "will the baggage allowance be different on the partner airline's flight": {
    "name": "baggage allowance / partner airline",
    "type": "문장별 학습 해설",
    "meaning": "baggage allowance는 허용되는 수하물의 무게나 개수 등 기준이다. partner airline은 제휴 항공사를 뜻한다.",
    "example": "Does my baggage allowance apply to the connecting flight?",
    "translation": "제 수하물 허용량이 연결편에도 적용되나요?"
  },
  "can you tell me whether the gate printed here is still current": {
    "name": "whether / still current",
    "type": "문장별 학습 해설",
    "meaning": "whether는 탑승구 정보가 유효한지 여부를 묻는 간접의문문을 이끈다. current는 여기서 최신이며 아직 유효하다는 뜻이다.",
    "example": "Is the departure time on this ticket still current?",
    "translation": "이 항공권에 표시된 출발 시각이 아직 유효한가요?"
  },
  "can you confirm that both flights are on the same reservation": {
    "name": "on the same reservation",
    "type": "문장별 학습 해설",
    "meaning": "on은 예약 기록에 포함되어 있다는 의미로 쓰인다. 두 항공편이 하나의 예약에 묶여 있는지 확인하는 질문이다.",
    "example": "Are all three passengers on the same reservation?",
    "translation": "세 승객이 모두 같은 예약에 포함되어 있나요?"
  },
  "can you print a boarding pass for the connecting flight as well": {
    "name": "connecting flight / as well",
    "type": "문장별 학습 해설",
    "meaning": "connecting flight는 경유지에서 갈아타는 연결편이다. as well은 기존 탑승권 외에 추가로 발급해 달라는 뜻이다.",
    "example": "Could I get a receipt for the baggage fee as well?",
    "translation": "수하물 요금 영수증도 받을 수 있을까요?"
  },
  "can you attach a fragile sticker to this suitcase": {
    "name": "attach A to B / fragile",
    "type": "문장별 학습 해설",
    "meaning": "attach는 A를 B에 부착하다라는 뜻이다. fragile sticker는 파손에 주의해 달라는 표시 스티커다.",
    "example": "Please attach the baggage tag to the handle.",
    "translation": "수하물 태그를 손잡이에 달아 주세요."
  },
  "can i move some items to my carry-on before you weigh this bag again": {
    "name": "carry-on / before + 절",
    "type": "문장별 학습 해설",
    "meaning": "carry-on은 기내에 휴대하는 가방이다. before you weigh는 직원이 다시 무게를 재기 전에라는 시간절이다.",
    "example": "I'll transfer the charger to my carry-on.",
    "translation": "충전기를 기내 휴대 가방으로 옮길게요."
  },
  "where can i weigh my suitcase before joining the check-in line": {
    "name": "weigh / join the line",
    "type": "문장별 학습 해설",
    "meaning": "weigh는 물건의 무게를 재다라는 뜻이다. join the check-in line은 탑승 수속 대기 줄에 합류하다라는 표현이다.",
    "example": "Is there a scale near the bag drop counter?",
    "translation": "수하물 위탁 카운터 근처에 저울이 있나요?"
  },
  "would you mind if i checked the weight of my carry-on here": {
    "name": "Would you mind if + 과거형",
    "type": "문장별 학습 해설",
    "meaning": "checked는 과거 사실이 아니라 현재의 허락을 완곡하게 요청하는 형태다. carry-on은 기내 휴대 수하물이다.",
    "example": "Would you mind if I used this scale?",
    "translation": "이 저울을 사용해도 괜찮을까요?"
  },
  "would you mind checking whether my reservation includes airport pickup": {
    "name": "Would you mind + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "checking은 상대에게 확인을 부탁하는 동명사다. whether절은 예약에 공항 픽업 서비스가 포함되는지라는 확인 내용을 나타낸다.",
    "example": "Would you mind checking whether breakfast is included?",
    "translation": "아침 식사가 포함되는지 확인해 주시겠어요?"
  },
  "i hope we can leave our luggage somewhere while the room is being prepared": {
    "name": "while / is being prepared",
    "type": "문장별 학습 해설",
    "meaning": "while은 두 상황이 동시에 진행되는 동안을 뜻한다. is being prepared는 객실 준비가 진행 중임을 나타내는 현재진행 수동태다.",
    "example": "Can we wait in the lobby while our room is being cleaned?",
    "translation": "객실을 청소하는 동안 로비에서 기다려도 될까요?"
  },
  "is it okay if i pay the incidental deposit with a different card": {
    "name": "incidental deposit / Is it okay if",
    "type": "문장별 학습 해설",
    "meaning": "incidental deposit은 호텔에서 부대비용 발생 가능성에 대비해 받는 보증금이다. Is it okay if는 다른 카드 사용이 허용되는지 묻는다.",
    "example": "Can I use a different card for the room deposit?",
    "translation": "객실 보증금에 다른 카드를 사용해도 되나요?"
  }
};
for(const [key,note] of Object.entries(notes))if(!Object.prototype.hasOwnProperty.call(target,key))target[key]=note;
})();

// Context-specific notes from the missingDirect audit at 8531336aae1101a76d738eea216a27881d352565.
(function(){
 const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
 const notes={
  "we need to replace the worn bearing": {
    "name": "worn bearing",
    "type": "문장별 학습 해설",
    "meaning": "worn은 wear의 과거분사로 마모된 상태를 뜻한다. bearing은 회전축을 지지하는 베어링이다.",
    "example": "A worn bearing can make the motor noisy.",
    "translation": "마모된 베어링은 모터 소음의 원인이 될 수 있어요."
  },
  "could you verify the alignment of the guide rollers": {
    "name": "alignment",
    "type": "문장별 학습 해설",
    "meaning": "alignment는 롤러 등의 위치와 방향이 기준에 맞게 정렬된 상태이다. verify는 기준과 대조해 확인하는 동사다.",
    "example": "Verify the roller alignment after installation.",
    "translation": "설치 후 롤러 정렬 상태를 확인하세요."
  },
  "we need to lock out the equipment before maintenance begins": {
    "name": "lock out",
    "type": "문장별 학습 해설",
    "meaning": "정비 전에 에너지원을 격리하고 잠가 예기치 않은 가동을 방지한다는 산업안전 표현이다.",
    "example": "Only authorized staff may remove the lockout device.",
    "translation": "승인된 작업자만 잠금 장치를 제거할 수 있습니다."
  },
  "we should investigate why the sensor keeps losing its signal": {
    "name": "keep -ing",
    "type": "문장별 학습 해설",
    "meaning": "keep losing은 신호 손실이 반복됨을 뜻한다. why 이하 간접의문문은 주어 뒤에 동사를 둔다.",
    "example": "The monitor keeps losing its connection.",
    "translation": "모니터 연결이 자꾸 끊겨요."
  },
  "we need to investigate the recurring alarm before restarting": {
    "name": "recurring",
    "type": "문장별 학습 해설",
    "meaning": "recurring은 반복해서 발생하는 상태를 나타낸다. before restarting은 재가동 전에라는 뜻이다.",
    "example": "The recurring fault needs a closer review.",
    "translation": "반복되는 고장은 더 자세히 검토해야 합니다."
  },
  "we should check the alignment of the guide rollers during the next shutdown": {
    "name": "during the shutdown",
    "type": "문장별 학습 해설",
    "meaning": "during 뒤에는 기간이나 사건을 나타내는 명사구가 온다. shutdown은 설비 가동 중단이다.",
    "example": "Inspect the rollers during the scheduled outage.",
    "translation": "예정된 가동 중단 중에 롤러를 점검하세요."
  },
  "we should schedule the alignment check during the planned shutdown": {
    "name": "schedule",
    "type": "문장별 학습 해설",
    "meaning": "schedule은 점검 일정을 잡는 동사다. planned shutdown은 계획된 정지이며 갑작스러운 고장과 구별된다.",
    "example": "Schedule the inspection for Friday morning.",
    "translation": "금요일 오전으로 점검 일정을 잡으세요."
  },
  "we need to confirm that the replacement sensor is compatible with the existing input module": {
    "name": "compatible with",
    "type": "문장별 학습 해설",
    "meaning": "compatible with는 기존 부품과 호환된다는 뜻이다. that절은 confirm의 목적어다.",
    "example": "Is this connector compatible with the control panel?",
    "translation": "이 커넥터는 제어반과 호환되나요?"
  },
  "can we compare the vibration spectrum with the baseline reading": {
    "name": "compare A with B",
    "type": "문장별 학습 해설",
    "meaning": "vibration spectrum은 주파수별 진동 성분이며 baseline reading은 비교 기준 측정값이다.",
    "example": "Compare today's readings with the initial measurements.",
    "translation": "오늘 측정값을 최초 측정값과 비교하세요."
  },
  "we need to identify which interlock triggered the shutdown": {
    "name": "interlock / trigger",
    "type": "문장별 학습 해설",
    "meaning": "interlock은 조건이 충족되지 않을 때 작동을 제한하는 연동 보호 기능이다. trigger는 정지를 유발한다는 뜻이다.",
    "example": "Identify which alarm triggered the stop.",
    "translation": "어떤 경보가 정지를 유발했는지 확인하세요."
  },
  "could we extend the payment terms to sixty days": {
    "name": "extend A to B",
    "type": "문장별 학습 해설",
    "meaning": "결제 조건의 지급 기한을 60일로 연장하자는 협상 표현이다. extend to는 새 한계를 나타낸다.",
    "example": "Could we extend the delivery deadline to Friday?",
    "translation": "납품 기한을 금요일까지 연장할 수 있을까요?"
  },
  "let's distinguish the binding terms from the nonbinding estimates": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "binding은 법적 구속력이 있는, nonbinding은 구속력이 없는이라는 뜻이다. 둘을 구분한다.",
    "example": "Distinguish confirmed orders from preliminary inquiries.",
    "translation": "확정 주문과 예비 문의를 구분하세요."
  },
  "could we specify how currency fluctuations will be handled": {
    "name": "specify / be handled",
    "type": "문장별 학습 해설",
    "meaning": "specify는 조건을 구체적으로 명시한다는 뜻이다. will be handled는 향후 처리 방식에 대한 수동태다.",
    "example": "Specify how additional fees will be handled.",
    "translation": "추가 비용 처리 방식을 명시하세요."
  },
  "could we agree on a cure period before either party can terminate": {
    "name": "cure period",
    "type": "문장별 학습 해설",
    "meaning": "계약상 위반을 시정할 수 있도록 주는 기간이다. 의료의 치료 기간이 아니다.",
    "example": "The contract allows a ten-day cure period.",
    "translation": "계약은 열흘의 시정 기간을 허용합니다."
  },
  "our counterproposal is contingent on a longer purchase commitment": {
    "name": "contingent on",
    "type": "문장별 학습 해설",
    "meaning": "어떤 조건이 성립해야 효력이 있다는 뜻이다. counterproposal은 상대 제안에 대한 수정 제안이다.",
    "example": "The discount is contingent on advance payment.",
    "translation": "할인은 선결제를 조건으로 합니다."
  },
  "could we cap the annual price adjustment at an agreed percentage": {
    "name": "cap A at B",
    "type": "문장별 학습 해설",
    "meaning": "인상 또는 조정의 상한을 특정 값으로 제한한다는 뜻이다. agreed는 합의된을 의미한다.",
    "example": "Can we cap the service fee at a fixed amount?",
    "translation": "서비스 수수료의 상한을 고정 금액으로 정할 수 있을까요?"
  },
  "let's confirm that the final document supersedes all earlier drafts": {
    "name": "supersede",
    "type": "문장별 학습 해설",
    "meaning": "새 문서가 이전 초안을 대체하고 우선 적용된다는 격식 있는 표현이다.",
    "example": "This amendment supersedes the previous schedule.",
    "translation": "이 수정 계약은 이전 일정을 대체합니다."
  },
  "could we clarify when ownership of the goods transfers to the buyer": {
    "name": "transfer to",
    "type": "문장별 학습 해설",
    "meaning": "상품 소유권이 매수인에게 이전되는 시점을 묻는다. when절은 간접의문문이다.",
    "example": "Clarify when the deposit becomes nonrefundable.",
    "translation": "보증금이 반환 불가로 바뀌는 시점을 명확히 하세요."
  },
  "let's define which expenses require prior written approval": {
    "name": "prior written approval",
    "type": "문장별 학습 해설",
    "meaning": "비용 발생 전에 서면으로 승인을 받는다는 뜻이다. prior는 사전의라는 형용사다.",
    "example": "Travel expenses require prior written approval.",
    "translation": "출장 경비는 사전 서면 승인이 필요합니다."
  },
  "can we agree on a process for resolving disputed invoices": {
    "name": "disputed invoices",
    "type": "문장별 학습 해설",
    "meaning": "금액이나 청구 근거에 이의가 제기된 송장을 뜻한다. resolve는 분쟁을 해결한다는 의미다.",
    "example": "We resolved the disputed charge yesterday.",
    "translation": "어제 이의가 제기된 청구 금액 문제를 해결했습니다."
  },
  "i'd like to learn to manage a team without losing touch with the people doing the work": {
    "name": "lose touch with",
    "type": "문장별 학습 해설",
    "meaning": "사람들과 교류하거나 현장 사정을 이해하는 연결을 잃는다는 뜻이다. 여기서는 관리자와 실무자의 관계를 말한다.",
    "example": "Don't lose touch with your frontline staff.",
    "translation": "현장 직원들과의 소통을 놓치지 마세요."
  },
  "i want to become the kind of person who keeps learning even after formal education ends": {
    "name": "the kind of person who",
    "type": "문장별 학습 해설",
    "meaning": "어떤 성향의 사람이 되고 싶은지 설명하는 관계절이다. formal education은 정규 교육이다.",
    "example": "She's the kind of person who asks thoughtful questions.",
    "translation": "그녀는 깊이 생각한 질문을 하는 사람이에요."
  },
  "i'm trying to make reading a daily habit instead of something i do only on vacation": {
    "name": "make A B",
    "type": "문장별 학습 해설",
    "meaning": "reading을 daily habit으로 만드는 5형식 구조다. instead of는 대안이나 대비를 나타낸다.",
    "example": "Make walking a daily habit rather than a weekend activity.",
    "translation": "걷기를 주말 활동이 아니라 매일의 습관으로 만드세요."
  },
  "i'd like to keep a household budget without feeling deprived": {
    "name": "feel deprived",
    "type": "문장별 학습 해설",
    "meaning": "필요하거나 원하는 것을 누리지 못한다는 느낌을 뜻한다. household budget은 가계 예산이다.",
    "example": "I can save money without feeling deprived.",
    "translation": "부족하다는 느낌 없이 저축할 수 있어요."
  },
  "i'd rather build a steady business than chase quick profits": {
    "name": "would rather A than B",
    "type": "문장별 학습 해설",
    "meaning": "B보다 A를 선호한다는 표현으로 두 동작을 동사원형으로 연결한다. chase는 이익을 좇는다는 뜻이다.",
    "example": "I'd rather grow slowly than take on too much debt.",
    "translation": "과도한 빚을 지느니 천천히 성장하고 싶어요."
  },
  "my goal is to negotiate confidently in english": {
    "name": "goal is to",
    "type": "문장별 학습 해설",
    "meaning": "to부정사가 goal의 구체적인 내용을 설명한다. confidently는 negotiate의 방식을 나타내는 부사다.",
    "example": "My goal is to lead a meeting in English.",
    "translation": "제 목표는 영어로 회의를 진행하는 것입니다."
  },
  "i want to be able to help my parents without borrowing money": {
    "name": "be able to",
    "type": "문장별 학습 해설",
    "meaning": "원하는 능력이나 상황을 표현하는 구조다. without borrowing은 돈을 빌리지 않고라는 뜻이다.",
    "example": "I want to be able to pay my own rent.",
    "translation": "제 월세를 스스로 낼 수 있고 싶어요."
  },
  "i'd like to establish a routine i can sustain after retirement": {
    "name": "sustain a routine",
    "type": "문장별 학습 해설",
    "meaning": "생활 습관을 장기간 유지한다는 의미다. routine 뒤에 목적격 관계대명사가 생략되어 있다.",
    "example": "Choose a schedule you can sustain during busy weeks.",
    "translation": "바쁜 주에도 유지할 수 있는 일정을 선택하세요."
  },
  "i want to have enough free time to exercise before work": {
    "name": "enough A to B",
    "type": "문장별 학습 해설",
    "meaning": "운동할 만큼 충분한 시간이 있다는 양과 목적의 관계를 나타낸다.",
    "example": "I need enough time to prepare breakfast.",
    "translation": "아침 식사를 준비할 충분한 시간이 필요해요."
  },
  "i'd like to build an emergency fund before buying anything expensive": {
    "name": "emergency fund",
    "type": "문장별 학습 해설",
    "meaning": "예상치 못한 지출에 대비한 비상 자금이다. before 뒤에는 buying이라는 동명사가 온다.",
    "example": "I'm putting money into an emergency fund every month.",
    "translation": "매달 비상 자금에 돈을 넣고 있어요."
  },
  "i wish we could have breakfast at the same table today": {
    "name": "wish + could",
    "type": "문장별 학습 해설",
    "meaning": "지금 실현하기 어려운 바람을 나타낸다. could는 실제 과거가 아니라 현재의 아쉬움을 표현한다.",
    "example": "I wish we could walk home together tonight.",
    "translation": "오늘 밤 함께 걸어서 집에 갈 수 있으면 좋겠어."
  },
  "can we plan our next visit before this weekend ends": {
    "name": "before + 현재형",
    "type": "문장별 학습 해설",
    "meaning": "미래에 끝날 주말을 말하지만 시간절에서는 ends라는 현재형을 쓴다.",
    "example": "Let's decide before the week ends.",
    "translation": "이번 주가 끝나기 전에 정하자."
  },
  "i don't want our calls to feel like another obligation": {
    "name": "want A to B",
    "type": "문장별 학습 해설",
    "meaning": "A가 B하기를 원한다는 구조를 부정했다. obligation은 의무나 부담으로 느껴지는 일이다.",
    "example": "I don't want dinner to feel like a meeting.",
    "translation": "저녁 식사가 회의처럼 느껴지지는 않았으면 해."
  },
  "let's plan our next visit before we say goodbye": {
    "name": "say goodbye",
    "type": "문장별 학습 해설",
    "meaning": "작별 인사를 한다는 뜻이다. next visit은 두 사람이 다음에 만나는 일정이다.",
    "example": "Let's take a picture before we say goodbye.",
    "translation": "헤어지기 전에 사진 한 장 찍자."
  },
  "can we find a time that works in both time zones": {
    "name": "work for / time zones",
    "type": "문장별 학습 해설",
    "meaning": "works는 기계가 작동한다는 뜻이 아니라 양쪽 시간대에서 일정이 편리하다는 의미다.",
    "example": "Does Tuesday morning work for both of us?",
    "translation": "화요일 아침이 우리 둘 다 괜찮을까?"
  },
  "let's book our next visit before this one ends": {
    "name": "this one",
    "type": "문장별 학습 해설",
    "meaning": "visit의 반복을 피하는 대명사 one이다. book은 여행 일정이나 표를 예약한다는 뜻이다.",
    "example": "Let's book the return trip before prices rise.",
    "translation": "가격이 오르기 전에 돌아오는 여행편을 예약하자."
  },
  "let's pick a show we can watch separately and talk about later": {
    "name": "watch separately",
    "type": "문장별 학습 해설",
    "meaning": "같은 프로그램을 각자 시청한 뒤 이야기하자는 제안이다. show 뒤의 목적격 관계대명사는 생략되었다.",
    "example": "Pick a book we can read separately this month.",
    "translation": "이번 달 각자 읽을 책을 골라 보자."
  },
  "i can adjust my lunch break to catch you before bedtime": {
    "name": "catch someone",
    "type": "문장별 학습 해설",
    "meaning": "상대가 연락 가능한 시간에 맞추어 통화한다는 일상 표현이다. 여기서는 붙잡는다는 의미가 아니다.",
    "example": "I'll call earlier to catch you before work.",
    "translation": "네가 출근하기 전에 연락할 수 있도록 더 일찍 전화할게."
  },
  "could we book the next visit before this one ends": {
    "name": "Could we",
    "type": "문장별 학습 해설",
    "meaning": "두 사람이 함께 할 일을 완곡하게 제안한다. this one은 현재 방문을 가리킨다.",
    "example": "Could we choose our next destination tonight?",
    "translation": "오늘 밤 다음 여행지를 정할 수 있을까?"
  },
  "let's find a time that doesn't cut into your sleep": {
    "name": "cut into",
    "type": "문장별 학습 해설",
    "meaning": "시간이나 자원을 줄이거나 침범한다는 구동사다. 통화 때문에 잠을 줄이지 않도록 하자는 의미다.",
    "example": "I don't want overtime to cut into family time.",
    "translation": "야근 때문에 가족과 보내는 시간이 줄어들지 않았으면 해."
  },
  "let's decide what we'll do differently next time": {
    "name": "do differently",
    "type": "문장별 학습 해설",
    "meaning": "다음번에 행동 방식을 어떻게 바꿀지 정하자는 뜻이다. what절이 decide의 목적어다.",
    "example": "What can we do differently tomorrow?",
    "translation": "내일은 어떤 점을 다르게 할 수 있을까?"
  },
  "i can see now why that came across as dismissive": {
    "name": "come across as",
    "type": "문장별 학습 해설",
    "meaning": "말이나 행동이 상대에게 어떤 인상으로 전달되었다는 표현이다. dismissive는 상대를 대수롭지 않게 여기는 태도다.",
    "example": "My reply came across as impatient.",
    "translation": "내 답장이 조급하게 느껴졌나 봐."
  },
  "i'd rather repair this than pretend nothing happened": {
    "name": "pretend nothing happened",
    "type": "문장별 학습 해설",
    "meaning": "아무 일도 없었던 척한다는 뜻이다. would rather A than B로 관계 회복을 우선한다.",
    "example": "I'd rather apologize than avoid the subject.",
    "translation": "그 이야기를 피하느니 사과하고 싶어."
  },
  "i'd like to show you i've learned from what happened": {
    "name": "learn from",
    "type": "문장별 학습 해설",
    "meaning": "경험이나 실수에서 교훈을 얻는다는 뜻이다. show you 뒤에 that이 생략되었다.",
    "example": "I learned from the way I handled the argument.",
    "translation": "그 다툼에 대처했던 방식에서 교훈을 얻었어."
  },
  "thank you for giving me a chance to explain without interrupting": {
    "name": "give someone a chance to",
    "type": "문장별 학습 해설",
    "meaning": "상대에게 설명할 기회를 준다는 표현이다. for 뒤에는 giving이라는 동명사가 온다.",
    "example": "Thanks for giving me a chance to correct my mistake.",
    "translation": "내 실수를 바로잡을 기회를 줘서 고마워."
  },
  "thank you for coming back to finish the conversation": {
    "name": "come back to",
    "type": "문장별 학습 해설",
    "meaning": "대화를 끝까지 마치기 위해 돌아온 행동에 감사한다. to finish는 돌아온 목적을 나타낸다.",
    "example": "Thanks for coming back to hear my side.",
    "translation": "내 입장을 들으러 다시 와 줘서 고마워."
  },
  "can we start by agreeing on what needs to change": {
    "name": "start by -ing",
    "type": "문장별 학습 해설",
    "meaning": "첫 단계로 어떤 행동을 하자는 뜻이다. agree on은 구체적인 사안에 합의하는 표현이다.",
    "example": "Let's start by listing our shared priorities.",
    "translation": "공통 우선순위를 적는 것부터 시작하자."
  },
  "let's find a way to repair the trust i damaged": {
    "name": "repair trust",
    "type": "문장별 학습 해설",
    "meaning": "훼손된 신뢰를 회복한다는 비유적 표현이다. I damaged는 trust를 수식한다.",
    "example": "I know it will take time to rebuild your trust.",
    "translation": "네 신뢰를 다시 얻으려면 시간이 걸릴 걸 알아."
  },
  "thank you for giving me a chance to explain instead of assuming the worst": {
    "name": "assume the worst",
    "type": "문장별 학습 해설",
    "meaning": "사실을 확인하기 전에 가장 나쁜 상황을 단정한다는 뜻이다. instead of는 대조를 나타낸다.",
    "example": "Ask me directly instead of assuming the worst.",
    "translation": "최악으로 단정하지 말고 나에게 직접 물어봐."
  },
  "i want to show you i've listened by changing what i do": {
    "name": "by -ing",
    "type": "문장별 학습 해설",
    "meaning": "행동을 바꾸는 방법을 통해 경청했음을 보여 준다는 뜻이다. 수단을 나타내는 by 뒤에 동명사를 쓴다.",
    "example": "I'll show my support by keeping my promise.",
    "translation": "약속을 지키는 행동으로 지지를 보여 줄게."
  },
  "let the bread rest on a rack before slicing it": {
    "name": "let + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "빵을 식힘망 위에서 잠시 두라는 사역 구문이다. rest는 여기서 자르기 전 안정시키거나 식히는 뜻이다.",
    "example": "Let the muffins cool on a rack.",
    "translation": "머핀을 식힘망에서 식히세요."
  },
  "let the pancake batter rest while you prepare the toppings": {
    "name": "batter",
    "type": "문장별 학습 해설",
    "meaning": "밀가루 등에 액체를 섞은 묽은 반죽이다. while은 토핑을 준비하는 동안이라는 동시 상황을 나타낸다.",
    "example": "Stir the batter gently before cooking.",
    "translation": "굽기 전에 반죽을 살살 저으세요."
  },
  "let the tart shell rest in the refrigerator before baking": {
    "name": "tart shell",
    "type": "문장별 학습 해설",
    "meaning": "속을 채우는 타르트 반죽의 껍질 부분이다. 굽기 전에 냉장고에서 휴지시키는 문맥이다.",
    "example": "Chill the tart shell for twenty minutes.",
    "translation": "타르트 반죽을 20분 동안 차갑게 두세요."
  },
  "let the biscuit dough rest briefly after cutting out the rounds": {
    "name": "cut out / rounds",
    "type": "문장별 학습 해설",
    "meaning": "cut out은 반죽을 틀로 찍어 내는 동작이고 rounds는 둥근 반죽 조각이다. 미국식 biscuit은 부드러운 빵류다.",
    "example": "Cut out the dough with a round cutter.",
    "translation": "둥근 틀로 반죽을 찍어 내세요."
  },
  "let the rolled dough rest if it keeps springing back": {
    "name": "spring back",
    "type": "문장별 학습 해설",
    "meaning": "펴거나 눌렀던 반죽이 탄성으로 다시 오그라드는 뜻이다. rolled dough는 밀대로 민 반죽이다.",
    "example": "The pastry keeps springing back as I roll it.",
    "translation": "페이스트리 반죽을 밀 때 자꾸 되돌아와요."
  },
  "let the cake rest in the pan until it releases easily": {
    "name": "release",
    "type": "문장별 학습 해설",
    "meaning": "케이크가 팬에 붙지 않고 쉽게 분리된다는 뜻이다. until은 그 상태에 이르기까지를 나타낸다.",
    "example": "Wait until the cake releases from the pan.",
    "translation": "케이크가 팬에서 떨어질 때까지 기다리세요."
  },
  "let the pizza dough rest under a clean towel while you grate the cheese": {
    "name": "grate",
    "type": "문장별 학습 해설",
    "meaning": "치즈를 강판에 갈아 잘게 만드는 동사다. under a towel은 반죽을 덮어 두는 상태를 말한다.",
    "example": "Grate the cheese just before serving.",
    "translation": "내기 직전에 치즈를 갈아 주세요."
  },
  "how come the dough hasn't risen at all": {
    "name": "How come / rise",
    "type": "문장별 학습 해설",
    "meaning": "How come 뒤에는 일반 의문문의 도치 없이 평서문 어순이 온다. risen은 반죽이 부풀어 오른 상태다.",
    "example": "How come the bread hasn't browned yet?",
    "translation": "왜 빵이 아직 갈색으로 익지 않았지?"
  },
  "i brought the fruit mixture to a simmer to soften the berries": {
    "name": "bring A to a simmer",
    "type": "문장별 학습 해설",
    "meaning": "재료를 약하게 보글보글 끓는 상태까지 가열하는 표현이다. to soften은 목적을 나타낸다.",
    "example": "Bring the sauce to a simmer, then reduce the heat.",
    "translation": "소스를 살짝 끓인 다음 불을 줄이세요."
  },
  "bring the milk to a simmer before tempering the egg mixture": {
    "name": "temper",
    "type": "문장별 학습 해설",
    "meaning": "달걀 혼합물에 따뜻한 액체를 조금씩 섞어 온도 차를 줄인다는 조리 용어다.",
    "example": "Temper the eggs with a little warm milk.",
    "translation": "달걀에 따뜻한 우유를 조금 넣어 온도를 맞추세요."
  },
  "i'm working on keeping my easy days genuinely easy": {
    "name": "work on",
    "type": "문장별 학습 해설",
    "meaning": "목표 달성을 위해 계속 연습한다는 뜻이다. easy days는 강도가 낮은 훈련일이다.",
    "example": "I'm working on controlling my breathing on hills.",
    "translation": "언덕에서 호흡을 조절하는 연습을 하고 있어요."
  },
  "i'm trying to finish at the same effort i started with": {
    "name": "at the same effort",
    "type": "문장별 학습 해설",
    "meaning": "같은 체감 운동 강도로 마친다는 뜻이다. I started with는 effort를 꾸미며 속도와 반드시 같지는 않다.",
    "example": "Try to run uphill at a comfortable effort.",
    "translation": "언덕을 편안한 강도로 달려 보세요."
  },
  "i'm trying to maintain a steady pace on hills": {
    "name": "maintain a steady pace",
    "type": "문장별 학습 해설",
    "meaning": "일정한 달리기 속도를 유지한다는 뜻이다. on hills는 언덕 구간이라는 상황을 나타낸다.",
    "example": "Maintain a steady pace during the final mile.",
    "translation": "마지막 1마일 동안 일정한 페이스를 유지하세요."
  },
  "how about taking a walking break at the next intersection": {
    "name": "How about -ing",
    "type": "문장별 학습 해설",
    "meaning": "행동을 제안할 때 쓰며 taking처럼 동명사를 뒤에 둔다. walking break는 잠시 걸으며 쉬는 구간이다.",
    "example": "How about slowing down at the next corner?",
    "translation": "다음 모퉁이에서 속도를 줄이는 게 어때요?"
  },
  "i used to run too fast at the beginning of every workout": {
    "name": "used to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "과거에 반복했지만 지금은 달라진 습관을 나타낸다. workout은 운동 훈련 한 회를 뜻한다.",
    "example": "I used to skip my warm-up.",
    "translation": "예전에는 준비 운동을 생략하곤 했어요."
  },
  "what if we start with a walk before the first interval": {
    "name": "What if",
    "type": "문장별 학습 해설",
    "meaning": "가능한 대안을 가볍게 제안하는 표현이다. interval은 일정 시간 또는 거리의 반복 훈련 구간이다.",
    "example": "What if we jog for five minutes first?",
    "translation": "먼저 5분 동안 가볍게 달리는 건 어때요?"
  },
  "what if the trail is flooded after last night's rain": {
    "name": "be flooded",
    "type": "문장별 학습 해설",
    "meaning": "비 등으로 길이 물에 잠긴 상태를 뜻한다. What if는 발생 가능한 문제를 제기한다.",
    "example": "What if the path is closed after the storm?",
    "translation": "폭풍 뒤에 산책로가 폐쇄되면 어떡하죠?"
  },
  "what if i need a rest day before the race": {
    "name": "rest day",
    "type": "문장별 학습 해설",
    "meaning": "운동량을 줄이거나 쉬면서 회복하는 날이다. What if는 자신의 상태에 대한 가정을 나타낸다.",
    "example": "I might need a rest day after the long run.",
    "translation": "장거리 달리기 후에는 하루 쉬어야 할 수도 있어요."
  },
  "what if we move our long run to sunday morning": {
    "name": "move A to B",
    "type": "문장별 학습 해설",
    "meaning": "시간이나 일정을 다른 때로 옮긴다는 뜻이다. long run은 장거리 훈련을 말한다.",
    "example": "Can we move the workout to tomorrow afternoon?",
    "translation": "운동 일정을 내일 오후로 옮길 수 있을까요?"
  },
  "what if my watch loses its gps signal in the tunnel": {
    "name": "lose its GPS signal",
    "type": "문장별 학습 해설",
    "meaning": "위치 신호를 수신하지 못하게 된다는 뜻이다. watch는 GPS 스포츠 시계를 가리킨다.",
    "example": "My watch lost its signal near the station.",
    "translation": "역 근처에서 시계의 위치 신호가 끊겼어요."
  },
  "is there any way to mute the game without muting the voice chat": {
    "name": "Is there any way to",
    "type": "문장별 학습 해설",
    "meaning": "어떤 일을 할 방법이 있는지 묻는 표현이다. without muting은 음성 채팅 소리는 유지한다는 뜻이다.",
    "example": "Is there any way to lower the music separately?",
    "translation": "음악 소리만 따로 낮출 방법이 있나요?"
  },
  "i was wondering if this game supports separate audio outputs": {
    "name": "I was wondering if",
    "type": "문장별 학습 해설",
    "meaning": "직접적인 질문보다 완곡하게 가능 여부를 묻는 구문이다. audio outputs는 소리가 출력되는 경로나 장치다.",
    "example": "I was wondering if the headset supports two devices.",
    "translation": "헤드셋이 두 장치를 지원하는지 궁금했어요."
  },
  "i was wondering if the controller settings carry over to another profile": {
    "name": "carry over to",
    "type": "문장별 학습 해설",
    "meaning": "설정 등이 다른 계정이나 프로필에도 이어서 적용된다는 뜻이다.",
    "example": "Do my saved preferences carry over to the new device?",
    "translation": "저장한 환경 설정이 새 기기에도 적용되나요?"
  },
  "i was wondering if we could disable the screen shake": {
    "name": "disable / screen shake",
    "type": "문장별 학습 해설",
    "meaning": "disable은 기능을 끄는 동사이고 screen shake는 화면이 흔들리는 시각 효과다.",
    "example": "Can I disable the vibration effect?",
    "translation": "진동 효과를 끌 수 있나요?"
  },
  "i was wondering if the game has a colorblind accessibility mode": {
    "name": "accessibility mode",
    "type": "문장별 학습 해설",
    "meaning": "색각 차이 등 다양한 이용자가 접근하기 편하도록 표시 방식을 조정하는 기능이다.",
    "example": "Does the game offer accessible text colors?",
    "translation": "이 게임은 접근성을 고려한 글자 색을 제공하나요?"
  },
  "i was wondering if the subtitles can be enlarged independently": {
    "name": "independently",
    "type": "문장별 학습 해설",
    "meaning": "다른 화면 요소와 별개로 조정할 수 있다는 뜻이다. can be enlarged는 가능성을 나타내는 수동태다.",
    "example": "Can the menu text be resized independently?",
    "translation": "메뉴 글자를 독립적으로 크기 조절할 수 있나요?"
  },
  "i was wondering if the frame rate drops when voice chat is active": {
    "name": "frame rate drops",
    "type": "문장별 학습 해설",
    "meaning": "초당 표시되는 화면 수가 감소한다는 뜻이다. active는 음성 채팅 기능이 작동 중인 상태다.",
    "example": "The frame rate drops during busy scenes.",
    "translation": "복잡한 장면에서 프레임 속도가 떨어져요."
  },
  "i was wondering if there's a way to export the key bindings": {
    "name": "key bindings",
    "type": "문장별 학습 해설",
    "meaning": "키보드 키와 게임 동작의 연결 설정이다. export는 설정을 외부 파일 등으로 내보낸다는 뜻이다.",
    "example": "Export your key bindings before reinstalling.",
    "translation": "재설치하기 전에 키 설정을 내보내세요."
  },
  "i was wondering if this monitor supports variable refresh rates": {
    "name": "variable refresh rate",
    "type": "문장별 학습 해설",
    "meaning": "화면 갱신 빈도를 상황에 맞게 바꾸는 기능이다. 프레임 속도와는 서로 관련되지만 다른 개념이다.",
    "example": "Does the display support adaptive refresh rates?",
    "translation": "이 디스플레이는 가변 주사율을 지원하나요?"
  },
  "i was wondering if the game remembers my push-to-talk setting": {
    "name": "push-to-talk",
    "type": "문장별 학습 해설",
    "meaning": "지정한 버튼을 누를 때만 마이크를 송신하는 기능이다. remembers는 설정을 저장해 유지한다는 뜻이다.",
    "example": "My push-to-talk key stopped working after the update.",
    "translation": "업데이트 후 눌러서 말하기 키가 작동하지 않아요."
  },
  "we should confirm that the patient understands the written instructions before discharge": {
    "name": "discharge",
    "type": "문장별 학습 해설",
    "meaning": "병원에서 환자가 퇴원하는 상황을 뜻한다. written instructions는 서면 안내 사항이다.",
    "example": "Review the follow-up instructions before discharge.",
    "translation": "퇴원 전에 추후 관리 안내를 검토하세요."
  },
  "we should reconcile the medication list with the patient's current prescriptions": {
    "name": "reconcile A with B",
    "type": "문장별 학습 해설",
    "meaning": "두 목록을 대조해 차이를 확인하고 일치시키는 표현이다. medication reconciliation은 약물 목록 검토 절차다.",
    "example": "Reconcile the records with the current medication list.",
    "translation": "기록을 현재 약물 목록과 대조하세요."
  },
  "could you verify whether prior authorization is required for this procedure": {
    "name": "prior authorization",
    "type": "문장별 학습 해설",
    "meaning": "의료서비스 이용 전 보험자 등의 사전 승인을 받는 절차를 뜻한다. whether는 필요한지 여부를 나타낸다.",
    "example": "Please check whether the scan requires prior authorization.",
    "translation": "검사에 사전 승인이 필요한지 확인해 주세요."
  },
  "could you arrange a follow-up appointment before the patient leaves": {
    "name": "follow-up appointment",
    "type": "문장별 학습 해설",
    "meaning": "첫 진료 이후 상태를 확인하기 위한 후속 진료 예약이다. arrange는 일정을 마련한다는 뜻이다.",
    "example": "We scheduled a follow-up visit for next month.",
    "translation": "다음 달로 추후 진료를 예약했어요."
  },
  "the interpreter needs to be available during the consent discussion": {
    "name": "consent discussion",
    "type": "문장별 학습 해설",
    "meaning": "환자가 설명을 듣고 동의 여부를 결정하도록 하는 대화다. available은 필요할 때 이용 가능한 상태다.",
    "example": "An interpreter is available for the appointment.",
    "translation": "진료 때 통역사를 이용할 수 있습니다."
  },
  "we should route nonurgent messages through the patient portal": {
    "name": "route A through B",
    "type": "문장별 학습 해설",
    "meaning": "정보를 정해진 경로로 전달한다는 뜻이다. patient portal은 환자용 온라인 서비스다.",
    "example": "Route routine questions through the secure portal.",
    "translation": "일상적인 문의는 보안 포털을 통해 전달하세요."
  },
  "let's document the patient's preferred contact method for follow-up": {
    "name": "preferred contact method",
    "type": "문장별 학습 해설",
    "meaning": "환자가 선호하는 연락 수단이다. document는 그 정보를 기록한다는 동사다.",
    "example": "Please record the patient's preferred language.",
    "translation": "환자가 선호하는 언어를 기록해 주세요."
  },
  "let's verify that the receiving facility has accepted the transfer request": {
    "name": "receiving facility",
    "type": "문장별 학습 해설",
    "meaning": "전원 환자를 받아들이는 의료기관이다. has accepted는 요청 수락이 이미 이루어졌는지 확인하는 현재완료다.",
    "example": "The receiving hospital confirmed the admission.",
    "translation": "환자를 받을 병원에서 입원을 확인했습니다."
  },
  "we should document who received the critical test result and when": {
    "name": "critical test result",
    "type": "문장별 학습 해설",
    "meaning": "신속한 확인이나 대응이 필요한 중대한 검사 결과다. who와 when은 기록할 정보를 나타낸다.",
    "example": "Document when the clinician acknowledged the result.",
    "translation": "의료진이 결과를 확인한 시각을 기록하세요."
  },
  "we need to verify the medication list against the patient's most recent records": {
    "name": "verify A against B",
    "type": "문장별 학습 해설",
    "meaning": "A가 B와 일치하는지 대조해 확인한다는 뜻이다. most recent는 가장 최근의라는 의미다.",
    "example": "Verify the patient's details against the admission records.",
    "translation": "환자 정보를 입원 기록과 대조해 확인하세요."
  },
  "can you put me on the standby list for the earlier flight": {
    "name": "put someone on the standby list",
    "type": "문장별 학습 해설",
    "meaning": "빈 좌석이 생길 경우 이용할 수 있는 대기 명단에 넣어 달라는 뜻이다.",
    "example": "Could you add me to the standby list?",
    "translation": "대기 명단에 저를 추가해 주시겠어요?"
  },
  "could you confirm whether the airline will provide a hotel voucher": {
    "name": "hotel voucher",
    "type": "문장별 학습 해설",
    "meaning": "숙박 이용권 또는 숙박비를 처리할 수 있는 바우처다. whether 이하에서 제공 여부를 확인한다.",
    "example": "Will I receive a meal voucher for the delay?",
    "translation": "지연으로 식사권을 받을 수 있나요?"
  },
  "will the airline cover transportation to the hotel": {
    "name": "cover transportation",
    "type": "문장별 학습 해설",
    "meaning": "호텔까지 이동하는 교통비를 부담한다는 뜻이다. cover는 여기서 덮다가 아니라 비용을 부담하다이다.",
    "example": "Does the voucher cover the taxi fare?",
    "translation": "바우처에 택시 요금도 포함되나요?"
  },
  "can i collect my checked bag if i decide not to continue the trip": {
    "name": "checked bag",
    "type": "문장별 학습 해설",
    "meaning": "항공사에 위탁한 수하물이다. decide not to는 하지 않기로 결정한다는 뜻이다.",
    "example": "Where can I collect my checked luggage?",
    "translation": "위탁 수하물은 어디에서 찾나요?"
  },
  "can you check whether my travel companion is on the same replacement flight": {
    "name": "replacement flight",
    "type": "문장별 학습 해설",
    "meaning": "취소나 변경된 항공편 대신 배정된 대체편이다. travel companion은 동행자를 말한다.",
    "example": "My companion was booked on a different flight.",
    "translation": "제 동행자는 다른 항공편으로 예약되었어요."
  },
  "do i need to clear security again during this connection": {
    "name": "clear security",
    "type": "문장별 학습 해설",
    "meaning": "보안 검색 절차를 통과한다는 뜻이다. connection은 환승편 또는 환승 과정이다.",
    "example": "Allow time to clear security at the next terminal.",
    "translation": "다음 터미널에서 보안 검색을 통과할 시간을 확보하세요."
  },
  "could i get written confirmation that the flight was canceled": {
    "name": "written confirmation",
    "type": "문장별 학습 해설",
    "meaning": "구두 안내가 아닌 서면 확인 자료다. that절은 확인받을 사실을 설명한다.",
    "example": "Could I get written confirmation of the delay?",
    "translation": "지연 사실을 서면으로 확인받을 수 있을까요?"
  },
  "is there a standby list for the earlier flight": {
    "name": "standby list",
    "type": "문장별 학습 해설",
    "meaning": "확정 예약과 달리 빈 좌석을 기다리는 대기 명단이다. earlier는 현재 편보다 앞선 시간을 뜻한다.",
    "example": "How long is the standby list right now?",
    "translation": "지금 대기 명단에 몇 명이나 있나요?"
  },
  "do i need to collect a meal voucher in person": {
    "name": "in person",
    "type": "문장별 학습 해설",
    "meaning": "온라인이나 다른 사람을 통하지 않고 직접 방문한다는 뜻이다. collect는 식사권을 수령한다는 의미다.",
    "example": "Can I receive the voucher by email instead of in person?",
    "translation": "직접 방문하는 대신 이메일로 바우처를 받을 수 있나요?"
  },
  "will my seat assignment carry over to the replacement flight": {
    "name": "seat assignment / carry over",
    "type": "문장별 학습 해설",
    "meaning": "기존 좌석 배정이 대체 항공편에서도 유지되는지 묻는다.",
    "example": "Will my special meal request carry over to the new flight?",
    "translation": "특별 기내식 요청이 새 항공편에도 유지되나요?"
  },
  "what concerns me is the uneven wear along the parting line": {
    "name": "What concerns me is",
    "type": "문장별 학습 해설",
    "meaning": "what절이 주어인 강조 구조다. parting line은 금형이 분할되는 경계선이고 uneven wear는 불균일한 마모다.",
    "example": "What concerns me is the gap around the insert.",
    "translation": "제가 우려하는 것은 인서트 주변의 틈입니다."
  },
  "provided that the cavity dimensions are correct, we can proceed with the trial": {
    "name": "provided that",
    "type": "문장별 학습 해설",
    "meaning": "특정 조건이 충족된다는 전제하에라는 뜻이다. cavity는 금형 제품 형상을 만드는 오목한 공간이다.",
    "example": "Provided that the measurements match, we can continue.",
    "translation": "측정값이 일치한다면 계속 진행할 수 있습니다."
  },
  "the ejector pin doesn't line up with the hole in the plate": {
    "name": "line up with",
    "type": "문장별 학습 해설",
    "meaning": "두 부품의 위치가 서로 맞아야 한다는 뜻이다. ejector pin은 성형품을 밀어내는 핀이다.",
    "example": "The mounting holes don't line up with the bracket.",
    "translation": "장착 구멍이 브래킷과 맞지 않아요."
  },
  "make sure the cooling channel lines up with the inlet fitting": {
    "name": "make sure",
    "type": "문장별 학습 해설",
    "meaning": "확실히 확인하라는 명령 표현이다. inlet fitting은 유체가 들어오는 연결 부품이다.",
    "example": "Make sure the connector fits the inlet.",
    "translation": "커넥터가 입구에 맞는지 확인하세요."
  },
  "the witness mark lines up with the edge of the insert": {
    "name": "witness mark",
    "type": "문장별 학습 해설",
    "meaning": "조립 위치나 상대 위치 확인에 사용하는 표시를 뜻한다. insert는 금형에 삽입된 부품이다.",
    "example": "The reference mark is visible beside the insert.",
    "translation": "인서트 옆에 기준 표시가 보입니다."
  },
  "the locator should line up with the groove before the mold closes": {
    "name": "locator / groove",
    "type": "문장별 학습 해설",
    "meaning": "locator는 위치 결정 부품이고 groove는 홈이다. before 이하가 맞춰야 할 시점을 나타낸다.",
    "example": "Check whether the locator fits into the groove.",
    "translation": "위치 결정 부품이 홈에 맞는지 확인하세요."
  },
  "the two halves no longer line up with each other after the repair": {
    "name": "no longer",
    "type": "문장별 학습 해설",
    "meaning": "수리 후 두 부분이 더 이상 정렬되지 않는다는 뜻이다. each other는 두 부분의 상호 관계를 나타낸다.",
    "example": "The two plates no longer sit flush.",
    "translation": "두 판이 더 이상 평평하게 맞닿지 않아요."
  },
  "the opening in the guard lines up with the access port": {
    "name": "guard / access port",
    "type": "문장별 학습 해설",
    "meaning": "guard는 보호 덮개이고 access port는 점검 등을 위한 접근구다. opening의 위치 관계를 설명한다.",
    "example": "The inspection opening is aligned with the access panel.",
    "translation": "점검 개구부가 접근 패널과 정렬되어 있습니다."
  },
  "does the engraving line up with the center of the cavity": {
    "name": "engraving",
    "type": "문장별 학습 해설",
    "meaning": "새긴 글자나 도안이라는 뜻이다. cavity의 중심과 위치가 맞는지 묻는다.",
    "example": "Is the logo centered on the insert?",
    "translation": "로고가 인서트 중앙에 있나요?"
  },
  "the alignment mark lined up with the reference point during the trial": {
    "name": "reference point",
    "type": "문장별 학습 해설",
    "meaning": "측정이나 정렬의 기준이 되는 지점이다. lined up은 시험 당시 위치가 맞았음을 나타내는 과거형이다.",
    "example": "The mark matched the reference point during inspection.",
    "translation": "검사 중 표시가 기준점과 일치했어요."
  },
  "check for air bubbles in the impression material before pouring the model": {
    "name": "check for / impression material",
    "type": "문장별 학습 해설",
    "meaning": "check for는 특정 이상 유무를 확인한다는 뜻이다. impression material은 치아 형태를 채득하는 인상재다.",
    "example": "Check for tears in the impression before making the cast.",
    "translation": "모형을 만들기 전에 인상체에 찢어진 부분이 있는지 확인하세요."
  },
  "i checked for sharp edges along the underside of the denture": {
    "name": "underside / denture",
    "type": "문장별 학습 해설",
    "meaning": "underside는 아랫면이고 denture는 의치다. 날카로운 모서리가 있었는지 검사한 과거형이다.",
    "example": "Inspect the denture for rough edges.",
    "translation": "의치에 거친 모서리가 있는지 검사하세요."
  },
  "we need to check for gaps between the crown and the die": {
    "name": "crown / die",
    "type": "문장별 학습 해설",
    "meaning": "crown은 치아를 덮는 보철물이며 die는 해당 치아 형태를 재현한 작업 모형이다.",
    "example": "Check the crown against the working model.",
    "translation": "크라운을 작업 모형과 대조해 확인하세요."
  },
  "the technician checks for cracks after removing the restoration from the furnace": {
    "name": "restoration / furnace",
    "type": "문장별 학습 해설",
    "meaning": "치과 문맥에서 restoration은 수복물이다. furnace는 세라믹 등을 소성하는 가열 장비를 뜻한다.",
    "example": "Inspect the ceramic restoration after firing.",
    "translation": "소성 후 세라믹 수복물을 검사하세요."
  },
  "check for loose components before packing the appliance": {
    "name": "loose components",
    "type": "문장별 학습 해설",
    "meaning": "고정이 풀리거나 헐거운 구성품을 뜻한다. appliance는 여기서 치과 장치를 가리킨다.",
    "example": "Check the appliance for damaged components.",
    "translation": "치과 장치에 손상된 구성품이 있는지 확인하세요."
  },
  "i'm checking for distortion in the printed surgical guide": {
    "name": "distortion",
    "type": "문장별 학습 해설",
    "meaning": "원래의 형태나 치수가 변형된 상태다. printed surgical guide는 출력된 수술용 가이드를 뜻한다.",
    "example": "The printed model shows slight distortion.",
    "translation": "출력된 모형에 약간의 변형이 보여요."
  },
  "please check for contamination on the bonding surface": {
    "name": "bonding surface",
    "type": "문장별 학습 해설",
    "meaning": "접착이 이루어지는 표면이다. contamination은 접착에 영향을 줄 수 있는 오염을 말한다.",
    "example": "Inspect the surface for residue before bonding.",
    "translation": "접착 전에 표면에 잔류물이 있는지 검사하세요."
  },
  "we checked for irregularities in the scanned margin": {
    "name": "scanned margin",
    "type": "문장별 학습 해설",
    "meaning": "스캔한 치아의 보철물 경계 부위를 말한다. irregularities는 형태나 기록상의 불규칙한 부분이다.",
    "example": "Review the scanned margin before designing the crown.",
    "translation": "크라운을 설계하기 전에 스캔된 경계를 검토하세요."
  },
  "check for excess resin around the support points": {
    "name": "excess resin",
    "type": "문장별 학습 해설",
    "meaning": "필요량을 초과해 남은 수지를 뜻한다. support points는 출력 지지 구조가 닿는 위치다.",
    "example": "Inspect the model for residual resin.",
    "translation": "모형에 남은 수지가 있는지 검사하세요."
  },
  "i'll check for contact marks before polishing the restoration": {
    "name": "contact marks",
    "type": "문장별 학습 해설",
    "meaning": "치아나 모형과 접촉한 위치에 나타나는 표시다. polishing은 표면을 매끄럽게 다듬는 연마 작업이다.",
    "example": "Review the contact marks on the working model.",
    "translation": "작업 모형의 접촉 표시를 검토하세요."
  },
  "the query plan shows a full table scan despite the new index": {
    "name": "full table scan",
    "type": "문장별 학습 해설",
    "meaning": "데이터베이스가 인덱스 탐색 대신 테이블 전체를 읽는 실행 방식이다. despite는 명사구를 이끌어 대조를 나타낸다.",
    "example": "The query still uses a full table scan.",
    "translation": "쿼리가 여전히 전체 테이블 스캔을 사용해요."
  },
  "save the query plan before refreshing the statistics": {
    "name": "query plan",
    "type": "문장별 학습 해설",
    "meaning": "데이터베이스가 쿼리를 실행하는 방법을 나타낸다. statistics는 최적화에 활용되는 데이터 분포 통계다.",
    "example": "Compare the plan after updating the statistics.",
    "translation": "통계를 갱신한 후 실행 계획을 비교하세요."
  },
  "the query plan suggests that the join order may be contributing to the slowdown": {
    "name": "contribute to",
    "type": "문장별 학습 해설",
    "meaning": "현상 발생의 한 원인이 된다는 뜻이다. join order는 여러 테이블을 결합하는 순서다.",
    "example": "A large sort may contribute to the delay.",
    "translation": "대규모 정렬 작업이 지연의 원인 중 하나일 수 있어요."
  },
  "can you compare the estimated row counts in the query plan with the actual counts": {
    "name": "estimated row count",
    "type": "문장별 학습 해설",
    "meaning": "옵티마이저가 예상한 행 수를 뜻한다. 실제 행 수와의 차이를 확인하는 문맥이다.",
    "example": "The estimated count differs from the actual count.",
    "translation": "예상 행 수가 실제 행 수와 달라요."
  },
  "the same query plan performs differently when the cache is cold": {
    "name": "cold cache",
    "type": "문장별 학습 해설",
    "meaning": "필요한 데이터가 캐시에 아직 충분히 적재되지 않은 상태다. performs differently는 실행 성능이 달라진다는 뜻이다.",
    "example": "The first request is slower with a cold cache.",
    "translation": "캐시가 비어 있으면 첫 요청이 더 느려요."
  },
  "we'll attach the query plan to the performance ticket for review": {
    "name": "attach A to B",
    "type": "문장별 학습 해설",
    "meaning": "자료를 특정 문서나 이슈에 첨부한다는 뜻이다. ticket은 여기서 업무 이슈 기록이다.",
    "example": "Attach the execution log to the incident ticket.",
    "translation": "실행 로그를 장애 이슈에 첨부하세요."
  },
  "the query plan reveals a costly sort that wasn't present last week": {
    "name": "costly sort",
    "type": "문장별 학습 해설",
    "meaning": "실행 비용이 큰 정렬 연산이다. reveal은 실행 계획을 통해 문제가 드러난다는 뜻이다.",
    "example": "The plan reveals an unexpected nested loop.",
    "translation": "실행 계획에서 예상치 못한 중첩 루프가 드러났어요."
  },
  "a different query plan doesn't necessarily mean a faster response": {
    "name": "not necessarily",
    "type": "문장별 학습 해설",
    "meaning": "반드시 그렇지는 않다는 부분 부정이다. 실행 계획 변화 자체가 속도 향상을 보장하지 않는다는 뜻이다.",
    "example": "A new index doesn't necessarily improve every query.",
    "translation": "새 인덱스가 반드시 모든 쿼리 성능을 개선하는 것은 아니에요."
  },
  "the query plan is useful for identifying inefficient access paths": {
    "name": "access path",
    "type": "문장별 학습 해설",
    "meaning": "데이터를 찾아 읽는 실행 경로를 뜻한다. useful for 뒤에는 동명사 identifying이 온다.",
    "example": "The report is useful for locating slow operations.",
    "translation": "이 보고서는 느린 연산을 찾는 데 유용해요."
  },
  "we need the query plan from production, not just the development environment": {
    "name": "production environment",
    "type": "문장별 학습 해설",
    "meaning": "실제 사용자 요청과 데이터를 처리하는 운영 환경이다. not just는 개발 환경만으로는 부족하다는 대조다.",
    "example": "Compare the configuration in staging and production.",
    "translation": "스테이징과 운영 환경의 설정을 비교하세요."
  },
  "the shipment is subject to a document review at the border": {
    "name": "be subject to",
    "type": "문장별 학습 해설",
    "meaning": "특정 심사나 요건의 적용 대상이라는 뜻이다. shipment는 운송 중인 화물이다.",
    "example": "The shipment is subject to customs clearance.",
    "translation": "해당 화물은 통관 절차의 적용을 받습니다."
  },
  "these goods may be subject to an additional inspection": {
    "name": "may be subject to",
    "type": "문장별 학습 해설",
    "meaning": "추가 검사가 적용될 가능성을 나타낸다. may는 확정된 사실이 아니라 가능성이다.",
    "example": "The container may require a secondary inspection.",
    "translation": "컨테이너에 추가 검사가 필요할 수 있습니다."
  },
  "the exemption is subject to confirmation of the country of origin": {
    "name": "exemption / country of origin",
    "type": "문장별 학습 해설",
    "meaning": "exemption은 면제이고 country of origin은 원산지 국가다. 면제의 적용은 원산지 확인에 달려 있다.",
    "example": "The preference requires proof of origin.",
    "translation": "특혜 적용에는 원산지 증명이 필요합니다."
  },
  "the release is subject to clearance by the relevant authorities": {
    "name": "release / clearance",
    "type": "문장별 학습 해설",
    "meaning": "release는 화물 반출 허용, clearance는 관할 기관의 심사·승인 절차를 뜻한다.",
    "example": "The goods cannot be released until clearance is complete.",
    "translation": "통관이 완료될 때까지 화물을 반출할 수 없습니다."
  },
  "the quoted duty is subject to the final tariff classification": {
    "name": "quoted duty",
    "type": "문장별 학습 해설",
    "meaning": "안내된 관세 금액이다. tariff classification은 품목을 관세표상 분류하는 절차를 뜻한다.",
    "example": "The duty estimate depends on the product classification.",
    "translation": "관세 예상액은 품목 분류에 따라 달라집니다."
  },
  "imported packaging may be subject to separate labeling requirements": {
    "name": "labeling requirements",
    "type": "문장별 학습 해설",
    "meaning": "표시 사항에 관한 규정을 뜻한다. imported packaging은 수입 포장재를 가리킨다.",
    "example": "Check the labeling requirements for imported containers.",
    "translation": "수입 용기의 표시 요건을 확인하세요."
  },
  "the transit permit is subject to the conditions printed on its reverse side": {
    "name": "transit permit / reverse side",
    "type": "문장별 학습 해설",
    "meaning": "통과 운송 허가서와 그 뒷면을 뜻한다. printed 이하가 conditions를 수식한다.",
    "example": "Read the conditions on the reverse side of the permit.",
    "translation": "허가서 뒷면의 조건을 읽으세요."
  },
  "storage charges are subject to the terminal's published schedule": {
    "name": "published schedule",
    "type": "문장별 학습 해설",
    "meaning": "공개된 요율표 또는 일정표를 뜻한다. 여기서는 보관료 산정에 적용되는 요율표다.",
    "example": "The published fee schedule lists daily storage rates.",
    "translation": "공개 요율표에 일일 보관료가 나와 있습니다."
  },
  "the declaration is subject to correction if the invoice is amended": {
    "name": "declaration / amend",
    "type": "문장별 학습 해설",
    "meaning": "declaration은 신고서이고 amend는 문서 내용을 공식적으로 수정한다는 뜻이다.",
    "example": "Please notify us if the commercial invoice is amended.",
    "translation": "상업송장이 수정되면 알려 주세요."
  },
  "this classification is subject to review when the material composition changes": {
    "name": "material composition",
    "type": "문장별 학습 해설",
    "meaning": "재료를 구성하는 성분과 비율을 뜻한다. 변경 시 기존 분류가 재검토 대상이 된다는 표현이다.",
    "example": "A change in composition may affect the tariff code.",
    "translation": "조성 변경은 관세 품목 코드에 영향을 줄 수 있습니다."
  },
  "the fret buzz disappears when i loosen my grip": {
    "name": "fret buzz / loosen",
    "type": "문장별 학습 해설",
    "meaning": "현이 프렛과 접촉해 나는 윙윙거리는 소리다. loosen my grip은 손에 주는 힘을 줄인다는 뜻이다.",
    "example": "The buzzing changes when I press the string lightly.",
    "translation": "현을 가볍게 누르면 버징 소리가 달라져요."
  },
  "fret buzz is noticeable on the low e string": {
    "name": "low E string",
    "type": "문장별 학습 해설",
    "meaning": "표준 기타 조율에서 낮은 E음을 내는 6번 현이다. noticeable은 알아차릴 수 있다는 뜻이다.",
    "example": "The low E string sounds louder than the others.",
    "translation": "6번 현의 소리가 다른 현보다 크게 들려요."
  },
  "i can hear fret buzz around the fifth fret": {
    "name": "around the fifth fret",
    "type": "문장별 학습 해설",
    "meaning": "5번째 프렛 부근에서 나는 소리를 말한다. around는 정확한 한 점보다 주변 범위를 나타낸다.",
    "example": "The noise is strongest near the seventh fret.",
    "translation": "소음은 7번째 프렛 근처에서 가장 심해요."
  },
  "the customer recorded the fret buzz on her phone": {
    "name": "record on a phone",
    "type": "문장별 학습 해설",
    "meaning": "휴대전화로 소리를 녹음한다는 표현이다. record는 여기서 기록 문서가 아니라 음성 녹음 동사다.",
    "example": "Could you record the noise on your phone?",
    "translation": "휴대전화로 그 소리를 녹음해 주시겠어요?"
  },
  "fret buzz may be related to the neck relief": {
    "name": "neck relief",
    "type": "문장별 학습 해설",
    "meaning": "현 장력 등을 고려한 기타 넥의 미세한 휨 상태다. may be related to는 관련 가능성을 나타낸다.",
    "example": "Changes in humidity can affect neck relief.",
    "translation": "습도 변화가 넥의 휨에 영향을 줄 수 있어요."
  },
  "let's test for fret buzz with a lighter pick": {
    "name": "test for",
    "type": "문장별 학습 해설",
    "meaning": "특정 증상이 발생하는지 시험한다는 뜻이다. lighter pick은 여기서 더 가벼운 피크를 의미한다.",
    "example": "Try a lighter pick and listen for the noise.",
    "translation": "더 가벼운 피크를 사용해 소음이 나는지 들어 보세요."
  },
  "the fret buzz started after a change in string gauge": {
    "name": "string gauge",
    "type": "문장별 학습 해설",
    "meaning": "기타 줄의 굵기를 나타낸다. after a change in은 특정 변화 이후라는 의미다.",
    "example": "A different string gauge may affect the setup.",
    "translation": "다른 굵기의 현은 기타 세팅에 영향을 줄 수 있어요."
  },
  "fret buzz is audible even through the amplifier": {
    "name": "audible",
    "type": "문장별 학습 해설",
    "meaning": "들을 수 있을 정도로 소리가 난다는 형용사다. even through는 앰프를 거쳐도라는 강조다.",
    "example": "The noise is audible at low volume.",
    "translation": "낮은 음량에서도 소음이 들려요."
  },
  "we isolated the fret buzz to a single note": {
    "name": "isolate A to B",
    "type": "문장별 학습 해설",
    "meaning": "문제가 나타나는 범위를 특정 항목으로 좁혀 확인한다는 뜻이다.",
    "example": "We narrowed the vibration down to one string.",
    "translation": "진동이 발생하는 현을 하나로 좁혔어요."
  },
  "the repair estimate includes diagnosing the fret buzz": {
    "name": "repair estimate",
    "type": "문장별 학습 해설",
    "meaning": "수리 예상 비용 또는 견적서다. includes 뒤의 diagnosing은 견적에 포함된 진단 작업이다.",
    "example": "The estimate includes checking the electronics.",
    "translation": "견적에 전자 부품 점검이 포함되어 있어요."
  },
  "run your finger along the fillet to check for bones": {
    "name": "run A along B",
    "type": "문장별 학습 해설",
    "meaning": "손가락을 표면을 따라 움직인다는 뜻이다. fillet은 뼈를 발라낸 생선 살 또는 고기 부위다.",
    "example": "Run your fingers along the edge to feel for rough spots.",
    "translation": "가장자리를 손가락으로 훑어 거친 곳이 있는지 확인하세요."
  },
  "would you mind trimming the tough ends off the asparagus": {
    "name": "trim A off B",
    "type": "문장별 학습 해설",
    "meaning": "필요 없는 부분을 잘라낸다는 표현이다. Would you mind 뒤에는 동명사를 쓴다.",
    "example": "Would you mind trimming the stems off the mushrooms?",
    "translation": "버섯의 줄기를 잘라 주시겠어요?"
  },
  "cut the zucchini into thick rounds so it holds its shape on the grill": {
    "name": "hold its shape",
    "type": "문장별 학습 해설",
    "meaning": "조리 중 모양을 유지한다는 뜻이다. rounds는 둥근 단면 조각이다.",
    "example": "Cut the eggplant thickly so it holds its shape.",
    "translation": "가지가 모양을 유지하도록 두껍게 써세요."
  },
  "cut the chilled butter into small cubes before adding it to the flour": {
    "name": "cut A into B",
    "type": "문장별 학습 해설",
    "meaning": "재료를 특정 모양으로 자른다는 뜻이다. chilled butter는 차갑게 식힌 버터다.",
    "example": "Cut the cheese into cubes for the salad.",
    "translation": "샐러드에 넣을 치즈를 깍둑썰기하세요."
  },
  "cut the cabbage into thin strips for the slaw": {
    "name": "thin strips / slaw",
    "type": "문장별 학습 해설",
    "meaning": "가늘고 긴 채 모양이다. slaw는 잘게 썬 양배추 등으로 만드는 샐러드류다.",
    "example": "Slice the carrots into thin strips for the salad.",
    "translation": "샐러드용 당근을 가늘게 채 써세요."
  },
  "cut the baked potatoes into halves while they're still warm": {
    "name": "into halves",
    "type": "문장별 학습 해설",
    "meaning": "두 개의 반쪽으로 나누는 표현이다. while은 아직 따뜻한 상태에서라는 시간 조건을 나타낸다.",
    "example": "Cut the rolls in half while they're warm.",
    "translation": "빵이 따뜻할 때 반으로 자르세요."
  },
  "cut the chicken into even pieces so it cooks uniformly": {
    "name": "even pieces / uniformly",
    "type": "문장별 학습 해설",
    "meaning": "크기가 고른 조각을 뜻한다. uniformly는 열이 고르게 전달되어 익는다는 문맥의 부사다.",
    "example": "Cut the vegetables into even pieces for roasting.",
    "translation": "채소를 구울 때 고르게 익도록 크기를 맞춰 자르세요."
  },
  "cut the lime into wedges and serve it alongside the fish": {
    "name": "wedges / alongside",
    "type": "문장별 학습 해설",
    "meaning": "wedges는 쐐기 모양의 조각이다. alongside는 생선 옆에 곁들여 내는 것을 뜻한다.",
    "example": "Serve lemon wedges alongside the grilled shrimp.",
    "translation": "구운 새우에 레몬 조각을 곁들여 내세요."
  },
  "cut the peeled pear into quarters and remove the core": {
    "name": "quarters / core",
    "type": "문장별 학습 해설",
    "meaning": "quarters는 네 등분 조각이고 core는 과일의 씨가 있는 심 부분이다.",
    "example": "Remove the apple core after cutting it into quarters.",
    "translation": "사과를 네 등분한 다음 심을 제거하세요."
  },
  "cut the tofu into bite-sized pieces before patting it dry": {
    "name": "pat A dry",
    "type": "문장별 학습 해설",
    "meaning": "표면을 가볍게 두드려 물기를 제거한다는 뜻이다. bite-sized는 한입 크기다.",
    "example": "Pat the washed lettuce dry with a clean towel.",
    "translation": "씻은 상추를 깨끗한 타월로 가볍게 두드려 물기를 제거하세요."
  },
  "i need a few easy laps to find my breathing rhythm": {
    "name": "easy laps",
    "type": "문장별 학습 해설",
    "meaning": "편안한 강도로 수영하는 몇 번의 왕복 또는 구간을 말한다. breathing rhythm은 호흡의 리듬이다.",
    "example": "Start with a few relaxed lengths in the pool.",
    "translation": "수영장에서 몇 구간 편안하게 수영하는 것부터 시작하세요."
  },
  "how long does it take to swim one lap here": {
    "name": "How long does it take to",
    "type": "문장별 학습 해설",
    "meaning": "행동에 걸리는 시간을 묻는 표현이다. lap은 시설이나 사용 관습에 따라 한 길이 또는 왕복을 가리킬 수 있다.",
    "example": "How long does it take to swim a hundred meters?",
    "translation": "100미터를 수영하는 데 얼마나 걸리나요?"
  },
  "do you happen to know which lane is reserved for beginners": {
    "name": "Do you happen to know",
    "type": "문장별 학습 해설",
    "meaning": "혹시 아는지 정중하게 묻는다. reserved for는 특정 사람들을 위해 지정된이라는 뜻이다.",
    "example": "Do you happen to know when the pool closes?",
    "translation": "혹시 수영장이 언제 문을 닫는지 아세요?"
  },
  "how come this lane is closed today": {
    "name": "How come",
    "type": "문장별 학습 해설",
    "meaning": "이유를 가볍게 묻는 회화 표현이다. 일반적인 why 의문문과 달리 this lane is라는 평서 어순을 쓴다.",
    "example": "How come the shallow end is closed?",
    "translation": "왜 얕은 구역이 폐쇄되었나요?"
  },
  "we practiced negative splits over four hundred meters in the pool": {
    "name": "negative split",
    "type": "문장별 학습 해설",
    "meaning": "전체 구간의 후반부를 전반부보다 빠르게 완주하는 페이스 전략이다. over는 거리 범위를 나타낸다.",
    "example": "Try a negative split on your next timed swim.",
    "translation": "다음 기록 측정 수영에서 후반부를 더 빠르게 해 보세요."
  },
  "her negative split reflected a stronger second half of the swim": {
    "name": "reflect",
    "type": "문장별 학습 해설",
    "meaning": "어떤 결과에 상태나 성과가 드러난다는 뜻이다. stronger second half는 더 좋은 후반부 수행을 의미한다.",
    "example": "Her final lap reflected improved endurance.",
    "translation": "마지막 구간에서 향상된 지구력이 드러났어요."
  },
  "good breathing habits carry over from the pool to open-water swimming": {
    "name": "carry over from A to B",
    "type": "문장별 학습 해설",
    "meaning": "한 환경에서 익힌 기술이 다른 환경에서도 이어진다는 뜻이다. open-water swimming은 야외 자연 수역 수영이다.",
    "example": "Pool training can carry over to open-water events.",
    "translation": "수영장 훈련의 효과가 자연 수역 대회에도 이어질 수 있어요."
  },
  "the lap lane is reserved for a swimming lesson until noon": {
    "name": "lap lane",
    "type": "문장별 학습 해설",
    "meaning": "반복 수영을 위해 구분된 레인이다. until noon은 정오까지 예약 상태가 지속됨을 뜻한다.",
    "example": "The middle lane is reserved until ten.",
    "translation": "가운데 레인은 10시까지 예약되어 있어요."
  },
  "please check the speed sign before entering a lap lane": {
    "name": "speed sign",
    "type": "문장별 학습 해설",
    "meaning": "레인별 권장 수영 속도를 표시한 안내판이다. entering은 레인에 들어가는 행동을 나타낸다.",
    "example": "Check the lane rules before getting into the pool.",
    "translation": "수영장에 들어가기 전에 레인 이용 규칙을 확인하세요."
  },
  "the lap lane next to the wall is less crowded": {
    "name": "less crowded",
    "type": "문장별 학습 해설",
    "meaning": "다른 곳보다 이용자가 적고 덜 혼잡하다는 비교 표현이다. next to는 바로 옆 위치를 가리킨다.",
    "example": "The pool is less crowded in the early morning.",
    "translation": "이른 아침에는 수영장이 덜 붐벼요."
  },
  "i hope i can build a business that pays people fairly": {
    "name": "pay people fairly",
    "type": "문장별 학습 해설",
    "meaning": "직원 등에게 공정한 대가를 지급한다는 표현이다. that절은 만들고 싶은 사업의 특징을 설명한다.",
    "example": "I want to run a company that treats employees fairly.",
    "translation": "직원을 공정하게 대하는 회사를 운영하고 싶어요."
  },
  "i hope we eventually have a home with room for guests": {
    "name": "eventually / room for",
    "type": "문장별 학습 해설",
    "meaning": "eventually는 시간이 지나 결국이라는 뜻이다. room for guests는 손님을 맞을 공간을 뜻하며 꼭 별도 객실은 아니다.",
    "example": "I hope we'll eventually have room for a garden.",
    "translation": "언젠가는 정원을 만들 공간이 생기면 좋겠어요."
  },
  "i hope to earn enough to take a month off every few years": {
    "name": "take time off",
    "type": "문장별 학습 해설",
    "meaning": "일이나 업무에서 일정 기간 쉬는 표현이다. enough to는 그 휴가를 가능하게 할 정도를 나타낸다.",
    "example": "I'd like to take two weeks off next summer.",
    "translation": "내년 여름에 2주 정도 쉬고 싶어요."
  },
  "i hope my savings will give me the freedom to change careers": {
    "name": "freedom to",
    "type": "문장별 학습 해설",
    "meaning": "직업을 바꿀 수 있는 선택의 여유를 의미한다. savings가 주어인 비유적인 표현이다.",
    "example": "An emergency fund gives me the freedom to decline a bad offer.",
    "translation": "비상 자금이 있으면 좋지 않은 제안을 거절할 여유가 생겨요."
  },
  "i hope my children grow up feeling safe enough to ask for help": {
    "name": "grow up -ing",
    "type": "문장별 학습 해설",
    "meaning": "자라면서 어떤 감정이나 상태를 경험한다는 뜻이다. safe enough to는 도움을 요청할 만큼 심리적으로 안전함을 나타낸다.",
    "example": "I hope they grow up knowing they can rely on us.",
    "translation": "우리를 의지할 수 있다는 걸 알고 자랐으면 좋겠어요."
  },
  "i hope i never lose my curiosity about other cultures": {
    "name": "curiosity about",
    "type": "문장별 학습 해설",
    "meaning": "특정 대상에 대한 호기심을 뜻한다. never lose는 그런 마음을 계속 유지하고 싶은 소망이다.",
    "example": "I want to keep my curiosity about the world.",
    "translation": "세상에 대한 호기심을 계속 간직하고 싶어요."
  },
  "i hope to perform my own music in a small theater someday": {
    "name": "perform one's own music",
    "type": "문장별 학습 해설",
    "meaning": "자신이 만든 음악을 연주하거나 공연한다는 뜻이다. someday는 막연한 미래의 어느 날이다.",
    "example": "Someday I'd love to perform my songs for an audience.",
    "translation": "언젠가 관객 앞에서 제 곡을 공연하고 싶어요."
  },
  "i hope my english gets good enough to handle a difficult negotiation": {
    "name": "get good enough to",
    "type": "문장별 학습 해설",
    "meaning": "어떤 일을 할 수 있을 만큼 능력이 향상된다는 뜻이다. handle은 어려운 협상을 처리하거나 이끌어 간다는 의미다.",
    "example": "I want my English to get good enough to explain technical problems.",
    "translation": "기술 문제를 설명할 만큼 영어 실력이 좋아졌으면 해요."
  },
  "i hope the work i do leaves something useful behind": {
    "name": "leave something behind",
    "type": "문장별 학습 해설",
    "meaning": "자신이 떠난 뒤에도 남는 성과나 가치를 남긴다는 비유적 표현이다. I do는 work를 수식한다.",
    "example": "I want to leave behind something my community can use.",
    "translation": "지역 사회가 활용할 수 있는 무언가를 남기고 싶어요."
  },
  "i'm saving up for a down payment so i can finally buy my own home": {
    "name": "save up for",
    "type": "문장별 학습 해설",
    "meaning": "특정 목적을 위해 돈을 모은다는 구동사다. down payment는 주택 구매 때 먼저 마련하는 자기 부담금이다.",
    "example": "We're saving up for a larger down payment.",
    "translation": "우리는 더 큰 초기 자금을 마련하려고 저축하고 있어요."
  },
  "does the front half of this train split off at the next junction": {
    "name": "split off",
    "type": "문장별 학습 해설",
    "meaning": "열차 일부가 다른 부분에서 분리되어 별도 경로로 이동한다는 뜻이다. junction은 선로가 갈라지는 지점이다.",
    "example": "Will the rear cars split off at the next station?",
    "translation": "뒤쪽 객차가 다음 역에서 분리되나요?"
  },
  "is the station entrance on this side closed for construction": {
    "name": "closed for construction",
    "type": "문장별 학습 해설",
    "meaning": "공사 때문에 통행이 제한되거나 폐쇄된 상태다. on this side는 이쪽에 있는 입구를 가리킨다.",
    "example": "The north entrance is closed for repairs.",
    "translation": "북쪽 입구는 보수 공사로 폐쇄되어 있어요."
  },
  "can i use the same fare card on the airport express": {
    "name": "fare card",
    "type": "문장별 학습 해설",
    "meaning": "대중교통 요금을 지불하는 카드다. airport express는 공항으로 가는 급행 교통편이다.",
    "example": "Does this fare card work on local buses?",
    "translation": "이 교통카드를 시내버스에서도 쓸 수 있나요?"
  },
  "where is the accessible route to the opposite platform": {
    "name": "accessible route",
    "type": "문장별 학습 해설",
    "meaning": "이동 약자도 이용할 수 있도록 마련된 경로를 뜻한다. opposite platform은 맞은편 승강장이다.",
    "example": "Is there an accessible entrance to platform three?",
    "translation": "3번 승강장에 접근 가능한 입구가 있나요?"
  },
  "can i board with a folded bicycle during rush hour": {
    "name": "folded bicycle / board",
    "type": "문장별 학습 해설",
    "meaning": "접은 자전거를 소지한 채 탑승할 수 있는지 묻는다. rush hour는 출퇴근 혼잡 시간대다.",
    "example": "Can passengers board with folded scooters?",
    "translation": "접은 킥보드를 가지고 탑승할 수 있나요?"
  },
  "is this carriage reserved for passengers with seat assignments": {
    "name": "carriage / seat assignment",
    "type": "문장별 학습 해설",
    "meaning": "carriage는 객차이며 미국식 영어에서는 train car도 흔하다. seat assignment는 지정 좌석을 뜻한다.",
    "example": "Is this train car for reserved seating only?",
    "translation": "이 객차는 지정 좌석 이용객 전용인가요?"
  },
  "does this train skip any stations during rush hour": {
    "name": "skip stations",
    "type": "문장별 학습 해설",
    "meaning": "일부 역에 정차하지 않고 통과한다는 뜻이다. any는 어떤 역이라도 있는지를 묻는 의문문에 쓰인다.",
    "example": "Does the express train skip this stop?",
    "translation": "급행열차는 이 역을 통과하나요?"
  },
  "can i transfer between these lines without tapping out": {
    "name": "tap out",
    "type": "문장별 학습 해설",
    "meaning": "교통카드를 단말기에 대고 개찰구를 나가거나 이용 종료를 기록한다는 표현이다.",
    "example": "Do I need to tap out before changing lines?",
    "translation": "노선을 갈아타기 전에 카드를 찍고 나가야 하나요?"
  },
  "does the weekend schedule apply on public holidays too": {
    "name": "apply on",
    "type": "문장별 학습 해설",
    "meaning": "특정 날짜에 일정이나 규정이 적용된다는 뜻이다. public holidays는 공휴일이다.",
    "example": "Does the reduced schedule apply on holidays?",
    "translation": "공휴일에도 단축 운행 일정이 적용되나요?"
  },
  "does this train have a car with unreserved seating": {
    "name": "unreserved seating",
    "type": "문장별 학습 해설",
    "meaning": "사전에 좌석을 지정하지 않고 이용하는 자유석을 의미한다. car는 열차 객차다.",
    "example": "Where is the car with open seating?",
    "translation": "자유롭게 앉을 수 있는 객차는 어디인가요?"
  },
  "can we reserve the freight elevator for the moving truck": {
    "name": "freight elevator",
    "type": "문장별 학습 해설",
    "meaning": "짐이나 화물을 옮기는 화물용 엘리베이터다. for는 이삿짐 차량 작업을 위한 용도를 나타낸다.",
    "example": "Reserve the service elevator for the furniture delivery.",
    "translation": "가구 배송을 위해 화물용 엘리베이터를 예약하세요."
  },
  "could we photograph the existing damage before moving in": {
    "name": "existing damage",
    "type": "문장별 학습 해설",
    "meaning": "입주 전부터 존재하는 손상을 뜻한다. photograph는 사진을 찍어 기록한다는 동사다.",
    "example": "Let's document the scratches before we move in.",
    "translation": "입주하기 전에 흠집을 기록해 두자."
  },
  "let's measure the stairwell before ordering the wardrobe": {
    "name": "stairwell / wardrobe",
    "type": "문장별 학습 해설",
    "meaning": "stairwell은 계단이 놓인 공간이다. wardrobe는 옷장으로, 운반이 가능한지 치수를 확인하는 문맥이다.",
    "example": "Measure the doorway before buying the couch.",
    "translation": "소파를 사기 전에 출입문 치수를 재세요."
  },
  "let's take pictures of the meter readings before we leave": {
    "name": "meter readings",
    "type": "문장별 학습 해설",
    "meaning": "전기·수도·가스 등의 계량기 표시값이다. 떠나기 전 사용량 정산에 필요한 값을 기록한다.",
    "example": "Record the water meter reading on moving day.",
    "translation": "이사하는 날 수도 계량기 값을 기록하세요."
  },
  "we should label the boxes by the room they'll go into": {
    "name": "label A by B",
    "type": "문장별 학습 해설",
    "meaning": "박스를 배치할 방에 따라 구분 표시한다는 뜻이다. they'll go into가 room을 수식한다.",
    "example": "Label the boxes by their destination.",
    "translation": "상자를 도착할 장소에 따라 표시하세요."
  },
  "i need to transfer the internet service to the new address": {
    "name": "transfer service",
    "type": "문장별 학습 해설",
    "meaning": "기존 서비스를 새 주소나 계정 등으로 이전한다는 뜻이다.",
    "example": "Can I transfer my utility account to the new apartment?",
    "translation": "공과금 계정을 새 아파트로 이전할 수 있나요?"
  },
  "could you confirm when the keys will be handed over": {
    "name": "hand over",
    "type": "문장별 학습 해설",
    "meaning": "물건이나 권한을 상대에게 인계한다는 구동사다. will be handed over는 미래 수동태다.",
    "example": "When will the landlord hand over the keys?",
    "translation": "집주인은 언제 열쇠를 인계하나요?"
  },
  "let's keep the essentials in a bag we can open immediately": {
    "name": "essentials",
    "type": "문장별 학습 해설",
    "meaning": "당장 필요한 필수 물품을 의미하는 복수 명사다. 가방을 바로 열 수 있도록 따로 챙기자는 뜻이다.",
    "example": "Pack the essentials in an overnight bag.",
    "translation": "필수품은 하룻밤용 가방에 챙기세요."
  },
  "let's label the boxes with the room they belong in": {
    "name": "belong in",
    "type": "문장별 학습 해설",
    "meaning": "물건이 놓여야 할 적절한 위치를 뜻한다. with는 상자에 적을 표시 내용을 나타낸다.",
    "example": "Mark each box with the room it belongs in.",
    "translation": "각 상자에 들어갈 방 이름을 표시하세요."
  },
  "can we keep the bedding separate so it's easy to unpack tonight": {
    "name": "keep A separate",
    "type": "문장별 학습 해설",
    "meaning": "다른 짐과 분리해 두는 5형식 구조다. so는 밤에 쉽게 풀 수 있도록이라는 목적·결과를 나타낸다.",
    "example": "Keep the towels separate so we can find them quickly.",
    "translation": "수건은 빨리 찾을 수 있도록 따로 두자."
  }
};
 Object.assign(target,notes);
})();

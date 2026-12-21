// Sentence-specific notes selected from missingDirect audit at 820563eab15cf2e09cda1829ea15677769a82212.
(function(){
 const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
 const notes={
  "we need to distinguish startup scrap from defects during steady-state operation": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "distinguish는 두 대상을 구별한다는 뜻이다. startup scrap은 시동 중 폐기물, steady-state operation은 안정 상태에서의 가동이다.",
    "example": "Distinguish setup waste from recurring production losses.",
    "translation": "설정 과정의 폐기물과 반복적인 생산 손실을 구별하세요."
  },
  "let's log the web temperature at each dryer exit under steady-state conditions": {
    "name": "web temperature",
    "type": "문장별 학습 해설",
    "meaning": "web은 여기서 인터넷이 아니라 연속 이송되는 필름이나 종이 원단이다. log는 측정값을 기록한다는 뜻이다.",
    "example": "Log the web tension at the coating station.",
    "translation": "코팅 구간의 원단 장력을 기록하세요."
  },
  "we need to confirm whether the defect repeats at the circumference of a particular roller": {
    "name": "circumference",
    "type": "문장별 학습 해설",
    "meaning": "circumference는 원주의 길이이다. 결함의 반복 간격이 특정 롤러의 원주에 해당하는지 확인하는 문맥이다.",
    "example": "Compare the defect spacing with the roller circumference.",
    "translation": "결함 간격을 롤러의 원주와 비교하세요."
  },
  "let's check for solvent retention in the center of the wound roll": {
    "name": "check for / retention",
    "type": "문장별 학습 해설",
    "meaning": "check for는 어떤 현상의 존재 여부를 확인한다. solvent retention은 용제가 남아 있는 현상이며 wound는 wind(감다)의 과거분사이다.",
    "example": "Check for residual solvent in the inner layers.",
    "translation": "내부 층에 잔류 용제가 있는지 확인하세요."
  },
  "we need to distinguish material lost during startup from scrap generated during steady production": {
    "name": "과거분사 수식",
    "type": "문장별 학습 해설",
    "meaning": "lost와 generated는 각각 material과 scrap을 뒤에서 수식한다. 생산 시작 중 손실과 정상 생산 중 폐기물을 구별하는 문장이다.",
    "example": "Separate material damaged in transit from factory rejects.",
    "translation": "운송 중 손상된 자재와 공장 불합격품을 구분하세요."
  },
  "let's track coating consumption against the actual area processed": {
    "name": "track A against B",
    "type": "문장별 학습 해설",
    "meaning": "against는 여기서 비교 기준을 나타낸다. 실제 처리 면적 대비 코팅액 사용량을 추적한다.",
    "example": "Track energy consumption against daily output.",
    "translation": "일일 생산량 대비 에너지 사용량을 추적하세요."
  },
  "we should confirm that the coating solution has reached a stable temperature before starting the trial": {
    "name": "has reached / before -ing",
    "type": "문장별 학습 해설",
    "meaning": "현재완료 has reached는 시험 시작 전 목표 상태에 도달했는지 확인하는 표현이다. before 뒤에는 동명사가 올 수 있다.",
    "example": "Confirm that the tank has reached the target temperature before sampling.",
    "translation": "시료를 채취하기 전에 탱크가 목표 온도에 도달했는지 확인하세요."
  },
  "let's trend the exhaust temperature alongside the solvent concentration readings": {
    "name": "trend / alongside",
    "type": "문장별 학습 해설",
    "meaning": "trend는 기술 문맥에서 시간에 따른 측정값의 추이를 기록한다는 뜻이다. alongside는 함께 비교한다는 의미이다.",
    "example": "Trend the motor current alongside the line speed.",
    "translation": "라인 속도와 함께 모터 전류 추이를 기록하세요."
  },
  "we need to investigate whether the edge curl changes with humidity": {
    "name": "edge curl / with",
    "type": "문장별 학습 해설",
    "meaning": "edge curl은 원단 가장자리의 말림 현상이다. with humidity는 습도 변화에 따라 달라지는지를 나타낸다.",
    "example": "Check whether the film stiffness changes with temperature.",
    "translation": "온도에 따라 필름 강성이 달라지는지 확인하세요."
  },
  "let's separate material losses during threading from normal process scrap": {
    "name": "threading",
    "type": "문장별 학습 해설",
    "meaning": "threading은 여기서 원단을 롤러 경로에 통과시켜 장착하는 작업이다. separate A from B는 A와 B를 구분한다.",
    "example": "Record the waste generated during web threading separately.",
    "translation": "원단을 끼울 때 발생한 폐기물을 별도로 기록하세요."
  },
  "please retain a sample from each roll for traceability": {
    "name": "retain / traceability",
    "type": "문장별 학습 해설",
    "meaning": "retain은 나중에 확인할 수 있도록 보관한다는 뜻이다. traceability는 생산 및 유통 이력을 추적할 수 있는 특성이다.",
    "example": "Retain a labeled specimen from every batch.",
    "translation": "각 배치에서 라벨을 붙인 시험편을 보관하세요."
  },
  "we should verify the test dwell time before comparing the peel results": {
    "name": "dwell time / peel",
    "type": "문장별 학습 해설",
    "meaning": "dwell time은 시험 중 정해진 상태를 유지하는 시간이고 peel results는 박리 시험 결과이다.",
    "example": "Use the specified dwell time for the adhesion test.",
    "translation": "접착력 시험에 지정된 유지 시간을 적용하세요."
  },
  "let's verify the measurement system before attributing the variation to production": {
    "name": "attribute A to B",
    "type": "문장별 학습 해설",
    "meaning": "attribute는 현상의 원인을 특정 요인으로 돌린다는 뜻이다. 측정 자체의 문제인지 먼저 확인하자는 문장이다.",
    "example": "Don't attribute the discrepancy to the operator until the gauge is checked.",
    "translation": "계측기를 확인하기 전에는 차이의 원인을 작업자에게 돌리지 마세요."
  },
  "the customer requires lot-level traceability for every shipped roll": {
    "name": "lot-level traceability",
    "type": "문장별 학습 해설",
    "meaning": "lot-level은 제조 로트 단위를 뜻하며 shipped는 이미 출하된 롤을 수식한다.",
    "example": "The labels must provide batch-level traceability.",
    "translation": "라벨은 배치 단위의 이력 추적이 가능해야 합니다."
  },
  "let's confirm the acceptance criteria for defects near the trimmed edge": {
    "name": "acceptance criteria",
    "type": "문장별 학습 해설",
    "meaning": "acceptance criteria는 합격 여부를 판단하는 기준이다. trimmed edge는 절단하여 정리한 가장자리이다.",
    "example": "Review the acceptance criteria for surface scratches.",
    "translation": "표면 흠집의 합격 기준을 검토하세요."
  },
  "can we trace the affected rolls back to the adhesive batch": {
    "name": "trace A back to B",
    "type": "문장별 학습 해설",
    "meaning": "trace back to는 제품이나 문제를 원래의 원인 또는 생산 이력까지 역추적한다는 뜻이다. affected는 문제가 발생한 롤을 가리킨다.",
    "example": "Trace the returned material back to its supplier lot.",
    "translation": "반품 자재의 공급업체 로트를 역추적하세요."
  },
  "we should retain an untested sample from the same lot": {
    "name": "untested / same lot",
    "type": "문장별 학습 해설",
    "meaning": "untested는 아직 시험하지 않은 상태라는 뜻이다. 같은 제조 로트의 미시험 시료를 보관한다.",
    "example": "Keep an untested specimen for later comparison.",
    "translation": "나중에 비교할 수 있도록 미시험 시험편을 보관하세요."
  },
  "let's check whether the variation is associated with a specific material lot": {
    "name": "be associated with",
    "type": "문장별 학습 해설",
    "meaning": "관련성이 있는지를 나타내며 인과관계를 확정하는 표현은 아니다.",
    "example": "Check whether the discoloration is associated with storage conditions.",
    "translation": "변색이 보관 조건과 관련이 있는지 확인하세요."
  },
  "retain one sample from each parent roll for traceability": {
    "name": "parent roll",
    "type": "문장별 학습 해설",
    "meaning": "parent roll은 여러 작은 롤로 가공되기 전의 모롤이다. from each는 각각에서 하나씩을 뜻한다.",
    "example": "Assign a unique number to each parent roll.",
    "translation": "각 모롤에 고유 번호를 부여하세요."
  },
  "we should investigate whether the defect follows the machine direction": {
    "name": "machine direction",
    "type": "문장별 학습 해설",
    "meaning": "machine direction은 연속 제조 공정에서 원단이 이동하는 방향이다. follows는 결함이 그 방향을 따라 나타나는지 묻는 표현이다.",
    "example": "Mark the machine direction on the test specimens.",
    "translation": "시험편에 기계 진행 방향을 표시하세요."
  },
  "i want to be able to handle a business negotiation in english on my own": {
    "name": "be able to / on my own",
    "type": "문장별 학습 해설",
    "meaning": "be able to는 능력의 습득이나 가능성을 나타낸다. on my own은 다른 사람의 도움 없이 스스로라는 뜻이다.",
    "example": "I want to be able to lead a meeting in English on my own.",
    "translation": "혼자 영어로 회의를 진행할 수 있게 되고 싶어요."
  },
  "i'd like to save enough for my children's tuition without borrowing money": {
    "name": "save enough for / without -ing",
    "type": "문장별 학습 해설",
    "meaning": "save enough for는 특정 비용을 충당할 만큼 저축한다는 뜻이다. without borrowing은 빌리지 않고라는 조건이다.",
    "example": "I'd like to save enough for a deposit without taking out a loan.",
    "translation": "대출을 받지 않고 계약금에 필요한 만큼 저축하고 싶어요."
  },
  "i'm trying to build habits that i can maintain well into retirement": {
    "name": "well into",
    "type": "문장별 학습 해설",
    "meaning": "well into는 일정 시점이나 기간의 상당 부분까지 이어짐을 강조한다. that 절은 habits를 수식한다.",
    "example": "I hope to keep exercising well into my seventies.",
    "translation": "70대가 되어서도 한참 동안 운동을 계속하고 싶어요."
  },
  "i want to build a portfolio that reflects what i'm capable of": {
    "name": "be capable of",
    "type": "문장별 학습 해설",
    "meaning": "be capable of는 무엇을 할 능력이 있다는 뜻이다. what 절은 reflect의 목적어이다.",
    "example": "Choose projects that show what you're capable of.",
    "translation": "자신의 능력을 보여 주는 프로젝트를 선택하세요."
  },
  "i'm setting aside part of each paycheck for a future business": {
    "name": "set aside",
    "type": "문장별 학습 해설",
    "meaning": "set aside는 돈이나 시간을 특정 목적을 위해 따로 마련한다는 뜻이다. paycheck은 급여를 뜻한다.",
    "example": "I'm setting aside money for professional training.",
    "translation": "직무 교육을 위해 돈을 따로 모으고 있어요."
  },
  "i want to be able to handle a job interview entirely in english": {
    "name": "entirely in English",
    "type": "문장별 학습 해설",
    "meaning": "entirely는 일부가 아닌 전부를 강조한다. handle은 면접 상황을 감당하고 수행한다는 의미이다.",
    "example": "I'd like to give a presentation entirely in English.",
    "translation": "전부 영어로 발표하고 싶어요."
  },
  "i'd like to finish my degree before i turn forty": {
    "name": "turn + 나이",
    "type": "문장별 학습 해설",
    "meaning": "turn은 특정 나이가 된다는 뜻이다. finish my degree는 학위 과정을 마친다는 의미이다.",
    "example": "I hope to change careers before I turn fifty.",
    "translation": "50세가 되기 전에 직업을 바꾸고 싶어요."
  },
  "my goal is to have a retirement budget that includes travel": {
    "name": "goal is to",
    "type": "문장별 학습 해설",
    "meaning": "목표의 구체적 내용을 to부정사로 제시한다. that includes travel은 여행 비용도 포함하는 예산을 뜻한다.",
    "example": "My goal is to have enough savings to cover medical expenses.",
    "translation": "의료비를 충당할 충분한 저축을 마련하는 것이 목표예요."
  },
  "i want to build a portfolio that reflects what i can really do": {
    "name": "reflect / what 절",
    "type": "문장별 학습 해설",
    "meaning": "reflect는 능력을 실제로 드러낸다는 뜻이며 what I can really do는 내가 실제로 할 수 있는 일을 의미한다.",
    "example": "My resume should reflect what I've accomplished.",
    "translation": "이력서에는 제가 이룬 성과가 드러나야 해요."
  },
  "i'm trying to replace unnecessary spending with long-term savings": {
    "name": "replace A with B",
    "type": "문장별 학습 해설",
    "meaning": "A를 B로 대체한다는 구조이다. with 뒤에 새로 선택하는 것이 온다.",
    "example": "I'm replacing impulse purchases with planned savings.",
    "translation": "충동구매 대신 계획적으로 저축하고 있어요."
  },
  "let's find a time that works in both time zones": {
    "name": "work / time zone",
    "type": "문장별 학습 해설",
    "meaning": "work는 여기서 시간이나 일정이 적절하다는 뜻이다. both time zones는 두 시간대를 모두 가리킨다.",
    "example": "Does Sunday evening work for both of us?",
    "translation": "일요일 저녁이 우리 둘 다 괜찮을까?"
  },
  "can we have a video call while we're both making breakfast": {
    "name": "while / both",
    "type": "문장별 학습 해설",
    "meaning": "while은 두 행동이 동시에 일어나는 시간을 나타낸다. both는 우리 두 사람 모두라는 의미이다.",
    "example": "Let's talk while we're both walking home.",
    "translation": "우리 둘 다 집에 걸어가는 동안 이야기하자."
  },
  "let's keep each other in the loop without feeling obligated to text constantly": {
    "name": "keep someone in the loop",
    "type": "문장별 학습 해설",
    "meaning": "상대방에게 필요한 소식과 정보를 계속 알려 준다는 관용표현이다. feel obligated to는 의무감을 느낀다는 뜻이다.",
    "example": "Keep me in the loop when your plans change.",
    "translation": "계획이 바뀌면 나에게도 알려 줘."
  },
  "let's not feel guilty if we miss a call occasionally": {
    "name": "feel guilty / miss a call",
    "type": "문장별 학습 해설",
    "meaning": "feel guilty는 죄책감을 느끼다, miss a call은 전화를 받지 못하거나 예정된 통화를 놓치다라는 의미이다.",
    "example": "Don't feel guilty if you need some time alone.",
    "translation": "혼자만의 시간이 필요해도 미안해하지 마."
  },
  "let's pick a show we can watch together over video chat": {
    "name": "over video chat",
    "type": "문장별 학습 해설",
    "meaning": "over는 여기서 소통 수단을 나타낸다. show 뒤에는 목적격 관계대명사가 생략되어 있다.",
    "example": "We can plan our trip over a video call.",
    "translation": "영상 통화로 우리 여행을 계획할 수 있어."
  },
  "let's keep a shared calendar so we don't miss our calls": {
    "name": "so + 절",
    "type": "문장별 학습 해설",
    "meaning": "so는 목적을 나타내어 통화 약속을 놓치지 않도록이라는 의미를 전달한다.",
    "example": "Let's set a reminder so we remember our anniversary.",
    "translation": "기념일을 기억할 수 있게 알림을 설정하자."
  },
  "let's keep the call short if you're running on no sleep": {
    "name": "run on no sleep",
    "type": "문장별 학습 해설",
    "meaning": "거의 잠을 못 잔 상태로 일상 활동을 이어 간다는 구어 표현이다.",
    "example": "You're running on very little sleep, so get some rest.",
    "translation": "잠을 거의 못 잤으니 좀 쉬어."
  },
  "let's keep one evening a week free for a proper video date": {
    "name": "keep A free",
    "type": "문장별 학습 해설",
    "meaning": "시간을 다른 일정으로 채우지 않고 비워 두는 표현이다. one evening a week는 일주일에 저녁 한 번이다.",
    "example": "Can we keep Friday night free for dinner together?",
    "translation": "금요일 저녁은 같이 식사할 수 있게 비워 둘까?"
  },
  "let's send each other a picture of something good from our day": {
    "name": "send each other",
    "type": "문장별 학습 해설",
    "meaning": "each other는 서로를 뜻하는 상호대명사이다. something good처럼 부정대명사는 형용사가 뒤에서 수식한다.",
    "example": "Let's tell each other something funny that happened today.",
    "translation": "오늘 있었던 재미있는 일을 서로 이야기하자."
  },
  "let's keep a shared list of things to do when we reunite": {
    "name": "reunite / to do",
    "type": "문장별 학습 해설",
    "meaning": "reunite는 떨어져 있던 사람들이 다시 만나다라는 뜻이다. to do는 things를 수식한다.",
    "example": "We made a list of places to visit when we reunite.",
    "translation": "다시 만나면 가 볼 장소 목록을 만들었어."
  },
  "can we start over with a better understanding of each other": {
    "name": "start over",
    "type": "문장별 학습 해설",
    "meaning": "start over는 이전 시도를 마치고 새로 시작한다는 뜻이다. understanding of each other는 서로에 대한 이해이다.",
    "example": "Let's start over after we've both had time to think.",
    "translation": "우리 둘 다 생각할 시간을 가진 뒤 다시 시작하자."
  },
  "can we start over with a calmer conversation": {
    "name": "calmer / with",
    "type": "문장별 학습 해설",
    "meaning": "calmer는 calm의 비교급이다. with는 새로 시작할 때의 대화 방식을 제시한다.",
    "example": "Let's try again with a calmer tone.",
    "translation": "좀 더 차분한 말투로 다시 이야기해 보자."
  },
  "let's check in tomorrow and see how we're both feeling": {
    "name": "check in",
    "type": "문장별 학습 해설",
    "meaning": "여기서 check in은 호텔 등록이 아니라 상대의 상태를 살피려고 연락하는 의미이다. how 절은 see의 목적어이다.",
    "example": "I'll check in with you after work.",
    "translation": "퇴근 후 네가 어떤지 연락해 볼게."
  },
  "i'm ready to listen without trying to justify myself": {
    "name": "justify oneself",
    "type": "문장별 학습 해설",
    "meaning": "자신의 행동이 정당했다고 설명하는 것을 뜻한다. without -ing는 하지 않은 행동을 나타낸다.",
    "example": "I want to listen without defending my actions.",
    "translation": "내 행동을 변호하려 하지 않고 네 말을 듣고 싶어."
  },
  "i appreciate that you came back to talk things through": {
    "name": "talk things through",
    "type": "문장별 학습 해설",
    "meaning": "문제의 세부 사항을 충분히 이야기하여 해결책이나 이해에 이르는 것을 뜻한다.",
    "example": "Let's talk the disagreement through before making a decision.",
    "translation": "결정을 내리기 전에 의견 차이에 대해 충분히 이야기하자."
  },
  "can we start fresh without ignoring what happened": {
    "name": "start fresh",
    "type": "문장별 학습 해설",
    "meaning": "새로운 마음가짐으로 다시 시작하다는 뜻이다. without ignoring은 이전 일을 외면하지 않는다는 조건이다.",
    "example": "We can start fresh and still learn from our mistakes.",
    "translation": "우리 실수에서 배우면서도 새롭게 시작할 수 있어."
  },
  "thank you for giving me another chance to explain myself": {
    "name": "thank you for -ing",
    "type": "문장별 학습 해설",
    "meaning": "감사의 이유를 동명사로 연결한다. explain myself는 자신의 말이나 행동을 설명한다는 의미이다.",
    "example": "Thank you for giving me time to explain my decision.",
    "translation": "내 결정을 설명할 시간을 줘서 고마워."
  },
  "can we start the evening over on a better note": {
    "name": "on a better note",
    "type": "문장별 학습 해설",
    "meaning": "분위기나 정서적 상태를 더 긍정적으로 바꾸는 표현이다. start A over는 A를 다시 시작한다는 뜻이다.",
    "example": "Let's end this conversation on a positive note.",
    "translation": "이 대화를 긍정적인 분위기로 마무리하자."
  },
  "thank you for giving me another chance to explain": {
    "name": "another chance to",
    "type": "문장별 학습 해설",
    "meaning": "another는 추가적인 한 번을 뜻한다. to explain은 어떤 기회인지를 설명한다.",
    "example": "I appreciate another chance to make things right.",
    "translation": "바로잡을 기회를 한 번 더 줘서 고마워."
  },
  "i'd like to make things right without making excuses": {
    "name": "make things right",
    "type": "문장별 학습 해설",
    "meaning": "잘못된 상황을 바로잡는다는 관용표현이다. make excuses는 변명한다는 뜻이다.",
    "example": "I'm going to make things right by keeping my promise.",
    "translation": "약속을 지켜서 상황을 바로잡을게."
  },
  "i'm working on breathing to both sides": {
    "name": "work on -ing",
    "type": "문장별 학습 해설",
    "meaning": "work on은 기술을 개선하려고 노력한다는 뜻이다. 수영에서 양쪽으로 번갈아 호흡하는 연습을 가리킨다.",
    "example": "I'm working on keeping my head steady while swimming.",
    "translation": "수영할 때 머리를 안정적으로 유지하는 연습을 하고 있어요."
  },
  "let's finish with a few easy laps": {
    "name": "finish with / lap",
    "type": "문장별 학습 해설",
    "meaning": "finish with는 마지막 활동을 무엇으로 마치는지 말한다. lap은 수영장에서는 정해진 길이를 한 번 도는 단위로 쓰이며 시설에 따라 정의가 다를 수 있다.",
    "example": "Let's finish with some gentle stretching.",
    "translation": "가벼운 스트레칭으로 마무리합시다."
  },
  "are kickboards available at this pool": {
    "name": "kickboard / available",
    "type": "문장별 학습 해설",
    "meaning": "kickboard는 발차기 연습용 부력판이다. available은 사용할 수 있거나 비치되어 있다는 뜻이다.",
    "example": "Are pull buoys available for practice?",
    "translation": "연습용 풀부이가 비치되어 있나요?"
  },
  "i need to empty the water out of my goggles": {
    "name": "empty A out of B",
    "type": "문장별 학습 해설",
    "meaning": "B 안에 들어 있는 A를 비워 낸다는 의미이다. goggles는 수영용 물안경이다.",
    "example": "I need to shake the sand out of my shoes.",
    "translation": "신발 안의 모래를 털어 내야 해요."
  },
  "is this lane reserved for a swim lesson": {
    "name": "be reserved for",
    "type": "문장별 학습 해설",
    "meaning": "특정 사람이나 활동을 위해 예약 또는 지정되어 있다는 뜻이다. lane은 수영장의 레인이다.",
    "example": "This lane is reserved for the swim team.",
    "translation": "이 레인은 수영팀 전용입니다."
  },
  "i'm working on a smoother turn at the wall": {
    "name": "smoother turn",
    "type": "문장별 학습 해설",
    "meaning": "수영장에서 벽을 이용해 방향을 바꾸는 턴 동작을 더 매끄럽게 개선한다는 뜻이다.",
    "example": "I'm practicing a smoother transition between strokes.",
    "translation": "영법 사이를 더 매끄럽게 전환하는 연습을 하고 있어요."
  },
  "i forgot to rinse the chlorine out of my swim cap": {
    "name": "rinse A out of B",
    "type": "문장별 학습 해설",
    "meaning": "물로 헹궈 B에 남은 A를 제거한다는 뜻이다. forgot to는 해야 할 일을 잊었다는 의미이다.",
    "example": "Rinse the salt out of your swimsuit after swimming.",
    "translation": "수영한 뒤 수영복의 소금기를 헹궈 내세요."
  },
  "i left my kickboard at the shallow end": {
    "name": "leave A at B",
    "type": "문장별 학습 해설",
    "meaning": "물건을 어떤 장소에 두고 왔다는 뜻이다. shallow end는 수심이 얕은 쪽이다.",
    "example": "I left my towel by the pool entrance.",
    "translation": "수영장 입구 옆에 수건을 두고 왔어요."
  },
  "i'm working on exhaling steadily while my face is underwater": {
    "name": "exhale / steadily",
    "type": "문장별 학습 해설",
    "meaning": "exhale은 숨을 내쉬다, steadily는 일정하게라는 뜻이다. while은 얼굴이 물속에 있는 동안을 나타낸다.",
    "example": "Practice exhaling slowly while you float.",
    "translation": "물에 떠 있는 동안 천천히 숨을 내쉬는 연습을 하세요."
  },
  "do you have a waterproof case for the locker key": {
    "name": "waterproof / for",
    "type": "문장별 학습 해설",
    "meaning": "waterproof는 물이 침투하지 않도록 설계된 것을 뜻한다. for는 용도를 나타낸다.",
    "example": "Do you have a waterproof pouch for my phone?",
    "translation": "휴대폰을 넣을 방수 파우치가 있나요?"
  },
  "let's split the tasks so nobody has to do everything": {
    "name": "split the tasks",
    "type": "문장별 학습 해설",
    "meaning": "여러 작업을 나누어 맡는다는 뜻이다. nobody has to는 어느 누구도 할 필요가 없음을 나타낸다.",
    "example": "Let's divide the roles so everyone can contribute.",
    "translation": "모두가 기여할 수 있도록 역할을 나누자."
  },
  "we can restart from the last checkpoint together": {
    "name": "checkpoint",
    "type": "문장별 학습 해설",
    "meaning": "게임에서 진행 상황이 기록되는 지점이다. restart from은 특정 지점부터 다시 시작한다는 뜻이다.",
    "example": "The game saved our progress at the checkpoint.",
    "translation": "게임이 체크포인트에 진행 상황을 저장했어."
  },
  "can we pause until everyone has loaded in": {
    "name": "load in / until",
    "type": "문장별 학습 해설",
    "meaning": "게임에서 load in은 플레이어가 게임 세계에 접속해 준비가 되는 것을 뜻한다. until은 그 시점까지의 기다림을 나타낸다.",
    "example": "Wait until all the players have loaded in.",
    "translation": "모든 플레이어가 접속할 때까지 기다려."
  },
  "we missed an optional objective on the way here": {
    "name": "optional objective",
    "type": "문장별 학습 해설",
    "meaning": "필수 진행 조건이 아닌 선택 목표이다. on the way here는 여기로 오는 도중을 뜻한다.",
    "example": "We can return to complete the optional objective.",
    "translation": "돌아가서 선택 목표를 완료할 수 있어."
  },
  "let's invite one more person before starting the mission": {
    "name": "one more / before -ing",
    "type": "문장별 학습 해설",
    "meaning": "one more는 추가로 한 명을 뜻한다. before starting은 임무 시작 전이라는 시간을 나타낸다.",
    "example": "We need one more teammate before entering the dungeon.",
    "translation": "던전에 들어가기 전에 팀원 한 명이 더 필요해."
  },
  "let's finish the optional objectives before ending the session": {
    "name": "session",
    "type": "문장별 학습 해설",
    "meaning": "게임에 참여해 플레이하는 한 번의 시간을 session이라고 한다. before 뒤 동명사는 선행할 행동의 기준이다.",
    "example": "Save your progress before ending the session.",
    "translation": "게임 세션을 종료하기 전에 진행 상황을 저장해."
  },
  "let's wait for everyone before starting the puzzle": {
    "name": "wait for",
    "type": "문장별 학습 해설",
    "meaning": "사람이나 사물이 도착하거나 준비되기를 기다린다는 뜻이다. 게임 협동 퍼즐을 시작하기 전의 상황이다.",
    "example": "Wait for the rest of the team before opening the door.",
    "translation": "문을 열기 전에 나머지 팀원을 기다려."
  },
  "can we restart from the last shared checkpoint": {
    "name": "shared checkpoint",
    "type": "문장별 학습 해설",
    "meaning": "팀원들이 함께 사용하는 진행 저장 지점이다. from은 재시작의 출발점을 나타낸다.",
    "example": "We respawned at the shared checkpoint.",
    "translation": "우리는 공동 체크포인트에서 다시 등장했어."
  },
  "does the mission scale to the number of players in the party": {
    "name": "scale to / party",
    "type": "문장별 학습 해설",
    "meaning": "scale to는 조건에 맞춰 크기나 난이도가 조정된다는 뜻이다. party는 게임 속 파티, 즉 플레이어 그룹이다.",
    "example": "The enemy difficulty scales to the size of our group.",
    "translation": "적의 난이도는 우리 그룹 인원수에 맞춰 조정돼."
  },
  "we can split the rewards after we return to town": {
    "name": "split the rewards",
    "type": "문장별 학습 해설",
    "meaning": "보상을 여러 사람에게 나누어 준다는 의미이다. return to town은 게임 내 마을로 복귀한다는 뜻이다.",
    "example": "Let's divide the loot equally after the mission.",
    "translation": "임무가 끝나면 전리품을 똑같이 나누자."
  },
  "we need to reconcile the medication list at discharge": {
    "name": "medication reconciliation",
    "type": "문장별 학습 해설",
    "meaning": "reconcile은 여러 약물 기록을 대조하여 불일치가 없는지 확인하는 뜻이다. at discharge는 퇴원 시점을 나타낸다.",
    "example": "Reconcile the current medication list with the admission record.",
    "translation": "현재 약물 목록을 입원 기록과 대조하세요."
  },
  "could you document the patient's preferred language in the chart": {
    "name": "document / chart",
    "type": "문장별 학습 해설",
    "meaning": "document는 정보를 공식 기록에 남긴다는 뜻이다. chart는 의료 문맥에서 환자 의무기록을 가리킨다.",
    "example": "Document the patient's communication preferences in the chart.",
    "translation": "환자의 의사소통 선호 사항을 의무기록에 기록하세요."
  },
  "could you reconcile the medication list with the patient's discharge summary": {
    "name": "reconcile A with B",
    "type": "문장별 학습 해설",
    "meaning": "두 자료를 대조해 불일치를 확인하고 조정한다는 뜻이다. discharge summary는 퇴원 요약 기록이다.",
    "example": "Compare the home medication list with the discharge instructions.",
    "translation": "가정 복용 약물 목록을 퇴원 지침과 대조하세요."
  },
  "the referral is missing the clinical reason for the requested consultation": {
    "name": "be missing / referral",
    "type": "문장별 학습 해설",
    "meaning": "be missing은 필요한 정보가 빠져 있다는 뜻이다. referral은 다른 의료진에게 진료를 의뢰하는 문서나 절차이다.",
    "example": "The referral should include the reason for the specialist visit.",
    "translation": "진료 의뢰서에는 전문의 방문 사유가 포함되어야 합니다."
  },
  "we need to confirm whether the imaging order has already been completed": {
    "name": "imaging order / 현재완료 수동태",
    "type": "문장별 학습 해설",
    "meaning": "imaging order는 영상검사 처방이다. has been completed는 현재까지 완료되었는지를 나타낸다.",
    "example": "Check whether the laboratory order has been completed.",
    "translation": "검사실 처방이 완료되었는지 확인하세요."
  },
  "can you check whether the follow-up appointment is within the recommended time frame": {
    "name": "within / time frame",
    "type": "문장별 학습 해설",
    "meaning": "within은 정해진 범위 이내를 뜻한다. time frame은 일정 기간이나 시간 범위이다.",
    "example": "Schedule the review within the specified time frame.",
    "translation": "지정된 기간 내에 검토 일정을 잡으세요."
  },
  "the referral is on file, but the authorization hasn't come through yet": {
    "name": "on file / come through",
    "type": "문장별 학습 해설",
    "meaning": "on file은 기록으로 보관되어 있다는 뜻이다. come through는 승인 등이 도착하거나 처리 완료되는 의미이다.",
    "example": "The request is on file, but the approval is still pending.",
    "translation": "신청 기록은 있으나 승인은 아직 대기 중입니다."
  },
  "we need to reconcile the medication list at the transition of care": {
    "name": "transition of care",
    "type": "문장별 학습 해설",
    "meaning": "진료 책임이나 치료 환경이 다른 의료기관 또는 의료진에게 이전되는 과정이다. medication reconciliation은 이 시점의 약물 기록 대조를 뜻한다.",
    "example": "Share the updated medication list at the handoff.",
    "translation": "인계할 때 최신 약물 목록을 공유하세요."
  },
  "could you confirm whether the follow-up requires an in-person visit": {
    "name": "in-person visit",
    "type": "문장별 학습 해설",
    "meaning": "직접 의료기관에 방문하는 대면 진료를 말한다. whether 절은 확인할 내용을 제시한다.",
    "example": "Does the consultation require an in-person visit?",
    "translation": "상담을 위해 직접 방문해야 하나요?"
  },
  "the discharge summary should be available to the receiving provider": {
    "name": "receiving provider / available to",
    "type": "문장별 학습 해설",
    "meaning": "receiving provider는 환자의 치료를 이어받는 의료진이나 의료기관이다. available to는 그 대상이 이용할 수 있음을 뜻한다.",
    "example": "Ensure the transfer documents are available to the receiving team.",
    "translation": "전원 서류를 인계받는 팀이 열람할 수 있도록 하세요."
  },
  "where can i find the bus stop for airport employees": {
    "name": "for / bus stop",
    "type": "문장별 학습 해설",
    "meaning": "for는 해당 정류장의 이용 대상을 나타낸다. Where can I find는 위치를 묻는 표현이다.",
    "example": "Where can I find the shuttle stop for hotel guests?",
    "translation": "호텔 투숙객용 셔틀 정류장은 어디에 있나요?"
  },
  "is the walkway between the terminals covered": {
    "name": "covered / walkway",
    "type": "문장별 학습 해설",
    "meaning": "covered는 여기서 지붕이 있어 비나 햇빛을 피할 수 있는 상태이다. between은 두 터미널 사이를 뜻한다.",
    "example": "Is there a covered walkway to the parking garage?",
    "translation": "주차장으로 이어지는 지붕 있는 보행로가 있나요?"
  },
  "i need to be at the airport before the first train runs": {
    "name": "be at / before",
    "type": "문장별 학습 해설",
    "meaning": "be at은 특정 장소에 있어야 한다는 뜻이다. 첫 열차가 운행되기 전이라는 시간 조건이 붙는다.",
    "example": "I need to be at the station before the ticket office opens.",
    "translation": "매표소가 열리기 전에 역에 도착해야 해요."
  },
  "can i pay the airport express fare with a contactless card": {
    "name": "fare / contactless",
    "type": "문장별 학습 해설",
    "meaning": "fare는 교통수단의 이용 요금이다. contactless card는 단말기에 대거나 가까이 가져가 결제하는 카드이다.",
    "example": "Can I pay the bus fare with a contactless card?",
    "translation": "비접촉식 카드로 버스 요금을 낼 수 있나요?"
  },
  "how often does the free terminal shuttle come by": {
    "name": "come by / how often",
    "type": "문장별 학습 해설",
    "meaning": "come by는 여기서 셔틀이 정류장에 들르는 것을 뜻한다. How often은 운행 빈도를 묻는다.",
    "example": "How often does the hotel shuttle come by?",
    "translation": "호텔 셔틀은 얼마나 자주 오나요?"
  },
  "could you drop me off at the departures level instead of arrivals": {
    "name": "drop someone off",
    "type": "문장별 학습 해설",
    "meaning": "차량으로 누군가를 데려다주고 내려 주는 구동사이다. instead of는 대체할 장소를 대비한다.",
    "example": "Could you drop me off near the ticket counter?",
    "translation": "매표소 근처에 내려 주시겠어요?"
  },
  "is the pedestrian walkway to the rental car center covered": {
    "name": "pedestrian walkway",
    "type": "문장별 학습 해설",
    "meaning": "pedestrian은 보행자용이라는 뜻이다. covered는 지붕이 있는 상태를 뜻한다.",
    "example": "Is the pedestrian walkway to the station well lit?",
    "translation": "역으로 가는 보행로에 조명이 잘 되어 있나요?"
  },
  "does the airport train run between terminals after midnight": {
    "name": "run / after midnight",
    "type": "문장별 학습 해설",
    "meaning": "run은 교통수단이 운행한다는 뜻이다. after midnight은 자정 이후를 나타낸다.",
    "example": "Does the subway run after midnight on Fridays?",
    "translation": "금요일에는 지하철이 자정 이후에도 운행하나요?"
  },
  "does the airport express stop at both passenger terminals": {
    "name": "stop at / both",
    "type": "문장별 학습 해설",
    "meaning": "stop at은 특정 정류장이나 역에 정차한다는 뜻이다. both는 두 여객 터미널 모두를 의미한다.",
    "example": "Does this train stop at both downtown stations?",
    "translation": "이 열차는 시내의 두 역에 모두 정차하나요?"
  },
  "where can i catch the replacement bus while the train is out of service": {
    "name": "catch / out of service",
    "type": "문장별 학습 해설",
    "meaning": "catch는 교통편에 탑승한다는 뜻이다. out of service는 운행이나 서비스가 중단된 상태이다.",
    "example": "Where can I catch the shuttle while the elevator is out of service?",
    "translation": "엘리베이터가 운행 중단된 동안 셔틀은 어디에서 탈 수 있나요?"
  },
  "could you label the boxes by room": {
    "name": "label / by room",
    "type": "문장별 학습 해설",
    "meaning": "label은 표시나 이름표를 붙인다는 뜻이다. by room은 방별로 분류하는 기준을 나타낸다.",
    "example": "Label the containers by contents.",
    "translation": "용기를 내용물별로 표시하세요."
  },
  "we need to measure the elevator before moving day": {
    "name": "measure / moving day",
    "type": "문장별 학습 해설",
    "meaning": "measure는 치수를 측정한다는 뜻이다. moving day는 이사하는 날이다.",
    "example": "Measure the doorway before ordering the couch.",
    "translation": "소파를 주문하기 전에 출입구 치수를 재세요."
  },
  "let's make an inventory before the movers arrive": {
    "name": "make an inventory",
    "type": "문장별 학습 해설",
    "meaning": "물건의 종류와 수량을 목록으로 정리한다는 뜻이다. movers는 이삿짐 운반 인력이다.",
    "example": "Make an inventory of the fragile items.",
    "translation": "깨지기 쉬운 물건 목록을 작성하세요."
  },
  "let's take meter readings at both properties": {
    "name": "take meter readings",
    "type": "문장별 학습 해설",
    "meaning": "전기나 수도 등 계량기의 수치를 읽어 기록하는 표현이다. both properties는 기존 집과 새 집 모두를 가리킨다.",
    "example": "Take a water meter reading before handing over the keys.",
    "translation": "열쇠를 넘기기 전에 수도 계량기 수치를 기록하세요."
  },
  "can we arrange storage for the furniture that won't fit": {
    "name": "arrange storage / fit",
    "type": "문장별 학습 해설",
    "meaning": "arrange storage는 보관 장소나 서비스를 마련한다는 뜻이다. fit은 공간에 크기가 맞는다는 의미이다.",
    "example": "We'll arrange storage for the boxes that won't fit in the closet.",
    "translation": "옷장에 들어가지 않는 상자는 따로 보관할 곳을 마련할 거예요."
  },
  "let's label the boxes by the room they should go into": {
    "name": "by / 관계절",
    "type": "문장별 학습 해설",
    "meaning": "by는 분류 기준을 나타낸다. they should go into는 목적격 관계대명사가 생략된 절로, 상자가 들어갈 방을 설명한다.",
    "example": "Sort the bags by the destination they're going to.",
    "translation": "가방을 목적지별로 분류하세요."
  },
  "i want to keep the screws for each piece of furniture together": {
    "name": "keep A together",
    "type": "문장별 학습 해설",
    "meaning": "물건을 흩어지지 않게 함께 보관한다는 뜻이다. each piece of furniture는 가구 하나하나를 가리킨다.",
    "example": "Keep the assembly hardware for each shelf together.",
    "translation": "선반마다 조립 부품을 함께 보관하세요."
  },
  "could we schedule the internet installation for the day after the move": {
    "name": "schedule A for B",
    "type": "문장별 학습 해설",
    "meaning": "A의 일정을 B라는 날짜나 시간으로 잡는 구조이다. the day after the move는 이사 다음 날이다.",
    "example": "Can we schedule the delivery for the day after the inspection?",
    "translation": "검사 다음 날로 배송 일정을 잡을 수 있나요?"
  },
  "we should measure the elevator before moving the wardrobe": {
    "name": "wardrobe / before -ing",
    "type": "문장별 학습 해설",
    "meaning": "wardrobe는 여기서 이동할 옷장 가구이다. before moving은 옷장을 옮기기 전이라는 의미이다.",
    "example": "Measure the hallway before moving the dresser.",
    "translation": "서랍장을 옮기기 전에 복도 치수를 재세요."
  },
  "let's pack an overnight bag so we don't have to unpack everything": {
    "name": "overnight bag / so",
    "type": "문장별 학습 해설",
    "meaning": "overnight bag은 하룻밤에 필요한 물품을 담은 가방이다. so는 전부 짐을 풀지 않아도 되도록이라는 목적을 나타낸다.",
    "example": "Pack a small bag so you can find your essentials right away.",
    "translation": "필수품을 바로 찾을 수 있도록 작은 가방에 챙기세요."
  }
};
 for(const [key,note] of Object.entries(notes))if(!Object.prototype.hasOwnProperty.call(target,key))target[key]=note;
})();

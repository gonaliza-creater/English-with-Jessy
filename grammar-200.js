// Context-specific notes from the missingDirect audit at 30ea90bad9e0115e8ac7df249e6c69b997dc2d9c.
(function(){
 const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
 const notes={
  "we need to record the startup scrap separately from normal process waste": {
    "name": "startup scrap / separately from",
    "type": "문장별 학습 해설",
    "meaning": "startup scrap은 가동 시작 시 조건을 안정시키는 동안 발생한 불량 원단이다. separately from은 정상 공정 폐기물과 구분해 기록하라는 뜻이다.",
    "example": "Record startup scrap before the first acceptable roll.",
    "translation": "첫 양품 롤이 나오기 전 발생한 초기 가동 폐기량을 기록하세요."
  },
  "can we schedule the trial between two compatible production runs": {
    "name": "schedule / compatible runs",
    "type": "문장별 학습 해설",
    "meaning": "trial은 시험 생산이고 production run은 일정 조건으로 연속 생산하는 작업 단위다. compatible은 여기서 설비나 재료 조건이 서로 맞는다는 뜻이다.",
    "example": "Schedule the adhesive trial after the clear-film run.",
    "translation": "투명 필름 생산 작업 뒤에 접착제 시험 생산을 배치하세요."
  },
  "we need to reconcile the work order quantities before closing the batch": {
    "name": "reconcile / close a batch",
    "type": "문장별 학습 해설",
    "meaning": "reconcile은 작업지시 수량과 실제 생산·폐기 수량 등을 대조해 차이를 확인하는 것이다. close a batch는 해당 배치의 처리를 마감한다는 뜻이다.",
    "example": "Reconcile the recorded output with the material issued.",
    "translation": "기록된 생산량을 출고된 자재량과 대조하세요."
  },
  "we should record the actual splice loss separately from setup waste": {
    "name": "splice loss / setup waste",
    "type": "문장별 학습 해설",
    "meaning": "splice loss는 원단을 연결하는 이음부 때문에 발생한 손실량이다. setup waste는 생산 조건을 설정할 때 발생한 폐기량을 말한다.",
    "example": "Log the splice loss for each roll change.",
    "translation": "롤을 교체할 때마다 이음부 손실량을 기록하세요."
  },
  "can we group orders by substrate width to reduce changeover time": {
    "name": "group by / changeover time",
    "type": "문장별 학습 해설",
    "meaning": "group A by B는 B를 기준으로 A를 묶는다는 구조다. changeover time은 제품이나 생산 조건 전환에 걸리는 시간이다.",
    "example": "Group the jobs by coating type before assigning the machines.",
    "translation": "설비를 배정하기 전에 코팅 종류별로 작업을 묶으세요."
  },
  "can we schedule the viscosity adjustment before the next production lot begins": {
    "name": "viscosity adjustment / before",
    "type": "문장별 학습 해설",
    "meaning": "viscosity는 액체의 흐름에 대한 저항인 점도다. before 뒤에는 주어와 동사가 있는 시간절이 이어지며 미래 일정에도 begins처럼 현재형을 쓴다.",
    "example": "Check the viscosity before the operator starts the pump.",
    "translation": "작업자가 펌프를 가동하기 전에 점도를 확인하세요."
  },
  "we should document the lighting conditions used during visual inspection": {
    "name": "document / reduced relative clause",
    "type": "문장별 학습 해설",
    "meaning": "document는 조건이나 결과를 기록으로 남긴다는 동사다. used during visual inspection은 lighting conditions를 꾸미는 과거분사구로, that were used를 줄인 형태다.",
    "example": "Document the distance used for the inspection.",
    "translation": "검사에 사용한 거리를 기록하세요."
  },
  "could we include a photograph of the defect next to its measured dimensions": {
    "name": "next to / measured dimensions",
    "type": "문장별 학습 해설",
    "meaning": "next to는 여기서 사진을 측정 치수 바로 옆에 배치한다는 뜻이다. measured dimensions는 실제 측정된 크기다.",
    "example": "Place a scale bar next to the defect image.",
    "translation": "결함 이미지 옆에 축척 표시를 넣으세요."
  },
  "would you mind recording the room temperature alongside the test results": {
    "name": "Would you mind + -ing / alongside",
    "type": "문장별 학습 해설",
    "meaning": "Would you mind 다음에 동명사 recording을 쓰면 상대방에게 정중히 행동을 부탁한다. alongside는 결과와 함께 기록하라는 뜻이다.",
    "example": "Would you mind noting the humidity on the same report?",
    "translation": "같은 보고서에 습도도 기록해 주시겠어요?"
  },
  "i'd appreciate it if you kept the rejected samples until we finish the investigation": {
    "name": "I'd appreciate it if / until",
    "type": "문장별 학습 해설",
    "meaning": "I'd appreciate it if + 과거형은 정중한 부탁이다. kept는 실제 과거 사건이 아니라 가정적 완곡 표현이며 until은 시료 보관 종료 시점을 나타낸다.",
    "example": "I'd appreciate it if you saved the original test sheet.",
    "translation": "원본 시험 기록지를 보관해 주시면 감사하겠습니다."
  },
  "to the best of my knowledge, the retained sample hasn't been tested yet": {
    "name": "to the best of my knowledge / present perfect passive",
    "type": "문장별 학습 해설",
    "meaning": "to the best of my knowledge는 내가 아는 한이라는 한정 표현이다. hasn't been tested는 현재까지 시험이 시행되지 않았음을 나타내는 현재완료 수동태다.",
    "example": "To the best of my knowledge, the revised specification hasn't been approved.",
    "translation": "제가 아는 한 개정 규격은 아직 승인되지 않았습니다."
  },
  "not only did the seal leak, but it also left residue on the housing": {
    "name": "not only ... but also / inversion",
    "type": "문장별 학습 해설",
    "meaning": "not only가 절 맨 앞에 오면 did the seal leak처럼 조동사와 주어가 도치된다. 두 번째 절은 추가 문제를 제시하며 housing은 부품 외함이다.",
    "example": "Not only did the label peel off, but it also damaged the print.",
    "translation": "라벨이 떨어졌을 뿐 아니라 인쇄면도 손상시켰습니다."
  },
  "i hope to pay off my student loans before starting a family": {
    "name": "pay off / before + -ing",
    "type": "문장별 학습 해설",
    "meaning": "pay off a loan은 대출금을 전부 갚는다는 뜻이다. before starting a family는 가정을 꾸리기 전이라는 시간 표현으로 두 동작의 주체가 같다.",
    "example": "I hope to pay off my remaining debt this year.",
    "translation": "올해 남은 빚을 모두 갚고 싶어요."
  },
  "once i pay off my car loan, i can start saving for a house": {
    "name": "once / start saving for",
    "type": "문장별 학습 해설",
    "meaning": "once는 여기서 어떤 조건이 충족되고 나면이라는 뜻이다. save for a house는 주택 마련을 위해 돈을 모으는 것이다.",
    "example": "Once I finish the course, I can apply for a new job.",
    "translation": "과정을 마치고 나면 새로운 일자리에 지원할 수 있어요."
  },
  "i'd rather pay off my credit card balance than buy a new phone": {
    "name": "would rather A than B / balance",
    "type": "문장별 학습 해설",
    "meaning": "would rather A than B에서 A와 B는 동사원형이다. credit card balance는 카드 대금의 미결제 잔액을 뜻한다.",
    "example": "I'd rather repair my laptop than take on more debt.",
    "translation": "빚을 더 지기보다는 노트북을 수리하고 싶어요."
  },
  "i hope i'll be eligible for a scholarship by next fall": {
    "name": "eligible for / by",
    "type": "문장별 학습 해설",
    "meaning": "eligible for는 신청이나 수혜 자격을 갖춘 상태를 나타낸다. by next fall은 늦어도 내년 가을까지라는 기한 표현이다.",
    "example": "I hope I'll be eligible for the training grant next year.",
    "translation": "내년에는 교육 지원금을 받을 자격이 생기기를 바라요."
  },
  "i feel like learning a skill that has nothing to do with my job": {
    "name": "feel like + -ing / have nothing to do with",
    "type": "문장별 학습 해설",
    "meaning": "feel like learning은 배우고 싶은 기분이라는 뜻이다. have nothing to do with는 관련이 전혀 없다는 관용표현이다.",
    "example": "I feel like taking a class that has nothing to do with work.",
    "translation": "업무와 전혀 관련 없는 수업을 듣고 싶어요."
  },
  "i feel like i've finally found a career that suits me": {
    "name": "feel like + clause / suit",
    "type": "문장별 학습 해설",
    "meaning": "feel like 뒤에 완전한 절을 쓰면 그런 느낌이 든다는 뜻이다. suit me는 나의 성향이나 능력에 잘 맞는다는 의미다.",
    "example": "I feel like I've found a routine that suits me.",
    "translation": "나에게 맞는 생활 습관을 찾은 것 같아요."
  },
  "the more i understand my expenses, the less anxious i feel about retirement": {
    "name": "the more ... the less / anxious about",
    "type": "문장별 학습 해설",
    "meaning": "the + 비교급을 두 절에 쓰면 한 변화에 따라 다른 변화가 일어남을 나타낸다. anxious about은 특정 일에 대해 불안하다는 뜻이다.",
    "example": "The more I plan ahead, the less worried I feel about money.",
    "translation": "미리 계획할수록 돈에 대한 걱정이 줄어들어요."
  },
  "the more i listen to different accents, the easier it is to understand strangers": {
    "name": "the more ... the easier / accent",
    "type": "문장별 학습 해설",
    "meaning": "두 비교급 절을 연결해 다양한 억양에 노출될수록 이해가 쉬워진다는 관계를 표현한다. it은 to understand 이하를 가리키는 가주어다.",
    "example": "The more I practice listening, the easier it is to follow conversations.",
    "translation": "듣기 연습을 많이 할수록 대화를 따라가기 쉬워져요."
  },
  "the more i save, the closer i get to owning a home": {
    "name": "get closer to + -ing",
    "type": "문장별 학습 해설",
    "meaning": "get closer to는 목표에 더 가까워진다는 뜻이다. to는 전치사이므로 뒤에 owning처럼 동명사를 쓴다.",
    "example": "Every deposit brings me closer to starting my own business.",
    "translation": "저축할 때마다 창업 목표에 더 가까워져요."
  },
  "the more i learn about running a business, the clearer my priorities become": {
    "name": "run a business / become + adjective",
    "type": "문장별 학습 해설",
    "meaning": "run a business는 사업을 운영한다는 뜻이다. become 뒤에 형용사 clearer가 와서 우선순위가 점차 명확해지는 변화를 나타낸다.",
    "example": "The more I study the market, the clearer my strategy becomes.",
    "translation": "시장을 공부할수록 전략이 더 명확해져요."
  },
  "the more i make time for my family, the less i regret turning down extra work": {
    "name": "make time for / regret + -ing",
    "type": "문장별 학습 해설",
    "meaning": "make time for는 바쁜 중에도 시간을 마련한다는 뜻이다. regret turning down은 이미 추가 업무를 거절한 일을 후회한다는 의미다.",
    "example": "I don't regret turning down the weekend shift.",
    "translation": "주말 근무를 거절한 것을 후회하지 않아요."
  },
  "the more i share my creative work, the easier it becomes to accept feedback": {
    "name": "creative work / accept feedback",
    "type": "문장별 학습 해설",
    "meaning": "creative work는 창작물을 뜻하고 accept feedback은 의견이나 비평을 받아들인다는 의미다. it becomes easier to는 행동이 점점 쉬워지는 변화를 표현한다.",
    "example": "Sharing my sketches makes it easier to accept constructive criticism.",
    "translation": "스케치를 공유하면 건설적인 비판을 받아들이기가 쉬워져요."
  },
  "does the airport shuttle pick up passengers at both terminals": {
    "name": "pick up / both",
    "type": "문장별 학습 해설",
    "meaning": "pick up passengers는 승객을 태운다는 뜻이다. both terminals는 두 터미널 모두를 가리킨다.",
    "example": "Does this bus pick up guests at the convention center?",
    "translation": "이 버스는 컨벤션 센터에서 투숙객을 태우나요?"
  },
  "i'd like to avoid the toll road if it doesn't add too much time": {
    "name": "avoid / add time",
    "type": "문장별 학습 해설",
    "meaning": "toll road는 통행료가 부과되는 도로다. add too much time은 기존 예상 이동 시간에 시간이 너무 많이 추가된다는 의미다.",
    "example": "Can we take the scenic route if it doesn't add much time?",
    "translation": "시간이 많이 더 걸리지 않는다면 경치 좋은 길로 갈 수 있을까요?"
  },
  "where is the pickup area for hotel shuttles": {
    "name": "pickup area / for",
    "type": "문장별 학습 해설",
    "meaning": "pickup은 여기서 승차를 뜻하는 명사로 area를 꾸민다. for hotel shuttles는 해당 승차 구역의 용도를 나타낸다.",
    "example": "Is the rideshare pickup area outside baggage claim?",
    "translation": "차량 호출 서비스 승차 구역은 수하물 찾는 곳 밖에 있나요?"
  },
  "i'd like to avoid transferring during rush hour": {
    "name": "avoid + -ing / during",
    "type": "문장별 학습 해설",
    "meaning": "avoid 뒤에는 동명사 transferring을 쓴다. rush hour는 교통량이 몰리는 출퇴근 시간이며 during은 그 시간대에 일어나는 일을 나타낸다.",
    "example": "I'd like to avoid driving during the evening rush.",
    "translation": "저녁 퇴근 시간에는 운전을 피하고 싶어요."
  },
  "would it be possible to rebook the connection at this counter": {
    "name": "Would it be possible to / rebook",
    "type": "문장별 학습 해설",
    "meaning": "Would it be possible to는 가능 여부를 정중히 묻는 표현이다. rebook the connection은 연결편을 다시 예약한다는 뜻이다.",
    "example": "Would it be possible to rebook my return flight here?",
    "translation": "여기서 귀국 항공편을 다시 예약할 수 있을까요?"
  },
  "would it be possible to use the accessible shuttle with my stroller": {
    "name": "accessible shuttle / with",
    "type": "문장별 학습 해설",
    "meaning": "accessible shuttle은 이동에 제약이 있는 승객도 이용할 수 있도록 마련된 셔틀이다. with my stroller는 유모차를 동반하는 조건을 제시한다.",
    "example": "Is there an accessible shuttle with space for a folded stroller?",
    "translation": "접은 유모차를 실을 공간이 있는 교통약자용 셔틀이 있나요?"
  },
  "is there a patient advocate i can speak with": {
    "name": "patient advocate / relative clause",
    "type": "문장별 학습 해설",
    "meaning": "patient advocate는 환자가 의료기관에서 자신의 권리나 요구를 전달하도록 돕는 사람이다. I can speak with는 앞 명사를 꾸미며 목적격 관계대명사가 생략되어 있다.",
    "example": "Is there a patient liaison I can contact about my concerns?",
    "translation": "제 우려 사항을 문의할 수 있는 환자 지원 담당자가 있나요?"
  },
  "could you explain which department handles follow-up care": {
    "name": "embedded question / follow-up care",
    "type": "문장별 학습 해설",
    "meaning": "which department handles는 explain의 목적어인 간접의문문이다. follow-up care는 초기 진료나 치료 이후 이어지는 추적 진료를 뜻한다.",
    "example": "Could you tell me which clinic handles post-discharge care?",
    "translation": "퇴원 후 관리는 어느 진료과에서 담당하는지 알려 주시겠어요?"
  },
  "can i request an interpreter for my consultation": {
    "name": "request / interpreter",
    "type": "문장별 학습 해설",
    "meaning": "request는 공식적으로 요청한다는 뜻이다. interpreter는 구두 통역사이며 consultation은 여기서 의료진과의 진료 상담이다.",
    "example": "Can I request a phone interpreter for this appointment?",
    "translation": "이번 진료에 전화 통역을 요청할 수 있나요?"
  },
  "will the discharge instructions be available in writing": {
    "name": "discharge instructions / in writing",
    "type": "문장별 학습 해설",
    "meaning": "discharge instructions는 퇴원 후 지켜야 할 사항이나 관리 지침이다. in writing은 말로만이 아니라 서면으로 제공됨을 뜻한다.",
    "example": "Could I get the medication schedule in writing?",
    "translation": "약 복용 일정을 서면으로 받을 수 있을까요?"
  },
  "do i need to check in again for the follow-up appointment": {
    "name": "check in / follow-up appointment",
    "type": "문장별 학습 해설",
    "meaning": "병원에서 check in은 도착 사실을 알리고 접수하는 절차다. follow-up appointment는 경과를 확인하는 후속 진료 예약이다.",
    "example": "Do I need to check in at the same desk for my next visit?",
    "translation": "다음 진료 때도 같은 데스크에서 접수해야 하나요?"
  },
  "is there a separate waiting area for blood tests": {
    "name": "separate / waiting area",
    "type": "문장별 학습 해설",
    "meaning": "separate는 다른 공간과 구분된이라는 형용사다. for blood tests는 대기 공간의 이용 목적을 밝힌다.",
    "example": "Is there a separate waiting area for children?",
    "translation": "어린이 전용 대기 공간이 따로 있나요?"
  },
  "we can disagree and still be on each other's side": {
    "name": "be on someone's side / still",
    "type": "문장별 학습 해설",
    "meaning": "be on someone's side는 상대를 지지한다는 관용표현이다. still은 의견 차이가 있어도 지지하는 관계가 유지됨을 강조한다.",
    "example": "We can have different opinions and still support each other.",
    "translation": "의견이 달라도 서로 지지할 수 있어."
  },
  "i'd like to earn back your trust through what i do next": {
    "name": "earn back / through",
    "type": "문장별 학습 해설",
    "meaning": "earn back은 잃었던 것을 노력으로 다시 얻는다는 뜻이다. through what I do next는 앞으로의 행동을 수단으로 삼음을 나타낸다.",
    "example": "I know I have to earn back your trust over time.",
    "translation": "시간을 두고 네 신뢰를 다시 얻어야 한다는 걸 알아."
  },
  "let's figure out what we can do differently the next time this comes up": {
    "name": "figure out / come up",
    "type": "문장별 학습 해설",
    "meaning": "figure out은 함께 해답을 찾아내는 것이다. come up은 이 문맥에서 문제가 다시 발생하거나 화제로 떠오르는 뜻이다.",
    "example": "Let's figure out how to handle it if the issue comes up again.",
    "translation": "그 문제가 다시 생기면 어떻게 대처할지 함께 생각해 보자."
  },
  "thank you for giving me room to explain without interrupting": {
    "name": "give someone room / without + -ing",
    "type": "문장별 학습 해설",
    "meaning": "give me room to explain은 설명할 여지와 기회를 준다는 비유적 표현이다. without interrupting은 중간에 말을 끊지 않았다는 뜻이다.",
    "example": "Thank you for giving me room to think before answering.",
    "translation": "답하기 전에 생각할 여유를 줘서 고마워."
  },
  "i didn't realize how dismissive my response sounded until you explained it": {
    "name": "dismissive / not ... until",
    "type": "문장별 학습 해설",
    "meaning": "dismissive는 다른 사람의 말이나 감정을 대수롭지 않게 여기는 태도다. didn't realize until은 설명을 듣고 나서야 깨달았다는 시간 관계를 나타낸다.",
    "example": "I didn't realize how cold my message sounded until I reread it.",
    "translation": "다시 읽어 보고 나서야 내 메시지가 얼마나 차갑게 들렸는지 알았어."
  },
  "can we talk through what happened at dinner": {
    "name": "talk through / embedded clause",
    "type": "문장별 학습 해설",
    "meaning": "talk through는 일어난 일을 차근차근 이야기하며 이해하거나 해결한다는 뜻이다. what happened at dinner는 이야기할 내용을 나타내는 절이다.",
    "example": "Can we talk through our misunderstanding calmly?",
    "translation": "우리의 오해에 대해 차분히 이야기해 볼 수 있을까?"
  },
  "this replacement dough hook doesn't fit my stand mixer": {
    "name": "replacement / fit",
    "type": "문장별 학습 해설",
    "meaning": "dough hook은 반죽을 치대는 후크형 믹서 부속품이다. fit은 크기나 결합 방식이 장비에 맞는다는 뜻이며 stand mixer는 탁상형 믹서다.",
    "example": "Does this replacement whisk fit my mixer model?",
    "translation": "이 교체용 거품기는 제 믹서 모델에 맞나요?"
  },
  "the dough hook is leaving a thick layer of dough on the sides": {
    "name": "leave A on B / a layer of",
    "type": "문장별 학습 해설",
    "meaning": "leave A on B는 B에 A를 남겨 놓는다는 뜻이다. a thick layer of dough는 볼의 옆면에 남은 두꺼운 반죽층을 가리킨다.",
    "example": "The paddle leaves batter on the bottom of the bowl.",
    "translation": "패들이 볼 바닥에 반죽을 남겨요."
  },
  "check whether the dough hook is dishwasher-safe": {
    "name": "whether / dishwasher-safe",
    "type": "문장별 학습 해설",
    "meaning": "whether는 확인할 두 가능성인 사용 가능 여부를 이끈다. dishwasher-safe는 식기세척기로 세척해도 되는 제품이라는 복합형용사다.",
    "example": "Check whether the mixing bowl is microwave-safe.",
    "translation": "믹싱 볼을 전자레인지에 사용해도 되는지 확인하세요."
  },
  "the dough hook turns slowly at the lowest setting": {
    "name": "at a setting / turn",
    "type": "문장별 학습 해설",
    "meaning": "turn은 여기서 회전하다는 자동사다. at the lowest setting은 장비의 가장 낮은 속도 설정에서라는 뜻이다.",
    "example": "The blade spins quietly at the first speed setting.",
    "translation": "첫 번째 속도 설정에서 칼날이 조용히 회전해요."
  },
  "i misplaced the dough hook when i reorganized the kitchen": {
    "name": "misplace / reorganize",
    "type": "문장별 학습 해설",
    "meaning": "misplace는 물건을 잘못 놓아 어디 있는지 모르게 되었다는 뜻이다. reorganize는 배치나 정리 체계를 다시 구성한다는 의미다.",
    "example": "I misplaced the measuring spoons while cleaning the pantry.",
    "translation": "식료품 수납장을 정리하다가 계량스푼을 어디에 뒀는지 잊었어요."
  },
  "the dough hook came with the mixer, but the scraper was sold separately": {
    "name": "come with / be sold separately",
    "type": "문장별 학습 해설",
    "meaning": "come with는 상품에 기본으로 포함된다는 뜻이다. was sold separately는 별도 판매되었다는 과거 수동태다.",
    "example": "The lid came with the bowl, but the carrying case was sold separately.",
    "translation": "뚜껑은 볼에 포함됐지만 운반 케이스는 별도 판매였어요."
  },
  "a loose lane divider drifted into the next lap lane": {
    "name": "loose / drift into",
    "type": "문장별 학습 해설",
    "meaning": "lane divider는 수영 레인을 구분하는 줄이다. loose는 느슨해진 상태이며 drift into는 물살 등에 밀려 다른 공간으로 떠가는 뜻이다.",
    "example": "A floating kickboard drifted into my lane.",
    "translation": "물에 뜬 킥판이 제 레인으로 떠밀려 왔어요."
  },
  "the hotel pool has a lap lane even though it's fairly small": {
    "name": "lap lane / even though",
    "type": "문장별 학습 해설",
    "meaning": "lap lane은 왕복 수영을 위한 전용 레인이다. even though는 수영장이 작다는 사실에도 불구하고 레인이 있다는 대조를 나타낸다.",
    "example": "The pool has a training area even though it only has four lanes.",
    "translation": "레인이 네 개뿐이지만 수영장에는 훈련 구역이 있어요."
  },
  "i'm trying to hold the streamline position a little more consistently": {
    "name": "streamline position / consistently",
    "type": "문장별 학습 해설",
    "meaning": "streamline position은 물의 저항을 줄이기 위해 몸을 길게 정렬한 자세다. consistently는 매번 안정적으로 유지한다는 뜻이다.",
    "example": "Try to maintain a straight body position after pushing off the wall.",
    "translation": "벽을 차고 나간 후 몸을 곧게 유지해 보세요."
  },
  "the coach filmed my streamline position from underwater": {
    "name": "film / from underwater",
    "type": "문장별 학습 해설",
    "meaning": "film은 여기서 동영상으로 촬영한다는 동사다. from underwater는 물속에서 본 각도로 촬영했다는 뜻이다.",
    "example": "My coach filmed my kick from the side of the pool.",
    "translation": "코치가 수영장 측면에서 제 발차기를 촬영했어요."
  },
  "how long should we practice the streamline position during this drill": {
    "name": "how long / drill",
    "type": "문장별 학습 해설",
    "meaning": "how long은 연습 시간의 길이를 묻는다. drill은 특정 기술을 반복해서 익히는 훈련이며 during은 그 훈련 중이라는 시간 관계를 나타낸다.",
    "example": "How long should I hold each glide during this drill?",
    "translation": "이 훈련에서 활주 자세를 한 번에 얼마나 오래 유지해야 하나요?"
  },
  "my streamline position feels uneven when i turn": {
    "name": "feel + adjective / turn",
    "type": "문장별 학습 해설",
    "meaning": "feel 뒤 형용사 uneven은 자세가 좌우 균형이 맞지 않는 느낌임을 나타낸다. turn은 여기서 수영 중 방향을 바꾸는 동작이다.",
    "example": "My kick feels uneven when I breathe to the left.",
    "translation": "왼쪽으로 호흡할 때 발차기가 불균형하게 느껴져요."
  },
  "the dead zone only affects the initial movement of the stick in this menu": {
    "name": "dead zone / initial movement",
    "type": "문장별 학습 해설",
    "meaning": "dead zone은 컨트롤러 스틱을 조금 움직여도 입력으로 인식하지 않는 범위다. initial movement는 움직임의 시작 부분을 의미한다.",
    "example": "Increase the dead zone if the stick registers input at rest.",
    "translation": "스틱을 놓았을 때도 입력이 잡히면 데드존을 늘려 봐."
  },
  "i'm testing the dead zone in the practice area before joining a match": {
    "name": "test / before + -ing",
    "type": "문장별 학습 해설",
    "meaning": "test는 설정이 의도대로 작동하는지 시험한다는 뜻이다. before joining은 실제 경기에 참가하기 전에 연습 구역에서 확인한다는 순서를 나타낸다.",
    "example": "Test your aim sensitivity before entering a ranked match.",
    "translation": "랭크전에 들어가기 전에 조준 감도를 시험해 봐."
  },
  "the right stick feels less responsive after the dead zone adjustment": {
    "name": "responsive / after",
    "type": "문장별 학습 해설",
    "meaning": "responsive는 조작에 빠르게 반응하는 상태를 뜻한다. less responsive는 이전보다 반응성이 낮아졌다는 비교 표현이다.",
    "example": "The camera feels more responsive after I lower the input threshold.",
    "translation": "입력 임계값을 낮추니 카메라 조작 반응이 더 빨라진 느낌이야."
  },
  "my old settings had a much smaller dead zone": {
    "name": "much + comparative / settings",
    "type": "문장별 학습 해설",
    "meaning": "much는 smaller 같은 비교급을 강조하여 차이가 상당히 크다는 뜻을 만든다. settings는 여러 설정값을 가리키는 복수 명사다.",
    "example": "My previous profile had a much higher sensitivity.",
    "translation": "이전 프로필은 감도가 훨씬 높았어."
  },
  "the controller software lets me visualize the dead zone": {
    "name": "let + object + base verb / visualize",
    "type": "문장별 학습 해설",
    "meaning": "let 뒤에는 목적어 me와 동사원형 visualize를 쓴다. visualize는 입력 범위를 화면에서 시각적으로 확인할 수 있게 한다는 뜻이다.",
    "example": "The calibration tool lets me see the stick's resting position.",
    "translation": "보정 도구로 스틱의 중립 위치를 화면에서 확인할 수 있어."
  },
  "the dead zone is measured differently in this game than in my other games": {
    "name": "be measured / differently than",
    "type": "문장별 학습 해설",
    "meaning": "is measured는 측정 방식에 초점을 둔 수동태다. differently than은 미국식 영어에서 두 방식이 서로 다름을 나타내는 비교 표현이다.",
    "example": "Mouse sensitivity is calculated differently in this simulator than in my usual game.",
    "translation": "이 시뮬레이터는 평소 하던 게임과 마우스 감도 계산 방식이 달라."
  }
};
 for(const [key,note] of Object.entries(notes)) if(!target[key]) target[key]=note;
})();

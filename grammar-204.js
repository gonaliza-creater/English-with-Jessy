// Context-specific notes from missingDirect audit at faea35da6a4b833a096af35651326e53162c4d4a.
(function(){
const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
const notes={
  "we've set aside the material from the first ten meters for inspection": {
    "name": "set aside",
    "type": "문장별 학습 해설",
    "meaning": "특정 용도로 따로 확보한다는 구동사이다. 현재완료는 검사할 원단을 이미 분리해 둔 상태를 나타낸다.",
    "example": "Set aside a sample from the end of the roll.",
    "translation": "롤 끝부분에서 시료 하나를 따로 보관하세요."
  },
  "it looks like the web tension dropped during the splice": {
    "name": "web tension / splice",
    "type": "문장별 학습 해설",
    "meaning": "It looks like는 관찰에 근거한 추정이다. splice는 여기서 연속 원단의 연결 작업을 뜻한다.",
    "example": "It looks like the tension changed during the roll splice.",
    "translation": "롤 연결 작업 중에 장력이 변한 것 같습니다."
  },
  "had it not been for the backup pump, we would have missed the shipment": {
    "name": "Had it not been for",
    "type": "문장별 학습 해설",
    "meaning": "If it had not been for의 도치이다. 예비 펌프가 없었다면 출하 일정을 지키지 못했을 것이라는 과거의 반사실적 가정이다.",
    "example": "Had it not been for the spare motor, we would have lost another shift.",
    "translation": "예비 모터가 없었다면 한 교대 시간만큼 더 생산하지 못했을 것입니다."
  },
  "were it not for the spare roller, production would have stopped": {
    "name": "Were it not for",
    "type": "문장별 학습 해설",
    "meaning": "If it were not for의 도치로 예비 롤러가 있다는 사실을 반대로 가정한다. would have stopped는 과거의 가상 결과이다.",
    "example": "Were it not for our spare parts inventory, the line would have been idle yesterday.",
    "translation": "예비 부품 재고가 없었다면 어제 라인이 멈춰 있었을 것입니다."
  },
  "it is essential that every rejected roll be clearly identified": {
    "name": "essential that + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "필수 요건을 나타내는 that절에는 미국식 영어에서 동사원형 be가 사용된다. rejected roll은 불합격 롤이다.",
    "example": "It is essential that each quarantined pallet be marked.",
    "translation": "격리된 모든 팔레트에 표시하는 것이 필수적입니다."
  },
  "were it not for the calibration records, these measurements would be hard to validate": {
    "name": "calibration records / validate",
    "type": "문장별 학습 해설",
    "meaning": "교정 기록이 없다면이라는 반사실적 가정이다. validate는 측정 결과의 타당성을 확인한다는 뜻이다.",
    "example": "Were it not for the reference standards, the readings would be difficult to verify.",
    "translation": "기준 표준기가 없다면 측정값을 확인하기 어려울 것입니다."
  },
  "it is essential that each sample be labeled before testing begins": {
    "name": "essential that / be labeled",
    "type": "문장별 학습 해설",
    "meaning": "요구사항을 나타내는 that절의 be labeled는 동사원형을 사용한 수동형이다. before절은 시험 시작 시점을 나타낸다.",
    "example": "It is essential that every specimen be numbered before cutting.",
    "translation": "절단 전에 모든 시험편에 번호를 매기는 것이 필수적입니다."
  },
  "it is essential that the control group receive identical handling except for the treatment": {
    "name": "control group / except for",
    "type": "문장별 학습 해설",
    "meaning": "control group은 비교 기준인 대조군이다. except for는 처치만 제외한다는 뜻이다. receive는 요구절의 동사원형이다.",
    "example": "Both groups should be stored under identical conditions except for light exposure.",
    "translation": "빛 노출 조건을 제외하면 두 집단을 같은 조건에서 보관해야 합니다."
  },
  "the second test helped rule out a measurement error": {
    "name": "help + 동사원형 / rule out",
    "type": "문장별 학습 해설",
    "meaning": "help 뒤에는 to 없이 동사원형이 올 수 있다. rule out은 근거를 통해 특정 가능성을 배제하는 것이다.",
    "example": "The repeat reading helped rule out an instrument fault.",
    "translation": "반복 측정값은 계측기 고장 가능성을 배제하는 데 도움이 됐습니다."
  },
  "if i were you, i'd keep a record of the skills i've developed": {
    "name": "keep a record of",
    "type": "문장별 학습 해설",
    "meaning": "지속적으로 기록을 남긴다는 뜻이다. If I were you는 상대 입장에서 조언하고 I'd는 I would의 축약형이다.",
    "example": "I'd keep a record of the projects I've completed.",
    "translation": "완료한 프로젝트를 기록해 두겠어요."
  },
  "if i were you, i'd talk to someone who has already changed careers": {
    "name": "change careers / 관계절",
    "type": "문장별 학습 해설",
    "meaning": "직업 경로를 바꾼다는 뜻이다. who절은 전직 경험이 있는 사람을 특정한다.",
    "example": "Talk to someone who has made the same career change.",
    "translation": "같은 분야로 전직한 사람과 이야기해 보세요."
  },
  "if i were you, i'd make room for rest in my long-term plans": {
    "name": "make room for",
    "type": "문장별 학습 해설",
    "meaning": "물리적 공간뿐 아니라 계획 속에서 시간이나 여유를 확보한다는 뜻이다.",
    "example": "Make room for a weekly day off in your schedule.",
    "translation": "일정에 매주 하루 쉴 여유를 마련하세요."
  },
  "if i were you, i'd celebrate the progress i've made rather than compare myself to others": {
    "name": "rather than / compare oneself to",
    "type": "문장별 학습 해설",
    "meaning": "rather than은 두 행동을 대비한다. compare myself to others는 자신을 다른 사람과 비교한다는 의미이다.",
    "example": "I'd focus on my own growth rather than compare myself to my coworkers.",
    "translation": "동료들과 나를 비교하기보다 내 성장에 집중하겠어요."
  },
  "if i were you, i'd try speaking english before worrying about perfect grammar": {
    "name": "try -ing / before -ing",
    "type": "문장별 학습 해설",
    "meaning": "try speaking은 실제로 말해 보는 시도이다. before worrying은 문법 걱정보다 말하기를 먼저 하라는 순서를 나타낸다.",
    "example": "Try writing a short email before looking up every word.",
    "translation": "모든 단어를 찾아보기 전에 짧은 이메일을 한번 써 보세요."
  },
  "if i were you, i'd discuss retirement expectations with my family": {
    "name": "discuss A with B",
    "type": "문장별 학습 해설",
    "meaning": "discuss는 타동사라 discuss about이 아니라 discuss A with B로 누구와 무엇을 논의하는지 나타낸다.",
    "example": "Discuss your retirement budget with your partner.",
    "translation": "배우자와 은퇴 후 예산을 상의하세요."
  },
  "if i were you, i'd test the business idea before signing a long lease": {
    "name": "test an idea / sign a lease",
    "type": "문장별 학습 해설",
    "meaning": "test an idea는 실제 수요나 실현 가능성을 확인하는 것이다. sign a lease는 임대차 계약에 서명한다는 뜻이다.",
    "example": "I'd test customer demand before signing a storefront lease.",
    "translation": "점포 임대차 계약을 맺기 전에 고객 수요를 확인하겠어요."
  },
  "if i were you, i'd take a weekend trip to see what living there feels like": {
    "name": "what ... feels like",
    "type": "문장별 학습 해설",
    "meaning": "what절은 그곳에서 사는 경험이 어떤 느낌인지를 나타내는 간접의문문이다. to see는 여행 목적이다.",
    "example": "Spend a week there to see what the commute feels like.",
    "translation": "통근이 어떤 느낌인지 알아보려고 그곳에서 일주일 지내 보세요."
  },
  "if i were you, i'd build a routine that leaves time for creativity": {
    "name": "leave time for",
    "type": "문장별 학습 해설",
    "meaning": "특정 활동을 위한 시간을 남겨 둔다는 뜻이다. that절은 어떤 일과인지를 설명한다.",
    "example": "Build a routine that leaves time for practicing guitar.",
    "translation": "기타 연습 시간을 확보할 수 있는 일과를 만드세요."
  },
  "i'm working toward a retirement that gives me time to volunteer": {
    "name": "work toward",
    "type": "문장별 학습 해설",
    "meaning": "목표를 향해 점진적으로 노력한다는 뜻이다. that절은 원하는 은퇴 생활의 성격을 설명한다.",
    "example": "I'm working toward a schedule that lets me volunteer twice a week.",
    "translation": "일주일에 두 번 봉사할 수 있는 일정을 만들려고 노력하고 있어요."
  },
  "she works toward her teaching certificate one class at a time": {
    "name": "one ... at a time",
    "type": "문장별 학습 해설",
    "meaning": "한 번에 하나씩 진행한다는 뜻이다. teaching certificate는 교사 자격증으로 단계적인 취득 과정을 나타낸다.",
    "example": "She's completing her certification one course at a time.",
    "translation": "그녀는 과목을 하나씩 이수하며 자격증 취득을 준비하고 있어요."
  },
  "we want to work toward a home that our parents can visit comfortably": {
    "name": "work toward / 관계절",
    "type": "문장별 학습 해설",
    "meaning": "집 마련이라는 목표를 향해 노력하는 것이다. that은 visit의 목적어인 home을 가리킨다.",
    "example": "We're saving for a house that our grandparents can access easily.",
    "translation": "조부모님이 편하게 드나들 수 있는 집을 위해 저축하고 있어요."
  },
  "he worked toward financial independence while keeping his expenses manageable": {
    "name": "while -ing / keep + 목적어 + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "while keeping은 목표를 추구하는 동시에 지출을 관리했다는 뜻이다. manageable은 감당할 수 있는 상태를 나타낸다.",
    "example": "She saved for a home while keeping her monthly bills low.",
    "translation": "그녀는 매달 지출을 낮게 유지하면서 집 마련을 위해 저축했어요."
  },
  "i'm working toward having enough confidence to give a presentation in english": {
    "name": "toward + 동명사 / enough to",
    "type": "문장별 학습 해설",
    "meaning": "toward는 전치사라 뒤에 having이 온다. enough confidence to는 발표할 만큼 충분한 자신감을 의미한다.",
    "example": "I'm building up enough confidence to lead a meeting in English.",
    "translation": "영어로 회의를 진행할 만큼 자신감을 키우고 있어요."
  },
  "they work toward a healthier relationship by making time for honest conversations": {
    "name": "by -ing / make time for",
    "type": "문장별 학습 해설",
    "meaning": "by making은 목표를 달성하는 방법이다. make time for는 바쁜 중에도 특정 활동을 위한 시간을 마련한다는 뜻이다.",
    "example": "We strengthen our relationship by making time for each other.",
    "translation": "우리는 서로를 위한 시간을 마련하면서 관계를 돈독하게 만들어요."
  },
  "do you happen to know how far the rideshare pickup zone is from here": {
    "name": "happen to know / how far",
    "type": "문장별 학습 해설",
    "meaning": "혹시 알고 있는지를 완곡하게 묻는다. how far절은 간접의문문으로 주어가 is 앞에 온다.",
    "example": "Do you happen to know how far the taxi stand is from here?",
    "translation": "혹시 택시 승강장이 여기서 얼마나 먼지 아세요?"
  },
  "do you happen to know whether the express train serves both terminals": {
    "name": "whether / serve a terminal",
    "type": "문장별 학습 해설",
    "meaning": "whether는 운행 여부를 묻는 간접의문문이다. serve는 교통수단이 특정 장소를 운행 구간에 포함한다는 뜻이다.",
    "example": "Do you happen to know whether this bus serves the rental car center?",
    "translation": "혹시 이 버스가 렌터카 센터에도 정차하는지 아세요?"
  },
  "as soon as we clear security, we can look for a place to eat": {
    "name": "clear security / as soon as",
    "type": "문장별 학습 해설",
    "meaning": "clear security는 공항 보안 검색을 통과한다는 뜻이다. as soon as는 행동이 연이어 일어남을 나타낸다.",
    "example": "As soon as we clear customs, we can call our driver.",
    "translation": "세관을 통과하면 바로 기사에게 전화할 수 있어요."
  },
  "as soon as the elevator arrives, let's take the luggage cart upstairs": {
    "name": "take A upstairs",
    "type": "문장별 학습 해설",
    "meaning": "upstairs는 위층으로라는 방향 부사이다. take A upstairs는 물건을 위층으로 가져간다는 뜻이다.",
    "example": "Let's take the suitcases downstairs when the elevator arrives.",
    "translation": "엘리베이터가 오면 여행 가방을 아래층으로 가져갑시다."
  },
  "as soon as the driver confirms the pickup point, i'll head outside": {
    "name": "head outside / pickup point",
    "type": "문장별 학습 해설",
    "meaning": "head는 방향을 향해 이동한다는 동사이다. pickup point는 차량에 탑승할 지정 위치이다.",
    "example": "I'll head outside once the driver reaches the entrance.",
    "translation": "기사가 입구에 도착하면 밖으로 나갈게요."
  },
  "as soon as my phone reconnects to the network, i'll check the flight alert": {
    "name": "reconnect to / 시간절",
    "type": "문장별 학습 해설",
    "meaning": "끊어진 네트워크에 다시 연결한다는 뜻이다. 미래를 말하는 시간절에서도 현재형 reconnects를 사용한다.",
    "example": "I'll check the gate change once my phone reconnects to Wi-Fi.",
    "translation": "휴대폰이 와이파이에 다시 연결되면 탑승구 변경을 확인할게요."
  },
  "as soon as we reach the rental counter, we should ask about the return procedure": {
    "name": "ask about / return procedure",
    "type": "문장별 학습 해설",
    "meaning": "ask about은 주제에 대해 문의한다는 뜻이다. return procedure는 이 문맥에서 렌터카 반납 절차이다.",
    "example": "Ask about the after-hours return procedure at the counter.",
    "translation": "창구에서 영업시간 이후 차량 반납 절차를 문의하세요."
  },
  "as soon as the last passenger gets off, the bus will leave for the other terminal": {
    "name": "get off / leave for",
    "type": "문장별 학습 해설",
    "meaning": "get off는 교통수단에서 내리는 동작이다. leave for는 목적지를 향해 출발한다는 뜻이다.",
    "example": "The shuttle will leave for the hotel once everyone gets off.",
    "translation": "모두 내리면 셔틀은 호텔로 출발할 거예요."
  },
  "as soon as the airport train pulls in, we'll know whether we have enough time": {
    "name": "pull in / whether",
    "type": "문장별 학습 해설",
    "meaning": "pull in은 열차가 역에 들어오는 뜻이다. whether절은 시간 여유가 있는지 여부를 나타낸다.",
    "example": "We'll check the boarding time when the train pulls in.",
    "translation": "열차가 역에 들어오면 탑승 시간을 확인할게요."
  },
  "is there any shuttle service between the international and domestic terminals": {
    "name": "Is there any + 서비스명",
    "type": "문장별 학습 해설",
    "meaning": "서비스의 존재 여부를 묻는 구문이다. between A and B는 두 터미널 사이의 운행 구간을 지정한다.",
    "example": "Is there any shuttle service between the parking garage and the airport?",
    "translation": "주차 건물과 공항 사이에 셔틀 서비스가 있나요?"
  },
  "how come the shuttle service doesn't stop at this entrance": {
    "name": "How come + 평서문 어순",
    "type": "문장별 학습 해설",
    "meaning": "이유를 묻는 구어체 표현이다. why와 달리 뒤에 의문문 도치를 하지 않고 주어 다음에 doesn't가 온다.",
    "example": "How come the airport bus doesn't stop at Terminal 2?",
    "translation": "왜 공항 버스가 제2터미널에 정차하지 않나요?"
  },
  "the shuttle service operates from a separate pickup area": {
    "name": "operate from",
    "type": "문장별 학습 해설",
    "meaning": "특정 장소를 출발 또는 운영 거점으로 삼는다는 뜻이다. separate pickup area는 다른 승차 구역과 구분된 장소이다.",
    "example": "The hotel van operates from the lower-level pickup area.",
    "translation": "호텔 셔틀 밴은 아래층 승차 구역에서 운행합니다."
  },
  "we missed the last shuttle service and had to arrange a ride": {
    "name": "miss / arrange a ride",
    "type": "문장별 학습 해설",
    "meaning": "miss는 교통편을 놓치다라는 뜻이다. had to는 과거의 불가피한 필요를, arrange a ride는 대체 이동편을 마련하는 것을 나타낸다.",
    "example": "We missed the train and had to arrange a taxi.",
    "translation": "열차를 놓쳐서 택시를 마련해야 했어요."
  },
  "would it be possible to book the shuttle service for an early departure": {
    "name": "Would it be possible to / book",
    "type": "문장별 학습 해설",
    "meaning": "가능 여부를 정중히 묻는다. book은 미리 예약한다는 뜻이고 for는 해당 일정을 나타낸다.",
    "example": "Would it be possible to book a van for a 5 a.m. pickup?",
    "translation": "오전 5시 승차로 밴을 예약할 수 있을까요?"
  },
  "the shuttle service is included in the parking fee": {
    "name": "be included in",
    "type": "문장별 학습 해설",
    "meaning": "가격에 서비스가 포함되어 있다는 수동 구조이다. 별도로 셔틀 요금을 낼 필요가 없다는 문맥이다.",
    "example": "The airport transfer is included in the hotel rate.",
    "translation": "공항 이동 서비스는 호텔 요금에 포함되어 있습니다."
  },
  "the discharge instructions need to be available in large print": {
    "name": "discharge instructions / large print",
    "type": "문장별 학습 해설",
    "meaning": "discharge는 의료 문맥에서 퇴원이다. in large print는 읽기 쉬운 큰 글씨 형식으로 제공한다는 의미이다.",
    "example": "The clinic provides medication instructions in large print.",
    "translation": "병원은 복약 안내문을 큰 글씨로 제공합니다."
  },
  "the follow-up slot is available only if the consultation runs on time": {
    "name": "follow-up slot / run on time",
    "type": "문장별 학습 해설",
    "meaning": "slot은 예약 가능한 시간대이다. only if는 필요한 조건을 제한하며 run on time은 진료가 예정 시간대로 진행되는 것이다.",
    "example": "The afternoon slot is available only if the morning clinic finishes on time.",
    "translation": "오전 진료가 제시간에 끝나는 경우에만 오후 예약 시간대를 이용할 수 있습니다."
  },
  "could you confirm that the referral includes the patient's most recent test results": {
    "name": "confirm that / most recent",
    "type": "문장별 학습 해설",
    "meaning": "confirm that은 사실 여부를 확인해 달라는 요청이다. most recent는 가장 최근의 검사 결과를 특정한다.",
    "example": "Could you confirm that the referral includes the latest scan report?",
    "translation": "진료 의뢰서에 최신 영상검사 보고서가 포함되어 있는지 확인해 주시겠어요?"
  },
  "we need to verify the patient's identity using two approved identifiers": {
    "name": "verify identity / using",
    "type": "문장별 학습 해설",
    "meaning": "verify는 증거를 대조해 신원을 확인한다는 뜻이다. using은 확인 방법이고 identifiers는 이름 등 식별 정보이다.",
    "example": "Verify the patient's identity using the approved identifiers.",
    "translation": "승인된 식별 정보를 사용해 환자의 신원을 확인하세요."
  },
  "could you confirm whether the referral has reached the specialist's office": {
    "name": "confirm whether / reach",
    "type": "문장별 학습 해설",
    "meaning": "whether는 의뢰서 도착 여부를 묻는다. has reached는 현재까지 도착했는지를 확인하는 현재완료이다.",
    "example": "Could you confirm whether the imaging report has reached the clinic?",
    "translation": "영상검사 보고서가 병원에 도착했는지 확인해 주시겠어요?"
  },
  "let's verify the patient's preferred language before arranging an interpreter": {
    "name": "preferred language / arrange an interpreter",
    "type": "문장별 학습 해설",
    "meaning": "preferred는 환자가 선호하는 언어를 지정한다. arrange an interpreter는 통역사를 섭외하거나 배정하는 것이다.",
    "example": "Confirm the family's preferred language before booking an interpreter.",
    "translation": "통역사를 예약하기 전에 가족이 선호하는 언어를 확인하세요."
  },
  "we should document the patient's consent before sharing the records": {
    "name": "document consent / before -ing",
    "type": "문장별 학습 해설",
    "meaning": "document는 기록으로 남기다라는 동사이다. consent는 동의이며 before sharing은 기록 공유 전의 순서를 나타낸다.",
    "example": "Document the patient's permission before sending the summary.",
    "translation": "요약서를 보내기 전에 환자의 허락을 기록하세요."
  },
  "we need to confirm the patient's identity before releasing the report": {
    "name": "release a report",
    "type": "문장별 학습 해설",
    "meaning": "release는 보고서를 승인하여 제공한다는 뜻이다. before releasing은 제공 전 신원 확인이 필요하다는 순서를 나타낸다.",
    "example": "Confirm the recipient's identity before releasing the test report.",
    "translation": "검사 보고서를 제공하기 전에 수신자의 신원을 확인하세요."
  },
  "we should arrange a handoff to the appropriate specialist": {
    "name": "handoff",
    "type": "문장별 학습 해설",
    "meaning": "의료진 간 환자 정보와 진료 책임을 인계하는 절차를 의미한다. appropriate는 상황에 적합한 전문의를 뜻한다.",
    "example": "Arrange a handoff to the receiving care team.",
    "translation": "환자를 인수할 의료진에게 인계 절차를 마련하세요."
  },
  "is the discharge summary available to the referring clinician": {
    "name": "available to / referring clinician",
    "type": "문장별 학습 해설",
    "meaning": "available to는 특정 사람이 접근할 수 있다는 뜻이다. referring clinician은 환자를 다른 의료진에게 의뢰한 사람이다.",
    "example": "Is the imaging report available to the referring physician?",
    "translation": "의뢰한 의사가 영상검사 보고서를 확인할 수 있나요?"
  },
  "can we coordinate the follow-up appointments to minimize unnecessary trips": {
    "name": "coordinate / minimize",
    "type": "문장별 학습 해설",
    "meaning": "여러 진료 일정을 서로 맞추어 조율하는 것이다. to minimize는 불필요한 방문을 최대한 줄이는 목적이다.",
    "example": "Can we coordinate the lab and clinic visits for the same day?",
    "translation": "검사와 진료 방문을 같은 날로 조율할 수 있을까요?"
  },
  "is there a documented process for communicating critical results": {
    "name": "documented process / critical results",
    "type": "문장별 학습 해설",
    "meaning": "documented는 문서로 정해진 상태이다. critical results는 신속한 전달이 필요한 중대한 검사 결과를 가리킨다.",
    "example": "Is there a documented process for notifying the on-call physician?",
    "translation": "당직 의사에게 통지하는 절차가 문서화되어 있나요?"
  },
  "we should document the patient's questions and treatment preferences": {
    "name": "treatment preferences",
    "type": "문장별 학습 해설",
    "meaning": "preferences는 개인이 선호하는 선택이나 방식이다. 이 문맥에서는 환자가 치료에 관해 표현한 선호를 기록한다.",
    "example": "Document the family's questions and care preferences.",
    "translation": "가족의 질문과 돌봄 방식에 대한 선호를 기록하세요."
  },
  "can we arrange a qualified interpreter for the consent discussion": {
    "name": "qualified interpreter / consent discussion",
    "type": "문장별 학습 해설",
    "meaning": "qualified는 필요한 자격을 갖추었다는 뜻이다. consent discussion은 치료 등에 대한 동의 관련 설명 및 논의이다.",
    "example": "Can we arrange a qualified interpreter for the discharge discussion?",
    "translation": "퇴원 관련 설명을 위해 자격을 갖춘 통역사를 배정할 수 있을까요?"
  },
  "can you document the reason for the canceled referral": {
    "name": "reason for / canceled referral",
    "type": "문장별 학습 해설",
    "meaning": "reason for는 특정 사건의 이유를 나타낸다. canceled referral은 취소된 진료 의뢰이며 canceled는 미국식 철자이다.",
    "example": "Please document the reason for the postponed appointment.",
    "translation": "연기된 진료 예약의 사유를 기록해 주세요."
  },
  "fold the lemon zest into the mixture just before baking": {
    "name": "fold into / lemon zest",
    "type": "문장별 학습 해설",
    "meaning": "fold into는 반죽의 공기층을 유지하도록 재료를 살살 접듯이 섞는 조리 동작이다. zest는 과일 껍질의 향이 있는 겉부분이다.",
    "example": "Fold the orange zest into the whipped mixture.",
    "translation": "오렌지 껍질 간 것을 휘핑한 혼합물에 살살 섞으세요."
  },
  "the batter lost volume when i folded the flour into it too vigorously": {
    "name": "batter / lose volume",
    "type": "문장별 학습 해설",
    "meaning": "batter는 액체 성분이 많은 반죽이다. lose volume은 공기가 빠져 부피가 줄어든다는 뜻이고 too vigorously는 너무 세게 섞었다는 원인을 나타낸다.",
    "example": "The batter lost volume when I stirred it too hard.",
    "translation": "반죽을 너무 세게 저어서 부피가 줄었어요."
  },
  "the beginner class introduced the streamline position today": {
    "name": "introduce / streamline position",
    "type": "문장별 학습 해설",
    "meaning": "introduce는 새로운 기술을 처음 가르친다는 뜻이다. streamline position은 물의 저항을 줄이도록 몸을 길게 뻗은 유선형 자세이다.",
    "example": "The coach introduced the streamline position before the first lap.",
    "translation": "코치가 첫 바퀴를 돌기 전에 유선형 자세를 가르쳤어요."
  },
  "could you demonstrate the streamline position on dry land first": {
    "name": "demonstrate / on dry land",
    "type": "문장별 학습 해설",
    "meaning": "demonstrate는 동작을 시범으로 보여 주는 것이다. on dry land는 물 밖의 육상에서라는 뜻이다.",
    "example": "Could you demonstrate the arm movement on dry land?",
    "translation": "물 밖에서 팔 동작을 시범으로 보여 주시겠어요?"
  },
  "i lose my streamline position whenever i rush the push-off": {
    "name": "whenever / push-off",
    "type": "문장별 학습 해설",
    "meaning": "whenever는 어떤 일이 일어날 때마다를 뜻한다. push-off는 수영장에서 벽을 밀고 출발하는 동작이다.",
    "example": "I lose my balance whenever I rush the turn.",
    "translation": "턴을 서두를 때마다 균형을 잃어요."
  },
  "we reviewed the streamline position before moving on to the next drill": {
    "name": "move on to / drill",
    "type": "문장별 학습 해설",
    "meaning": "move on to는 다음 단계로 넘어가다는 구동사이다. drill은 반복하여 기술을 익히는 훈련 과제이다.",
    "example": "Let's review the breathing technique before moving on to the next drill.",
    "translation": "다음 훈련으로 넘어가기 전에 호흡법을 복습합시다."
  },
  "i feel like making something with my own hands this weekend": {
    "name": "feel like -ing",
    "type": "문장별 학습 해설",
    "meaning": "무엇을 하고 싶은 기분이라는 뜻이다. with my own hands는 직접 손으로 만든다는 점을 강조한다.",
    "example": "I feel like repairing the old chair myself this weekend.",
    "translation": "이번 주말에는 오래된 의자를 직접 수리하고 싶어요."
  },
  "i feel like i'm ready to take on a new challenge": {
    "name": "feel like + 절 / take on",
    "type": "문장별 학습 해설",
    "meaning": "주어와 동사가 이어지면 어떤 상태인 것 같다는 느낌이다. take on은 도전이나 책임을 맡아 감당한다는 뜻이다.",
    "example": "I feel like I'm ready to take on a bigger project.",
    "translation": "더 큰 프로젝트를 맡을 준비가 된 것 같아요."
  },
  "i want to make a living doing work i'm proud of": {
    "name": "make a living / be proud of",
    "type": "문장별 학습 해설",
    "meaning": "생계를 유지할 만큼 돈을 번다는 뜻이다. doing은 수입을 얻는 방법이며 work I'm proud of는 자랑스럽게 여기는 일이다.",
    "example": "I want to make a living creating useful tools.",
    "translation": "유용한 도구를 만들면서 생계를 유지하고 싶어요."
  },
  "i hope to make a living from my own creative projects someday": {
    "name": "make a living from",
    "type": "문장별 학습 해설",
    "meaning": "from은 수입의 원천이 창작 프로젝트임을 나타낸다. someday는 정해지지 않은 미래의 시점이다.",
    "example": "I hope to make a living from my illustrations someday.",
    "translation": "언젠가 제 일러스트 작품으로 생계를 유지하고 싶어요."
  },
  "it's my dream to make a living without having to leave my hometown": {
    "name": "without having to",
    "type": "문장별 학습 해설",
    "meaning": "어떤 일을 해야 하는 필요나 의무 없이를 뜻한다. 고향을 떠나지 않아도 생계가 가능한 상황을 바란다.",
    "example": "I'd like to find work without having to move away.",
    "translation": "다른 지역으로 이사하지 않아도 되는 일을 찾고 싶어요."
  },
  "i'm trying to make a living as a freelance translator": {
    "name": "try to / as",
    "type": "문장별 학습 해설",
    "meaning": "try to는 목표를 이루려고 노력한다는 뜻이다. as는 수입을 얻는 직업이나 역할을 나타낸다.",
    "example": "She's trying to make a living as an independent designer.",
    "translation": "그녀는 독립 디자이너로 생계를 유지하려고 노력하고 있어요."
  },
  "i'd rather make a living at a slower pace than constantly feel exhausted": {
    "name": "would rather A than B",
    "type": "문장별 학습 해설",
    "meaning": "두 행동을 동사원형으로 연결한다. at a slower pace는 더 여유로운 속도로라는 뜻이다.",
    "example": "I'd rather earn less than constantly work overtime.",
    "translation": "계속 야근하기보다는 돈을 덜 벌고 싶어요."
  },
  "i wish i could make a living helping small businesses grow": {
    "name": "wish + could / help + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "wish I could는 현재 실현되지 않은 가능성에 대한 바람이다. help 뒤 grow는 동사원형이다.",
    "example": "I wish I could make a living helping local artists sell their work.",
    "translation": "지역 예술가들의 작품 판매를 도우며 생계를 유지할 수 있으면 좋겠어요."
  },
  "my parents taught me that there are many ways to make a living": {
    "name": "teach + 목적어 + that절",
    "type": "문장별 학습 해설",
    "meaning": "that절은 배운 내용을 나타낸다. ways to make a living은 생계를 유지하는 여러 방법이다.",
    "example": "My mentor taught me that there are many ways to build a career.",
    "translation": "멘토는 경력을 쌓는 방법이 다양하다고 가르쳐 주셨어요."
  },
  "i want my children to see that it's possible to make a living from an honest craft": {
    "name": "want + 목적어 + to / craft",
    "type": "문장별 학습 해설",
    "meaning": "아이들이 어떤 사실을 깨닫기를 바란다는 구조이다. craft는 이 문맥에서 손기술이나 전문 공예이다.",
    "example": "I want my children to see that skilled work can be rewarding.",
    "translation": "아이들이 숙련된 기술로 하는 일이 보람 있을 수 있다는 것을 알았으면 해요."
  },
  "i hope my dream of opening a neighborhood bookstore comes true": {
    "name": "dream of -ing / come true",
    "type": "문장별 학습 해설",
    "meaning": "dream of 뒤에는 꿈의 내용을 나타내는 동명사가 온다. come true는 꿈이 실현된다는 뜻이다.",
    "example": "I hope my dream of running a small café comes true.",
    "translation": "작은 카페를 운영하겠다는 꿈이 이루어졌으면 좋겠어요."
  },
  "if that wish ever comes true, i'll take my parents on a long trip": {
    "name": "ever / take someone on a trip",
    "type": "문장별 학습 해설",
    "meaning": "ever는 여기서 언젠가라는 의미이다. take someone on a trip은 누군가를 여행에 데려가다라는 뜻이다.",
    "example": "If I get the chance, I'll take my family on a road trip.",
    "translation": "기회가 생기면 가족과 자동차 여행을 갈 거예요."
  },
  "seeing my song performed by an orchestra would be a dream come true": {
    "name": "see + 목적어 + 과거분사",
    "type": "문장별 학습 해설",
    "meaning": "performed는 노래가 연주되는 것을 본다는 수동 관계이다. a dream come true는 꿈이 현실로 이루어진 경험을 뜻한다.",
    "example": "Hearing my arrangement played by a live band would be a dream come true.",
    "translation": "제 편곡을 라이브 밴드가 연주하는 것을 듣는다면 꿈이 이루어지는 셈일 거예요."
  },
  "my childhood dream came true when i finally saw the northern lights": {
    "name": "came true / northern lights",
    "type": "문장별 학습 해설",
    "meaning": "came true는 소망이 실현되었다는 과거형이다. northern lights는 북극광, 즉 북반구의 오로라이다.",
    "example": "My childhood dream came true when I visited the space museum.",
    "translation": "우주 박물관에 갔을 때 어린 시절의 꿈이 이루어졌어요."
  },
  "i wish my hope for a peaceful retirement would come true": {
    "name": "wish + would / hope for",
    "type": "문장별 학습 해설",
    "meaning": "wish 뒤 would는 앞으로 어떤 일이 이루어지기를 바라는 표현이다. hope for는 원하는 결과에 대한 희망이다.",
    "example": "I wish our dream of a quiet home would come true.",
    "translation": "조용한 집에서 살겠다는 우리 꿈이 이루어졌으면 좋겠어요."
  },
  "it takes more than luck to make a dream come true": {
    "name": "It takes / make + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "It takes는 필요한 조건을 나타낸다. make a dream come true는 꿈을 현실로 만드는 사역 구조이다.",
    "example": "It takes patience and planning to make a project succeed.",
    "translation": "프로젝트를 성공시키려면 인내와 계획이 필요해요."
  },
  "i hope the dreams we talked about over dinner come true one day": {
    "name": "over dinner / 관계절",
    "type": "문장별 학습 해설",
    "meaning": "over dinner는 저녁을 먹으며라는 뜻이다. we talked about은 dreams를 꾸미며 about의 목적어가 앞에 있다.",
    "example": "I hope the plans we discussed over lunch work out.",
    "translation": "점심을 먹으며 논의한 계획들이 잘되었으면 좋겠어요."
  },
  "i never expected my wish to study abroad to come true so soon": {
    "name": "expect + 목적어 + to / so soon",
    "type": "문장별 학습 해설",
    "meaning": "소망이 실현될 것으로 예상하다는 구조이다. so soon은 예상보다 이른 시점을 강조한다.",
    "example": "I never expected my application to be approved so soon.",
    "translation": "제 신청이 이렇게 빨리 승인될 줄 몰랐어요."
  },
  "i was wondering if i could get a copy of today's visit summary": {
    "name": "I was wondering if",
    "type": "문장별 학습 해설",
    "meaning": "과거진행형으로 요청을 완곡하게 만든다. visit summary는 이번 진료의 주요 내용을 정리한 문서이다.",
    "example": "I was wondering if I could get a copy of the lab report.",
    "translation": "검사 결과 보고서 사본을 받을 수 있을지 궁금합니다."
  },
  "is there any paperwork i need to bring to the follow-up appointment": {
    "name": "paperwork / 관계절",
    "type": "문장별 학습 해설",
    "meaning": "paperwork는 서류를 통칭하는 불가산명사이다. I need to bring은 가져와야 할 서류를 특정한다.",
    "example": "Is there any paperwork I need to complete before surgery?",
    "translation": "수술 전에 작성해야 할 서류가 있나요?"
  },
  "i'd appreciate it if you could explain what the test is intended to check": {
    "name": "I'd appreciate it if / be intended to",
    "type": "문장별 학습 해설",
    "meaning": "정중한 부탁이다. be intended to는 의도된 용도이고 what절이 explain의 목적어이다.",
    "example": "I'd appreciate it if you could explain what the scan is intended to show.",
    "translation": "영상검사가 무엇을 보여 주기 위한 것인지 설명해 주시면 감사하겠습니다."
  },
  "i didn't realize i needed a separate appointment for the blood draw": {
    "name": "blood draw / didn't realize",
    "type": "문장별 학습 해설",
    "meaning": "blood draw는 채혈이다. didn't realize는 이전에는 몰랐지만 지금 알게 된 사실을 표현한다.",
    "example": "I didn't realize the blood draw required a separate check-in.",
    "translation": "채혈에 별도의 접수가 필요하다는 걸 몰랐어요."
  },
  "i didn't realize the referral was only valid for a limited period": {
    "name": "valid for / limited period",
    "type": "문장별 학습 해설",
    "meaning": "특정 기간 동안 유효하다는 뜻이다. limited period는 제한된 기간이다.",
    "example": "I didn't realize the authorization was valid for only a month.",
    "translation": "승인이 한 달 동안만 유효하다는 것을 몰랐어요."
  },
  "i didn't realize how much the waiting time could vary": {
    "name": "how much / vary",
    "type": "문장별 학습 해설",
    "meaning": "how much는 변화의 정도를 묻는 간접의문문이고 vary는 일정하지 않고 달라지다는 뜻이다.",
    "example": "I didn't realize how much appointment times could vary.",
    "translation": "진료 예약 시간이 얼마나 달라질 수 있는지 몰랐어요."
  },
  "i didn't realize the lab was on a different floor": {
    "name": "on a floor / lab",
    "type": "문장별 학습 해설",
    "meaning": "건물의 층에는 전치사 on을 사용한다. lab은 병원에서 검체 검사실 등을 뜻한다.",
    "example": "I didn't realize the imaging center was on the third floor.",
    "translation": "영상검사 센터가 3층에 있다는 것을 몰랐어요."
  },
  "i didn't realize i could request a printed copy of the visit summary": {
    "name": "request / printed copy",
    "type": "문장별 학습 해설",
    "meaning": "request는 공식적으로 요청하다는 타동사이다. printed copy는 종이에 인쇄한 사본이다.",
    "example": "I didn't realize I could request a printed copy of the receipt.",
    "translation": "영수증을 인쇄해 달라고 요청할 수 있는지 몰랐어요."
  },
  "i didn't realize the follow-up was scheduled as a video visit": {
    "name": "be scheduled as / video visit",
    "type": "문장별 학습 해설",
    "meaning": "특정 형식의 일정으로 예약되었다는 뜻이다. video visit은 영상 통화를 통한 진료이다.",
    "example": "My follow-up was scheduled as a phone consultation.",
    "translation": "제 재진은 전화 상담으로 예약되어 있었어요."
  },
  "i didn't realize which entrance was open after regular hours": {
    "name": "which entrance / after regular hours",
    "type": "문장별 학습 해설",
    "meaning": "which entrance가 간접의문문의 주어이다. after regular hours는 정규 운영시간 이후이다.",
    "example": "Could you tell me which entrance is open after regular hours?",
    "translation": "정규 운영시간 이후에 어느 입구가 열리는지 알려 주시겠어요?"
  },
  "i didn't realize there was a separate fee for the certificate": {
    "name": "there was / separate fee",
    "type": "문장별 학습 해설",
    "meaning": "there was는 과거에 어떤 항목이 존재했다는 표현이다. separate fee는 기본 진료비와 별도로 부과되는 비용이다.",
    "example": "I didn't realize there was a separate fee for the medical record copy.",
    "translation": "의무기록 사본에 별도 비용이 있다는 것을 몰랐어요."
  },
  "i didn't realize i had to update my emergency contact information": {
    "name": "had to / emergency contact information",
    "type": "문장별 학습 해설",
    "meaning": "had to는 이전에 필요했던 의무나 요건을 뜻한다. emergency contact information은 비상시 연락할 사람의 정보이다.",
    "example": "I need to update my emergency contact before the appointment.",
    "translation": "진료 전에 비상 연락처를 갱신해야 해요."
  }
};
for(const [key,note] of Object.entries(notes))if(!target[key])target[key]=note;
})();

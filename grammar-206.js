// Context-specific notes from missingDirect audit at f66e2bbb8359a316a00e397e9189a721c574a2b5.
(function(){
const target=window.jessyGrammarExtra=window.jessyGrammarExtra||{};
const notes={
  "i can work toward a career in design without giving up music": {
    "name": "work toward / without + -ing",
    "type": "문장별 학습 해설",
    "meaning": "work toward는 장기 목표에 다가가기 위해 노력한다는 뜻이고 without giving up은 음악을 포기하지 않는 조건을 나타낸다.",
    "example": "I'm working toward a teaching degree without leaving my current job.",
    "translation": "현재 직장을 그만두지 않고 교원 학위 취득을 위해 노력하고 있어요."
  },
  "we're working toward a business that can survive without constant overtime": {
    "name": "work toward / constant overtime",
    "type": "문장별 학습 해설",
    "meaning": "that절은 목표로 삼는 사업의 조건을 설명한다. constant overtime은 끊임없이 이어지는 초과근무를 뜻한다.",
    "example": "We're building a team that can operate without weekend shifts.",
    "translation": "주말 근무 없이 운영할 수 있는 팀을 만들고 있어요."
  },
  "she wants to work toward a lifestyle with fewer unnecessary commitments": {
    "name": "fewer commitments",
    "type": "문장별 학습 해설",
    "meaning": "commitments는 시간을 내야 하는 약속이나 의무이며 셀 수 있으므로 fewer를 쓴다.",
    "example": "I want to take on fewer commitments next year.",
    "translation": "내년에는 맡는 일과 약속을 줄이고 싶어요."
  },
  "i'm working toward being able to travel without worrying about every conversation": {
    "name": "work toward + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "toward 뒤에는 명사 역할을 하는 being able to가 온다. without worrying은 대화에 대한 걱정이 없는 상태를 뜻한다.",
    "example": "I'm working toward being able to speak up in meetings.",
    "translation": "회의에서 적극적으로 발언할 수 있도록 노력하고 있어요."
  },
  "i want to follow through on the goals i set this year": {
    "name": "follow through on",
    "type": "문장별 학습 해설",
    "meaning": "목표나 계획을 말로만 끝내지 않고 실제로 완수한다는 구동사이다.",
    "example": "I'll follow through on the changes we agreed to.",
    "translation": "우리가 합의한 변경 사항을 끝까지 실행할게요."
  },
  "i'm learning to follow through even when the excitement wears off": {
    "name": "wear off",
    "type": "문장별 학습 해설",
    "meaning": "처음 느꼈던 흥분이나 의욕이 점차 사라진다는 뜻이다. even when은 그런 때에도 실행을 계속함을 강조한다.",
    "example": "The novelty wore off, but I kept practicing.",
    "translation": "새로운 느낌은 사라졌지만 계속 연습했어요."
  },
  "i hope i can follow through on my plan to study every morning": {
    "name": "plan to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "to study는 계획의 구체적 내용을 설명한다. follow through on은 그 계획을 실제로 끝까지 지키는 것이다.",
    "example": "I hope I can stick to my plan to exercise before breakfast.",
    "translation": "아침 식사 전에 운동하겠다는 계획을 지킬 수 있으면 좋겠어요."
  },
  "i need a realistic schedule if i'm going to follow through": {
    "name": "if I'm going to",
    "type": "문장별 학습 해설",
    "meaning": "목표를 실천하려면 어떤 조건이 필요한지를 나타낸다. realistic schedule은 실제로 지킬 수 있는 일정이다.",
    "example": "I'll need a quiet space if I'm going to finish this course.",
    "translation": "이 과정을 끝내려면 조용한 공간이 필요할 거예요."
  },
  "the last thing i want is to make a promise and not follow through": {
    "name": "the last thing I want",
    "type": "문장별 학습 해설",
    "meaning": "가장 원치 않는 일을 강조하는 표현이다. not follow through는 약속을 실제로 이행하지 않는 것을 뜻한다.",
    "example": "The last thing I want is to disappoint my team.",
    "translation": "제가 가장 원치 않는 것은 팀을 실망시키는 일이에요."
  },
  "i feel more confident when i follow through on small commitments": {
    "name": "feel + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "feel은 여기서 감각이 아니라 심리 상태를 나타내는 연결동사이고 confident가 보어이다.",
    "example": "I feel more confident when I finish a task on time.",
    "translation": "일을 제시간에 마치면 자신감이 더 생겨요."
  },
  "i want to follow through on my decision to spend more time with my family": {
    "name": "decision to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "to spend는 결정의 내용을 설명한다. spend time with는 함께 시간을 보내는 뜻이다.",
    "example": "I want to honor my decision to take Sundays off.",
    "translation": "일요일에는 쉬기로 한 결정을 지키고 싶어요."
  },
  "i've learned that it's easier to follow through when someone holds me accountable": {
    "name": "hold someone accountable",
    "type": "문장별 학습 해설",
    "meaning": "누군가가 약속이나 행동에 대해 책임을 지도록 하는 표현이다. 현재완료는 지금까지 얻은 깨달음을 나타낸다.",
    "example": "My study partner holds me accountable for my weekly goals.",
    "translation": "공부 파트너가 제 주간 목표 달성 여부를 확인해 줘요."
  },
  "is there a luggage scale near the front desk": {
    "name": "luggage scale",
    "type": "문장별 학습 해설",
    "meaning": "luggage는 불가산명사지만 scale은 셀 수 있는 저울이므로 a luggage scale이라고 한다.",
    "example": "Is there a scale I can use to weigh my suitcase?",
    "translation": "여행 가방의 무게를 잴 수 있는 저울이 있나요?"
  },
  "could you hold a delivered package until i return this evening": {
    "name": "hold a package / until",
    "type": "문장별 학습 해설",
    "meaning": "hold는 여기서 물건을 임시 보관한다는 뜻이다. until은 보관 종료 시점을 나타낸다.",
    "example": "Could you hold my delivery until tomorrow morning?",
    "translation": "내일 아침까지 배송 물품을 보관해 주시겠어요?"
  },
  "would it be possible to leave a suitcase here between two reservations": {
    "name": "between reservations",
    "type": "문장별 학습 해설",
    "meaning": "두 숙박 예약 사이의 공백 기간을 뜻한다. Would it be possible to는 가능 여부를 정중히 묻는 구조다.",
    "example": "Would it be possible to store my skis between stays?",
    "translation": "두 숙박 일정 사이에 스키를 보관할 수 있을까요?"
  },
  "could we leave our bags with the front desk after checking out": {
    "name": "leave A with B",
    "type": "문장별 학습 해설",
    "meaning": "A를 B에게 맡겨 보관하게 한다는 뜻이다. after 뒤의 checking out은 퇴실 수속을 뜻한다.",
    "example": "Can I leave my key with the receptionist?",
    "translation": "접수 직원에게 열쇠를 맡겨도 될까요?"
  },
  "please make sure the room has a working smoke detector": {
    "name": "working smoke detector",
    "type": "문장별 학습 해설",
    "meaning": "working은 여기서 작동이 정상인 상태를 나타내고 smoke detector는 연기 감지기이다.",
    "example": "Please check that the alarm is working before we move in.",
    "translation": "입주하기 전에 경보기가 정상 작동하는지 확인해 주세요."
  },
  "i'll make sure my luggage is labeled before leaving it with the bell desk": {
    "name": "be labeled / bell desk",
    "type": "문장별 학습 해설",
    "meaning": "is labeled는 이름표가 붙은 상태를 뜻한다. bell desk는 호텔에서 짐 운반과 보관을 담당하는 곳이다.",
    "example": "I'll attach a tag before handing my suitcase to the bell staff.",
    "translation": "호텔 짐 담당 직원에게 여행 가방을 맡기기 전에 이름표를 붙일게요."
  },
  "can you make sure the extra blanket is delivered before bedtime": {
    "name": "make sure + 수동태",
    "type": "문장별 학습 해설",
    "meaning": "담요가 전달되는 결과를 확인하거나 보장해 달라는 요청이다. before bedtime은 잠자리에 들기 전이다.",
    "example": "Could you have the crib delivered before our baby goes to sleep?",
    "translation": "아기가 잠들기 전에 아기 침대를 가져다주실 수 있나요?"
  },
  "we need to make sure the deposit has been released": {
    "name": "deposit / has been released",
    "type": "문장별 학습 해설",
    "meaning": "호텔 결제 맥락에서 카드 보증금의 승인 보류가 해제되었는지 확인하는 말이다. 현재완료 수동태는 해제 완료 여부를 나타낸다.",
    "example": "Has the hold on my credit card been released?",
    "translation": "제 신용카드 승인 보류가 해제되었나요?"
  },
  "please make sure our rooms are on the same floor": {
    "name": "on the same floor",
    "type": "문장별 학습 해설",
    "meaning": "층을 나타낼 때 전치사 on을 쓰며 same 앞에는 보통 the가 붙는다.",
    "example": "Could you put both reservations on the fourth floor?",
    "translation": "두 예약 객실을 모두 4층에 배정해 주시겠어요?"
  },
  "i'll make sure the front desk has our updated arrival time": {
    "name": "updated arrival time",
    "type": "문장별 학습 해설",
    "meaning": "updated는 변경 사항이 반영된 최신 상태를 뜻한다. has는 프런트가 해당 정보를 알고 있다는 의미이다.",
    "example": "I'll notify the hotel of our revised check-in time.",
    "translation": "변경된 체크인 시간을 호텔에 알릴게요."
  },
  "could you make sure the invoice includes the parking fee": {
    "name": "include / invoice",
    "type": "문장별 학습 해설",
    "meaning": "invoice는 청구 내역을 기록한 문서이고 include는 요금이 그 내역에 포함되는지를 나타낸다.",
    "example": "Please include the airport shuttle charge on the invoice.",
    "translation": "청구서에 공항 셔틀 요금을 포함해 주세요."
  },
  "let's make sure the safe is empty before checking out": {
    "name": "safe / empty",
    "type": "문장별 학습 해설",
    "meaning": "safe는 여기서 형용사 안전한이 아니라 명사 금고이다. empty는 내부에 물건이 없는 상태를 뜻한다.",
    "example": "Let's check the closet before leaving the room.",
    "translation": "객실을 나가기 전에 옷장을 확인하자."
  },
  "i didn't realize the clinic offered an interpreter by appointment": {
    "name": "didn't realize / by appointment",
    "type": "문장별 학습 해설",
    "meaning": "몰랐던 사실을 뒤늦게 알았다는 표현이다. by appointment는 사전 예약을 통해 이용한다는 의미이다.",
    "example": "I didn't realize the lab was open by appointment only.",
    "translation": "검사실이 예약제로만 운영되는 줄 몰랐어요."
  },
  "the new doctor wants to review my medical history before the appointment": {
    "name": "review medical history",
    "type": "문장별 학습 해설",
    "meaning": "review는 기존 정보를 자세히 검토하는 뜻이며 medical history는 과거 질병과 치료 이력 등을 포함한다.",
    "example": "The specialist wants to review my previous test results.",
    "translation": "전문의가 이전 검사 결과를 검토하고 싶어 합니다."
  },
  "is my medical history already in the hospital's system": {
    "name": "already / in the system",
    "type": "문장별 학습 해설",
    "meaning": "already는 예상 시점보다 앞서 정보가 등록되었는지 묻는다. system은 병원의 전산 시스템이다.",
    "example": "Are my allergy records already in your system?",
    "translation": "제 알레르기 기록이 이미 전산에 등록되어 있나요?"
  },
  "i brought a printed summary of my medical history": {
    "name": "printed summary",
    "type": "문장별 학습 해설",
    "meaning": "printed는 종이에 인쇄된 상태를 뜻하고 summary of는 무엇을 요약했는지 나타낸다.",
    "example": "I brought a printed list of my current medications.",
    "translation": "현재 복용 중인 약 목록을 인쇄해서 가져왔어요."
  },
  "the receptionist asked me to update my medical history form": {
    "name": "ask + 목적어 + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "접수 직원이 환자에게 서류를 갱신해 달라고 요청했다는 구조이다. update는 최신 정보로 수정한다는 뜻이다.",
    "example": "The nurse asked me to fill out a consent form.",
    "translation": "간호사가 동의서를 작성해 달라고 했어요."
  },
  "could you help me translate my medical history for the specialist": {
    "name": "help + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "help me translate에서 translate 앞의 to는 생략할 수 있다. for는 번역물을 받을 대상을 나타낸다.",
    "example": "Could you help me explain these symptoms to the doctor?",
    "translation": "의사에게 이 증상을 설명하는 데 도움을 주시겠어요?"
  },
  "the doctor said the family history section is separate from my medical history": {
    "name": "separate from / family history",
    "type": "문장별 학습 해설",
    "meaning": "family history는 가족의 질병 이력으로 개인 병력과 구분된다. separate from은 서로 분리되어 있다는 뜻이다.",
    "example": "The allergy section is separate from the medication list.",
    "translation": "알레르기 항목은 복용 약 목록과 별도예요."
  },
  "i'm not sure how much of my medical history the clinic has received": {
    "name": "how much of / 현재완료",
    "type": "문장별 학습 해설",
    "meaning": "medical history를 정보의 양으로 다루므로 how much를 사용한다. has received는 현재까지 전달받은 범위를 묻는다.",
    "example": "I'm not sure how much of the report the doctor has seen.",
    "translation": "의사가 보고서를 얼마나 봤는지 잘 모르겠어요."
  },
  "we discussed my medical history before reviewing the test results": {
    "name": "discuss + 목적어",
    "type": "문장별 학습 해설",
    "meaning": "discuss는 타동사여서 목적어 앞에 about을 넣지 않는다. before reviewing은 검사 결과를 보기 전의 순서를 나타낸다.",
    "example": "We discussed the treatment options before making a decision.",
    "translation": "결정하기 전에 치료 방법들을 논의했어요."
  },
  "do these gloves come in a powder-free version": {
    "name": "come in / powder-free",
    "type": "문장별 학습 해설",
    "meaning": "제품이 특정 형태로 판매되는지 묻는 come in 구조이다. powder-free는 분말이 없는 제품을 뜻한다.",
    "example": "Do these gloves come in a latex-free version?",
    "translation": "이 장갑은 라텍스가 없는 제품으로도 나오나요?"
  },
  "does this skin cream come in a fragrance-free formula": {
    "name": "fragrance-free formula",
    "type": "문장별 학습 해설",
    "meaning": "향료가 들어 있지 않은 제품 배합을 뜻한다. formula는 여기서 수학 공식이 아니라 제품의 성분 구성이다.",
    "example": "Is there a fragrance-free version of this lotion?",
    "translation": "이 로션은 무향료 제품도 있나요?"
  },
  "do the reusable cold packs come in a larger size": {
    "name": "reusable cold pack",
    "type": "문장별 학습 해설",
    "meaning": "reusable은 반복 사용 가능한 상태, cold pack은 냉찜질 팩이다. in a larger size는 더 큰 규격을 뜻한다.",
    "example": "Can I get a larger cold pack for my shoulder?",
    "translation": "어깨에 사용할 더 큰 냉찜질 팩을 살 수 있나요?"
  },
  "does this saline spray come in a travel-sized bottle": {
    "name": "travel-sized / saline",
    "type": "문장별 학습 해설",
    "meaning": "travel-sized는 여행에 편리한 작은 크기라는 뜻이다. saline은 식염수를 의미한다.",
    "example": "Do you sell saline in small spray bottles?",
    "translation": "식염수를 작은 스프레이 병에 담아 판매하나요?"
  },
  "do these adhesive dressings come in individually wrapped packages": {
    "name": "individually wrapped",
    "type": "문장별 학습 해설",
    "meaning": "각각 별도로 포장되었다는 표현이다. adhesive dressing은 피부에 부착하는 상처 보호용 드레싱이다.",
    "example": "Are the gauze pads individually wrapped?",
    "translation": "거즈 패드가 하나씩 개별 포장되어 있나요?"
  },
  "does the pill organizer come in a version with larger compartments": {
    "name": "compartment / with",
    "type": "문장별 학습 해설",
    "meaning": "compartment는 용기 내부의 분리된 칸이다. with는 어떤 구성이나 특징을 갖는지 설명한다.",
    "example": "I need a pill organizer with separate morning and evening compartments.",
    "translation": "아침과 저녁 약을 따로 넣을 칸이 있는 약통이 필요해요."
  },
  "does this wrist support come in a left-handed version": {
    "name": "left-handed version / wrist support",
    "type": "문장별 학습 해설",
    "meaning": "손목 보호대의 왼손용 규격을 묻는 문장이다. wrist support는 손목을 지지하는 보조용품이다.",
    "example": "Is this wrist brace designed for the left hand?",
    "translation": "이 손목 보호대는 왼손용인가요?"
  },
  "do these earplugs come in different levels of noise reduction": {
    "name": "noise reduction",
    "type": "문장별 학습 해설",
    "meaning": "소음을 줄이는 정도를 의미한다. different levels of는 강도나 등급이 다양함을 나타낸다.",
    "example": "Which earplugs offer greater noise reduction?",
    "translation": "어떤 귀마개가 소음을 더 많이 줄여 주나요?"
  },
  "how come the refill costs more this month": {
    "name": "How come / refill",
    "type": "문장별 학습 해설",
    "meaning": "How come은 이유를 묻는 구어체 표현으로 뒤에는 평서문 어순이 온다. refill은 처방약을 다시 조제받는 것을 뜻한다.",
    "example": "How come the prescription is more expensive today?",
    "translation": "왜 오늘은 처방약이 더 비싸죠?"
  },
  "i was about to pay when the pharmacist found a cheaper alternative": {
    "name": "be about to / when",
    "type": "문장별 학습 해설",
    "meaning": "막 결제하려던 순간 다른 일이 발생했다는 구조이다. cheaper alternative는 비용이 더 저렴한 대안을 뜻한다.",
    "example": "I was about to leave when the pharmacist called my name.",
    "translation": "막 나가려던 참에 약사가 제 이름을 불렀어요."
  },
  "are these test strips eligible for reimbursement under my plan": {
    "name": "eligible for reimbursement",
    "type": "문장별 학습 해설",
    "meaning": "보험 조건에 따라 지불한 비용을 돌려받을 자격이 있는지 묻는다. under my plan은 자신의 보험 상품 기준이라는 뜻이다.",
    "example": "Is this device eligible for reimbursement under my insurance?",
    "translation": "이 기기는 제 보험에서 비용 환급 대상인가요?"
  },
  "my pharmacy app shows that the refill request is pending": {
    "name": "pending / shows that",
    "type": "문장별 학습 해설",
    "meaning": "pending은 요청이 접수되었지만 아직 처리되지 않은 상태이다. that절은 앱이 표시하는 내용을 설명한다.",
    "example": "The app says my prescription request is still pending.",
    "translation": "앱에 처방 요청이 아직 처리 대기 중이라고 나와요."
  },
  "i need an anchor that works in hollow drywall": {
    "name": "anchor / hollow drywall",
    "type": "문장별 학습 해설",
    "meaning": "anchor는 나사를 벽에 고정하기 위한 부품이다. hollow drywall은 내부 공간이 빈 석고보드 벽체를 뜻한다.",
    "example": "I need a fastener designed for hollow walls.",
    "translation": "속이 빈 벽체용 고정 부품이 필요해요."
  },
  "can you cut this threaded rod to length": {
    "name": "cut to length",
    "type": "문장별 학습 해설",
    "meaning": "필요한 치수에 맞춰 절단한다는 작업 표현이다. threaded rod는 전체 또는 일부에 나사산이 있는 봉이다.",
    "example": "Could you cut this aluminum channel to length?",
    "translation": "이 알루미늄 채널을 필요한 길이로 잘라 주시겠어요?"
  },
  "i'm looking for a washer with a wider outer diameter": {
    "name": "washer / outer diameter",
    "type": "문장별 학습 해설",
    "meaning": "washer는 여기서 세탁기가 아니라 나사 체결용 와셔이다. outer diameter는 바깥쪽 지름을 뜻한다.",
    "example": "I need a washer with a larger center hole.",
    "translation": "중앙 구멍이 더 큰 와셔가 필요해요."
  },
  "do you sell replacement blades for this utility knife": {
    "name": "replacement blades / utility knife",
    "type": "문장별 학습 해설",
    "meaning": "replacement는 기존 부품을 교체하기 위한 것을 뜻한다. utility knife는 작업용 커터칼이다.",
    "example": "Do you have replacement blades that fit this cutter?",
    "translation": "이 커터에 맞는 교체용 날이 있나요?"
  },
  "is this extension cord rated for outdoor use": {
    "name": "be rated for",
    "type": "문장별 학습 해설",
    "meaning": "특정 환경에서 사용하도록 규격이나 등급을 부여받았다는 뜻이다. outdoor use는 실외 사용을 의미한다.",
    "example": "Is this cable rated for wet locations?",
    "translation": "이 케이블은 습기가 있는 장소에서도 사용하도록 규격이 지정되어 있나요?"
  },
  "do you have a wrench thin enough to fit in this gap": {
    "name": "형용사 + enough + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "렌치가 좁은 틈에 들어갈 정도로 얇은지를 묻는다. enough는 형용사 thin 뒤에 위치한다.",
    "example": "Is this screwdriver short enough to fit behind the cabinet?",
    "translation": "이 드라이버는 수납장 뒤에 들어갈 만큼 짧나요?"
  },
  "i need anchors that can hold a shelf in drywall": {
    "name": "hold / drywall",
    "type": "문장별 학습 해설",
    "meaning": "hold는 여기서 물건을 잡고 있는 것이 아니라 하중을 지지한다는 뜻이다. that절은 필요한 앵커의 기능을 설명한다.",
    "example": "I need brackets that can support a heavy shelf.",
    "translation": "무거운 선반을 지탱할 수 있는 브래킷이 필요해요."
  },
  "do you sell replacement screws individually": {
    "name": "individually",
    "type": "문장별 학습 해설",
    "meaning": "세트 단위가 아니라 낱개로 판매하는지를 묻는 부사이다.",
    "example": "Can I buy these bolts individually?",
    "translation": "이 볼트를 낱개로 살 수 있나요?"
  },
  "is there a primer suitable for painted metal": {
    "name": "primer / suitable for",
    "type": "문장별 학습 해설",
    "meaning": "primer는 도장 전에 사용하는 밑칠용 재료이다. suitable for는 특정 소재나 용도에 적합하다는 뜻이다.",
    "example": "Which primer is suitable for bare aluminum?",
    "translation": "도장되지 않은 알루미늄에는 어떤 프라이머가 적합한가요?"
  },
  "which anchors are suitable for hollow drywall": {
    "name": "Which + 복수명사",
    "type": "문장별 학습 해설",
    "meaning": "여러 종류 중 목적에 맞는 제품을 선택할 때 쓰는 의문 구조이다. hollow drywall은 속이 빈 석고보드 벽을 뜻한다.",
    "example": "Which screws are suitable for hardwood?",
    "translation": "단단한 목재에는 어떤 나사가 적합한가요?"
  },
  "who organizes the business networking events": {
    "name": "organize / networking",
    "type": "문장별 학습 해설",
    "meaning": "organize는 행사를 준비하고 운영한다는 뜻이며 networking은 업무상 인맥을 형성하는 활동이다.",
    "example": "Who organizes the local supplier meetings?",
    "translation": "지역 공급업체 회의는 누가 주관하나요?"
  },
  "how can i register for the business networking events": {
    "name": "register for",
    "type": "문장별 학습 해설",
    "meaning": "행사나 프로그램에 참가 등록한다는 뜻이다. for 뒤에 등록 대상이 온다.",
    "example": "How can I register for the manufacturing forum?",
    "translation": "제조업 포럼에는 어떻게 참가 신청하나요?"
  },
  "where will the business networking events take place": {
    "name": "take place",
    "type": "문장별 학습 해설",
    "meaning": "행사나 사건이 개최되거나 발생한다는 관용표현이다. 여기서는 장소를 질문한다.",
    "example": "Where will the next trade fair take place?",
    "translation": "다음 무역 박람회는 어디에서 열리나요?"
  },
  "is advance registration required for the business networking events": {
    "name": "advance registration / required",
    "type": "문장별 학습 해설",
    "meaning": "advance registration은 행사 전에 미리 등록하는 것이다. is required는 의무 사항인지 묻는 수동태이다.",
    "example": "Is advance registration required for the workshop?",
    "translation": "워크숍에 사전 등록이 필요한가요?"
  },
  "could you send me the schedule for the business networking events": {
    "name": "send + 간접목적어 + 직접목적어",
    "type": "문장별 학습 해설",
    "meaning": "me는 받는 사람이고 the schedule은 보내는 대상이다. for는 일정이 어떤 행사에 관한 것인지 나타낸다.",
    "example": "Could you send me the agenda for the supplier conference?",
    "translation": "공급업체 회의의 안건을 보내 주시겠어요?"
  }
};
for(const [key,note] of Object.entries(notes))if(!target[key])target[key]=note;
})();

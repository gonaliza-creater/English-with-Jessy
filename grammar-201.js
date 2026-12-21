// Context-specific notes from the missingDirect audit at 9958e59c07522c4b93b7152721f02ca17ea721c9.
(function(){
 const target=window.jessyCommercialGrammarIncoming=window.jessyCommercialGrammarIncoming||{};
 const notes={
  "we need to reconcile the roll footage with the production log": {
    "name": "reconcile A with B / roll footage",
    "type": "문장별 학습 해설",
    "meaning": "reconcile A with B는 서로 다른 기록을 대조해 차이를 확인한다는 뜻이다. roll footage는 롤의 길이를 피트 단위로 나타낸 것이다.",
    "example": "Reconcile the shipped footage with the packing slip.",
    "translation": "출하한 원단 길이를 포장명세서와 대조하세요."
  },
  "let's stage the next substrate before the current roll runs out": {
    "name": "stage / run out",
    "type": "문장별 학습 해설",
    "meaning": "stage는 다음 작업에 필요한 자재를 미리 준비해 둔다는 뜻이다. run out은 현재 롤의 원단이 다 소진되는 상황을 가리킨다.",
    "example": "Stage the replacement core beside the rewinder.",
    "translation": "교체용 지관을 리와인더 옆에 미리 준비하세요."
  },
  "can we stagger the changeovers to avoid a bottleneck at packing": {
    "name": "stagger / bottleneck",
    "type": "문장별 학습 해설",
    "meaning": "stagger는 여러 작업의 시점을 엇갈리게 배치한다는 뜻이다. bottleneck은 포장 공정의 처리 능력 때문에 흐름이 막히는 병목 현상이다.",
    "example": "Stagger the inspections so the packing station stays clear.",
    "translation": "포장 작업대가 밀리지 않도록 검사 시간을 분산하세요."
  },
  "we need to account for the material left on the unwind core": {
    "name": "account for / unwind core",
    "type": "문장별 학습 해설",
    "meaning": "account for는 계산에서 빠지지 않도록 반영한다는 뜻이다. unwind core는 원단을 풀어 공급하는 롤의 중심 지관이다. left는 남은 자재를 꾸민다.",
    "example": "Account for the adhesive remaining in the supply tank.",
    "translation": "공급 탱크에 남은 접착제도 계산에 반영하세요."
  },
  "can we run the narrow rolls first to minimize the number of slitter adjustments": {
    "name": "run / minimize / slitter",
    "type": "문장별 학습 해설",
    "meaning": "run은 설비에서 해당 롤을 가공한다는 뜻이다. minimize는 가능한 한 줄인다는 의미이며 slitter는 원단을 폭 방향으로 나누는 설비다.",
    "example": "Run the jobs with the same width together to minimize blade adjustments.",
    "translation": "칼날 조정을 최소화하도록 폭이 같은 작업을 함께 진행하세요."
  },
  "we need to allow enough dwell time for the adhesive to dry": {
    "name": "allow enough time for A to B / dwell time",
    "type": "문장별 학습 해설",
    "meaning": "allow는 필요한 시간을 확보한다는 뜻이다. dwell time은 재료가 특정 공정이나 구간에 머무는 시간이며 for the adhesive to dry는 그 시간 동안 일어날 건조를 나타낸다.",
    "example": "Allow enough time for the coating to cool before winding.",
    "translation": "권취하기 전에 코팅층이 식을 시간을 충분히 확보하세요."
  },
  "not only was the label crooked, but the barcode was also unreadable": {
    "name": "not only ... but also / inversion",
    "type": "문장별 학습 해설",
    "meaning": "not only가 절 앞에 오면 was the label처럼 주어와 be동사가 도치된다. crooked는 라벨이 비뚤어진 상태, unreadable은 바코드를 읽을 수 없는 상태다.",
    "example": "Not only was the seal loose, but the package was also torn.",
    "translation": "밀봉이 느슨했을 뿐 아니라 포장도 찢어져 있었어요."
  },
  "not only does the new gauge measure faster, but it also stores each reading": {
    "name": "not only / reading",
    "type": "문장별 학습 해설",
    "meaning": "현재시제 일반동사 measure의 도치에는 does를 쓰고 measure는 원형이 된다. reading은 여기서 계측기가 표시하는 개별 측정값이다.",
    "example": "Not only does the meter display the temperature, but it also records fluctuations.",
    "translation": "이 계측기는 온도를 표시할 뿐 아니라 변동도 기록합니다."
  },
  "not only did the adhesive lose its tack, but it also changed color": {
    "name": "lose its tack / not only",
    "type": "문장별 학습 해설",
    "meaning": "tack은 접착제가 접촉 직후 달라붙는 초기 점착력이다. did 뒤의 lose는 원형이며 changed는 두 번째 절의 과거동사다.",
    "example": "The tape lost its tack after prolonged storage.",
    "translation": "테이프는 장기 보관 후 초기 점착력을 잃었습니다."
  },
  "not only were the edges uneven, but the center was also thinner than specified": {
    "name": "uneven / thinner than specified",
    "type": "문장별 학습 해설",
    "meaning": "uneven은 가장자리의 상태가 균일하지 않다는 뜻이다. than specified는 than it was specified to be에 해당하는 축약된 비교 표현으로 규정 두께보다 얇음을 나타낸다.",
    "example": "The backing was thicker than specified in the drawing.",
    "translation": "기재가 도면에 명시된 두께보다 두꺼웠습니다."
  },
  "not only has the rejection rate fallen, but customer complaints have also declined": {
    "name": "present perfect / rejection rate",
    "type": "문장별 학습 해설",
    "meaning": "has fallen과 have declined는 과거부터 현재까지의 감소 결과를 나타내는 현재완료다. rejection rate는 검사에서 불합격 처리된 비율이다.",
    "example": "The defect rate has fallen since we replaced the filter.",
    "translation": "필터를 교체한 이후 불량률이 감소했습니다."
  },
  "not only did the operator record the defect, but she also saved a reference sample": {
    "name": "reference sample / not only",
    "type": "문장별 학습 해설",
    "meaning": "reference sample은 이후 검사나 비교에 기준으로 사용할 시료다. not only did ... but she also ...는 기록과 시료 보존이라는 두 조치를 강조한다.",
    "example": "Keep a reference sample from the approved batch.",
    "translation": "승인된 배치의 비교 기준 시료를 보관하세요."
  },
  "i feel like spending more time outdoors this year": {
    "name": "feel like + gerund / outdoors",
    "type": "문장별 학습 해설",
    "meaning": "feel like 뒤의 동명사는 지금 하고 싶은 행동을 나타낸다. outdoors는 야외에서라는 부사다.",
    "example": "I feel like taking a walk before dinner.",
    "translation": "저녁 식사 전에 산책하고 싶어요."
  },
  "i feel like my dream is becoming a little more realistic": {
    "name": "feel like + clause / become",
    "type": "문장별 학습 해설",
    "meaning": "feel like 뒤에 주어와 동사가 오면 여기서는 그렇게 느껴진다는 뜻이다. becoming은 꿈의 실현 가능성이 점차 높아지는 변화를 나타낸다.",
    "example": "I feel like my business plan is finally taking shape.",
    "translation": "사업 계획이 드디어 구체화되는 것 같아요."
  },
  "i feel like starting a journal to keep track of my ideas": {
    "name": "keep track of / to-infinitive",
    "type": "문장별 학습 해설",
    "meaning": "keep track of는 계속 기록하거나 확인해 놓치지 않는다는 뜻이다. to keep은 일기를 시작하려는 목적을 나타낸다.",
    "example": "Keep track of the questions that come up during practice.",
    "translation": "연습 중에 떠오르는 질문을 기록해 두세요."
  },
  "i feel like i can now handle conversations without translating everything": {
    "name": "handle / without + gerund",
    "type": "문장별 학습 해설",
    "meaning": "handle은 대화를 감당하고 능숙하게 이어 간다는 뜻이다. without 뒤의 translating은 모든 말을 번역하는 과정 없이 대화함을 나타낸다.",
    "example": "I answered the question without checking my dictionary.",
    "translation": "사전을 확인하지 않고 질문에 답했어요."
  },
  "i feel like visiting the town where my parents grew up": {
    "name": "where / grow up",
    "type": "문장별 학습 해설",
    "meaning": "where my parents grew up은 town을 꾸미는 관계절이다. grow up은 어린 시절을 보내며 성장한다는 뜻이다.",
    "example": "I'd love to see the neighborhood where my grandmother grew up.",
    "translation": "할머니가 자라신 동네를 보고 싶어요."
  },
  "i feel like my priorities have changed since becoming a parent": {
    "name": "since + gerund / priorities",
    "type": "문장별 학습 해설",
    "meaning": "since becoming a parent는 부모가 된 시점 이후를 나타낸다. have changed는 그 이후 달라진 우선순위가 현재에도 이어짐을 표현한다.",
    "example": "My schedule has changed since starting my new job.",
    "translation": "새 직장에 다니기 시작한 이후 일정이 달라졌어요."
  },
  "the more i travel alone, the stronger my confidence becomes": {
    "name": "the comparative ... the comparative",
    "type": "문장별 학습 해설",
    "meaning": "the more와 the stronger는 두 변화가 함께 진행됨을 나타낸다. confidence becomes stronger는 자신감이 더 강해진다는 뜻이다.",
    "example": "The more I solve problems on my own, the more confident I become.",
    "translation": "혼자 문제를 해결할수록 자신감이 생겨요."
  },
  "the more i understand my limits, the better i can plan for the future": {
    "name": "understand one's limits / plan for",
    "type": "문장별 학습 해설",
    "meaning": "limits는 자신이 감당할 수 있는 범위나 한계다. the better는 plan을 수식하며 계획을 더 잘 세울 수 있다는 뜻이다.",
    "example": "Understanding my limits helps me set realistic deadlines.",
    "translation": "제 한계를 이해하면 현실적인 마감일을 정하는 데 도움이 돼요."
  },
  "the more i invest in friendships, the less lonely i feel during difficult times": {
    "name": "invest in friendships / less lonely",
    "type": "문장별 학습 해설",
    "meaning": "invest in은 돈뿐 아니라 시간과 노력을 들인다는 비유적 의미로 쓰인다. less lonely는 어려운 시기에 외로움이 줄어든다는 뜻이다.",
    "example": "I want to invest more time in the people I care about.",
    "translation": "소중한 사람들에게 더 많은 시간을 쓰고 싶어요."
  },
  "the more i focus on small improvements, the less overwhelming my goals seem": {
    "name": "focus on / overwhelming / seem",
    "type": "문장별 학습 해설",
    "meaning": "focus on은 집중 대상을 나타낸다. overwhelming은 감당하기 벅찬 느낌을 주는 상태이고 seem 뒤의 형용사는 목표가 그렇게 느껴짐을 설명한다.",
    "example": "Breaking a project into steps makes it seem less overwhelming.",
    "translation": "프로젝트를 단계별로 나누면 덜 벅차게 느껴져요."
  },
  "the more i track my spending, the clearer my savings goals become": {
    "name": "track spending / savings goals",
    "type": "문장별 학습 해설",
    "meaning": "track은 지출 내역을 지속적으로 기록하고 파악한다는 뜻이다. clearer는 저축 목표가 더 명확해지는 변화를 나타낸다.",
    "example": "Tracking small expenses helps me understand my monthly budget.",
    "translation": "소액 지출을 기록하면 월간 예산을 이해하는 데 도움이 돼요."
  },
  "the more i speak english at work, the less i worry about making mistakes": {
    "name": "worry about + gerund",
    "type": "문장별 학습 해설",
    "meaning": "worry about 뒤에는 걱정하는 대상이 오며 making mistakes는 실수하는 행동이다. the less는 걱정의 정도가 줄어드는 것을 나타낸다.",
    "example": "I no longer worry as much about asking questions in English.",
    "translation": "영어로 질문하는 것을 예전만큼 걱정하지 않아요."
  },
  "would it be possible to check my suitcase through to the final destination": {
    "name": "check through / would it be possible",
    "type": "문장별 학습 해설",
    "meaning": "check baggage through는 환승 중 다시 부치지 않고 최종 목적지까지 수하물을 연결해 부친다는 뜻이다. 가능 여부를 정중히 묻는 표현이다.",
    "example": "Can you check this bag through to Denver?",
    "translation": "이 가방을 덴버까지 연결해 부칠 수 있나요?"
  },
  "would it be possible to sit somewhere away from the boarding announcements": {
    "name": "somewhere away from / boarding announcement",
    "type": "문장별 학습 해설",
    "meaning": "somewhere 뒤의 away from은 원하는 장소의 조건을 설명한다. boarding announcement는 탑승 안내 방송이다.",
    "example": "Is there a seat somewhere away from the main walkway?",
    "translation": "주 통로에서 떨어진 곳에 좌석이 있나요?"
  },
  "would it be possible to print both boarding passes on one sheet": {
    "name": "both / on one sheet",
    "type": "문장별 학습 해설",
    "meaning": "both는 탑승권 두 장 모두를 가리킨다. on one sheet는 한 장의 종이에 인쇄한다는 뜻으로 on을 쓴다.",
    "example": "Could you print the receipt and confirmation on one sheet?",
    "translation": "영수증과 확인서를 한 장에 인쇄해 주시겠어요?"
  },
  "would it be possible to change terminals without going through security again": {
    "name": "go through security / without",
    "type": "문장별 학습 해설",
    "meaning": "go through security는 공항 보안검색을 통과한다는 표현이다. without going through는 그 절차를 다시 거치지 않는 조건을 나타낸다.",
    "example": "Do I need to go through security before reaching the connecting gate?",
    "translation": "환승 탑승구로 가기 전에 보안검색을 받아야 하나요?"
  },
  "would it be possible to have a wheelchair meet us at the aircraft door": {
    "name": "have + object + verb / aircraft door",
    "type": "문장별 학습 해설",
    "meaning": "have a wheelchair meet us는 휠체어 지원이 도착 지점에서 대기하도록 준비해 달라는 뜻이다. 실제로는 휠체어와 지원 직원의 배치를 가리킨다.",
    "example": "Could you arrange for wheelchair assistance at the gate?",
    "translation": "탑승구에서 휠체어 지원을 받을 수 있도록 준비해 주시겠어요?"
  },
  "would it be possible to pay for the airport train with cash": {
    "name": "pay for / with cash",
    "type": "문장별 학습 해설",
    "meaning": "pay for 뒤에는 비용을 지불하는 서비스나 물건이 오며 with cash는 현금이라는 지불 수단을 나타낸다.",
    "example": "Can I pay for the shuttle with a debit card?",
    "translation": "셔틀 요금을 체크카드로 결제할 수 있나요?"
  },
  "can i get a copy of the radiology report": {
    "name": "a copy of / radiology report",
    "type": "문장별 학습 해설",
    "meaning": "a copy of는 문서의 사본을 뜻한다. radiology report는 영상검사 결과를 기록한 판독 보고서다.",
    "example": "Could I get a copy of the ultrasound report?",
    "translation": "초음파 판독 보고서 사본을 받을 수 있을까요?"
  },
  "could you explain which entrance leads to outpatient registration": {
    "name": "lead to / indirect question",
    "type": "문장별 학습 해설",
    "meaning": "lead to는 통로가 특정 장소로 이어진다는 뜻이다. which entrance가 간접의문문의 주어이므로 leads가 뒤따른다. outpatient registration은 외래 접수처다.",
    "example": "Which hallway leads to the imaging department?",
    "translation": "어느 복도가 영상의학과로 이어지나요?"
  },
  "could you explain the difference between these two appointment types": {
    "name": "difference between A and B",
    "type": "문장별 학습 해설",
    "meaning": "between은 두 예약 유형 사이의 차이를 비교할 때 사용한다. appointment type은 진료 예약의 종류를 뜻한다.",
    "example": "Could you explain the difference between a consultation and a follow-up visit?",
    "translation": "상담 진료와 후속 진료의 차이를 설명해 주시겠어요?"
  },
  "could you give me a written copy of the follow-up instructions": {
    "name": "give + indirect object + direct object",
    "type": "문장별 학습 해설",
    "meaning": "give me a written copy는 나에게 서면 사본을 달라는 4형식 요청이다. follow-up instructions는 진료 이후 지켜야 할 안내사항이다.",
    "example": "Please give me a written copy of the discharge instructions.",
    "translation": "퇴원 안내문을 서면으로 주세요."
  },
  "is there any swelling around the injection site": {
    "name": "any + uncountable noun / injection site",
    "type": "문장별 학습 해설",
    "meaning": "swelling은 부어오른 상태를 나타내는 불가산명사로 any와 함께 여부를 묻는다. injection site는 주사를 맞은 부위다.",
    "example": "Is there any redness around the bandage?",
    "translation": "붕대 주변에 붉게 변한 부분이 있나요?"
  },
  "do you happen to know whether this clinic accepts walk-ins": {
    "name": "happen to know / walk-ins",
    "type": "문장별 학습 해설",
    "meaning": "happen to know는 혹시 알고 있는지 완곡하게 묻는다. whether는 가능 여부를 연결하며 walk-ins는 예약 없이 방문하는 환자를 뜻한다.",
    "example": "Do you happen to know whether the lab is open on Saturdays?",
    "translation": "혹시 검사실이 토요일에도 운영되는지 아시나요?"
  },
  "i'd rather talk things through than go to bed upset": {
    "name": "talk things through / go to bed upset",
    "type": "문장별 학습 해설",
    "meaning": "talk through는 문제를 충분히 논의해 이해하거나 해결한다는 뜻이다. would rather A than B는 B보다 A를 선호하는 표현이며 upset은 잠자리에 들 때의 감정 상태다.",
    "example": "I'd rather discuss the problem now than spend all night worrying.",
    "translation": "밤새 걱정하기보다 지금 문제를 이야기하고 싶어."
  },
  "we talked through our different expectations about money": {
    "name": "talk through / expectations about",
    "type": "문장별 학습 해설",
    "meaning": "talk through는 차이점을 차근차근 이야기하며 검토한다는 뜻이다. expectations about money는 돈을 어떻게 관리해야 한다고 생각하는지에 대한 기대나 기준이다.",
    "example": "We talked through our expectations for sharing expenses.",
    "translation": "비용을 나누는 방식에 대한 서로의 생각을 충분히 이야기했어."
  },
  "let's talk this through when we're both calmer": {
    "name": "talk this through / comparative",
    "type": "문장별 학습 해설",
    "meaning": "talk this through에서 대명사 this는 talk와 through 사이에 둔다. calmer는 지금보다 더 차분한 상태를 뜻한다.",
    "example": "Let's talk it through after we've had some rest.",
    "translation": "조금 쉰 뒤에 차근차근 이야기하자."
  },
  "i want to talk through why your comment hurt me": {
    "name": "talk through + wh-clause / hurt",
    "type": "문장별 학습 해설",
    "meaning": "why your comment hurt me는 상처를 받은 이유를 설명하는 간접의문절이다. hurt는 여기서 마음에 상처를 주었다는 과거동사다.",
    "example": "Can we talk through why I felt left out?",
    "translation": "내가 왜 소외감을 느꼈는지 이야기해 볼 수 있을까?"
  },
  "we need to talk through how to handle visits from our families": {
    "name": "how to + verb / handle visits",
    "type": "문장별 학습 해설",
    "meaning": "how to handle은 어떻게 처리하거나 조율할지라는 뜻이다. visits from our families는 양가 가족이 찾아오는 일을 가리킨다.",
    "example": "Let's talk through how to divide the holiday visits.",
    "translation": "명절에 양가를 어떻게 방문할지 차근차근 이야기하자."
  },
  "i appreciate you taking the time to talk it through": {
    "name": "appreciate + gerund / take the time",
    "type": "문장별 학습 해설",
    "meaning": "appreciate 뒤의 you taking은 상대가 시간을 내 준 행동에 감사한다는 뜻이다. take the time to는 일부러 시간을 마련해 무엇을 한다는 표현이다.",
    "example": "I appreciate you taking the time to listen without interrupting.",
    "translation": "끼어들지 않고 시간을 내서 들어 줘서 고마워."
  },
  "fold the toasted nuts into the cookie dough at the end": {
    "name": "fold A into B / toasted",
    "type": "문장별 학습 해설",
    "meaning": "fold는 베이킹에서 재료를 주걱 등으로 부드럽게 접듯 섞는 조리 동작이다. toasted nuts는 구운 견과류이며 at the end는 마지막 단계에서라는 뜻이다.",
    "example": "Fold the chopped walnuts into the muffin batter.",
    "translation": "잘게 썬 호두를 머핀 반죽에 살살 섞어 넣으세요."
  },
  "gently fold the whipped cream into the chocolate mixture": {
    "name": "gently / whipped cream",
    "type": "문장별 학습 해설",
    "meaning": "gently는 세게 저어 공기를 빼지 않도록 부드럽게 섞으라는 뜻이다. whipped cream은 거품을 올린 생크림이다.",
    "example": "Gently fold the egg whites into the cooled custard.",
    "translation": "거품 낸 흰자를 식힌 커스터드에 부드럽게 섞어 넣으세요."
  },
  "i fold the dry ingredients into the wet mixture in two batches": {
    "name": "dry ingredients / in two batches",
    "type": "문장별 학습 해설",
    "meaning": "dry ingredients는 밀가루처럼 마른 재료, wet mixture는 액체 성분이 들어간 혼합물이다. in two batches는 두 번에 나누어 처리한다는 뜻이다.",
    "example": "Add the flour in three batches to avoid lumps.",
    "translation": "덩어리가 생기지 않도록 밀가루를 세 번에 나누어 넣으세요."
  },
  "would you mind folding the berries into the batter for me": {
    "name": "would you mind + gerund / batter",
    "type": "문장별 학습 해설",
    "meaning": "Would you mind 뒤에 동명사를 써서 상대에게 행동을 정중하게 부탁한다. batter는 보통 흐르거나 떠서 부을 수 있는 반죽이다.",
    "example": "Would you mind greasing the cake pan for me?",
    "translation": "케이크 틀에 기름을 발라 주시겠어요?"
  },
  "fold a little of the meringue into the heavier mixture first": {
    "name": "a little of / meringue",
    "type": "문장별 학습 해설",
    "meaning": "a little of는 전체 재료 중 소량을 가리킨다. meringue는 거품 낸 달걀흰자와 설탕을 주재료로 하는 혼합물로, 일부를 먼저 섞으면 묵직한 반죽을 가볍게 만들 수 있다.",
    "example": "Mix a small portion of the foam into the thick batter first.",
    "translation": "거품의 일부를 먼저 걸쭉한 반죽에 섞으세요."
  },
  "i forgot to fold the chocolate chips into the dough before chilling it": {
    "name": "forget to / before + gerund",
    "type": "문장별 학습 해설",
    "meaning": "forgot to fold는 해야 했던 동작을 하지 않았다는 뜻이다. before chilling it에서 it은 dough를 가리키며 chill은 냉장 등으로 차게 하는 동작이다.",
    "example": "I forgot to cover the dough before refrigerating it.",
    "translation": "반죽을 냉장고에 넣기 전에 덮는 것을 잊었어요."
  },
  "the last thing i need is a team argument during the final round": {
    "name": "the last thing I need / during",
    "type": "문장별 학습 해설",
    "meaning": "the last thing I need는 지금 가장 원치 않는 일을 강조하는 관용적 구조다. during 뒤에는 일이 벌어지는 기간이나 사건이 온다.",
    "example": "The last thing we need is a disconnect during overtime.",
    "translation": "연장전 도중 연결이 끊기는 것만은 피하고 싶어."
  },
  "it is essential that every player understand the scoring rules before the tournament": {
    "name": "essential that / mandative subjunctive",
    "type": "문장별 학습 해설",
    "meaning": "It is essential that는 반드시 필요한 조건을 말한다. 미국식 영어의 요구·필요 가정법에서는 every player가 단수여도 understand 원형을 쓴다.",
    "example": "It is essential that each teammate know the match format.",
    "translation": "팀원 모두가 경기 방식을 아는 것이 필수적이야."
  },
  "let's stagger our cooldowns so someone always has a defensive ability available": {
    "name": "stagger cooldowns / so",
    "type": "문장별 학습 해설",
    "meaning": "cooldown은 스킬을 사용한 뒤 다시 쓸 수 있을 때까지의 대기 시간이다. stagger는 사용 시점을 분산해 대기 시간이 겹치지 않게 한다는 뜻이며 so는 의도한 결과를 연결한다.",
    "example": "Let's stagger our shields so the team always has protection.",
    "translation": "팀이 항상 보호받을 수 있도록 보호막 스킬 사용 시점을 나누자."
  },
  "my rescue ability is on cooldown, so stay close to the other teammate": {
    "name": "on cooldown / stay close to",
    "type": "문장별 학습 해설",
    "meaning": "on cooldown은 아직 재사용할 수 없는 상태다. stay close to는 특정 팀원 가까이 머무르라는 뜻이며 so 뒤에는 그 상태에 따른 지시가 이어진다.",
    "example": "My healing ability is on cooldown, so take cover for a moment.",
    "translation": "회복 스킬이 재사용 대기 중이니까 잠깐 엄폐해."
  },
  "we lost track of the boss's cooldown during the last phase": {
    "name": "lose track of / phase",
    "type": "문장별 학습 해설",
    "meaning": "lose track of는 계속 파악하던 정보를 놓친다는 뜻이다. boss's cooldown은 보스의 특정 스킬 재사용 대기 시간이고 phase는 전투의 구간이나 단계다.",
    "example": "I lost track of the timer during the transition.",
    "translation": "전환 구간에서 타이머를 놓쳤어."
  },
  "the checkpoint didn't save our progress after the host disconnected": {
    "name": "checkpoint / disconnect",
    "type": "문장별 학습 해설",
    "meaning": "checkpoint는 게임 진행 상태를 저장하거나 재시작할 수 있는 지점이다. host는 세션을 주관하는 플레이어 또는 시스템이며 disconnected는 연결이 끊겼음을 나타낸다.",
    "example": "Our progress was restored after we rejoined the session.",
    "translation": "세션에 다시 참가한 뒤 진행 상황이 복구됐어."
  },
  "the registration marks are slightly out of alignment": {
    "name": "registration marks / out of alignment",
    "type": "문장별 학습 해설",
    "meaning": "registration marks는 여러 인쇄 색상이나 공정의 위치를 맞추기 위한 정합 표시다. out of alignment는 기준 위치에서 어긋난 상태를 뜻한다.",
    "example": "The cyan and black marks are out of alignment.",
    "translation": "시안과 검정의 정합 표시가 어긋나 있습니다."
  },
  "the registration marks are drifting toward the edge of the sheet": {
    "name": "drift toward / sheet",
    "type": "문장별 학습 해설",
    "meaning": "drift는 위치가 서서히 벗어나는 현상이다. toward는 용지 가장자리 방향으로 이동한다는 뜻이다. 현재진행형은 작업 중 변화가 진행 중임을 나타낸다.",
    "example": "The printed image is drifting toward the trailing edge.",
    "translation": "인쇄 이미지가 용지의 후단 쪽으로 서서히 밀리고 있습니다."
  },
  "let me know if the registration marks disappear after trimming": {
    "name": "let me know if / trimming",
    "type": "문장별 학습 해설",
    "meaning": "let me know if는 특정 상황이 발생하면 알려 달라는 표현이다. trimming은 최종 크기에 맞게 가장자리를 잘라내는 재단 공정이다.",
    "example": "Let me know if the crop marks remain on the finished sheet.",
    "translation": "완성 용지에 재단 표시가 남으면 알려 주세요."
  },
  "we use registration marks to check the alignment of the color plates": {
    "name": "use A to B / color plates",
    "type": "문장별 학습 해설",
    "meaning": "use A to B는 A를 이용해 B를 한다는 목적 구조다. color plates는 색상별 인쇄판이며 alignment는 각각의 위치가 정확히 맞는 상태다.",
    "example": "Use the test sheet to check the position of each color plate.",
    "translation": "시험 인쇄지를 이용해 색상별 인쇄판의 위치를 확인하세요."
  },
  "the camera failed to recognize the registration marks on the glossy stock": {
    "name": "fail to / glossy stock",
    "type": "문장별 학습 해설",
    "meaning": "fail to recognize는 인식하는 데 실패했다는 뜻이다. stock은 인쇄에 사용하는 용지 등의 원자재이며 glossy는 표면에 광택이 있는 상태를 가리킨다.",
    "example": "The sensor failed to detect the mark on the reflective material.",
    "translation": "센서가 반사 재료 위의 표시를 감지하지 못했습니다."
  },
  "could we move the registration marks outside the finished artwork": {
    "name": "move A outside B / finished artwork",
    "type": "문장별 학습 해설",
    "meaning": "outside는 완성 이미지의 영역 바깥을 나타낸다. finished artwork는 인쇄·재단 후 남아야 할 최종 디자인 영역이며 could we는 변경을 제안하는 완곡한 질문이다.",
    "example": "Could we place the crop marks outside the bleed area?",
    "translation": "재단 표시를 도련 영역 밖에 배치할 수 있을까요?"
  }
};
 for(const [key,note] of Object.entries(notes)) if(!target[key]) target[key]=note;
})();

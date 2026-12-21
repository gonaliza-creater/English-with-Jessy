// Context-specific notes from missingDirect audit at bc3f0d81668167f78fa2fce85595abea19ac211c.
(function(){
const target=window.jessyGrammarExtra=window.jessyGrammarExtra||{};
const notes={
  "how much does the raw material cost per square meter": {
    "name": "cost per + 단위",
    "type": "문장별 학습 해설",
    "meaning": "cost는 비용이 들다라는 동사이고 per square meter는 제곱미터당이라는 단가 기준이다. 물량 전체의 가격과 구분한다.",
    "example": "How much does the adhesive cost per kilogram?",
    "translation": "접착제는 킬로그램당 얼마인가요?"
  },
  "we need to allocate overhead costs accurately": {
    "name": "allocate overhead costs",
    "type": "문장별 학습 해설",
    "meaning": "직접 추적하기 어려운 간접비를 제품이나 부서에 합리적으로 배부한다는 뜻이다. allocate A to B로 배부 대상을 나타낼 수 있다.",
    "example": "We allocate factory overhead to each product line.",
    "translation": "공장 간접비를 각 제품군에 배부합니다."
  },
  "we need to distinguish variable expenses from fixed manufacturing costs": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "A와 B를 구별하다. variable expenses는 생산량 등에 따라 변하는 비용, fixed manufacturing costs는 일정 범위에서 고정되는 제조비다.",
    "example": "Distinguish freight charges from storage fees.",
    "translation": "운송료와 보관료를 구분하세요."
  },
  "can we trace the additional cost to a specific production order": {
    "name": "trace A to B",
    "type": "문장별 학습 해설",
    "meaning": "추가 비용의 발생 원인을 특정 생산 지시서까지 추적할 수 있는지 묻는다. to는 추적하여 도달하는 대상을 나타낸다.",
    "example": "We traced the extra labor cost to an urgent order.",
    "translation": "추가 인건비가 긴급 주문에서 발생한 것을 확인했습니다."
  },
  "we should review the variance between budgeted and actual labor costs": {
    "name": "variance between A and B",
    "type": "문장별 학습 해설",
    "meaning": "variance는 원가관리에서 기준 금액과 실제 금액 간의 차이를 뜻한다. budgeted는 예산에 반영된, actual은 실제의 뜻이다.",
    "example": "The report explains the variance between planned and actual material usage.",
    "translation": "보고서는 계획 소재 사용량과 실제 사용량의 차이를 설명합니다."
  },
  "we should allocate setup costs across the actual production volume": {
    "name": "allocate A across B",
    "type": "문장별 학습 해설",
    "meaning": "셋업 비용을 실제 생산량 전체에 걸쳐 배분한다는 뜻이다. across는 배분 범위를 나타낸다.",
    "example": "Spread the inspection cost across the units produced.",
    "translation": "검사비를 생산된 제품 수량에 배분하세요."
  },
  "let's separate recoverable scrap from material that must be discarded": {
    "name": "recoverable scrap / must be discarded",
    "type": "문장별 학습 해설",
    "meaning": "recoverable scrap은 회수하여 재사용하거나 가치를 회수할 수 있는 폐자재다. must be discarded는 반드시 폐기되어야 한다는 수동태다.",
    "example": "Keep recyclable trim separate from contaminated waste.",
    "translation": "재활용 가능한 가장자리 절단 잔재를 오염 폐기물과 분리하세요."
  },
  "could you reconcile the standard cost with last month's actual cost": {
    "name": "reconcile A with B",
    "type": "문장별 학습 해설",
    "meaning": "표준원가와 지난달 실제원가를 대조하여 차이의 원인을 확인한다는 회계 표현이다.",
    "example": "We reconciled the inventory records with the physical count.",
    "translation": "재고 장부와 실사 수량을 대조했습니다."
  },
  "can we identify which cost increases are temporary and which are structural": {
    "name": "which + 명사 / structural",
    "type": "문장별 학습 해설",
    "meaning": "which로 시작하는 두 간접의문절이 identify의 목적어다. structural은 일시적이지 않고 비용 구조 자체에 관련된다는 뜻이다.",
    "example": "Let's identify which delays are seasonal and which are recurring.",
    "translation": "어떤 지연이 계절적이고 어떤 지연이 반복적으로 발생하는지 파악합시다."
  },
  "let's isolate the purchase price variance from the usage variance": {
    "name": "purchase price variance / usage variance",
    "type": "문장별 학습 해설",
    "meaning": "구매 단가 차이와 사용량 차이를 분리하여 분석한다는 원가관리 표현이다. isolate A from B는 두 요인을 따로 떼어 살펴본다는 뜻이다.",
    "example": "We isolated the effect of exchange rates from the material usage variance.",
    "translation": "환율의 영향을 소재 사용량 차이와 분리하여 분석했습니다."
  },
  "i want to speak up instead of staying silent this time": {
    "name": "speak up / instead of -ing",
    "type": "문장별 학습 해설",
    "meaning": "speak up은 자신의 의견을 소리 내어 표현하다. instead of 뒤의 동명사 staying은 하지 않으려는 대안 행동이다.",
    "example": "I decided to speak up instead of keeping my concerns to myself.",
    "translation": "걱정을 혼자 간직하는 대신 의견을 말하기로 했어요."
  },
  "i'm learning to stand by my decisions": {
    "name": "stand by one's decisions",
    "type": "문장별 학습 해설",
    "meaning": "stand by는 이 문맥에서 자신의 결정을 지지하고 쉽게 번복하지 않는다는 뜻이다. 기다리다라는 의미와 구별한다.",
    "example": "She stood by her decision even after receiving criticism.",
    "translation": "그녀는 비판을 받고도 자신의 결정을 고수했어요."
  },
  "i don't have to wait until i feel completely ready": {
    "name": "don't have to / until",
    "type": "문장별 학습 해설",
    "meaning": "don't have to는 의무나 필요가 없다는 뜻으로 금지를 뜻하는 must not과 다르다. until절은 기다리는 시간의 끝을 나타낸다.",
    "example": "You don't have to wait until you have all the answers.",
    "translation": "모든 답을 알 때까지 기다릴 필요는 없어요."
  },
  "i'm learning to stand up for myself": {
    "name": "stand up for oneself",
    "type": "문장별 학습 해설",
    "meaning": "부당한 대우를 받거나 의견이 무시될 때 자기 권리와 입장을 지킨다는 구동사다.",
    "example": "I stood up for myself when the criticism became unfair.",
    "translation": "비판이 부당해졌을 때 제 입장을 지켰어요."
  },
  "i'd rather face the truth than keep avoiding it": {
    "name": "would rather A than B",
    "type": "문장별 학습 해설",
    "meaning": "두 행동 중 A를 더 선호한다는 구조다. face와 keep은 모두 동사원형이며 keep avoiding은 계속 회피한다는 뜻이다.",
    "example": "I'd rather hear the bad news now than keep guessing.",
    "translation": "계속 추측하기보다 지금 나쁜 소식을 듣는 편이 낫겠어요."
  },
  "i want to do what feels right, not just what's easy": {
    "name": "what + 동사 / not just",
    "type": "문장별 학습 해설",
    "meaning": "what feels right는 옳다고 느껴지는 일을 의미하는 명사절이다. not just는 쉬운 일만 선택하지 않겠다는 대조를 만든다.",
    "example": "Choose what matters to you, not just what impresses people.",
    "translation": "다른 사람에게 인상적인 것뿐 아니라 자신에게 중요한 것을 선택하세요."
  },
  "i can admit that i was wrong without losing my self-respect": {
    "name": "admit that / without -ing",
    "type": "문장별 학습 해설",
    "meaning": "admit은 사실을 인정하다라는 뜻이고 without losing은 자존감을 잃지 않으면서라는 부대 상황을 나타낸다.",
    "example": "I can accept criticism without doubting my worth.",
    "translation": "자신의 가치를 의심하지 않고도 비판을 받아들일 수 있어요."
  },
  "i don't know how they'll react, but i owe them the truth": {
    "name": "owe someone something",
    "type": "문장별 학습 해설",
    "meaning": "owe는 여기서 돈이 아니라 진실을 말해 줄 도덕적 책임을 뜻한다. them은 상대방, the truth는 제공해야 할 내용이다.",
    "example": "I owe you an explanation for what happened.",
    "translation": "무슨 일이 있었는지 당신에게 설명할 책임이 있어요."
  },
  "i can admit that i'm afraid without letting fear make the decision": {
    "name": "let + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "letting fear make는 두려움이 결정을 내리도록 내버려 둔다는 비유다. let 뒤 목적어 다음에는 to 없는 동사원형이 온다.",
    "example": "Don't let embarrassment stop you from asking questions.",
    "translation": "부끄러움 때문에 질문을 포기하지 마세요."
  },
  "i can take responsibility without pretending i know everything": {
    "name": "take responsibility / pretend",
    "type": "문장별 학습 해설",
    "meaning": "take responsibility는 자신의 행동에 책임을 지다. pretending I know everything은 모든 것을 아는 척하는 행동을 가리킨다.",
    "example": "I can own my mistake without making excuses.",
    "translation": "변명하지 않고 제 실수를 인정할 수 있어요."
  },
  "let's make time for each other tonight": {
    "name": "make time for / each other",
    "type": "문장별 학습 해설",
    "meaning": "바쁜 일정에도 서로를 위해 의도적으로 시간을 마련하자는 뜻이다. each other는 상호 관계를 나타낸다.",
    "example": "Let's make time for a walk after dinner.",
    "translation": "저녁 식사 후 함께 산책할 시간을 내자."
  },
  "could we share the household chores more evenly": {
    "name": "household chores / more evenly",
    "type": "문장별 학습 해설",
    "meaning": "household chores는 청소와 설거지 같은 집안일이다. 비교급 부사 more evenly는 지금보다 공평하게 나누자는 의미다.",
    "example": "Let's divide the weekly cleaning tasks more fairly.",
    "translation": "매주 청소할 일을 좀 더 공평하게 나누자."
  },
  "i'll take care of the dishes tonight": {
    "name": "take care of the dishes",
    "type": "문장별 학습 해설",
    "meaning": "take care of는 일을 맡아 처리하다라는 뜻이다. the dishes는 이 문맥에서 식기 자체보다는 설거지 일을 가리킨다.",
    "example": "I'll take care of the laundry while you rest.",
    "translation": "네가 쉬는 동안 빨래는 내가 할게."
  },
  "we should discuss this purchase before deciding": {
    "name": "before + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "before deciding은 구매를 결정하기 전에라는 뜻이며, discuss는 목적어를 바로 받으므로 discuss about이라고 하지 않는다.",
    "example": "Let's discuss the schedule before booking anything.",
    "translation": "뭔가를 예약하기 전에 일정을 의논하자."
  },
  "how can i support you better": {
    "name": "support / better",
    "type": "문장별 학습 해설",
    "meaning": "support는 경제적 지원뿐 아니라 정서적 도움이나 실질적 도움도 뜻한다. better는 현재보다 더 잘이라는 부사 비교급이다.",
    "example": "Tell me how I can make your mornings easier.",
    "translation": "네 아침 시간을 좀 더 편하게 해 줄 방법을 알려 줘."
  },
  "let's put our phones away during dinner": {
    "name": "put away / during",
    "type": "문장별 학습 해설",
    "meaning": "put away는 사용하지 않도록 물건을 치우다. during 뒤에는 식사 같은 기간이나 사건을 나타내는 명사가 온다.",
    "example": "Could we put our tablets away during family time?",
    "translation": "가족과 함께하는 시간에는 태블릿을 치울까?"
  },
  "i don't want us to argue in front of the children": {
    "name": "want + 목적어 + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "want us to argue를 부정하여 우리가 다투는 것을 원하지 않는다는 뜻이다. in front of는 아이들이 보는 앞에서라는 의미다.",
    "example": "I don't want us to discuss money in front of our guests.",
    "translation": "손님들 앞에서 우리가 돈 문제를 이야기하지 않았으면 해."
  },
  "can we discuss this when we're both calmer": {
    "name": "when절 / both calmer",
    "type": "문장별 학습 해설",
    "meaning": "when절은 두 사람이 더 차분해졌을 때라는 대화 시점을 제시한다. both는 두 사람 모두라는 뜻이다.",
    "example": "Let's talk when we've both had some rest.",
    "translation": "우리 둘 다 조금 쉬고 나서 이야기하자."
  },
  "let's find a solution that works for both of us": {
    "name": "work for someone",
    "type": "문장별 학습 해설",
    "meaning": "works for는 여기서 누군가에게 적합하거나 실질적으로 도움이 된다는 뜻이다. that절은 solution을 수식한다.",
    "example": "We need a schedule that works for the whole family.",
    "translation": "온 가족에게 맞는 일정이 필요해."
  },
  "i'd like us to spend more quality time together": {
    "name": "I'd like + 목적어 + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "us to spend는 함께 시간을 보내고 싶다는 바람을 나타낸다. quality time은 집중하며 의미 있게 보내는 시간이다.",
    "example": "I'd like us to have breakfast together more often.",
    "translation": "우리 함께 아침을 더 자주 먹었으면 좋겠어."
  },
  "does this route run on a reduced schedule on sundays": {
    "name": "run on a reduced schedule",
    "type": "문장별 학습 해설",
    "meaning": "교통편이 평소보다 줄어든 운행 일정으로 운행된다는 뜻이다. on Sundays는 매주 일요일을 나타낸다.",
    "example": "The ferry runs on a reduced schedule in winter.",
    "translation": "겨울에는 여객선 운항 횟수가 줄어듭니다."
  },
  "can i pay with a contactless credit card when i board": {
    "name": "contactless / board",
    "type": "문장별 학습 해설",
    "meaning": "contactless는 단말기에 카드를 가까이 대는 비접촉 방식이다. board는 버스나 기차 등에 탑승하다라는 동사다.",
    "example": "Tap your card on the reader as you board.",
    "translation": "탑승할 때 카드 단말기에 카드를 대세요."
  },
  "do i need to request a stop before we get there": {
    "name": "request a stop",
    "type": "문장별 학습 해설",
    "meaning": "승객이 하차할 정류장에 미리 정차를 요청한다는 뜻이다. before we get there는 그곳에 도착하기 전을 나타낸다.",
    "example": "Press the stop button before your bus reaches the intersection.",
    "translation": "버스가 교차로에 도착하기 전에 하차 버튼을 누르세요."
  },
  "is the downtown stop before or after the river crossing": {
    "name": "before or after / river crossing",
    "type": "문장별 학습 해설",
    "meaning": "before or after는 이동 경로의 앞뒤 순서를 확인하는 표현이다. river crossing은 강을 건너는 구간을 가리킨다.",
    "example": "Is the museum stop before or after the tunnel?",
    "translation": "박물관 정류장은 터널을 지나기 전인가요, 후인가요?"
  },
  "could you lower the ramp so i can board with my walker": {
    "name": "lower the ramp / so I can",
    "type": "문장별 학습 해설",
    "meaning": "lower는 높이를 낮추다. walker는 이 문맥에서 보행 보조기이며 so I can은 경사로를 내려 달라는 목적을 설명한다.",
    "example": "Could you open the wider door so my wheelchair can fit?",
    "translation": "제 휠체어가 들어갈 수 있도록 더 넓은 문을 열어 주시겠어요?"
  },
  "is the last bus still running after the concert ends": {
    "name": "still running / after절",
    "type": "문장별 학습 해설",
    "meaning": "running은 버스가 운행 중이라는 뜻이다. after the concert ends는 공연 종료 후에도 운행하는지 확인한다.",
    "example": "Will the subway still be running when the game finishes?",
    "translation": "경기가 끝날 때도 지하철이 운행하나요?"
  },
  "does this route run in both directions from this stop": {
    "name": "in both directions",
    "type": "문장별 학습 해설",
    "meaning": "양방향으로 운행하는지 묻는 표현이다. from this stop은 탑승 기준 정류장을 나타낸다.",
    "example": "Trains run in both directions from this platform at certain times.",
    "translation": "특정 시간에는 이 승강장에서 양방향 열차가 운행됩니다."
  },
  "do i need to flag the driver down at this stop": {
    "name": "flag someone down",
    "type": "문장별 학습 해설",
    "meaning": "손을 흔드는 등의 신호로 운전자에게 정차를 요청하는 구동사다. 모든 정류장이 이런 방식을 사용하는 것은 아니다.",
    "example": "I flagged down a taxi outside the station.",
    "translation": "역 밖에서 손을 들어 택시를 세웠어요."
  },
  "is there a rack for bicycles on the front of the bus": {
    "name": "rack for / on the front of",
    "type": "문장별 학습 해설",
    "meaning": "rack은 자전거를 고정하여 운반하는 거치대이며 on the front of는 버스 앞쪽 외부 위치를 나타낸다.",
    "example": "Is there a rack for skis on the shuttle?",
    "translation": "셔틀에 스키 거치대가 있나요?"
  },
  "can i use the same ticket for the connecting bus": {
    "name": "connecting bus",
    "type": "문장별 학습 해설",
    "meaning": "다음 구간으로 환승하는 버스를 말한다. the same ticket은 기존 승차권을 재사용할 수 있는지 묻는 표현이다.",
    "example": "Does my pass cover the connecting train?",
    "translation": "제 교통 패스로 환승 열차도 이용할 수 있나요?"
  },
  "can i substitute butter for oil": {
    "name": "substitute A for B",
    "type": "문장별 학습 해설",
    "meaning": "B 대신 A를 사용한다는 구조이므로 이 문장은 기름 대신 버터를 써도 되는지 묻는다. 전치사 방향에 주의한다.",
    "example": "Can I substitute plain yogurt for sour cream?",
    "translation": "사워크림 대신 플레인 요거트를 써도 되나요?"
  },
  "fold the flour into the batter gently": {
    "name": "fold A into B",
    "type": "문장별 학습 해설",
    "meaning": "조리에서 fold는 반죽을 아래에서 위로 접듯 섞는 동작이다. gently는 부드럽게 섞으라는 방법을 나타낸다.",
    "example": "Fold the blueberries into the muffin batter.",
    "translation": "머핀 반죽에 블루베리를 살살 섞어 넣으세요."
  },
  "could we use the leftover vegetables for tomorrow's lunch": {
    "name": "leftover / use A for B",
    "type": "문장별 학습 해설",
    "meaning": "leftover는 이전 식사나 조리 후 남은 재료라는 뜻이다. for는 재료의 용도를 나타낸다.",
    "example": "We can use the leftover rice for fried rice.",
    "translation": "남은 밥은 볶음밥에 사용할 수 있어요."
  },
  "fold the egg whites into the batter gently": {
    "name": "egg whites / fold into",
    "type": "문장별 학습 해설",
    "meaning": "egg whites는 달걀 흰자다. 거품을 낸 흰자를 반죽에 섞을 때 fold는 공기층이 지나치게 꺼지지 않도록 접듯이 섞는 것을 말한다.",
    "example": "Fold the whipped cream into the chilled chocolate mixture.",
    "translation": "식힌 초콜릿 혼합물에 휘핑크림을 살살 섞어 넣으세요."
  },
  "could you scrape the browned bits off the bottom of the pan": {
    "name": "scrape A off B / browned bits",
    "type": "문장별 학습 해설",
    "meaning": "팬 바닥에 붙어 갈색으로 익은 조각을 긁어 떼어 내다는 뜻이다. browned bits는 무조건 탄 찌꺼기를 의미하지 않는다.",
    "example": "Scrape the caramelized onions off the skillet.",
    "translation": "프라이팬에 붙은 캐러멜화된 양파를 긁어 떼어 내세요."
  },
  "i set aside a portion before adding the hot peppers": {
    "name": "set aside / a portion",
    "type": "문장별 학습 해설",
    "meaning": "set aside는 따로 덜어 두다. a portion은 음식의 일부 분량이며 before adding은 매운 고추를 넣기 전에라는 뜻이다.",
    "example": "Set aside some sauce before adding the extra salt.",
    "translation": "소금을 더 넣기 전에 소스를 조금 따로 덜어 두세요."
  },
  "could you zest the lemon without getting the bitter white part": {
    "name": "zest / bitter white part",
    "type": "문장별 학습 해설",
    "meaning": "zest는 감귤류 겉껍질의 향이 나는 부분을 갈다라는 동사다. bitter white part는 안쪽의 쓴 흰 부분을 뜻한다.",
    "example": "Zest the orange before squeezing out the juice.",
    "translation": "오렌지즙을 짜기 전에 겉껍질을 갈아 주세요."
  },
  "we can freeze the leftover broth in small portions": {
    "name": "broth / in small portions",
    "type": "문장별 학습 해설",
    "meaning": "broth는 육수나 국물이다. in small portions는 나중에 필요한 양만 해동할 수 있도록 소량씩 나눈다는 의미다.",
    "example": "Freeze the soup in individual serving containers.",
    "translation": "수프를 1인분씩 용기에 담아 냉동하세요."
  },
  "can we automate this repetitive task": {
    "name": "automate / repetitive task",
    "type": "문장별 학습 해설",
    "meaning": "automate는 사람이 반복하는 절차를 소프트웨어나 기계로 자동 실행하도록 만들다. repetitive는 반복적으로 이루어지는이라는 뜻이다.",
    "example": "We automated the daily export of sales records.",
    "translation": "일일 판매 기록 내보내기 작업을 자동화했습니다."
  },
  "the new release should remain compatible with existing user settings": {
    "name": "remain compatible with",
    "type": "문장별 학습 해설",
    "meaning": "remain 뒤 형용사 compatible은 호환 상태가 계속 유지됨을 뜻한다. existing user settings는 업데이트 전 사용자가 설정한 값을 가리킨다.",
    "example": "The updated reader remains compatible with older document formats.",
    "translation": "업데이트된 리더는 이전 문서 형식과도 계속 호환됩니다."
  },
  "let's limit access to the database to authorized users": {
    "name": "limit A to B / access to",
    "type": "문장별 학습 해설",
    "meaning": "첫 번째 to는 access의 대상인 데이터베이스를, 두 번째 to는 허용 범위인 승인된 사용자를 나타낸다.",
    "example": "Limit access to payroll files to the HR team.",
    "translation": "급여 파일 접근 권한을 인사팀으로 제한하세요."
  },
  "let's separate the lesson data from the application logic": {
    "name": "separate A from B",
    "type": "문장별 학습 해설",
    "meaning": "학습 콘텐츠와 프로그램 동작을 담당하는 로직을 분리하여 유지보수를 쉽게 하자는 표현이다.",
    "example": "Separate configuration settings from the source code.",
    "translation": "환경 설정을 소스 코드와 분리하세요."
  },
  "we need to preserve user preferences when upgrading the app": {
    "name": "preserve / when -ing",
    "type": "문장별 학습 해설",
    "meaning": "preserve는 업데이트 중 기존 사용자 설정이 손실되지 않도록 유지하다. when upgrading은 앱을 업데이트할 때라는 축약된 시간절이다.",
    "example": "Preserve the saved playlists when migrating the database.",
    "translation": "데이터베이스를 이전할 때 저장된 재생 목록을 유지하세요."
  },
  "could you reproduce the bug on a smaller screen": {
    "name": "reproduce a bug",
    "type": "문장별 학습 해설",
    "meaning": "소프트웨어 오류를 같은 조건에서 다시 발생시키다. on a smaller screen은 작은 화면에서 재현할 것을 요청한다.",
    "example": "I reproduced the crash on an older tablet.",
    "translation": "오래된 태블릿에서 앱이 종료되는 오류를 재현했습니다."
  },
  "we should measure the page load time before and after the change": {
    "name": "page load time / before and after",
    "type": "문장별 학습 해설",
    "meaning": "페이지를 불러오는 데 걸리는 시간을 변경 전후로 측정하자는 뜻이다. before and after는 동일한 지표의 비교 시점을 나타낸다.",
    "example": "Compare the memory usage before and after the update.",
    "translation": "업데이트 전후의 메모리 사용량을 비교하세요."
  },
  "could you reproduce the issue in a clean browser session": {
    "name": "clean browser session",
    "type": "문장별 학습 해설",
    "meaning": "기존 세션의 로그인 상태나 임시 데이터 등의 영향을 최소화한 브라우저 세션에서 문제가 다시 발생하는지 확인하자는 뜻이다.",
    "example": "Try opening the site in a new browser session without extensions.",
    "translation": "확장 프로그램이 없는 새 브라우저 세션에서 사이트를 열어 보세요."
  },
  "we need to handle invalid input before saving the record": {
    "name": "handle invalid input",
    "type": "문장별 학습 해설",
    "meaning": "유효하지 않은 입력을 저장 전에 검증하거나 오류 처리해야 한다는 뜻이다. handle은 여기서 프로그램이 상황을 처리한다는 의미다.",
    "example": "Reject an invalid date before submitting the form.",
    "translation": "양식을 제출하기 전에 유효하지 않은 날짜를 거부하세요."
  },
  "can we process the requests in batches to reduce overhead": {
    "name": "in batches / overhead",
    "type": "문장별 학습 해설",
    "meaning": "요청을 하나씩 처리하지 않고 묶어서 처리할 수 있는지 묻는다. overhead는 이 문맥에서 처리에 드는 부가적인 시간이나 자원이다.",
    "example": "Upload the images in batches to reduce repeated network requests.",
    "translation": "반복적인 네트워크 요청을 줄이도록 이미지를 묶어서 업로드하세요."
  },
  "let's add a regression test for this bug": {
    "name": "regression test",
    "type": "문장별 학습 해설",
    "meaning": "기존에 고친 오류가 변경 후 다시 발생하거나 기존 기능이 깨지는지 확인하는 테스트다.",
    "example": "Add a regression test for the missing search results.",
    "translation": "검색 결과가 누락되는 문제에 대한 회귀 테스트를 추가하세요."
  },
  "we should obtain permission before sending customer data to an external service": {
    "name": "obtain permission / external service",
    "type": "문장별 학습 해설",
    "meaning": "고객 데이터를 외부 서비스로 보내기 전에 허가를 받아야 한다는 뜻이다. obtain은 get보다 격식 있는 표현이다.",
    "example": "Obtain the client's consent before sharing the file with a vendor.",
    "translation": "공급업체와 파일을 공유하기 전에 고객의 동의를 받으세요."
  },
  "could you send us photos of the affected rolls": {
    "name": "affected rolls",
    "type": "문장별 학습 해설",
    "meaning": "affected는 해당 문제의 영향을 받은이라는 뜻으로, 불량이 확정되었다는 의미까지 반드시 포함하지는 않는다. rolls는 롤 형태의 제품이다.",
    "example": "Please send pictures of the damaged packaging and the product inside.",
    "translation": "손상된 포장과 내부 제품의 사진을 보내 주세요."
  },
  "could you provide the lot number and a photo of the affected material": {
    "name": "lot number / provide",
    "type": "문장별 학습 해설",
    "meaning": "lot number는 동일한 생산 배치 등을 추적하기 위한 식별 번호다. provide는 필요한 자료를 제공하다라는 업무 표현이다.",
    "example": "Please provide the batch code from the outer label.",
    "translation": "외부 라벨에 있는 배치 코드를 알려 주세요."
  },
  "we need to distinguish handling damage from a manufacturing defect": {
    "name": "handling damage / manufacturing defect",
    "type": "문장별 학습 해설",
    "meaning": "취급 중 발생한 손상과 제조 단계에서 발생한 결함을 구분해야 한다는 뜻이다. distinguish A from B 구조다.",
    "example": "We need to determine whether the scratch occurred during packing or production.",
    "translation": "흠집이 포장 중에 생겼는지 생산 중에 생겼는지 확인해야 합니다."
  },
  "could you confirm the quantity that needs to be replaced immediately": {
    "name": "quantity / need to be replaced",
    "type": "문장별 학습 해설",
    "meaning": "that절은 교체가 필요한 수량을 한정한다. need to be replaced는 교체되어야 한다는 수동 표현이다.",
    "example": "Please confirm which cartons need to be collected today.",
    "translation": "오늘 회수해야 할 상자가 어느 것인지 확인해 주세요."
  },
  "could you provide the lot number printed on the affected roll": {
    "name": "printed on / 과거분사",
    "type": "문장별 학습 해설",
    "meaning": "printed on the affected roll은 lot number를 뒤에서 수식하며 해당 롤에 인쇄된 번호라는 뜻이다.",
    "example": "Check the serial number stamped on the metal housing.",
    "translation": "금속 하우징에 각인된 일련번호를 확인하세요."
  },
  "can you quantify the amount of material that was affected": {
    "name": "quantify / amount",
    "type": "문장별 학습 해설",
    "meaning": "quantify는 영향을 받은 물량을 길이, 무게 등 수치로 나타내다. amount는 셀 수 없는 material의 양을 가리킨다.",
    "example": "Quantify the waste generated during the trial run.",
    "translation": "시험 가동 중 발생한 폐자재의 양을 수치화하세요."
  },
  "could you share photos showing the defect before the material was processed": {
    "name": "photos showing / was processed",
    "type": "문장별 학습 해설",
    "meaning": "showing은 사진이 보여 주는 내용을 수식한다. before절의 수동태는 소재가 가공되기 전의 상태를 요구한다.",
    "example": "Send a photo showing the surface before the protective liner was removed.",
    "translation": "보호 이형지를 제거하기 전 표면 상태가 보이는 사진을 보내 주세요."
  },
  "could you send a photograph that shows the defect next to the roll label": {
    "name": "that절 / next to",
    "type": "문장별 학습 해설",
    "meaning": "that shows는 사진의 내용을 설명하는 관계절이다. next to는 롤 라벨 옆에 결함이 함께 보이도록 위치를 설명한다.",
    "example": "Take a photo that includes both the scratch and the ruler.",
    "translation": "흠집과 자가 함께 나오도록 사진을 찍으세요."
  },
  "could you send a photo showing the damage before the packaging was removed": {
    "name": "before + 수동태",
    "type": "문장별 학습 해설",
    "meaning": "was removed는 포장이 제거된다는 수동태다. 개봉 이전의 손상 상태를 보여 주는 사진을 요청한다.",
    "example": "Do you have a picture of the seal before the box was opened?",
    "translation": "상자를 열기 전 봉인 상태 사진이 있나요?"
  },
  "we can trace the shipment once we have the carton label": {
    "name": "trace a shipment / once",
    "type": "문장별 학습 해설",
    "meaning": "trace는 출하 건의 이력을 추적하다. once는 라벨이 확보되면 그때부터 추적할 수 있다는 조건을 나타낸다.",
    "example": "Once we have the delivery receipt, we can identify the carrier.",
    "translation": "배송 인수증을 확보하면 운송사를 확인할 수 있습니다."
  },
  "has your cat's appetite changed since the move": {
    "name": "현재완료 / since",
    "type": "문장별 학습 해설",
    "meaning": "Has ... changed는 이사 이후 지금까지 식욕이 달라졌는지를 확인한다. since 뒤의 the move는 변화 기간의 시작점이다.",
    "example": "Has your dog been sleeping differently since the trip?",
    "translation": "여행 이후 반려견의 수면 양상이 달라졌나요?"
  },
  "the owner reported a gradual loss of appetite": {
    "name": "loss of appetite / gradual",
    "type": "문장별 학습 해설",
    "meaning": "loss of appetite는 식욕 저하를 뜻하며 gradual은 갑자기가 아니라 점진적으로 진행되었음을 나타낸다.",
    "example": "The owner noticed a gradual change in the dog's activity level.",
    "translation": "보호자는 반려견의 활동량이 점진적으로 달라진 것을 알아차렸습니다."
  },
  "his appetite is normal, but he's drinking more water": {
    "name": "appetite / 현재진행형",
    "type": "문장별 학습 해설",
    "meaning": "appetite는 먹고 싶어 하는 정도인 식욕이다. he's drinking은 최근 관찰되는 행동을 나타내며 식욕과 음수량을 대조한다.",
    "example": "She's eating normally, but she's sleeping longer than usual.",
    "translation": "평소처럼 먹지만 평소보다 오래 자고 있어요."
  },
  "please record changes in appetite along with his weight": {
    "name": "along with",
    "type": "문장별 학습 해설",
    "meaning": "식욕의 변화를 체중과 함께 기록해 달라는 뜻이다. along with는 추가로 함께 포함할 정보를 연결한다.",
    "example": "Record the medication times along with the observed symptoms.",
    "translation": "투약 시간과 관찰된 증상을 함께 기록해 주세요."
  },
  "a reduced appetite is one of the symptoms we need to assess": {
    "name": "one of the + 복수명사 / assess",
    "type": "문장별 학습 해설",
    "meaning": "one of the symptoms는 여러 증상 중 하나라는 뜻이다. assess는 증상의 정도와 의미를 평가한다는 전문 표현이다.",
    "example": "Changes in mobility are among the signs we need to assess.",
    "translation": "움직임의 변화는 평가해야 할 징후에 포함됩니다."
  },
  "did her appetite improve after she came home": {
    "name": "improve / after절",
    "type": "문장별 학습 해설",
    "meaning": "귀가 후 식욕이 나아졌는지 묻는 과거형 질문이다. did 뒤에는 동사원형 improve가 온다.",
    "example": "Did her energy level improve after the visit?",
    "translation": "진료를 받은 후 활력이 좋아졌나요?"
  },
  "the chart doesn't indicate when the loss of appetite began": {
    "name": "indicate / 간접의문문",
    "type": "문장별 학습 해설",
    "meaning": "chart는 진료 기록이며 indicate는 기록에 정보가 나타나다라는 뜻이다. when절은 의문문 어순이 아니라 주어와 동사의 평서문 어순을 쓴다.",
    "example": "The notes don't indicate when the coughing started.",
    "translation": "기록에는 기침이 언제 시작되었는지 나와 있지 않습니다."
  },
  "we'll ask about her appetite during the follow-up call": {
    "name": "follow-up call / ask about",
    "type": "문장별 학습 해설",
    "meaning": "follow-up call은 진료 이후 상태를 확인하는 후속 전화다. ask about은 특정 주제에 대해 질문한다는 뜻이다.",
    "example": "We'll review his activity level at the follow-up appointment.",
    "translation": "추후 진료에서 활동량을 확인하겠습니다."
  },
  "his appetite varies throughout the day": {
    "name": "vary / throughout",
    "type": "문장별 학습 해설",
    "meaning": "vary는 일정하지 않고 달라지다. throughout the day는 하루 동안 여러 시점에서라는 시간 범위를 나타낸다.",
    "example": "Her energy level varies throughout the week.",
    "translation": "일주일 동안 활력에 변화가 있어요."
  },
  "the dog's appetite has returned to its usual level": {
    "name": "return to / 현재완료",
    "type": "문장별 학습 해설",
    "meaning": "has returned는 이전과 달리 현재 정상적인 수준으로 돌아온 결과를 강조한다. its usual level은 그 개의 평소 수준이다.",
    "example": "His activity has returned to its usual level.",
    "translation": "활동량이 평소 수준으로 돌아왔어요."
  }
};
for(const [key,note] of Object.entries(notes))if(!Object.prototype.hasOwnProperty.call(target,key))target[key]=note;
})();

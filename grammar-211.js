// Context-specific notes for rows without direct notes in audit 275753a740a204126be50c506c93e68413fd1b17.
(function(){
const target=window.jessyGrammarExtra=window.jessyGrammarExtra||{};
const notes={
  "does the unit cost include the allocated overhead from the shared line": {
    "name": "allocated overhead",
    "type": "문장별 학습 해설",
    "meaning": "공용 생산라인의 간접비 가운데 해당 제품에 배부된 금액을 뜻한다. include는 원가에 포함되는지를 묻는다.",
    "example": "Does this quote include our share of the equipment depreciation?",
    "translation": "이 견적에 설비 감가상각비 중 우리 부담분이 포함되어 있나요?"
  },
  "we should compare the scrap cost at equivalent production volumes": {
    "name": "at equivalent production volumes",
    "type": "문장별 학습 해설",
    "meaning": "생산량이 동등한 조건에서 폐기 손실 원가를 비교한다는 뜻이다. equivalent는 비교 조건을 맞춘다는 의미이다.",
    "example": "Compare the defect rates at similar line speeds.",
    "translation": "비슷한 라인 속도에서 불량률을 비교하세요."
  },
  "could you show the break-even volume for the revised process": {
    "name": "break-even volume",
    "type": "문장별 학습 해설",
    "meaning": "매출과 총비용이 같아져 손익이 0이 되는 생산·판매 수량을 뜻한다.",
    "example": "How many units do we need to sell to break even?",
    "translation": "손익분기점에 도달하려면 몇 개를 판매해야 하나요?"
  },
  "are freight surcharges included in the landed cost calculation": {
    "name": "freight surcharge / landed cost",
    "type": "문장별 학습 해설",
    "meaning": "freight surcharge는 기본 운임에 추가되는 할증료이고 landed cost는 상품이 목적지에 도착하기까지 발생하는 총조달원가이다.",
    "example": "The landed cost includes customs duties and inland freight.",
    "translation": "총조달원가에는 관세와 내륙 운송비가 포함됩니다."
  },
  "let's calculate the contribution margin after variable freight costs": {
    "name": "contribution margin",
    "type": "문장별 학습 해설",
    "meaning": "매출액에서 변동비를 뺀 공헌이익이다. 이 문장에서는 변동 운송비까지 반영한 금액을 계산한다.",
    "example": "We need enough contribution margin to cover the fixed costs.",
    "translation": "고정비를 충당할 만큼 공헌이익이 필요합니다."
  },
  "let's model the effect of purchasing larger rolls on material yield": {
    "name": "the effect of A on B",
    "type": "문장별 학습 해설",
    "meaning": "A가 B에 미치는 영향을 뜻한다. model은 수치나 가정을 이용해 원자재 수율의 변화를 모형화한다는 뜻이다.",
    "example": "We modeled the effect of trim width on material yield.",
    "translation": "절단 여유 폭이 소재 수율에 미치는 영향을 모형화했습니다."
  },
  "we should distinguish one-time tooling expenses from recurring unit costs": {
    "name": "distinguish A from B",
    "type": "문장별 학습 해설",
    "meaning": "서로 다른 항목을 구분한다는 뜻이다. one-time tooling expenses는 일회성 치공구 비용, recurring unit costs는 반복 발생하는 단위당 원가이다.",
    "example": "Distinguish the installation fee from the monthly service charge.",
    "translation": "설치비와 월간 서비스 요금을 구분하세요."
  },
  "are the maintenance labor hours included in the machine-hour rate": {
    "name": "machine-hour rate",
    "type": "문장별 학습 해설",
    "meaning": "설비 가동 시간당 적용하는 원가율을 뜻한다. 정비 인력의 작업 시간이 그 산정에 반영되는지 확인하는 질문이다.",
    "example": "The machine-hour rate rose after the overhaul.",
    "translation": "대규모 정비 이후 설비 시간당 원가율이 상승했습니다."
  },
  "we should exclude recoverable taxes from the material cost calculation": {
    "name": "exclude A from B",
    "type": "문장별 학습 해설",
    "meaning": "B의 계산이나 범위에서 A를 제외한다는 뜻이다. recoverable taxes는 환급 또는 공제받을 수 있는 세금을 의미한다.",
    "example": "Exclude the refundable deposit from the expense total.",
    "translation": "환급 가능한 보증금은 비용 합계에서 제외하세요."
  },
  "can we separate the fixed overhead from the variable processing cost": {
    "name": "fixed overhead / variable processing cost",
    "type": "문장별 학습 해설",
    "meaning": "fixed overhead는 관련 범위에서 조업량에 따라 변하지 않는 간접비, variable processing cost는 가공량에 따라 달라지는 비용이다.",
    "example": "Separate the fixed lease payment from the per-unit handling charge.",
    "translation": "고정 임차료와 개당 취급 수수료를 구분하세요."
  },
  "we need to allocate the common utility expenses using a defensible basis": {
    "name": "allocate / defensible basis",
    "type": "문장별 학습 해설",
    "meaning": "allocate는 비용을 항목별로 배분하다, defensible basis는 합리적으로 설명하고 입증할 수 있는 배부 기준이라는 뜻이다.",
    "example": "Allocate electricity costs based on measured consumption.",
    "translation": "측정한 사용량을 기준으로 전기료를 배부하세요."
  },
  "how much of the margin decline is attributable to product mix": {
    "name": "be attributable to",
    "type": "문장별 학습 해설",
    "meaning": "특정 결과의 원인이 무엇인지 나타낸다. product mix는 매출을 구성하는 제품들의 비중이다.",
    "example": "Part of the cost increase is attributable to overtime.",
    "translation": "원가 상승의 일부는 초과근무에서 비롯됩니다."
  },
  "i'd love to establish a studio where young artists can work affordably": {
    "name": "where / affordably",
    "type": "문장별 학습 해설",
    "meaning": "where는 studio를 꾸미며 그곳에서 예술가가 활동한다는 뜻이다. affordably는 부담할 만한 비용으로라는 의미이다.",
    "example": "We want a rehearsal space where bands can practice affordably.",
    "translation": "밴드들이 부담 없는 비용으로 연습할 공간을 원합니다."
  },
  "i'd love to have a workshop where i can build furniture on weekends": {
    "name": "workshop / on weekends",
    "type": "문장별 학습 해설",
    "meaning": "workshop은 여기서 제작 작업실이다. on weekends는 주말마다라는 미국식 시간 표현이다.",
    "example": "I rent a small workshop to repair bicycles on weekends.",
    "translation": "주말마다 자전거를 수리하려고 작은 작업실을 빌립니다."
  },
  "i want to design a product that makes everyday tasks easier": {
    "name": "make + 목적어 + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "makes everyday tasks easier는 일상 작업을 더 쉽게 만든다는 5형식 구조이다.",
    "example": "This handle makes the lid easier to open.",
    "translation": "이 손잡이는 뚜껑을 더 쉽게 열 수 있게 해 줍니다."
  },
  "i'd like to publish a cookbook based on my grandmother's recipes": {
    "name": "based on",
    "type": "문장별 학습 해설",
    "meaning": "무엇을 바탕으로 만들어졌는지 설명한다. 여기서는 요리책이 할머니의 조리법을 토대로 한다는 뜻이다.",
    "example": "She wrote a guide based on years of gardening experience.",
    "translation": "그녀는 오랜 정원 가꾸기 경험을 바탕으로 안내서를 썼습니다."
  },
  "i want to establish a foundation that supports young artists": {
    "name": "establish a foundation",
    "type": "문장별 학습 해설",
    "meaning": "재단을 설립한다는 뜻이다. foundation은 이 문맥에서 공익 목적의 재단이며 that절은 재단의 기능을 설명한다.",
    "example": "They established a foundation to fund music education.",
    "translation": "그들은 음악 교육을 지원하는 재단을 설립했습니다."
  },
  "i'd love to run a small guesthouse where travelers can feel at home": {
    "name": "feel at home",
    "type": "문장별 학습 해설",
    "meaning": "낯선 장소에서도 자기 집처럼 편안하게 느끼다라는 관용표현이다. run은 숙박시설을 운영한다는 뜻이다.",
    "example": "The host made us feel at home right away.",
    "translation": "숙소 주인 덕분에 곧바로 집처럼 편안하게 느꼈어요."
  },
  "i'd like to own a small guesthouse where travelers feel at home": {
    "name": "own / where",
    "type": "문장별 학습 해설",
    "meaning": "own은 사업체나 시설을 소유한다는 뜻이다. where 이하의 절은 원하는 숙소의 분위기를 설명한다.",
    "example": "They own a cabin where guests can cook their own meals.",
    "translation": "그들은 손님이 직접 식사할 수 있는 오두막 숙소를 소유하고 있습니다."
  },
  "i can imagine opening a neighborhood bakery after retirement": {
    "name": "imagine + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "앞으로 어떤 행동을 하는 모습을 상상할 때 imagine 뒤에 동명사를 쓴다.",
    "example": "I can imagine teaching piano when I retire.",
    "translation": "은퇴하면 피아노를 가르치는 모습을 상상할 수 있어요."
  },
  "i'd love to run a studio that gives young musicians a place to record": {
    "name": "give + 간접목적어 + 직접목적어",
    "type": "문장별 학습 해설",
    "meaning": "give young musicians a place는 젊은 음악가들에게 공간을 제공한다는 구조이다. to record는 그 공간의 용도를 설명한다.",
    "example": "The center gives local writers a quiet place to work.",
    "translation": "그 센터는 지역 작가들에게 조용히 작업할 공간을 제공합니다."
  },
  "i'd love to restore an old farmhouse and live there someday": {
    "name": "restore / someday",
    "type": "문장별 학습 해설",
    "meaning": "restore는 낡은 건물을 수리하고 원래의 가치나 상태를 회복시키다라는 뜻이다. someday는 막연한 미래의 어느 날을 나타낸다.",
    "example": "We hope to restore the old theater someday.",
    "translation": "언젠가 오래된 극장을 복원하고 싶습니다."
  },
  "my dream is to see a concert hall filled with people who came to hear my music": {
    "name": "see + 목적어 + 과거분사",
    "type": "문장별 학습 해설",
    "meaning": "see a concert hall filled with people은 관객으로 가득 찬 공연장의 모습을 본다는 뜻이다. who절은 관객을 설명한다.",
    "example": "I'd love to see the gallery filled with visitors.",
    "translation": "관람객으로 가득 찬 전시장을 보고 싶어요."
  },
  "i want to build a small company where people enjoy coming to work": {
    "name": "enjoy + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "enjoy 뒤에는 즐기는 행동을 동명사로 표현한다. coming to work는 직장에 출근하는 일을 뜻한다.",
    "example": "I enjoy working with people who share ideas freely.",
    "translation": "자유롭게 의견을 나누는 사람들과 일하는 게 즐거워요."
  },
  "i'd love to have a passport full of stamps from places i've explored": {
    "name": "full of / present perfect",
    "type": "문장별 학습 해설",
    "meaning": "full of는 무엇으로 가득 차 있다는 뜻이다. I've explored는 지금까지 방문해 탐험한 곳이라는 경험을 나타낸다.",
    "example": "She keeps a notebook full of sketches from cities she's visited.",
    "translation": "그녀는 방문했던 도시의 스케치로 가득한 노트를 간직합니다."
  },
  "i'd love to have a kitchen big enough to host sunday dinners": {
    "name": "형용사 + enough + to부정사",
    "type": "문장별 학습 해설",
    "meaning": "big enough to host는 식사 모임을 열기에 충분히 크다는 뜻이다. enough는 형용사 뒤에 놓인다.",
    "example": "We need a table large enough to seat eight people.",
    "translation": "여덟 명이 앉을 만큼 큰 식탁이 필요합니다."
  },
  "i picture myself running a tiny bookstore with a reading room": {
    "name": "picture oneself + -ing",
    "type": "문장별 학습 해설",
    "meaning": "자신이 어떤 일을 하는 모습을 마음속에 그려 보다라는 뜻이다.",
    "example": "I picture myself teaching art in a community center.",
    "translation": "지역 문화센터에서 미술을 가르치는 제 모습을 상상해요."
  },
  "i'd like to spend a whole season learning how to sail": {
    "name": "spend + 시간 + -ing",
    "type": "문장별 학습 해설",
    "meaning": "일정한 시간을 어떤 활동을 하는 데 보내다라는 구조이다. how to sail은 요트 조종 방법을 뜻한다.",
    "example": "We spent the summer learning how to grow vegetables.",
    "translation": "여름 내내 채소 재배 방법을 배웠습니다."
  },
  "i dream of having a workshop where i can make things by hand": {
    "name": "dream of + 동명사 / by hand",
    "type": "문장별 학습 해설",
    "meaning": "dream of는 꿈꾸다, by hand는 기계가 아니라 손으로 직접이라는 뜻이다.",
    "example": "I dream of making musical instruments by hand.",
    "translation": "악기를 손으로 직접 만드는 것이 꿈입니다."
  },
  "i'm allowing myself to look forward to things again": {
    "name": "allow oneself to / look forward to",
    "type": "문장별 학습 해설",
    "meaning": "자신에게 어떤 감정이나 행동을 허용한다는 뜻이다. look forward to는 앞으로의 일을 기대한다는 표현이다.",
    "example": "I'm finally allowing myself to enjoy a day off.",
    "translation": "이제야 스스로에게 휴일을 즐길 여유를 주고 있어요."
  },
  "for the first time in a while, the next step feels possible": {
    "name": "for the first time in a while",
    "type": "문장별 학습 해설",
    "meaning": "한동안 그러지 못하다가 오랜만에 처음으로라는 뜻이다. feels possible은 가능할 것처럼 느껴진다는 의미이다.",
    "example": "For the first time in months, I feel ready to travel.",
    "translation": "몇 달 만에 처음으로 여행할 준비가 된 것 같아요."
  },
  "i don't know how it will turn out, but i'm glad there's a chance": {
    "name": "turn out",
    "type": "문장별 학습 해설",
    "meaning": "일이 결국 어떤 결과로 이어지다라는 뜻이다. how it will turn out은 미래의 결과가 어떨지에 대한 간접의문문이다.",
    "example": "We'll see how the new process turns out.",
    "translation": "새 공정이 어떤 결과를 낼지 지켜봅시다."
  },
  "even a small improvement would give me something to look forward to": {
    "name": "something to look forward to",
    "type": "문장별 학습 해설",
    "meaning": "앞으로 기대할 만한 일을 뜻한다. would는 작은 개선이 생겼을 경우의 결과를 나타낸다.",
    "example": "Having a weekly lesson gives me something to look forward to.",
    "translation": "매주 수업이 있어서 기대할 일이 생겨요."
  },
  "i hope my family stays healthy": {
    "name": "stay + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "stay healthy는 건강한 상태를 유지한다는 뜻이다. hope 뒤에는 기대하는 내용을 절로 이어 쓸 수 있다.",
    "example": "I hope your parents stay active for many years.",
    "translation": "부모님이 오랫동안 활기차게 지내셨으면 좋겠어요."
  },
  "i hope the next generation has more opportunities": {
    "name": "the next generation",
    "type": "문장별 학습 해설",
    "meaning": "다음 세대라는 뜻이다. hope 뒤의 현재형 has는 바라는 미래 상황에도 쓰인다.",
    "example": "I hope future graduates have more choices.",
    "translation": "앞으로의 졸업생들이 더 많은 선택지를 갖기를 바랍니다."
  },
  "i'm hopeful that we'll find a solution together": {
    "name": "be hopeful that",
    "type": "문장별 학습 해설",
    "meaning": "어떤 결과에 대해 긍정적으로 기대한다는 형용사 표현이다.",
    "example": "We're hopeful that the two teams can reach an agreement.",
    "translation": "두 팀이 합의에 도달할 수 있기를 기대합니다."
  },
  "i hope tomorrow brings some good news": {
    "name": "bring good news",
    "type": "문장별 학습 해설",
    "meaning": "좋은 소식이 생기거나 전해지다라는 뜻이다. tomorrow를 주어로 써서 내일 좋은 일이 있기를 바라는 말이다.",
    "example": "Let's hope the weekend brings better weather.",
    "translation": "주말에는 날씨가 더 좋기를 바라요."
  },
  "i hope i get another chance to prove myself": {
    "name": "prove oneself",
    "type": "문장별 학습 해설",
    "meaning": "자신의 능력이나 가치를 행동으로 입증하다라는 표현이다.",
    "example": "She wants a chance to prove herself as a manager.",
    "translation": "그녀는 관리자로서 자신의 능력을 보여 줄 기회를 원합니다."
  },
  "i hope this setback leads to something better": {
    "name": "setback / lead to",
    "type": "문장별 학습 해설",
    "meaning": "setback은 진행을 늦추는 차질이나 좌절이다. lead to는 결과적으로 무엇으로 이어지다라는 뜻이다.",
    "example": "The delay eventually led to a better design.",
    "translation": "일정 지연은 결국 더 나은 설계로 이어졌습니다."
  },
  "i hope the treatment gives her some relief": {
    "name": "give someone relief",
    "type": "문장별 학습 해설",
    "meaning": "통증이나 불편을 덜어 주다라는 뜻이다. some relief는 완전한 해소가 아니라 어느 정도의 완화를 나타낸다.",
    "example": "I hope the new treatment brings him some relief.",
    "translation": "새 치료로 그의 불편이 조금이라도 줄었으면 좋겠어요."
  },
  "i hope our savings will give us more choices in the future": {
    "name": "savings / give someone choices",
    "type": "문장별 학습 해설",
    "meaning": "savings는 모아 둔 돈을 뜻한다. give us more choices는 우리에게 더 많은 선택지를 만들어 준다는 구조이다.",
    "example": "Building an emergency fund gives us more flexibility.",
    "translation": "비상자금을 마련하면 선택의 폭이 넓어집니다."
  },
  "i can finally imagine a future without that constant worry": {
    "name": "without / constant worry",
    "type": "문장별 학습 해설",
    "meaning": "without은 무엇이 없는 상태를 나타낸다. constant worry는 지속적으로 느끼는 걱정이다.",
    "example": "I want to live without the constant fear of missing a payment.",
    "translation": "납부를 놓칠까 늘 두려워하지 않고 살고 싶어요."
  },
  "i hope our neighborhood becomes a safer place for children to play": {
    "name": "a place for someone to do",
    "type": "문장별 학습 해설",
    "meaning": "누군가가 특정 행동을 할 수 있는 장소를 뜻한다. safer는 이전보다 안전한 상태를 나타내는 비교급이다.",
    "example": "We need a quiet place for students to study.",
    "translation": "학생들이 공부할 조용한 장소가 필요합니다."
  },
  "i hope this apprenticeship opens up more career options for me": {
    "name": "apprenticeship / open up",
    "type": "문장별 학습 해설",
    "meaning": "apprenticeship은 실무를 배우는 견습 과정이다. open up은 가능성이나 기회를 새롭게 열어 주다라는 뜻이다.",
    "example": "The certification opened up opportunities in a different field.",
    "translation": "그 자격증 덕분에 다른 분야의 기회가 생겼습니다."
  },
  "i'm hopeful that the treatment will make everyday activities easier for him": {
    "name": "make + 목적어 + 비교급",
    "type": "문장별 학습 해설",
    "meaning": "make everyday activities easier는 일상 활동을 더 수월하게 만들어 준다는 사역 구조이다. for him은 혜택을 받는 사람을 나타낸다.",
    "example": "The new ramp makes entering the building easier for visitors.",
    "translation": "새 경사로 덕분에 방문객이 건물에 더 쉽게 들어갈 수 있습니다."
  },
  "i hope we can rebuild the trust we lost over the years": {
    "name": "rebuild trust / over the years",
    "type": "문장별 학습 해설",
    "meaning": "rebuild trust는 잃어버린 신뢰를 다시 쌓다라는 뜻이다. over the years는 여러 해에 걸친 기간을 나타낸다.",
    "example": "It takes time to rebuild trust after a misunderstanding.",
    "translation": "오해가 있은 뒤 신뢰를 다시 쌓는 데는 시간이 걸립니다."
  },
  "i hope the scholarship gives her the freedom to choose a major she loves": {
    "name": "freedom to + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "무엇을 할 수 있는 자유를 뜻한다. scholarship은 학비 등을 지원하는 장학금이다.",
    "example": "The flexible schedule gives me the freedom to take evening classes.",
    "translation": "유연한 일정 덕분에 저녁 수업을 들을 수 있어요."
  },
  "i hope the rehabilitation gives him back some independence": {
    "name": "give someone back something",
    "type": "문장별 학습 해설",
    "meaning": "누군가가 잃었던 것을 되찾게 해 주다라는 뜻이다. independence는 여기서 타인의 도움 없이 생활할 수 있는 자립성을 의미한다.",
    "example": "The accessible kitchen gave her back some independence.",
    "translation": "접근하기 편한 주방 덕분에 그녀는 자립성을 조금 되찾았습니다."
  },
  "i hope the new lease gives us a little breathing room": {
    "name": "breathing room",
    "type": "문장별 학습 해설",
    "meaning": "시간·돈·공간 등에서 압박을 덜 느낄 수 있는 여유라는 관용표현이다. lease는 임대차계약이다.",
    "example": "The extended deadline gives us some breathing room.",
    "translation": "연장된 마감 기한 덕분에 조금 여유가 생겼습니다."
  },
  "could you show me how to adjust the seat on this machine": {
    "name": "show someone how to",
    "type": "문장별 학습 해설",
    "meaning": "누군가에게 무엇을 하는 방법을 보여 주거나 알려 준다는 뜻이다. adjust는 높이나 위치 등을 조절하다이다.",
    "example": "Could you show me how to set the resistance?",
    "translation": "저항을 설정하는 방법을 알려 주시겠어요?"
  },
  "could you let me know if my shoulders start to rise during the movement": {
    "name": "let me know if / start to",
    "type": "문장별 학습 해설",
    "meaning": "특정 상황이 발생하면 알려 달라는 요청이다. start to rise는 어깨가 올라가기 시작하다라는 뜻이다.",
    "example": "Let me know if my back starts to arch during the lift.",
    "translation": "들어 올리는 동안 허리가 과하게 휘기 시작하면 알려 주세요."
  },
  "i'm focusing on a controlled range of motion rather than speed": {
    "name": "range of motion / rather than",
    "type": "문장별 학습 해설",
    "meaning": "range of motion은 관절이나 신체 부위가 움직이는 범위이다. rather than은 속도 대신 움직임의 제어에 집중한다는 대조를 나타낸다.",
    "example": "Focus on smooth movement rather than heavier weights.",
    "translation": "더 무거운 중량보다 부드러운 움직임에 집중하세요."
  },
  "could we arrange interpreter services for the follow-up appointment": {
    "name": "arrange interpreter services / follow-up",
    "type": "문장별 학습 해설",
    "meaning": "통역 서비스를 마련하다라는 뜻이다. follow-up appointment는 이전 진료 이후 상태를 확인하는 후속 진료 예약이다.",
    "example": "We can arrange a phone interpreter for your next visit.",
    "translation": "다음 방문 때 전화 통역사를 연결해 드릴 수 있습니다."
  },
  "could we verify the patient's preferred language before arranging an interpreter": {
    "name": "preferred language / before + 동명사",
    "type": "문장별 학습 해설",
    "meaning": "preferred language는 환자가 의사소통에 선호하는 언어이다. before arranging은 통역사 배정 전의 순서를 나타낸다.",
    "example": "Confirm the client's preferred language before the interview.",
    "translation": "면담 전에 고객이 선호하는 언어를 확인하세요."
  },
  "could you document the patient's preferred method of communication": {
    "name": "document / preferred method",
    "type": "문장별 학습 해설",
    "meaning": "document는 여기서 의료 기록에 남기다라는 동사이다. preferred method of communication은 선호하는 의사소통 방식이다.",
    "example": "Please document whether the patient prefers written instructions.",
    "translation": "환자가 서면 안내를 선호하는지 기록해 주세요."
  },
  "we need to establish when the agreement was signed": {
    "name": "establish / indirect question",
    "type": "문장별 학습 해설",
    "meaning": "establish는 여기서 사실관계를 확인하여 확정하다라는 뜻이다. when the agreement was signed는 의문사 뒤에 평서문 어순을 쓰는 간접의문문이다.",
    "example": "We need to establish who approved the final version.",
    "translation": "최종본을 누가 승인했는지 확인해야 합니다."
  },
  "can you describe the vehicle you saw": {
    "name": "명사 + 목적격 관계절",
    "type": "문장별 학습 해설",
    "meaning": "the vehicle you saw는 the vehicle that you saw에서 목적격 관계대명사를 생략한 구조이다.",
    "example": "Can you describe the bag you found?",
    "translation": "발견하신 가방의 특징을 설명해 주시겠어요?"
  },
  "the revised floor plan allows more natural light into the hallway": {
    "name": "allow light into / floor plan",
    "type": "문장별 학습 해설",
    "meaning": "allow light into는 빛이 특정 공간으로 들어오게 하다라는 뜻이다. floor plan은 건물 내부의 평면도이다.",
    "example": "The new window allows more daylight into the kitchen.",
    "translation": "새 창문 덕분에 주방으로 자연광이 더 많이 들어옵니다."
  },
  "we can preserve the existing flooring and update the wall finishes": {
    "name": "preserve / wall finishes",
    "type": "문장별 학습 해설",
    "meaning": "preserve는 기존 상태를 보존하다라는 뜻이다. wall finishes는 도장, 벽지 등 벽의 마감재 또는 마감 상태이다.",
    "example": "We can preserve the original doors and replace the hardware.",
    "translation": "기존 문은 유지하고 철물을 교체할 수 있습니다."
  },
  "we should document the conditions under which the sample was stored": {
    "name": "under which",
    "type": "문장별 학습 해설",
    "meaning": "conditions under which는 시료를 보관한 조건을 설명하는 전치사와 관계대명사의 결합이다.",
    "example": "Record the temperature at which the reaction began.",
    "translation": "반응이 시작된 온도를 기록하세요."
  },
  "would you like to set up a recurring transfer": {
    "name": "set up / recurring transfer",
    "type": "문장별 학습 해설",
    "meaning": "set up은 설정하거나 마련하다라는 구동사이다. recurring transfer는 주기적으로 실행되는 정기 이체이다.",
    "example": "Would you like to set up an automatic monthly payment?",
    "translation": "매월 자동 결제를 설정하시겠어요?"
  },
  "let's review what the policy excludes": {
    "name": "policy exclusions / what절",
    "type": "문장별 학습 해설",
    "meaning": "보험 문맥에서 policy는 보험 계약이나 증권을 뜻한다. what the policy excludes는 그 보험에서 제외하는 보장 항목이다.",
    "example": "Let's check what your travel insurance covers.",
    "translation": "여행자보험이 무엇을 보장하는지 확인해 봅시다."
  },
  "could you turn up the vocal monitor a little": {
    "name": "turn up / vocal monitor",
    "type": "문장별 학습 해설",
    "meaning": "turn up은 음량을 높이다라는 뜻이다. vocal monitor는 가수가 자신의 목소리를 들을 수 있게 하는 모니터링 장비나 신호이다.",
    "example": "Could you turn down the backing track in my monitor?",
    "translation": "제 모니터에서 반주 음량을 낮춰 주시겠어요?"
  },
  "i'd like to try that scene with less dialogue": {
    "name": "with less + 불가산명사",
    "type": "문장별 학습 해설",
    "meaning": "less dialogue는 대사의 분량이 더 적다는 뜻이다. dialogue를 대사의 양으로 볼 때 불가산명사처럼 사용한다.",
    "example": "Let's try the scene with less background noise.",
    "translation": "배경 소음을 줄여 그 장면을 다시 시도해 봅시다."
  },
  "how much length would you like me to take off": {
    "name": "take off / would like someone to",
    "type": "문장별 학습 해설",
    "meaning": "미용 문맥에서 take off는 머리 길이를 잘라 줄이다라는 뜻이다. would you like me to는 상대방이 원하는 작업을 확인하는 표현이다.",
    "example": "Would you like me to take an inch off the ends?",
    "translation": "머리 끝을 1인치 정도 잘라 드릴까요?"
  },
  "we need to coordinate the timing of the main courses": {
    "name": "coordinate the timing",
    "type": "문장별 학습 해설",
    "meaning": "여러 작업이 적절한 시점에 이루어지도록 시간을 조율하다라는 뜻이다. main courses는 식사의 주요 요리이다.",
    "example": "We need to coordinate the timing of the appetizers and drinks.",
    "translation": "전채 요리와 음료가 나가는 시간을 맞춰야 합니다."
  },
  "i can check whether another branch has your size": {
    "name": "whether / another branch",
    "type": "문장별 학습 해설",
    "meaning": "whether는 여부를 확인하는 간접의문문을 이끈다. branch는 여기서 같은 매장의 다른 지점이다.",
    "example": "I'll check whether our downtown store has that color.",
    "translation": "시내 지점에 그 색상이 있는지 확인해 드릴게요."
  },
  "can you tell me how many people still need assistance": {
    "name": "how many + 복수명사 / still",
    "type": "문장별 학습 해설",
    "meaning": "how many people은 사람 수를 묻고 still은 아직까지 도움이 필요함을 나타낸다. tell me 뒤에서 간접의문문을 이룬다.",
    "example": "Can you tell me how many passengers are still waiting?",
    "translation": "아직 대기 중인 승객이 몇 명인지 알려 주시겠어요?"
  },
  "let me know if you need a break during the procedure": {
    "name": "let me know if / during",
    "type": "문장별 학습 해설",
    "meaning": "if는 조건을 나타내며 let me know는 알려 달라는 요청이다. during the procedure는 시술이 진행되는 동안이라는 뜻이다.",
    "example": "Let me know if you feel uncomfortable during the exam.",
    "translation": "검사 도중 불편하면 말씀해 주세요."
  },
  "we should keep a record of every settlement offer": {
    "name": "keep a record of / settlement offer",
    "type": "문장별 학습 해설",
    "meaning": "keep a record of는 기록을 보존하다라는 뜻이다. settlement offer는 분쟁을 합의로 해결하기 위한 제안이다.",
    "example": "Keep a record of all proposed changes to the agreement.",
    "translation": "계약서 변경 제안은 모두 기록해 두세요."
  },
  "could you speak in shorter segments so i can interpret accurately": {
    "name": "in shorter segments / so",
    "type": "문장별 학습 해설",
    "meaning": "짧은 단위로 나누어 말해 달라는 뜻이다. so 이하에서는 정확하게 통역할 수 있도록이라는 목적을 나타낸다.",
    "example": "Please pause after each point so I can take notes.",
    "translation": "제가 메모할 수 있도록 요점마다 잠시 멈춰 주세요."
  },
  "we need to trace the rejected rolls back to their raw material lots": {
    "name": "trace A back to B",
    "type": "문장별 학습 해설",
    "meaning": "문제가 발생한 대상의 출처를 추적하여 B까지 거슬러 확인하다라는 뜻이다. raw material lot은 원자재 로트이다.",
    "example": "Trace the defective labels back to the printing batch.",
    "translation": "불량 라벨을 인쇄 배치까지 추적하세요."
  },
  "let's reproduce the bug in a clean browser profile": {
    "name": "reproduce a bug / clean profile",
    "type": "문장별 학습 해설",
    "meaning": "오류를 동일한 조건에서 재현한다는 뜻이다. clean browser profile은 기존 설정이나 확장 프로그램 등의 영향을 배제한 브라우저 프로필이다.",
    "example": "Try reproducing the issue with all extensions disabled.",
    "translation": "확장 프로그램을 모두 끈 상태에서 문제를 재현해 보세요."
  },
  "we need to revoke access for accounts that are no longer active": {
    "name": "revoke access / no longer",
    "type": "문장별 학습 해설",
    "meaning": "revoke access는 부여했던 접근 권한을 취소하다라는 뜻이다. no longer active는 더 이상 활성 상태가 아니라는 의미이다.",
    "example": "Revoke the contractor's access when the project ends.",
    "translation": "프로젝트가 끝나면 계약업체의 접근 권한을 회수하세요."
  },
  "we should leave enough space for the assembly clips": {
    "name": "leave enough space for",
    "type": "문장별 학습 해설",
    "meaning": "특정 부품이나 작업에 필요한 공간을 남겨 두다라는 뜻이다. assembly clips는 부품을 조립하거나 고정하는 클립이다.",
    "example": "Leave enough clearance for the cable connector.",
    "translation": "케이블 커넥터에 필요한 여유 공간을 확보하세요."
  },
  "we need to reserve an aisle for the incoming shipment": {
    "name": "reserve / incoming shipment",
    "type": "문장별 학습 해설",
    "meaning": "reserve는 미리 확보하다, aisle은 창고 통로, incoming shipment는 입고 예정 화물이다.",
    "example": "Keep the receiving area clear for the next delivery.",
    "translation": "다음 입고를 위해 하역 구역을 비워 두세요."
  },
  "let's make a meal plan that fits your work shifts": {
    "name": "fit one's schedule",
    "type": "문장별 학습 해설",
    "meaning": "fit은 여기서 물리적으로 맞다보다 일정에 적합하다라는 뜻이다. work shifts는 교대 근무 시간대를 의미한다.",
    "example": "We'll design a routine that fits your night shift.",
    "translation": "야간 근무 일정에 맞는 생활 계획을 만들어 보겠습니다."
  },
  "could you finish that thought before i interpret it": {
    "name": "finish a thought",
    "type": "문장별 학습 해설",
    "meaning": "말하던 생각이나 요점을 끝까지 전달하다라는 뜻이다. interpret는 이 문맥에서 구두 통역하다이다.",
    "example": "Please finish your thought before we move on.",
    "translation": "다음으로 넘어가기 전에 말씀을 마무리해 주세요."
  },
  "i need to clarify the meaning of this technical term with the speaker": {
    "name": "clarify A with someone",
    "type": "문장별 학습 해설",
    "meaning": "누군가에게 확인하여 A의 의미를 분명히 하다라는 뜻이다. technical term은 전문 용어이다.",
    "example": "I'll clarify the abbreviation with the engineer before translating it.",
    "translation": "번역하기 전에 엔지니어에게 약어의 의미를 확인하겠습니다."
  },
  "i'd like to check the fit before i finish the hem": {
    "name": "fit / hem",
    "type": "문장별 학습 해설",
    "meaning": "fit은 옷이 몸에 맞는 상태이고 hem은 옷의 밑단 또는 가장자리 마감이다.",
    "example": "Let's check the sleeve length before sewing the cuff.",
    "translation": "소맷단을 봉제하기 전에 소매 길이를 확인합시다."
  },
  "we should agree on the grout color before i begin": {
    "name": "agree on / grout",
    "type": "문장별 학습 해설",
    "meaning": "agree on은 여러 선택지 중 특정 사항에 합의하다라는 뜻이다. grout는 타일 사이 틈을 채우는 줄눈 재료이다.",
    "example": "Let's agree on the tile layout before installation.",
    "translation": "시공 전에 타일 배치에 합의합시다."
  },
  "let's spend the first ten minutes reviewing your weakest topic": {
    "name": "spend time + -ing",
    "type": "문장별 학습 해설",
    "meaning": "시간을 어떤 활동에 사용하다라는 구조이다. weakest topic은 학습자가 가장 취약한 주제이다.",
    "example": "Spend the last five minutes checking your answers.",
    "translation": "마지막 5분은 답을 검토하는 데 쓰세요."
  },
  "we should make the touch targets larger on small screens": {
    "name": "touch target / make + O + C",
    "type": "문장별 학습 해설",
    "meaning": "touch target은 화면에서 손가락으로 누를 수 있는 영역이다. make 뒤에 목적어와 비교급 형용사가 이어진다.",
    "example": "Make the close button easier to tap with one hand.",
    "translation": "닫기 버튼을 한 손으로 더 쉽게 누를 수 있게 하세요."
  },
  "do you have photos showing the condition of the property before the damage": {
    "name": "photos showing / condition",
    "type": "문장별 학습 해설",
    "meaning": "showing 이하의 현재분사구가 사진을 수식한다. condition은 물품이나 재산의 상태를 뜻한다.",
    "example": "Do you have receipts showing when the equipment was purchased?",
    "translation": "설비 구입 시점을 확인할 수 있는 영수증이 있나요?"
  },
  "we need to reconcile the deposit with the customer's outstanding invoices": {
    "name": "reconcile A with B / outstanding",
    "type": "문장별 학습 해설",
    "meaning": "두 거래 기록을 대조하여 맞추다라는 뜻이다. outstanding invoices는 아직 결제가 완료되지 않은 청구서이다.",
    "example": "Reconcile the bank transfer with the open receivables.",
    "translation": "은행 입금액을 미수금 내역과 대조하세요."
  },
  "let's save this lighting cue for the final entrance": {
    "name": "lighting cue / entrance",
    "type": "문장별 학습 해설",
    "meaning": "lighting cue는 공연 중 조명을 변경할 타이밍이나 명령이다. entrance는 배우의 무대 등장이라는 뜻이다.",
    "example": "Trigger the blackout cue when the actor exits.",
    "translation": "배우가 퇴장할 때 암전 큐를 실행하세요."
  },
  "we need to account for the extra proofing time in the morning schedule": {
    "name": "account for / proofing",
    "type": "문장별 학습 해설",
    "meaning": "account for는 계획에 특정 요소를 반영하다라는 뜻이다. proofing은 제빵에서 반죽이 발효되어 부푸는 과정이다.",
    "example": "Account for the cooling time before packaging the bread.",
    "translation": "빵을 포장하기 전에 식히는 시간을 일정에 반영하세요."
  },
  "let's review the near-miss report before the next shift starts": {
    "name": "near miss / shift",
    "type": "문장별 학습 해설",
    "meaning": "near miss는 실제 사고로 이어지지 않았지만 사고 위험이 있었던 사건이다. shift는 교대 근무 시간대이다.",
    "example": "Report any near miss before leaving the site.",
    "translation": "현장을 떠나기 전에 아차사고가 있었다면 보고하세요."
  },
  "can you tell me where the pain started": {
    "name": "where + 주어 + 동사",
    "type": "문장별 학습 해설",
    "meaning": "tell me 뒤의 where절은 통증이 처음 발생한 위치를 묻는 간접의문문이다.",
    "example": "Can you tell me when the dizziness began?",
    "translation": "어지럼증이 언제 시작됐는지 알려 주시겠어요?"
  },
  "we can arrange an interpreter for your intake appointment": {
    "name": "intake appointment",
    "type": "문장별 학습 해설",
    "meaning": "기관에서 서비스를 시작하기 전에 기본 정보와 필요 사항을 확인하는 초기 상담 예약이다.",
    "example": "Bring your paperwork to the intake appointment.",
    "translation": "초기 상담에 필요한 서류를 가져오세요."
  },
  "let's put the blocks back before we start circle time": {
    "name": "put back / circle time",
    "type": "문장별 학습 해설",
    "meaning": "put back은 제자리에 돌려놓다라는 구동사이다. circle time은 유아들이 원형으로 모여 이야기하거나 활동하는 시간이다.",
    "example": "Put the crayons back before story time.",
    "translation": "이야기 시간이 시작되기 전에 크레용을 제자리에 두자."
  },
  "we need to label these slides before storing them": {
    "name": "label / slide",
    "type": "문장별 학습 해설",
    "meaning": "label은 식별표를 붙이다라는 동사이고 slides는 이 문맥에서 현미경용 슬라이드 표본이다. before storing은 보관에 앞선 순서를 표시한다.",
    "example": "Label each specimen before placing it in the cabinet.",
    "translation": "각 표본을 보관장에 넣기 전에 라벨을 붙이세요."
  },
  "let's add a regression test for the expired session": {
    "name": "regression test / expired session",
    "type": "문장별 학습 해설",
    "meaning": "regression test는 변경 후 기존 기능이 다시 고장 나지 않았는지 확인하는 테스트이다. expired session은 유효 시간이 지난 로그인 세션이다.",
    "example": "Add a test for signing in after the session expires.",
    "translation": "세션이 만료된 뒤 다시 로그인하는 테스트를 추가하세요."
  },
  "we should review the cash flow assumptions behind the forecast": {
    "name": "assumptions behind / cash flow",
    "type": "문장별 학습 해설",
    "meaning": "예측치의 근거가 된 현금흐름 관련 가정이라는 뜻이다. behind는 여기서 판단을 뒷받침하는 근거를 나타낸다.",
    "example": "Review the sales assumptions behind the budget.",
    "translation": "예산의 근거가 된 매출 가정을 검토하세요."
  },
  "does the ringing get louder in quiet rooms": {
    "name": "ringing / get + 비교급",
    "type": "문장별 학습 해설",
    "meaning": "ringing은 청각 문맥에서 귀에서 들리는 울림이나 이명이다. get louder는 더 크게 들리게 되다라는 변화 표현이다.",
    "example": "Does the buzzing become more noticeable at night?",
    "translation": "밤에 윙윙거리는 소리가 더 두드러지나요?"
  },
  "let's compare the time sheets with the payroll records": {
    "name": "compare A with B / time sheet",
    "type": "문장별 학습 해설",
    "meaning": "두 기록을 대조한다는 뜻이다. time sheet는 근무시간 기록표이고 payroll records는 급여 관련 기록이다.",
    "example": "Compare the overtime entries with the approved schedules.",
    "translation": "초과근무 내역을 승인된 일정과 대조하세요."
  },
  "let's compare the local display with the signal in the control room": {
    "name": "local display / control room",
    "type": "문장별 학습 해설",
    "meaning": "local display는 현장 기기 표시값을, control room은 중앙 제어실을 뜻한다. compare with는 두 값의 일치 여부를 확인하는 맥락이다.",
    "example": "Compare the gauge reading with the value on the operator screen.",
    "translation": "계기 표시값을 운전자 화면의 값과 대조하세요."
  },
  "we need to record the purity of each reagent used in the experiment": {
    "name": "purity / reagent",
    "type": "문장별 학습 해설",
    "meaning": "purity는 물질의 순도, reagent는 화학 반응이나 분석에 쓰는 시약이다. used in the experiment는 시약을 꾸미는 과거분사구이다.",
    "example": "Record the concentration of the solution used for calibration.",
    "translation": "교정에 사용한 용액의 농도를 기록하세요."
  },
  "we should explain why the experience differs from our forecast": {
    "name": "differ from / experience",
    "type": "문장별 학습 해설",
    "meaning": "differ from은 무엇과 다르다라는 뜻이다. 보험계리 문맥에서 experience는 실제 발생한 보험 실적이나 관측 결과를 뜻한다.",
    "example": "Actual claim experience differed from our assumptions.",
    "translation": "실제 보험금 청구 실적은 우리의 가정과 달랐습니다."
  },
  "we can arrange a table for photographs and personal keepsakes": {
    "name": "keepsake / arrange",
    "type": "문장별 학습 해설",
    "meaning": "keepsake는 추억을 간직하기 위한 물건이나 유품이다. arrange a table은 탁자를 마련하다라는 뜻이다.",
    "example": "We can provide a display area for family mementos.",
    "translation": "가족의 추억이 담긴 물건을 전시할 공간을 마련해 드릴 수 있습니다."
  }
};
Object.assign(target,notes);
})();

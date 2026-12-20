// Preserve earlier sentence-specific notes; add only missing keys.
(function(){
  const target=window.jessyGrammarExtra=window.jessyGrammarExtra||{};
  const notes={
  "i'm looking for a gentle facial cleanser": {
    "name": "gentle facial cleanser",
    "type": "문장별 학습 해설",
    "meaning": "gentle은 자극이 적고 순하다는 뜻이며 facial은 얼굴에 사용하는 제품임을 나타낸다. cleanser는 세정제다.",
    "example": "I need a gentle cleanser that doesn't leave my skin feeling tight.",
    "translation": "세안 후 피부가 당기지 않는 순한 세안제가 필요해요."
  },
  "which moisturizer is best for oily skin": {
    "name": "best for + 대상",
    "type": "문장별 학습 해설",
    "meaning": "best for는 특정 대상에게 가장 적합하다는 뜻이다. oily skin은 유분이 많은 지성 피부를 가리킨다.",
    "example": "Which lotion is best for dry skin in winter?",
    "translation": "겨울철 건성 피부에는 어떤 로션이 가장 좋나요?"
  },
  "do you carry fragrance-free skincare products": {
    "name": "fragrance-free",
    "type": "문장별 학습 해설",
    "meaning": "fragrance-free는 향료를 넣지 않았다는 제품 표현이다. carry는 매장에서 제품을 취급한다는 뜻이다.",
    "example": "Do you carry fragrance-free hand cream?",
    "translation": "향료를 넣지 않은 핸드크림을 판매하나요?"
  },
  "is this product suitable for sensitive skin": {
    "name": "suitable for",
    "type": "문장별 학습 해설",
    "meaning": "suitable for는 대상에 적합하다는 뜻이다. sensitive skin은 자극에 민감한 피부다.",
    "example": "Is this cleanser suitable for daily use?",
    "translation": "이 세안제는 매일 사용하기에 적합한가요?"
  },
  "could you show me the ingredient list": {
    "name": "ingredient list",
    "type": "문장별 학습 해설",
    "meaning": "ingredient list는 제품에 들어 있는 성분의 목록이다. show me는 show + 사람 + 사물의 4형식이다.",
    "example": "Could you show me the ingredient list on the box?",
    "translation": "상자에 적힌 성분표를 보여 주시겠어요?"
  },
  "does this serum contain vitamin c": {
    "name": "contain + 성분",
    "type": "문장별 학습 해설",
    "meaning": "contain은 내부에 무엇을 함유한다는 타동사다. serum은 화장품 문맥에서 특정 성분을 담은 세럼을 뜻한다.",
    "example": "Does this moisturizer contain ceramides?",
    "translation": "이 보습제에는 세라마이드가 들어 있나요?"
  },
  "what is the spf of this sunscreen": {
    "name": "SPF",
    "type": "문장별 학습 해설",
    "meaning": "SPF는 sun protection factor의 약어로 주로 UVB에 대한 자외선 차단 지수를 뜻한다. of는 어떤 제품의 지수인지 연결한다.",
    "example": "Where can I find the SPF rating on this label?",
    "translation": "이 라벨에서 SPF 지수를 어디에서 확인할 수 있나요?"
  },
  "does this sunscreen leave a white cast": {
    "name": "leave a white cast",
    "type": "문장별 학습 해설",
    "meaning": "leave는 사용 후 흔적을 남긴다는 뜻이다. white cast는 자외선 차단제 등이 피부를 희게 보이게 하는 백탁이다.",
    "example": "This sunscreen leaves a slight white cast around my hairline.",
    "translation": "이 자외선 차단제는 헤어라인 주변에 약간의 백탁을 남겨요."
  },
  "could you recommend a foundation for my skin tone": {
    "name": "foundation for my skin tone",
    "type": "문장별 학습 해설",
    "meaning": "foundation은 여기서 피부색을 보정하는 베이스 화장품이다. for는 제품이 맞아야 할 대상을 나타낸다.",
    "example": "Could you match this foundation to my skin tone?",
    "translation": "이 파운데이션을 제 피부색에 맞춰 주시겠어요?"
  },
  "can you help me identify my undertone": {
    "name": "help + 목적어 + 동사원형",
    "type": "문장별 학습 해설",
    "meaning": "help me identify는 제가 파악하도록 돕는다는 구조다. undertone은 피부 표면색 아래에서 느껴지는 기본 색조다.",
    "example": "Could you help me figure out whether my undertone is warm or cool?",
    "translation": "제 피부 언더톤이 웜톤인지 쿨톤인지 파악하도록 도와주시겠어요?"
  },
  "may i swatch this lipstick on my hand": {
    "name": "swatch + 화장품",
    "type": "문장별 학습 해설",
    "meaning": "swatch는 화장품 색을 소량 발라 확인한다는 동사로 쓰인다. May I는 정중하게 허락을 구하는 표현이다.",
    "example": "May I swatch these two shades side by side?",
    "translation": "이 두 색상을 나란히 발색해 봐도 될까요?"
  },
  "is there a disposable applicator available": {
    "name": "disposable applicator",
    "type": "문장별 학습 해설",
    "meaning": "disposable은 한 번 쓰고 버리는이라는 형용사다. applicator는 화장품을 바르는 도구다.",
    "example": "Could I use a disposable applicator to try the lip gloss?",
    "translation": "립글로스를 시험해 보려고 일회용 도구를 사용해도 될까요?"
  },
  "does this foundation have a matte finish": {
    "name": "matte finish",
    "type": "문장별 학습 해설",
    "meaning": "matte는 광택이 적다는 뜻이고 finish는 화장 후 나타나는 표면의 마무리감을 말한다.",
    "example": "I prefer a matte finish rather than a shiny one.",
    "translation": "광택이 있는 마무리보다 매트한 마무리를 선호해요."
  },
  "how much coverage does this concealer provide": {
    "name": "coverage",
    "type": "문장별 학습 해설",
    "meaning": "coverage는 화장품이 잡티나 피부색 차이를 가려 주는 정도이며 이 문맥에서는 불가산명사다.",
    "example": "Does this concealer offer enough coverage for dark circles?",
    "translation": "이 컨실러는 다크서클을 가릴 만큼 커버력이 있나요?"
  },
  "do you have waterproof mascara": {
    "name": "waterproof mascara",
    "type": "문장별 학습 해설",
    "meaning": "waterproof는 물에 견디도록 만들어졌다는 형용사다. mascara는 속눈썹에 바르는 마스카라다.",
    "example": "Is this waterproof mascara difficult to remove?",
    "translation": "이 워터프루프 마스카라는 지우기 어렵나요?"
  },
  "which eyebrow pencil matches my hair color": {
    "name": "match + 색상",
    "type": "문장별 학습 해설",
    "meaning": "match는 색상이나 스타일이 서로 잘 어울린다는 뜻이다. 주어가 Which eyebrow pencil이므로 matches를 쓴다.",
    "example": "Which shade matches my natural eyebrow color?",
    "translation": "어떤 색상이 제 원래 눈썹 색과 어울리나요?"
  },
  "could you show me a neutral eyeshadow palette": {
    "name": "neutral eyeshadow palette",
    "type": "문장별 학습 해설",
    "meaning": "neutral은 특정 색조가 강하지 않은 무난한 색상이라는 뜻이다. palette는 여러 색을 모아 놓은 화장품 팔레트다.",
    "example": "I'm looking for a neutral palette with a few darker shades.",
    "translation": "어두운 색상이 몇 가지 들어 있는 뉴트럴 팔레트를 찾고 있어요."
  },
  "does this lip tint transfer easily": {
    "name": "transfer",
    "type": "문장별 학습 해설",
    "meaning": "transfer는 여기서 입술에 바른 색이 컵이나 다른 표면에 묻어나는 것을 뜻한다. easily는 그 정도를 나타낸다.",
    "example": "Does the lipstick transfer onto a coffee cup?",
    "translation": "이 립스틱은 커피잔에 묻어나나요?"
  },
  "what is the difference between these two primers": {
    "name": "difference between A and B",
    "type": "문장별 학습 해설",
    "meaning": "between A and B는 두 대상 사이의 차이를 비교할 때 쓴다. primer는 본 화장 전에 사용하는 베이스 제품이다.",
    "example": "What's the difference between a hydrating primer and a mattifying primer?",
    "translation": "보습 프라이머와 유분을 줄이는 프라이머의 차이는 무엇인가요?"
  },
  "do you sell makeup remover for waterproof products": {
    "name": "remover for + 용도",
    "type": "문장별 학습 해설",
    "meaning": "remover는 무엇인가를 제거하는 제품이다. for waterproof products는 방수형 화장품을 지우는 용도를 나타낸다.",
    "example": "Do you have a remover for long-wearing lipstick?",
    "translation": "지속력이 긴 립스틱을 지우는 리무버가 있나요?"
  },
  "how should i clean this makeup brush": {
    "name": "How should I + 동사",
    "type": "문장별 학습 해설",
    "meaning": "How should I는 적절한 방법에 대한 조언을 구한다. makeup brush는 화장할 때 사용하는 붓이다.",
    "example": "How should I dry my makeup brushes after washing them?",
    "translation": "화장용 붓을 씻은 뒤 어떻게 말려야 하나요?"
  },
  "is this cosmetic product vegan": {
    "name": "vegan cosmetics",
    "type": "문장별 학습 해설",
    "meaning": "vegan은 화장품 문맥에서 동물 유래 성분을 사용하지 않는다는 의미로 쓰인다. 동물실험 여부와는 별개의 개념이다.",
    "example": "Is this lipstick made without animal-derived ingredients?",
    "translation": "이 립스틱은 동물 유래 성분 없이 만들었나요?"
  },
  "has this product been tested on animals": {
    "name": "has been tested on",
    "type": "문장별 학습 해설",
    "meaning": "현재완료 수동태 has been tested는 과거부터 현재까지 시험을 거친 사실이 있는지 묻는다. on animals는 시험 대상을 나타낸다.",
    "example": "Has the finished product been tested on animals?",
    "translation": "완제품이 동물실험을 거쳤나요?"
  },
  "what is the expiration date of this cream": {
    "name": "expiration date",
    "type": "문장별 학습 해설",
    "meaning": "expiration date는 제품의 사용기한 또는 유효기간을 뜻한다. of this cream은 기한의 대상 제품이다.",
    "example": "Where is the expiration date printed on the tube?",
    "translation": "튜브의 어디에 사용기한이 인쇄되어 있나요?"
  },
  "how long can i use this product after opening": {
    "name": "after opening",
    "type": "문장별 학습 해설",
    "meaning": "after 뒤에 동명사를 써 개봉 이후라는 시점을 나타낸다. How long은 사용 가능한 기간을 묻는다.",
    "example": "How long does this eye cream last after opening?",
    "translation": "이 아이크림은 개봉 후 얼마나 오래 사용할 수 있나요?"
  },
  "do you have travel-size skincare sets": {
    "name": "travel-size",
    "type": "문장별 학습 해설",
    "meaning": "travel-size는 여행 시 휴대하기 편하도록 소용량으로 만들어진이라는 복합형용사다.",
    "example": "Do you sell travel-size bottles of this cleanser?",
    "translation": "이 세안제의 여행용 소용량 제품을 판매하나요?"
  },
  "could i get a sample of this serum": {
    "name": "get a sample of",
    "type": "문장별 학습 해설",
    "meaning": "get a sample of는 제품을 시험해 볼 소량의 견본을 받는다는 뜻이다. Could I는 정중한 요청이다.",
    "example": "Could I get a sample of the unscented moisturizer?",
    "translation": "향이 없는 보습제 샘플을 받을 수 있을까요?"
  },
  "is a refill available for this compact": {
    "name": "refill for a compact",
    "type": "문장별 학습 해설",
    "meaning": "refill은 기존 용기에 다시 넣는 내용물 또는 교체 제품이다. compact는 휴대용 화장품 케이스를 가리킨다.",
    "example": "Is there a powder refill for this compact?",
    "translation": "이 콤팩트에 맞는 파우더 리필이 있나요?"
  },
  "can unopened cosmetics be returned": {
    "name": "unopened + 명사 / 수동태",
    "type": "문장별 학습 해설",
    "meaning": "unopened는 개봉하지 않은 상태를 뜻한다. can be returned는 반품이 가능한지 묻는 조동사 수동태다.",
    "example": "Can an unopened gift set be returned with a receipt?",
    "translation": "미개봉 선물 세트는 영수증이 있으면 반품할 수 있나요?"
  },
  "i'd like to purchase this skincare gift set": {
    "name": "purchase + 상품",
    "type": "문장별 학습 해설",
    "meaning": "purchase는 buy보다 격식 있는 구매 동사다. skincare gift set은 피부관리용 제품을 묶은 선물 세트다.",
    "example": "I'd like to purchase the smaller gift set for my sister.",
    "translation": "여동생에게 줄 더 작은 선물 세트를 구매하고 싶어요."
  },
  "i'm looking for a light everyday fragrance": {
    "name": "light everyday fragrance",
    "type": "문장별 학습 해설",
    "meaning": "light는 향이 강하지 않다는 뜻이며 everyday는 일상용이라는 형용사다. every day라는 부사구와 구별한다.",
    "example": "I want a light fragrance I can wear to work.",
    "translation": "출근할 때 사용할 수 있는 은은한 향수를 원해요."
  },
  "could you recommend a woody fragrance": {
    "name": "woody fragrance",
    "type": "문장별 학습 해설",
    "meaning": "woody는 나무나 목재를 연상시키는 향의 계열을 나타낸다. recommend 뒤에는 추천하는 제품을 바로 쓴다.",
    "example": "Could you recommend a woody fragrance with a subtle cedar note?",
    "translation": "은은한 삼나무 향이 있는 우디 향수를 추천해 주시겠어요?"
  },
  "do you have any fresh citrus scents": {
    "name": "citrus scents",
    "type": "문장별 학습 해설",
    "meaning": "citrus는 레몬, 오렌지 같은 감귤류를 연상시키는 향을 뜻한다. scent는 향 자체를 가리키는 가산명사로 쓰였다.",
    "example": "Do you have a citrus scent with a hint of grapefruit?",
    "translation": "자몽 향이 살짝 느껴지는 시트러스 향수가 있나요?"
  },
  "i prefer floral fragrances to sweet ones": {
    "name": "prefer A to B",
    "type": "문장별 학습 해설",
    "meaning": "prefer A to B는 B보다 A를 선호한다는 비교 구조다. ones는 앞의 복수명사 fragrances를 대신한다.",
    "example": "I prefer fresh fragrances to heavy ones.",
    "translation": "무거운 향보다 산뜻한 향을 선호해요."
  },
  "what are the top notes of this perfume": {
    "name": "top notes",
    "type": "문장별 학습 해설",
    "meaning": "top notes는 향수를 뿌린 직후 가장 먼저 느껴지는 향의 요소다. note는 여기서 메모가 아니라 향의 특징이다.",
    "example": "Which top notes become noticeable right after spraying?",
    "translation": "뿌린 직후 어떤 톱 노트가 느껴지나요?"
  },
  "what are its heart notes": {
    "name": "heart notes",
    "type": "문장별 학습 해설",
    "meaning": "heart notes는 처음 향이 약해진 뒤 중심이 되는 향을 뜻하며 middle notes라고도 한다. its는 그 향수의라는 뜻이다.",
    "example": "The heart notes become more noticeable after a few minutes.",
    "translation": "몇 분이 지나면 미들 노트가 더 뚜렷해져요."
  },
  "which base notes does this fragrance contain": {
    "name": "base notes",
    "type": "문장별 학습 해설",
    "meaning": "base notes는 향이 시간이 지나면서 남기는 기반 향이다. contain은 향수가 가진 향의 요소를 묻는 동사다.",
    "example": "Does this perfume have a vanilla base note?",
    "translation": "이 향수에는 바닐라 베이스 노트가 있나요?"
  },
  "could you explain the difference between eau de parfum and eau de toilette": {
    "name": "eau de parfum / eau de toilette",
    "type": "문장별 학습 해설",
    "meaning": "두 용어는 향수 제품의 유형을 나타내며 일반적으로 향료 농도에서 차이가 있다. 실제 농도는 브랜드마다 다를 수 있다.",
    "example": "Do you sell the same scent as both eau de parfum and eau de toilette?",
    "translation": "같은 향을 오드퍼퓸과 오드뚜왈렛 두 가지로 판매하나요?"
  },
  "what is the fragrance concentration": {
    "name": "fragrance concentration",
    "type": "문장별 학습 해설",
    "meaning": "concentration은 혼합물 속 향료의 농도를 뜻한다. What is로 농도 수치를 물을 수 있다.",
    "example": "Does the package indicate the fragrance concentration?",
    "translation": "포장에 향료 농도가 표시되어 있나요?"
  },
  "how long does this scent typically last": {
    "name": "typically last",
    "type": "문장별 학습 해설",
    "meaning": "typically는 일반적으로라는 빈도 부사다. last는 여기서 마지막이라는 뜻이 아니라 향이 지속된다는 자동사다.",
    "example": "How long does the scent last on a cotton shirt?",
    "translation": "면 셔츠에서는 향이 얼마나 지속되나요?"
  },
  "does this fragrance have strong projection": {
    "name": "projection",
    "type": "문장별 학습 해설",
    "meaning": "향수에서 projection은 향이 몸 주변으로 얼마나 넓게 퍼지는지를 뜻한다. 향이 지속되는 시간인 longevity와 구별한다.",
    "example": "I'm looking for a fragrance with moderate projection.",
    "translation": "발향력이 적당한 향수를 찾고 있어요."
  },
  "may i smell this perfume on a test strip": {
    "name": "test strip",
    "type": "문장별 학습 해설",
    "meaning": "test strip은 향을 시험하기 위해 향수를 뿌리는 시향지다. on은 향수가 놓인 표면을 나타낸다.",
    "example": "Could you spray a little of this perfume on a test strip?",
    "translation": "이 향수를 시향지에 조금 뿌려 주시겠어요?"
  },
  "could i test this fragrance on my wrist": {
    "name": "test + 향수 + on",
    "type": "문장별 학습 해설",
    "meaning": "test는 제품을 직접 시험한다는 뜻이며 on my wrist는 시험하는 신체 부위를 나타낸다.",
    "example": "Could I try this fragrance on my other wrist?",
    "translation": "이 향수를 반대쪽 손목에 시험해 봐도 될까요?"
  },
  "i'd like to wait for the dry-down": {
    "name": "dry-down",
    "type": "문장별 학습 해설",
    "meaning": "dry-down은 향수를 뿌린 후 시간이 지나 향이 안정되고 남은 향이 드러나는 단계다. wait for는 그 단계가 올 때까지 기다린다는 뜻이다.",
    "example": "I'd like to smell the dry-down before I decide.",
    "translation": "결정하기 전에 잔향을 맡아 보고 싶어요."
  },
  "this scent is a little too intense for me": {
    "name": "a little too + 형용사",
    "type": "문장별 학습 해설",
    "meaning": "too intense는 향의 강도가 원하는 수준을 넘는다는 뜻이다. a little은 그 정도를 완화한다.",
    "example": "This perfume is a little too sweet for everyday wear.",
    "translation": "이 향수는 매일 쓰기에는 조금 지나치게 달콤해요."
  },
  "do you have a softer version of this fragrance": {
    "name": "softer version",
    "type": "문장별 학습 해설",
    "meaning": "softer는 여기서 향의 느낌이 덜 강하고 부드럽다는 뜻의 비교급이다. version은 같은 계열의 다른 제품을 뜻한다.",
    "example": "Do you have a softer version with fewer spicy notes?",
    "translation": "향신료 계열의 향이 덜한 부드러운 버전이 있나요?"
  },
  "is this fragrance marketed as unisex": {
    "name": "be marketed as",
    "type": "문장별 학습 해설",
    "meaning": "be marketed as는 어떤 유형으로 소개·판매된다는 수동태다. unisex는 성별에 구애받지 않는 제품이라는 뜻이다.",
    "example": "Is this scent marketed as a gender-neutral fragrance?",
    "translation": "이 향수는 성별에 구애받지 않는 제품으로 판매되나요?"
  },
  "which fragrance would suit a formal evening event": {
    "name": "suit + 대상",
    "type": "문장별 학습 해설",
    "meaning": "suit는 사람이나 상황에 잘 어울린다는 타동사다. would는 예상되는 적합성을 묻는 완곡한 표현이다.",
    "example": "Which scent would suit an outdoor wedding?",
    "translation": "야외 결혼식에는 어떤 향이 어울릴까요?"
  },
  "could you recommend a fragrance for warm weather": {
    "name": "for warm weather",
    "type": "문장별 학습 해설",
    "meaning": "for는 향수를 사용할 상황을 나타낸다. warm weather는 따뜻하거나 더운 날씨를 가리키는 명사구다.",
    "example": "Could you recommend a fragrance for humid summer days?",
    "translation": "습한 여름날에 어울리는 향수를 추천해 주시겠어요?"
  },
  "do you carry niche perfume brands": {
    "name": "niche perfume brands",
    "type": "문장별 학습 해설",
    "meaning": "niche는 특정 취향이나 전문 시장을 겨냥한이라는 뜻이다. niche perfume은 전문적이고 개성 있는 향수 시장을 가리킨다.",
    "example": "Do you carry any independent niche fragrance brands?",
    "translation": "독립 니치 향수 브랜드도 취급하나요?"
  },
  "is this fragrance part of a limited collection": {
    "name": "part of a limited collection",
    "type": "문장별 학습 해설",
    "meaning": "part of는 전체 구성 중 일부라는 뜻이다. limited collection은 수량이나 판매 기간이 제한된 제품군이다.",
    "example": "Is this bottle part of a seasonal collection?",
    "translation": "이 향수병은 시즌 한정 컬렉션의 일부인가요?"
  },
  "has this perfume been reformulated": {
    "name": "has been reformulated",
    "type": "문장별 학습 해설",
    "meaning": "현재완료 수동태로 제품의 기존 배합이 변경된 적이 있는지 묻는다. reformulate는 성분이나 배합을 다시 구성한다는 뜻이다.",
    "example": "Has the original fragrance formula been changed recently?",
    "translation": "기존 향수 배합이 최근에 변경되었나요?"
  },
  "do you sell perfume discovery sets": {
    "name": "discovery set",
    "type": "문장별 학습 해설",
    "meaning": "향수에서 discovery set은 여러 향을 소량씩 시험해 볼 수 있도록 묶은 시향용 세트다.",
    "example": "Does the discovery set include a sample of every scent in this collection?",
    "translation": "시향 세트에 이 컬렉션의 모든 향 샘플이 포함되나요?"
  },
  "is a ten-milliliter travel spray available": {
    "name": "ten-milliliter travel spray",
    "type": "문장별 학습 해설",
    "meaning": "ten-milliliter는 명사 앞에서 용량을 나타내는 복합형용사로 milliliter를 단수로 쓴다. travel spray는 휴대용 분사형 향수다.",
    "example": "Do you have a five-milliliter travel spray?",
    "translation": "5밀리리터 휴대용 스프레이가 있나요?"
  },
  "can this perfume bottle be refilled": {
    "name": "can be refilled",
    "type": "문장별 학습 해설",
    "meaning": "can be + 과거분사는 어떤 작업이 가능한지 묻는 수동태다. refill은 빈 용기에 다시 채우는 것을 뜻한다.",
    "example": "Can this bottle be refilled at the store?",
    "translation": "이 병은 매장에서 다시 채울 수 있나요?"
  },
  "how should i store this fragrance": {
    "name": "store + 제품",
    "type": "문장별 학습 해설",
    "meaning": "store는 여기서 상점이 아니라 제품을 일정한 장소나 상태에 보관한다는 동사다. How should I는 적절한 방법을 묻는다.",
    "example": "Should I store this fragrance away from direct sunlight?",
    "translation": "이 향수는 직사광선을 피해 보관해야 하나요?"
  },
  "could you verify the authenticity of this perfume": {
    "name": "verify the authenticity of",
    "type": "문장별 학습 해설",
    "meaning": "verify는 확인하고 검증한다는 뜻이고 authenticity는 정품 여부 또는 진위성을 나타낸다.",
    "example": "Could you verify the authenticity of the sealed bottle?",
    "translation": "밀봉된 향수병이 정품인지 확인해 주시겠어요?"
  },
  "does the gift set include a matching body lotion": {
    "name": "matching body lotion",
    "type": "문장별 학습 해설",
    "meaning": "matching은 다른 상품과 짝을 이루거나 같은 향이라는 뜻이다. include는 구성품을 포함하는지 묻는다.",
    "example": "Does this perfume come with a matching scented lotion?",
    "translation": "이 향수에 같은 향의 로션이 함께 제공되나요?"
  },
  "can you engrave a name on the perfume bottle": {
    "name": "engrave A on B",
    "type": "문장별 학습 해설",
    "meaning": "engrave는 글자나 무늬를 표면에 새기는 동사다. A에는 새길 내용, on B에는 새길 표면을 둔다.",
    "example": "Can you engrave a short message on the cap?",
    "translation": "뚜껑에 짧은 메시지를 새겨 주실 수 있나요?"
  },
  "i'll take the fifty-milliliter bottle of this fragrance": {
    "name": "I'll take + 상품",
    "type": "문장별 학습 해설",
    "meaning": "I'll take는 매장에서 구매할 상품을 선택했다는 자연스러운 표현이다. fifty-milliliter는 명사 앞 용량 수식어다.",
    "example": "I'll take the smaller bottle so I can carry it when I travel.",
    "translation": "여행할 때 휴대할 수 있도록 더 작은 병으로 살게요."
  }
};
  for(const [key,note] of Object.entries(notes)){
    if(!Object.prototype.hasOwnProperty.call(target,key)) target[key]=note;
  }
})();

// Off script: a local asks, you answer in your own words, they react to what you said. Content and checking, no page code.
// Each question: q, the same thing asked an easier way, kinds of answer, words that help, a full answer, what the local says if asked back.
// A kind is [what to look for with the spaces taken out, reply, meaning, what they understood]. The first that fits wins, so a "no" goes before its "yes".
const CHATS = (() => {
  const FX = typeof FIX === 'undefined' ? require('./fix.js') : FIX, EV = typeof everyday === 'undefined' ? require('./logic.js').everyday : everyday;
  const LAND = typeof LANDS === 'undefined' ? require('./logic.js').LANDS : LANDS, DI = typeof DICT === 'undefined' ? require('./dict.js') : DICT;
  const abroad = LAND.source;
  const x = (q, easy, want, tense, kinds, words, long, me) => ({ q, easy, want, tense, kinds, words, long, me });
  const rounds = [
    { host: 'cafe', name: 'A quiet café', sub: 'Home, coffee and plans', ask: '사장님은요?', about: 'There are no other customers, so Rabbit has time to talk.', qs: [
      x(['어디에서 오셨어요?', 'Where are you from?'], ['어느 나라 사람이에요?', 'Which country are you from?'], 'Name a country or a city.', '', [
        ['(서울|부산|제주도?|대구|인천|한국)(에서|사람)', '아, 그래요? 저도 거기 좋아해요.', 'Oh really? I like it there too.', "you're from somewhere in Korea"],
        [abroad, '와, 반가워요! 저도 꼭 가 보고 싶어요.', "Wow, nice to meet you! I'd love to go there.", 'the country you come from'],
        ['에서왔|에서오|사람이|사람입|에서살|에살', '아, 그래요? 저도 가 보고 싶어요.', "Oh really? I'd like to go there too.", 'where you come from']],
        [['저는', 'I, as for me'], ['에서 왔어요', 'came from'], ['사람이에요', 'am a person from'], ['지금 휴가예요', "I'm on holiday now"]], ['싱가포르에서 왔어요. 지금 휴가예요.', "I'm from Singapore. I'm on holiday now."], ['저는 부산에서 왔어요.', "I'm from Busan."]),
      x(['한국 커피 어때요?', 'How do you like the coffee in Korea?'], ['커피가 맛있어요?', 'Is the coffee good?'], 'Say if it is good, bitter, cheap or expensive.', 'now', [
        ['안마|못마|커피(를|는|도)?(별로)?안좋|안좋아해|차가좋|차를|녹차', '그럼 차도 있어요. 녹차가 맛있어요.', 'We have tea too. The green tea is good.', "coffee isn't your thing"],
        ['맛없|맛이없|맛있지않|안맛있|별로|안좋|써요|쓰|쓴|싱거|진해', '아, 그래요? 다음에는 라떼를 드셔 보세요.', 'Oh really? Try a latte next time.', "the taste isn't quite right for you"],
        ['비싸|비싼|비쌉', '맞아요. 요즘 좀 비싸죠?', "That's true. It's a bit expensive these days, isn't it?", 'you find it expensive'],
        ['맛있|맛이있|좋|최고|괜찮|싸|^네', '다행이에요! 자주 오세요.', "I'm glad! Come often.", 'you like it']],
        [['맛있어요', "it's good"], ['조금', 'a little'], ['비싸요', "it's expensive"], ['그런데', 'but']], ['정말 맛있어요. 그런데 조금 비싸요.', "It's really good. But it's a little expensive."], ['저는 매일 두 잔 마셔요.', 'I drink two cups every day.']),
      x(['오늘 뭐 할 거예요?', 'What are you going to do today?'], ['오늘 어디에 가요?', 'Where are you going today?'], 'Say a place or an activity.', 'plan', [
        ['쇼핑|사러|살거|사고싶|명동|시장|백화점|화장품', '좋겠어요! 예쁜 거 많이 사세요.', 'Lucky you! Buy lots of pretty things.', "you're going shopping"],
        ['먹|맛집|식당|카페|마시|치킨|삼겹살', '맛있겠네요! 저도 배고파요.', "That sounds tasty! I'm hungry too.", "you're going to eat or drink something"],
        ['쉬|쉴|잘거|잘게|자고|잠|집|호텔|숙소|아무것도', '네, 쉬는 것도 중요해요.', 'Yes, resting matters too.', "you're taking it easy"],
        ['일해|일할|일하|회사|공부|회의|수업', '바쁘시네요. 힘내세요!', "You're busy. Good luck!", 'you have work or study'],
        ['궁|박물관|구경|남산|타워|사진|한복|북촌|홍대|강남|한강|공원|갈|가요|가고|볼|보고|봐|만날|만나|산책|걸|놀', '재미있겠네요! 사진도 많이 찍으세요.', 'That sounds fun! Take lots of photos.', "you're going out"]],
        [['갈 거예요', "I'm going to go"], ['쇼핑', 'shopping'], ['친구하고', 'with a friend'], ['쉬고 싶어요', 'I want to rest']], ['경복궁에 갈 거예요. 한복도 입고 싶어요.', "I'm going to Gyeongbokgung. I want to wear a hanbok too."], ['저는 여섯 시까지 일해요.', 'I work until six.']),
      x(['한국은 처음이세요?', 'Is this your first time in Korea?'], ['한국에 처음 왔어요?', 'Have you come to Korea for the first time?'], 'Say yes, or how many times.', '', [
        ['아니|아뇨|(?<!첫)(두|세|네|다섯)번|(?<!첫)번째|전에|또|자주|여러번|많이왔|작년', '그럼 이제 길도 잘 아시겠네요!', 'Then you must know your way around by now!', "you've been before"],
        ['처음|첫|^네|^예', '환영해요! 재미있게 지내세요.', 'Welcome! Have a great time.', "it's your first visit"]],
        [['네, 처음이에요', "yes, it's my first time"], ['아니요', 'no'], ['두 번째', 'the second time'], ['작년에', 'last year']], ['아니요, 두 번째예요. 작년에도 왔어요.', "No, it's my second time. I came last year too."], ['저는 계속 한국에 살았어요.', "I've always lived in Korea."]),
      x(['어떤 음료를 좋아하세요?', 'What drinks do you like?'], ['커피를 좋아해요, 차를 좋아해요?', 'Do you like coffee or tea?'], 'Name a drink.', 'now', [
        ['커피|아메리카노|라떼|라테|에스프레소|아아', '저도 커피 없이는 못 살아요!', "I can't live without coffee either!", "you're a coffee person"],
        ['맥주|소주|막걸리|와인|술', '하하, 그건 저녁에 드세요!', 'Haha, have that in the evening!', 'you like a real drink'],
        ['차가운|시원한|주스|쥬스|콜라|물|우유|사이다|초코|스무디|에이드|레모네이드', '시원하고 맛있죠!', "Cool and tasty, isn't it!", 'the drink you like'],
        ['녹차|홍차|말차|밀크티|차(를|가(?!운|워)|도|요|예|$)', '차 좋죠. 비 오는 날에는 더 좋아요.', "Tea is lovely. It's even better on a rainy day.", 'you like tea']],
        [['제일', 'most, best'], ['좋아해요', 'I like it'], ['매일', 'every day'], ['차가운 거', 'something cold']], ['아이스 라떼를 제일 좋아해요. 매일 마셔요.', 'I like iced lattes best. I drink one every day.'], ['저는 딸기 우유를 좋아해요.', 'I like strawberry milk.']),
    ] },
    { host: 'taxi', name: 'A long taxi ride', sub: 'Your trip, Seoul and learning Korean', ask: '기사님은요?', about: 'Traffic is slow, and Tiger loves to chat.', qs: [
      x(['여행 오셨어요?', 'Are you here on a trip?'], ['여행이에요, 일이에요?', 'Is it a trip or work?'], 'Say why you came.', '', [
        ['출장|회사|회의|일(하|해|때문|이에요|로왔|이요|이있)', '아이고, 바쁘시겠어요. 그래도 맛있는 거 많이 드세요!', 'Oh dear, you must be busy. Still, eat lots of good food!', "you're here for work"],
        ['공부|학생|유학|대학', '대단하시네요! 열심히 하세요.', 'Impressive! Study hard.', "you're here to study"],
        ['살아|살고|삽니다', '아, 그래요? 그럼 서울을 잘 아시겠네요.', 'Oh really? Then you must know Seoul well.', 'you live here'],
        ['친구|가족|만나', '아이고, 정말 반가우시겠어요!', 'Oh, you must be so happy to see them!', "you're here to see someone"],
        ['여행|휴가|놀러|관광|구경|^네|^예|주일', '좋으시겠어요! 재미있게 놀다 가세요.', 'How nice! Have fun while you are here.', "you're on a trip"]],
        [['여행 왔어요', 'I came on a trip'], ['일주일', 'one week'], ['동안', 'for, during'], ['친구를 만나러', 'to meet a friend']], ['네, 여행 왔어요. 일주일 동안 있을 거예요.', "Yes, I'm on a trip. I'll be here for a week."], ['저는 매일 서울을 여행해요, 하하!', 'I travel around Seoul every day, haha!']),
      x(['한국 음식 중에 뭐가 제일 맛있어요?', 'Which Korean food is the best?'], ['무슨 음식을 좋아해요?', 'What food do you like?'], 'Name a dish.', '', [
        ['다맛있|다좋|전부|모두', '하하, 맞아요. 다 맛있죠!', "Haha, that's right. It's all good!", 'you like everything'],
        ['불고기|삼겹살|갈비|고기|치킨|닭|족발|보쌈', '역시 고기가 최고죠!', "Meat is the best, isn't it!", "you're a meat lover"],
        ['떡볶이|김치|찌개|비빔|라면|순두부|제육|국밥', '오, 한국 입맛이시네요!', 'Oh, you have Korean taste!', 'a dish Koreans eat every day'],
        ['김밥|냉면|국수|빵|떡|만두|전(이|을|도|요)|잡채|해물|회(가|를|요|예)|빙수|삼계탕|칼국수|죽|밥', '아, 그거 진짜 맛있죠!', 'Ah, that really is good!', 'the dish you like']],
        [['제일', 'most, best'], ['맛있어요', "it's good"], ['좋아해요', 'I like it'], ['어제 먹었어요', 'I ate it yesterday']], ['삼겹살이 제일 맛있어요. 어제도 먹었어요.', 'Grilled pork belly is the best. I had it yesterday too.'], ['저는 김치찌개를 제일 좋아해요.', 'I like kimchi stew best.']),
      x(['서울 어때요?', 'How do you like Seoul?'], ['서울이 좋아요?', 'Do you like Seoul?'], 'Say what you think of it.', 'now', [
        ['안좋|별로|싫|재미없', '아, 그래요? 조용한 동네도 한번 가 보세요.', 'Oh really? Try a quiet neighbourhood too.', "you're not so sure about it"],
        ['복잡|사람.{0,6}많|차.{0,6}많|시끄|바빠|바쁜', '맞아요. 출근 시간에는 더 복잡해요.', "That's right. It's even busier in rush hour.", 'you find it busy'],
        ['추워|춥|더워|덥', '맞아요. 그래도 택시 안은 괜찮죠?', "That's right. But it's fine in the taxi, isn't it?", "you've noticed the weather"],
        ['비싸|비싼', '맞아요. 저도 그렇게 생각해요.', "That's right. I think so too.", 'you find it expensive'],
        ['좋|재미|예쁘|예뻐|예쁜|멋|편|깨끗|최고|맛있|친절|안전|커요|크|사랑|^네', '하하, 고마워요! 저도 서울을 좋아해요.', 'Haha, thank you! I like Seoul too.', 'you like it here']],
        [['재미있어요', "it's fun"], ['예뻐요', "it's pretty"], ['사람이 많아요', 'there are lots of people'], ['그런데', 'but']], ['정말 재미있어요. 그런데 사람이 너무 많아요.', "It's really fun. But there are too many people."], ['저는 삼십 년 살았어요. 서울이 제 집이에요.', "I've lived here for thirty years. Seoul is my home."]),
      x(['한국말 잘하시네요! 어디에서 배웠어요?', 'Your Korean is good! Where did you learn it?'], ['한국어를 어떻게 배웠어요?', 'How did you learn Korean?'], 'Say how or where you learned.', 'past', [
        ['학교|학원|대학|선생님|수업', '좋은 선생님을 만나셨네요!', 'You found a good teacher!', 'you learned in a class'],
        ['드라마|영화|노래|케이팝|음악|예능', '아, 재미있게 배우셨네요!', 'Ah, you learned the fun way!', 'you learned from shows or music'],
        ['친구|남편|아내|가족|엄마|아빠', '그분이 참 잘 가르쳐 주셨네요!', 'That person taught you really well!', 'someone close taught you'],
        ['앱|어플|휴대폰|핸드폰|인터넷|유튜브|온라인|혼자|집에서|책', '혼자 배웠어요? 대단하시네요!', 'You taught yourself? Impressive!', 'you learned on your own'],
        ['아니|아직|못해|못합|조금|잘못', '에이, 정말 잘하세요!', 'Oh come on, you really are good!', "you're being modest"]],
        [['혼자', 'alone, by myself'], ['앱으로', 'with an app'], ['배웠어요', 'I learned'], ['아직 잘 못해요', "I'm not good yet"]], ['아니에요, 아직 잘 못해요. 앱으로 혼자 배웠어요.', "Not at all, I'm not good yet. I learned by myself with an app."], ['저는 요즘 영어를 배워요. 너무 어려워요!', "I'm learning English these days. It's so hard!"]),
      x(['가족하고 왔어요, 혼자 왔어요?', 'Did you come with family or alone?'], ['누구하고 왔어요?', 'Who did you come with?'], 'Say who is with you.', 'past', [
        ['혼자', '용감하시네요! 혼자 여행도 재미있죠.', "You're brave! Travelling alone is fun too.", 'you came alone'],
        ['친구|동료', '친구하고 같이요? 재미있겠어요!', 'With a friend? That must be fun!', 'you came with a friend'],
        ['가족|엄마|아빠|어머니|아버지|부모|남편|아내|와이프|동생|언니|누나|오빠|형|아이|아들|딸|할머니|할아버지', '가족 여행이네요. 보기 좋아요!', "A family trip. That's lovely to see!", 'you came with family']],
        [['혼자', 'alone'], ['친구하고', 'with a friend'], ['가족하고', 'with my family'], ['같이 왔어요', 'came together']], ['친구하고 같이 왔어요. 친구는 지금 호텔에 있어요.', 'I came with a friend. My friend is at the hotel now.'], ['저는 딸이 둘 있어요.', 'I have two daughters.']),
    ] },
    { host: 'food', name: 'A seat at the table', sub: 'Taste, spice and breakfast', ask: '할머니는요?', about: 'Your food has arrived, and Grandma Bear sits down for a moment.', qs: [
      x(['맛이 어때요?', 'How does it taste?'], ['맛있어요?', 'Is it good?'], 'Say how it tastes.', 'now', [
        ['안매|안맵|맵지않', '그래요? 그럼 고추장을 더 줄게요!', "Is that so? Then I'll give you more chilli paste!", "it isn't spicy"],
        ['매워|맵|매운|매콤', '아이고, 물 좀 더 줄게요!', 'Oh dear, let me get you more water!', "it's spicy"],
        ['뜨거|뜨겁', '천천히 먹어요. 아직 뜨거워요!', "Eat slowly. It's still hot!", "it's hot"],
        ['맛없|맛이없|안맛있|별로|안좋', '아이고, 미안해요. 다른 거 줄까요?', "Oh no, I'm sorry. Shall I give you something else?", "you don't like it much"],
        ['(?<!진)짜(요|고|지|네|서|$)|싱거|너무달', '그래요? 다음에는 조금만 넣을게요.', "Is that so? I'll add just a little next time.", 'the seasoning is off for you'],
        ['맛있|좋|최고|괜찮|달아|고소|시원|^네', '고마워요! 많이 먹어요.', 'Thank you! Eat plenty.', 'you like it']],
        [['맛있어요', "it's good"], ['조금 매워요', "it's a little spicy"], ['뜨거워요', "it's hot"], ['괜찮아요', "it's fine"]], ['정말 맛있어요. 조금 맵지만 괜찮아요.', "It's really good. It's a little spicy, but it's fine."], ['나는 매일 먹어도 맛있어요.', 'I eat it every day and it still tastes good.']),
      x(['매운 거 잘 먹어요?', 'Are you good with spicy food?'], ['매운 음식 괜찮아요?', 'Is spicy food okay for you?'], 'Say yes, no or a little.', 'now', [
        ['조금(은|만)?먹|조금.{0,4}괜찮|조금.{0,3}잘|좀먹|보통', '그럼 조금만 맵게 해 줄게요.', "Then I'll make it just a little spicy.", 'you can eat it a little'],
        ['못|안|아니|아뇨|힘들|약해|없|싫', '걱정하지 마요. 안 맵게 해 줄게요.', "Don't worry. I'll make it not spicy.", "you can't eat spicy food"],
        ['조금|좀', '그럼 조금만 맵게 해 줄게요.', "Then I'll make it just a little spicy.", 'you can eat it a little'],
        ['^네|^예|잘먹|좋아|먹을수있|괜찮|물론|사랑|잘해', '우와, 한국 사람 같아요!', 'Wow, just like a Korean!', 'you like it spicy']],
        [['잘 먹어요', 'I eat it well'], ['잘 못 먹어요', "I'm not good at eating it"], ['조금', 'a little'], ['너무 매워요', "it's too spicy"]], ['조금 먹을 수 있어요. 그런데 떡볶이는 너무 매워요.', 'I can eat it a little. But tteokbokki is too spicy.'], ['나는 매운 거 없으면 못 살아요!', "I can't live without spicy food!"]),
      x(['집에서 요리해요?', 'Do you cook at home?'], ['요리를 자주 해요?', 'Do you cook often?'], 'Say how often, or what you make.', 'now', [
        ['안해|안하|못|아니|아뇨|거의|사먹|배달|시켜', '바쁘죠? 그럼 여기 자주 와요.', "You're busy, aren't you? Then come here often.", "you don't really cook"],
        ['가끔|조금|주말|때때로', '가끔 해도 좋아요. 천천히 배워요.', "Even now and then is good. You'll learn bit by bit.", 'you cook sometimes'],
        ['^네|^예|해요|합니다|자주|매일|좋아|만들|잘|파스타|볶음밥|카레', '아이고, 대단해요! 나도 한번 먹고 싶어요.', "Oh my, impressive! I'd like to try it too.", 'you cook']],
        [['가끔', 'sometimes'], ['자주', 'often'], ['만들어요', 'I make it'], ['잘 못해요', "I'm not good at it"]], ['주말에 가끔 해요. 파스타를 잘 만들어요.', "I sometimes do at weekends. I'm good at making pasta."], ['나는 매일 새벽에 시장에 가요.', 'I go to the market at dawn every day.']),
      x(['아침은 먹었어요?', 'Did you have breakfast?'], ['아침에 뭐 먹었어요?', 'What did you eat this morning?'], 'Say what you ate, or that you skipped it.', 'past', [
        ['안먹|못먹|아니|아뇨|아직|굶|커피만|없', '아이고, 그럼 안 돼요! 많이 줄게요.', "Oh dear, that won't do! I'll give you plenty.", "you haven't eaten"],
        ['^네|^예|먹었|먹고|빵|밥|라면|과일|계란|우유|시리얼|토스트|샌드위치|바나나|커피', '잘했어요. 그래도 더 먹어요!', 'Well done. But have some more!', 'you had breakfast']],
        [['먹었어요', 'I ate'], ['안 먹었어요', "I didn't eat"], ['빵하고 과일', 'bread and fruit'], ['호텔에서', 'at the hotel']], ['네, 호텔에서 빵하고 과일을 먹었어요.', 'Yes, I had bread and fruit at the hotel.'], ['나는 여섯 시에 벌써 먹었어요.', 'I already ate at six.']),
      x(['한국에 친구 있어요?', 'Do you have friends in Korea?'], ['한국 사람 친구가 있어요?', 'Do you have any Korean friends?'], 'Say yes or no, and how many.', 'now', [
        ['(?<!밖에)없|아니|아뇨|아직', '그럼 내가 친구 해 줄게요!', "Then I'll be your friend!", "you don't have friends here yet"],
        ['있|^네|^예|많|명', '잘됐네요. 다음에 같이 와요.', "That's good. Come together next time.", 'you have friends here']],
        [['있어요', 'I have, there is'], ['없어요', "I don't have, there isn't"], ['한 명', 'one person'], ['아직', 'not yet']], ['네, 한 명 있어요. 내일 같이 밥을 먹을 거예요.', "Yes, I have one. We're going to eat together tomorrow."], ['나는 이 동네에 친구가 많아요.', 'I have lots of friends in this neighbourhood.']),
    ] },
    { host: 'store', name: 'Late-night snacks', sub: 'Weather, snacks and your day', ask: '사장님은요?', about: "It's late, the store is empty, and Penguin wants company.", qs: [
      x(['밖에 추워요?', 'Is it cold outside?'], ['지금 밖이 추워요?', 'Is it cold out there now?'], 'Say what the weather is like.', 'now', [
        ['비가|비와|비도|눈이|눈와|눈도|비$', '아, 우산은 저기 있어요!', 'Ah, the umbrellas are over there!', "it's raining or snowing"],
        ['안추|춥지않|아니|아뇨|더워|덥|따뜻', '그래요? 저는 추운 날씨가 좋아요.', 'Really? I like cold weather.', "it isn't cold"],
        ['추워|춥|추운|바람|쌀쌀|^네|^예', '따뜻한 캔 커피 있어요. 하나 드셔 보세요!', 'We have hot canned coffee. Try one!', "it's cold"],
        ['괜찮|좋|시원', '그래요? 저는 추운 날씨가 좋아요.', 'Really? I like cold weather.', 'the weather is fine']],
        [['너무 추워요', "it's too cold"], ['안 추워요', "it isn't cold"], ['바람이 불어요', "it's windy"], ['비가 와요', "it's raining"]], ['네, 너무 추워요. 바람도 많이 불어요.', "Yes, it's too cold. It's very windy too."], ['저는 펭귄이라서 하나도 안 추워요!', "I'm a penguin, so I'm not cold at all!"]),
      x(['무슨 과자를 좋아하세요?', 'What snacks do you like?'], ['단 거 좋아해요, 짠 거 좋아해요?', 'Do you like sweet things or salty things?'], 'Name a snack, or say sweet or salty.', 'now', [
        ['안먹|안좋아|별로|다이어트', '우와, 저는 못 참아요!', "Wow, I can't resist them!", "you don't eat snacks"],
        ['초코|초콜|단거|단것|달|사탕|케이크|쿠키|빼빼로|젤리|아이스크림|빵', '저도 단 거 정말 좋아해요!', 'I really love sweet things too!', 'you like sweet things'],
        ['짠|새우|감자|칩|김|매운|오징어|팝콘|땅콩|라면', '밤에 먹으면 더 맛있죠!', "It's even better at night!", 'you like salty things']],
        [['단 거', 'something sweet'], ['짠 거', 'something salty'], ['초콜릿', 'chocolate'], ['제일 좋아해요', 'I like it best']], ['초콜릿을 제일 좋아해요. 매일 조금씩 먹어요.', 'I like chocolate best. I eat a little every day.'], ['저는 새우 맛을 제일 좋아해요.', 'I like shrimp flavour best.']),
      x(['이 근처에 사세요?', 'Do you live near here?'], ['집이 가까워요?', 'Is your home close?'], 'Say where you are staying.', 'now', [
        ['호텔|숙소|여행|게스트|에어비앤비|관광', '아, 여행 오셨어요? 좋은 시간 보내세요!', "Ah, you're travelling? Have a good time!", "you're visiting"],
        ['아니|아뇨|멀|안살|안가까', '아, 그러시군요. 조심히 가세요!', 'Ah, I see. Get home safely!', "you don't live nearby"],
        ['^네|^예|살아|삽니다|가까|근처|앞|옆|바로|분', '그럼 자주 뵙겠네요. 반가워요!', "Then I'll see you often. Nice to meet you!", 'you live nearby']],
        [['근처', 'nearby'], ['호텔에 있어요', "I'm at a hotel"], ['여행 왔어요', 'I came on a trip'], ['멀어요', "it's far"]], ['아니요, 여행 왔어요. 근처 호텔에 있어요.', "No, I'm on a trip. I'm at a hotel nearby."], ['네, 저는 걸어서 오 분 걸려요.', "Yes, it takes me five minutes on foot."]),
      x(['오늘 뭐 했어요?', 'What did you do today?'], ['오늘 재미있었어요? 뭐 했어요?', 'Was today fun? What did you do?'], 'Say one thing you did.', 'past', [
        ['일했|일을|일하|공부|회사|회의|수업', '고생하셨어요. 푹 쉬세요!', 'You worked hard. Get a good rest!', 'you worked or studied'],
        ['먹|마셨|마시|술|맥주|치킨|식당|맛집|카페', '맛있었겠네요! 물도 많이 드세요.', 'That must have been good! Drink lots of water too.', 'you had something good to eat or drink'],
        ['잤|자고|쉬었|쉬어|쉬|집|티비|게임|아무것도', '잘하셨어요. 쉬는 날도 필요해요.', 'Good for you. We need days off too.', 'you had a quiet day'],
        ['친구|만났|놀|노래|영화|콘서트|클럽|봤|구경|갔|걸었|쇼핑|샀|사진|산책|궁|탔', '재미있었겠네요! 그래도 푹 쉬세요.', 'That must have been fun! Still, get a good rest.', 'you were out and about']],
        [['갔어요', 'I went'], ['먹었어요', 'I ate'], ['친구하고', 'with a friend'], ['재미있었어요', 'it was fun']], ['친구하고 노래방에 갔어요. 정말 재미있었어요.', 'I went to a singing room with a friend. It was really fun.'], ['저는 하루 종일 일했어요.', 'I worked all day.']),
      x(['요즘 뭐 보세요?', 'What are you watching these days?'], ['드라마를 봐요, 영화를 봐요?', 'Do you watch dramas or films?'], 'Say what you watch.', 'now', [
        ['안봐|안보|시간.{0,2}없|바빠|아무것도|없어', '바쁘시군요. 건강 조심하세요!', "You're busy. Look after your health!", "you don't watch much"],
        ['드라마|넷플릭스|예능|시리즈', '저도 드라마 보면 잠을 못 자요!', "I can't sleep once I start a drama either!", 'you watch dramas or shows'],
        ['영화|극장', '영화는 역시 팝콘이죠. 저기 있어요!', "Films need popcorn. It's over there!", 'you watch films'],
        ['유튜브|영상|틱톡|뉴스|축구|야구|스포츠|애니|만화|책|방송', '아, 저도 자주 봐요. 시간이 빨리 가죠!', "Ah, I often do too. Time flies, doesn't it!", 'what you watch or read']],
        [['드라마', 'a TV drama'], ['영화', 'a film'], ['자주 봐요', 'I often watch'], ['재미있어요', "it's fun"]], ['요즘 한국 드라마를 봐요. 조금 어렵지만 재미있어요.', "I'm watching a Korean drama these days. It's a little hard, but it's fun."], ['저는 요리 방송을 자주 봐요.', 'I often watch cooking shows.']),
    ] },
    { host: 'street', name: 'Waiting to cross', sub: 'Getting around and weekends', ask: '진도 씨는요?', about: 'The light is red, and Jindo turns to you with a smile.', qs: [
      x(['서울에서 어디 가 봤어요?', 'Where have you been in Seoul?'], ['서울에서 어디에 갔어요?', 'Where did you go in Seoul?'], 'Name one place.', 'past', [
        ['아직|안가|못가|없', '그럼 경복궁부터 가 보세요. 아주 예뻐요!', "Then start with Gyeongbokgung. It's very pretty!", "you haven't been anywhere yet"],
        ['한강|남산|타워|공원|산(에|을|이|도)', '밤에 가면 더 예뻐요!', "It's even prettier at night!", 'a place with a view'],
        ['궁|북촌|인사동|한옥|박물관|미술관|절', '오, 저도 거기 좋아해요. 사진이 잘 나오죠!', 'Oh, I like it there too. Photos come out well!', 'a place with history'],
        ['홍대|강남|명동|이태원|성수|동대문|시장|잠실|롯데|신촌|종로|건대|코엑스|을지로|망원', '거기 맛집이 정말 많아요!', 'There are so many good places to eat there!', 'a lively part of town']],
        [['가 봤어요', "I've been to"], ['아직', 'not yet'], ['경복궁', 'Gyeongbokgung Palace'], ['사람이 많았어요', 'there were lots of people']], ['어제 경복궁에 가 봤어요. 사람이 많았지만 좋았어요.', 'I went to Gyeongbokgung yesterday. It was crowded, but I liked it.'], ['저는 안 가 본 곳이 없어요!', "There's nowhere I haven't been!"]),
      x(['길 찾기 어때요?', 'How do you find getting around?'], ['길이 어려워요?', 'Is it hard to find your way?'], 'Say if it is easy or hard.', 'now', [
        ['안어려|안힘|안복잡|어렵지않|안어렵|쉬|쉽|괜찮|편|좋|잘찾', '와, 길을 잘 찾으시네요!', "Wow, you're good at finding your way!", 'you manage fine'],
        ['어려|어렵|힘들|복잡|잃|못찾|몰라|모르|^네', '그럴 때는 저한테 물어보세요!', 'When that happens, just ask me!', 'you find it hard'],
        ['지도|앱|지하철|버스|휴대폰|핸드폰', '좋은 방법이에요. 저도 자주 봐요.', "That's a good way. I often look too.", 'what you use to get around']],
        [['어려워요', "it's hard"], ['괜찮아요', "it's fine"], ['지도 앱', 'a map app'], ['지하철이 편해요', 'the subway is convenient']], ['조금 어려워요. 그래서 지도 앱을 자주 봐요.', "It's a little hard. So I often look at a map app."], ['저는 진돗개라서 길을 잘 찾아요!', "I'm a Jindo dog, so I'm good at finding my way!"]),
      x(['오늘 많이 걸었어요?', 'Did you walk a lot today?'], ['다리가 아파요?', 'Do your legs hurt?'], 'Say how long, or how you feel.', 'past', [
        ['아니|아뇨|안걸|별로|안아|안힘|택시|버스|지하철|조금만|조금걸', '다행이네요. 이 동네는 걷기 좋아요.', "That's good. This area is nice to walk in.", "you didn't walk much"],
        ['^네|^예|많이|걸었|아파|아프|힘들|피곤|시간|만보|조금', '저기 의자가 있어요. 좀 쉬세요!', 'There are some seats over there. Have a rest!', "you've walked a lot"]],
        [['많이 걸었어요', 'I walked a lot'], ['세 시간', 'three hours'], ['다리가 아파요', 'my legs hurt'], ['버스를 탔어요', 'I took the bus']], ['네, 세 시간 걸었어요. 다리가 조금 아파요.', 'Yes, I walked for three hours. My legs hurt a little.'], ['저는 매일 만 보 걸어요.', 'I walk ten thousand steps every day.']),
      x(['주말에 보통 뭐 해요?', 'What do you usually do at weekends?'], ['토요일에 보통 뭐 해요?', 'What do you usually do on Saturdays?'], 'Say one or two things you do.', 'now', [
        ['일해|일하|일을|공부|회사', '주말에도요? 정말 바쁘시네요.', "Even at weekends? You're really busy.", 'you work or study'],
        ['운동|수영|축구|농구|등산|산에|달리|뛰|자전거|요가|헬스|걸|산책|테니스', '건강에 좋겠네요! 저도 산책을 좋아해요.', 'That must be good for you! I like walks too.', 'you keep active'],
        ['친구|만나|쇼핑|카페|먹|놀|여행|영화|가요|갑니다', '재미있겠네요! 스트레스도 풀리죠.', "That sounds fun! It's good for stress too.", 'you go out'],
        ['자요|잠|쉬|집|청소|빨래|게임|책|드라마|티비|텔레비전|요리|음악|유튜브|아무것도', '집에서 쉬는 게 최고죠!', 'Resting at home is the best!', 'you stay in']],
        [['보통', 'usually'], ['가끔', 'sometimes'], ['집에서 쉬어요', 'I rest at home'], ['친구를 만나요', 'I meet friends']], ['보통 집에서 쉬어요. 가끔 친구를 만나요.', 'I usually rest at home. Sometimes I meet friends.'], ['저는 주말마다 한강에서 뛰어요.', 'I run by the Han River every weekend.']),
      x(['다음에는 어디에 가고 싶어요?', 'Where do you want to go next?'], ['내일은 어디에 가요?', 'Where are you going tomorrow?'], 'Name a place.', 'plan', [
        ['부산|제주|바다|강릉|속초|해운대|여수', '바다가 정말 예뻐요. 해산물도 꼭 드세요!', 'The sea is really pretty. Do try the seafood too!', "you're heading for the sea"],
        ['아직|모르|몰라', '그럼 천천히 생각해 보세요.', 'Then take your time and think about it.', "you haven't decided"],
        ['집|호텔|공항|숙소|돌아가', '피곤하시죠? 조심히 가세요!', "You must be tired. Get there safely!", "you're heading back"],
        ['서울|홍대|강남|명동|남산|한강|궁|시장|경주|전주|북촌|인사동|공원|박물관|타워|카페|식당|' + abroad, '좋은 생각이에요! 재미있게 다녀오세요.', 'Good idea! Have a great time there.', 'where you want to go'],
        ['가고싶|갈거|갈게|가요|가려고|갑니다', '좋은 생각이에요! 재미있게 다녀오세요.', 'Good idea! Have a great time there.', 'you want to go somewhere']],
        [['가고 싶어요', 'I want to go'], ['부산', 'Busan'], ['바다', 'the sea'], ['아직 몰라요', "I don't know yet"]], ['부산에 가고 싶어요. 바다를 보고 싶어요.', 'I want to go to Busan. I want to see the sea.'], ['저는 제주도에 가고 싶어요.', 'I want to go to Jeju Island.']),
    ] },
    { host: 'river', name: 'Getting closer', sub: 'Hobbies, birthdays and good memories', ask: '나비 씨는요?', about: 'You and Nabi are sitting by the river with snacks.', qs: [
      x(['취미가 뭐예요?', "What's your hobby?"], ['뭐 하는 거 좋아해요?', 'What do you like doing?'], 'Say something you enjoy.', 'now', [
        ['없', '괜찮아요. 천천히 찾으면 돼요.', "That's fine. You can take your time finding one.", "you don't have one"],
        ['자는|낮잠|잠|자요|쉬', '하하, 저하고 똑같아요!', 'Haha, just like me!', 'you like to rest'],
        ['여행', '저도 여행을 좋아해요. 부산이 제일 좋았어요.', 'I like travelling too. I liked Busan best.', 'you like to travel'],
        ['음악|노래|피아노|기타|춤|케이팝|콘서트|댄스', '멋있어요! 저도 음악을 좋아해요.', 'Cool! I like music too.', "you're into music"],
        ['운동|수영|축구|농구|등산|달리|뛰|자전거|요가|헬스|산책|테니스|야구|걷', '대단해요! 저는 운동을 잘 못해요.', "Impressive! I'm not good at sports.", 'you like to be active'],
        ['사진|그림|요리|빵|베이킹|뜨개|만들|그리', '우와, 저도 보고 싶어요!', "Wow, I'd like to see it too!", 'you like making things'],
        ['영화|드라마|책|읽|독서|게임|만화|유튜브|보는', '저도요! 집에서 쉴 때 최고예요.', "Me too! It's the best when you're resting at home.", 'you like something cosy'],
        ['한국어|공부|배우', '와, 그래서 한국말을 잘하네요!', "Wow, that's why your Korean is good!", 'you like learning'],
        ['쇼핑|먹|친구|카페', '재미있죠! 다음에 같이 가요.', "It's fun! Let's go together next time.", 'you like going out']],
        [['제 취미는', 'my hobby is'], ['사진 찍기', 'taking photos'], ['듣는 거 좋아해요', 'I like listening to'], ['주말마다', 'every weekend']], ['제 취미는 요리예요. 주말마다 친구하고 요리해요.', 'My hobby is cooking. I cook with a friend every weekend.'], ['제 취미는 낮잠이에요.', 'My hobby is napping.']),
      x(['생일이 언제예요?', 'When is your birthday?'], ['몇 월에 태어났어요?', 'What month were you born in?'], 'Say the month, and the day if you like.', '', [
        ['오늘|내일|어제|이번주|지난주|다음주', '정말요? 생일 축하해요!', 'Really? Happy birthday!', "it's right about now"],
        ['월|\\d|크리스마스|설날|추석', '기억할게요! 그때 꼭 축하해 줄게요.', "I'll remember! I'll be sure to wish you a happy birthday.", 'the date'],
        ['봄|여름|가을|겨울', '좋은 계절이네요!', "That's a nice season!", 'the season']],
        [['제 생일은', 'my birthday is'], ['오월', 'May'], ['오 일', 'the fifth'], ['여름', 'summer']], ['제 생일은 오월 오 일이에요. 어린이날이에요!', "My birthday is the fifth of May. It's Children's Day!"], ['제 생일은 구월 구 일이에요.', 'My birthday is the ninth of September.']),
      x(['동물 좋아해요?', 'Do you like animals?'], ['고양이 좋아해요?', 'Do you like cats?'], 'Say yes or no, or name an animal.', 'now', [
        ['안좋|안키|싫|무서|별로|아니|아뇨|알레르기|못키', '괜찮아요. 저는 조용한 고양이예요.', "That's okay. I'm a quiet cat.", "you're not so keen, or can't keep one"],
        ['고양이|냥', '정말요? 우리 잘 맞네요!', 'Really? We get on well!', 'you like cats'],
        ['강아지|개(를|도|가|는|요|예)|진돗개', '강아지도 귀엽죠. 그래도 고양이가 최고예요!', 'Dogs are cute too. But cats are the best!', 'you like dogs'],
        ['^네|^예|좋아|토끼|펭귄|곰|호랑이|키우|귀여|새|물고기|햄스터', '저도요! 동물은 다 귀여워요.', 'Me too! All animals are cute.', 'you like animals']],
        [['강아지', 'a dog, a puppy'], ['고양이', 'a cat'], ['키워요', 'I keep, I raise'], ['귀여워요', "it's cute"]], ['네, 강아지를 좋아해요. 집에서 한 마리 키워요.', 'Yes, I like dogs. I have one at home.'], ['저는 고양이가 제일 좋아요. 저도 고양이니까요!', "I like cats best. I'm a cat too, after all!"]),
      x(['요즘 어떻게 지내요?', 'How have you been lately?'], ['요즘 잘 지내요?', 'Are you doing well these days?'], 'Say how you are, and why.', 'now', [
        ['안바|바쁘지않', '다행이에요! 저도 기분이 좋아요.', "I'm glad! I'm in a good mood too.", "you're taking it easy"],
        ['힘들|피곤|아파|아프|안좋|못지|별로|스트레스|슬프|슬퍼|외로', '그래요? 오늘은 푹 쉬세요. 제가 응원할게요!', "Really? Get a good rest today. I'm cheering for you!", "it's been hard"],
        ['바빠|바쁘|바쁩|일이많', '바빠도 밥은 꼭 챙겨 드세요!', "Even when you're busy, be sure to eat!", "you've been busy"],
        ['잘|좋|재미|행복|괜찮|^네|여행|즐거', '다행이에요! 저도 기분이 좋아요.', "I'm glad! I'm in a good mood too.", "you're doing well"],
        ['그냥|똑같|비슷|그저', '저도 그래요. 그래도 같이 있으니까 좋네요.', "Same here. But it's nice to be together.", 'nothing much is new']],
        [['잘 지내요', "I'm doing well"], ['좀 바빠요', "I'm a bit busy"], ['피곤해요', "I'm tired"], ['그냥 그래요', 'so-so']], ['요즘 좀 바빠요. 그래도 재미있게 지내요.', "I'm a bit busy these days. But I'm having fun."], ['저는 요즘 잠만 자요.', "I've been doing nothing but sleeping lately."]),
      x(['한국에서 뭐가 제일 재미있었어요?', 'What was the most fun in Korea?'], ['한국에서 뭐가 좋았어요?', 'What did you like in Korea?'], 'Say one thing you enjoyed.', 'past', [
        ['다재미|다좋|전부|모두', '하하, 저도 기뻐요!', "Haha, I'm happy too!", 'you liked all of it'],
        ['콘서트|노래방|공연|케이팝|노래', '우와, 저도 가고 싶었어요!', 'Wow, I wanted to go too!', 'you enjoyed the music'],
        ['친구|사람|만나|만난|이야기|얘기|나비', '저도 친구를 만나서 정말 좋아요!', "I'm really happy to have met a friend too!", 'you liked the people'],
        ['먹|음식|식당|맛집|치킨|삼겹살|시장|술|떡볶이|카페', '역시 먹는 게 제일 재미있죠!', "Eating really is the most fun, isn't it!", 'you enjoyed the food'],
        ['궁|한강|여행|쇼핑|부산|제주|홍대|명동|산|바다|공원|구경|한복|갔|간|서울|타워|사진|찜질방', '좋은 추억이 생겼네요!', "You've made a good memory!", 'a place or a thing you did']],
        [['재미있었어요', 'it was fun'], ['좋았어요', 'it was good'], ['노래방', 'a singing room'], ['친구하고', 'with a friend']], ['노래방이 제일 재미있었어요. 친구하고 세 시간 노래했어요.', 'The singing room was the most fun. I sang with a friend for three hours.'], ['저는 오늘이 제일 재미있어요!', 'Today is the most fun for me!']),
    ] },
  ];
  // Said by any of them, in their own voice.
  const SAY = { any: ['아, 그렇군요!', 'Oh, I see!'], lost: ['네? 다시 한번 말씀해 주세요.', 'Sorry? Could you say that again?'], skip: ['괜찮아요. 다른 이야기 해요!', "That's okay. Let's talk about something else!"], bye: ['이야기 재미있었어요. 다음에 또 봐요!', 'That was a fun chat. See you again!'] };
  for (const r of rounds) r.qs.forEach(x => { x.re = x.kinds.map(k => new RegExp(k[0])); x.know = [...new Set(x.kinds.flatMap(k => k[0].match(/[가-힣]{2,}/g) || []))]; });

  const bare = t => t.toLowerCase().replace(/[^가-힣a-z0-9]/g, '');
  // Sentences stay apart, so 쉬어요. 가끔 never reads as 요가.
  const kind = (x, t) => { const s = t.split(/[.,!?~]+|(?<=요)\s+/).map(bare).filter(Boolean).join('|'), i = x.re.findIndex(r => r.test(s)); return i < 0 ? null : x.kinds[i]; };
  const AGAIN = /다시(한번|말|요|해)|한번더|뭐라고|못들었|안들려|안들렸/, SLOW = /천천히(말|해|요|얘기|이야기|좀)|천천히$/, MEAN = /무슨뜻|무슨말|뜻이|못알아|이해(가|를)?(안|못)|이해못/, WEAK = /한국(어|말).{0,3}(못|몰라)|영어로/;
  const PASS = /모르겠|몰라요$|비밀|생각.{0,2}안나|글쎄|말하고싶지않/;
  // The part that asks back: 사장님은요? 기사님은 어디에서 왔어요?
  for (const r of rounds) { const n = r.ask.replace(/(은|는)요\?$/, ''), who = [n.replace(' ', '\\s?'), n.replace(' 씨', ''), '선생님'].join('|'); r.qs.forEach(x => { x.back = new RegExp(`(${who})\\s?(은|는|도)(?!\\s*[가-힣\\s]*(좋|최고|친절|재미|예쁘|예뻐))[^.!?]*[?]?|[가-힣]{2,}(은|는)요\\?*`); }); }
  const split = (x, text) => { const m = text.match(x.back); return m ? { ask: m[0], rest: text.replace(m[0], ' ').trim() } : { ask: '', rest: text }; };
  // {kind: again|slow|mean} asks for help. back: only asked back. yes: an answer they understood, with reply and got. any: Korean, but unclear how it answers. pass, lost.
  function hear(x, text) {
    text = text.trim(); const b = bare(text);
    if (/^네\?+$|^예\?+$/.test(text) || AGAIN.test(b)) return { kind: 'again' };
    if (SLOW.test(b)) return { kind: 'slow' };
    if (MEAN.test(b)) return { kind: 'mean' };
    const { ask, rest } = split(x, text), out = { ask: !!ask };
    if (ask && !bare(rest)) return { kind: 'back', ask: true };
    const forms = [rest, EV(rest)], fine = (k, fixed) => ({ ...out, kind: 'yes', reply: k.slice(1, 3), got: k[3], fixed });
    const yesno = x.kinds.some(k => /\^네/.test(k[0]));
    for (const f of forms) { const k = kind(x, f); if (k && !(/^(네|예)$/.test(b) && !yesno)) return fine(k); }
    if (WEAK.test(b)) return { kind: 'mean' };
    if (PASS.test(b)) return { ...out, kind: 'pass' };
    const pool = [x.long[0], ...x.words.map(w => w[0]), x.long[0] + ' ' + rounds.find(r => r.qs.includes(x)).ask];
    for (const f of FX.readings(rest, pool, [...x.know, ...COMMON])) {
      if (FX.NOT.test(rest) && !FX.NOT.test(f)) continue;
      if (AGAIN.test(bare(f))) return { kind: 'again' };
      const s = split(x, f), k = kind(x, s.rest); if (k) return { ...fine(k, f), ask: out.ask || !!s.ask };
    }
    // Real Korean, but nothing the question was looking for. Say which words were clear.
    const words = rest.replace(/[.,!?~]/g, ' ').split(/\s+/).filter(FX.hangul), known = words.map(w => DI.find(w)[0]).filter(e => e && !e.ending && !/^(네|저|이|그|아)$/.test(e.word));
    // One known word is still an answer to "what?" or "where?", but not to a yes or no question.
    if (known.length && (!yesno || words.length > 1)) return { ...out, kind: 'any', reply: SAY.any, words: known.slice(0, 3).map(e => [e.word, e.en]) };
    return { ...out, kind: 'lost', words: known.slice(0, 2).map(e => [e.word, e.en]) };
  }
  const COMMON = '저는 네 아니요 정말 너무 조금 많이 자주 매일 가끔 오늘 어제 내일 친구 좋아요 좋아해요 맛있어요 재미있어요 예뻐요 갔어요 갈 거예요 먹었어요 봤어요 했어요 왔어요 있어요 없어요 가고 싶어요 매워요 비싸요 추워요 바빠요 혼자 처음이에요 다시 한번 그런데 그래서'.split(' ');

  // Did they say more than the bare answer? Two sentences, a joining word, or four words and up.
  function more(x, text) {
    const { rest } = split(x, text), w = rest.replace(/[.,!?~]/g, ' ').split(/\s+/).filter(s => FX.hangul(s) && !/^(네|예|아니요|아뇨|음|어|아|저는|제|좀|안|못|거|다)$/.test(s));
    return w.length > 3 || (w.length > 2 && /그런데|근데|그래서|그리고|그래도|[가-힣](지만|아서|어서|워서|해서|니까)(\s|$)/.test(rest)) || w.filter(s => /(요|니다)$/.test(s)).length > 1;
  }
  const tail = c => (c.charCodeAt(0) - 0xAC00) % 28, isNoun = w => { const e = DI.get(w); return e && e.word === w && !/다$/.test(w); };
  const TIME = /(때|날|침|녁|밤|전|후|말|시|분|일|월|년|주|번|에)$|^(오전|오후|낮|새벽|점심|봄|여름|가을|겨울|나중)$/;
  const ko = s => `<span lang="ko">${s}</span>`;
  // One small thing to fix, only when the app can be sure: [what to say, why]. Otherwise null.
  function slip(x, text) {
    const t = split(x, text).rest.replace(/[.,!?~]/g, ' ').replace(/\s+/g, ' ').trim(), W = t.split(' ');
    for (let i = 0; i < W.length; i++) {
      const m = W[i].match(/^([가-힣]+)(을|를|은|는|이|가)$/); if (!m || !isNoun(m[1]) || DI.get(W[i])) continue;
      const end = tail(m[1].at(-1)) > 0, want = { 을: '를', 를: '을', 은: '는', 는: '은', 이: '가', 가: '이' }[m[2]], right = '을은이'.includes(m[2]) === end; if (right) continue;
      return [m[1] + want, `${ko(m[1])} ends in a ${end ? 'consonant' : 'vowel'}, so it takes ${ko(want)}, not ${ko(m[2])}.`];
    }
    let m = t.match(/([가-힣]+)(을|를) (?:정말 |제일 |진짜 |너무 |아주 )?(좋아요|좋았어요|맛있어요|맛있었어요|재미있어요|재미있었어요|예뻐요|비싸요|많아요)/);
    if (m) { const p = tail(m[1].at(-1)) ? '이' : '가'; return [`${m[1]}${p} ${m[3]}`, `${ko(m[3])} describes the thing, so the thing takes ${ko(p)}.${m[3] === '좋아요' ? ` With ${ko('을/를')}, use ${ko('좋아해요')}.` : ''}`]; }
    m = t.match(/([가-힣]+)에서 (갔어요|갈 거예요|가고 싶어요)/); if (m) return [`${m[1]}에 ${m[2]}`, `${ko('에서')} is where you do something or where you come from. The place you go to takes ${ko('에')}.`];
    m = t.match(/([가-힣]+)에 (먹었어요|일해요|일했어요|배웠어요|샀어요|놀았어요|쉬었어요|쉬어요|만났어요|공부해요|공부했어요)/); if (m && !TIME.test(m[1]) && isNoun(m[1])) return [`${m[1]}에서 ${m[2]}`, `${ko('에')} is for being or going somewhere. You do something there, so use ${ko('에서')}.`];
    if (x.q[0] === '어디에서 오셨어요?') { m = t.match(/([가-힣]+)에 왔어요/); if (m && LAND.test(m[1]) && !/한국/.test(m[1])) return [`${m[1]}에서 왔어요`, `With ${ko('에')} it means you came <b>to</b> that place. "From" is ${ko('에서')}.`]; }
    const last = W.at(-1), P = { 가요: '갔어요', 먹어요: '먹었어요', 봐요: '봤어요', 만나요: '만났어요', 배워요: '배웠어요', 와요: '왔어요', 마셔요: '마셨어요', 걸어요: '걸었어요', 사요: '샀어요', 쉬어요: '쉬었어요' }, F = { 갔어요: '갈 거예요', 먹었어요: '먹을 거예요', 봤어요: '볼 거예요', 만났어요: '만날 거예요', 샀어요: '살 거예요', 쉬었어요: '쉴 거예요' };
    if (x.tense === 'past' && P[last] && !/매일|자주|보통|항상/.test(t)) return [P[last], `They asked about something that already happened, so answer in the past: ${ko(last)} → ${ko(P[last])}.`];
    if (x.tense === 'plan' && F[last]) return [F[last], `${ko(last)} says you already did it. For a plan, use ${ko(F[last])}.`];
    if (/([았었했갔왔봤샀겠있없]어|[^\s]좋아|좋아해|맛있어|거야|싶어|이야)$/.test(last) && !/요$/.test(last)) return [last.replace(/거야$/, '거예요').replace(/이야$/, '이에요').replace(/([어아해])$/, '$1요'), `Without ${ko('요')} it sounds like you are talking to a close friend. Add it with people you have just met.`];
    return null;
  }
  // The first question opens the chat. Three more follow, the ones not met yet first.
  const deal = (i, seen = [], rnd = Math.random) => [0, ...[1, 2, 3, 4].map(n => [seen.includes(n) ? 1 : 0, rnd(), n]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 3).map(y => y[2])];
  // Out of 100: 20 for each question they got an answer to, then 10 for saying more and 10 for asking back.
  const score = a => a.filter(y => y.ok).length * 20 + (a.some(y => y.more) ? 10 : 0) + (a.some(y => y.ask) ? 10 : 0);
  // [scene, Korean, English]. Model answers are read by the reader.
  const lines = rounds.flatMap(r => [...r.qs.flatMap(x => [x.q, x.easy, x.me, ...x.kinds.map(k => [k[1], k[2]])].map(l => [r.host, ...l])), ...Object.values(SAY).map(l => [r.host, ...l]), ...r.qs.flatMap(x => [x.long, ...x.words]).map(l => ['r', ...l]), ['r', r.ask, 'And you?']]);
  return { rounds, hear, more, slip, deal, score, SAY, lines };
})();
if (typeof module !== 'undefined') module.exports = CHATS;

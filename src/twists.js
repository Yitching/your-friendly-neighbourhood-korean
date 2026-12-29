// More surprises and changing goals for the six places. Each place keeps its own logic. This wraps it, so a small extra moment
// can happen just before one of its usual questions. No page code here.
// x: [id, before which question, what they say, its meaning, [[test, reply, its meaning, what changes]...], [two answers to suggest], [also natural, why], only if]
// The first test that fits wins. Nabi's lines come twice, polite and casual, split by " / ".
const TWISTS = (() => {
  const G = typeof HOLD === 'undefined' ? require('./logic.js') : { HOLD, everyday };
  const F = typeof FOOD === 'undefined' ? require('./restaurant.js') : FOOD;
  const NO = /^(아니|아뇨|괜찮|노$)|없어|됐어요|필요없|싫|안(먹|마|갖|가져|할|해)|못/, YES = /^(네|예|응|넵|그래|좋|물론|오케이)|좋아|주세요|있어|부탁|할게|먹을|갈게|같이|그럼요/, ANY = /[가-힣]{2}|네|\d/;
  const josa = (k, a, b) => k + ((k.charCodeAt(k.length - 1) - 0xAC00) % 28 ? a : b);
  const X = {
    cafe: [
      ['cookie', 'pay', '오늘은 쿠키가 서비스예요. 초코하고 딸기 중에 뭐 드릴까요?', 'Cookies are on the house today. Chocolate or strawberry?', [[/초코|딸기|아무거나|둘/, '네, 여기 있어요. 맛있게 드세요!', 'Here you are. Enjoy!'], [NO, '네, 알겠습니다.', 'Okay, no problem.'], [YES, '그럼 초코로 드릴게요!', "Then I'll give you chocolate!"]], [['초코로 주세요', 'Chocolate, please'], ['아니요, 괜찮아요', "No, I'm fine"]], ['딸기로 할게요', '서비스 on its own means "free, on the house". -(으)로 marks the one you choose.']],
      ['name', 'receipt', '성함이 어떻게 되세요? 다 되면 불러 드릴게요.', "What's your name? I'll call you when it's ready.", [[ANY, '네, 감사합니다. 잠시만 기다려 주세요.', 'Thank you. Just a moment, please.']], [['수지예요', "It's Suji (use your own name)"], ['마이클이에요', "It's Michael (use your own name)"]], ['수지라고 합니다', '성함 is the respectful word for 이름. You hear it in cafés, clinics and hotels.']],
      ['stamp', 'pay', '쿠폰 있으세요? 열 잔 드시면 한 잔이 무료예요.', 'Do you have a stamp card? Buy ten cups and one is free.', [[/만들|주세요/, '네, 새로 하나 드릴게요.', "Sure, I'll give you a new one."], [NO, '그럼 새로 하나 드릴게요.', "Then I'll give you a new one."], [YES, '네, 도장 찍어 드릴게요.', "Great, I'll stamp it for you."]], [['아니요, 없어요', "No, I don't"], ['네, 여기 있어요', 'Yes, here it is']], ['하나 만들어 주세요', '"Please make me one." 쿠폰 is the usual word for a stamp card.']],
      ['wrong', 'end', '주문하신 녹차 나왔습니다!', "Here's the green tea you ordered! (You didn't order this.)", [[/안시|아니|아닌|잘못|다른|커피|라떼|아메리카노/, '아, 죄송합니다! 금방 다시 해 드릴게요.', "Oh, I'm sorry! I'll make it again right away."], [/^네|감사|고마|좋아|괜찮/, '네, 맛있게 드세요!', 'Enjoy!']], [['저는 이거 안 시켰어요', "I didn't order this"], ['네, 감사합니다', 'Yes, thank you']], ['저는 커피를 시켰는데요', '"I ordered coffee, though..." The 는데요 ending keeps it gentle.']],
    ],
    taxi: [
      ['trunk', 'exit', '짐이 있으세요? 트렁크에 실을까요?', 'Do you have any luggage? Shall I put it in the boot?', [[NO, '네, 그럼 출발할게요.', "Okay, then let's go."], [YES, '네, 제가 도와드릴게요.', "Okay, I'll help you."]], [['네, 도와주세요', 'Yes, please help me'], ['아니요, 짐이 없어요', "No, I don't have any luggage"]], ['가방이 하나 있어요', '"I have one bag." Say what you have and the driver will know what to do.']],
      ['hot', 'stop', '차 안이 좀 덥죠? 에어컨을 틀까요?', "It's a bit hot in here, isn't it? Shall I turn on the air conditioning?", [[/^아니|안더|추워|괜찮|꺼/, '네, 그럼 안 틀게요.', "Okay, I won't then."], [/더워|덥|켜|틀|창문/, '네, 바로 틀게요.', "Okay, I'll turn it on now."], [YES, '네, 바로 틀게요.', "Okay, I'll turn it on now."]], [['네, 틀어 주세요', 'Yes, please turn it on'], ['아니요, 괜찮아요', "No, I'm fine"]], ['네, 조금 더워요', '더워요 is for hot weather or a hot room. 뜨거워요 is for hot things you touch.']],
      ['late', 'stop', '길이 많이 막히네요. 몇 시까지 가야 돼요?', "There's a lot of traffic. What time do you have to be there by?", [[/괜찮|천천히(가|오)|상관없|시간많/, '네, 그럼 천천히 갈게요.', "Okay, I'll take it easy then."], [/시|분|빨리|바빠|급해|늦/, '네, 빨리 가 볼게요!', "Okay, I'll try to be quick!"]], [['세 시까지 가야 돼요', 'I have to be there by three'], ['괜찮아요, 천천히 가 주세요', "It's fine, please take your time"]], ['네 시까지 가면 돼요', '까지 is "by" here. -(으)면 돼요 means that is early enough.']],
      ['food', 'stop', '한국 음식 중에 뭐가 제일 맛있어요?', 'Which Korean food do you like best?', [[/아직|몰라|모르/, '그럼 삼겹살을 꼭 드셔 보세요!', 'Then you have to try grilled pork belly!'], [ANY, '저도 그거 정말 좋아해요!', 'I really like that too!']], [['김치찌개가 제일 맛있어요', 'Kimchi stew is the best'], ['저는 다 좋아해요', 'I like all of it']], ['떡볶이를 제일 좋아해요', '제일 is "most". Drivers like to chat, and this one comes up a lot.']],
    ],
    store: [
      ['points', 'bag', '포인트 카드 있으세요?', 'Do you have a points card?', [[NO, '네, 알겠습니다.', 'Okay, no problem.'], [YES, '네, 적립해 드릴게요.', "Okay, I'll add your points."]], [['아니요, 없어요', "No, I don't"], ['네, 여기 있어요', 'Yes, here it is']], ['외국인도 만들 수 있어요?', '"Can foreigners get one too?" Shops ask about points every single time.']],
      ['sticks', 'bag', '젓가락 필요하세요?', 'Do you need chopsticks?', [[NO, '네, 알겠습니다.', 'Okay, no problem.'], [/한|두|세|하나|둘|셋|개/, '네, 여기 있어요!', 'Here you are!'], [YES, '네, 여기 있어요!', 'Here you are!'], [/필요/, '네, 여기 있어요!', 'Here you are!']], [['네, 두 개 주세요', 'Yes, two please'], ['아니요, 괜찮아요', "No, I'm fine"]], ['숟가락도 주세요', '숟가락 is a spoon and 젓가락 is chopsticks. Together they are 수저.'], o => o.items.some(k => /라면|김밥/.test(k))],
      ['phone', 'receipt', '어, 손님! 이 휴대폰 손님 거예요?', 'Oh, excuse me! Is this phone yours?', [[/아니|아닌|몰라|모르/, '그럼 제가 가지고 있을게요.', "Then I'll keep it here."], [/^(네|예)|맞|제거|감사|고마/, '다행이에요! 조심하세요.', "That's lucky! Be careful."]], [['네, 제 거예요! 감사합니다', "Yes, it's mine! Thank you"], ['아니요, 제 거 아니에요', "No, it isn't mine"]], ['어, 제 휴대폰이에요!', '손님 is "customer", and it is how staff call you. 제 거 is "mine".']],
      ['taste', 'bag', '이거 새로 나온 과자예요. 한번 드셔 보실래요?', 'This is a new snack. Would you like to try some?', [[NO, '네, 알겠습니다.', 'Okay, no problem.'], [/맛있|맛|매워|달/, '그렇죠? 저도 좋아해요!', "Right? I like it too!"], [YES, '네, 여기 있어요!', 'Here you are!']], [['네, 먹어 볼게요', "Yes, I'll try it"], ['아니요, 배불러요', "No, I'm full"]], ['와, 맛있겠어요!', '-아/어 보다 is "try doing". 드셔 보다 is the respectful way to say 먹어 보다.']],
    ],
    food: [
      ['soldout', o => o.dishes.length > 0 && !o.out, o => `아이고, 오늘은 ${josa(o.dishes[0][0], '이', '가')} 다 떨어졌어요. 다른 거 드릴까요?`, o => `Oh dear, we've run out of ${F.DISHES[o.dishes[0][0]][3]} today. Would you like something else?`, null, [['그럼 다른 거 추천해 주세요', 'Then please recommend something else'], ['뭐가 맛있어요?', "What's good?"]], ['그럼 뭐가 제일 맛있어요?', '그럼 ("in that case") plus a question lets the cook choose for you.']],
      ['cant', o => ['min', 'spicy', 'more', 'mixup'].includes(o.st) && o.dishes.length > 0, '혹시 못 드시는 거 있으세요?', "Is there anything you can't eat?", [[/다(잘)?먹|없어/, '네, 알겠어요!', 'Okay, got it!'], [/매운|맵/, '네, 안 맵게 해 드릴게요.', "Okay, I'll make it not spicy.", { mild: true, spice: true }], [/고기|새우|해산물|땅콩|견과|우유|계란|달걀|오이|마늘|양파|고추|버섯|치즈|생선|알레르기|못먹|안먹|있어요/, '네, 그건 빼고 해 드릴게요.', "Okay, I'll leave that out."], [NO, '네, 알겠어요!', 'Okay, got it!']], [['새우를 못 먹어요', "I can't eat shrimp"], ['아니요, 다 잘 먹어요', 'No, I eat everything']], ['땅콩 알레르기가 있어요', 'Put the food in front of 알레르기가 있어요. Worth learning by heart if you have one.']],
      ['egg', 'banchan', '이건 서비스예요. 계란말이 좋아하세요?', 'This is on the house. Do you like rolled omelette?', [[/^아니|안좋|싫|못|안먹/, '그럼 두부를 드릴게요.', "Then I'll give you tofu."], [YES, '많이 드세요!', 'Eat up!'], [/감사|고마|맛있/, '많이 드세요!', 'Eat up!']], [['네, 정말 좋아해요!', 'Yes, I love it!'], ['아니요, 계란을 못 먹어요', "No, I can't eat eggs"]], ['와, 감사합니다! 잘 먹겠습니다', 'In a restaurant 서비스 is a free extra from the kitchen.']],
      ['seat', 'order', '의자 자리하고 바닥 자리 중에 어디가 좋으세요?', 'Would you like a table with chairs, or to sit on the floor?', [[/의자|바닥|아무|상관|둘다|창가|여기|저기/, '네, 이쪽으로 오세요.', 'Okay, come this way.'], [/^네|좋아/, '네, 이쪽으로 오세요.', 'Okay, come this way.']], [['의자 자리가 좋아요', "I'd like chairs"], ['아무 데나 괜찮아요', 'Anywhere is fine']], ['바닥에 앉아 보고 싶어요', '"I want to try sitting on the floor." Take your shoes off first.']],
      ['grill', 'banchan', '고기는 제가 구워 드릴까요?', 'Shall I grill the meat for you?', [[/^아니|제가|괜찮|혼자/, '네, 그럼 천천히 드세요.', 'Okay, then take your time.'], [YES, '네, 맛있게 구워 드릴게요!', "Okay, I'll grill it nicely for you!"]], [['네, 구워 주세요', 'Yes, please grill it'], ['아니요, 제가 할게요', "No, I'll do it"]], ['네, 부탁드려요', '굽다 becomes 구워요: the ㅂ turns into 우.'], o => o.dishes.some(d => /불고기|삼겹살/.test(d[0]))],
    ],
    street: [
      ['photo', 'more', '저기, 사진 좀 찍어 주실 수 있어요?', 'Um, could you take a photo of me?', [[/^아니|못|바빠|미안|죄송/, '네, 괜찮아요!', "That's all right!"], [/하나둘|김치|웃/, '와, 사진 잘 찍으시네요!', "Wow, you take good photos!"], [YES, '감사합니다! 하나, 둘, 셋!', 'Thank you! One, two, three!'], [/찍어/, '감사합니다! 하나, 둘, 셋!', 'Thank you! One, two, three!']], [['네, 찍어 드릴게요', "Sure, I'll take it"], ['죄송해요, 지금 좀 바빠요', "Sorry, I'm a bit busy now"]], ['네! 하나, 둘, 셋, 김치!', 'Koreans say 김치 instead of "cheese".']],
      ['rain', 'more', '어, 비가 오네요. 우산 있으세요?', "Oh, it's raining. Do you have an umbrella?", [[/^아니|없어|안가져/, '그럼 이거 쓰세요. 저는 하나 더 있어요.', 'Then use this one. I have another.'], [/괜찮/, '네, 그럼 조심하세요!', 'Okay, be careful then!'], [YES, '다행이에요!', "That's good!"]], [['아니요, 없어요', "No, I don't"], ['네, 있어요', 'Yes, I do']], ['괜찮아요, 바로 앞이에요', '"It\'s fine, it\'s right there." 쓰다 is the verb for using an umbrella.']],
      ['snack', 'more', '저는 떡볶이 먹으러 가요. 떡볶이 좋아하세요?', "I'm off to eat tteokbokki. Do you like it?", [[/^아니|못|싫|안좋|매워/, '그럼 호떡도 맛있어요!', 'Then hotteok is good too!'], [/아직|안먹어/, '그럼 꼭 드셔 보세요!', 'Then you have to try it!'], [YES, '시장 떡볶이가 제일 맛있어요!', 'The tteokbokki at the market is the best!']], [['네, 정말 좋아해요', 'Yes, I love it'], ['매워서 못 먹어요', "I can't eat it, it's too spicy"]], ['저도 먹고 싶어요!', '-(으)러 가다 is "go somewhere to do something": 먹으러 가요, "I\'m going to eat".']],
    ],
    river: [
      ['season', 'hard', '오늘 날씨 정말 좋네요. 무슨 계절을 좋아해요? / 오늘 날씨 정말 좋네. 무슨 계절을 좋아해?', 'The weather is lovely today. Which season do you like?', [[/봄|여름|가을|겨울|다좋/, '저도 그 계절이 제일 좋아요! / 나도 그 계절이 제일 좋아!', 'I like that season best too!']], [['봄을 좋아해요', 'I like spring'], ['저는 가을이 좋아요', 'I like autumn']], ['시원해서 가을을 좋아해요', 'Add a reason with -아/어서 and the chat keeps going.']],
      ['dog', 'hard', '저기 강아지 봐요! 동물 좋아해요? / 저기 강아지 봐! 동물 좋아해?', 'Look at that puppy! Do you like animals?', [[/^아니|무서|싫|안좋|알레르기/, '아, 그렇군요! / 아, 그렇구나!', 'Ah, I see!'], [YES, '저도요! 정말 귀여워요! / 나도! 정말 귀여워!', 'Me too! So cute!'], [/귀여|키워|강아지|고양이/, '저도요! 정말 귀여워요! / 나도! 정말 귀여워!', 'Me too! So cute!']], [['네, 정말 귀여워요', "Yes, it's so cute"], ['저는 고양이를 좋아해요', 'I like cats']], ['집에서 고양이를 키워요', '키우다 is "raise", and it is how you say you have a pet.']],
      ['hungry', 'ask', '배고파요? 우리 라면 먹을까요? / 배고파? 우리 라면 먹을까?', 'Are you hungry? Shall we have some ramyeon?', [[/^아니|배불|안고파|안배고파|나중|못/, '그럼 나중에 먹어요! / 그럼 나중에 먹자!', "Then let's eat later!"], [/배고|먹|좋|^네|^응/, '좋아요! 편의점에 가요! / 좋아! 편의점에 가자!', "Great! Let's go to the convenience store!"]], [['네, 배고파요!', "Yes, I'm hungry!"], ['아니요, 지금은 배불러요', "No, I'm full right now"]], ['라면 말고 치킨 어때요?', '말고 is "not that, but". Handy for changing a plan nicely.']],
    ],
  };
  // Things people add to a request that the place's own logic doesn't know.
  const ALSO = {
    cafe: [[/얼음(은|을)?(조금|적게|많이|빼|넣지)|시럽|덜달|안달|달지않|샷|연하게|진하게|우유(를|은)?(조금|많이|빼)|휘핑/, '네, 그렇게 해 드릴게요.', "Sure, I'll do it that way.", { extra: true }]],
    taxi: [[/빨리|급해|서둘/, '네, 빨리 가 볼게요!', "Okay, I'll try to be quick!", { fast: true }], [/에어컨|창문|음악|라디오|추워|더워/, '네, 알겠습니다.', 'Okay, no problem.', {}]],
  };
  // Goals: [text, [[what it takes, test]...]]. A test gets the finished order and what was said, as [{st, t}] with no spaces.
  // Last come the answers to suggest on the way, by question.
  const has = k => o => o.items.includes(k), dish = k => o => o.dishes.some(d => d[0] === k) || o.out === k, said = r => (o, l) => l.some(x => r.test(x.t));
  const mild = o => !o.dishes.some(d => F.DISHES[d[0]][1]) || !!o.mild, drink = k => o => o.drink === k, cup = (k, v, tw) => o => o[k] === v || o.twist === tw, to = k => o => o.dest === k;
  const GOALS = {
    cafe: [
      ['a large hot latte, to drink here', [['A latte', drink('la')], ['Hot', o => o.temp === 'hot'], ['Large', o => o.size === 'L'], ['For here', o => o.place === 'here']], { drink: ['따뜻한 라떼 큰 걸로 주세요', 'A large hot latte, please'], place: ['네, 먹고 갈게요', "Yes, I'll have it here"] }],
      ['two iced americanos to go, for you and a friend', [['Two americanos', o => o.drink === 'am' && o.qty === 2], ['Iced, if they have ice', cup('temp', 'ice', 'ice')], ['To go', o => o.place === 'go']], { drink: ['아이스 아메리카노 두 잔 주세요', 'Two iced americanos, please'], place: ['아니요, 가져갈게요', "No, I'll take it away"] }],
      ['a hot americano to drink here. You like it weak, so ask for that too', [['An americano', drink('am')], ['Hot', o => o.temp === 'hot'], ['Not too strong', said(/연하|안진하|덜진하|물(을)?(많이|더)/)]], { drink: ['따뜻한 아메리카노 연하게 주세요', 'A weak hot americano, please'], place: ['네, 먹고 갈게요', "Yes, I'll have it here"] }],
      ['an iced latte that isn\'t sweet, to go', [['A latte', drink('la')], ['Iced, if they have ice', cup('temp', 'ice', 'ice')], ['Not sweet', said(/안달|덜달|달지않|시럽/)]], { drink: ['아이스 라떼 안 달게 주세요', "An iced latte that isn't sweet, please"], place: ['아니요, 가져갈게요', "No, I'll take it away"] }],
      ['three hot lattes to go. It is your round', [['Three lattes', o => o.drink === 'la' && o.qty === 3], ['Hot', o => o.temp === 'hot'], ['To go', o => o.place === 'go']], { drink: ['따뜻한 라떼 세 잔 주세요', 'Three hot lattes, please'], place: ['아니요, 가져갈게요', "No, I'll take it away"] }],
      ["you can't drink coffee. Say so, and see what Rabbit suggests", [["Say you can't drink coffee", said(/커피(를|는)?(못|안)|카페인/)], ['A drink without coffee', drink('ch')]], { drink: ['커피 못 마셔요', "I can't drink coffee"] }],
      ["you can't have milk, but you don't know what's in the drinks", [['Ask for no milk', said(/우유/)], ['A drink without milk', drink('am')]], { drink: ['우유 안 들어간 거 주세요', 'Something without milk, please'] }],
      ['you want something sweet. Describe it, and find out the price', [['Something sweet', drink('ch')], ['Ask the price', said(/얼마/)]], { drink: ['단 거 주세요', 'Something sweet, please'], size: ['얼마예요?', 'How much is it?'] }],
    ],
    taxi: [
      ['get to Hongdae, and stop in front of a convenience store', [['Hongdae', to('홍대')], ['Stop at a convenience store', said(/편의점(앞)?/)]], { dest: ['홍대로 가 주세요', 'To Hongdae, please'], stop: ['저기 편의점 앞에서 세워 주세요', 'Please stop in front of that convenience store'] }],
      ['get to Gangnam, exit 10', [['Gangnam', to('강남')], ['Exit 10', o => o.exit === '십' || o.exit === '10']], { dest: ['강남으로 가 주세요', 'To Gangnam, please'], exit: ['십 번 출구로 가 주세요', 'To exit 10, please'] }],
      ['get to Myeongdong. You are late, so ask Tiger to hurry', [['Myeongdong', to('명동')], ['Ask to hurry', said(/빨리|급해|서둘|늦었/)]], { dest: ['명동으로 가 주세요', 'To Myeongdong, please'], exit: ['아무 데나 괜찮아요. 빨리 가 주세요', 'Anywhere is fine. Please hurry'] }],
      ['get to Seoul Station, exit 2, for a train at five', [['Seoul Station', to('서울역')], ['Exit 2', o => o.exit === '이' || o.exit === '2']], { dest: ['서울역으로 가 주세요', 'To Seoul Station, please'], exit: ['이 번 출구로 가 주세요', 'To exit 2, please'] }],
      ['get to Hongdae, exit 9, and pay in cash', [['Hongdae', to('홍대')], ['Exit 9', o => o.exit === '구' || o.exit === '9'], ['Pay in cash', said(/현금/)]], { dest: ['홍대로 가 주세요', 'To Hongdae, please'], exit: ['구 번 출구로 가 주세요', 'To exit 9, please'], pay: ['현금으로 할게요', "I'll pay in cash"] }],
      ["go shopping. You don't know where, so say what you want to do", [['Say you want to shop', said(/쇼핑|옷|화장품|백화점|선물/)], ['Somewhere good for shopping', to('명동')]], { dest: ['쇼핑하고 싶어요', 'I want to go shopping'] }],
      ['you have to catch a train. Say so, and ask how long the ride takes', [['Say you want a train', said(/기차|ktx/i)], ['The right station', to('서울역')], ['Ask how long it takes', said(/얼마나걸|몇분|오래/)]], { dest: ['기차 타고 싶어요', 'I want to take a train'], exit: ['얼마나 걸려요?', 'How long does it take?'] }],
      ['go to Gangnam, and get out just past the crossing', [['Gangnam', to('강남')], ['Past the crossing', said(/횡단보도/)]], { dest: ['강남으로 가 주세요', 'To Gangnam, please'], stop: ['횡단보도 지나서 세워 주세요', 'Please stop after the crossing'] }],
    ],
    store: [
      ['get ready for a rainy evening: an umbrella and a coffee', [['An umbrella', has('우산')], ['A coffee', has('커피')]], { ask: ['우산하고 커피 있어요?', 'Do you have umbrellas and coffee?'] }],
      ['your phone is dying and you are thirsty: a charger and some water', [['A charger', has('충전기')], ['Water', has('물')]], { ask: ['충전기하고 물 주세요', 'A charger and water, please'] }],
      ['a late dinner: ramyeon and a gimbap roll, heated up', [['Ramyeon', has('라면')], ['Gimbap', has('김밥')], ['Heat it up', (o, l) => l.some(x => x.st === 'heat' && /데워|^(네|예)/.test(x.t))]], { ask: ['라면하고 김밥 주세요', 'Ramyeon and a gimbap roll, please'], heat: ['네, 데워 주세요', 'Yes, please heat it up'] }],
      ['breakfast: milk and a triangle gimbap, and no bag', [['Milk', has('우유')], ['Gimbap, if they have it', o => o.items.some(k => /김밥/.test(k)) || o.twist === 'soldout' && !!o.twistDone], ['No bag', (o, l) => l.some(x => x.st === 'bag' && /^아니|괜찮|필요없|없어도/.test(x.t))]], { ask: ['우유하고 삼각김밥 주세요', 'Milk and a triangle gimbap, please'], bag: ['봉투는 괜찮아요', 'No bag, thanks'] }],
      ['snacks for a film night: crisps or biscuits, and a coffee', [['Snacks', has('과자')], ['A coffee', has('커피')]], { ask: ['과자하고 커피 주세요', 'Snacks and a coffee, please'] }],
      ["you're thirsty, but you don't drink milk. Say so, and get something to drink", [["Say you're thirsty", said(/목말라|목이말라|마실/)], ['A drink', o => o.items.some(k => /물|커피/.test(k))]], { ask: ['목말라요. 마실 거 있어요?', "I'm thirsty. Do you have something to drink?"] }],
      ["it's raining and your phone is nearly dead. Say so, and see what Penguin finds", [['Keep dry', has('우산')], ['Charge your phone', has('충전기')]], { ask: ['비가 와요', "It's raining"], more: ['휴대폰 배터리가 없어요', 'My phone battery is dead'] }],
      ["ramyeon, but you can't eat spicy food. Ask for the right one", [['Ramyeon', has('라면')], ['Not spicy', said(/안매운|안맵|덜매운|맵지않|매운/)]], { ask: ['안 매운 라면 있어요?', "Do you have ramyeon that isn't spicy?"] }],
    ],
    food: [
      ["you're on your own and it's hot out. Get cold noodles, nothing spicy", [['A table for one', o => o.n === 1], ['Cold noodles', dish('냉면')], ['Nothing spicy', mild]], { people: ['혼자예요', "I'm on my own"], order: ['냉면 하나 주세요', 'One cold noodles, please'] }],
      ['a table for three. Get tteokbokki, but ask for it not too spicy', [['A table for three', o => o.n === 3], ['Tteokbokki', dish('떡볶이')], ['Not spicy', o => !!o.mild]], { people: ['세 명이요', 'Three people'], order: ['떡볶이 안 맵게 해 주세요', 'Tteokbokki, not too spicy, please'] }],
      ["you don't eat meat. Say so, and get bibimbap without it", [['Bibimbap', dish('비빔밥')], ['No meat', o => (o.without || []).some(x => /고기/.test(x))]], { order: ['비빔밥 고기 빼고 주세요', 'Bibimbap without meat, please'] }],
      ['two hungry people who love spicy food. Get kimchi stew and one more dish', [['A table for two', o => o.n === 2], ['Kimchi stew', dish('김치찌개')], ['One more dish', o => o.dishes.length + (o.out ? 1 : 0) > 1]], { people: ['두 명이요', 'Two people'], order: ['김치찌개하고 비빔밥 주세요', 'Kimchi stew and bibimbap, please'], spicy: ['네, 매운 거 좋아해요', 'Yes, I like spicy food'] }],
      ['a table for four. Get pork, and a stew that isn\'t spicy', [['A table for four', o => o.n === 4], ['Pork', dish('삼겹살')], ['The mild stew', dish('된장찌개')]], { people: ['네 명이요', 'Four people'], order: ['삼겹살하고 된장찌개 주세요', 'Pork belly and soybean paste stew, please'] }],
      ["you want beef, not spicy. You don't know the name of a dish, so describe it", [['A beef dish', dish('불고기')], ['Say "not spicy"', o => !!o.mild]], { order: ['안 매운 소고기 주세요', "Beef that isn't spicy, please"] }],
      ["you can't decide. Ask Grandma Bear what is good, and try what she suggests", [['Ask what is good', said(/추천|뭐가|맛있는거|아무거나/)], ['Order something', o => o.dishes.length > 0]], { order: ['뭐가 맛있어요?', "What's good here?"] }],
    ],
    street: [
      ["you don't feel well. Find a pharmacy", [['Ask for a pharmacy', said(/약국/)], ['Follow the way', o => !!o.checked]], { place: ['약국 어디예요?', 'Where is the pharmacy?'] }],
      ['you have no cash left. Find a bank', [['Ask for a bank', said(/은행/)], ['Follow the way', o => !!o.checked]], { place: ['은행이 어디에 있어요?', 'Where is the bank?'] }],
      ['you are meeting a friend at Namsan. Find out if you can walk there', [['Ask for Namsan', said(/남산/)], ['Ask about walking', said(/걸어|멀어|멀리|몇분|얼마나걸/)], ['Follow the way', o => !!o.checked]], { place: ['남산에 어떻게 가요?', 'How do I get to Namsan?'], more: ['걸어서 갈 수 있어요?', 'Can I walk there?'] }],
      ["you're lost. Say so, then ask for the subway station", [["Say you're lost", said(/길을?잃/)], ['Ask for the station', said(/역/)], ['Follow the way', o => !!o.checked]], { place: ['길을 잃었어요. 지하철역이 어디예요?', "I'm lost. Where is the subway station?"] }],
      ['see the museum, and find out when it closes', [['Ask for the museum', said(/박물관/)], ['Ask when it closes', said(/몇시|언제/)], ['Follow the way', o => !!o.checked]], { place: ['박물관 어디예요?', 'Where is the museum?'], more: ['몇 시에 닫아요?', 'What time does it close?'] }],
      ['you are hungry. Find the market', [['Ask for the market', said(/시장/)], ['Follow the way', o => !!o.checked]], { place: ['시장이 어디예요?', 'Where is the market?'] }],
    ],
    river: [
      ['find out what Nabi does for work and where Nabi lives', [["Ask about Nabi's work", said(/일해|무슨일|직업/)], ['Ask where Nabi lives', said(/어디(에|서)?(살|사)|집이?어디|사세요/)]], { ask: ['무슨 일 해요? 어디에 살아요?', 'What do you do? Where do you live?'] }],
      ['tell Nabi about something you ate, then ask what Nabi likes', [['Something you ate', said(/먹었|마셨/)], ['Ask what Nabi likes', said(/뭐(를)?좋아|좋아해요?$|취미|좋아하는/)]], { did: ['비빔밥을 먹었어요', 'I ate bibimbap'], ask: ['뭐 좋아해요?', 'What do you like?'] }],
      ['turn a question back on Nabi: answer, then add 나비 씨는요?', [['Ask it back', said(/씨는|너는|나비는|그쪽은/)]], { food: ['네, 먹을 수 있어요. 나비 씨는요?', 'Yes, I can. How about you?'] }],
      ["use -지만 once, for something that's hard but good", [['Use -지만', said(/지만/)]], { hard: ['어렵지만 재미있어요', "It's hard but fun"] }],
      ['give a real reason for learning Korean, with -아/어서', [['Give a reason', said(/[아어여해워와려]서|니까|때문/)]], { why: ['드라마를 좋아해서 배워요', 'Because I like Korean dramas'] }],
    ],
  };

  const said1 = log => log.filter(x => x.ok && !x.wrong && !x.rescue).map(x => ({ st: x.st, t: (x.fixed || x.text).replace(/[\s.,!?~]/g, '') }));
  const check = (k, i, o, log) => GOALS[k][i][1].map(([label, f]) => [label, !!f(o, said1(log))]);
  const two = (t, casual) => { const [a, b] = t.split(' / '); return casual && b || a; };
  // The restaurant's sold-out dish: another dish can be ordered in the same breath.
  function soldOut(talk, o, text) {
    const t = text.replace(/[\s.,!?~]/g, ''), out = o.dishes[0][0], left = { ...o, dishes: o.dishes.slice(1), out, xd: true, spice: o.mild };
    delete left.enough;
    if (/^(아니요?|괜찮아요|아니요괜찮아요|됐어요)$/.test(t)) return left.dishes.length ? { ok: true, o: { ...left, enough: true } } : { ok: true, o: left };
    if (/^(네|예|좋아요|네좋아요|네주세요)$/.test(t)) return { ok: true, o: left };
    const r = talk.answer({ ...left, seed: left.seed || 1 }, 'order', text);
    return r.ok ? r : { ok: false, o };
  }
  function wrap(k, talk) {
    const list = X[k], of = o => list.find(x => x[0] === o.x);
    const nextState = o => {
      const st = talk.nextState(o), x = !o.left && !o.xd && of(o);
      return x && (typeof x[1] === 'function' ? x[1]({ ...o, st }) : x[1] === st) && (!x[7] || x[7](o)) ? 'x_' + x[0] : st;
    };
    const text = (v, o) => two(typeof v === 'function' ? v(o) : v, o.banmal);
    const line = (o, st) => { const x = st.startsWith('x_') && list.find(y => 'x_' + y[0] === st); return x ? [text(x[2], o), text(x[3], o)] : talk.line(o, st); };
    // Understood as said, or else as the plainer everyday sentence. "Just a moment" works anywhere.
    function answer(o, st, said) {
      const r = hear(o, st, said); if (r.ok) return r;
      if (/^(네|예|응|아|어|음|저)?(잠깐|잠시)(만|만요|요|만기다려(주세요|줘|주실래요)?)?$/.test(said.replace(/[\s.,!?~]/g, ''))) return { ok: true, sure: true, o, reply: k === 'river' ? o.banmal ? ['응, 천천히 해.', 'Sure, take your time.'] : ['네, 천천히 해요.', 'Sure, take your time.'] : G.HOLD };
      const plain = G.everyday(said), x = plain !== said && plain && hear(o, st, plain);
      return x && x.ok ? { ...x, casual: false } : r;
    }
    function hear(o, st, said) {
      const t = said.replace(/[\s.,!?~]/g, ''), x = st.startsWith('x_') && list.find(y => 'x_' + y[0] === st);
      if (!x) {
        const r = talk.answer(o, st, said), a = !r.rescue && !r.o.left && (ALSO[k] || []).find(y => y[0].test(t));
        return a && !r.reply && !r.sure && !['bye', 'pay', 'receipt'].includes(st) ? { ...r, ok: true, o: { ...r.o, ...a[3] }, reply: [a[1], a[2]] } : r;
      }
      const base = { casual: !o.banmal && /(줘|할게|갈게|응|아니|좋아)$/.test(t) };
      if (/무슨뜻|뜻이|영어로/.test(t)) return { ok: true, rescue: true, meaning: true, o, ...base };
      if (/다시|한번더|못알아|못들|뭐라고|이해|천천히(좀)?(말|얘기)/.test(t)) return { ok: true, rescue: true, o, ...base };
      if (!x[4]) return { ...base, ...soldOut(talk, o, said) };
      const hit = x[4].find(y => y[0].test(t));
      return hit ? { ...base, ok: true, o: { ...o, ...(hit[3] || {}), xd: true }, reply: [two(hit[1], o.banmal), hit[2]] } : { ...base, ok: false, o };
    }
    const own = (o, st) => { const x = st.startsWith('x_') && list.find(y => 'x_' + y[0] === st); return x ? x[5].map(([a, b]) => [o.banmal ? a.replace(/^네/, '응').replace(/^아니요/, '아니').replace(/저는/, '나는').replace(/요([!?]?)$/, '$1') : a, b]) : talk.hints ? talk.hints(o, st) : talk.HINTS[st]; };
    return { ...talk, nextState, line, answer, hints: own, xhints: [...(talk.xhints || []), ...list.flatMap(x => x[5])], TIPS: { ...talk.TIPS, ...Object.fromEntries(list.map(x => ['x_' + x[0], x[6]])) } };
  }
  // Everything new that is spoken: [place, Korean, English].
  const lines = [...Object.entries(X).flatMap(([k, l]) => l.flatMap(x => [...(typeof x[2] === 'function' ? Object.keys(F.DISHES).map(d => [x[2]({ dishes: [[d, 1]] }), x[3]({ dishes: [[d, 1]] })]) : x[2].split(' / ').map(s => [s, x[3]])), ...(x[4] || []).flatMap(y => y[1].split(' / ').map(s => [s, y[2]]))].map(l => [k, ...l]))),
    ...Object.entries(ALSO).flatMap(([k, l]) => l.map(y => [k, y[1], y[2]])), ...F.LINES.map(l => ['food', ...l]), ['food', '비빔밥 나왔습니다. 맛있게 드세요!', "Here's your bibimbap. Enjoy!"]];
  return { wrap, X, GOALS, check, lines };
})();
if (typeof module !== 'undefined') module.exports = TWISTS;

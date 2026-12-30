// The TOPIK path, Level 2: units 7 to 15. Same shape as the units in path.js, which explains the fields.
// watch: the short note for the printed sheet.
const PATH2 = [
  { name: 'Share your experiences', goal: 'Say what you have tried, and when.',
    words: [['경험', 'experience'], ['처음', 'the first time'], ['한복', 'traditional Korean clothes'], ['낚시', 'fishing'], ['등산', 'hiking'], ['온천', 'hot spring'], ['축제', 'festival'], ['유학', 'studying abroad'], ['외국', 'foreign country'], ['지난주', 'last week'], ['작년', 'last year'], ['추억', 'memory']],
    grammar: [
      { form: 'verb + -아/어 보다', name: 'Trying something', watch: '먹어 봤어요: I\'ve tried it. 먹어 보세요: try it.', why: 'Take the 아요/어요 form, drop 요 and add 보다. 먹어 보세요 is "try it", and 먹어 봤어요 is "I\'ve tried it".', d: [
        ["I've tried samgyetang", '삼계탕을 [먹어] 봤어요', '먹', '먹고', 'Use 먹어요 without 요: 먹어 봤어요.'],
        ['Please try it on', '한번 [입어] 보세요', '입', '입고', 'Use 입어요 without 요: 입어 보세요.'],
        ["I've been to Busan", '부산에 [가] 봤어요', '가고', '갈', 'Use 가요 without 요: 가 봤어요.'],
        ['I want to try wearing hanbok', '한복을 [입어] 보고 싶어요', '입', '입는', 'Use 입어요 without 요, then 보고 싶어요.']] },
      { form: '-(으)ㄴ 적이 있어요 / 없어요', name: 'Have you ever?', watch: '없어요 means "I never have".', why: 'Add ㄴ 적이 after a vowel and 은 적이 after a consonant. 있어요 means "I have" and 없어요 means "I never have". It often joins -아/어 보다: 가 본 적이 있어요.', d: [
        ["I've been to a hot spring", '온천에 [간] 적이 있어요', '가는', '갈', '가 ends in a vowel, so ㄴ 적이.'],
        ["I've never been fishing", '낚시를 [한] 적이 없어요', '하는', '할', '하 ends in a vowel, so ㄴ 적이.'],
        ["I've read this book before", '이 책을 [읽은] 적이 있어요', '읽는', '읽을', '읽 ends in a consonant, so 은 적이.'],
        ['Have you ever been to a festival?', '축제에 가 [본] 적이 있어요?', '보는', '볼', '보 ends in a vowel, so 본 적이.']] },
      { form: '-(으)ㄹ 때', name: 'When', watch: 'With nouns, just add 때: 방학 때.', why: 'Add ㄹ 때 after a vowel and 을 때 after a consonant. For something finished, use -았/었을 때. With a noun, just add 때: 방학 때.', d: [
        ['When I have time, I read', '시간이 [있을] 때 책을 읽어요', '있는', '있은', '있 ends in a consonant, so 을 때.'],
        ["When I'm bored, I watch films", '[심심할] 때 영화를 봐요', '심심한', '심심하는', '심심하 ends in a vowel, so ㄹ 때.'],
        ['When I went to Korea, I saw a festival', '한국에 [갔을] 때 축제를 봤어요', '가는', '간', 'It is finished, so 갔을 때.'],
        ['Be careful when you cross the road', '길을 [건널] 때 조심하세요', '건너는', '건넌', '건너 ends in a vowel, so ㄹ 때.']] },
      { form: '-(으)ㄴ 지', name: 'How long it has been', watch: 'Then the time and 됐어요: 온 지 한 달 됐어요.', why: 'Add ㄴ 지 after a vowel and 은 지 after a consonant, then a length of time and 됐어요. It counts from when something happened or started.', d: [
        ["It's been a year since I started learning Korean", '한국어를 [배운] 지 일 년 됐어요', '배우는', '배울', '배우 ends in a vowel, so ㄴ 지.'],
        ["It's been a month since I came to Korea", '한국에 [온] 지 한 달 됐어요', '오는', '올', '오 ends in a vowel, so ㄴ 지.'],
        ["It's been a while since I ate", '밥을 [먹은] 지 오래됐어요', '먹는', '먹을', '먹 ends in a consonant, so 은 지.'],
        ['How long have you worked here?', '여기에서 [일한] 지 얼마나 됐어요?', '일하는', '일할', '일하 ends in a vowel, so ㄴ 지.']] }],
    scene: { name: 'Have you ever?', art: 'river', about: 'Nabi swaps stories with Otter.', d: [
      ['c', '낚시를 해 본 적이 있어요?', 'Have you ever tried fishing?'], ['o', '아니요, 한 적이 없어요. 나비 씨는 자주 해요?', "No, I never have. Do you go often?"],
      ['c', '네, 심심할 때 한강에서 해요.', "Yes, at the Han River when I'm bored."], ['o', '재미있겠어요. 저도 해 보고 싶어요.', 'That sounds fun. I want to try it too.'],
      ['c', '한국에 온 지 얼마나 됐어요?', 'How long have you been in Korea?'], ['o', '한 달 됐어요. 지난주에 한복도 입어 봤어요.', "It's been a month. I tried on hanbok last week too."],
      ['c', '와, 사진 찍었어요?', 'Wow, did you take photos?'], ['o', '네, 경복궁에 갔을 때 많이 찍었어요.', 'Yes, I took lots when I went to Gyeongbokgung Palace.']],
      ask: [['When does Nabi go fishing?', 'When they are bored', 'Every morning', 'On holiday'], ['How long has Otter been in Korea?', 'A month', 'A week', 'A year']],
      tip: 'Use something you have really done: <b>온천에 간</b> 적이 있어요.' },
    say: [["I've tried bulgogi.", '불고기를 [먹어 봤어요].'], ["I've never been to Jeju Island.", '제주도에 [간 적이 없어요].'], ['I listen to music when I have time.', '시간이 [있을 때] 음악을 들어요.'], ["It's been a week since I came to Korea.", '한국에 [온 지] 일주일 됐어요.'], ['Please try eating this.', '이거 한번 [먹어 보세요].']],
    nabi: ['yourself, swapping stories with a friend', '한국에서 뭐 해 봤어요?', 'What have you tried in Korea?', ['Say something you have tried, with -아/어 봤어요', 'Say something you have done or never done, with -(으)ㄴ 적이', 'Say when you do something, with -(으)ㄹ 때'], 'You have been fishing and have worn hanbok, but you have never been on a plane. Ask what they do when they are bored or tired.', [/[가-힣] ?(봤|보고|본|볼|보세)/, /적이? ?[있없]/, /때/]],
    exam: [
      { k: 'hear', who: 'c', q: '한복을 입어 본 적이 있어요?', en: 'Have you ever worn hanbok?', a: ['네, 지난주에 입어 봤어요.', '네, 한복이 없어요.', '아니요, 한복이에요.', '네, 입지 마세요.'], why: 'Yes, I tried it on last week.' },
      { k: 'hear', who: 'c', q: '한국에 온 지 얼마나 됐어요?', en: 'How long have you been in Korea?', a: ['한 달 됐어요.', '한국에 갈 거예요.', '비행기로 왔어요.', '내일 와요.'], why: "It's been a month." },
      { k: 'topic', q: '저는 작년에 제주도에서 말을 타 봤어요. 처음 타서 무서웠지만 재미있었어요.', a: ['경험', '직업', '날씨', '계획'], why: '경험 is "experience". They rode a horse for the first time.' },
      { k: 'gap', q: '저는 ( ) 때 음악을 들어요.', a: ['심심할', '심심한', '심심해서', '심심하고'], why: "I listen to music when I'm bored. Before 때, use -(으)ㄹ." },
      { k: 'not', q: '한강 낚시 축제<br>10월 3일~5일<br>처음 오신 분도 괜찮습니다.<br>낚싯대는 무료로 빌려드립니다.', a: ['낚싯대를 사야 돼요.', '축제는 10월에 해요.', '낚시를 안 해 본 사람도 갈 수 있어요.', '한강에서 해요.'], why: '무료로 빌려드립니다 means they lend you a fishing rod for free.' },
      { k: 'read', q: '저는 한국에 온 지 일 년 됐습니다. 처음에는 한국어를 못했지만 지금은 한국 친구도 많습니다. 시간이 있을 때 친구들과 등산을 합니다.', a: ['시간이 있으면 등산을 해요.', '한국에 어제 왔어요.', '친구가 없어요.', '등산한 적이 없어요.'], why: 'They go hiking with friends when they have time.' }] },

  { name: 'Give your opinion', goal: 'React, describe what you see, and say what you feel like.',
    words: [['디자인', 'design'], ['원피스', 'dress'], ['거울', 'mirror'], ['반지', 'ring'], ['귀걸이', 'earrings'], ['향수', 'perfume'], ['인기', 'popularity'], ['세일', 'sale'], ['교환', 'exchange'], ['환불', 'refund'], ['주머니', 'pocket'], ['탈의실', 'fitting room']],
    grammar: [
      { form: '-네요 / -군요', name: 'Noticing something', watch: 'Action verbs take -는군요: 일하는군요.', why: 'Both show that you have just noticed something. Stem + 네요 is warm and very common. -군요 sounds like "oh, I see". Action verbs take -는군요.', d: [
        ["It's really pretty!", '정말 [예쁘네요]!', '예뻐네요', '예쁜네요', 'Stem + 네요: 예쁘 + 네요.'],
        ['Your Korean is good!', '한국어 [잘하시네요]!', '잘하세네요', '잘해시네요', 'Stem + 시 + 네요, to be respectful.'],
        ["It's cold today!", '오늘 [춥네요]!', '추워네요', '추우네요', 'Stem + 네요. The ㅂ stays: 춥네요.'],
        ['Ah, so you work here', '아, 여기에서 [일하는군요]', '일하군요', '일해군요', 'Action verbs take 는군요.']] },
      { form: '-는 / -(으)ㄴ / -(으)ㄹ + noun', name: 'The one that...', watch: '먹는: eating now. 먹은: ate. 먹을: will eat.', why: 'The description goes in front of the noun. For now or in general, add 는. For the past, add (으)ㄴ. For something still to come, add (으)ㄹ. This is for action verbs. Describing words take (으)ㄴ for now: 작은 컵, a small cup.', d: [
        ["What's your favourite colour?", '[좋아하는] 색이 뭐예요?', '좋아할', '좋아해는', 'In general, so 는: a colour that you like.'],
        ['These are the clothes I bought yesterday', '어제 [산] 옷이에요', '사는', '살', 'It is in the past, so ㄴ: 산.'],
        ['Please show me the one over there', '저기 [있는] 거 보여 주세요', '있은', '있을', '있다 takes 는 for now.'],
        ["I'm buying clothes to wear tomorrow", '내일 [입을] 옷을 사요', '입고', '입은', 'It is still to come, so 을.']] },
      { form: '-아/어 보여요', name: 'It looks...', watch: 'Only with describing words.', why: 'Take the 아요/어요 form of a describing word, drop 요 and add 보여요.', d: [
        ['That looks delicious', '[맛있어] 보여요', '맛있', '맛있는', 'Use 맛있어요 without 요.'],
        ['You look tired today', '오늘 [피곤해] 보여요', '피곤하', '피곤한', 'Use 피곤해요 without 요.'],
        ['You look younger', '더 [젊어] 보여요', '젊', '젊은', 'Use 젊어요 without 요.'],
        ['Those clothes look comfortable', '그 옷이 [편해] 보여요', '편하', '편한', 'Use 편해요 without 요.']] },
      { form: 'verb + -(으)ㄹ래요', name: 'Feel like', watch: 'Friendly. With older people, use -(으)ㄹ까요?', why: 'Add ㄹ래요 after a vowel and 을래요 after a consonant. It says what you feel like doing, or asks a friend. It is casual, so avoid it with someone much older.', d: [
        ["I'll get this one", '저는 이거 [살래요]', '사래요', '사을래요', '사 ends in a vowel, so ㄹ래요.'],
        ['What do you feel like drinking?', '뭐 [마실래요]?', '마시래요', '마셔래요', '마시 ends in a vowel, so ㄹ래요.'],
        ["I don't feel like going", '저는 안 [갈래요]', '가래요', '가을래요', '가 ends in a vowel, so ㄹ래요.'],
        ['Do you want to sit here?', '여기에 [앉을래요]?', '앉래요', '앉아래요', '앉 ends in a consonant, so 을래요.']] }],
    scene: { name: 'The right dress', art: 'store', about: 'Otter goes shopping, with an honest eye.', d: [
      ['p', '어떤 옷을 찾으세요?', 'What kind of clothes are you looking for?'], ['o', '여행 갈 때 입을 원피스를 찾고 있어요.', "I'm looking for a dress to wear when I travel."],
      ['p', '이거 어떠세요? 요즘 제일 인기 있는 디자인이에요.', 'How about this? It is the most popular design these days.'], ['o', '와, 예쁘네요! 그런데 조금 작아 보여요.', "Wow, it's pretty! But it looks a bit small."],
      ['p', '그럼 큰 사이즈로 드릴게요. 탈의실은 저쪽이에요.', "Then I'll give you a bigger size. The fitting room is over there."], ['o', '감사합니다. 정말 편하네요!', "Thank you. It's really comfortable!"],
      ['p', '잘 어울리시네요! 색도 예쁘죠?', "It suits you! The colour is nice too, isn't it?"], ['o', '네, 이거 살래요.', "Yes, I'll take this one."]],
      ask: [['What does Otter want?', 'A dress for travelling', 'A ring', 'A present for a friend'], ['What was wrong with the first one?', 'It looked a bit small', 'It was too expensive', 'The colour was dark']],
      tip: 'React to anything around you: <b>크</b>네요! <b>맛있어</b> 보여요!' },
    say: [["What's your favourite food?", '[좋아하는] 음식이 뭐예요?'], ["It's cheap! I'll get this one.", '[싸네요]! 이거 [살래요].'], ['That looks delicious.', '그거 [맛있어 보여요].'], ['This is the ring I bought yesterday.', '어제 [산] 반지예요.'], ['What do you feel like eating?', '뭐 [먹을래요]?']],
    nabi: ['a clothes shop assistant with strong opinions', '어서 오세요! 어떤 옷 찾으세요?', 'Welcome! What kind of clothes are you looking for?', ['Describe what you want: a description, then the noun', 'React to something with -네요', 'Say how something looks, with -아/어 보여요'], 'First you offer something far too bright, then something plain. Prices are 30,000 to 50,000 won. You praise everything a little too much.', [/[는은을인긴] ?(옷|거|걸|것|색|바지|원피스|신발|모자|치마|디자인|가방|코트|셔츠)|[큰한운쁜싼른할갈볼] ?(옷|거|걸|것|색|바지|원피스|신발|모자|치마|디자인|가방|코트|셔츠)/, /네요|군요/, /보여|보이/]],
    exam: [
      { k: 'hear', who: 'p', q: '이 원피스 어떠세요?', en: 'How do you like this dress?', a: ['색이 예쁘네요.', '원피스를 입었네요.', '네, 원피스예요.', '어제 만났어요.'], why: 'The colour is pretty!' },
      { k: 'hear', who: 'p', q: '뭐 마실래요?', en: 'What do you feel like drinking?', a: ['따뜻한 차 마실래요.', '네, 마셨어요.', '컵이 예뻐요.', '커피가 없었어요.'], why: 'I feel like warm tea.' },
      { k: 'topic', q: '이 옷은 조금 작네요. 더 큰 옷으로 바꿔 주세요.', a: ['교환', '환불', '세일', '인기'], why: '교환 is an exchange. They want a bigger one, not their money back.' },
      { k: 'gap', q: '제가 지금 ( ) 책은 한국 소설이에요.', a: ['읽는', '읽고', '읽어서', '읽지만'], why: "The book I'm reading now. Before a noun, use 는." },
      { k: 'not', q: '여름 세일!<br>원피스 50% 세일<br>7월 1일~7월 7일<br>세일 상품은 환불할 수 없습니다.', a: ['세일하는 옷도 환불할 수 있어요.', '일주일 동안 세일해요.', '원피스가 싸요.', '여름에 하는 세일이에요.'], why: '환불할 수 없습니다 means no refunds.' },
      { k: 'read', q: '어제 친구와 옷을 사러 갔습니다. 저는 편해 보이는 바지를 샀습니다. 친구는 마음에 드는 옷이 없어서 사지 않았습니다.', a: ['저는 바지를 샀어요.', '친구도 바지를 샀어요.', '혼자 쇼핑했어요.', '저는 아무것도 안 샀어요.'], why: 'I bought trousers that looked comfortable. My friend bought nothing.' }] },

  { name: "Ask what's allowed", goal: 'Ask permission, and understand rules and simple instructions.',
    words: [['규칙', 'rule'], ['주차', 'parking'], ['담배', 'cigarette'], ['음료수', 'soft drink'], ['쓰레기', 'rubbish'], ['반려동물', 'pet'], ['자리', 'seat, place'], ['도서관', 'library'], ['비밀번호', 'password'], ['와이파이', 'Wi-Fi'], ['열쇠', 'key'], ['소리', 'sound']],
    grammar: [
      { form: '-아/어도 돼요', name: 'May I? You may', watch: 'Asking? Just raise your voice: 앉아도 돼요?', why: 'Take the 아요/어요 form, drop 요 and add 도 돼요. As a question it asks for permission. The answers are 네, 돼요 and 아니요, 안 돼요.', d: [
        ['May I sit here?', '여기 [앉아도] 돼요?', '앉도', '앉으도', 'Use 앉아요 without 요, then 도 돼요.'],
        ['May I take a photo?', '사진 [찍어도] 돼요?', '찍도', '찍아도', 'Use 찍어요 without 요, then 도 돼요.'],
        ['May I eat this?', '이거 [먹어도] 돼요?', '먹도', '먹으도', 'Use 먹어요 without 요, then 도 돼요.'],
        ['You may go in now', '지금 [들어가도] 돼요', '들어가어도', '들어갈도', 'Use 들어가요 without 요, then 도 돼요.']] },
      { form: '-(으)면 안 돼요', name: "You mustn't", watch: 'The opposite of -아/어도 돼요.', why: 'Add 면 after a vowel or ㄹ and 으면 after a consonant, then 안 돼요. Word for word it is "if you do, it won\'t do".', d: [
        ["You can't smoke here", '여기서 담배를 [피우면] 안 돼요', '피워면', '피우으면', '피우 ends in a vowel, so 면.'],
        ["You can't park here", '여기에 [주차하면] 안 돼요', '주차해면', '주차하고', '주차하 ends in a vowel, so 면.'],
        ["You mustn't talk loudly", '크게 [말하면] 안 돼요', '말해면', '말하으면', '말하 ends in a vowel, so 면.'],
        ["You mustn't drink this water", '이 물은 [마시면] 안 돼요', '마셔면', '마시으면', '마시 ends in a vowel, so 면.']] },
      { form: '-지 마세요', name: "Please don't", watch: 'Softer: -지 말아 주세요.', why: 'Stem + 지 마세요. It is polite but direct. To soften it, say -지 말아 주세요.', d: [
        ["Don't worry", '[걱정하지] 마세요', '걱정해지', '걱정하기', 'Stem + 지 마세요.'],
        ["Please don't touch", '[만지지] 마세요', '만져지', '만지기', 'Stem + 지 마세요.'],
        ["Please don't throw rubbish here", '여기에 쓰레기를 [버리지] 마세요', '버려지', '버리고', 'Stem + 지 마세요.'],
        ["Don't be late", '[늦지] 마세요', '늦기', '늦어', 'Stem + 지 마세요.']] },
      { form: '-(으)면 돼요', name: 'You just need to', watch: 'Doing this is enough.', why: 'It says that doing this is enough. Use it to give simple instructions, or ask 어떻게 하면 돼요? when you don\'t know what to do.', d: [
        ['You just write it here', '여기에 [쓰면] 돼요', '써면', '쓰으면', '쓰 ends in a vowel, so 면.'],
        ['You just take this bus', '이 버스를 [타면] 돼요', '타으면', '탔면', '타 ends in a vowel, so 면.'],
        ['You just need to come by three', '세 시까지 [오면] 돼요', '와면', '오으면', '오 ends in a vowel, so 면.'],
        ['What should I do?', '어떻게 [하면] 돼요?', '해면', '하으면', '하 ends in a vowel, so 면.']] }],
    scene: { name: 'Guesthouse rules', art: 'street', about: 'Jindo runs a small guesthouse.', d: [
      ['j', '여기 열쇠예요. 궁금한 거 있으세요?', "Here's your key. Do you have any questions?"], ['o', '네, 방에서 음식을 먹어도 돼요?', 'Yes, may I eat in the room?'],
      ['j', '방에서는 드시면 안 돼요. 일 층에서 드시면 돼요.', "You can't eat in the room. Just eat on the first floor."], ['o', '알겠어요. 와이파이 비밀번호는 뭐예요?', "OK. What's the Wi-Fi password?"],
      ['j', '열쇠에 있어요. 걱정하지 마세요.', "It's on the key. Don't worry."], ['o', '아침은 몇 시까지 오면 돼요?', 'By what time should I come for breakfast?'],
      ['j', '열 시까지 오시면 돼요. 밤에는 크게 말하지 마세요.', "Just come by ten. Please don't talk loudly at night."], ['o', '네. 친구가 와도 돼요?', 'OK. May a friend come over?']],
      ask: [['Where may Otter eat?', 'On the first floor', 'In the room', 'Outside'], ['Until when is breakfast?', 'Ten', 'Nine', 'Eleven']],
      tip: 'Ask before you do it: <b>사진 찍어도</b> 돼요?' },
    say: [['May I take photos here?', '여기서 사진 [찍어도 돼요]?'], ["You can't throw rubbish here.", '여기에 쓰레기를 [버리면 안 돼요].'], ["Don't worry. You just take this bus.", '[걱정하지 마세요]. 이 버스를 [타면 돼요].'], ['May I use the Wi-Fi?', '와이파이를 [써도 돼요]?'], ['By what time should I come?', '몇 시까지 [오면 돼요]?']],
    nabi: ['a guesthouse owner with many rules', '어서 오세요! 방은 이 층이에요. 궁금한 거 있으세요?', 'Welcome! Your room is on the second floor. Any questions?', ['Ask if something is allowed, with -아/어도 돼요?', 'Ask how to do something, with -(으)면 돼요?', 'Ask them not to do something, with -지 마세요'], 'You plan to knock on the door at six every morning to wake the guests: mention it cheerfully. No food in the rooms, no shoes inside, quiet after ten. Breakfast is until nine.', [/도 ?[돼되]/, /면 ?[돼되]/, /지 ?[마말]/]],
    exam: [
      { k: 'hear', who: 'j', q: '여기 앉아도 돼요?', en: 'May I sit here?', a: ['네, 앉으세요.', '네, 의자예요.', '아니요, 앉았어요.', '여기가 어디예요?'], why: 'Yes, please sit down.' },
      { k: 'news', who: 'j', q: '박물관 안에서는 음식을 드시면 안 됩니다. 일 층 카페를 이용해 주십시오.', en: 'You may not eat inside the museum. Please use the café on the first floor.', a: ['음식은 카페에서 먹으면 돼요.', '박물관에 카페가 없어요.', '박물관 안에서 먹어도 돼요.', '음식을 사면 안 돼요.'], why: 'You just need to eat in the café.' },
      { k: 'sign', q: '주차 금지', a: ['여기에 주차하면 안 됩니다.', '여기에 주차해도 됩니다.', '주차장이 넓습니다.', '주차는 무료입니다.'], why: '금지 means "not allowed", so no parking.' },
      { k: 'gap', q: '도서관에서는 크게 ( ) 안 돼요.', a: ['말하면', '말해도', '말하고', '말하러'], why: "You mustn't talk loudly in the library: -(으)면 안 돼요." },
      { k: 'not', q: '공원 규칙<br>밤 11시부터는 조용히 해 주세요.<br>쓰레기는 집으로 가져가세요.<br>반려동물과 함께 오셔도 됩니다.', a: ['공원에 쓰레기를 버려도 돼요.', '강아지와 같이 가도 돼요.', '밤늦게 크게 말하면 안 돼요.', '쓰레기를 집에 가져가야 돼요.'], why: '집으로 가져가세요 means "please take it home".' },
      { k: 'read', q: '도서관에서는 음식을 먹으면 안 됩니다. 물은 마셔도 됩니다. 책은 다섯 권까지 빌릴 수 있고, 이 주 안에 가져오면 됩니다.', a: ['도서관에서 물을 마셔도 돼요.', '책을 열 권 빌려도 돼요.', '음식을 먹어도 돼요.', '책을 한 달 동안 빌릴 수 있어요.'], why: 'Water is fine. The limit is five books for two weeks.' }] },

  { name: "Explain what's wrong", goal: 'Give reasons, set the scene, and sound less blunt.',
    words: [['약국', 'pharmacy'], ['병원', 'hospital, clinic'], ['증상', 'symptom'], ['열', 'fever'], ['콧물', 'runny nose'], ['알레르기', 'allergy'], ['주사', 'injection'], ['스트레스', 'stress'], ['잠', 'sleep'], ['건강', 'health'], ['이유', 'reason'], ['문제', 'problem']],
    grammar: [
      { form: '-기 때문에', name: 'Because (a clear reason)', watch: 'Noun + 때문에: 감기 때문에.', why: 'Stem + 기 때문에, or a noun + 때문에. It is a little more formal than -아/어서. Before a request or "let\'s", use -(으)니까 instead.', d: [
        ['I have to rest because I have a fever', '열이 [있기] 때문에 쉬어야 돼요', '있어', '있는', 'Stem + 기 때문에.'],
        ["I can't go because I'm busy", '[바쁘기] 때문에 못 가요', '바빠', '바쁜', 'Stem + 기 때문에.'],
        ["I couldn't sleep because of a cold", '감기 [때문에] 못 잤어요', '때문', '위해서', 'A noun goes straight before 때문에. 위해서 means "for the sake of".'],
        ["I didn't go because it rained", '비가 [왔기] 때문에 안 갔어요', '와', '왔는', 'For the past: 왔 + 기 때문에.']] },
      { form: '-는데 / -(으)ㄴ데', name: 'Setting the scene, but', watch: 'Nouns take 인데: 관광객인데.', why: 'It gives the background before your main point, and often means "but". Action verbs, 있다 and 없다 take 는데. Describing words take (으)ㄴ데. Nouns take 인데. The past is always 는데.', d: [
        ["I took medicine, but I'm still ill", '약을 [먹었는데] 아직 아파요', '먹었은데', '먹은데', 'The past always takes 는데.'],
        ['I have a headache. Do you have any medicine?', '머리가 [아픈데] 약 있어요?', '아프는데', '아파는데', '아프다 describes, so ㄴ데.'],
        ["I'm a tourist. Where is the hospital?", '저는 [관광객인데] 병원이 어디예요?', '관광객은데', '관광객는데', 'Nouns take 인데.'],
        ["I don't have a fever, but my throat hurts", '열은 [없는데] 목이 아파요', '없은데', '없인데', '있다 and 없다 take 는데.']] },
      { form: '-는 / -(으)ㄴ / -(으)ㄹ 것 같아요', name: 'I think, it seems', watch: 'In speech, often 거 같아요.', why: 'It softens what you say, and Koreans use it all the time. Now: 는 것 같아요. Past, or a describing word: (으)ㄴ 것 같아요. A guess about later: (으)ㄹ 것 같아요.', d: [
        ["I think I've caught a cold", '감기에 [걸린] 것 같아요', '걸려', '걸리고', 'It has already happened, so ㄴ 것 같아요.'],
        ['It looks like it will rain', '비가 [올] 것 같아요', '와', '오', 'A guess about later, so ㄹ 것 같아요.'],
        ["I think it's raining outside", '밖에 비가 [오는] 것 같아요', '와', '오고', 'It is happening now, so 는 것 같아요.'],
        ['I think this one is better', '이게 더 [좋은] 것 같아요', '좋아', '좋는', '좋다 describes, so 은 것 같아요.']] },
      { form: '-아/어지다', name: 'Becoming', watch: '좋아졌어요: it has got better.', why: 'Take the 아요/어요 form of a describing word, drop 요 and add 지다. 졌어요 means it has already changed.', d: [
        ["The weather's got cold", '날씨가 [추워졌어요]', '춥졌어요', '추운졌어요', 'Use 추워요 without 요, then 졌어요.'],
        ["It's got much better", '많이 [좋아졌어요]', '좋졌어요', '좋은졌어요', 'Use 좋아요 without 요, then 졌어요.'],
        ['My face has turned red', '얼굴이 [빨개졌어요]', '빨갛졌어요', '빨간졌어요', 'Use 빨개요 without 요, then 졌어요.'],
        ['Korean has become fun', '한국어가 [재미있어졌어요]', '재미있졌어요', '재미있는졌어요', 'Use 재미있어요 without 요, then 졌어요.']] }],
    scene: { name: 'Not feeling well', art: 'store', about: 'Penguin is the pharmacist today.', d: [
      ['p', '어디가 아프세요?', "What's the matter?"], ['o', '열은 없는데 목이 아파요. 감기에 걸린 것 같아요.', "I don't have a fever, but my throat hurts. I think I've caught a cold."],
      ['p', '언제부터 아프셨어요?', 'How long has it hurt?'], ['o', '어제부터요. 날씨가 갑자기 추워졌어요.', 'Since yesterday. The weather suddenly got cold.'],
      ['p', '이 약은 하루에 세 번 드세요.', 'Take this medicine three times a day.'], ['o', '먹으면 졸려요? 운전해야 되는데요.', 'Will it make me sleepy? I have to drive, you see.'],
      ['p', '네, 졸리기 때문에 운전하면 안 돼요.', "Yes, it makes you sleepy, so you mustn't drive."], ['o', '그럼 다른 약이 좋을 것 같아요.', 'Then I think another medicine would be better.']],
      ask: [["What's wrong with Otter?", 'A sore throat', 'A headache', 'A bad stomach'], ['Why does Otter want another medicine?', 'This one makes you sleepy', "It's too expensive", 'It tastes bad']],
      tip: 'Say where it hurts: <b>배</b>가 아픈데 약 있어요?' },
    say: [["I think I've caught a cold.", '감기에 [걸린 것 같아요].'], ['My stomach hurts. Do you have any medicine?', '배가 [아픈데] 약 있어요?'], ["It's got much better.", '많이 [좋아졌어요].'], ["I couldn't sleep because of stress.", '스트레스 [때문에] 못 잤어요.'], ['It looks like it will snow.', '눈이 [올 것 같아요].']],
    nabi: ['a pharmacist', '어서 오세요. 어디가 아프세요?', "Welcome. What's the matter?", ["Say what's wrong, with -는데 or -(으)ㄴ데", 'Say what you think it is, with 것 같아요', 'Give a reason, with 때문에'], 'Ask when it started, and why they think it happened. The medicine makes people sleepy. Never name a real medicine. Tell them to see a doctor if it gets worse.', [/데/, /[것거] ?같/, /때문/]],
    exam: [
      { k: 'hear', who: 'p', q: '왜 어제 안 왔어요?', en: "Why didn't you come yesterday?", a: ['감기 때문에 못 왔어요.', '내일 올 것 같아요.', '어제 왔어요.', '감기가 없어요.'], why: "I couldn't come because of a cold." },
      { k: 'hear', who: 'p', q: '밖에 비가 와요?', en: 'Is it raining outside?', a: ['네, 오는 것 같아요.', '네, 우산이에요.', '아니요, 안 갔어요.', '비가 좋아졌어요.'], why: 'Yes, I think so.' },
      { k: 'topic', q: '어제부터 열이 나고 콧물이 나요. 머리도 아파요.', a: ['증상', '계획', '취미', '약속'], why: '증상 is "symptoms": a fever, a runny nose and a headache.' },
      { k: 'gap', q: '저는 고기를 안 먹기 ( ) 채소 음식을 주문했어요.', a: ['때문에', '전에', '동안', '후에'], why: "I ordered vegetables because I don't eat meat." },
      { k: 'not', q: '이 약은 하루에 두 번 드세요.<br>밥을 먹은 후에 드세요.<br>졸리기 때문에 운전하지 마세요.', a: ['약을 먹고 운전해도 돼요.', '하루에 두 번 먹어요.', '밥을 먼저 먹어야 돼요.', '이 약을 먹으면 졸려요.'], why: "운전하지 마세요 means \"please don't drive\"." },
      { k: 'read', q: '요즘 일이 많아져서 스트레스를 많이 받았습니다. 그래서 지난달부터 매일 산책을 합니다. 산책을 하면 기분이 좋아지고 잠도 잘 잡니다.', a: ['산책을 하고 잠을 잘 자요.', '요즘 일이 없어요.', '산책을 하면 스트레스를 받아요.', '어제부터 산책을 해요.'], why: 'Since they started walking every day, they feel better and sleep well.' }] },

  { name: 'Do two things at once', goal: 'Talk about busy days, choices and interruptions.',
    words: [['음악', 'music'], ['라디오', 'radio'], ['전화', 'phone call'], ['문자', 'text message'], ['드라마', 'TV drama'], ['뉴스', 'news'], ['간식', 'snack'], ['설거지', 'washing-up'], ['준비', 'preparation'], ['게임', 'game'], ['낮잠', 'nap'], ['운전', 'driving']],
    grammar: [
      { form: '-(으)면서', name: 'While (same person)', watch: 'One person does both.', why: 'Add 면서 after a vowel or ㄹ and 으면서 after a consonant. The same person does both things. The tense goes on the last verb only.', d: [
        ['I listen to music while I exercise', '음악을 [들으면서] 운동해요', '듣면서', '들면서', 'The ㄷ in 듣다 turns into ㄹ: 들으면서.'],
        ["Let's talk over coffee", '커피를 [마시면서] 이야기해요', '마셔면서', '마시으면서', '마시 ends in a vowel, so 면서.'],
        ['I watch dramas while I eat', '밥을 [먹으면서] 드라마를 봐요', '먹면서', '먹어면서', '먹 ends in a consonant, so 으면서.'],
        ["Don't text while you drive", '[운전하면서] 문자를 보내지 마세요', '운전해면서', '운전하으면서', '운전하 ends in a vowel, so 면서.']] },
      { form: '-거나, (이)나', name: 'Or', watch: 'Verbs take -거나. Nouns take (이)나.', why: 'Between verbs, use stem + 거나. Between nouns, use 나 after a vowel and 이나 after a consonant.', d: [
        ['I read books or watch films', '책을 [읽거나] 영화를 봐요', '읽이나', '읽어나', 'Between verbs, stem + 거나.'],
        ['At the weekend I rest or meet friends', '주말에는 [쉬거나] 친구를 만나요', '쉬어거나', '쉬이나', 'Between verbs, stem + 거나.'],
        ['Coffee or tea, please', '커피[나] 차 주세요', '이나', '거나', '커피 is a noun ending in a vowel, so 나.'],
        ['Please take the subway or a bus', '지하철[이나] 버스를 타세요', '나', '거나', '지하철 is a noun ending in a consonant, so 이나.']] },
      { form: '-다가', name: 'In the middle of', watch: 'Something interrupts, or changes.', why: 'Stem + 다가. You were in the middle of one thing when another happened, or you switched to something else. The same person does both.', d: [
        ['I fell asleep while watching a film', '영화를 [보다가] 잤어요', '보는다가', '봐다가', 'Stem + 다가.'],
        ['I met a friend on my way home', '집에 [가다가] 친구를 만났어요', '간다가', '가는다가', 'Stem + 다가.'],
        ['I hurt my hand while cooking', '[요리하다가] 손을 다쳤어요', '요리해다가', '요리한다가', 'Stem + 다가.'],
        ['Go straight, then turn right', '쭉 [가다가] 오른쪽으로 가세요', '가고다가', '간다가', 'Stem + 다가 also gives directions that change.']] },
      { form: '-는 동안, 동안', name: 'During, while', watch: 'Two people can be busy: 제가 요리하는 동안 쉬세요.', why: 'Verb stem + 는 동안, or a noun or length of time + 동안. Unlike -(으)면서, two people can do different things.', d: [
        ['Please rest while I cook', '제가 [요리하는] 동안 쉬세요', '요리하고', '요리해', 'Stem + 는 동안.'],
        ['I read while I waited for the plane', '비행기를 [기다리는] 동안 책을 읽었어요', '기다리고', '기다려', 'Stem + 는 동안, even in the past.'],
        ['I cleaned while the child slept', '아이가 [자는] 동안 청소했어요', '자고', '자', 'Stem + 는 동안, even in the past.'],
        ['I travelled for a week', '일주일 [동안] 여행했어요', '부터', '까지', 'A length of time goes straight before 동안.']] }],
    scene: { name: 'A lazy Sunday', art: 'cafe', about: 'Rabbit asks about your weekend.', d: [
      ['r', '어제 뭐 했어요?', 'What did you do yesterday?'], ['o', '집에서 청소하다가 잤어요.', 'I fell asleep in the middle of cleaning at home.'],
      ['r', '피곤했군요! 저는 음악을 들으면서 빵을 만들었어요.', 'You were tired! I made bread while listening to music.'], ['o', '와, 저는 주말에 보통 친구를 만나거나 게임을 해요.', 'Wow. At weekends I usually meet friends or play games.'],
      ['r', '그럼 다음 주말에 카페에 오세요. 커피 마시면서 이야기해요.', "Then come to the café next weekend. Let's talk over coffee."], ['o', '좋아요! 빵이나 케이크도 먹고 싶어요.', "Great! I'd like some bread or cake too."],
      ['r', '제가 빵을 만드는 동안 케이크를 드세요.', 'Have some cake while I make the bread.'], ['o', '하하, 제가 도와드릴게요!', "Haha, I'll help you!"]],
      ask: [['What happened while Otter was cleaning?', 'They fell asleep', 'A friend came', 'The phone rang'], ['What did Rabbit do yesterday?', 'Made bread', 'Played games', 'Met friends']],
      tip: 'Say your own mix: <b>밥을 먹으면서 뉴스를</b> 봐요.' },
    say: [['I drink coffee while I work.', '[일하면서] 커피를 마셔요.'], ['At the weekend I rest or play games.', '주말에는 [쉬거나] 게임을 해요.'], ['I fell asleep while watching a drama.', '드라마를 [보다가] 잤어요.'], ['Please rest while I clean.', '제가 [청소하는 동안] 쉬세요.'], ['Tea or juice, please.', '차[나] 주스 주세요.']],
    nabi: ['yourself, catching up on a Sunday evening', '이번 주말에 뭐 했어요?', 'What did you do this weekend?', ['Say two things you do at once, with -(으)면서', 'Give two choices, with -거나 or (이)나', 'Say what you were in the middle of, with -다가'], 'You fell asleep while cooking and burned the ramyeon. Ask what they were doing when something happened, what they usually do at weekends, and what they do while they eat.', [/면서/, /거나|[가-힣]나 /, /다가/]],
    exam: [
      { k: 'hear', who: 'r', q: '주말에 보통 뭐 해요?', en: 'What do you usually do at the weekend?', a: ['책을 읽거나 운동해요.', '지난주에 갔어요.', '주말이 아니에요.', '네, 주말이에요.'], why: 'I read or exercise.' },
      { k: 'hear', who: 'r', q: '왜 손을 다쳤어요?', en: 'How did you hurt your hand?', a: ['요리하다가 다쳤어요.', '요리할 거예요.', '손을 씻어요.', '요리가 맛있어요.'], why: 'I hurt it while cooking.' },
      { k: 'topic', q: '일어나서 물을 마셔요. 밥을 먹으면서 뉴스를 봐요. 그리고 출근해요.', a: ['아침', '휴가', '생일', '건강'], why: 'Getting up, breakfast and going to work: it is their morning.' },
      { k: 'gap', q: '아이가 ( ) 동안 빨래를 했어요.', a: ['자는', '자고', '자서', '자면'], why: 'I did the laundry while the child slept: 는 동안.' },
      { k: 'not', q: '운전하면서 전화하지 마세요!<br>졸릴 때는 쉬거나 음료수를 드세요.<br>다음 휴게소: 20km', a: ['운전하면서 전화해도 돼요.', '졸리면 쉬는 게 좋아요.', '음료수를 마셔도 돼요.', '조금 더 가면 휴게소가 있어요.'], why: "It says not to phone while you drive. 휴게소 is a rest stop." },
      { k: 'read', q: '어제 버스를 타고 집에 가다가 잠이 들었습니다. 그래서 집 앞에서 못 내렸습니다. 다시 버스를 기다리는 동안 비도 왔습니다.', a: ['버스에서 잤어요.', '집 앞에서 내렸어요.', '택시를 타고 갔어요.', '날씨가 좋았어요.'], why: '잠이 들었습니다 means "fell asleep". They missed their stop.' }] },

  { name: "Say what you're good at", goal: 'Talk about what you like doing, what is easy, and what you know how to do.',
    words: [['수영', 'swimming'], ['피아노', 'piano'], ['기타', 'guitar'], ['그림', 'picture, drawing'], ['춤', 'dance'], ['태권도', 'taekwondo'], ['연습', 'practice'], ['선수', 'player, athlete'], ['대회', 'competition'], ['동호회', 'hobby club'], ['발음', 'pronunciation'], ['단어', 'word']],
    grammar: [
      { form: '-는 것 (-는 거)', name: 'Doing something, as a thing', watch: 'In speech: 것이 → 게, 것을 → 걸.', why: 'Stem + 는 것 turns a verb into a thing, like English "-ing": 요리하는 것 is "cooking". In speech 것 becomes 거, 것이 becomes 게 and 것을 becomes 걸.', d: [
        ['I like cooking', '저는 [요리하는] 것을 좋아해요', '요리해', '요리하', 'Stem + 는 것.'],
        ['Learning Korean is fun', '한국어를 [배우는] 게 재미있어요', '배워', '배우', 'Stem + 는 게.'],
        ['I like taking photos', '사진 [찍는] 걸 좋아해요', '찍어', '찍', 'Stem + 는 걸.'],
        ['My hobby is drawing', '제 취미는 그림을 [그리는] 거예요', '그려', '그리', 'Stem + 는 거예요.']] },
      { form: '-기 쉬워요 / 어려워요 / 시작했어요', name: 'Easy to, hard to, start to', watch: 'Also with 좋다 and 싫다.', why: 'Stem + 기 is another way to make a verb into a noun. Use it with 쉽다, 어렵다, 좋다, 싫다 and 시작하다.', d: [
        ['This word is hard to memorise', '이 단어는 [외우기] 어려워요', '외워', '외우는', 'Stem + 기 어려워요.'],
        ['This place is easy to find', '여기는 [찾기] 쉬워요', '찾아', '찾는', 'Stem + 기 쉬워요.'],
        ["I've started learning the piano", '피아노를 [배우기] 시작했어요', '배워', '배우는', 'Stem + 기 시작했어요.'],
        ['I hate getting up in the morning', '아침에 [일어나기] 싫어요', '일어나', '일어난', 'Stem + 기 싫어요.']] },
      { form: '-(으)ㄹ 줄 알아요 / 몰라요', name: 'Know how to', watch: 'For skills you learned.', why: 'Add ㄹ 줄 after a vowel and 을 줄 after a consonant. It is for skills you have learned. -(으)ㄹ 수 있어요 also covers whether you are able to today.', d: [
        ['I know how to swim', '[수영할] 줄 알아요', '수영하는', '수영한', '수영하 ends in a vowel, so ㄹ 줄.'],
        ['I know how to read Hangul', '한글을 [읽을] 줄 알아요', '읽는', '읽은', '읽 ends in a consonant, so 을 줄.'],
        ["I don't know how to drive", '저는 [운전할] 줄 몰라요', '운전하는', '운전한', '운전하 ends in a vowel, so ㄹ 줄.'],
        ['Do you know how to make kimchi?', '김치 [만들] 줄 알아요?', '만들을', '만드는', '만들 already ends in ㄹ, so just add 줄.']] },
      { form: 'noun + 마다', name: 'Every, each', watch: '날마다 is the same as 매일.', why: '마다 goes straight after a time or a noun, and never changes shape. 날마다 means the same as 매일.', d: [
        ['I practise every day', '날[마다] 연습해요', '까지', '만', '마다 means "every".'],
        ['I go hiking every weekend', '주말[마다] 등산해요', '까지', '부터', '마다 means "every".'],
        ['Everyone is different', '사람[마다] 달라요', '도', '까지', '마다 also means "each".'],
        ['A bus comes every hour', '한 시간[마다] 버스가 와요', '까지', '부터', 'After a length of time, it means "every".']] }],
    scene: { name: 'Hidden talents', art: 'river', about: 'Nabi and Otter compare hobbies.', d: [
      ['c', '쉬는 날에 뭐 하는 걸 좋아해요?', 'What do you like doing on your days off?'], ['o', '저는 기타 치는 걸 좋아해요.', 'I like playing the guitar.'],
      ['c', '와, 저는 기타를 칠 줄 몰라요.', "Wow, I don't know how to play the guitar."], ['o', '배우기 쉬워요. 저는 날마다 연습해요.', "It's easy to learn. I practise every day."],
      ['c', '저는 주말마다 춤을 배워요.', 'I learn dance every weekend.'], ['o', '재미있겠어요! 어렵지 않아요?', "That sounds fun! Isn't it hard?"],
      ['c', '처음에는 외우기 어려웠는데 지금은 괜찮아요.', "It was hard to memorise at first, but it's fine now."], ['o', '그럼 우리 같이 공연할까요?', 'Then shall we do a show together?']],
      ask: [["What doesn't Nabi know how to do?", 'Play the guitar', 'Dance', 'Sing'], ['When does Nabi learn dance?', 'Every weekend', 'Every day', 'Every month']],
      tip: 'Say your own: <b>요리하는</b> 걸 좋아해요. <b>주말</b>마다 해요.' },
    say: [['I like singing.', '저는 [노래하는] 걸 좋아해요.'], ['I know how to play the piano.', '피아노를 [칠 줄 알아요].'], ['I learn taekwondo every weekend.', '주말[마다] 태권도를 배워요.'], ['This word is hard to read.', '이 단어는 [읽기 어려워요].'], ["I've started learning the guitar.", '기타를 [배우기 시작했어요].']],
    nabi: ['yourself, at a hobby club', '안녕하세요! 뭐 하는 걸 좋아해요?', 'Hi! What do you like doing?', ['Say what you like doing, with -는 걸 or -는 것', 'Say what you know how to do, or not, with -(으)ㄹ 줄', 'Say how often you do it, with 마다'], "You dance every weekend, badly. You don't know how to swim. Invite them to join the club.", [/는 ?[것거걸게]/, /줄 ?[아알몰]/, /마다/]],
    exam: [
      { k: 'hear', who: 'c', q: '수영할 줄 알아요?', en: 'Do you know how to swim?', a: ['아니요, 배운 적이 없어요.', '네, 수영장이에요.', '아니요, 수영을 알아요.', '네, 바다가 예뻐요.'], why: "No, I've never learned." },
      { k: 'hear', who: 'c', q: '얼마나 자주 운동해요?', en: 'How often do you exercise?', a: ['주말마다 해요.', '운동이 어려워요.', '공원에서 해요.', '친구하고 해요.'], why: 'Every weekend.' },
      { k: 'topic', q: '저는 그림 그리는 것을 좋아해요. 주말마다 그림을 그려요.', a: ['취미', '직업', '날씨', '약속'], why: '취미 is "hobby".' },
      { k: 'gap', q: '이 단어는 너무 길어서 ( ) 어려워요.', a: ['외우기', '외우고', '외우러', '외우지만'], why: 'It is hard to memorise: stem + 기 어려워요.' },
      { k: 'not', q: '기타 동호회<br>수요일마다 저녁 7시<br>칠 줄 몰라도 괜찮아요. 가르쳐 드려요!<br>기타는 가져오세요.', a: ['기타를 칠 줄 알아야 돼요.', '일주일에 한 번 만나요.', '기타가 있어야 돼요.', '기타를 배울 수 있어요.'], why: "칠 줄 몰라도 괜찮아요 means it's fine if you can't play." },
      { k: 'read', q: '저는 작년에 태권도를 배우기 시작했습니다. 처음에는 어려웠지만 날마다 연습했습니다. 다음 달에는 대회에 나갈 겁니다.', a: ['다음 달에 대회가 있어요.', '태권도를 배운 적이 없어요.', '주말에만 연습해요.', '처음부터 쉬웠어요.'], why: 'They will take part in a competition next month.' }] },

  { name: 'Make a decision', goal: "Say what you've decided, how things turned out, and what you hope for.",
    words: [['결정', 'decision'], ['이사', 'moving house'], ['졸업', 'graduation'], ['취직', 'getting a job'], ['시험', 'exam'], ['공부', 'study'], ['꿈', 'dream'], ['미래', 'future'], ['결혼', 'marriage'], ['목표', 'goal'], ['방법', 'way, method'], ['신청', 'application']],
    grammar: [
      { form: '-기로 했어요', name: "I've decided to", watch: 'Also for plans you agreed on together.', why: 'Stem + 기로 했어요. Use it for a decision, or a plan you have agreed with someone.', d: [
        ["I've decided to go to Korea", '한국에 [가기로] 했어요', '갈기로', '가러', 'Stem + 기로 했어요.'],
        ["I've arranged to meet a friend tomorrow", '내일 친구를 [만나기로] 했어요', '만날기로', '만나러', 'Stem + 기로 했어요.'],
        ["I've decided not to smoke", '담배를 안 [피우기로] 했어요', '피워기로', '피우고', 'Stem + 기로 했어요.'],
        ["Let's agree to leave at six", '우리 여섯 시에 [출발하기로] 해요', '출발해기로', '출발하러', 'Stem + 기로 해요 makes a plan together.']] },
      { form: '-게 됐어요', name: 'It turned out that', watch: 'Not your choice. For a choice, use -기로 했어요.', why: 'Stem + 게 됐어요. Things turned out this way, or changed over time. If it was your own choice, use -기로 했어요.', d: [
        ["I've ended up living in Seoul", '서울에서 [살게] 됐어요', '사게', '살아', 'Stem + 게 됐어요.'],
        ["I've come to like kimchi", '김치를 [좋아하게] 됐어요', '좋아해게', '좋아하기', 'Stem + 게 됐어요.'],
        ['I got into learning Korean thanks to a friend', '친구 덕분에 한국어를 [배우게] 됐어요', '배워게', '배우기', 'Stem + 게 됐어요.'],
        ["It turns out I'm leaving early", '일찍 [떠나게] 됐어요', '떠난게', '떠나기', 'Stem + 게 됐어요.']] },
      { form: '-(으)려면', name: 'If you want to', watch: 'Followed by advice: -아/어야 돼요, -(으)세요.', why: 'Add 려면 after a vowel or ㄹ and 으려면 after a consonant. What follows is advice: what you need to do to manage it.', d: [
        ['What do I need to do to get to Myeongdong?', '명동에 [가려면] 어떻게 해야 돼요?', '가러면', '갈려면은', '가 ends in a vowel, so 려면.'],
        ['To get a ticket, you need to go early', '표를 [사려면] 일찍 가야 돼요', '사러면', '사으려면', '사 ends in a vowel, so 려면.'],
        ['To get a job at a Korean company, you need good Korean', '한국 회사에 [취직하려면] 한국어를 잘해야 돼요', '취직해려면', '취직하러면', '취직하 ends in a vowel, so 려면.'],
        ['To take a photo, go over there', '사진을 [찍으려면] 저기로 가세요', '찍려면', '찍으러면', '찍 ends in a consonant, so 으려면.']] },
      { form: '-(으)면 좋겠어요', name: 'I hope, I wish', watch: '-았/었으면 좋겠어요 means the same.', why: 'Stem + (으)면 좋겠어요. The form -았/었으면 좋겠어요 means the same and is very common for wishes.', d: [
        ['I hope the weather is good tomorrow', '내일 날씨가 [좋으면] 좋겠어요', '좋면', '좋아면', '좋 ends in a consonant, so 으면.'],
        ['I hope the exam goes well', '시험을 잘 [봤으면] 좋겠어요', '봤면', '봐면', '봤 ends in a consonant, so 으면.'],
        ['I hope my friend gets better soon', '친구가 빨리 [나으면] 좋겠어요', '낫으면', '낫면', 'The ㅅ in 낫다 drops: 나으면.'],
        ['I wish the room were bigger', '방이 더 [컸으면] 좋겠어요', '크었으면', '컸면', '크 + 었 shrinks to 컸, then 으면.']] }],
    scene: { name: 'Big news', art: 'food', about: 'Grandma Bear wants to hear everything.', d: [
      ['b', '요즘 어떻게 지내요?', 'How are you doing these days?'], ['o', '저 한국에서 일하게 됐어요!', "It turns out I'm going to work in Korea!"],
      ['b', '정말요? 축하해요! 언제부터 일해요?', 'Really? Congratulations! When do you start?'], ['o', '다음 달부터 일하기로 했어요. 이사도 해야 돼요.', "I've agreed to start next month. I have to move house too."],
      ['b', '좋은 집을 구하려면 빨리 찾아야 돼요.', 'To get a good place, you need to look soon.'], ['o', '네, 회사에서 가까우면 좋겠어요.', "Yes, I hope it's close to work."],
      ['b', '우리 식당 근처는 어때요? 조용하고 싸요.', "How about near our restaurant? It's quiet and cheap."], ['o', '좋아요! 그럼 날마다 여기서 먹게 될 것 같아요.', "Great! Then I think I'll end up eating here every day."]],
      ask: [["What is Otter's news?", "They'll work in Korea", "They're getting married", "They're going home"], ['What does Otter hope for?', 'A home close to work', 'A bigger kitchen', 'A view of the river']],
      tip: 'Share a real decision: <b>한국어를 매일 공부하기로</b> 했어요.' },
    say: [["I've decided to go to Korea next year.", '내년에 한국에 [가기로 했어요].'], ['What do I need to do to get to Seoul Station?', '서울역에 [가려면] 어떻게 해야 돼요?'], ["I've come to like Korean food.", '한국 음식을 [좋아하게 됐어요].'], ['I hope the exam is easy.', '시험이 쉬우면 [좋겠어요].'], ["We've arranged to meet at six.", '우리 여섯 시에 [만나기로 했어요].']],
    nabi: ['yourself, hearing a friend\'s news', '요즘 어떻게 지내요? 새 소식 있어요?', 'How are you these days? Any news?', ["Say something you've decided, with -기로 했어요", 'Say how something turned out, with -게 됐어요', 'Say what you hope, with -(으)면 좋겠어요'], "Be excited. Ask how it happened and what they hope for. Mention that you've decided to stop eating ramyeon at midnight.", [/기로/, /게 ?[됐되돼]/, /면 ?좋겠/]],
    exam: [
      { k: 'hear', who: 'b', q: '이번 휴가에 뭐 하기로 했어요?', en: 'What have you decided to do on your holiday?', a: ['부산에 가기로 했어요.', '부산에서 왔어요.', '휴가가 좋아요.', '네, 휴가예요.'], why: "I've decided to go to Busan." },
      { k: 'hear', who: 'b', q: '서울역에 가려면 어떻게 해야 돼요?', en: 'What do I need to do to get to Seoul Station?', a: ['지하철을 타면 돼요.', '서울역이 커요.', '네, 가기로 했어요.', '어제 갔어요.'], why: 'You just take the subway.' },
      { k: 'topic', q: '열심히 공부해서 나중에 한국 회사에서 일하고 싶어요.', a: ['꿈', '취미', '가족', '날씨'], why: '꿈 is "dream".' },
      { k: 'gap', q: '한국어를 ( ) 매일 연습해야 돼요.', a: ['잘하려면', '잘해서', '잘하거나', '잘하지만'], why: 'To be good at Korean, you need to practise every day.' },
      { k: 'not', q: '태권도 수업 신청<br>신청하려면 이메일을 보내세요.<br>3월 1일까지 신청할 수 있습니다.<br>수업은 3월 5일에 시작합니다.', a: ['수업을 시작한 후에 신청해도 돼요.', '이메일로 신청해요.', '수업은 3월에 시작해요.', '3월 1일까지 신청해야 돼요.'], why: 'Applications close on 1 March, before the class starts.' },
      { k: 'read', q: '저는 한국에 여행을 왔습니다. 그런데 한국 음식을 좋아하게 되어서 요리를 배우기로 했습니다. 나중에 한국 식당을 열면 좋겠습니다.', a: ['한국 요리를 배울 거예요.', '한국 식당을 열었어요.', '한국에 일하러 왔어요.', '한국 음식을 안 좋아해요.'], why: "They've decided to learn cooking. The restaurant is still a hope." }] },

  { name: 'Chat like a neighbour', goal: 'Compare things, check you agree, and talk about how much or how little.',
    words: [['동네', 'neighbourhood'], ['이웃', 'neighbour'], ['소문', 'rumour'], ['골목', 'alley'], ['가게', 'shop'], ['단골', 'regular customer'], ['배우', 'actor'], ['물건', 'thing, item'], ['값', 'price'], ['장소', 'place'], ['고양이', 'cat'], ['강아지', 'puppy']],
    grammar: [
      { form: 'noun + 처럼 / 같이', name: 'Like, as', watch: 'On its own, 같이 means "together".', why: 'Both go straight after a noun and mean "like". On its own, 같이 means "together".', d: [
        ['I want to speak like a Korean', '한국 사람[처럼] 말하고 싶어요', '마다', '밖에', '처럼 means "like".'],
        ["You're as cool as an actor", '배우[처럼] 멋있어요', '까지', '마다', '처럼 means "like" or "as... as".'],
        ['They laugh like a child', '아이[같이] 웃어요', '까지', '밖에', 'After a noun, 같이 means "like".'],
        ["Today it's hot like summer", '오늘은 여름[처럼] 더워요', '마다', '밖에', '처럼 means "like".']] },
      { form: '밖에 + 없어요, 안, 못', name: 'Only, nothing but', watch: 'Always with a negative. 만 takes a normal verb.', why: '밖에 always goes with a negative: 없어요, 안, 못 or 몰라요. It feels like "that\'s all". 만 also means "only", but goes with a normal verb.', d: [
        ['I only have ten thousand won', '만 원[밖에] 없어요', '만', '이나', '없어요 is negative, so 밖에.'],
        ['I can only speak a little Korean', '한국어를 조금[밖에] 못해요', '만', '이나', '못해요 is negative, so 밖에.'],
        ["There's only one left", '한 개[밖에] 안 남았어요', '만', '나', '안 is negative, so 밖에.'],
        ['I drink nothing but water', '물[밖에] 안 마셔요', '만', '이나', '안 is negative, so 밖에. 물만 안 마셔요 would mean the opposite.']] },
      { form: 'amount + (이)나', name: 'As much as, no less than', watch: 'The opposite feeling to 밖에.', why: 'After an amount, 나 or 이나 shows that it feels like a lot. It is the opposite of 밖에. Use 나 after a vowel and 이나 after a consonant.', d: [
        ['I drank five cups of coffee!', '커피를 다섯 잔[이나] 마셨어요', '나', '밖에', '잔 ends in a consonant, so 이나. 밖에 would need a negative.'],
        ['I waited a whole two hours', '두 시간[이나] 기다렸어요', '나', '밖에', '시간 ends in a consonant, so 이나.'],
        ['They have four cats!', '고양이가 네 마리[나] 있어요', '이나', '밖에', '마리 ends in a vowel, so 나.'],
        ["I've already seen it three times", '벌써 세 번[이나] 봤어요', '나', '밖에', '번 ends in a consonant, so 이나.']] },
      { form: '-지요? (-죠?)', name: 'Right? Isn\'t it?', watch: 'Usually said as 죠.', why: 'Stem + 지요, usually said 죠. You think you know the answer and are checking. It also makes a question softer: 어디죠?', d: [
        ["It's hot today, isn't it?", '오늘 [덥죠]?', '더워죠', '덥어죠', 'Stem + 죠.'],
        ['This place is good, right?', '이 집 [맛있죠]?', '맛있어죠', '맛있는죠', 'Stem + 죠.'],
        ["You're Korean, aren't you?", '한국 [분이시죠]?', '분이세죠', '분시죠', '이다 + 시 + 죠: 이시죠.'],
        ["We've met before, haven't we?", '우리 전에 [만났죠]?', '만나았죠', '만났어죠', 'For the past: 만났 + 죠.']] }],
    scene: { name: 'A new neighbour', art: 'street', about: 'Jindo knows everyone on this street.', d: [
      ['j', '새로 이사 오셨죠?', "You've just moved in, right?"], ['o', '네, 지난주에 왔어요. 이 동네 정말 조용하네요.', 'Yes, I came last week. This neighbourhood is really quiet.'],
      ['j', '그렇죠? 저는 여기에서 십 년이나 살았어요.', "Isn't it? I've lived here for ten whole years."], ['o', '와! 그럼 맛있는 식당도 아시죠?', 'Wow! Then you know good restaurants too, right?'],
      ['j', '저 골목 식당이 좋아요. 할머니가 엄마처럼 잘해 주세요.', 'The one in that alley is good. The grandmother there looks after you like a mum.'], ['o', '꼭 가 볼게요. 비싸지 않죠?', "I'll be sure to go. It's not expensive, is it?"],
      ['j', '네, 팔천 원밖에 안 해요.', "No, it's only eight thousand won."], ['o', '정말 싸네요! 같이 가실래요?', "That's really cheap! Would you like to come with me?"]],
      ask: [['How long has Jindo lived here?', 'Ten years', 'A week', 'Two years'], ['How much is the food?', '8,000 won', '18,000 won', '5,000 won']],
      tip: 'Start small talk anywhere: 오늘 <b>춥</b>죠?' },
    say: [["Today it's cold like winter.", '오늘은 겨울[처럼] 추워요.'], ['I only have five thousand won.', '오천 원[밖에 없어요].'], ['I drank three cups of coffee! (that many)', '커피를 세 잔[이나] 마셨어요.'], ["It's really delicious, isn't it?", '정말 [맛있죠]?'], ['I only slept for three hours.', '세 시간[밖에 못 잤어요].']],
    nabi: ['a chatty older neighbour', '새로 이사 오셨죠? 반가워요!', "You've just moved in, right? Nice to meet you!", ['Check something with -죠?', 'Say "only", with 밖에', 'Compare something, with 처럼 or 같이'], 'You have lived here for twenty years, have four cats and know every restaurant. You exaggerate. Ask how long they have been here and how much Korean they speak.', [/죠|지요/, /밖에/, /처럼|같이/]],
    exam: [
      { k: 'hear', who: 'j', q: '오늘 정말 덥죠?', en: "It's really hot today, isn't it?", a: ['네, 여름처럼 더워요.', '네, 덥지 않아요.', '아니요, 더워요.', '네, 여름이 없어요.'], why: "Yes, it's hot like summer." },
      { k: 'hear', who: 'j', q: '한국어 잘하시네요!', en: 'Your Korean is good!', a: ['아니에요. 조금밖에 못해요.', '네, 한국이에요.', '아니요, 한국어예요.', '한국어가 없어요.'], why: 'Not at all. I can only speak a little.' },
      { k: 'topic', q: '여기는 골목이 많고 조용해요. 이웃들도 친절해요.', a: ['동네', '계절', '취미', '시험'], why: '동네 is "neighbourhood".' },
      { k: 'gap', q: '지갑에 천 원( ) 없어요.', a: ['밖에', '이나', '처럼', '마다'], why: 'Only a thousand won. With 없어요, use 밖에.' },
      { k: 'not', q: '고양이를 찾습니다!<br>이름: 나비, 세 살<br>눈처럼 하얀 고양이입니다.<br>지난 토요일에 시장 골목에서 잃어버렸습니다.', a: ['고양이가 까만색이에요.', '고양이 이름은 나비예요.', '고양이는 세 살이에요.', '토요일에 잃어버렸어요.'], why: '눈처럼 하얀 means "white as snow".' },
      { k: 'read', q: '우리 동네에는 작은 빵집이 있습니다. 빵이 다섯 가지밖에 없지만 정말 맛있습니다. 그래서 사람들이 한 시간이나 기다립니다.', a: ['사람들이 오래 기다려요.', '빵이 아주 많아요.', '빵집이 커요.', '빵이 맛없어요.'], why: '한 시간이나 means "a whole hour".' }] },

  { name: 'Talk casually with a friend', goal: "Drop the 요, once someone says it's all right.",
    words: [['반말', 'casual speech'], ['존댓말', 'polite speech'], ['나', 'I, me (casual)'], ['너', 'you (casual)'], ['우리', 'we, our'], ['나이', 'age'], ['동갑', 'the same age'], ['선배', 'senior at school or work'], ['후배', 'junior at school or work'], ['사이', 'relationship'], ['농담', 'joke'], ['비밀', 'secret']],
    grammar: [
      { form: '-아/어 (no 요)', name: 'Casual sentences', watch: 'Close friends and children only. 저 → 나.', why: 'Drop 요: 먹어요 → 먹어, 갔어요 → 갔어. "I" is 나, "my" is 내 and "you" is 너. Only use it with close friends or children, or once you have agreed to. When unsure, keep 요.', d: [
        ["I'm going home now (casual)", '나 지금 집에 [가]', '가요', '가다', 'Take 요 off 가요.'],
        ['What are you doing? (casual)', '뭐 [해]?', '해요', '하다', 'Take 요 off 해요.'],
        ['I saw a film yesterday (casual)', '어제 영화 [봤어]', '봤어요', '봤', 'Take 요 off 봤어요.'],
        ['I like it too (casual)', '나도 [좋아]', '좋아요', '좋', 'Take 요 off 좋아요.']] },
      { form: '(이)야, 아니야', name: 'Casual "is" and "isn\'t"', watch: '뭐예요? → 뭐야?', why: '예요 becomes 야 and 이에요 becomes 이야. 아니에요 becomes 아니야, and 뭐예요? becomes 뭐야?', d: [
        ["This is my friend (casual)", '내 친구[야]', '이야', '예요', '친구 ends in a vowel, so 야.'],
        ["It's my birthday today (casual)", '오늘 내 생일[이야]', '야', '이에요', '생일 ends in a consonant, so 이야.'],
        ["That's not it (casual)", '그거 [아니야]', '아니이야', '아니에요', '아니에요 becomes 아니야.'],
        ["What's this? (casual)", '이거 [뭐야]?', '뭐이야', '뭐예요', '뭐예요 becomes 뭐야.']] },
      { form: '-자, -지 말자', name: "Casual let's", watch: "Let's not: -지 말자.", why: 'Stem + 자, for any verb. "Let\'s not" is stem + 지 말자.', d: [
        ["Let's go together (casual)", '같이 [가자]', '갈자', '가자요', 'Stem + 자, with no 요.'],
        ["Let's eat (casual)", '밥 [먹자]', '먹으자', '먹자요', 'Stem + 자, with no 요.'],
        ["Let's meet tomorrow (casual)", '내일 [만나자]', '만날자', '만나자요', 'Stem + 자, with no 요.'],
        ["Let's not go out today (casual)", '오늘은 [나가지] 말자', '나가', '나가기', '"Let\'s not" is stem + 지 말자.']] },
      { form: '-아/어 줘, -지 마, 응', name: 'Casual requests and answers', watch: '네 → 응. 아니요 → 아니.', why: '주세요 becomes 줘: 기다려 주세요 → 기다려 줘. 지 마세요 becomes 지 마: 가지 마세요 → 가지 마. 네 becomes 응, and 아니요 becomes 아니.', d: [
        ['Wait a moment (casual)', '잠깐만 [기다려]', '기다려요', '기다리', 'Take 요 off 기다려요.'],
        ['Take a photo for me (casual)', '사진 좀 [찍어] 줘', '찍', '찍어요', '찍어 주세요 becomes 찍어 줘.'],
        ["Don't worry (casual)", '[걱정하지] 마', '걱정해지', '걱정하기', 'Stem + 지 마.'],
        ['Yeah, got it (casual)', '[응], 알았어', '네', '아니', '네 becomes 응 between friends.']] }],
    scene: { name: 'Dropping the 요', art: 'river', about: 'Nabi and Otter decide to talk as friends.', d: [
      ['c', '우리 동갑이죠? 말 놓을까요?', "We're the same age, right? Shall we speak casually?"], ['o', '네, 좋아요! 아니, 응, 좋아!', 'Yes, great! I mean, yeah, great!'],
      ['c', '하하, 잘하네! 지금 뭐 해?', "Haha, you're good at it! What are you doing now?"], ['o', '그냥 쉬고 있어. 너는?', 'Just resting. You?'],
      ['c', '나는 심심해. 치킨 먹으러 가자!', "I'm bored. Let's go for chicken!"], ['o', '응, 좋아! 어디서 만날까?', 'Yeah, great! Where shall we meet?'],
      ['c', '한강에서 만나자. 늦지 마!', "Let's meet at the Han River. Don't be late!"], ['o', '알았어. 이따 봐!', 'Got it. See you later!']],
      ask: [['Why can they speak casually?', "They're the same age, and agreed to", "They're family", 'They work together'], ['What will they eat?', 'Chicken', 'Ramyeon', 'Pizza']],
      tip: 'Before you drop 요, ask: <b>말 놓아도 돼요?</b> (May I speak casually?)' },
    say: [['What are you doing now? (casual)', '지금 뭐 [해]?'], ["Let's go and have dinner together. (casual)", '같이 저녁 먹으러 [가자].'], ['This is my younger brother or sister. (casual)', '내 [동생이야].'], ["Don't worry. (casual)", '[걱정하지 마].'], ['I went to Busan yesterday. It was really fun. (casual)', '어제 부산에 [갔어]. 정말 [재미있었어].']],
    nabi: ['yourself, a close friend the same age', '우리 이제 반말하자! 지금 뭐 해?', "Let's speak casually now! What are you doing?", ['Say what you are doing or did, without 요', "Suggest something with -자", 'Ask them to do something, or not to, with -아/어 줘 or -지 마'], 'You are bored and want to go out. First suggest something silly, like swimming in the Han River in winter. If they use 요, tease them kindly once.', [/[^요다까\s.!?~][.!?~\s]*$/, /자([\s.!?~]|$)/, /줘|지 ?마/], 'casual'],
    exam: [
      { k: 'hear', who: 'c', q: '뭐 먹을래?', en: 'What do you feel like eating?', a: ['나는 치킨 먹을래.', '응, 먹었어.', '아니, 식당이야.', '치킨이 귀여워.'], why: 'I feel like chicken.' },
      { k: 'hear', who: 'c', q: '내일 시간 있어?', en: 'Are you free tomorrow?', a: ['응, 있어. 왜?', '아니, 내일이야.', '응, 어제 갔어.', '시간이 비싸.'], why: 'Yeah, I am. Why?' },
      { k: 'topic', q: '나는 스물다섯 살이야. 너는 몇 살이야?', a: ['나이', '이름', '고향', '취미'], why: '나이 is "age".' },
      { k: 'gap', q: '심심하다! 우리 같이 영화 ( )!', a: ['보자', '봤어', '보고', '보러'], why: "Let's watch a film: stem + 자." },
      { k: 'not', q: '민지: 내일 세 시에 만나자!<br>수지: 미안, 세 시는 안 돼. 네 시는 어때?<br>민지: 좋아. 영화관 앞에서 봐!', a: ['두 사람은 세 시에 만나요.', '두 사람은 내일 만나요.', '두 사람은 친구예요.', '두 사람은 영화관 앞에서 만나요.'], why: "Suji can't make three, so they agree on four." },
      { k: 'read', q: '민지야, 생일 축하해! 네가 고양이를 좋아해서 고양이 인형을 샀어. 이번 주말에 같이 밥 먹자. 수지가', a: ['수지가 민지에게 선물을 줘요.', '민지가 인형을 샀어요.', '오늘은 수지의 생일이에요.', '두 사람은 어제 밥을 먹었어요.'], why: '수지가 at the end means it is from Suji.' }] },
];
if (typeof module !== 'undefined') module.exports = PATH2;

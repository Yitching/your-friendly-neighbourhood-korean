// The TOPIK path: units that teach the grammar the six places don't. Level 1 is here, Level 2 in path2.js. Content only, no page code.
// Each unit adds its words to the word packs, its scene to the short scenes and its part to Nabi's scenes, so those keep working as usual.
// grammar.d: [English, Korean with the point in [brackets], wrong, wrong, why].  say: [English, Korean], the [bracketed] parts must be said.
// nabi: a part as in roles.js, then what each task must contain, so a task is never ticked before the pattern was used.
// exam: k 'hear' (choose the reply), 'news' (hear it, then answer), 'topic', 'gap', 'sign', 'not' (find the false one) or 'read'. a: the right answer first.
const PATH = (() => {
  const UNITS = [
    { name: 'Say who you are', goal: 'Meet someone new and find what you have in common.',
      words: [['이름', 'name'], ['나라', 'country'], ['직업', 'job'], ['취미', 'hobby'], ['요리사', 'cook'], ['간호사', 'nurse'], ['가수', 'singer'], ['운동', 'exercise'], ['여행', 'travel'], ['사진', 'photo'], ['외국인', 'foreigner'], ['고향', 'hometown']],
      grammar: [
        { form: 'verb + -아/어요', name: 'Everyday verbs', why: 'Take 다 off the dictionary form. If the last vowel is ㅏ or ㅗ, add 아요. For any other vowel, add 어요. 하다 becomes 해요. The same form works for "I do", "do you?" and "let\'s".', d: [
          ['I live in Busan', '저는 부산에 [살아요]', '살어요', '살해요', 'The vowel in 살다 is ㅏ, so add 아요.'],
          ['I drink coffee every day', '매일 커피를 [마셔요]', '마시요', '마셔아요', '마시 + 어요 shrinks to 마셔요.'],
          ['I exercise at the weekend', '주말에 [운동해요]', '운동하요', '운동하아요', '하다 always becomes 해요.'],
          ['I learn Korean', '저는 한국어를 [배워요]', '배우요', '배와요', '배우 + 어요 shrinks to 배워요.']] },
        { form: 'noun + 이/가 아니에요', name: 'Saying what something is not', why: 'The opposite of 이에요/예요. Put 이 after a consonant or 가 after a vowel, then 아니에요. Don\'t mix it up with 없어요, which means "there isn\'t" or "I don\'t have".', d: [
          ["I'm not a student", '저는 학생[이] 아니에요', '가', '을', '학생 ends in a consonant, so 이.'],
          ["I'm not a singer", '저는 가수[가] 아니에요', '이', '를', '가수 ends in a vowel, so 가.'],
          ["This isn't my bag", '이거 제 가방[이] 아니에요', '가', '을', '가방 ends in a consonant, so 이.'],
          ["Today isn't Monday", '오늘은 월요일이 [아니에요]', '아니예요', '없어요', 'It is always spelled 아니에요. 없어요 would mean "there isn\'t".']] },
        { form: 'noun + 도', name: 'Too and also', why: '도 takes the place of 은/는, 이/가 and 을/를. With 에 and 에서, keep them and add 도 after: 일요일에도.', d: [
          ['I like coffee too', '저[도] 커피를 좋아해요', '는도', '를', '도 takes the place of 는.'],
          ['I like tea as well', '차[도] 좋아해요', '를도', '가', '도 takes the place of 를.'],
          ['I also go on Sundays', '일요일에[도] 가요', '는', '를', 'Keep 에 and add 도 after it.'],
          ['My friend is a nurse too', '제 친구[도] 간호사예요', '가도', '를', '도 takes the place of 가.']] },
        { form: 'noun + 의, 제', name: 'Whose it is', why: '의 works like \'s: 민지 씨의 취미. It is usually said like 에, and people often drop it. "My" is 제, short for 저의.', d: [
          ['My name is Mina', '[제] 이름은 미나예요', '저', '저는', '"My" is 제.'],
          ["What is Minji's hobby?", '민지 씨[의] 취미는 뭐예요?', '가', '를', '의 joins the owner to the thing. It sounds like 에.'],
          ["It's my friend's photo", '친구[의] 사진이에요', '는', '를', '의 joins the owner to the thing.'],
          ['My hometown is Jeju Island', '[제] 고향은 제주도예요', '저', '저는', '"My" is 제.']] }],
      scene: { name: 'A language exchange', art: 'cafe', about: 'Otter meets Nabi for the first time.', d: [
        ['c', '처음 오셨어요? 저는 나비예요.', "Is this your first time here? I'm Nabi."], ['o', '네, 반가워요. 나비 씨는 학생이에요?', 'Yes, nice to meet you. Are you a student, Nabi?'],
        ['c', '아니요, 학생이 아니에요. 카페에서 일해요.', "No, I'm not a student. I work at a café."], ['o', '저도 커피를 좋아해요! 매일 마셔요.', 'I like coffee too! I drink it every day.'],
        ['c', '그래요? 취미가 뭐예요?', 'Really? What is your hobby?'], ['o', '제 취미는 사진이에요. 주말에 사진을 찍어요.', 'My hobby is photography. I take photos at the weekend.'],
        ['c', '저도요! 그럼 다음에 같이 찍어요.', "Me too! Then let's take some together next time."], ['o', '좋아요! 다음 주에도 와요?', 'Sounds good! Are you coming next week too?']],
        ask: [['What does Nabi do?', 'Works at a café', 'Studies', 'Teaches Korean'], ["What is Otter's hobby?", 'Photography', 'Cooking', 'Singing']],
        tip: 'Change the job and the hobby to yours: 저는 <b>요리사</b>예요. 제 취미는 <b>운동</b>이에요.' },
      say: [["I'm not a student. I'm a cook.", '저는 학생이 [아니에요]. 요리사예요.'], ['My hobby is photography.', '[제] 취미는 사진이에요.'], ['I like exercise too.', '저[도] 운동을 좋아해요.'], ['I learn Korean every day.', '매일 한국어를 [배워요].'], ["My hometown isn't Seoul. I live in Seoul now.", '제 고향은 서울이 [아니에요]. 지금 서울에 [살아요].']],
      nabi: ['yourself, at a language exchange', '안녕하세요! 여기 처음이에요?', 'Hi! Is this your first time here?', ['Say something about yourself with 제', "Say something you are not, with 아니에요", 'Find something you share, with 도'], 'You work at a café, and like photos and ramyeon. Guess their job wrongly once, for example 학생이에요? or 요리사예요?', [/제 ?[가-힣]/, /아니[에예]요|아닙니다/, /도([\s.,!?]|요|$)/]],
      exam: [
        { k: 'hear', who: 'c', q: '취미가 뭐예요?', en: 'What is your hobby?', a: ['사진을 찍어요.', '서울에 살아요.', '저는 학생이에요.', '네, 좋아요.'], why: 'I take photos.' },
        { k: 'hear', who: 'c', q: '이 사람은 가수예요?', en: 'Is this person a singer?', a: ['아니요, 가수가 아니에요.', '네, 가수가 없어요.', '아니요, 노래예요.', '네, 가수를 봐요.'], why: "No, they're not a singer." },
        { k: 'topic', q: '저는 요리사예요. 제 친구는 간호사예요.', a: ['직업', '나라', '취미', '이름'], why: '직업 is "job". One is a cook, the other a nurse.' },
        { k: 'gap', q: '저는 커피를 좋아해요. 제 친구( ) 커피를 좋아해요.', a: ['도', '의', '에', '를'], why: 'My friend likes coffee too.' },
        { k: 'not', q: '외국인 친구를 찾아요!<br>토요일 2시, 한국 카페<br>커피 무료', a: ['커피는 오천 원이에요.', '토요일에 만나요.', '카페에서 만나요.', '외국인도 와요.'], why: '무료 means free, so the coffee costs nothing.' },
        { k: 'read', q: '제 이름은 하나예요. 저는 학생이 아니에요. 회사에 다녀요. 주말에 운동해요.', a: ['하나 씨는 주말에 운동해요.', '하나 씨는 학생이에요.', '하나 씨는 매일 운동해요.', '하나 씨는 회사에 안 가요.'], why: 'Hana exercises at the weekend. 회사에 다녀요 means "I work at a company".' }] },

    { name: 'Talk about your day', goal: 'Say when you do things, and in what order.',
      words: [['회사', 'company, office'], ['수업', 'class'], ['숙제', 'homework'], ['회의', 'meeting'], ['샤워', 'shower'], ['청소', 'cleaning'], ['빨래', 'laundry'], ['요리', 'cooking'], ['출근', 'going to work'], ['퇴근', 'leaving work'], ['산책', 'a walk'], ['약', 'medicine']],
      grammar: [
        { form: '부터 / 까지', name: 'From and until', why: 'For time: 부터 is the start and 까지 is the end. For places, use 에서 for the start: 여기에서 명동까지. Neither changes shape.', d: [
          ['I work from nine', '아홉 시[부터] 일해요', '까지', '을', '부터 marks when it starts.'],
          ['The class is until three', '수업은 세 시[까지]예요', '부터', '에서', '까지 marks when it ends.'],
          ['I work from Monday to Friday', '월요일부터 금요일[까지] 일해요', '에서', '도', 'Start with 부터, end with 까지.'],
          ['How do I get from here to Myeongdong?', '여기에서 명동[까지] 어떻게 가요?', '부터', '를', '까지 marks the end of a journey too.']] },
        { form: 'verb + -고', name: 'And, and then', why: 'Drop 다 and add 고. The stem never changes. Only the last verb shows the past: 먹고 갔어요. At the very end, -고요 adds one more thing to what you just said.', d: [
          ['I shower and go to work', '샤워를 [하고] 출근해요', '해고', '하지만', 'Drop 다 from 하다 and add 고.'],
          ["It's cheap and tasty", '[싸고] 맛있어요', '싸하고', '싼고', '하고 joins nouns. For describing words, add 고 to the stem.'],
          ['I ate and then took medicine', '밥을 [먹고] 약을 먹었어요', '먹어고', '먹는고', 'Drop 다 and add 고. Only the last verb needs the past.'],
          ['And the coffee is good too', '커피도 [맛있고요]', '맛있어고요', '맛있는고요', 'Ending on -고요 adds one more thing.']] },
        { form: '-기 전에 / -(으)ㄴ 후에', name: 'Before and after', why: 'Before: stem + 기 전에. After: stem + ㄴ 후에, or 은 후에 after a consonant. The tense goes on the last verb only.', d: [
          ['I drink water before I go to bed', '[자기] 전에 물을 마셔요', '자는', '잔', 'Before is stem + 기 전에.'],
          ['I wash my hands before I eat', '[먹기] 전에 손을 씻어요', '먹은', '먹어', 'Before is stem + 기 전에.'],
          ['I go for a walk after I leave work', '[퇴근한] 후에 산책해요', '퇴근하기', '퇴근하는', 'After is stem + ㄴ 후에.'],
          ['I take medicine after I eat', '밥을 [먹은] 후에 약을 먹어요', '먹기', '먹는', '먹 ends in a consonant, so 은 후에.']] },
        { form: 'noun + 만', name: 'Only and just', why: '만 goes straight after the word it limits, in place of 을/를 or 이/가. With 에, add it after: 아침에만.', d: [
          ['Just water, please', '물[만] 주세요', '을만', '도', '만 takes the place of 을.'],
          ['I only drink coffee in the morning', '아침에[만] 커피를 마셔요', '도', '를', 'Keep 에 and add 만 after it.'],
          ['Please wait just ten minutes', '십 분[만] 기다려 주세요', '부터', '도', '만 also makes a request sound smaller.'],
          ['I only rest on Sundays', '일요일에[만] 쉬어요', '도', '를', '도 would mean "on Sundays too".']] }],
      scene: { name: 'Are you busy?', art: 'cafe', about: 'Rabbit asks about your week.', d: [
        ['r', '요즘 바빠요?', 'Are you busy these days?'], ['o', '네, 월요일부터 금요일까지 일해요.', 'Yes, I work from Monday to Friday.'],
        ['r', '몇 시부터 몇 시까지 일해요?', 'What are your hours?'], ['o', '아홉 시부터 여섯 시까지요.', 'From nine to six.'],
        ['r', '퇴근한 후에 뭐 해요?', 'What do you do after work?'], ['o', '운동을 하고 저녁을 먹어요.', 'I exercise and then have dinner.'],
        ['r', '커피는 매일 마셔요?', 'Do you drink coffee every day?'], ['o', '네, 그런데 아침에만 마셔요. 자기 전에는 차를 마셔요.', 'Yes, but only in the morning. Before bed I drink tea.']],
        ask: [['Which days does Otter work?', 'Monday to Friday', 'Only at the weekend', 'Every day'], ['When does Otter drink coffee?', 'Only in the morning', 'After work', 'Before bed']],
        tip: 'Use your own hours: <b>열 시</b>부터 <b>일곱 시</b>까지 일해요.' },
      say: [['I work from nine to six.', '아홉 시[부터] 여섯 시[까지] 일해요.'], ['I listen to music before I go to work.', '[출근하기 전에] 음악을 들어요.'], ['I have dinner and do my homework.', '저녁을 [먹고] 숙제를 해요.'], ['I exercise after class finishes.', '수업이 [끝난 후에] 운동해요.'], ['I only cook at the weekend.', '주말에[만] 요리해요.']],
      nabi: ['yourself, catching up after work', '요즘 바빠요?', 'Are you busy these days?', ['Say when you work or study, with 부터 and 까지', 'Join two things you do, with -고', 'Say what you do before or after something, with 전에 or 후에'], 'You work from ten to seven and nap after work. Ask about their morning, their evening and their weekend.', [/부터|까지/, /고(?! ?[싶있])[\s,]/, /전에|후에/]],
      exam: [
        { k: 'hear', who: 'r', q: '몇 시까지 일해요?', en: 'What time do you work until?', a: ['여섯 시까지 일해요.', '회사에서 일해요.', '여섯 시부터 일해요.', '네, 일해요.'], why: 'I work until six.' },
        { k: 'hear', who: 'r', q: '밥을 먹기 전에 뭐 해요?', en: 'What do you do before you eat?', a: ['손을 씻어요.', '밥이 맛있어요.', '식당에 있어요.', '아니요, 안 먹어요.'], why: 'I wash my hands.' },
        { k: 'topic', q: '일곱 시에 일어나요. 출근해요. 저녁에 산책하고 자요.', a: ['하루', '날씨', '음식', '가족'], why: '하루 is "a day", from getting up to going to bed.' },
        { k: 'gap', q: '이 약은 밥을 먹은 ( ) 드세요.', a: ['후에', '전에', '까지', '부터'], why: 'Take this medicine after eating. 먹은 goes with 후에, and 먹기 goes with 전에.' },
        { k: 'not', q: '한국어 수업<br>월요일~목요일 저녁 7시~9시<br>수업 전에 숙제를 하세요.', a: ['금요일에도 수업이 있어요.', '저녁에 수업을 해요.', '수업은 두 시간이에요.', '숙제가 있어요.'], why: 'The class runs from Monday to Thursday, so there is none on Friday.' },
        { k: 'read', q: '저는 여덟 시에 일어나요. 샤워하고 아침을 먹어요. 커피는 회사에서만 마셔요.', a: ['아침을 먹기 전에 샤워해요.', '집에서 커피를 마셔요.', '아침을 안 먹어요.', '여덟 시에 회사에 가요.'], why: 'They shower and then have breakfast, so the shower comes first.' }] },

    { name: 'Make plans with a friend', goal: 'Invite someone, say why you can\'t, and agree on a time.',
      words: [['약속', 'plans with someone'], ['영화', 'film'], ['표', 'ticket'], ['콘서트', 'concert'], ['전시회', 'exhibition'], ['쇼핑', 'shopping'], ['노래', 'song'], ['축구', 'football'], ['공연', 'show'], ['입구', 'entrance'], ['파티', 'party'], ['생일', 'birthday']],
      grammar: [
        { form: 'verb + -(으)ㄹ까요?', name: 'Shall we?', why: 'Add ㄹ까요 after a vowel and 을까요 after a consonant. It asks what the other person thinks, so it is a friendly way to invite someone.', d: [
          ['Shall we go together?', '같이 [갈까요]?', '가까요', '갈게요', '가 ends in a vowel, so ㄹ까요. 갈게요 means "I\'ll go".'],
          ['Shall we eat at the market?', '시장에서 [먹을까요]?', '먹까요', '먹을게요', '먹 ends in a consonant, so 을까요.'],
          ['What time shall we meet?', '몇 시에 [만날까요]?', '만나까요', '만날게요', '만나 ends in a vowel, so ㄹ까요.'],
          ['Shall we sit here?', '여기에 [앉을까요]?', '앉까요', '앉아까요', '앉 ends in a consonant, so 을까요.']] },
        { form: 'verb + -(으)러 가요', name: 'Going somewhere to do something', why: 'Add 러 after a vowel or ㄹ, and 으러 after a consonant. It only works with 가다, 오다 and other moving verbs.', d: [
          ["Let's go and see a film", '영화 [보러] 가요', '볼러', '봐러', 'Stem + 러: 보 + 러.'],
          ['Shall we go and have dinner?', '저녁 [먹으러] 갈까요?', '먹러', '먹으로', '먹 ends in a consonant, so 으러. 으로 is a particle for nouns.'],
          ['I came to learn Korean', '한국어를 [배우러] 왔어요', '배우으러', '배워러', '배우 ends in a vowel, so 러.'],
          ["I'm going to Myeongdong to shop", '명동에 [쇼핑하러] 가요', '쇼핑해러', '쇼핑하을러', 'Stem + 러: 쇼핑하 + 러.']] },
        { form: '못 + verb / -지 못해요', name: "Can't", why: '못 goes just before the verb and means something stops you. 안 means you don\'t or won\'t. With 하다 verbs it goes in the middle: 수영을 못해요. The long form -지 못해요 means the same and sounds more careful.', d: [
          ["I can't go today", '오늘은 [못] 가요', '아니', '없', '못 goes just before the verb.'],
          ["I couldn't sleep last night", '어제 잠을 [못] 잤어요', '아니', '없', '못 goes just before the verb.'],
          ["I can't swim", '수영을 [못해요]', '못수영해요', '하못요', 'With 하다, 못 goes right before 해요.'],
          ["I couldn't eat much", '많이 [먹지] 못했어요', '먹기', '먹어', 'The long form is stem + 지 못해요.']] },
        { form: '와/과, (이)랑', name: 'And, with', why: 'Both work like 하고. (이)랑 is casual: 랑 after a vowel, 이랑 after a consonant. 와/과 is more written, and looks backwards: 와 after a vowel, 과 after a consonant.', d: [
          ['I saw a film with a friend', '친구[랑] 영화를 봤어요', '이랑', '과', '친구 ends in a vowel, so 랑.'],
          ['I talked with my teacher', '선생님[이랑] 이야기했어요', '랑', '와', '선생님 ends in a consonant, so 이랑.'],
          ["Let's meet on Monday and Thursday", '월요일[과] 목요일에 만나요', '와', '랑', '월요일 ends in a consonant, so 과.'],
          ['I ordered coffee and cake', '커피[와] 케이크를 주문했어요', '과', '이랑', '커피 ends in a vowel, so 와.']] }],
      scene: { name: 'Free on Saturday?', art: 'river', about: 'Nabi wants to see a film.', d: [
        ['c', '토요일에 영화 보러 갈까요?', 'Shall we go and see a film on Saturday?'], ['o', '미안해요. 토요일에는 못 가요. 친구랑 약속이 있어요.', "Sorry, I can't on Saturday. I have plans with a friend."],
        ['c', '그럼 일요일은 어때요?', 'Then how about Sunday?'], ['o', '일요일은 좋아요! 몇 시에 만날까요?', 'Sunday is good! What time shall we meet?'],
        ['c', '두 시에 영화관 앞에서 만나요.', "Let's meet at two in front of the cinema."], ['o', '네. 영화 보고 저녁 먹으러 갈까요?', 'OK. Shall we go for dinner after the film?'],
        ['c', '좋아요! 매운 음식 어때요?', 'Great! How about something spicy?'], ['o', '저는 매운 음식을 못 먹어요. 국수 먹을까요?', "I can't eat spicy food. Shall we have noodles?"]],
        ask: [["Why can't Otter go on Saturday?", 'They have plans with a friend', 'They have to work', "They don't like films"], ['Where will they meet?', 'In front of the cinema', 'At a noodle shop', "At Nabi's house"]],
        tip: 'Swap the day and the plan: <b>금요일</b>에 <b>쇼핑하러</b> 갈까요?' },
      say: [['Shall we go and see a film on Saturday?', '토요일에 영화 [보러 갈까요]?'], ["I can't go tomorrow. I have plans.", '내일은 [못] 가요. 약속이 있어요.'], ['Where shall we meet?', '어디에서 [만날까요]?'], ['I went shopping with a friend.', '친구[랑 쇼핑하러] 갔어요.'], ["I can't eat spicy food. Shall we have noodles?", '매운 음식을 [못] 먹어요. 국수 [먹을까요]?']],
      nabi: ['yourself, planning the weekend with a friend', '주말에 뭐 할까요?', 'What shall we do at the weekend?', ['Suggest something with -(으)ㄹ까요?', "Say you can't do something, with 못", "Say what you'd go to do, with -(으)러"], 'You first suggest something that may not suit them: hiking at five in the morning, or a very spicy restaurant. You are happy to change the plan.', [/까요/, /못/, /러 ?[가갈갔와왔오올]/]],
      exam: [
        { k: 'hear', who: 'c', q: '같이 저녁 먹으러 갈까요?', en: 'Shall we go and have dinner together?', a: ['네, 좋아요. 뭐 먹을까요?', '네, 저녁이에요.', '아니요, 맛있어요.', '네, 식당이 없어요.'], why: "Yes, great. What shall we eat?" },
        { k: 'hear', who: 'c', q: '왜 파티에 못 왔어요?', en: "Why couldn't you come to the party?", a: ['아파서 못 갔어요.', '친구랑 왔어요.', '파티가 재미있어요.', '내일 갈까요?'], why: "I was ill, so I couldn't go." },
        { k: 'topic', q: '토요일 세 시에 만나요. 영화관 앞으로 오세요.', a: ['약속', '날씨', '계절', '음식'], why: '약속 is a plan to meet.' },
        { k: 'gap', q: '저는 한국어를 ( ) 한국에 왔어요.', a: ['배우러', '배울까요', '배우지만', '배우지'], why: 'I came to Korea to learn Korean. With 왔어요, use -(으)러.' },
        { k: 'not', q: '민지의 생일 파티!<br>금요일 저녁 7시, 민지 집<br>선물은 사지 마세요. 음식이 많아요!', a: ['선물을 사야 돼요.', '파티는 저녁에 해요.', '민지 씨 집에서 만나요.', '음식이 있어요.'], why: '사지 마세요 means "please don\'t buy".' },
        { k: 'read', q: '어제 친구랑 콘서트를 보러 갔어요. 그런데 표가 없어서 못 봤어요. 그래서 저녁을 먹고 집에 왔어요.', a: ['콘서트를 못 봤어요.', '표를 샀어요.', '혼자 갔어요.', '저녁을 못 먹었어요.'], why: "There were no tickets, so they couldn't see the concert." }] },

    { name: 'Plan a trip', goal: 'Say what you intend to do and why.',
      words: [['계획', 'plan'], ['휴가', 'time off, holiday'], ['바다', 'sea'], ['산', 'mountain'], ['섬', 'island'], ['숙소', 'place to stay'], ['예약', 'booking'], ['짐', 'luggage'], ['지도', 'map'], ['여권', 'passport'], ['기념품', 'souvenir'], ['경치', 'scenery, view']],
      grammar: [
        { form: 'verb + -(으)ㄹ 거예요', name: 'Going to', why: 'Add ㄹ 거예요 after a vowel and 을 거예요 after a consonant. For yourself it is a plan. For the weather or other people it is a guess.', d: [
          ["I'm going to go to Jeju Island", '제주도에 [갈] 거예요', '가', '가는', '가 ends in a vowel, so ㄹ 거예요.'],
          ["I'm going to eat at home", '집에서 [먹을] 거예요', '먹', '먹는', '먹 ends in a consonant, so 을 거예요.'],
          ["I'm going to stay for three days", '삼 일 동안 [있을] 거예요', '있', '있는', '있 ends in a consonant, so 을 거예요.'],
          ['It will be cold tomorrow', '내일은 [추울] 거예요', '춥을', '추워', 'The ㅂ in 춥다 turns into 우: 추울 거예요.']] },
        { form: 'verb + -(으)려고', name: 'Intending to', why: 'Add 려고 after a vowel or ㄹ, and 으려고 after a consonant. With 해요 it means "I\'m planning to". Unlike -(으)러, it works with any verb.', d: [
          ["I'm planning to take the train", '기차를 [타려고] 해요', '타러', '타으려고', '러 needs a moving verb such as 가요. Before 해요, use 려고.'],
          ["I'm planning to rest at the weekend", '주말에 [쉬려고] 해요', '쉬러', '쉬으려고', '쉬 ends in a vowel, so 려고.'],
          ['I saved money to go travelling', '여행을 [가려고] 돈을 모았어요', '가러', '가으려고', '모으다, "to save", is not a moving verb, so 려고.'],
          ["I'm planning to take photos", '사진을 [찍으려고] 해요', '찍려고', '찍으러', '찍 ends in a consonant, so 으려고.']] },
        { form: 'verb + -(으)니까', name: 'Because, so', why: 'Add 니까 after a vowel and 으니까 after a consonant. Before "let\'s", "shall we" or a request, use this and not -아/어서. A final ㄹ drops: 멀다 → 머니까.', d: [
          ["It's raining, so let's take a taxi", '비가 [오니까] 택시 타요', '와서', '오으니까', 'Before "let\'s", use 니까 and not 아서.'],
          ["It's late, so let's go home", '[늦었으니까] 집에 가요', '늦어서', '늦었니까', '었 ends in a consonant, so 으니까.'],
          ["It's far, so please take the bus", '[머니까] 버스를 타세요', '멀으니까', '멀어서', 'The ㄹ in 멀다 drops before 니까.'],
          ["We have time, so let's go slowly", '시간이 [있으니까] 천천히 가요', '있니까', '있어서', '있 ends in a consonant, so 으니까.']] },
        { form: 'verb + -겠-', name: 'Must be, and polite promises', why: 'Put 겠 after the stem. For someone else\'s situation it means "that must be": 맛있겠어요! For yourself it is a polite promise: 전화하겠습니다. Weather forecasts use it too.', d: [
          ['That must be delicious!', '[맛있겠어요]!', '맛있을겠어요', '맛있어겠어요', 'Stem + 겠: 맛있 + 겠어요.'],
          ['You must be tired', '[피곤하겠어요]', '피곤해겠어요', '피곤겠어요', 'Stem + 겠: 피곤하 + 겠어요.'],
          ["I'll call you tomorrow", '내일 [전화하겠습니다]', '전화해겠습니다', '전화겠습니다', 'Stem + 겠: 전화하 + 겠습니다.'],
          ['It will rain tomorrow (forecast)', '내일은 비가 [오겠습니다]', '와겠습니다', '올겠습니다', 'Stem + 겠: 오 + 겠습니다.']] }],
      scene: { name: 'Holiday plans', art: 'taxi', about: 'Tiger wants to hear about your trip.', d: [
        ['t', '이번 휴가에 어디 가세요?', 'Where are you going for your holiday?'], ['o', '제주도에 갈 거예요.', "I'm going to go to Jeju Island."],
        ['t', '와, 좋으시겠어요! 거기서 뭐 하실 거예요?', 'Wow, that must be nice! What are you going to do there?'], ['o', '바다도 보고 산에도 가려고 해요.', "I'm planning to see the sea and go up a mountain too."],
        ['t', '사람이 많으니까 숙소를 먼저 예약하세요.', "It gets crowded, so book your place to stay first."], ['o', '네, 오늘 예약하려고 해요.', "Yes, I'm planning to book today."],
        ['t', '바람이 많이 부니까 따뜻한 옷도 가져가세요.', "It's very windy, so take warm clothes too."], ['o', '감사합니다. 사진을 많이 찍을 거예요!', "Thank you. I'm going to take lots of photos!"]],
        ask: [['What should Otter do first?', 'Book a place to stay', 'Buy a map', 'Rent a car'], ['Why take warm clothes?', "It's very windy", 'It will snow', 'The sea is cold']],
        tip: 'Say your own plan: <b>부산</b>에 갈 거예요. <b>생선을 먹으려고</b> 해요.' },
      say: [["I'm going to go to Busan on Saturday.", '토요일에 부산에 [갈 거예요].'], ["I'm planning to see the sea and eat fish.", '바다를 보고 생선을 [먹으려고] 해요.'], ["It's cold, so let's go tomorrow.", '[추우니까] 내일 가요.'], ['The view must be pretty!', '경치가 [예쁘겠어요]!'], ["There are a lot of people, so I'm going to book.", '사람이 [많으니까 예약할 거예요].']],
      nabi: ['a taxi driver who loves to chat', '여행 오셨어요? 이제 어디 가실 거예요?', 'Are you here on a trip? Where are you going to go next?', ["Say where you're going to go, with -(으)ㄹ 거예요", "Say what you're planning to do, with -(으)려고 해요", 'Give a reason with -(으)니까'], 'It may rain this weekend. You warn them that popular places are crowded, and ask what they will do about it.', [/거[예에]요|겁니다/, /려고/, /니까/]],
      exam: [
        { k: 'hear', who: 't', q: '이번 휴가에 뭐 할 거예요?', en: 'What are you going to do on your holiday?', a: ['바다에 가려고 해요.', '바다에 갔어요.', '바다가 예뻐요.', '네, 휴가예요.'], why: "I'm planning to go to the sea." },
        { k: 'hear', who: 't', q: '밖에 비가 많이 와요.', en: "It's raining hard outside.", a: ['그럼 택시를 탈까요?', '네, 비가 없어요.', '우산이 예뻤어요.', '어제 왔어요.'], why: 'Shall we take a taxi, then?' },
        { k: 'topic', q: '비행기 표를 샀어요. 숙소도 예약했어요. 산에 갈 거예요.', a: ['여행', '가족', '날씨', '직업'], why: '여행 is "travel".' },
        { k: 'gap', q: '길이 ( ) 지하철을 타세요.', a: ['막히니까', '막혀서', '막히지만', '막히러'], why: 'The roads are jammed, so take the subway. Before a request, use 니까 and not 어서.' },
        { k: 'not', q: '서울 버스 여행<br>토요일·일요일 오전 10시<br>비가 오면 쉽니다.', a: ['매일 버스가 있어요.', '주말에 탈 수 있어요.', '비가 오면 안 해요.', '아침에 시작해요.'], why: 'It runs on Saturday and Sunday only. Here 쉽니다 means "closed".' },
        { k: 'read', q: '이번 주말에 부산에 갈 거예요. 기차가 비싸니까 버스를 타려고 해요. 바다에서 사진을 많이 찍을 거예요.', a: ['버스로 부산에 갈 거예요.', '기차를 탈 거예요.', '지난주에 부산에 갔어요.', '산에서 사진을 찍을 거예요.'], why: 'The train is expensive, so they plan to take the bus.' }] },

    { name: 'Buy gifts for the family', goal: 'Say who it is for, compare things, and speak politely about older people.',
      words: [['할머니', 'grandmother'], ['할아버지', 'grandfather'], ['부모님', 'parents'], ['동생', 'younger brother or sister'], ['언니', "a woman's older sister"], ['형', "a man's older brother"], ['아이', 'child'], ['꽃', 'flower'], ['편지', 'letter'], ['목걸이', 'necklace'], ['장갑', 'gloves'], ['포장', 'wrapping']],
      grammar: [
        { form: '한테 / 에게 / 께', name: 'To a person', why: 'For giving, calling or writing to someone. 한테 is for speaking, 에게 is for writing, and 께 is for people you look up to. For places, use 에.', d: [
          ['I gave my friend a present', '친구[한테] 선물을 줬어요', '에', '를', 'For people, use 한테. 에 is for places and times.'],
          ["I'm going to call my younger sibling", '동생[한테] 전화할 거예요', '에서', '을', 'You call "to" someone: 한테.'],
          ['I wrote a letter to a friend', '친구[에게] 편지를 썼어요', '에', '에서', '에게 means the same as 한테, in writing.'],
          ['I gave my parents flowers', '부모님[께] 꽃을 드렸어요', '에', '을', 'For people you look up to, use 께 with 드리다.']] },
        { form: 'noun + 보다', name: 'Than', why: 'Put 보다 after the thing you compare with: 커피보다 is "than coffee". The order is free, and 더, "more", often goes with it.', d: [
          ['This is cheaper than that', '이게 그거[보다] 싸요', '부터', '까지', '보다 goes on the thing you compare with.'],
          ['The bus is cheaper than a taxi', '버스가 택시[보다] 싸요', '에서', '까지', '보다 goes on the thing you compare with.'],
          ['I like tea more than coffee', '커피[보다] 차를 더 좋아해요', '를', '만', '보다 goes on the one you like less.'],
          ['Today is colder than yesterday', '오늘이 어제[보다] 더 추워요', '부터', '에', '보다 goes on the thing you compare with.']] },
        { form: 'verb + -(으)시-, 께서', name: 'Showing respect', why: 'When you talk about someone older, or to them, add (으)시: 가다 → 가세요. 께서 is the respectful 이/가. Some verbs change completely: 있다 → 계시다, 먹다 → 드시다, 자다 → 주무시다. Never use it for yourself.', d: [
          ['Grandmother is at home', '할머니께서 집에 [계세요]', '있어세요', '있세요', 'For a person you respect, 있다 becomes 계시다.'],
          ['My father is a teacher', '아버지는 [선생님이세요]', '선생님예요', '선생님세요', '이에요 becomes 이세요.'],
          ['Grandfather is the one reading a book', '할아버지[께서] 책을 읽으세요', '께', '한테', '께서 is the respectful 이/가. 께 means "to".'],
          ['My mother works at a bank', '어머니는 은행에서 [일하세요]', '일해세요', '일하으세요', 'Stem + 세요: 일하 + 세요.']] },
        { form: 'verb + -고 있어요', name: 'Doing it right now', why: 'Stem + 고 있어요 is like English "-ing". The stem never changes. For someone you respect, say -고 계세요.', d: [
          ["I'm looking for a present", '선물을 [찾고] 있어요', '찾아', '찾는', 'Stem + 고 있어요.'],
          ['What are you doing now?', '지금 뭐 [하고] 있어요?', '해', '하는', 'Stem + 고 있어요.'],
          ['The child is sleeping', '아이가 [자고] 있어요', '자', '자는', 'Stem + 고 있어요.'],
          ["I'm learning Korean", '한국어를 [배우고] 있어요', '배워', '배우는', 'Stem + 고 있어요.']] }],
      scene: { name: "Grandma's present", art: 'store', about: 'Otter needs a gift, and some help choosing.', d: [
        ['p', '어서 오세요. 뭐 찾고 계세요?', 'Welcome. What are you looking for?'], ['o', '할머니 선물을 찾고 있어요.', "I'm looking for a present for my grandmother."],
        ['p', '할머니께서 꽃을 좋아하세요?', 'Does your grandmother like flowers?'], ['o', '네, 그런데 꽃보다 따뜻한 옷을 더 좋아하세요.', 'Yes, but she likes warm clothes more than flowers.'],
        ['p', '그럼 이 장갑은 어떠세요? 저것보다 따뜻해요.', 'Then how about these gloves? They are warmer than those.'], ['o', '예쁘네요. 할머니께 드릴 거예요. 포장해 주세요.', "They're pretty. They're for my grandmother. Please wrap them."],
        ['p', '네. 할머니께서 좋아하시겠어요!', 'Sure. Your grandmother will love them!'], ['o', '동생한테도 하나 줄 거예요. 두 개 주세요.', "I'm going to give one to my younger sibling too. Two, please."]],
        ask: [['What does Grandmother like more than flowers?', 'Warm clothes', 'Jewellery', 'Sweets'], ['Who else gets a present?', "Otter's younger sibling", "Otter's teacher", "Otter's friend"]],
        tip: 'Choose who it is for: <b>친구</b>한테 줄 거예요, or <b>부모님</b>께 드릴 거예요.' },
      say: [["I'm looking for a present for my parents.", '부모님 선물을 [찾고 있어요].'], ['I gave my younger sibling gloves.', '동생[한테] 장갑을 줬어요.'], ['This is prettier than that.', '이게 그거[보다] 예뻐요.'], ['My grandmother lives in Busan. (with respect)', '할머니께서 부산에 [사세요].'], ['Grandmother likes tea more than coffee.', '할머니께서 커피[보다] 차를 더 [좋아하세요].']],
      nabi: ['a gift shop assistant', '어서 오세요. 누구 선물 찾으세요?', 'Welcome. Who are you buying a present for?', ['Say who it is for, with 한테 or 께', 'Compare two things with 보다', 'Say something about an older person, with -(으)세요'], 'You have gloves for 15,000 won, a scarf for 20,000 won and a necklace for 30,000 won. Ask what the person likes. If the gift is for someone young, ask whether they also need one for their parents.', [/한테|에게|께/, /보다/, /세요|셨|셔|[으하가오]시|계/]],
      exam: [
        { k: 'hear', who: 'p', q: '지금 뭐 하고 있어요?', en: 'What are you doing now?', a: ['편지를 쓰고 있어요.', '어제 편지를 썼어요.', '편지가 없어요.', '네, 편지예요.'], why: "I'm writing a letter." },
        { k: 'hear', who: 'p', q: '누구한테 선물할 거예요?', en: 'Who are you going to give it to?', a: ['동생한테 줄 거예요.', '동생이 줬어요.', '선물이 비싸요.', '백화점에서 샀어요.'], why: "I'm going to give it to my younger sibling." },
        { k: 'topic', q: '할머니와 부모님이 계세요. 동생도 한 명 있어요.', a: ['가족', '선물', '직업', '나라'], why: '가족 is "family".' },
        { k: 'gap', q: '오늘은 어제( ) 따뜻해요.', a: ['보다', '한테', '까지', '에게'], why: 'Today is warmer than yesterday.' },
        { k: 'not', q: '행복 꽃집<br>장미 한 송이 3,000원<br>열 송이를 사면 선물을 드립니다.<br>월요일은 쉽니다.', a: ['월요일에 꽃을 살 수 있어요.', '한 송이는 삼천 원이에요.', '열 송이를 사면 선물이 있어요.', '여기에서 꽃을 팔아요.'], why: '월요일은 쉽니다 means it is closed on Mondays.' },
        { k: 'read', q: '할머니께서는 부산에 사세요. 저는 지금 할머니께 편지를 쓰고 있어요. 할머니는 전화보다 편지를 더 좋아하세요.', a: ['할머니는 편지를 좋아하세요.', '저는 부산에 살아요.', '할머니께서 편지를 쓰고 계세요.', '할머니는 전화를 더 좋아하세요.'], why: 'She likes letters more than phone calls.' }] },

    { name: 'Join a guided tour', goal: 'Follow the formal Korean of guides, signs and announcements.',
      words: [['안내', 'information, guidance'], ['문', 'door'], ['출발', 'departure'], ['도착', 'arrival'], ['사용', 'use'], ['금지', 'not allowed'], ['주의', 'caution'], ['관광객', 'tourist'], ['계단', 'stairs'], ['엘리베이터', 'lift, elevator'], ['무료', 'free of charge'], ['입장', 'entry']],
      grammar: [
        { form: '-ㅂ니다 / -습니다 / -습니까?', name: 'Formal speech', why: 'Announcements, news and meetings use it. Add ㅂ니다 after a vowel and 습니다 after a consonant. For questions, 다 becomes 까. For nouns, it is 입니다.', d: [
          ['The train is departing', '기차가 [출발합니다]', '출발하습니다', '출발해니다', '출발하 ends in a vowel, so ㅂ니다.'],
          ['The toilet is on the left', '화장실은 왼쪽에 [있습니다]', '있읍니다', '있합니다', '있 ends in a consonant, so 습니다.'],
          ['Do you have a ticket?', '표가 [있습니까]?', '있읍니까', '있습니다까', 'For a question, 습니다 becomes 습니까.'],
          ["I'm a student", '저는 [학생입니다]', '학생습니다', '학생합니다', 'For nouns, add 입니다.']] },
        { form: 'verb + -(으)십시오', name: 'Formal requests', why: 'The formal version of -(으)세요. You will hear it on trains and see it on signs, more than you will say it. "Please don\'t" is -지 마십시오.', d: [
          ['Please come in', '안으로 [들어오십시오]', '들어와십시오', '들어오읍시오', 'Stem + 십시오: 들어오 + 십시오.'],
          ['Please sit here', '여기에 [앉으십시오]', '앉십시오', '앉아십시오', '앉 ends in a consonant, so 으십시오.'],
          ['Please wait a moment', '잠시만 [기다리십시오]', '기다려십시오', '기다리으십시오', 'Stem + 십시오: 기다리 + 십시오.'],
          ["Please don't take photos", '사진을 찍지 [마십시오]', '않십시오', '마세십시오', '"Please don\'t" is -지 마십시오.']] },
        { form: 'verb + -(으)ㅂ시다', name: "Let's, to a group", why: 'Add ㅂ시다 after a vowel and 읍시다 after a consonant. It suits a group or people your own age. To someone older it can sound bossy, so use -(으)ㄹ까요? there.', d: [
          ["Let's depart now", '이제 [출발합시다]', '출발하읍시다', '출발해시다', '출발하 ends in a vowel, so ㅂ시다.'],
          ["Let's eat together", '같이 [먹읍시다]', '먹습시다', '먹합시다', '먹 ends in a consonant, so 읍시다.'],
          ["Let's rest for just ten minutes", '십 분만 [쉽시다]', '쉬읍시다', '쉬습시다', '쉬 ends in a vowel, so ㅂ시다.'],
          ["Let's meet here at three", '세 시에 여기에서 [만납시다]', '만나읍시다', '만나습시다', '만나 ends in a vowel, so ㅂ시다.']] },
        { form: 'verb + -지 않아요', name: "Don't, isn't (long form)", why: 'Stem + 지 않아요 means the same as 안, and works with almost every verb. A few have their own opposite: 있다 → 없다, 알다 → 모르다, 이다 → 아니다. It sounds a little softer and is common in writing. The past goes on 않다: 않았어요.', d: [
          ["It isn't far from here", '여기에서 [멀지] 않아요', '멀', '멀어', 'Stem + 지 않아요.'],
          ["I don't eat meat", '고기를 [먹지] 않아요', '먹기', '먹어', 'Stem + 지 않아요.'],
          ["It isn't very expensive (formal)", '별로 [비싸지] 않습니다', '비싸고', '비싼', 'Stem + 지 않습니다.'],
          ["It didn't rain yesterday", '어제는 비가 [오지] 않았어요', '오기', '왔지', 'The past goes on 않다: 오지 않았어요.']] }],
      scene: { name: 'A palace tour', art: 'street', about: 'Jindo is the guide today, and very formal.', d: [
        ['j', '안녕하십니까? 궁궐 투어에 오신 것을 환영합니다.', 'Hello. Welcome to the palace tour.'], ['o', '안녕하세요. 사진을 찍어도 돼요?', 'Hello. May I take photos?'],
        ['j', '네, 밖에서는 괜찮습니다. 안에서는 찍지 마십시오.', "Yes, outside is fine. Please don't take any inside."], ['o', '알겠습니다. 많이 걸어요?', 'I understand. Is it a lot of walking?'],
        ['j', '멀지 않습니다. 한 시간쯤 걸립니다.', "It isn't far. It takes about an hour."], ['o', '좋아요. 화장실이 어디에 있습니까?', 'Good. Where is the toilet?'],
        ['j', '저 문 옆에 있습니다. 십 분 후에 출발합시다.', "It's next to that door. Let's set off in ten minutes."], ['o', '네, 금방 오겠습니다!', "OK, I'll be right back!"]],
        ask: [['Where are photos not allowed?', 'Inside', 'Outside', 'Next to the door'], ['How long is the tour?', 'About an hour', 'Ten minutes', 'All day']],
        tip: 'Ask politely about anything: <b>엘리베이터</b>가 어디에 있습니까?' },
      say: [["I'm a tourist. (formal)", '저는 [관광객입니다].'], ['Where is the elevator? (formal)', '엘리베이터가 어디에 [있습니까]?'], ["It isn't far. Let's go on foot. (formal)", '[멀지 않습니다]. 걸어서 [갑시다].'], ['Please wait here. (formal)', '여기에서 [기다리십시오].'], ["I don't eat meat.", '고기를 [먹지 않아요].']],
      nabi: ['a tour guide at an old palace, who speaks in the formal -습니다 style', '안녕하십니까? 질문 있으십니까?', 'Hello. Do you have any questions?', ['Ask a question with -ㅂ니까 or -습니까?', "Say something isn't so, with -지 않아요 or -지 않습니다", "Suggest something to the group with -(으)ㅂ시다"], 'The tour takes one hour. No photos inside. The toilet is by the main gate. Ask whether they are tired or cold. Then ask what the group should do next.', [/니까/, /지 ?않/, /시다/]],
      exam: [
        { k: 'news', who: 'j', q: '잠시 후 열차가 도착합니다. 뒤로 물러나 주십시오.', en: 'The train will arrive shortly. Please step back.', a: ['곧 열차가 와요.', '열차가 출발했어요.', '문이 닫혔어요.', '오늘은 열차가 없어요.'], why: 'The train is coming soon.' },
        { k: 'news', who: 'j', q: '안내 말씀 드립니다. 오늘은 여섯 시에 문을 닫습니다.', en: 'An announcement. We close at six today.', a: ['여섯 시까지 있을 수 있어요.', '여섯 시에 문을 열어요.', '오늘은 쉬어요.', '내일 문을 닫아요.'], why: 'You can stay until six.' },
        { k: 'sign', q: '촬영 금지', a: ['사진을 찍지 마십시오.', '사진을 보여 주십시오.', '사진을 찍읍시다.', '사진이 무료입니다.'], why: '금지 means "not allowed". 촬영 is taking photos or video.' },
        { k: 'gap', q: '저는 고기를 ( ). 채소만 먹어요.', a: ['먹지 않아요', '먹고 있어요', '먹읍시다', '먹겠어요'], why: "I don't eat meat. I only eat vegetables." },
        { k: 'not', q: '박물관 안내<br>화요일~일요일 9:00~18:00<br>월요일은 쉽니다.<br>입장 무료', a: ['표를 사야 합니다.', '월요일에는 갈 수 없습니다.', '아홉 시에 문을 엽니다.', '여섯 시에 문을 닫습니다.'], why: '입장 무료 means entry is free.' },
        { k: 'read', q: '지금 박물관 앞에 도착했습니다. 한 시간 동안 구경하십시오. 세 시에 여기에서 다시 만납시다. 늦지 마십시오.', a: ['세 시에 박물관 앞에서 만납니다.', '세 시간 동안 구경합니다.', '세 시에 박물관에 도착합니다.', '박물관에 가지 않습니다.'], why: '여기 is in front of the museum, and they meet again at three.' }] },
  ];
  UNITS.push(...(typeof PATH2 === 'undefined' ? require('./path2.js') : PATH2));
  // Every Level 1 grammar point: [form, meaning, where it is taught]. 'cafe1' is the café's second pattern, 'u3.0' is unit 4's first.
  const LEVEL1 = [
    ['이에요 / 예요', 'am, is, are', 'street0'], ['은 / 는', 'as for (topic)', 'river0'], ['이 / 가', 'subject', 'store1'], ['을 / 를', 'object', 'food0'], ['에', 'to, at, a time', 'street1'], ['에서', 'where it happens, from', 'taxi1'], ['(으)로', 'towards, by, choosing', 'cafe1'], ['하고', 'and, with', 'store2'],
    ['-았/었-', 'past', 'river1'], ['-아/어서', 'so, because', 'river3'], ['-지만', 'but', 'river4'], ['-(으)세요', 'polite requests', 'food3'], ['-고 싶어요', 'want to', 'food2'], ['-아/어야 돼요', 'have to', 'street3'], ['-(으)ㄹ 수 있어요', 'can', 'river2'],
    ['-아/어요', 'everyday verbs', 'u0.0'], ['이/가 아니에요', 'is not', 'u0.1'], ['도', 'too, also', 'u0.2'], ['의', "'s, of", 'u0.3'],
    ['부터', 'from (time)', 'u1.0'], ['까지', 'until, as far as', 'u1.0'], ['-고', 'and, and then', 'u1.1'], ['-고요', 'one more thing', 'u1.1'], ['-기 전에', 'before', 'u1.2'], ['-(으)ㄴ 후에', 'after', 'u1.2'], ['만', 'only', 'u1.3'],
    ['-(으)ㄹ까요?', 'shall we?', 'u2.0'], ['-(으)러', 'go to do', 'u2.1'], ['-지 못해요', "can't", 'u2.2'], ['과 / 와', 'and, with (written)', 'u2.3'], ['(이)랑', 'and, with (casual)', 'u2.3'],
    ['-(으)ㄹ 거예요', 'going to', 'u3.0'], ['-(으)려고', 'intending to', 'u3.1'], ['-(으)니까', 'because, so', 'u3.2'], ['-겠-', 'must be, I will', 'u3.3'],
    ['한테', 'to a person', 'u4.0'], ['에게', 'to a person (written)', 'u4.0'], ['보다', 'than', 'u4.1'], ['-(으)시-', 'respect', 'u4.2'], ['께서', 'respectful subject', 'u4.2'], ['-고 있어요', 'doing now', 'u4.3'],
    ['-ㅂ/습니다', 'formal statements', 'u5.0'], ['-ㅂ/습니까?', 'formal questions', 'u5.0'], ['-(으)십시오', 'formal requests', 'u5.1'], ['-(으)ㅂ시다', "let's, to a group", 'u5.2'], ['-지 않아요', "don't, isn't", 'u5.3'],
  ];
  // Level 2, in the same form. Published lists differ here: this holds the patterns they usually place at this level.
  const LEVEL2 = [
    ['-(으)면', 'if, when', 'street2'], ['-(으)ㄹ게요', "I'll (a promise)", 'cafe2'], ['-아/어 주세요', 'please do it for me', 'taxi2'],
    ['-아/어 보다', 'try', 'u6.0'], ['-(으)ㄴ 적이 있어요', 'have done before', 'u6.1'], ['-(으)ㄹ 때', 'when', 'u6.2'], ['-(으)ㄴ 지', 'since', 'u6.3'],
    ['-네요', 'noticing', 'u7.0'], ['-군요', 'oh, I see', 'u7.0'], ['-는 + noun', 'that does', 'u7.1'], ['-(으)ㄴ + noun (past)', 'that did', 'u7.1'], ['-(으)ㄹ + noun', 'that will', 'u7.1'], ['-아/어 보여요', 'looks', 'u7.2'], ['-(으)ㄹ래요', 'feel like', 'u7.3'],
    ['-아/어도 돼요', 'may', 'u8.0'], ['-(으)면 안 돼요', "mustn't", 'u8.1'], ['-지 마세요', "please don't", 'u8.2'], ['-(으)면 돼요', 'just need to', 'u8.3'],
    ['-기 때문에', 'because', 'u9.0'], ['-는데 / -(으)ㄴ데', 'but, background', 'u9.1'], ['-는 것 같아요', 'I think, it seems', 'u9.2'], ['-아/어지다', 'become', 'u9.3'],
    ['-(으)면서', 'while (same person)', 'u10.0'], ['-거나', 'or (verbs)', 'u10.1'], ['(이)나', 'or (nouns)', 'u10.1'], ['-다가', 'in the middle of', 'u10.2'], ['-는 동안', 'during, while', 'u10.3'],
    ['-는 것', 'doing (as a thing)', 'u11.0'], ['-기', 'easy to, start to', 'u11.1'], ['-(으)ㄹ 줄 알아요', 'know how to', 'u11.2'], ['마다', 'every', 'u11.3'],
    ['-기로 했어요', 'decided to', 'u12.0'], ['-게 됐어요', 'turned out', 'u12.1'], ['-(으)려면', 'if you want to', 'u12.2'], ['-(으)면 좋겠어요', 'I hope', 'u12.3'],
    ['처럼', 'like', 'u13.0'], ['같이', 'like (after a noun)', 'u13.0'], ['밖에', 'nothing but', 'u13.1'], ['amount + (이)나', 'as much as', 'u13.2'], ['-지요?', "isn't it?", 'u13.3'],
    ['-아/어', 'casual speech', 'u14.0'], ['(이)야', 'casual "is"', 'u14.1'], ['-자', "casual let's", 'u14.2'], ['-지 마', "casual don't", 'u14.3'],
  ];
  // first: the level's first unit. n: how many units.
  const LEVELS = [{ name: 'TOPIK Level 1', first: 0, n: 6, points: LEVEL1 }, { name: 'TOPIK Level 2', first: 6, n: UNITS.length - 6, points: LEVEL2 }];
  const plain = s => s.replace(/[[\]]/g, ''), dot = s => /[.!?]$/.test(s) ? s : s + '.';
  const key = s => s.match(/\[(.+?)\]/)[1], swap = (s, w) => s.replace(/\[.+?\]/, w), must = s => [...s.matchAll(/\[(.+?)\]/g)].map(m => m[1]);
  const at = (u, i) => UNITS[u].grammar[i >> 2].d[i % 4]; // example i of a unit, 0 to 15
  // The word to build in Review, and one that doesn't belong.
  function card(u, i) { const x = at(u, i), t = x[1].split(/ (?![^[]*\])/), n = t.findIndex(w => w.includes('[')); return { en: x[0], ans: t.map(w => plain(w).replace(/[.!?]$/, '')), odd: swap(t[n], x[2]).replace(/[.!?]$/, ''), why: x[4] }; }
  // Everything the app must be able to say aloud, beyond the words, the scenes and Nabi's openers.
  const linesOf = us => [...us.flatMap(u => [...u.grammar.flatMap(g => g.d.map(d => ['r', dot(plain(d[1])), d[0]])), ...u.say.map(s => ['r', plain(s[1]), s[0]])]), ...us.flatMap(u => u.exam.filter(q => q.who).map(q => [q.who, q.q, q.en]))];
  const lines = linesOf(UNITS);
  // Judge a spoken answer: 'yes', 'point' (close, but the grammar being practised is missing) or 'no'.
  function said(text, ko, near) {
    const p = s => s.replace(/[^가-힣a-z0-9]/gi, '');
    if (p(text) === p(ko)) return 'yes';
    return !near(text, plain(ko)) ? 'no' : must(ko).every(m => p(text).includes(p(m))) ? 'yes' : 'point';
  }
  return { UNITS, LEVEL1, LEVEL2, LEVELS, linesOf, PACK0: 12, SCENE0: 20, plain, key, swap, must, at, card, dot, lines, said };
})();
if (typeof module !== 'undefined') module.exports = PATH;

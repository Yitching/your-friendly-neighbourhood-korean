// Content for the practice corner and the phrasebook. No page code here.
const EXTRA = {
  // Reading: [letter, sound, word, meaning]. Every letter is learned inside a real word.
  read: [
    { name: 'First vowels', tip: 'Every block starts with a consonant. When there is no consonant sound, ㅇ holds the empty place. Tall vowels sit on the right and flat ones sit underneath.', d: [['ㅏ', 'a, as in father', '아이', 'child'], ['ㅓ', 'eo, like the o in "often"', '어머니', 'mother'], ['ㅗ', 'o, with round lips', '오이', 'cucumber'], ['ㅜ', 'u, as in moon', '우유', 'milk'], ['ㅡ', 'eu, like "oo" with a flat smile', '음식', 'food'], ['ㅣ', 'i, as in see', '이름', 'name']] },
    { name: 'First consonants', tip: 'Read each block left to right, then down: ㄱ + ㅏ = 가.', d: [['ㄱ', 'between g and k', '가방', 'bag'], ['ㄴ', 'n', '나무', 'tree'], ['ㄷ', 'between d and t', '다리', 'leg, bridge'], ['ㄹ', 'between r and l', '라면', 'ramyeon noodles'], ['ㅁ', 'm', '머리', 'head, hair'], ['ㅂ', 'between b and p', '바다', 'sea'], ['ㅅ', 's, or sh before ㅣ', '사과', 'apple']] },
    { name: 'Puffs of air', tip: 'Many of these are a letter you know with an extra line. The line means a stronger puff of air: ㄱ → ㅋ, ㄷ → ㅌ, ㅈ → ㅊ.', d: [['ㅈ', 'j', '지하철', 'subway'], ['ㅎ', 'h', '하늘', 'sky'], ['ㅊ', 'ch', '치킨', 'fried chicken'], ['ㅋ', 'k', '커피', 'coffee'], ['ㅌ', 't', '택시', 'taxi'], ['ㅍ', 'p', '포도', 'grapes']] },
    { name: 'More vowels', tip: 'A second short line adds a y sound: ㅏ a → ㅑ ya. ㅐ and ㅔ sound the same to most people today.', d: [['ㅑ', 'ya', '야구', 'baseball'], ['ㅕ', 'yeo', '여행', 'travel'], ['ㅛ', 'yo', '요리', 'cooking'], ['ㅐ', 'e, as in bed', '새우', 'shrimp'], ['ㅔ', 'e, as in bed', '가게', 'shop'], ['ㅘ', 'wa', '과자', 'snacks'], ['ㅝ', 'wo', '병원', 'hospital'], ['ㅚ', 'we', '회사', 'company']] },
    { name: 'Doubles and endings', tip: 'Doubled letters are tight, with no air. A consonant at the bottom closes the block, so 밥 is one short beat: bap.', d: [['ㅃ', 'tight p', '빵', 'bread'], ['ㄸ', 'tight d', '딸기', 'strawberry'], ['ㄲ', 'tight g', '꽃', 'flower'], ['ㅂ at the end', 'lips close, no puff', '밥', 'rice, a meal'], ['ㄹ at the end', 'l', '물', 'water'], ['ㅇ at the end', 'ng', '방', 'room'], ['ㄱ at the end', 'k, cut short', '책', 'book']] },
    { name: 'Signs around town', tip: 'You can read all of these now. Sound them out before you check the meaning.', signs: true, d: [['화장실', '', '화장실', 'toilet'], ['출구', '', '출구', 'exit'], ['입구', '', '입구', 'entrance'], ['영업 중', '', '영업 중', 'open for business'], ['휴무', '', '휴무', 'closed today'], ['금지', '', '금지', 'not allowed'], ['무료', '', '무료', 'free of charge'], ['할인', '', '할인', 'discount'], ['약국', '', '약국', 'pharmacy'], ['매표소', '', '매표소', 'ticket office'], ['미세요', '', '미세요', 'push'], ['당기세요', '', '당기세요', 'pull']] },
  ],
  counting: [
    ['일, 이, 삼, 사, 오', '1 to 5 for prices, dates, minutes and exits'], ['육, 칠, 팔, 구, 십', '6 to 10 for prices, dates, minutes and exits'],
    ['하나, 둘, 셋, 넷, 다섯', '1 to 5 for counting things, people, hours and ages'], ['여섯, 일곱, 여덟, 아홉, 열', '6 to 10 for counting things, people, hours and ages'],
    ['백, 천, 만', '100, 1,000 and 10,000. Korean counts big numbers in ten-thousands, so 25,000 is 이만 오천: two 만, five 천.'],
  ],
  times: [['지금 세 시예요.', '3:00'], ['네 시 반에 만나요.', '4:30'], ['일곱 시 십 분에 출발해요.', '7:10'], ['열 시에 문을 열어요.', '10:00'], ['열한 시 반에 문을 닫아요.', '11:30'], ['여섯 시 이십 분 기차예요.', '6:20'], ['여덟 시 오십 분에 도착해요.', '8:50'], ['두 시 사십오 분이에요.', '2:45'], ['다섯 시 오 분에 와요.', '5:05'], ['열두 시 반에 점심을 먹어요.', '12:30']],
  // The phrasebook's urgent page.
  urgent: [
    ['도와주세요!', 'Help me!'], ['영어 하시는 분 계세요?', 'Is there anyone who speaks English?'], ['병원에 가야 돼요', 'I have to go to a hospital'], ['여기가 아파요', 'It hurts here'], ['구급차를 불러 주세요', 'Please call an ambulance (119)'], ['경찰을 불러 주세요', 'Please call the police (112)'],
    ['여권을 잃어버렸어요', "I've lost my passport"], ['휴대폰을 잃어버렸어요', "I've lost my phone"], ['땅콩 알레르기가 있어요', "I'm allergic to peanuts"], ['해산물 알레르기가 있어요', "I'm allergic to seafood"], ['저는 고기를 안 먹어요', "I don't eat meat"], ['이거 뭐가 들어 있어요?', "What's in this?"],
    ['와이파이 비밀번호가 뭐예요?', "What's the Wi-Fi password?"], ['사진 좀 찍어 주세요', 'Please take a photo for me'], ['여기에 써 주세요', 'Please write it here'], ['핸드폰 충전할 수 있어요?', 'Can I charge my phone?'],
  ],
};
// Everyday manners, by place.
EXTRA.manners = [
  ['Two hands', 'Give and take cards, cash and drinks with two hands, or with your left hand touching your right arm. It matters most with older people.'],
  ['No tipping', 'You pay the price on the menu or the meter. Leaving extra can confuse people.'],
  ['Calling staff', 'Say 저기요 out loud, or press the bell on the table. Waiting to be noticed can take a long time.'],
  ['Self-service', 'Water, side dish refills and trays are often yours to fetch. Look for 셀프, which means self-service.'],
  ['Pay at the counter', 'In most restaurants you take the bill to the counter by the door and pay on your way out.'],
  ['Elders first', 'At a meal, let the oldest person start eating first. With drinks, pour for others and let someone else pour yours.'],
  ['Special seats', 'On the subway and bus, leave the marked end seats for older, pregnant or disabled passengers, even when they are empty.'],
  ['Quiet on public transport', 'Keep calls short and your voice low. A full train can be almost silent.'],
  ['Shoes off', 'Take your shoes off in homes, some guesthouses and restaurants with floor seating. Shoes by the entrance are your clue.'],
  ['Rubbish', 'Street bins are rare. Convenience stores have some for what you buy there, and sorting matters.'],
  ['Age questions', '"How old are you?" helps people choose how to speak to you. You can answer 비밀이에요 (it\'s a secret) with a smile.'],
  ['A small bow', 'A nod with 안녕하세요 and 감사합니다 fits almost everywhere, including when you leave a shop.'],
];
EXTRA.lines = [...new Set([...EXTRA.read.flatMap(l => l.d.map(x => x[2])), ...EXTRA.counting.map(x => x[0]), ...EXTRA.times.map(x => x[0]), ...EXTRA.urgent.map(x => x[0])])];
if (typeof module !== 'undefined') module.exports = EXTRA;

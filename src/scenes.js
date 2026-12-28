// Lesson content for each stop. Conversation rules live in logic.js (café) and taxi.js.
// dialog: [speaker, Korean, English]. In grammar tiles, + attaches to the word before.
if (typeof require !== 'undefined') var { CAFE } = require('./logic.js'), TAXI = require('./taxi.js');
const SCENES = {
cafe: {
name: 'Café', host: 'Rabbit', who: 'r', talk: CAFE, twists: ['ice', 'small', 'wait'], sorry: ['ice', 'small', 'wait'],
hello: ['어서 오세요!', 'Welcome!'], bye: ['또 오세요!', 'Come again!'],
listen: "Listen in on Otter's order", listenQ: "Don't try to catch every word. What does Otter walk away with?",
quiz: ['A small iced latte, to go', 'A large iced latte, for here', 'A small hot latte, to go'],
goal: 'a small iced americano, to go', turn: 'Your turn to order', begin: 'Walk up to the counter', again: 'Order again with a new surprise',
done: 'You ordered a coffee in Korean', left: 'No drink, but Rabbit understood you perfectly.', can: "order a drink, answer the barista's questions", tryIt: '작은 컵으로 주세요',
dialog: [['r','어서 오세요. 주문하시겠어요?','Welcome! Ready to order?'],['o','아이스 라떼 한 잔 주세요.','One iced latte, please.'],['r','사이즈는 어떻게 해 드릴까요?','What size would you like?'],['o','작은 걸로 주세요.','A small one, please.'],['r','드시고 가세요?','Is that for here?'],['o','아니요, 가져갈게요.',"No, I'll take it away."],['r','네, 오천 원입니다.',"Okay, that's 5,000 won."],['o','카드로 할게요.',"I'll pay by card."]],
phrases: [['아이스 아메리카노 한 잔 주세요','a-i-seu a-me-ri-ka-no han jan ju-se-yo','One iced americano, please'],['작은 걸로 주세요','ja-geun geol-lo ju-se-yo','A small one, please'],['아니요, 가져갈게요','a-ni-yo, ga-jeo-gal-kke-yo',"No, I'll take it away"],['그럼 따뜻한 걸로 주세요','geu-reom tta-tteu-tan geol-lo ju-se-yo','Then a hot one, please'],['천천히 말해 주세요','cheon-cheon-hi mal-hae ju-se-yo','Please say that slowly (your rescue phrase)']],
parts: [[['아이스','iced'],['아메리카노','americano'],['한','one (하나, shortened before a counter)'],['잔','cup or glass, used for counting drinks'],['주세요','please give me']],
[['작은','small, from 작다'],['걸로','거 "one, thing" + 로 "as my choice"'],['주세요','please give me']],
[['아니요','no'],['가져','take, from 가지다'],['갈게요',"I'll go, from 가다"]],
[['그럼','in that case'],['따뜻한','warm, from 따뜻하다'],['걸로','거 "one, thing" + 로 "as my choice"'],['주세요','please give me']],
[['천천히','slowly'],['말해','speak, from 말하다'],['주세요','after a verb: please do it for me']]],
questions: [['드시고 가세요?','Is it for here?',['Do you want a receipt?','Is it hot or cold?']],['사이즈는 어떻게 해 드릴까요?','What size?',['Which drink?','Paying by card?']],['영수증 드릴까요?','Do you want the receipt?',['Do you want a bag?','Is it to go?']],['포장해 드릴까요?','Shall I make it to go?',['Shall I warm it up?','What size?']],['적립하시겠어요?','Collect loyalty points?',['Is it for here?','Can you wait?']]],
grammar: [
{name:'Describing things',form:'-(으)ㄴ + noun',why:'Dictionary words like 작다 (to be small) end in 다. Drop 다. Add 은 after a consonant or ㄴ after a vowel, then put the noun after it: 작다 → 작은 컵.',d:[
['small cup',['작은','컵'],'작다','작다 is the dictionary form. Before a noun it becomes 작은.'],
['big cup',['큰','컵'],'크은','크 ends in a vowel, so ㄴ tucks underneath: 큰.'],
['warm water',['따뜻한','물'],'따뜻하다','따뜻하다 → 따뜻하 + ㄴ → 따뜻한.'],
['cold coffee',['차가운','커피'],'차갑은','차갑다 is a ㅂ word: ㅂ changes to 우, giving 차가운. 맵다 → 매운 (spicy) works the same way.']]},
{name:'Making a choice',form:'noun + (으)로',why:'Put (으)로 after the thing you are choosing. Use 으로 after a consonant, and 로 after a vowel or ㄹ.',d:[
['In a small cup, please',['작은','컵','+으로','주세요'],'+로','컵 ends in the consonant ㅂ, so it takes 으로.'],
["I'll go with a latte, please",['라떼','+로','주세요'],'+으로','라떼 ends in a vowel, so it takes 로.'],
['Warm water, please',['따뜻한','물','+로','주세요'],'+으로','물 ends in ㄹ, the one consonant that takes 로.'],
['A big one, please',['큰','걸로','주세요'],'컵','"One" is 거, and 거 + 로 is said 걸로. No need to name the cup.']]},
{name:"Saying what you'll do",form:'verb + -(으)ㄹ게요',why:'Tells the other person what you are about to do. Drop 다. Add ㄹ게요 after a vowel or 을게요 after a consonant: 가다 → 갈게요.',d:[
["I'll pay by card",['카드','+로','할게요'],'하다','하다 (to do) → 하 + ㄹ게요 → 할게요. And 로 marks the means: "by card".'],
["I'll wait here",['여기서','기다릴게요'],'기다리다','기다리다 → 기다리 + ㄹ게요 → 기다릴게요.'],
["I'll eat here",['여기서','먹을게요'],'먹다','먹 ends in a consonant, so it takes 을게요.'],
["I'll go now",['지금','갈게요'],'가을게요','가 ends in a vowel, so ㄹ tucks underneath: 갈게요.']]}],
pantry: ['-(으)ㄴ + noun', '(으)로', '-(으)ㄹ게요'],
},
taxi: {
name: 'Taxi', host: 'Tiger', who: 't', talk: TAXI, twists: ['detour', 'cash', 'uturn'], sorry: ['detour', 'cash', 'uturn'],
hello: ['어디로 가세요?', 'Where to?'], bye: ['또 만나요!', 'See you again!'],
listen: "Ride along with Otter", listenQ: "Don't try to catch every word. Where does Otter get out?",
quiz: ['By a convenience store, near Myeongdong exit 3', 'By a hotel, near Myeongdong exit 5', 'By a convenience store, near Hongdae exit 3'],
goal: 'get to Seoul Station, exit 1, and tell Tiger where to stop', turn: 'Your turn to take a taxi', begin: 'Get in the taxi', again: 'Take another ride with a new surprise',
done: 'You took a taxi in Korean', left: 'No ride this time, but Tiger understood you perfectly.', can: 'tell a driver where to go and where to stop, chat a little', tryIt: '호텔로 가 주세요',
dialog: [['t','안녕하세요. 어디로 가세요?','Hello. Where are you going?'],['o','명동역으로 가 주세요.','To Myeongdong Station, please.'],['t','몇 번 출구로 갈까요?','Which exit shall I go to?'],['o','삼 번 출구로 가 주세요.','To exit 3, please.'],['t','거의 다 왔어요. 어디에서 세워 드릴까요?',"We're almost there. Where should I stop?"],['o','저기 편의점 앞에서 세워 주세요.','Please stop in front of that convenience store.'],['t','네, 만삼천오백 원입니다.',"Okay, that's 13,500 won."],['o','카드로 할게요.',"I'll pay by card."]],
phrases: [['서울역으로 가 주세요','seo-ul-lyeo-geu-ro ga ju-se-yo','To Seoul Station, please'],['일 번 출구로 가 주세요','il beon chul-gu-ro ga ju-se-yo','To exit 1, please'],['캐나다에서 왔어요','kae-na-da-e-seo wa-sseo-yo',"I'm from Canada (swap in your own country)"],['여기서 세워 주세요','yeo-gi-seo se-wo ju-se-yo','Please stop here'],['다시 말해 주세요','da-si mal-hae ju-se-yo','Please say that again (your rescue phrase)']],
parts: [[['서울역','Seoul Station'],['으로','to, towards. The same (으)로 you chose a cup size with'],['가','go, from 가다'],['주세요','after a verb: please do it']],
[['일','one, for numbering things'],['번','number'],['출구로','출구 "exit" + 로 "to"'],['가 주세요','please go']],
[['캐나다','Canada'],['에서','from'],['왔어요','came, from 오다']],
[['여기서','여기 "here" + 에서 "at", shortened'],['세워','stop the car, from 세우다'],['주세요','please do it']],
[['다시','again'],['말해','speak, from 말하다'],['주세요','please do it']]],
questions: [['어디로 가세요?','Where are you going?',['Where are you from?','Where should I stop?']],['몇 번 출구로 갈까요?','Which exit?',['How many people?','Which country?']],['어느 나라에서 오셨어요?','Which country are you from?',['Where are you going?','Is this your first time here?']],['어디에서 세워 드릴까요?','Where should I stop?',['Which exit?','Shall I turn around?']],['현금 있으세요?','Do you have cash?',['Do you want a receipt?','Are you in a hurry?']]],
grammar: [
{name:'Going somewhere',form:'place + (으)로 가 주세요',why:'You used (으)로 to choose a cup. After a place it means "to" or "towards". The same rule applies: 으로 after a consonant, and 로 after a vowel or ㄹ.',d:[
['To Seoul Station, please',['서울역','+으로','가','주세요'],'+로','역 ends in the consonant ㄱ, so it takes 으로.'],
['To Hongdae, please',['홍대','+로','가','주세요'],'+으로','홍대 ends in a vowel, so it takes 로.'],
['To the hotel, please',['호텔','+로','가','주세요'],'+으로','호텔 ends in ㄹ, just like 물, so it takes 로.'],
['To exit 1, please',['일 번','출구','+로','가 주세요'],'하나','Numbering uses 일, 이, 삼. 하나 is for counting things.']]},
{name:'At and from',form:'place + 에서',why:'에서 marks where something happens, and also where someone came from. After 여기 (here) and 저기 (there) it is usually shortened to 서.',d:[
["I'm from Singapore",['싱가포르','+에서','왔어요'],'+에','싱가포르에 왔어요 would mean "I came to Singapore". 에서 makes it "from".'],
['Please stop here',['여기','+서','세워','주세요'],'세우다','세우다 is the dictionary form. Before 주세요 it becomes 세워.'],
['Please stop in front of the hotel',['호텔','앞','+에서','세워 주세요'],'+으로','앞 (front) goes after the noun: hotel, front, at.'],
["I'll get off at Seoul Station",['서울역','+에서','내릴게요'],'내리다','내리다 (to get off) + ㄹ게요 → 내릴게요, the ending you built in the café.']]},
{name:'Asking someone to do it',form:'verb + -아/어 주세요',why:'Drop 다. Add 아 if the last vowel is ㅏ or ㅗ, otherwise add 어. 하다 becomes 해. Then add 주세요: 기다리다 → 기다려 주세요.',d:[
['Please wait a moment',['잠깐만','기다려','주세요'],'기다리다','기다리 + 어 squeezes together into 기다려.'],
['Please open the window',['창문','열어','주세요'],'열아','The vowel in 열 is ㅕ, not ㅏ or ㅗ, so it takes 어.'],
['Please go slowly',['천천히','가','주세요'],'가다','가 already ends in ㅏ, so the extra 아 disappears.'],
['Please take a photo',['사진','찍어','주세요'],'찍아','The vowel in 찍 is ㅣ, so it takes 어.']]}],
pantry: ['(으)로 가 주세요', '에서', '-아/어 주세요'],
},
};
const joinTiles = a => a.reduce((s, x) => x[0] === '+' ? s + x.slice(1) : s ? s + ' ' + x : x, '');
// Patterns the app can spot in something the learner said or typed.
const PATTERNS = [['주세요', /주세요/], ['한 잔, 두 잔', /(한|두|세|네)\s*잔/], ['-(으)ㄴ + noun', /(작은|큰|따뜻한|차가운)\s*[가-힣]/], ['(으)로', /[가-힣]로\s*(주세요|할게요|부탁|가)/], ['-(으)ㄹ게요', /[가-힣]게요/],
  ['(으)로 가 주세요', /로\s*가\s*주세요/], ['에서', /에서|[여저거]기서/], ['-아/어 주세요', /(가|세워|내려|말해|기다려|유턴해|돌려|열어|해)\s*주세요/], ['있어요 / 없어요', /있어요|없어요/]];
if (typeof module !== 'undefined') module.exports = { SCENES, joinTiles, PATTERNS };

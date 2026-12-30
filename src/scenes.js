// Lesson content for each stop. Conversation rules live in logic.js (café), taxi.js, store.js, restaurant.js, street.js and river.js.
// dialog: [speaker, Korean, English]. In grammar tiles, + attaches to the word before.
if (typeof require !== 'undefined') var { CAFE } = require('./logic.js'), TAXI = require('./taxi.js'), STORE = require('./store.js'), FOOD = require('./restaurant.js'), STREET = require('./street.js'), RIVER = require('./river.js'), TWISTS = require('./twists.js'), DESCRIBE = require('./describe.js');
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
dialog: [['t','안녕하세요. 어디로 가세요?','Hello. Where are you going?'],['o','명동역으로 가 주세요.','To Myeongdong Station, please.'],['t','몇 번 출구로 갈까요?','Which exit shall I go to?'],['o','삼 번 출구로 가 주세요.','To exit 3, please.'],['t','거의 다 왔어요. 어디에서 세워 드릴까요?',"We're almost there. Where should I stop?"],['o','저기 편의점 앞에서 세워 주세요.','Please stop in front of that convenience store.'],['t','네, 만 삼천오백 원입니다.',"Okay, that's 13,500 won."],['o','카드로 할게요.',"I'll pay by card."]],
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
store: {
name: 'Store', host: 'Penguin', who: 'p', talk: STORE, twists: ['soldout', 'card', 'offer'], sorry: ['soldout', 'nocard'],
hello: ['어서 오세요!', 'Welcome!'], bye: ['또 오세요!', 'Come again!'],
listen: 'Follow Otter to the store', listenQ: "It's late and it's raining. What does Otter buy?",
quiz: ['An umbrella, coffee and snacks, with no bag', 'An umbrella, water and snacks, with a bag', 'A charger, coffee and snacks, with no bag'],
goal: 'buy a triangle kimbap and some water', turn: 'Your turn to shop', begin: 'Go into the store', again: 'Shop again with a new surprise',
done: 'You bought a late-night snack in Korean', left: 'You left with nothing, but Penguin understood you perfectly.', can: 'ask if a shop has something, buy two things at once, understand prices', tryIt: '이거하고 저거 주세요',
dialog: [['p','어서 오세요. 찾으시는 거 있으세요?','Welcome! Are you looking for anything?'],['o','우산 있어요?','Do you have umbrellas?'],['p','네, 우산은 저기 있어요.','Yes, the umbrellas are over there.'],['p','더 필요하신 거 있으세요?','Do you need anything else?'],['o','커피하고 과자 주세요.','Coffee and snacks, please.'],['p','봉투 필요하세요?','Do you need a bag?'],['o','아니요, 괜찮아요.',"No, I'm fine."],['p','네, 만 이천 원입니다.',"Okay, that's 12,000 won."],['o','카드로 할게요.',"I'll pay by card."]],
phrases: [['물 있어요?','mul i-sseo-yo','Do you have water?'],['삼각김밥하고 물 주세요','sam-gak-kkim-ba-pa-go mul ju-se-yo','A triangle kimbap and water, please'],['네, 데워 주세요','ne, de-wo ju-se-yo','Yes, please heat it up'],['봉투는 괜찮아요','bong-tu-neun gwaen-cha-na-yo','No bag, thanks'],['한 번 더 말해 주세요','han beon deo mal-hae ju-se-yo','Please say that one more time (your rescue phrase)']],
parts: [[['물','water'],['있어요?','is there? do you have?']],
[['삼각김밥','triangle kimbap: 삼각 is triangle'],['하고','and'],['물','water'],['주세요','please give me']],
[['네','yes'],['데워','heat, from 데우다'],['주세요','after a verb: please do it']],
[['봉투는','봉투 "bag" + 는 "as for"'],['괜찮아요',"it's fine, used here for \"no thanks\""]],
[['한 번','one time'],['더','more'],['말해','speak, from 말하다'],['주세요','please do it']]],
questions: [['찾으시는 거 있으세요?','Are you looking for something?',['Do you need a bag?','Do you live near here?']],['더 필요하신 거 있으세요?','Do you need anything else?',['Do you have another card?','Shall I heat it up?']],['데워 드릴까요?','Shall I heat it up?',['Shall I throw it away?','Do you need anything else?']],['봉투 필요하세요?','Do you need a bag?',['Do you need a receipt?','Do you need chopsticks?']],['다른 카드 있으세요?','Do you have another card?',['Do you have cash?','Do you have a points card?']]],
grammar: [
{name:"Have and don't have",form:'noun + 있어요 / 없어요',why:"있어요 means there is, or I have. 없어요 means there isn't, or I don't have. Let your voice rise at the end and the same word becomes a question.",d:[
['Do you have water?',['물','있어요?'],'있다','있다 is the dictionary form. In polite speech it becomes 있어요.'],
['Do you have a charger?',['충전기','있어요?'],'없어요','없어요 would mean there is no charger.'],
["I don't have a card",['카드','없어요'],'안 있어요','있어요 has its own opposite, 없어요. People don\'t say 안 있어요 for "don\'t have".'],
['Do you have a big one?',['큰','거','있어요?'],'크다','Before a noun, 크다 becomes 큰, as in the café. 거 is "one" or "thing".']]},
{name:'Marking what you mean',form:'noun + 이/가',why:'이/가 marks the thing that is there, missing or being described. Use 이 after a consonant and 가 after a vowel. In quick speech people often drop it, so 물 있어요? is fine too.',d:[
["There's no water",['물','+이','없어요'],'+가','물 ends in the consonant ㄹ, so it takes 이.'],
["There's no bag",['봉투','+가','없어요'],'+이','봉투 ends in a vowel, so it takes 가.'],
["The card isn't working",['카드','+가','안 돼요'],'+이','카드 ends in a vowel, so it takes 가.'],
['This ramyeon is tasty',['이 라면','+이','맛있어요'],'+가','라면 ends in the consonant ㄴ, so it takes 이.']]},
{name:'This and that',form:'noun + 하고 + noun',why:'하고 joins two things, like "and". It never changes shape, whatever comes before it.',d:[
['Water and coffee, please',['물','+하고','커피','주세요'],'그리고','그리고 also means "and", but it usually joins sentences. 하고 joins nouns.'],
['A triangle kimbap and ramyeon, please',['삼각김밥','+하고','라면','주세요'],'+이','이 marks one thing. 하고 is what joins two.'],
['Do you have umbrellas and chargers?',['우산','+하고','충전기','있어요?'],'없어요','없어요 would mean there are none.'],
['This and that, please',['이거','+하고','저거','주세요'],'+가','Point and use 이거 (this) and 저거 (that) when you don\'t know the word.']]},
{name:'Prices',form:'천 = 1,000, 만 = 10,000',why:'Prices use 일, 이, 삼, 사, 오. Korean counts big numbers in ten-thousands, so 20,000 is "two 만": 이만. For 1,000 and 10,000, just say 천 and 만.',d:[
['3,000 won',['삼','+천','원'],'셋','셋 is for counting things. Prices use 삼.'],
['1,500 won',['천','+오백','원'],'일천','1,000 is usually just 천, without 일.'],
['12,000 won',['만','이천','원'],'십이천','Split it at 만: 10,000 + 2,000 is 만 + 이천. Written with a space after 만.'],
['20,000 won',['이','+만','원'],'이십천','20,000 is two 만, so 이만.']]}],
pantry: ['있어요 / 없어요', '이/가', '하고', 'prices: 천, 만'],
},
food: {
name: 'Restaurant', host: 'Grandma Bear', who: 'b', talk: FOOD, twists: ['mixup', 'two', 'wait'], sorry: ['wait', 'min'],
hello: ['어서 오세요!', 'Welcome!'], bye: ['또 오세요!', 'Come again!'],
listen: 'Have lunch with Otter', listenQ: 'Grandma Bear cooks everything herself. What does Otter have?',
quiz: ['A table for one, and a spicy stew', 'A table for two, and a spicy stew', "A table for one, and a stew that isn't spicy"],
goal: "get a table for two, then order bulgogi and something that isn't spicy", turn: 'Your turn to eat out', begin: 'Go inside', again: 'Eat here again with a new surprise',
done: 'You had a whole meal in Korean', left: 'No meal this time, but Grandma Bear understood you perfectly.', can: "get a table, order what you want, say what you don't want", tryIt: '물을 마시고 싶어요',
dialog: [['b','어서 오세요. 몇 분이세요?','Welcome! How many people?'],['o','한 명이요.','Just one.'],['b','뭐 드릴까요?','What can I get you?'],['o','김치찌개 주세요.','Kimchi stew, please.'],['b','조금 매운데, 괜찮으세요?',"It's a little spicy. Is that okay?"],['o','네, 괜찮아요.',"Yes, that's fine."],['b','맛있게 드셨어요?','Did you enjoy your meal?'],['o','네, 맛있었어요.','Yes, it was delicious.'],['b','네, 구천 원입니다.',"Okay, that's 9,000 won."],['o','카드로 할게요.',"I'll pay by card."]],
phrases: [['두 명이요','du myeong-i-yo','Two people'],['불고기를 먹고 싶어요','bul-go-gi-reul meok-kko si-peo-yo',"I'd like to eat bulgogi"],['안 맵게 해 주세요','an maep-kke hae ju-se-yo','Please make it not spicy'],['저는 이거 안 시켰어요','jeo-neun i-geo an si-kyeo-sseo-yo',"I didn't order this"],['뭐라고 하셨어요?','mwo-ra-go ha-syeo-sseo-yo','What did you say? (your rescue phrase)']],
parts: [[['두','two (둘, shortened before a counter)'],['명','counter for people'],['이요','makes a short answer polite']],
[['불고기를','불고기 "bulgogi" + 를, marking what you eat'],['먹고','eat, from 먹다'],['싶어요','want to']],
[['안','not'],['맵게','spicily, from 맵다'],['해','make, do, from 하다'],['주세요','please do it']],
[['저는','저 "I" + 는 "as for"'],['이거','this'],['안','not'],['시켰어요','ordered, from 시키다']],
[['뭐라고','what, when asking about words'],['하셨어요?','did you say? (polite)']]],
questions: [['몇 분이세요?','How many people?',['How many minutes?','What time is it?']],['뭐 드릴까요?','What can I get you?',['What did you order?','Did you enjoy it?']],['조금 매운데, 괜찮으세요?','Is a little spicy okay?',['Is a short wait okay?','Is two portions okay?']],['더 시키실 거 있으세요?','Anything else to order?',['More side dishes?','Are you ready to pay?']],['맛있게 드셨어요?','Did you enjoy your meal?',['What would you like to eat?','Is it too spicy?']]],
grammar: [
{name:'What you do it to',form:'noun + 을/를',why:'을/를 marks the thing you eat, drink, order or see. Use 을 after a consonant and 를 after a vowel. Like 이/가, people often drop it in quick speech.',d:[
['I ordered bulgogi',['불고기','+를','시켰어요'],'+을','불고기 ends in a vowel, so it takes 를.'],
['I eat bibimbap',['비빔밥','+을','먹어요'],'+를','밥 ends in the consonant ㅂ, so it takes 을.'],
['I drink water',['물','+을','마셔요'],'+를','물 ends in the consonant ㄹ, so it takes 을. ㄹ is only special with (으)로.'],
['Please show me the menu',['메뉴','+를','보여','주세요'],'+을','메뉴 ends in a vowel, so it takes 를.']]},
{name:'Saying not',form:'안 + verb',why:'Put 안 straight in front of the verb or describing word: 매워요 (it is spicy) → 안 매워요. It means "not" or "don\'t".',d:[
["It isn't spicy",['안','매워요'],'없어요','없어요 is for things that are missing. To say "not", use 안.'],
["I don't eat meat",['고기','+를','안','먹어요'],'없어요','안 goes right before the verb, after the thing you eat.'],
["I didn't order this",['이거','안','시켰어요'],'못','못 means "can\'t" or "couldn\'t". For "didn\'t", use 안.'],
["I'm not going",['저는','안','가요'],'아니요','아니요 is "no" as an answer. In front of a verb, use 안.']]},
{name:'Saying what you want to do',form:'verb + -고 싶어요',why:'Drop 다 and add 고 싶어요. The verb never changes shape, so this is one of the easiest endings: 먹다 → 먹고 싶어요.',d:[
['I want to eat bulgogi',['불고기','+를','먹고','싶어요'],'먹어','Drop 다 from 먹다 and add 고.'],
['I want to drink water',['물','+을','마시고','싶어요'],'마셔','마시다 → 마시고. No change to the verb.'],
['I want to go to Seoul Station',['서울역','+에','가고','싶어요'],'+에서','에 marks where you are going. 에서 would mean "from" or "at".'],
['I want to sit here',['여기','앉고','싶어요'],'앉아','앉다 → 앉고.']]},
{name:'Polite requests',form:'verb + -(으)세요',why:"You've heard this all over town: 어서 오세요, 어디로 가세요? It shows respect to the person doing the action, so never use it about yourself. Add 세요 after a vowel or 으세요 after a consonant.",d:[
['Please sit here',['여기','앉으세요'],'앉세요','앉 ends in a consonant, so it takes 으세요.'],
['Please take this',['이거','받으세요'],'받세요','받 ends in a consonant, so it takes 으세요.'],
['Please wait a moment',['잠깐만','기다리세요'],'기다리으세요','기다리 ends in a vowel, so it takes 세요.'],
['Enjoy your meal',['맛있게','드세요'],'먹으세요','먹다 has its own respectful word, 드시다, so staff say 드세요.']]}],
pantry: ['을/를', '안 + verb', '-고 싶어요', '-(으)세요'],
},
street: {
name: 'Street', host: 'Jindo', who: 'j', talk: STREET, twists: ['closed', 'far', 'together'], sorry: ['closed', 'far'],
hello: ['안녕하세요!', 'Hello!'], bye: ['화이팅!', 'You can do it!'],
listen: 'Otter needs the toilet', listenQ: 'Jindo helps visitors find their way. Where is the toilet?',
quiz: ['Next to the bank, one minute on foot', 'Next to the pharmacy, one minute on foot', 'Next to the bank, ten minutes on foot'],
goal: 'ask the way to Gyeongbokgung Palace, and follow the directions', turn: 'Your turn to ask the way', begin: 'Walk up to Jindo', again: 'Ask again with a new surprise',
done: 'You found your way in Korean', left: 'You walked on, but Jindo understood you perfectly.', can: 'ask where something is, follow directions, say what you have to do', tryIt: '화장실 어디예요?',
dialog: [['j','안녕하세요. 뭐 도와드릴까요?','Hello. How can I help you?'],['o','화장실 어디예요?','Where is the toilet?'],['j','쭉 가면 은행이 있어요. 은행 옆에 있어요.',"If you go straight, there's a bank. It's next to the bank."],['o','멀어요?','Is it far?'],['j','아니요, 걸어서 일 분이에요.',"No, it's one minute on foot."],['o','감사합니다!','Thank you!'],['j','네, 조심히 가세요!','Okay, take care on your way!']],
phrases: [['경복궁 어디예요?','gyeong-bok-kkung eo-di-ye-yo','Where is Gyeongbokgung Palace?'],['어떻게 가야 돼요?','eo-tteo-ke ga-ya dwae-yo','How do I get there?'],['걸어서 갈 수 있어요?','geo-reo-seo gal ssu i-sseo-yo','Can I walk there?'],['길을 잃었어요','gi-reul i-reo-sseo-yo',"I'm lost"],['천천히 다시 말해 주세요','cheon-cheon-hi da-si mal-hae ju-se-yo','Please say that again slowly (your rescue phrase)']],
parts: [[['경복궁','Gyeongbokgung, the big palace in Seoul'],['어디','where'],['예요?','is it?']],
[['어떻게','how'],['가야','have to go, from 가다'],['돼요?','finishes "have to"']],
[['걸어서','on foot, from 걷다'],['갈 수','able to go'],['있어요?','is it possible?']],
[['길을','길 "way, road" + 을'],['잃었어요','lost, from 잃다']],
[['천천히','slowly'],['다시','again'],['말해 주세요','please say it']]],
questions: [['뭐 도와드릴까요?','How can I help you?',['What are you looking at?','Where are you from?']],['쭉 가면 왼쪽에 있어요.',"Go straight, and it's on the left",["Go straight, and it's on the right",'Turn left, then go straight']],['교통카드 있으세요?','Do you have a transit card?',['Do you have a map?','Do you have a credit card?']],['같이 갈까요?','Shall we go together?',['Shall I call a taxi?','Are you going alone?']],['어디에서 배우셨어요?','Where did you learn it?',['Where did you buy it?','Where are you staying?']]],
grammar: [
{name:'Asking where it is',form:'noun + 예요 / 이에요',why:'예요 and 이에요 both mean "is". Use 예요 after a vowel and 이에요 after a consonant. 어디 (where) ends in a vowel, so "where is it?" is 어디예요?',d:[
['Where is the toilet?',['화장실','어디예요?'],'어디이에요?','어디 ends in a vowel, so it takes 예요.'],
['Where am I?',['여기','+가','어디예요?'],'+이','Literally "where is here?" 여기 ends in a vowel, so it takes 가.'],
["It's a pharmacy",['약국','+이에요'],'+예요','약국 ends in the consonant ㄱ, so it takes 이에요.'],
["It's my friend",['제 친구','+예요'],'+이에요','친구 ends in a vowel, so it takes 예요.']]},
{name:'In, on, to and at a time',form:'place or time + 에',why:'에 marks where something is, where you are going, or when. Save 에서 for doing something in a place, or coming from it, as in the taxi.',d:[
["It's on the left",['왼쪽','+에','있어요'],'+에서','Something simply being there takes 에.'],
["I'm going to Gyeongbokgung",['경복궁','+에','가요'],'+에서','Where you are going takes 에. 에서 would mean you are coming from there.'],
['What time does it close?',['몇 시','+에','닫아요?'],'+에서','Times take 에 as well.'],
["It's next to the bank",['은행','옆','+에','있어요'],'+에서','옆 (beside) goes after the noun: bank, beside, at.']]},
{name:'If and when',form:'verb + -(으)면',why:'-(으)면 means "if" or "when". Drop 다. Add 면 after a vowel or ㄹ, or 으면 after another consonant. Directions are full of it: 쭉 가면 is "if you go straight".',d:[
["If you go straight, there's a bank",['쭉','가면','은행이','있어요'],'가으면','가 ends in a vowel, so it takes 면.'],
["If you cross the road, it's right in front",['길을','건너면','바로 앞에','있어요'],'건너으면','건너 ends in a vowel, so it takes 면.'],
["If it's far, I'll take a taxi",['멀면','택시를','탈게요'],'멀으면','멀 ends in ㄹ, so it takes 면 with no 으.'],
["If you have time, let's go together",['시간이','있으면','같이','가요'],'있면','있 ends in a consonant, so it takes 으면.']]},
{name:'What you have to do',form:'verb + -아/어야 돼요',why:'This means "have to". It uses the same verb form as 주세요: 기다려 주세요 (please wait) → 기다려야 돼요 (I have to wait).',d:[
['I have to take the bus',['버스를','타야','돼요'],'타다','타다 → 타 + 야. The ㅏ is already there.'],
['Where do I have to go?',['어디로','가야','돼요?'],'가어야','가 already ends in ㅏ, so just add 야.'],
['I have to get off here',['여기서','내려야','돼요'],'내리야','내리 + 어야 squeezes together into 내려야.'],
['I have to wait ten minutes',['십 분','기다려야','돼요'],'기다리야','기다리 + 어야 squeezes together into 기다려야.']]}],
pantry: ['어디예요?', '에', '-(으)면', '-아/어야 돼요'],
},
river: {
name: 'River', host: 'Nabi', who: 'c', talk: RIVER, twists: ['invite', 'casual', 'age'], sorry: [],
hello: ['반가워요!', 'Nice to meet you!'], bye: ['또 만나요!', "Let's meet again!"],
listen: 'Otter makes a friend', listenQ: 'Otter meets Nabi by the Han River. How was their trip yesterday?',
quiz: ['They went to Busan. It was expensive but fun', 'They went to Hongdae. It was expensive but fun', 'They went to Busan. It was cheap but boring'],
goal: 'introduce yourself, say what you did in Korea, and find out something about Nabi', turn: 'Your turn to make a friend', begin: 'Say hello to Nabi', again: 'Chat again with a new surprise',
done: 'You had a real chat in Korean', left: 'A short chat, but Nabi understood you perfectly.', can: 'introduce yourself, talk about what you did, give reasons, ask questions back', tryIt: '어렵지만 재미있어요',
dialog: [['c','안녕하세요! 저는 나비예요. 이름이 뭐예요?',"Hi! I'm Nabi. What's your name?"],['o','저는 수달이에요. 만나서 반가워요.',"I'm Sudal. Nice to meet you."],['c','한국에서 뭐 했어요?','What did you do in Korea?'],['o','어제 부산에 갔어요.','I went to Busan yesterday.'],['c','와, 좋았겠어요!','Wow, that must have been nice!'],['o','네, 비쌌지만 재미있었어요.','Yes, it was expensive but fun.'],['c','토요일에 시간 있어요? 같이 치킨 먹을래요?','Are you free on Saturday? Want to get chicken together?'],['o','네, 좋아요!',"Yes, I'd love to!"]],
phrases: [['만나서 반가워요','man-na-seo ban-ga-wo-yo','Nice to meet you'],['친구하고 홍대에 갔어요','chin-gu-ha-go hong-dae-e ga-sseo-yo','I went to Hongdae with a friend'],['어렵지만 재미있어요','eo-ryeop-jji-man jae-mi-i-sseo-yo',"It's hard but fun"],['나비 씨는요?','na-bi ssi-neun-nyo','How about you, Nabi?'],['무슨 뜻이에요?','mu-seun tteu-si-e-yo','What does that mean? (your rescue phrase)']],
parts: [[['만나서','because we met, from 만나다'],['반가워요','I am glad']],
[['친구하고','with a friend'],['홍대에','to Hongdae'],['갔어요','went, from 가다']],
[['어렵지만','hard, but... from 어렵다'],['재미있어요','it is fun']],
[['나비 씨','Nabi, politely. 씨 goes after a name'],['는','as for'],['요?','keeps it polite']],
[['무슨','what kind of'],['뜻','meaning'],['이에요?','is it?']]],
questions: [['어느 나라에서 왔어요?','Which country are you from?',['Which country do you want to visit?','When did you arrive?']],['한국에서 뭐 했어요?','What did you do in Korea?',['What will you do in Korea?','What do you like about Korea?']],['매운 음식 먹을 수 있어요?','Can you eat spicy food?',['Do you want spicy food?','Is Korean food spicy?']],['왜 한국어를 배워요?','Why are you learning Korean?',['Where are you learning Korean?','How long have you been learning Korean?']],['같이 치킨 먹을래요?','Want to get chicken together?',['Did you eat chicken?','Do you like chicken?']]],
grammar: [
{name:'Saying what you are talking about',form:'noun + 은/는',why:'은/는 sets the topic: "as for me...". 이/가 points to which one, and 은/는 says something about it, often to compare. Use 은 after a consonant and 는 after a vowel.',d:[
["I'm a student",['저','+는','학생','+이에요'],'+은','저 ends in a vowel, so it takes 는.'],
['My name is Minji',['제 이름','+은','민지예요'],'+는','이름 ends in the consonant ㅁ, so it takes 은.'],
['Korean is fun',['한국어','+는','재미있어요'],'+은','한국어 ends in a vowel, so it takes 는.'],
['How about you, Nabi?',['나비 씨','+는요?'],'+은요?','씨 ends in a vowel, so it takes 는. This hands the same question back.']]},
{name:'Talking about the past',form:'verb + -았/었어요',why:'Take the 요 form you know and add ㅆ어요: 가요 → 갔어요, 먹어요 → 먹었어요. Verbs with 하다 become 했어요.',d:[
['I went to Hongdae',['홍대','+에','갔어요'],'가었어요','가 + 았어요 squeezes together into 갔어요.'],
['I ate bibimbap',['비빔밥','+을','먹었어요'],'먹았어요','The vowel in 먹 is ㅓ, so it takes 었어요. Only ㅏ and ㅗ take 았어요.'],
['I came to Korea yesterday',['어제','한국에','왔어요'],'오았어요','오 + 았어요 squeezes together into 왔어요.'],
['I studied Korean',['한국어','+를','공부했어요'],'공부하었어요','하다 always becomes 했어요.']]},
{name:'Saying what you can do',form:'verb + -(으)ㄹ 수 있어요',why:'This means "can". Drop 다. Add ㄹ under a vowel, or 을 after a consonant, then 수 있어요. Swap in 없어요 for "can\'t".',d:[
['I can eat spicy food',['매운 음식을','먹을','수','있어요'],'먹는','먹 ends in a consonant, so it takes 을: 먹을 수 있어요.'],
['I can speak a little Korean',['한국어를','조금','할','수 있어요'],'하을','하 ends in a vowel, so ㄹ goes underneath: 할.'],
["I can't go tomorrow",['내일','갈 수','없어요'],'있어요','있어요 would mean you can. Use 없어요 for "can\'t".'],
['Can you meet on Saturday?',['토요일에','만날 수','있어요?'],'만나을 수','만나 ends in a vowel, so ㄹ goes underneath: 만날.']]},
{name:'Giving a reason',form:'verb + -아/어서',why:'The reason comes first in Korean: "I like dramas, so I learn." Take the 요 form, drop 요 and add 서: 좋아해요 → 좋아해서.',d:[
["I'm learning because I like dramas",['드라마를','좋아해서','배워요'],'좋아하서','Start from the 요 form: 좋아해요 → 좋아해서.'],
['It was delicious, so I ate a lot',['맛있어서','많이','먹었어요'],'맛있었어서','Only the last verb shows the past. The part before 서 stays the same.'],
["Sorry I'm late",['늦어서','미안해요'],'늦지만','지만 means "but". The reason for a sorry or a thank you takes -아/어서.'],
["I'm tired, so I want to go home",['피곤해서','집에','가고','싶어요'],'피곤하서','Start from the 요 form: 피곤해요 → 피곤해서.']]},
{name:'Saying but',form:'verb + -지만',why:'Drop 다 and add 지만. The verb never changes shape: 맵다 → 맵지만. One small ending turns two short sentences into a real opinion.',d:[
['Korean is hard but fun',['한국어는','어렵지만','재미있어요'],'어려워지만','Drop 다 from 어렵다 and add 지만.'],
["It's spicy but delicious",['맵지만','맛있어요'],'매워지만','Drop 다 from 맵다 and add 지만.'],
["I want to go, but I don't have time",['가고','싶지만','시간이','없어요'],'싶어지만','Drop 다 from 싶다 and add 지만.'],
['It was expensive but good',['비쌌지만','좋았어요'],'비싸지만','비싸지만 is "it is expensive, but". For the past, use 비쌌지만.']]}],
pantry: ['은/는', '-았/었어요', '-(으)ㄹ 수 있어요', '-아/어서', '-지만'],
},
};
// Two things joined with 하고 can go in either order.
const isRight = (put, ans) => {
  const i = ans.indexOf('+하고'), alt = [...ans];
  if (i > 0) [alt[i - 1], alt[i + 1]] = [alt[i + 1], alt[i - 1]];
  return [ans, alt].some(a => joinTiles(a) === joinTiles(put));
};
// What went wrong with a set of tiles: a piece that doesn't belong, or the right pieces in the wrong order.
const whyNot = (put, ans, odd, why) => {
  const ko = x => `<span lang="ko">${x.replace('+', '~')}</span>`, i = put.findIndex((x, j) => x !== ans[j]);
  return put.includes(odd) ? `<b>Not quite.</b> ${ko(odd)} doesn't belong here. ${why || ''}` : `<b>Right pieces, wrong order.</b> ${ko(ans[i])} ${i ? `goes after ${ko(ans[i - 1])}` : 'goes first'}.`;
};
const joinTiles = a => a.reduce((s, x) => x[0] === '+' ? s + x.slice(1) : s ? s + ' ' + x : x, '');
// Patterns the app can spot in something the learner said or typed.
const PATTERNS = [['주세요', /주세요/], ['한 잔, 두 잔', /(한|두|세|네)\s*잔/], ['-(으)ㄴ + noun', /(작은|큰|따뜻한|차가운)\s*[가-힣]/], ['(으)로', /[가-힣]로\s*(주세요|할게요|부탁|가)/], ['-(으)ㄹ게요', /[가-힣]게요/],
  ['(으)로 가 주세요', /로\s*가\s*주세요/], ['에서', /에서|[여저거]기서/], ['-아/어 주세요', /(가|세워|내려|말해|기다려|유턴해|돌려|열어|해)\s*주세요/], ['있어요 / 없어요', /있어요|없어요/],
  ['이/가', /(물|밥|면|우산|현금|영수증)이\s*(있|없|안)|(카드|봉투|충전기|우유|커피|과자)가\s*(있|없|안)/], ['하고', /[가-힣]하고\s*[가-힣]/], ['prices: 천, 만', /[천만백0]\s*원/],
  ['을/를', /[가-힣](을|를)\s*[가-힣]/], ['안 + verb', /(^|\s)안\s?(매|맵|시켰|시킬|먹|가|돼|필요)/], ['-고 싶어요', /고\s*싶어요/], ['-(으)세요', /(드|계|앉으|받으|가|오|기다리)세요/],
  ['어디예요?', /어디\s*(예요|에요|있어요|에 있어요)/], ['에', /[가-힣]에\s*(가|갈|있|닫|열)/], ['-(으)면', /(가|타|건너|내리|돌|으|하|멀)면(\s|$)/], ['-아/어야 돼요', /야\s*(돼|되|해)요?/],
  ['은/는', /(^|\s)(저|나)는|(씨|한국어|영어)는|(이름|음식|요일|김밥)은/], ['-았/었어요', /[가-힣](았|었)어|[했갔왔봤샀탔났렸웠셨잤쳤썼]어/], ['-(으)ㄹ 수 있어요', /[가-힣]\s*수\s*(있|없)/], ['-아/어서', /[해워어아와려]서(\s|요|$)/], ['-지만', /[가-힣]{2,}지만|[^하\s]지만/]];
// The extra descriptions, surprises and goals.
for (const k in SCENES) SCENES[k].talk = TWISTS.wrap(k, DESCRIBE.wrap(k, SCENES[k].talk));
if (typeof module !== 'undefined') module.exports = { SCENES, joinTiles, isRight, whyNot, PATTERNS };

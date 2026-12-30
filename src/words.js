// More TOPIK I words, by theme. Content only, no page code.
// One word a line: Korean | meaning | example with the word in [brackets] | its meaning | dictionary form (left out for nouns and for 해요, which is 하다).
// These packs follow the ones in course.js. Add new packs at the very end: progress goes by position, and so do recordings.
const WORDS = (() => {
  const TEXT = `
# People and feelings
= More family
오빠|older brother (if you're a woman)|[오빠]는 서울에 살아요.|My older brother lives in Seoul.
누나|older sister (if you're a man)|[누나]가 요리를 잘해요.|My older sister cooks well.
여동생|younger sister|[여동생]이 두 명 있어요.|I have two younger sisters.
남동생|younger brother|[남동생]은 학생이에요.|My younger brother is a student.
아들|son|[아들]이 다섯 살이에요.|My son is five.
딸|daughter|[딸]하고 여행 왔어요.|I came on a trip with my daughter.
부부|married couple|두 사람은 [부부]예요.|The two of them are a married couple.
이모|aunt (mother's sister)|[이모]가 용돈을 줬어요.|My aunt gave me pocket money.
삼촌|uncle|[삼촌]은 부산에 있어요.|My uncle is in Busan.
아저씨|middle-aged man|[아저씨]가 길을 알려 줬어요.|A man told me the way.
아주머니|middle-aged woman|옆집 [아주머니]는 친절해요.|The woman next door is kind.
어른|adult|[어른] 두 명, 아이 한 명이요.|Two adults and one child.
= Jobs
경찰관|police officer|[경찰관]에게 물어보세요.|Ask a police officer.
기자|journalist|제 친구는 [기자]예요.|My friend is a journalist.
기사님|driver (polite)|[기사님], 여기서 내려 주세요.|Driver, please let me off here.
변호사|lawyer|언니는 [변호사]예요.|My older sister is a lawyer.
화가|painter|이 그림의 [화가]가 누구예요?|Who is the painter of this picture?
미용사|hairdresser|[미용사]가 머리를 잘라 줬어요.|The hairdresser cut my hair.
직원|staff member|[직원] 좀 불러 주세요.|Please call a member of staff.
사장님|boss, shop owner|[사장님], 여기 물 좀 주세요.|Excuse me (to the owner), some water here, please.
군인|soldier|오빠는 지금 [군인]이에요.|My older brother is a soldier now.
작가|writer|이 책의 [작가]를 좋아해요.|I like the writer of this book.
회사원|office worker|저는 [회사원]이에요.|I'm an office worker.
대학생|university student|동생은 [대학생]이에요.|My younger sibling is a university student.
= What people are like
친절해요|kind|직원이 아주 [친절해요].|The staff are very kind.
똑똑해요|clever|우리 딸은 [똑똑해요].|Our daughter is clever.
착해요|good-hearted|제 동생은 정말 [착해요].|My younger sibling is really good-hearted.
조용해요|quiet|이 카페는 [조용해요].|This café is quiet.
재미없어요|boring|이 영화는 [재미없어요].|This film is boring.|재미없다
멋있어요|cool, good-looking|그 배우는 [멋있어요].|That actor is cool.|멋있다
귀여워요|cute|강아지가 너무 [귀여워요].|The puppy is so cute.|귀엽다
부지런해요|hard-working|엄마는 [부지런해요].|My mum is hard-working.
게을러요|lazy|저는 주말에는 [게을러요].|I'm lazy at the weekend.|게으르다
키가 커요|tall|형은 [키가 커요].|My older brother is tall.|키가 크다
날씬해요|slim|언니는 [날씬해요].|My older sister is slim.
젊어요|young|사장님이 [젊어요].|The owner is young.|젊다
= More feelings
기뻐요|glad|선물을 받아서 [기뻐요].|I'm glad because I got a present.|기쁘다
걱정돼요|worried|시험이 [걱정돼요].|I'm worried about the exam.|걱정되다
외로워요|lonely|혼자 살아서 [외로워요].|I'm lonely because I live alone.|외롭다
부끄러워요|embarrassed, shy|노래하는 게 [부끄러워요].|I'm shy about singing.|부끄럽다
답답해요|frustrated|말을 못 해서 [답답해요].|I'm frustrated because I can't say it.
궁금해요|curious|이 음식 이름이 [궁금해요].|I'm curious about the name of this food.
즐거워요|having fun|여행이 정말 [즐거워요].|The trip is really fun.|즐겁다
부러워요|envious|한국에 사는 친구가 [부러워요].|I envy my friend who lives in Korea.|부럽다
기분이 좋아요|in a good mood|날씨가 좋아서 [기분이 좋아요].|I'm in a good mood because the weather is nice.|기분이 좋다
그리워요|missing (a person or place)|고향이 [그리워요].|I miss my home town.|그립다
짜증 나요|annoyed|너무 시끄러워서 [짜증 나요].|I'm annoyed because it's too noisy.|짜증 나다
힘들어요|hard, tiring|계단이 많아서 [힘들어요].|It's tiring because there are many stairs.|힘들다
= Seeing people
초대|invitation|[초대]해 주셔서 감사합니다.|Thank you for inviting me.
인사|greeting|선생님께 [인사]했어요.|I greeted the teacher.
소개|introduction|친구를 [소개]할게요.|Let me introduce my friend.
연락|getting in touch|나중에 [연락] 주세요.|Please get in touch later.
모임|get-together|토요일에 [모임]이 있어요.|There's a get-together on Saturday.
데이트|date|오늘 저녁에 [데이트]해요.|I have a date this evening.
결혼식|wedding|친구 [결혼식]에 가요.|I'm going to a friend's wedding.
집들이|housewarming party|[집들이]에 뭐 사 갈까요?|What shall we take to the housewarming?
주소|address|호텔 [주소]가 뭐예요?|What's the hotel's address?
전화번호|phone number|식당 [전화번호] 알아요?|Do you know the restaurant's phone number?
이야기|story, talk|재미있는 [이야기]를 들었어요.|I heard a funny story.
축하|congratulations|졸업 [축하]해요!|Congratulations on graduating!
# Home and everyday life
= Around the house
집|home, house|[집]이 어디예요?|Where's your home?
방|room|제 [방]은 작아요.|My room is small.
부엌|kitchen|엄마는 [부엌]에 있어요.|Mum is in the kitchen.
거실|living room|[거실]에서 텔레비전을 봐요.|I watch television in the living room.
침실|bedroom|[침실]이 두 개예요.|There are two bedrooms.
욕실|bathroom|[욕실]이 깨끗해요.|The bathroom is clean.
창문|window|[창문] 좀 열어 주세요.|Please open the window.
벽|wall|[벽]에 그림이 있어요.|There's a picture on the wall.
바닥|floor (the surface)|[바닥]이 따뜻해요.|The floor is warm.
아파트|flat, apartment block|저는 [아파트]에 살아요.|I live in a flat.
층|floor (일 층 is the ground floor)|몇 [층]이에요?|Which floor is it?
마당|yard|[마당]에 나무가 있어요.|There's a tree in the yard.
= Furniture and machines
책상|desk|책이 [책상] 위에 있어요.|The book is on the desk.
의자|chair|이 [의자]는 편해요.|This chair is comfortable.
침대|bed|[침대]에서 자고 싶어요.|I want to sleep in a bed.
옷장|wardrobe|옷은 [옷장]에 있어요.|The clothes are in the wardrobe.
냉장고|fridge|우유는 [냉장고]에 있어요.|The milk is in the fridge.
세탁기|washing machine|[세탁기]를 써도 돼요?|May I use the washing machine?
텔레비전|television|밤에 [텔레비전]을 봐요.|I watch television at night.
에어컨|air conditioner|[에어컨] 좀 켜 주세요.|Please turn on the air conditioner.
소파|sofa|고양이가 [소파]에서 자요.|The cat is sleeping on the sofa.
불|light, fire|[불] 좀 꺼 주세요.|Please turn off the light.
이불|blanket, duvet|[이불] 하나 더 주세요.|One more blanket, please.
베개|pillow|[베개]가 너무 높아요.|The pillow is too high.
= Things you use
휴대폰|mobile phone|[휴대폰]을 잃어버렸어요.|I lost my phone.
컴퓨터|computer|[컴퓨터]로 일해요.|I work on a computer.
시계|clock, watch|[시계]를 샀어요.|I bought a watch.
신문|newspaper|아빠는 [신문]을 읽어요.|My dad reads the newspaper.
잡지|magazine|[잡지]에서 봤어요.|I saw it in a magazine.
볼펜|ballpoint pen|[볼펜] 좀 빌려주세요.|Please lend me a pen.
연필|pencil|[연필]로 쓰세요.|Please write in pencil.
공책|notebook|[공책]에 단어를 써요.|I write words in a notebook.
사전|dictionary|[사전]을 찾아봤어요.|I looked it up in a dictionary.
가위|scissors|[가위]로 고기를 잘라요.|I cut the meat with scissors.
칫솔|toothbrush|[칫솔] 있어요?|Do you have a toothbrush?
수건|towel|[수건] 두 장 주세요.|Two towels, please.
= Around-the-house actions
씻어요|wash (yourself)|손을 [씻어요].|I wash my hands.|씻다
닦아요|wipe, brush|이를 [닦아요].|I brush my teeth.|닦다
입어요|wear, put on|코트를 [입어요].|I put on a coat.|입다
벗어요|take off|신발을 [벗어요].|I take off my shoes.|벗다
신어요|wear (on your feet)|양말을 [신어요].|I put on socks.|신다
열어요|open|문을 [열어요].|I open the door.|열다
닫아요|close|창문을 [닫아요].|I close the window.|닫다
켜요|turn on|불을 [켜요].|I turn on the light.|켜다
꺼요|turn off|에어컨을 [꺼요].|I turn off the air conditioner.|끄다
살아요|live|저는 서울에 [살아요].|I live in Seoul.|살다
놀아요|play, hang out|친구하고 [놀아요].|I hang out with a friend.|놀다
사용해요|use|매일 컴퓨터를 [사용해요].|I use a computer every day.
= Moving about
앉아요|sit|창문 옆에 [앉아요].|I sit by the window.|앉다
서요|stand, stop|버스가 여기에 [서요].|The bus stops here.|서다
누워요|lie down|침대에 [누워요].|I lie down on the bed.|눕다
뛰어요|run, jump|늦어서 [뛰어요].|I'm running because I'm late.|뛰다
들어가요|go in|식당에 [들어가요].|I go into the restaurant.|들어가다
나가요|go out|여덟 시에 집에서 [나가요].|I leave home at eight.|나가다
나와요|come out|친구가 역에서 [나와요].|My friend is coming out of the station.|나오다
올라가요|go up|이 층으로 [올라가요].|I go up to the second floor.|올라가다
내려가요|go down|일 층으로 [내려가요].|I go down to the first floor.|내려가다
돌아가요|go back|내일 고향에 [돌아가요].|I go back to my home town tomorrow.|돌아가다
지나가요|pass by|버스가 시장 앞을 [지나가요].|The bus passes in front of the market.|지나가다
넘어졌어요|fell over|계단에서 [넘어졌어요].|I fell on the stairs.|넘어지다
# Food
= Fruit and vegetables
사과|apple|[사과] 세 개 주세요.|Three apples, please.
복숭아|peach|여름에는 [복숭아]가 맛있어요.|Peaches are good in summer.
수박|watermelon|[수박]이 정말 커요.|The watermelon is really big.
딸기|strawberry|[딸기] 케이크를 먹었어요.|I ate strawberry cake.
포도|grapes|[포도]가 달아요.|The grapes are sweet.
바나나|banana|아침에 [바나나]를 먹어요.|I eat a banana in the morning.
귤|tangerine|제주도는 [귤]이 유명해요.|Jeju Island is famous for tangerines.
토마토|tomato|[토마토] 주스 있어요?|Do you have tomato juice?
감자|potato|[감자]를 넣으세요.|Put in the potatoes.
양파|onion|[양파]는 빼 주세요.|Please leave out the onion.
당근|carrot|토끼는 [당근]을 좋아해요.|Rabbits like carrots.
마늘|garlic|한국 음식에는 [마늘]이 많아요.|There's a lot of garlic in Korean food.
= Korean dishes
비빔밥|rice mixed with vegetables|[비빔밥] 하나 주세요.|One bibimbap, please.
불고기|sweet marinated beef|[불고기]는 안 매워요.|Bulgogi isn't spicy.
김밥|rice rolled in seaweed|[김밥] 두 줄 주세요.|Two rolls of gimbap, please.
떡볶이|spicy rice cakes|[떡볶이]가 너무 매워요.|The tteokbokki is too spicy.
냉면|cold noodles|더울 때 [냉면]을 먹어요.|I eat cold noodles when it's hot.
삼겹살|grilled pork belly|오늘 저녁에 [삼겹살] 먹을까요?|Shall we have pork belly this evening?
된장찌개|soybean paste stew|엄마가 [된장찌개]를 끓여요.|Mum is making soybean paste stew.
김치찌개|kimchi stew|저는 [김치찌개] 먹을래요.|I'll have the kimchi stew.
갈비|grilled ribs|부모님은 [갈비]를 좋아하세요.|My parents like ribs.
삼계탕|chicken soup with ginseng|여름에 [삼계탕]을 먹어요.|People eat samgyetang in summer.
라면|instant noodles|밤에 [라면]을 먹었어요.|I ate ramyeon at night.
죽|rice porridge|아플 때 [죽]을 먹어요.|I eat rice porridge when I'm ill.
= How it tastes
달아요|sweet|이 커피는 너무 [달아요].|This coffee is too sweet.|달다
짜요|salty|국이 조금 [짜요].|The soup is a bit salty.|짜다
시어요|sour|이 김치는 [시어요].|This kimchi is sour.|시다
싱거워요|bland, needs salt|국이 [싱거워요].|The soup is bland.|싱겁다
느끼해요|greasy, too rich|피자가 [느끼해요].|The pizza is greasy.
신선해요|fresh|시장 과일은 [신선해요].|The fruit at the market is fresh.
부드러워요|soft|케이크가 [부드러워요].|The cake is soft.|부드럽다
딱딱해요|hard (to the touch)|빵이 [딱딱해요].|The bread is hard.
고소해요|nutty, savoury|참기름이 [고소해요].|The sesame oil is nutty.
시원해요|cool, refreshing|맥주가 [시원해요].|The beer is nice and cold.
따뜻해요|warm|차가 [따뜻해요].|The tea is warm.
진해요|strong, thick|이 커피는 [진해요].|This coffee is strong.
= Eating out
식당|restaurant|이 [식당]은 싸고 맛있어요.|This restaurant is cheap and good.
주문|order|[주문]할게요.|I'd like to order.
메뉴|menu|영어 [메뉴] 있어요?|Do you have an English menu?
계산|paying the bill|[계산]해 주세요.|The bill, please.
배달|delivery|호텔까지 [배달] 돼요?|Do you deliver to the hotel?
영수증|receipt|[영수증] 필요하세요?|Do you need a receipt?
인분|portion (for meat and stews)|삼겹살 이 [인분] 주세요.|Two portions of pork belly, please.
디저트|dessert|[디저트] 먹을까요?|Shall we have dessert?
아이스크림|ice cream|날씨가 더워서 [아이스크림]을 샀어요.|It was hot, so I bought ice cream.
케이크|cake|생일 [케이크]를 만들었어요.|I made a birthday cake.
사탕|sweets, candy|아이가 [사탕]을 먹어요.|The child is eating sweets.
초콜릿|chocolate|[초콜릿]을 선물했어요.|I gave chocolate as a present.
= In the kitchen
만들어요|make|주말에 빵을 [만들어요].|I make bread at the weekend.|만들다
끓여요|boil|물을 [끓여요].|I boil water.|끓이다
구워요|grill, bake|고기를 [구워요].|I grill the meat.|굽다
볶아요|stir-fry|채소를 [볶아요].|I stir-fry the vegetables.|볶다
썰어요|slice, chop|양파를 [썰어요].|I chop the onion.|썰다
넣어요|put in|커피에 설탕을 [넣어요].|I put sugar in my coffee.|넣다
섞어요|mix|밥하고 고추장을 [섞어요].|I mix the rice and chilli paste.|섞다
시켜요|order (food)|치킨을 [시켜요].|We're ordering chicken.|시키다
골라요|choose|디저트를 [골라요].|I choose a dessert.|고르다
나눠요|share, divide|친구하고 일을 [나눠요].|I share the work with a friend.|나누다
남겼어요|left over|배불러서 밥을 [남겼어요].|I was full, so I left some rice.|남기다
준비해요|prepare|저녁을 [준비해요].|I'm preparing dinner.
# Out and about
= Where is it?
위|on, above|열쇠는 책상 [위]에 있어요.|The key is on the desk.
아래|under, below|고양이가 의자 [아래]에 있어요.|The cat is under the chair.
앞|in front|호텔 [앞]에서 만나요.|Let's meet in front of the hotel.
뒤|behind|은행 [뒤]에 있어요.|It's behind the bank.
옆|next to|편의점 [옆]에 약국이 있어요.|There's a pharmacy next to the convenience store.
안|inside|가방 [안]에 뭐 있어요?|What's inside the bag?
밖|outside|[밖]에 비가 와요.|It's raining outside.
근처|nearby|이 [근처]에 병원 있어요?|Is there a hospital near here?
가운데|middle|공원 [가운데]에 나무가 있어요.|There's a tree in the middle of the park.
건너편|the other side of the road|약국은 [건너편]에 있어요.|The pharmacy is across the road.
모퉁이|corner|[모퉁이]에서 오른쪽으로 가세요.|Go right at the corner.
끝|end|이 길 [끝]에 있어요.|It's at the end of this road.
= Buses, trains and taxis
택시|taxi|[택시] 탈까요?|Shall we take a taxi?
지하철|subway|[지하철]이 제일 빨라요.|The subway is fastest.
고속버스|express coach|부산까지 [고속버스]로 가요.|I go to Busan by express coach.
터미널|bus terminal|[터미널]이 어디예요?|Where's the bus terminal?
출구|exit|이 번 [출구]로 나오세요.|Come out of Exit 2.
승강장|platform|[승강장]에서 기다려요.|I'm waiting on the platform.
호선|subway line|삼 [호선]을 타세요.|Take Line 3.
좌석|seat (ticket)|창가 [좌석]으로 주세요.|A window seat, please.
요금|fare, charge|택시 [요금]이 비싸요.|The taxi fare is expensive.
교통|transport, traffic|서울은 [교통]이 편리해요.|Transport in Seoul is convenient.
길|road, way|[길]을 잃어버렸어요.|I'm lost.
노선도|route map|지하철 [노선도] 있어요?|Do you have a subway map?
= On the way
타요|get on, ride|매일 버스를 [타요].|I take the bus every day.|타다
내려요|get off|다음 역에서 [내려요].|I get off at the next station.|내리다
갈아타요|change (trains)|시청역에서 [갈아타요].|I change at City Hall station.|갈아타다
건너요|cross|횡단보도를 [건너요].|I cross at the crossing.|건너다
출발해요|depart|기차가 두 시에 [출발해요].|The train leaves at two.
도착해요|arrive|비행기가 아침에 [도착해요].|The plane arrives in the morning.
돌아요|turn|저기서 왼쪽으로 [돌아요].|You turn left over there.|돌다
걸려요|take (time)|한 시간쯤 [걸려요].|It takes about an hour.|걸리다
막혀요|be blocked, jammed|길이 많이 [막혀요].|The traffic is really bad.|막히다
잃어버렸어요|lost (a thing)|지갑을 [잃어버렸어요].|I lost my wallet.|잃어버리다
찾아요|look for, find|화장실을 [찾아요].|I'm looking for the toilet.|찾다
구경해요|look around|시장을 [구경해요].|I'm looking around the market.
= More places
미용실|hair salon|[미용실]에서 머리를 잘랐어요.|I had my hair cut at a salon.
세탁소|dry cleaner's|코트를 [세탁소]에 맡겼어요.|I left my coat at the dry cleaner's.
주차장|car park|[주차장]이 넓어요.|The car park is big.
동물원|zoo|아이하고 [동물원]에 갔어요.|I went to the zoo with my child.
놀이공원|amusement park|[놀이공원]에 사람이 많아요.|There are lots of people at the amusement park.
대사관|embassy|[대사관]에 전화했어요.|I phoned the embassy.
교회|church|일요일에 [교회]에 가요.|I go to church on Sundays.
절|Buddhist temple|산에 오래된 [절]이 있어요.|There's an old temple on the mountain.
수영장|swimming pool|호텔에 [수영장]이 있어요?|Does the hotel have a pool?
노래방|singing room|우리 [노래방] 갈래요?|Do you want to go to a singing room?
찜질방|Korean sauna|[찜질방]에서 잤어요.|I slept at a Korean sauna.
궁궐|palace|서울에는 [궁궐]이 많아요.|There are many palaces in Seoul.
= Nature
강|river|[강] 옆을 걸었어요.|I walked by the river.
호수|lake|[호수]가 정말 넓어요.|The lake is really big.
하늘|sky|오늘 [하늘]이 파래요.|The sky is blue today.
별|star|밤에 [별]을 봤어요.|I saw the stars at night.
달|moon|[달]이 밝아요.|The moon is bright.
해|sun|[해]가 일찍 떠요.|The sun rises early.
나무|tree|공원에 [나무]가 많아요.|There are lots of trees in the park.
숲|forest|[숲]에서 산책했어요.|I walked in the forest.
동물|animal|무슨 [동물]을 좋아해요?|What animals do you like?
새|bird|[새]가 노래해요.|The birds are singing.
해변|beach|[해변]에서 사진을 찍었어요.|I took photos on the beach.
공기|air|산은 [공기]가 좋아요.|The air is good in the mountains.
# Shopping and describing
= Money
돈|money|[돈]이 조금밖에 없어요.|I only have a little money.
현금|cash|[현금]으로 계산할게요.|I'll pay in cash.
신용카드|credit card|[신용카드] 돼요?|Do you take credit cards?
동전|coin|[동전]이 필요해요.|I need coins.
지폐|banknote|오만 원 [지폐]예요.|It's a 50,000 won note.
통장|bank account book|은행에서 [통장]을 만들었어요.|I opened an account at the bank.
가격|price|[가격]이 얼마예요?|What's the price?
할인|discount|학생 [할인] 있어요?|Is there a student discount?
환전|changing money|공항에서 [환전]했어요.|I changed money at the airport.
세금|tax|[세금]을 돌려받았어요.|I got the tax back.
쿠폰|coupon|이 [쿠폰] 쓸 수 있어요?|Can I use this coupon?
봉투|bag, envelope|[봉투] 하나 주세요.|One bag, please.
= More clothes
티셔츠|T-shirt|[티셔츠]를 두 장 샀어요.|I bought two T-shirts.
셔츠|shirt|하얀 [셔츠]를 입었어요.|I wore a white shirt.
코트|coat|추워서 [코트]를 샀어요.|It was cold, so I bought a coat.
스웨터|jumper, sweater|이 [스웨터]는 따뜻해요.|This jumper is warm.
청바지|jeans|[청바지]가 편해요.|Jeans are comfortable.
정장|suit|면접 때 [정장]을 입어요.|People wear a suit for interviews.
구두|dress shoes|[구두]를 신어서 발이 아파요.|My feet hurt from wearing dress shoes.
운동화|trainers, sneakers|[운동화]를 신으세요.|Wear trainers.
목도리|scarf|할머니께 [목도리]를 드렸어요.|I gave my grandmother a scarf.
벨트|belt|바지가 커서 [벨트]가 필요해요.|My trousers are big, so I need a belt.
넥타이|tie|아빠 선물로 [넥타이]를 샀어요.|I bought a tie as a present for Dad.
잠옷|pyjamas|[잠옷]을 안 가져왔어요.|I didn't bring pyjamas.
= Colours
빨간색|red|[빨간색] 치마를 샀어요.|I bought a red skirt.
파란색|blue|[파란색] 버스를 타세요.|Take the blue bus.
노란색|yellow|봄에는 [노란색] 꽃이 많아요.|There are many yellow flowers in spring.
초록색|green|[초록색] 가방이 제 거예요.|The green bag is mine.
까만색|black|[까만색] 구두를 신었어요.|I wore black shoes.
하얀색|white|[하얀색] 티셔츠 있어요?|Do you have a white T-shirt?
분홍색|pink|딸이 [분홍색]을 좋아해요.|My daughter likes pink.
보라색|purple|[보라색] 포도가 달아요.|The purple grapes are sweet.
갈색|brown|강아지는 [갈색]이에요.|The puppy is brown.
회색|grey|[회색] 코트를 입었어요.|I wore a grey coat.
주황색|orange|귤은 [주황색]이에요.|Tangerines are orange.
하늘색|sky blue|[하늘색] 셔츠가 어울려요.|The sky blue shirt suits you.
= At the shop
팔아요|sell|여기서 우산 [팔아요]?|Do you sell umbrellas here?|팔다
바꿔요|change, swap|큰 사이즈로 [바꿔요].|I swap it for a bigger size.|바꾸다
보여 줘요|show|직원이 신발을 [보여 줘요].|The assistant shows me the shoes.|보여 주다
어울려요|suit (someone)|그 색이 잘 [어울려요].|That colour suits you.|어울리다
맞아요|fit, be right|이 신발이 잘 [맞아요].|These shoes fit well.|맞다
빌려요|borrow, rent|한복을 [빌려요].|I'm renting hanbok.|빌리다
돌려줘요|give back|친구에게 책을 [돌려줘요].|I give the book back to my friend.|돌려주다
내요|pay, hand in|제가 돈을 [내요].|I'm paying.|내다
깎아 줘요|give a discount|시장에서는 가끔 [깎아 줘요].|At the market they sometimes give a discount.|깎아 주다
필요해요|need|충전기가 [필요해요].|I need a charger.
고장 났어요|broken, out of order|에어컨이 [고장 났어요].|The air conditioner is broken.|고장 나다
포장해요|wrap, pack to go|선물을 [포장해요].|I wrap the present.
= Size and shape
무거워요|heavy|짐이 너무 [무거워요].|My luggage is too heavy.|무겁다
가벼워요|light (not heavy)|이 노트북은 [가벼워요].|This laptop is light.|가볍다
길어요|long|바지가 조금 [길어요].|The trousers are a bit long.|길다
짧아요|short (not long)|치마가 너무 [짧아요].|The skirt is too short.|짧다
넓어요|spacious, wide|방이 아주 [넓어요].|The room is very spacious.|넓다
좁아요|narrow, cramped|이 골목은 [좁아요].|This alley is narrow.|좁다
높아요|high|산이 정말 [높아요].|The mountain is really high.|높다
낮아요|low|책상이 [낮아요].|The desk is low.|낮다
많아요|many, a lot|주말에는 사람이 [많아요].|There are many people at weekends.|많다
적어요|few, little|평일에는 손님이 [적어요].|There are few customers on weekdays.|적다
두꺼워요|thick|이 책은 [두꺼워요].|This book is thick.|두껍다
얇아요|thin (not thick)|옷이 [얇아요].|The clothes are thin.|얇다
= What it's like
편해요|comfortable|이 운동화는 [편해요].|These trainers are comfortable.
불편해요|uncomfortable|의자가 [불편해요].|The chair is uncomfortable.
빨라요|fast|기차가 버스보다 [빨라요].|The train is faster than the bus.|빠르다
느려요|slow|와이파이가 [느려요].|The Wi-Fi is slow.|느리다
복잡해요|complicated, crowded|지하철역이 [복잡해요].|The subway station is complicated.
간단해요|simple|방법이 [간단해요].|The way to do it is simple.
새로워요|new, fresh|이 디자인은 [새로워요].|This design is new.|새롭다
오래됐어요|old (of things)|이 건물은 [오래됐어요].|This building is old.|오래되다
더러워요|dirty|신발이 [더러워요].|The shoes are dirty.|더럽다
시끄러워요|noisy|밖이 너무 [시끄러워요].|It's too noisy outside.|시끄럽다
안전해요|safe|이 동네는 밤에도 [안전해요].|This neighbourhood is safe even at night.
위험해요|dangerous|여기서 수영하면 [위험해요].|It's dangerous to swim here.
= Comparing things
같아요|the same|우리는 나이가 [같아요].|We're the same age.|같다
달라요|different|이름은 같지만 맛이 [달라요].|The name is the same but the taste is different.|다르다
비슷해요|similar|두 단어가 [비슷해요].|The two words are similar.
특별해요|special|오늘은 [특별해요].|Today is special.
유명해요|famous|이 식당은 냉면이 [유명해요].|This restaurant is famous for cold noodles.
중요해요|important|발음이 [중요해요].|Pronunciation is important.
이상해요|strange|소리가 [이상해요].|The sound is strange.
충분해요|enough|한 개면 [충분해요].|One is enough.
늦었어요|late|약속 시간에 [늦었어요].|I was late to meet someone.|늦다
일러요|early|아직 시간이 [일러요].|It's still early.|이르다
밝아요|bright|방이 [밝아요].|The room is bright.|밝다
어두워요|dark|밤에는 길이 [어두워요].|The road is dark at night.|어둡다
# School and work
= At school
교실|classroom|[교실]이 삼 층에 있어요.|The classroom is on the third floor.
교과서|textbook|[교과서]를 안 가져왔어요.|I didn't bring my textbook.
질문|question|[질문] 있어요?|Any questions?
대답|answer|[대답]을 못 했어요.|I couldn't answer.
방학|school holidays|[방학] 때 한국에 가요.|I'm going to Korea in the school holidays.
학기|term, semester|이번 [학기]는 바빠요.|This term is busy.
점수|score, marks|시험 [점수]가 좋아요.|My exam score is good.
대학교|university|[대학교]에서 한국어를 배웠어요.|I learned Korean at university.
고등학교|high school|[고등학교] 친구를 만났어요.|I met a high school friend.
전공|major (subject)|[전공]이 뭐예요?|What's your major?
칠판|board|선생님이 [칠판]에 써요.|The teacher writes on the board.
학원|private academy|저녁에 [학원]에 가요.|I go to an academy in the evening.
= Learning
배워요|learn|한국어를 [배워요].|I'm learning Korean.|배우다
가르쳐요|teach|영어를 [가르쳐요].|I teach English.|가르치다
물어봐요|ask|모르면 [물어봐요].|If I don't know, I ask.|물어보다
대답해요|reply, answer|학생이 크게 [대답해요].|The student answers loudly.
외워요|memorise|하루에 단어를 열 개 [외워요].|I memorise ten words a day.|외우다
연습해요|practise|매일 발음을 [연습해요].|I practise pronunciation every day.
알아요|know|그 노래 [알아요].|I know that song.|알다
잊어버렸어요|forgot|비밀번호를 [잊어버렸어요].|I forgot the password.|잊어버리다
이해해요|understand|조금 [이해해요].|I understand a little.
틀렸어요|wrong|두 문제를 [틀렸어요].|I got two questions wrong.|틀리다
생각해요|think|저도 그렇게 [생각해요].|I think so too.
설명해요|explain|선생님이 쉽게 [설명해요].|The teacher explains it simply.
= At the office
사무실|office|[사무실]은 오 층이에요.|The office is on the fifth floor.
월급|monthly pay|내일 [월급]을 받아요.|I get paid tomorrow.
서류|documents|[서류]를 준비했어요.|I prepared the documents.
이메일|email|[이메일]로 보내 주세요.|Please send it by email.
출장|business trip|부산으로 [출장]을 가요.|I'm going to Busan on a business trip.
동료|colleague|[동료]하고 점심을 먹어요.|I have lunch with a colleague.
면접|job interview|오늘 [면접]을 봤어요.|I had a job interview today.
부장님|department head|[부장님]은 회의 중이세요.|The department head is in a meeting.
일|work, matter|[일]이 너무 많아요.|I have too much work.
휴식|rest|[휴식]이 필요해요.|I need a rest.
야근|working late|어제 [야근]했어요.|I worked late yesterday.
점심시간|lunch break|[점심시간]은 열두 시부터예요.|The lunch break is from twelve.
= Talking and giving
말해요|speak, say|천천히 [말해요].|I speak slowly.
이야기해요|talk, chat|친구하고 [이야기해요].|I'm chatting with a friend.
보내요|send|엄마한테 사진을 [보내요].|I send photos to my mum.|보내다
받아요|receive|생일에 선물을 [받아요].|I get presents on my birthday.|받다
줘요|give|친구한테 꽃을 [줘요].|I give my friend flowers.|주다
도와줘요|help|친구가 많이 [도와줘요].|My friend helps me a lot.|도와주다
부탁해요|ask a favour|직원에게 [부탁해요].|I ask the staff for a favour.
초대해요|invite|친구를 집에 [초대해요].|I invite a friend home.
약속해요|promise|매일 연습하기로 [약속해요].|I promise to practise every day.
소개해요|introduce|가족을 [소개해요].|I introduce my family.
축하해요|congratulate|생일 [축하해요]!|Happy birthday!
기억해요|remember|그날을 [기억해요].|I remember that day.
= Getting things done
시작해요|start|수업이 아홉 시에 [시작해요].|Class starts at nine.
끝나요|finish, end|회의가 네 시에 [끝나요].|The meeting ends at four.|끝나다
다녀요|go regularly, attend|한국 회사에 [다녀요].|I work at a Korean company.|다니다
결정해요|decide|내일까지 [결정해요].|We're deciding by tomorrow.
신청해요|apply, sign up|태권도 수업을 [신청해요].|I sign up for a taekwondo class.
그만뒀어요|quit|지난달에 회사를 [그만뒀어요].|I quit my job last month.|그만두다
취소해요|cancel|예약을 [취소해요].|I cancel the booking.
노력해요|make an effort|매일 [노력해요].|I make an effort every day.
확인해요|check|시간을 [확인해요].|I check the time.
바빠요|busy|이번 주는 [바빠요].|I'm busy this week.|바쁘다
한가해요|free, not busy|오후에는 [한가해요].|I'm free in the afternoon.
모아요|collect, save up|여행 가려고 돈을 [모아요].|I'm saving money to travel.|모으다
# Time and small words
= The rest of the week
화요일|Tuesday|[화요일]에 쉬어요.|We're closed on Tuesday.
수요일|Wednesday|[수요일]에 만날까요?|Shall we meet on Wednesday?
목요일|Thursday|[목요일]부터 비가 와요.|It rains from Thursday.
모레|the day after tomorrow|[모레] 집에 가요.|I go home the day after tomorrow.
그저께|the day before yesterday|[그저께] 한국에 왔어요.|I came to Korea the day before yesterday.
평일|weekday|[평일]에는 일해요.|I work on weekdays.
휴일|day off, holiday|[휴일]에는 늦게 일어나요.|I get up late on days off.
이번 주|this week|[이번 주]에 시간 있어요?|Are you free this week?
다음 주|next week|[다음 주]에 시험이 있어요.|I have an exam next week.
지난달|last month|[지난달]에 이사했어요.|I moved house last month.
매일|every day|[매일] 한국어를 공부해요.|I study Korean every day.
달력|calendar|[달력]에 약속을 써요.|I write my plans on the calendar.
= Parts of the day and year
오전|morning, a.m.|[오전] 열 시에 열어요.|It opens at ten in the morning.
오후|afternoon, p.m.|[오후] 세 시에 만나요.|Let's meet at three in the afternoon.
새벽|very early morning|[새벽]에 공항에 가요.|I go to the airport before dawn.
밤|night|[밤]에 한강이 예뻐요.|The Han River is pretty at night.
낮|daytime|[낮]에는 따뜻해요.|It's warm in the daytime.
올해|this year|[올해] 한국에 가고 싶어요.|I want to go to Korea this year.
내년|next year|[내년]에 졸업해요.|I graduate next year.
매주|every week|[매주] 수영을 배워요.|I learn swimming every week.
요즘|these days|[요즘] 어떻게 지내요?|How are you these days?
나중에|later|[나중에] 전화할게요.|I'll call you later.
아까|a little while ago|[아까] 점심을 먹었어요.|I had lunch a while ago.
옛날|long ago|[옛날]에는 여기가 시장이었어요.|This was a market long ago.
= How often and when
항상|always|저는 [항상] 일찍 일어나요.|I always get up early.
자주|often|한국 음식을 [자주] 먹어요.|I often eat Korean food.
가끔|sometimes|[가끔] 영화를 봐요.|I sometimes watch films.
보통|usually|주말에는 [보통] 쉬어요.|I usually rest at the weekend.
전혀|not at all|저는 술을 [전혀] 안 마셔요.|I don't drink alcohol at all.
다시|again|[다시] 말해 주세요.|Please say it again.
벌써|already|[벌써] 열두 시예요.|It's already twelve.
아직|still, not yet|[아직] 밥을 안 먹었어요.|I haven't eaten yet.
곧|soon|버스가 [곧] 와요.|The bus is coming soon.
먼저|first|[먼저] 손을 씻으세요.|Wash your hands first.
계속|keep doing|비가 [계속] 와요.|It keeps raining.
갑자기|suddenly|[갑자기] 비가 왔어요.|It suddenly rained.
= How much
아주|very|한국어가 [아주] 재미있어요.|Korean is very fun.
너무|too, so|[너무] 매워요.|It's too spicy.
조금|a little|한국어를 [조금] 해요.|I speak a little Korean.
많이|a lot|[많이] 드세요.|Please eat a lot.
더|more|물 [더] 주세요.|More water, please.
제일|most, the best|뭐가 [제일] 맛있어요?|What's the tastiest?
거의|almost|[거의] 다 왔어요.|We're almost there.
모두|all, everyone|[모두] 얼마예요?|How much is it all together?
잘|well|노래를 [잘] 해요.|They sing well.
빨리|quickly|[빨리] 오세요!|Come quickly!
천천히|slowly|[천천히] 드세요.|Take your time eating.
열심히|hard (with effort)|[열심히] 공부해요.|I study hard.
= Joining ideas
그리고|and|커피 주세요. [그리고] 케이크도 주세요.|Coffee, please. And cake too, please.
하지만|but|비싸요. [하지만] 맛있어요.|It's expensive. But it's good.
그래서|so|늦었어요. [그래서] 택시를 탔어요.|I was late. So I took a taxi.
그런데|by the way, but then|[그런데] 이름이 뭐예요?|By the way, what's your name?
그러면|then, in that case|추워요? [그러면] 문을 닫을게요.|Are you cold? Then I'll close the door.
왜냐하면|that's because|못 가요. [왜냐하면] 일이 많거든요.|I can't go. That's because I have a lot of work.
그래도|even so|힘들어요. [그래도] 재미있어요.|It's hard. Even so, it's fun.
또는|or|버스 [또는] 지하철을 타세요.|Take the bus or the subway.
특히|especially|과일을 좋아해요. [특히] 딸기를 좋아해요.|I like fruit. I especially like strawberries.
아마|probably|[아마] 내일 올 거예요.|They'll probably come tomorrow.
같이|together|우리 [같이] 가요.|Let's go together.
혼자|alone|[혼자] 여행하고 있어요.|I'm travelling alone.
= Question words
누구|who|저 사람은 [누구]예요?|Who is that person?
무엇|what (written)|취미가 [무엇]입니까?|What is your hobby?
언제|when|[언제] 한국에 왔어요?|When did you come to Korea?
어디|where|[어디]에 가요?|Where are you going?
왜|why|[왜] 한국어를 배워요?|Why are you learning Korean?
어떻게|how|역에 [어떻게] 가요?|How do I get to the station?
얼마나|how long, how much|시간이 [얼마나] 걸려요?|How long does it take?
몇|how many|[몇] 분이세요?|How many people?
어느|which|[어느] 나라에서 왔어요?|Which country are you from?
무슨|what kind of|[무슨] 음식을 좋아해요?|What kind of food do you like?
어떤|what sort of, which|[어떤] 색이 좋아요?|Which colour do you like?
얼마|how much (money)|이 모자 [얼마]예요?|How much is this hat?
= Counting things
명|counting people|친구가 세 [명] 왔어요.|Three friends came.
분|counting people (polite)|손님이 네 [분] 오셨어요.|Four guests have come.
개|counting things|귤 다섯 [개] 주세요.|Five tangerines, please.
잔|counting cups, glasses|커피 두 [잔] 주세요.|Two cups of coffee, please.
병|counting bottles|맥주 한 [병] 주세요.|One bottle of beer, please.
권|counting books|책을 두 [권] 읽었어요.|I read two books.
마리|counting animals|고양이가 두 [마리] 있어요.|I have two cats.
장|counting tickets, paper|표 세 [장] 주세요.|Three tickets, please.
대|counting vehicles, machines|택시가 한 [대] 왔어요.|One taxi came.
살|counting years of age|저는 스무 [살]이에요.|I'm twenty.
번|counting times|제주도에 두 [번] 갔어요.|I've been to Jeju Island twice.
송이|counting flowers|꽃 한 [송이] 샀어요.|I bought one flower.
# Health, weather and hobbies
= The body
머리|head, hair|[머리]가 아파요.|My head hurts.
눈|eye|[눈]이 예뻐요.|Your eyes are pretty.
코|nose|[코]가 막혔어요.|My nose is blocked.
입|mouth|[입]을 크게 벌리세요.|Open your mouth wide.
귀|ear|[귀]가 안 들려요.|I can't hear.
목|neck, throat|[목]이 많이 아파요.|My throat hurts a lot.
팔|arm|[팔]을 다쳤어요.|I hurt my arm.
다리|leg|많이 걸어서 [다리]가 아파요.|My legs hurt from walking a lot.
배|belly|[배]가 불러요.|My belly is full.
손|hand|[손]이 차가워요.|My hands are cold.
발|foot|[발]이 커요.|I have big feet.
등|back (of the body)|[등]이 아파서 못 자요.|I can't sleep because my back hurts.
= Getting better
다쳤어요|got hurt|운동하다가 [다쳤어요].|I got hurt exercising.|다치다
나았어요|got better|감기가 다 [나았어요].|My cold is completely better.|낫다
부러졌어요|broke (a bone)|다리가 [부러졌어요].|I broke my leg.|부러지다
부었어요|swollen|손가락이 [부었어요].|My finger is swollen.|붓다
어지러워요|dizzy|갑자기 [어지러워요].|I suddenly feel dizzy.|어지럽다
치과|dentist's|이가 아파서 [치과]에 가요.|My tooth hurts, so I'm going to the dentist.
안과|eye clinic|눈이 아파서 [안과]에 갔어요.|My eyes hurt, so I went to an eye clinic.
입원|staying in hospital|친구가 병원에 [입원]했어요.|My friend is in hospital.
수술|operation|[수술]이 잘 끝났어요.|The operation went well.
환자|patient|병원에 [환자]가 많아요.|There are many patients at the hospital.
체온|body temperature|[체온]이 높아요.|Your temperature is high.
비타민|vitamin|아침마다 [비타민]을 먹어요.|I take vitamins every morning.
= Sports and hobbies
독서|reading|제 취미는 [독서]예요.|My hobby is reading.
요가|yoga|아침마다 [요가]를 해요.|I do yoga every morning.
야구|baseball|[야구] 보러 갈래요?|Do you want to go and watch baseball?
농구|basketball|친구들하고 [농구]를 해요.|I play basketball with friends.
테니스|tennis|[테니스]를 배우고 싶어요.|I want to learn tennis.
스키|skiing|겨울에 [스키]를 타요.|I go skiing in winter.
캠핑|camping|주말에 [캠핑] 갔어요.|I went camping at the weekend.
골프|golf|아빠는 [골프]를 치세요.|My dad plays golf.
달리기|running|[달리기]를 시작했어요.|I've started running.
경기|match, game|오늘 축구 [경기]가 있어요.|There's a football match today.
이겼어요|won|우리 팀이 [이겼어요]!|Our team won!|이기다
졌어요|lost (a game)|어제 경기에서 [졌어요].|We lost yesterday's match.|지다
= More weather
맑아요|clear, sunny|오늘은 하늘이 [맑아요].|The sky is clear today.|맑다
흐려요|cloudy|아침부터 [흐려요].|It's been cloudy since morning.|흐리다
소나기|sudden shower|오후에 [소나기]가 왔어요.|There was a sudden shower in the afternoon.
안개|fog|[안개] 때문에 안 보여요.|I can't see because of the fog.
기온|air temperature|내일은 [기온]이 낮아요.|The temperature is low tomorrow.
영하|below zero|오늘은 [영하] 십 도예요.|It's ten below zero today.
계절|season|어떤 [계절]을 좋아해요?|Which season do you like?
장마|rainy season|칠월에는 [장마]가 와요.|The rainy season comes in July.
햇빛|sunlight|[햇빛]이 너무 강해요.|The sunlight is too strong.
건조해요|dry|겨울에는 피부가 [건조해요].|My skin is dry in winter.
습해요|humid|여름은 덥고 [습해요].|Summer is hot and humid.
번개|lightning|밤에 [번개]가 쳤어요.|There was lightning at night.
# Everyday verbs
= The most useful verbs
가요|go|내일 부산에 [가요].|I'm going to Busan tomorrow.|가다
와요|come|친구가 집에 [와요].|A friend is coming to my place.|오다
먹어요|eat|아침에 빵을 [먹어요].|I eat bread in the morning.|먹다
마셔요|drink|물을 많이 [마셔요].|I drink a lot of water.|마시다
봐요|see, watch|저녁에 드라마를 [봐요].|I watch dramas in the evening.|보다
해요|do|주말에 뭐 [해요]?|What do you do at the weekend?|하다
있어요|there is, have|시간이 [있어요]?|Do you have time?|있다
없어요|there isn't, don't have|현금이 [없어요].|I don't have any cash.|없다
좋아해요|like|한국 음식을 [좋아해요].|I like Korean food.
싫어해요|dislike|저는 벌레를 [싫어해요].|I dislike insects.
불러요|sing, call|노래를 잘 [불러요].|I sing well.|부르다
찍어요|take (a photo)|여기서 사진을 [찍어요].|I take photos here.|찍다
= With your hands
잡아요|hold, catch|아이 손을 [잡아요].|I hold the child's hand.|잡다
놓아요|put down|컵을 책상 위에 [놓아요].|I put the cup down on the desk.|놓다
던져요|throw|친구에게 공을 [던져요].|I throw the ball to my friend.|던지다
밀어요|push|무거운 문을 [밀어요].|I push the heavy door.|밀다
당겨요|pull|의자를 앞으로 [당겨요].|I pull the chair forward.|당기다
흔들어요|wave, shake|친구에게 손을 [흔들어요].|I wave to my friend.|흔들다
만져요|touch|고양이를 [만져요].|I touch the cat.|만지다
접어요|fold|종이를 반으로 [접어요].|I fold the paper in half.|접다
묶어요|tie|긴 머리를 [묶어요].|I tie back my long hair.|묶다
붙여요|stick, attach|벽에 사진을 [붙여요].|I stick a photo on the wall.|붙이다
눌러요|press|버튼을 한 번 [눌러요].|I press the button once.|누르다
따라요|pour|컵에 물을 [따라요].|I pour water into the cup.|따르다
= Coming and going
들어와요|come in|바람이 방에 [들어와요].|The wind is coming into the room.|들어오다
가져와요|bring|우산을 [가져와요].|I bring an umbrella.|가져오다
가져가요|take (a thing)|점심을 회사에 [가져가요].|I take my lunch to work.|가져가다
데려가요|take (a person)|아이를 병원에 [데려가요].|I take the child to the doctor.|데려가다
떠나요|leave, set off|내일 아침에 [떠나요].|I'm leaving tomorrow morning.|떠나다
지내요|be doing, get by|요즘 잘 [지내요].|I'm doing well these days.|지내다
들러요|drop by|집에 가는 길에 시장에 [들러요].|I drop by the market on my way home.|들르다
옮겨요|move (a thing)|책상을 창문 옆으로 [옮겨요].|I move the desk next to the window.|옮기다
따라가요|follow|안내원을 [따라가요].|I follow the guide.|따라가다
움직여요|move, be moving|로봇이 혼자 [움직여요].|The robot moves on its own.|움직이다
찾아가요|go to find, visit|선생님을 [찾아가요].|I go to see my teacher.|찾아가다
걸어가요|walk (somewhere)|역까지 [걸어가요].|I walk to the station.|걸어가다
= When it goes wrong
떨어뜨렸어요|dropped|휴대폰을 [떨어뜨렸어요].|I dropped my phone.|떨어뜨리다
깨졌어요|broke, smashed|컵이 [깨졌어요].|The cup broke.|깨지다
쏟았어요|spilled|커피를 옷에 [쏟았어요].|I spilled coffee on my clothes.|쏟다
찢어졌어요|tore|가방이 [찢어졌어요].|My bag tore.|찢어지다
놓쳤어요|missed (a bus or train)|기차를 [놓쳤어요].|I missed the train.|놓치다
실수했어요|made a mistake|죄송해요, 제가 [실수했어요].|Sorry, I made a mistake.|실수하다
막혔어요|is blocked|화장실이 [막혔어요].|The toilet is blocked.|막히다
젖었어요|got wet|비가 와서 신발이 [젖었어요].|It rained, so my shoes got wet.|젖다
꺼졌어요|went off|갑자기 불이 [꺼졌어요].|The light suddenly went off.|꺼지다
끊겼어요|got cut off|전화가 [끊겼어요].|The call got cut off.|끊기다
미끄러졌어요|slipped|얼음 위에서 [미끄러졌어요].|I slipped on the ice.|미끄러지다
떨어졌어요|ran out, fell|휴지가 다 [떨어졌어요].|We've run out of tissues.|떨어지다
= Life events
울어요|cry|아기가 [울어요].|The baby is crying.|울다
웃어요|laugh, smile|사진을 보고 [웃어요].|I smile when I look at the photo.|웃다
춤춰요|dance|음악을 들으면서 [춤춰요].|I dance while listening to music.|춤추다
그려요|draw|바다를 [그려요].|I draw the sea.|그리다
키워요|raise, keep (a pet)|강아지를 [키워요].|I have a puppy.|키우다
심어요|plant|봄에 나무를 [심어요].|I plant a tree in spring.|심다
싸워요|fight, argue|동생하고 자주 [싸워요].|I often argue with my younger sibling.|싸우다
사귀어요|make (friends), date|새 친구를 [사귀어요].|I make new friends.|사귀다
헤어졌어요|broke up, parted|남자 친구하고 [헤어졌어요].|I broke up with my boyfriend.|헤어지다
태어났어요|was born|저는 봄에 [태어났어요].|I was born in spring.|태어나다
자라요|grow|나무가 빨리 [자라요].|The tree grows fast.|자라다
믿어요|believe, trust|저는 친구를 [믿어요].|I trust my friend.|믿다
# Saying how it is
= The first opinions
좋아요|good|오늘 날씨가 [좋아요].|The weather is good today.|좋다
싫어요|don't like (blunt as a refusal)|매운 음식은 [싫어요].|I don't like spicy food.|싫다
괜찮아요|all right|저는 이제 [괜찮아요].|I'm all right now.|괜찮다
맛있어요|delicious|이 집 국수가 [맛있어요].|The noodles here are delicious.|맛있다
재미있어요|fun, interesting|이 게임은 [재미있어요].|This game is fun.|재미있다
예뻐요|pretty|꽃이 정말 [예뻐요].|The flowers are really pretty.|예쁘다
비싸요|expensive|이 가방은 너무 [비싸요].|This bag is too expensive.|비싸다
싸요|cheap|시장이 더 [싸요].|The market is cheaper.|싸다
매워요|spicy|이 찌개는 [매워요].|This stew is spicy.|맵다
아름다워요|beautiful|가을 산이 [아름다워요].|The mountains are beautiful in autumn.|아름답다
대단해요|amazing|한국말을 정말 잘해요. [대단해요]!|Your Korean is really good. Amazing!
똑같아요|exactly the same|두 가방이 [똑같아요].|The two bags are exactly the same.|똑같다
= More ways to describe
건강해요|healthy|제 동생은 아주 [건강해요].|My younger sibling is very healthy.
솔직해요|honest|그 친구는 [솔직해요].|That friend is honest.
활발해요|lively, outgoing|제 동생은 [활발해요].|My younger sibling is outgoing.
급해요|urgent|좀 [급해요]. 빨리 가 주세요.|It's a bit urgent. Please go fast.
심해요|severe, bad|감기가 [심해요].|My cold is bad.
깊어요|deep|여기는 물이 [깊어요].|The water is deep here.|깊다
얕아요|shallow|이쪽은 물이 [얕아요].|The water is shallow on this side.|얕다
굵어요|thick (round things)|이 나무는 [굵어요].|This tree is thick.|굵다
둥글어요|round|달이 [둥글어요].|The moon is round.|둥글다
부족해요|not enough|시간이 [부족해요].|There isn't enough time.
비슷비슷해요|much the same|가격은 다 [비슷비슷해요].|The prices are all much the same.
비어 있어요|empty|이 자리는 [비어 있어요].|This seat is empty.|비어 있다
= Little words that help
꼭|without fail, be sure to|다음에 [꼭] 다시 오세요.|Be sure to come again.
별로|not really (with a negative)|커피를 [별로] 안 좋아해요.|I don't really like coffee.
바로|right away|집에 가서 [바로] 잤어요.|I went home and went straight to sleep.
금방|in no time|택시가 [금방] 왔어요.|The taxi came in no time.
이미|already|표가 [이미] 다 팔렸어요.|The tickets are already sold out.
방금|just now|저도 [방금] 도착했어요.|I just got here too.
드디어|at last|[드디어] 방학이에요!|It's the holidays at last!
함께|together (more formal)|가족과 [함께] 여행해요.|I travel together with my family.
새로|newly|이 가게는 [새로] 생겼어요.|This shop is newly opened.
정말|really|한국은 [정말] 재미있어요.|Korea is really fun.
그냥|just, for no reason|오늘은 [그냥] 집에 있을래요.|I'll just stay at home today.
따로|separately|계산은 [따로] 할게요.|We'll pay separately.
= How you do it
일찍|early|내일은 [일찍] 일어나야 해요.|I have to get up early tomorrow.
늦게|late|어제 집에 [늦게] 왔어요.|I came home late yesterday.
조용히|quietly|도서관에서는 [조용히] 하세요.|Please be quiet in the library.
크게|loudly|조금 더 [크게] 말해 주세요.|Please speak a little louder.
똑바로|straight|이 길로 [똑바로] 가세요.|Go straight along this road.
직접|yourself, in person|이 케이크는 제가 [직접] 만들었어요.|I made this cake myself.
서로|each other|두 사람은 [서로] 좋아해요.|The two of them like each other.
대부분|mostly|친구들은 [대부분] 학생이에요.|My friends are mostly students.
약간|slightly|국이 [약간] 짜요.|The soup is slightly salty.
가장|the most|저는 여름을 [가장] 좋아해요.|I like summer the most.
훨씬|much (more)|지하철이 [훨씬] 빨라요.|The subway is much faster.
다|all, everything|숙제를 [다] 했어요.|I've done all my homework.
# Travel in more detail
= Airport and flights
탑승구|boarding gate|[탑승구]가 몇 번이에요?|Which gate is it?
탑승권|boarding pass|[탑승권]을 보여 주세요.|Please show me your boarding pass.
비자|visa|[비자]가 필요해요?|Do I need a visa?
세관|customs|[세관]에서 가방을 열었어요.|They opened my bag at customs.
승무원|flight attendant|[승무원]에게 물을 부탁했어요.|I asked the flight attendant for some water.
항공사|airline|[항공사]에 전화했어요.|I phoned the airline.
창가 자리|window seat|[창가 자리]로 주세요.|A window seat, please.
통로 자리|aisle seat|저는 [통로 자리]가 편해요.|I find an aisle seat more comfortable.
수하물|baggage|[수하물]은 어디에서 찾아요?|Where do I collect my baggage?
국내선|domestic flights|[국내선]은 일 층이에요.|Domestic flights are on the first floor.
국제선|international flights|[국제선]은 삼 층이에요.|International flights are on the third floor.
면세점|duty-free shop|[면세점]에서 향수를 샀어요.|I bought perfume at the duty-free shop.
= Staying somewhere
체크인|check-in|[체크인]은 몇 시부터예요?|What time is check-in from?
체크아웃|check-out|[체크아웃]은 열한 시까지예요.|Check-out is by eleven.
온돌방|room with a heated floor|[온돌방]에서 자 보고 싶어요.|I'd like to try sleeping in a room with a heated floor.
게스트하우스|guesthouse|홍대에 있는 [게스트하우스]예요.|It's a guesthouse in Hongdae.
프런트|front desk|열쇠는 [프런트]에 맡기세요.|Please leave the key at the front desk.
객실|guest room|[객실]에서 담배를 피우면 안 돼요.|You mustn't smoke in the guest rooms.
조식|breakfast (at a hotel)|[조식]이 포함돼요?|Is breakfast included?
난방|heating|방이 추워요. [난방]이 안 돼요.|The room is cold. The heating isn't working.
드라이기|hairdryer|[드라이기] 좀 빌려주세요.|Please lend me a hairdryer.
콘센트|power socket|[콘센트]가 어디에 있어요?|Where is the power socket?
세면도구|toiletries|[세면도구]를 안 가져왔어요.|I didn't bring any toiletries.
하룻밤|one night|[하룻밤]에 얼마예요?|How much is it for one night?
= On the street
도로|road|[도로]에 차가 많아요.|There are a lot of cars on the road.
인도|pavement|자전거는 [인도]로 가면 안 돼요.|Bikes mustn't go on the pavement.
육교|footbridge|[육교]를 건너세요.|Cross the footbridge.
사거리|crossroads|[사거리]에서 왼쪽으로 가세요.|Go left at the crossroads.
지하도|underpass|[지하도]로 내려가세요.|Go down to the underpass.
간판|shop sign|빨간 [간판]이 보여요?|Can you see the red sign?
건물|building|저 높은 [건물]이 뭐예요?|What's that tall building?
화장실|toilet|[화장실]이 어디예요?|Where's the toilet?
벤치|bench|[벤치]에 앉아서 쉬었어요.|I sat on a bench and rested.
가로등|street light|[가로등]이 밝아요.|The street light is bright.
공사|construction work|[공사] 때문에 길이 막혀요.|The road is jammed because of construction.
시청|city hall|[시청] 앞에서 만나요.|Let's meet in front of city hall.
= Countries and languages
한국|Korea|[한국]에 처음 왔어요.|It's my first time in Korea.
미국|the United States|언니가 [미국]에 살아요.|My older sister lives in the United States.
중국|China|[중국]에서 온 친구예요.|This is a friend from China.
일본|Japan|작년에 [일본]에 갔어요.|I went to Japan last year.
영국|the United Kingdom|[영국]은 비가 자주 와요.|It rains often in the UK.
프랑스|France|[프랑스] 빵이 유명해요.|French bread is famous.
독일|Germany|[독일]에서 공부했어요.|I studied in Germany.
호주|Australia|[호주]는 지금 여름이에요.|It's summer in Australia now.
베트남|Vietnam|[베트남] 국수를 먹었어요.|I ate Vietnamese noodles.
영어|English|[영어] 메뉴 있어요?|Do you have an English menu?
한국어|Korean (language)|[한국어]를 배우고 있어요.|I'm learning Korean.
세계|the world|[세계] 여행을 하고 싶어요.|I want to travel the world.
= When something happens
사고|accident|길에서 [사고]가 났어요.|There's been an accident on the road.
경찰|the police|[경찰]을 불러 주세요!|Please call the police!
구급차|ambulance|[구급차]가 오고 있어요.|An ambulance is coming.
신고|report (to the police)|지갑을 잃어버려서 [신고]했어요.|I lost my wallet, so I reported it.
도둑|thief|[도둑]이 가방을 가져갔어요.|A thief took my bag.
분실물|lost property|[분실물] 센터가 어디예요?|Where's the lost property office?
비상구|emergency exit|[비상구]는 저쪽이에요.|The emergency exit is over there.
소방서|fire station|[소방서]에 전화하세요.|Call the fire station.
지진|earthquake|어젯밤에 [지진]이 있었어요.|There was an earthquake last night.
홍수|flood|비가 많이 와서 [홍수]가 났어요.|It rained a lot and there was a flood.
연기|smoke|부엌에서 [연기]가 나요.|There's smoke coming from the kitchen.
도움|help|[도움]이 필요해요.|I need help.
# Food shopping and eating
= Groceries
쌀|rice (uncooked)|[쌀]을 씻어서 밥을 해요.|I wash the rice and cook it.
밀가루|flour|[밀가루]로 빵을 만들어요.|You make bread with flour.
치즈|cheese|김밥에 [치즈]를 넣어 주세요.|Please put cheese in the gimbap.
버터|butter|빵에 [버터]를 발라요.|I spread butter on the bread.
햄|ham|샌드위치에서 [햄]은 빼 주세요.|Please leave the ham out of the sandwich.
식용유|cooking oil|프라이팬에 [식용유]를 넣어요.|I put cooking oil in the frying pan.
간장|soy sauce|만두를 [간장]에 찍어 먹어요.|You dip dumplings in soy sauce.
고춧가루|chilli powder|[고춧가루]를 많이 넣으면 매워요.|It's spicy if you put in a lot of chilli powder.
후추|black pepper|국에 [후추]를 조금 넣어요.|I put a little pepper in the soup.
파|spring onion|라면에 [파]를 넣으면 맛있어요.|Ramyeon is tasty if you add spring onion.
버섯|mushroom|찌개에 [버섯]이 들어가요.|There are mushrooms in the stew.
콩|beans|두부는 [콩]으로 만들어요.|Tofu is made from beans.
= More to eat
빵|bread|아침에 [빵]을 사러 가요.|I go to buy bread in the morning.
밥|rice, a meal|[밥] 먹었어요?|Have you eaten?
국|soup|아침마다 [국]을 먹어요.|I have soup every morning.
찌개|stew|[찌개] 하나하고 밥 두 개 주세요.|One stew and two rice, please.
피자|pizza|[피자]를 시킬까요?|Shall we order a pizza?
치킨|fried chicken|[치킨]하고 맥주 주세요.|Fried chicken and beer, please.
햄버거|hamburger|[햄버거]를 두 개 먹었어요.|I ate two hamburgers.
샌드위치|sandwich|점심에 [샌드위치]를 먹었어요.|I had a sandwich for lunch.
샐러드|salad|저는 [샐러드]만 먹을게요.|I'll just have a salad.
볶음밥|fried rice|김치 [볶음밥] 하나 주세요.|One kimchi fried rice, please.
칼국수|knife-cut noodles|비 오는 날에는 [칼국수]가 맛있어요.|Knife-cut noodles are great on a rainy day.
파전|spring onion pancake|[파전]하고 막걸리를 시켰어요.|We ordered a spring onion pancake and rice wine.
= More to drink
물|water|[물] 한 잔 주세요.|A glass of water, please.
우유|milk|[우유]를 마시면 배가 아파요.|My stomach hurts if I drink milk.
커피|coffee|[커피] 한 잔 할래요?|Do you want to have a coffee?
차|tea; car|따뜻한 [차]를 마셔요.|I drink warm tea.
콜라|cola|[콜라] 큰 거 하나 주세요.|One large cola, please.
사이다|lemon-lime soda|한국 [사이다]는 술이 아니에요.|Korean "cider" isn't alcohol.
술|alcohol|저는 [술]을 안 마셔요.|I don't drink alcohol.
와인|wine|생일에 [와인]을 마셨어요.|We drank wine on my birthday.
막걸리|cloudy rice wine|[막걸리]는 흔들어서 마셔요.|You shake makgeolli before you drink it.
유자차|citrus tea|감기에는 [유자차]가 좋아요.|Citrus tea is good for a cold.
식혜|sweet rice drink|찜질방에서 [식혜]를 마셨어요.|I drank sikhye at the sauna.
홍차|black tea|[홍차]에 우유를 넣어요.|I put milk in black tea.
# Work, study and free time
= Desk and paper
지우개|eraser|[지우개] 좀 빌려주세요.|Please lend me an eraser.
필통|pencil case|연필은 [필통]에 있어요.|The pencils are in the pencil case.
종이|paper|[종이]에 이름을 써 주세요.|Please write your name on the paper.
색연필|coloured pencil|[색연필]로 그림을 그려요.|I draw with coloured pencils.
테이프|tape|[테이프]로 상자를 붙였어요.|I taped up the box.
풀|glue; grass|사진을 [풀]로 붙여요.|I stick the photo on with glue.
칼|knife|[칼]을 조심하세요.|Be careful with the knife.
메모|note|책상에 [메모]가 있어요.|There's a note on the desk.
책|book|한국 [책]을 읽고 싶어요.|I want to read a Korean book.
문장|sentence|이 [문장]을 읽어 보세요.|Try reading this sentence.
글자|letter, character|[글자]가 너무 작아요.|The letters are too small.
복사|photocopy|이거 [복사]해 주세요.|Please photocopy this.
= Phones and the internet
인터넷|internet|[인터넷]이 안 돼요.|The internet isn't working.
배터리|battery|[배터리]가 없어요.|My battery is dead.
충전기|charger|[충전기] 좀 빌려주세요.|Please lend me a charger.
앱|app|이 [앱]으로 택시를 불러요.|I call a taxi with this app.
화면|screen|휴대폰 [화면]이 깨졌어요.|My phone screen is broken.
메시지|message|친구가 [메시지]를 보냈어요.|My friend sent a message.
영상 통화|video call|엄마하고 [영상 통화]를 해요.|I have a video call with my mum.
이어폰|earphones|[이어폰]으로 음악을 들어요.|I listen to music with earphones.
카메라|camera|[카메라]로 꽃을 찍었어요.|I took a picture of a flower with my camera.
파일|file|이메일로 [파일]을 보냈어요.|I sent the file by email.
검색|search (online)|모르는 단어를 [검색]해요.|I search for words I don't know.
댓글|online comment|재미있는 [댓글]을 읽었어요.|I read a funny comment.
= Arts and culture
소설|novel|이 [소설]은 아주 길어요.|This novel is very long.
시|poem; o'clock|이 [시]는 짧지만 좋아요.|This poem is short but good.
만화|comic, cartoon|동생은 [만화]만 읽어요.|My younger sibling only reads comics.
역사|history|한국 [역사]에 관심이 있어요.|I'm interested in Korean history.
문화|culture|한국 [문화]를 배우고 싶어요.|I want to learn about Korean culture.
예술|art|친구는 [예술] 대학교에 다녀요.|My friend goes to an art university.
전통|tradition|이건 한국 [전통] 음식이에요.|This is traditional Korean food.
뮤지컬|musical|[뮤지컬]을 보러 갔어요.|I went to see a musical.
연극|play (in a theatre)|대학로에서 [연극]을 봤어요.|I saw a play in Daehangno.
작품|work of art|이 [작품]은 누가 그렸어요?|Who painted this work?
주인공|main character|드라마 [주인공]이 멋있어요.|The main character of the drama is cool.
무대|stage|가수가 [무대]에서 노래해요.|The singer is singing on stage.
= Holidays and special days
설날|Lunar New Year|[설날]에 가족을 만나요.|I see my family at Lunar New Year.
추석|Korean harvest festival|[추석]에는 고향에 가요.|I go to my home town for Chuseok.
크리스마스|Christmas|[크리스마스]에 눈이 왔어요.|It snowed at Christmas.
어린이날|Children's Day|오월 오일은 [어린이날]이에요.|The fifth of May is Children's Day.
명절|traditional holiday|[명절]에는 길이 많이 막혀요.|The roads are very jammed on traditional holidays.
새해|new year|[새해] 복 많이 받으세요!|Happy New Year!
세배|New Year's bow|할머니께 [세배]를 했어요.|I made a New Year's bow to my grandmother.
떡국|rice cake soup|설날에 [떡국]을 먹어요.|We eat rice cake soup at Lunar New Year.
송편|half-moon rice cake|추석에 [송편]을 만들어요.|We make songpyeon at Chuseok.
기념일|anniversary|오늘은 결혼 [기념일]이에요.|Today is our wedding anniversary.
졸업식|graduation ceremony|동생 [졸업식]에 꽃을 가져갔어요.|I took flowers to my younger sibling's graduation.
불꽃놀이|fireworks|한강에서 [불꽃놀이]를 봤어요.|I watched fireworks at the Han River.
= Thoughts and feelings
기분|mood|오늘 [기분]이 어때요?|How do you feel today?
마음|heart, mind|이 옷이 [마음]에 들어요.|I like these clothes.
생각|thought, idea|좋은 [생각]이에요!|That's a good idea!
걱정|worry|[걱정]하지 마세요.|Don't worry.
사랑|love|엄마, [사랑]해요.|I love you, Mum.
행복|happiness|가족이 제 [행복]이에요.|My family is my happiness.
희망|hope|아직 [희망]이 있어요.|There's still hope.
의견|opinion|다른 [의견] 있어요?|Does anyone have a different opinion?
관심|interest|저는 음악에 [관심]이 많아요.|I'm very interested in music.
용기|courage|[용기]를 내서 말했어요.|I plucked up the courage and spoke.
고민|something on your mind|요즘 [고민]이 있어요.|I have something on my mind these days.
성격|personality|그 친구는 [성격]이 좋아요.|That friend has a nice personality.
= How long and when
하루|one day|[하루]에 두 번 먹어요.|I take it twice a day.
이틀|two days|부산에 [이틀] 있었어요.|I was in Busan for two days.
사흘|three days|비가 [사흘] 동안 왔어요.|It rained for three days.
며칠|a few days, what date|[며칠] 전에 왔어요.|I came a few days ago.
일주일|one week|한국에 [일주일] 있을 거예요.|I'll be in Korea for a week.
한 달|one month|[한 달]에 한 번 만나요.|We meet once a month.
일 년|one year|한국어를 [일 년] 배웠어요.|I studied Korean for a year.
초|second (of time)|삼십 [초]만 기다려 주세요.|Please wait just thirty seconds.
정오|noon|회의는 [정오]에 끝나요.|The meeting ends at noon.
자정|midnight|지하철은 [자정]쯤 끊겨요.|The subway stops at about midnight.
평소|usual times|[평소]보다 사람이 많아요.|There are more people than usual.
최근|recently|[최근]에 이사했어요.|I moved recently.
`;
  const GROUPS = [], PACKS = [];
  for (const l of TEXT.trim().split('\n')) {
    if (l[0] === '#') GROUPS.push({ name: l.slice(2), from: PACKS.length, n: 0 });
    else if (l[0] === '=') { PACKS.push([l.slice(2), []]); GROUPS[GROUPS.length - 1].n++; }
    else { const [ko, en, ex, exEn, dic] = l.split('|'); PACKS[PACKS.length - 1][1].push([ko, en, ex, exEn, dic || (/해요$/.test(ko) ? ko.replace(/해요$/, '하다') : '')]); }
  }
  return { GROUPS, PACKS };
})();
if (typeof module !== 'undefined') module.exports = WORDS;

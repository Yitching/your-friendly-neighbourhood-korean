// Words for the pop-up dictionary beyond the word packs. Content only, no page code.
// nouns: word|meaning. verbs: dictionary form|해요 form|meaning (해요 form left out for 하다). whole: set phrases and words that never change.
// These win over the word packs, so a word with two meanings gets both here.
const DICTWORDS = (() => {
  const rows = t => t.trim().split('\n').map(r => r.split('|').map(x => x.trim()));
  const particles = rows(`
은|은/는|as for: marks what you are talking about
는|은/는|as for: marks what you are talking about
이|이/가|marks who or what does it, or is it
가|이/가|marks who or what does it, or is it
을|을/를|marks what the action is done to
를|을/를|marks what the action is done to
ㄴ|은/는, shortened|as for: marks what you are talking about
ㄹ|을/를, shortened|marks what the action is done to
에|에|in, on, at or to (a place or time)
에서|에서|at (where it happens), or from
서|에서, shortened|at (where it happens), or from
으로|(으)로|to, by, with or as
로|(으)로|to, by, with or as
하고|하고|and, with
와|와/과|and, with (more written)
과|와/과|and, with (more written)
랑|(이)랑|and, with (casual)
이랑|(이)랑|and, with (casual)
도|도|too, also
만|만|only
의|의|'s, of
부터|부터|from (a time), starting with
까지|까지|until, as far as
보다|보다|than
한테|한테|to (a person)
에게|에게|to (a person, more written)
께|께|to (a person, with respect)
께서|께서|marks who does it, with respect
한테서|한테서|from (a person)
에게서|에게서|from (a person, more written)
마다|마다|every, each
밖에|밖에|nothing but, only (with a negative)
처럼|처럼|like
같이|같이|like
나|(이)나|or, or as much as
이나|(이)나|or, or as much as
요|요|makes a short answer polite
이요|(이)요|makes a short answer polite
들|들|more than one (plural)
쯤|쯤|about, around
씩|씩|each, at a time
째|째|puts numbers in order: first, second
님|님|respectful title
라고|(이)라고|quoting: called, that it is
이라고|(이)라고|quoting: called, that it is
라면|(이)라면|if it is
이라면|(이)라면|if it is
때문에|때문에|because of
동안|동안|during, for
`);
  const nouns = rows(`
저|I, me (polite); that over there
제|my (polite); I (before 가)
내|my (casual); I (before 가)
네|yes; your (casual); four (before a counter)
나|I, me (casual)
너|you (casual)
우리|we, us, our
저희|we, us, our (humble)
이|this; two; tooth
그|that; he
이거|this, this thing
그거|that, that thing
저거|that thing over there
이것|this, this thing
그것|that, that thing
저것|that thing over there
이게|this (이것이, shortened)
그게|that (그것이, shortened)
저게|that over there (저것이, shortened)
이건|as for this (이것은, shortened)
그건|as for that (그것은, shortened)
저건|as for that over there (저것은, shortened)
이걸|this (이것을, shortened)
그걸|that (그것을, shortened)
거|thing (short for 것)
것|thing, or turns a verb into a thing: 먹는 것, eating
게|thing (것이, shortened)
걸|thing (것을, shortened)
건|thing (것은, shortened)
여기|here
거기|there
저기|over there; excuse me
이쪽|this way
그쪽|that way; there
저쪽|that way, over there
반대쪽|the opposite side
쪽|side, direction
어디|where
누구|who
누|who (before 가)
뭐|what
무엇|what (written)
언제|when
얼마|how much (money)
때|time, when
수|way, ability: -(으)ㄹ 수 있어요, can
줄|line, roll; -(으)ㄹ 줄 알아요, know how to
적|time, experience: -(으)ㄴ 적이 있어요, have done
지|since: -(으)ㄴ 지, how long it has been
데|place
전|before, ago
후|after, later
뒤|behind, after
앞|in front
옆|next to
위|on, above
아래|under, below
안|inside; not (before a verb)
밖|outside
중|in the middle of, among
시|o'clock; poem
분|minute; person (polite)
초|second (time)
년|year
월|month
일|day; one; work, matter
날|day
날마다|every day
달|moon; month
주|week
시간|time; hour
주말|weekend
일주일|one week
한 달|one month
반|half; class
번|times; number
번째|puts numbers in order: -th
첫|first
하루|one day, a day
며칠|a few days, how many days
다음|next
이번|this (time)
지난|last, past
지난번|last time
생일|birthday
세상|world
한국|Korea
한국어|the Korean language
한국말|the Korean language (spoken)
한글|the Korean alphabet
영어|the English language
일본|Japan
중국|China
미국|the United States
캐나다|Canada
싱가포르|Singapore
서울|Seoul
부산|Busan
제주도|Jeju Island
명동|Myeongdong, a shopping area in Seoul
홍대|Hongdae, a lively area in Seoul
홍대입구역|Hongik University Station
홍대역|Hongdae station
강남|Gangnam, an area in Seoul
한강|the Han River
경복궁|Gyeongbokgung Palace
서울역|Seoul Station
명동역|Myeongdong station
시청역|City Hall station
역|station
정거장|stop, station
호|room number, issue
열차|train
도|degree; also (after a noun)
원|won (Korean money)
플러스|plus: 원 플러스 원, buy one get one free
인분|portion
사람|person
씨|Mr, Ms (polite, after a name)
분들|people (polite)
민지|Minji (a name)
수지|Suji (a name)
미나|Mina (a name)
마이클|Michael (a name)
나비|Nabi, our cat; butterfly
토끼|rabbit
수달|otter
말|words, speech; horse
말씀|words, speech (respectful)
이야기|story, talk
얘기|story, talk (short for 이야기)
뜻|meaning
마음|mind, heart
기분|mood, feeling
생각|thought, idea
소식|news
사고|accident
문제|problem; question in a test
경찰|police
구급차|ambulance
불|fire, light
아메리카노|americano, black coffee
라떼|latte
아이스|iced
음료|drink
음식|food
물|water
우유|milk
차|tea; car
술|alcohol
컵|cup
얼음|ice
빵|bread
밥|rice; a meal
국|soup
고추장|chilli paste
참기름|sesame oil
야채|vegetables
채소|vegetables
오이|cucumber
새우|shrimp, prawn
땅콩|peanut
해산물|seafood
과자|snacks, crisps, biscuits
피자|pizza
치킨|fried chicken
치킨집|fried chicken shop
프라이드|plain fried (chicken)
양념|sauce; sweet and spicy (chicken)
삼각김밥|triangle gimbap
셀프|self-service
앱|app
계좌|bank account
이체|bank transfer
기계|machine
충전기|charger
충전|charging, topping up
핸드폰|mobile phone
노트북|laptop
스킨케어|skincare
제품|product
피부|skin
선크림|sun cream
테스터|tester, sample
샴푸|shampoo, hair wash
앞머리|fringe, bangs
처방전|prescription
식후|after meals
환급|refund (of tax)
용돈|pocket money
가사|lyrics
곡|song (counting songs)
케이팝|K-pop
창가|by the window
옆집|next door
화장실|toilet
가방|bag
책|book
책상|desk
영업|business, being open
휴무|closed for the day
매표소|ticket office
어머니|mother
아버지|father
아빠|dad
배|belly; pear; boat
눈|eye; snow
비|rain
밤|night; chestnut
다리|leg; bridge
머리|head; hair
년생|born in the year
정도|about, degree
투어|tour
빵집|bakery
길|road, way
고추|chilli
소설|novel
하나|one
둘|two
셋|three
넷|four
한|one (before a counter); about
두|two (before a counter)
세|three (before a counter)
다섯|five
여섯|six
일곱|seven
여덟|eight
아홉|nine
열|ten; fever
스물|twenty
스무|twenty (before a counter)
서른|thirty
마흔|forty
쉰|fifty
영|zero
삼|three
사|four
오|five
육|six
칠|seven
팔|eight; arm
구|nine
십|ten
백|hundred
천|thousand
만|ten thousand; only (after a noun)
시월|October
유월|June
칠월|July
십 분|ten minutes
개월|months
가지|kinds, sorts; aubergine
다|all
커피|coffee
카드|card
카페|café
고장|breakdown, out of order
맛|taste, flavour
키|height; key
색|colour
색깔|colour
검은색|black
짜증|annoyance
건물|building
팀|team
때문|because of: -기 때문에
동안|during, for
벌|pair, set (counting clothes); bee
상자|box
이용|use
영화표|film ticket
극장|cinema, theatre
어린이|child
민수|Minsu (a name)
지수|Jisu (a name)
민호|Minho (a name)
한옥마을|hanok village, old Korean houses
한옥|traditional Korean house
마을|village
중심|centre, main point
빈칸|blank, gap
내용|content, what it says
순서|order
글|piece of writing
문장|sentence
곳|place
지갑|wallet
낚싯대|fishing rod
휴게소|rest stop on a motorway
인형|doll, soft toy
상품|product
고객|customer
버튼|button
의견|opinion
역사|history
문화|culture
날|day
그날|that day
그때|then, at that time
이때|this time
어젯밤|last night
크리스마스|Christmas
설날|Lunar New Year
추석|Chuseok, the autumn harvest holiday
떡|rice cake
전화|phone call
대구|Daegu, a city
인천|Incheon, a city
도시|city
시골|countryside
외국어|foreign language
일본어|the Japanese language
중국어|the Chinese language
영화관|cinema
호텔|hotel
박물관|museum
기름|oil
칼|knife
그릇|bowl
병|bottle; illness
약국|pharmacy
이름|name
나라|country
사랑|love
행복|happiness
걱정|worry
도움|help
부탁|favour, request
처음|the first time, the beginning
마지막|the last
다른|other, different
모든|every, all
여러|several
새|new; bird
옛|old, former
초코라떼|chocolate latte
디카페인|decaf
두유|soy milk
오트|oat
빨대|straw
캐리어|carrier for cups; suitcase
남산|Namsan, the hill in the middle of Seoul
인출기|cash machine
소고기|beef
돼지고기|pork
국물|broth, soup
면|noodles
흰색|white
핫초코|hot chocolate
배터리|battery
왕|king
기차역|train station
까미|Kkami, a name for a black cat
보리|barley; Bori, a cat's name
호두|walnut; Hodu, a cat's name
콩이|Kongi, a cat's name
커피숍|coffee shop
부산행|bound for Busan
아르바이트|part-time job
이틀|two days
밑|under, bottom
한마디|one word, a short remark
직접|directly, yourself
여러분|everyone (speaking to a group)
이상|or more
계산대|checkout, till
요일|day of the week
날짜|date
수미|Sumi, a name
제니|Jenny, a name
댁|home (respectful)
자막|subtitles
대화|conversation
주민|resident
불편|inconvenience, discomfort
그분|that person (respectful)
인도|pavement; India
벌레|insect
공|ball; zero, in phone numbers
안내원|guide (person)
로봇|robot
통로|aisle, passage
센터|centre
프라이팬|frying pan
통화|phone call
영상|video
대학로|Daehangno, a theatre district in Seoul
오월|May
일월|January
이월|February
삼월|March
사월|April
칠월|July
팔월|August
구월|September
십일월|November
십이월|December
박|night: counts nights away
삼박|three nights
사일|four days
오래|for a long time
안내문|notice, information sign
벨|bell, buzzer
최고|the best
입맛|taste, appetite
파스타|pasta
펭귄|penguin
캔|can, tin
종일|all day (하루 종일)
방송|broadcast, TV show
팝콘|popcorn
맛집|a place known for good food
진돗개|Jindo dog, a Korean breed
진도|Jindo (name)
공항철도|airport railway, AREX
덕분|thanks to: 덕분에
공일공|010, the start of a mobile number
일이삼사|1234
오육칠팔|5678
오일|the fifth (of the month)
복|good fortune
쿠키|cookie
서비스|a free extra from the shop; also service
초코|chocolate (flavour)
성함|name (respectful)
도장|stamp
트렁크|boot, trunk of a car
포인트|points (on a loyalty card)
계란말이|rolled omelette
호떡|hotteok, a sweet filled pancake
`);
  const verbs = rows(`
이다|이에요|to be: am, is, are
아니다|아니에요|not be
마시다|마셔요|drink
있다|있어요|exist, have, be somewhere
없다|없어요|not exist, not have
계시다|계세요|be, stay (respectful)
하다|해요|do
되다|돼요|become, be all right, work
가다|가요|go
오다|와요|come
보다|봐요|see, watch; after another verb: try
주다|줘요|give; after another verb: do it for someone
드리다|드려요|give (respectful); do it for someone
받다|받아요|receive
사다|사요|buy
팔리다|팔려요|be sold
먹다|먹어요|eat
드시다|드세요|eat, drink (respectful)
자다|자요|sleep
주무시다|주무세요|sleep (respectful)
일어나다|일어나요|get up
쉬다|쉬어요|rest
읽다|읽어요|read
쓰다|써요|write; use; wear (a hat); bitter
듣다|들어요|listen, hear
들다|들어요|hold, carry; with 마음에: like it
만나다|만나요|meet
기다리다|기다려요|wait
걷다|걸어요|walk
걸리다|걸려요|take (time); catch (a cold)
찍다|찍어요|take (a photo)
부르다|불러요|sing, call; full (belly)
배부르다|배불러요|be full
고르다|골라요|choose
모르다|몰라요|not know
자르다|잘라요|cut
다르다|달라요|different
빠르다|빨라요|fast
말하다||speak, say
말씀하다||say (respectful)
주문하다||order
포장하다||wrap, take away
계산하다||pay
적립하다||collect points
예약하다||book, reserve
충전하다||charge, top up
환불하다||refund
교환하다||exchange
환전하다||change money
환영하다||welcome
이용하다||use
테스트하다||test, try
유턴하다||make a U-turn
운전하다||drive
주차하다||park
등산하다||go hiking
산책하다||go for a walk
청소하다||clean
빨래하다||do laundry
요리하다||cook
출근하다||go to work
퇴근하다||leave work
일하다||work
공부하다||study
운동하다||exercise
수영하다||swim
노래하다||sing
전화하다||phone
연락하다||get in touch
인사하다||greet
데이트하다||go on a date
쇼핑하다||go shopping
여행하다||travel
선물하다||give as a present
이사하다||move house
취직하다||get a job
졸업하다||graduate
입원하다||go into hospital
야근하다||work late
공연하다||perform
반말하다||speak casually
얘기하다||talk, chat
구하다||look for, get
취하다||be drunk
좋아하다||like
싫어하다||dislike
사랑하다||love
걱정하다||worry
조심하다||be careful
잘하다||do well, be good at
못하다||not be able to, be bad at
않다|않아요|not (after -지)
말다|말아요|don't (after -지); 말고: not that, but
싶다|싶어요|want to (after -고)
죄송하다||be sorry
미안하다||be sorry
감사하다||be thankful
고맙다|고마워요|be thankful
아쉽다|아쉬워요|be a shame, be disappointing
반갑다|반가워요|nice to meet you, glad
안녕하다||be well: hello
실례하다||excuse me
축하하다||congratulate
괜찮다|괜찮아요|be all right, fine
좋다|좋아요|good
싫다|싫어요|not like, hate
크다|커요|big
작다|작아요|small
나쁘다|나빠요|bad
많다|많아요|many, a lot
춥다|추워요|cold (weather)
덥다|더워요|hot (weather)
차갑다|차가워요|cold to touch
뜨겁다|뜨거워요|hot to touch
맵다|매워요|spicy
맛있다|맛있어요|tasty
맛없다|맛없어요|not tasty
재미있다|재미있어요|fun, interesting
멋있다|멋있어요|cool, good-looking
가깝다|가까워요|near
멀다|멀어요|far
쉽다|쉬워요|easy
어렵다|어려워요|difficult
깨끗하다||clean
비싸다|비싸요|expensive
싸다|싸요|cheap; wrap
예쁘다|예뻐요|pretty
바쁘다|바빠요|busy
아프다|아파요|hurt, be ill
고프다|고파요|hungry (belly)
배고프다|배고파요|hungry
목마르다|목말라요|thirsty
행복하다||happy
슬프다|슬퍼요|sad
피곤하다||tired
졸리다|졸려요|sleepy
심심하다||bored
무섭다|무서워요|scary, be scared
긴장되다|긴장돼요|be nervous
놀라다|놀라요|be surprised
화나다|화나요|be angry
나다|나요|come up, happen: 열이 나다, have a fever
느끼다|느껴요|feel
어떻다|어때요|how is it
그렇다|그래요|be so, like that
이렇다|이래요|be like this
빨갛다|빨개요|red
파랗다|파래요|blue
노랗다|노래요|yellow
하얗다|하얘요|white
까맣다|까매요|black
대단하다||amazing, impressive
편하다||comfortable
편리하다||convenient
촉촉하다||moist
강하다||strong
다행이다|다행이에요|what a relief
열리다|열려요|open (by itself)
가져오다|가져와요|bring
가져가다|가져가요|take away
다녀오다|다녀와요|go and come back
들어오다|들어와요|come in
올라오다|올라와요|come up
돌아오다|돌아와요|come back
나오다|나와요|come out
떠나다|떠나요|leave
지내다|지내요|spend time, get along
지나치다|지나쳐요|go past, miss
들르다|들러요|stop by
세우다|세워요|stop (a car)
데우다|데워요|warm up
올리다|올려요|put on, raise
벌리다|벌려요|open wide
떨어지다|떨어져요|fall; run out
웃다|웃어요|laugh, smile
울다|울어요|cry
불다|불어요|blow
떠오르다|떠올라요|rise, come to mind
뜨다|떠요|rise, float
빼다|빼요|leave out, take out
맡기다|맡겨요|leave with someone
돌려받다|돌려받아요|get back
알리다|알려요|let someone know: 알려 주다, tell
보이다|보여요|be seen, look; show: 보여 주다
들리다|들려요|be heard
막히다|막혀요|be blocked
늦다|늦어요|late
찾아보다|찾아봐요|look up, look for
해보다|해봐요|try doing
걸어오다|걸어와요|come on foot
부치다|부쳐요|post, send
물러나다|물러나요|step back
뵙다|봬요|see, meet (humble)
놓다|놓아요|put down; 말을 놓다: speak casually
피우다|피워요|smoke
버리다|버려요|throw away
만지다|만져요|touch
치다|쳐요|hit; play (tennis, piano)
추다|춰요|dance
그리다|그려요|draw
끝내다|끝내요|finish
늘다|늘어요|increase, improve
남다|남아요|be left over
졸다|졸아요|doze
밀다|밀어요|push
당기다|당겨요|pull
깎다|깎아요|cut (a price), peel
떼다|떼요|take off
묻다|물어요|ask
믿다|믿어요|believe
죽다|죽어요|die
키우다|키워요|raise (a pet, a child)
깨다|깨요|wake up; break
깨우다|깨워요|wake someone
쓰이다|쓰여요|be used, be written
달리다|달려요|run
날다|날아요|fly
타다|타요|ride, get on; burn
빌리다|빌려요|borrow, rent
빌려주다|빌려줘요|lend
잘되다|잘돼요|go well
안되다|안돼요|not work out
똑같다|똑같아요|exactly the same
힘내다|힘내요|cheer up
들어보다|들어봐요|have a listen; have heard of
빌려드리다|빌려드려요|lend (humble)
잃다|잃어요|lose
돕다|도와요|help
용감하다|용감해요|brave
참다|참아요|hold back, resist
고생하다|고생해요|have a hard time, work hard
풀리다|풀려요|come loose, ease (stress)
응원하다|응원해요|cheer for, support
챙기다|챙겨요|take care of, make sure to have
도와드리다|도와드려요|help (humble)
도와주다|도와줘요|help
개다|개요|clear up (weather)
짓다|지어요|build, make
놀다|놀아요|play, hang out
살다|살아요|live
알다|알아요|know
만들다|만들어요|make
팔다|팔아요|sell
열다|열어요|open
닫다|닫아요|close
입다|입어요|wear, put on
신다|신어요|put on (shoes)
벗다|벗어요|take off
앉다|앉아요|sit
서다|서요|stand, stop
배우다|배워요|learn
가르치다|가르쳐요|teach
시작하다||start
끝나다|끝나요|end
시키다|시켜요|order (food)
길다|길어요|long
짧다|짧아요|short
높다|높아요|high
낮다|낮아요|low
같다|같아요|same, seem
필요하다||need
중요하다||important
친절하다||kind
유명하다||famous
따뜻하다||warm
시원하다||cool, refreshing
생각하다||think
시작되다|시작돼요|start (by itself)
이어지다|이어져요|continue, follow on
대하다||with 에: about (대해, 대한)
위하다||with 을/를: for the sake of (위해서)
알맞다|알맞아요|right, suitable
나열하다||line up, list
가져다주다|가져다줘요|bring to someone
도와주시다|도와주세요|help (respectful)
잠들다|잠들어요|fall asleep
싣다|실어요|load, put in (luggage)
담다|담아요|put in (a cup, a bag)
쏟다|쏟아요|spill
마르다|말라요|be dry; 목이 마르다, be thirsty
깊다|깊어요|be deep
정리하다|정리해요|tidy up
고치다|고쳐요|repair, fix
옮기다|옮겨요|move something
떨어뜨리다|떨어뜨려요|drop
깨지다|깨져요|break, smash
찢어지다|찢어져요|tear
놓치다|놓쳐요|miss (a bus or train), let slip
실수하다|실수해요|make a mistake
젖다|젖어요|get wet
꺼지다|꺼져요|go off, go out
끊기다|끊겨요|get cut off
미끄러지다|미끄러져요|slip
헤어지다|헤어져요|part, break up
태어나다|태어나요|be born
생기다|생겨요|appear, come into being
포함되다|포함돼요|be included
신고하다|신고해요|report (to the police)
바르다|발라요|spread, put on (cream)
복사하다|복사해요|photocopy
검색하다|검색해요|search (online)
비다|비어요|be empty
끼다|껴요|wear (gloves, rings)
급하다|급해요|be urgent, be in a hurry
틀다|틀어요|turn on (a tap, music, air conditioning)
굽다|구워요|grill, bake
`).map(([w, yo, en]) => [w, yo || w.slice(0, -2) + '해요', en]);
  const whole = rows(`
안녕하세요|hello
안녕히|in peace: 안녕히 가세요, goodbye
안녕|hi, bye (casual)
어서|quickly: 어서 오세요, welcome
네|yes; four (before a counter); your (casual)
아니요|no
아니|no (casual); not
응|yeah (casual)
음|hmm
아|ah
어|uh, oh
오|oh; five
와|wow; and (after a noun)
하하|haha
아이고|oh dear
아이|child; oh, come on
여보세요|hello (on the phone)
화이팅|you can do it!
잠깐만|just a moment
잠깐만요|just a moment
잠시만|just a moment
잠시|a moment
잠깐|a moment
저기요|excuse me
여기요|excuse me (to staff); here you go
안|not (before a verb); inside
못|can't (before a verb)
좀|a bit; softens a request
다|all, completely
또|again, also
꼭|surely, be sure to
그냥|just
바로|right away; right (there)
별로|not really (with a negative)
금방|in a moment, just now
쭉|straight on
한번|once; give it a try
다시|again
이제|now
이따|a bit later
이따가|a bit later
근데|by the way, but (short for 그런데)
그럼|then, in that case
그래|OK, yeah (casual)
진짜|really
겁니다|will, going to (거예요, formal)
이제는|now, these days
순서대로|in order
정말|really
조심히|carefully, safely
편히|comfortably
맛있게|deliciously: 맛있게 드세요, enjoy your meal
재미있게|having fun
크게|loudly, big
일찍|early
새로|newly
이렇게|like this
그렇게|like that
어떻게|how
왜|why
아무|any: 아무 데나, anywhere
이런|this kind of
그런|that kind of
저런|that kind of (over there)
어떤|what kind of, which
무슨|what kind of
어느|which
몇|how many, some
매우|very
가장|most
함께|together
먼저|first
천천히|slowly
제|my (polite); I (before 가)
제가|I (저 + 가)
내가|I, casual (나 + 가)
네가|you, casual (너 + 가)
누가|who (누구 + 가)
저한테|to me
뭘|what (무엇을, shortened)
뭔가|something
여기서|here, from here (short for 여기에서)
거기서|there, from there (short for 거기에서)
저기서|over there (short for 저기에서)
어디서|where, from where (short for 어디에서)
혹시|by any chance
역시|as expected
거의|almost
서로|each other
스스로|by oneself
매달|every month
밤늦게|late at night
조용히|quietly
반갑습니다|nice to meet you
어서 오세요|welcome
안녕히 가세요|goodbye (to someone leaving)
안녕히 계세요|goodbye (when you leave)
잘 자요|good night
잘 먹겠습니다|said before a meal
잘 먹었습니다|said after a meal
맛있게 드세요|enjoy your meal
천천히 말해 주세요|please speak slowly
원 플러스 원|buy one, get one free
말 놓을까요|shall we speak casually?
그렇구나|ah, I see (casual)
그렇군요|ah, I see
참|really, truly
에이|oh come on (friendly)
우와|wow
푹|deeply (rest or sleep)
없이는|without
보|steps: 만 보, ten thousand steps
최고죠|is the best, isn't it
최고예요|is the best
입맛이시네요|you have the taste of (respectful)
펭귄이라서|because I'm a penguin
진돗개라서|because I'm a Jindo dog
고양이니까요|because I'm a cat, you see
팝콘이죠|it has to be popcorn
`);
  // Word pack verbs that are shown in the past there, or with another word.
  const yo = { 넘어지다: '넘어져요', 남기다: '남겨요', 잃어버리다: '잃어버려요', 잊어버리다: '잊어버려요', 늦다: '늦어요', 틀리다: '틀려요', 그만두다: '그만둬요', 다치다: '다쳐요', 낫다: '나아요', 부러지다: '부러져요', 붓다: '부어요', 이기다: '이겨요', 지다: '져요', 오래되다: '오래돼요' };
  return { particles, nouns, verbs, whole, yo };
})();
if (typeof module !== 'undefined') module.exports = DICTWORDS;

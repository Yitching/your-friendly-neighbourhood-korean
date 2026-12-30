# Your friendly neighbourhood Korean

Learn Korean by using it. You move through a small Korean neighbourhood and get things done by talking to the locals. So far you can order at Rabbit's café, take a ride in Tiger's taxi, shop at Penguin's convenience store, eat at Grandma Bear's restaurant, ask Jindo for directions and make friends with Nabi by the river. After the first visit the goal and the surprise change every time, and you can describe what you want ("beef that isn't spicy", "no onions").

**Open the app:** https://your-friendly-neighbourhood-korean.vercel.app

To install it, use Chrome or Edge and choose "Install Dongne on this device". On an iPhone, open it in Safari and use Share, then Add to Home Screen.

## Finding your way
- **Learn:** one path from the basics to six conversations, with the next lesson at the top
- **Practice:** review and games
- **Look up:** dictionary, phrasebook, grammar guide, printable sheet and manners

Speed, pronunciation, voice, trip date and backup are under Settings.

## How a conversation lesson works
1. **Listen** to someone else do it.
2. **Phrases:** learn a few phrases and what each piece means.
3. **Build** your own sentences from the grammar.
4. **Quiz:** understand the questions by ear.
5. **Talk:** have the conversation by speaking, typing or tapping. Something will go wrong.
6. **Recap:** see what worked and a more natural way to say it.

**Review** mixes sentences from every place and brings each one back after 1, 3, 7, 14 and then 30 days. Anything you miss comes back the next day.

## New to Korean?
The home page shows your next step and opens only the part you are on. Tap any other part to unfold it.

Choose "I'm new to Korean" on the first screen. **First steps** has ten short lessons, from hello to everyday verbs. Each ends with two things to say out loud, one after the voice and one from memory, and the **Sounds** button writes any Korean the way it's pronounced, in English letters.

**Numbers and dates** has ten more: both sets of numbers, prices, counting, ages, the time, days, months, dates and making a booking. If you use the wrong set, it tells you why. **Catch numbers** is the listening game for prices, times and dates.

## Also in the app
- **TOPIK Levels 1 and 2:** fifteen units (six, then nine) that teach the grammar the six places don't, each built around a real situation: words, four patterns, a scene, speaking from memory, an optional role-play with Nabi, and TOPIK-style questions. A syllabus map shows what is learned and what is left.
- **Word packs:** 1,116 words in 93 packs, by theme. The 66 newer packs give every word an example sentence. Words you have played come back in Review
- **Short scenes:** 35 more situations, such as a market, hotel, doctor, hair salon and skincare shop. Listen, then play a part.
- **Real life mode:** any conversation again at real speed, with no text or hints
- **Read Hangul:** six lessons, from first letters to street signs
- **Numbers, Fast ears, Echo:** listening games, and recording yourself to compare (recordings are never uploaded or saved)
- **Particles:** six rounds on 은/는, 이/가, 을/를, 에/에서 and common mistakes, with the reason after every answer and a round to say them out loud
- **Mini TOPIK I test:** 15 listening and 20 reading questions, half the paper test, with a clock, a score out of 200, a rough level and an explanation for every question
- **Dictionary:** tap a Korean word to see its meaning and what each ending does. Press and hold a word on a button, or highlight a few words. Also has a search page and saved words, and works offline
- **Phrasebook:** search, play, save, or show a phrase in large type. Includes urgent phrases.
- **[Grammar sheet](https://your-friendly-neighbourhood-korean.vercel.app/grammar.html):** a printable page of every pattern, the particles people mix up and common mistakes
- **Grammar guide, Local manners, Backup** and a daily plan with a trip countdown

**Speak Korean well?** Please go through [the checking page](https://your-friendly-neighbourhood-korean.vercel.app/check.html) and tell us what sounds wrong.

TOPIK I guides the grammar. The Level 1 map follows a [published list of 45 points](https://koreanpath.com/grammar/topik-1/), plus "going to", which other lists include. Published Level 2 lists differ, so that map holds 44 patterns they usually place there, compared with the [Korea TOPIK Center list](https://www.ktc-center.com/grammar). It is not an official list. The TOPIK-style questions are our own, not from past papers. The Korean has not been reviewed by a native speaker yet.

## Working on it
- `src/page.html`: the page, its artwork and styles
- `src/scenes.js`: the lesson content for each place
- `src/logic.js`, `src/taxi.js`, `src/store.js`, `src/restaurant.js`, `src/street.js`, `src/river.js`: how each character understands you
- `src/describe.js`: describing what you want at the café, in the taxi and in the store
- `src/twists.js`: the extra surprises and changing goals for the six places
- `src/review.js`: which sentences come back for review, and when
- `src/course.js`, `src/lessons.js`: first steps, word packs and short scenes
- `src/numbers.js`: the number lessons, and the check that reads numbers in either set or in digits
- `src/stepsay.js`: checks what was said at the end of a First steps lesson
- `src/words.js`: the themed word packs
- `src/mock.js`, `src/mock-view.js`: the two mock tests (questions and scoring, screens)
- `src/dict.js`, `src/dict-words.js`, `src/dict-view.js`: the pop-up dictionary (word finding, extra words, screens)
- `src/path.js`, `src/path2.js`, `src/path-view.js`: the TOPIK units and the syllabus map
- `src/particles.js`: the particle game
- `src/guess.js`, `src/guess-art.js`, `src/guess-view.js`: the Describe it game (clues, pictures, screens)
- `src/longer.js`: the Longer answers game
- `src/nabi.js`, `src/nabi-view.js`: free chat with Nabi, a trial. Claude plays Nabi in the artifact and Gemini on the website
- `src/roles.js`: the parts Nabi plays when you act out a short scene
- `api/nabi.js`: the website's side of that chat. It stays hidden until `GEMINI_API_KEY` and `NABI_CODE` are set in Vercel. On Gemini's free plan it is closed to the EEA, Switzerland and the UK, as Google's terms ask
- `src/fix.js`: understanding spelling slips and typed sounds
- `src/roman.js`: writes Korean the way it sounds
- `src/extras.js`, `src/extras-data.js`: the home screen, games, phrasebook and backup
- `src/sheet.js`: the printable grammar sheet. After changing it or a pattern, build, run `node print.js` to remake the PDF, then build again.
- `src/check.html`: the page for checking the Korean
- `src/lines.js`: lists every line that needs audio
- `voice/`: makes the Korean audio
- `docs/`: the built app that Vercel serves (set in `vercel.json`). Don't edit `docs/index.html` or `docs/sw.js` by hand.

No packages to install. Check and build with Node:

```bash
node src/logic.test.js && node build.js
```

## Good to know
- Progress is saved in the browser on that device. It doesn't sync between devices, but Backup gives you a code to move it, and clearing the site's data removes it.
- Lessons and audio work offline after the first visit. Speaking uses the browser's speech recognition, which usually needs the internet and works best in Chrome.
- The Korean voice is computer-generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) by Supertone. The voice model has its own licence (OpenRAIL-M), so read it before selling the app.

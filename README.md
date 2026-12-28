# Your friendly neighbourhood Korean

Learn Korean by using it. You move through a small Korean neighbourhood and get things done by talking to the locals. So far you can order at Rabbit's café, take a ride in Tiger's taxi and shop at Penguin's convenience store.

**Open the app:** https://your-friendly-neighbourhood-korean.vercel.app

To install it, use Chrome or Edge and choose "Install Dongne on this device". On an iPhone, open it in Safari and use Share, then Add to Home Screen.

## How a mission works
1. **Listen** to someone else do it.
2. **Tools:** learn a few phrases and what each piece means.
3. **Build** your own sentences from the grammar.
4. **Catch it:** understand the questions by ear.
5. **Do it:** have the conversation by speaking, typing or tapping. Something will go wrong.
6. **Replay:** see what worked and a more natural way to say it.

TOPIK I guides which grammar comes next. The current order is a first draft and has not been checked against an official list. The Korean has not been reviewed by a native speaker yet.

## Working on it
- `src/page.html`: the page, its artwork and styles
- `src/scenes.js`: the lesson content for each place
- `src/logic.js`, `src/taxi.js`, `src/store.js`: how Rabbit, Tiger and Penguin understand you
- `src/lines.js`: lists every line that needs audio
- `voice/`: makes the Korean audio
- `docs/`: the built app that Vercel serves (set in `vercel.json`). Don't edit `docs/index.html` or `docs/sw.js` by hand.

No packages to install. Check and build with Node:

```bash
node src/logic.test.js && node build.js
```

## Good to know
- Progress is saved in the browser on that device. It doesn't sync between devices, and clearing the site's data removes it.
- Lessons and audio work offline after the first visit. Speaking uses the browser's speech recognition, which usually needs the internet and works best in Chrome.
- The Korean voice is computer-generated with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) by Supertone. The voice model has its own licence (OpenRAIL-M), so read it before selling the app.

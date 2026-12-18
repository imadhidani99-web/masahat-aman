# Roadmap

Work list for the `redesign` branch. Take the first unchecked item, finish it, test it, tick it, add a line to the log, push.
This file is public: never write real names, phone numbers, emails or family data here.

## Items

How to test without a server: the work folder outside the repository has `bundle.ps1`, which packs the app into one HTML file that the built-in browser can open (storage in memory, small pictures, under 2 MB), and `test-kit.js` with helpers.

### A. Games
- [x] A1. Research: search GitHub for open-source mini-games and social-emotional learning games in plain JS/HTML/CSS that suit a parent and a teenager. List 8 to 12 candidates in `docs/GAMES.md` with link, licence, what it teaches, and whether to adapt the idea or reuse the code. Choose the best 5.
- [x] A2. Build new game 1 from that list, in the living style, in Arabic, French and English, and add it to the path.
- [x] A3. Build new game 2 (a two-player one that parent and teen play on one phone).
- [x] A4. Build new game 3 (short, physical or drawing based, with touch and motion).
- [x] A5. Build new games 4 and 5.
- [x] A6. Join the games into one journey: chapters on the path, a story thread, rewards that unlock characters or sky colours. Every game stays open to play at any time.
- [x] A7. Raise the nine existing games to the same level: motion, sound-free feedback, varied questions, better endings.

### B. Phone
- [ ] B1. Installable app that works offline (manifest, service worker with a clear update path, icons).
  - Done on 18 December: `manifest.webmanifest`, icons 192, 512 and maskable 512, linked from index.html. Left: the service worker. A draft (network first for every file, saved copy only offline, raise VERSION to drop old copies, a short "updated" toast) waits outside the repository in the work folder `pwa/sw.js` with its registration lines in `pwa/index.html`. Do not push it before it is tested on a real server: the preview server still needs a person to allow it (see Needs the owner). `.gitignore` blocks `*.json`, so the manifest keeps the `.webmanifest` name.
- [x] B2. Lighter effects on slow phones: measure frame rate, then reduce the orb resolution and the sky motion by itself. Add an on/off choice in Settings.
- [x] B3. Accessibility: contrast, touch targets, keyboard, screen reader labels, reduced motion, large text.

### C. Parent and teen
- [x] C1. Year sky: a living picture of the year made of the mood colours.
- [x] C2. Monthly story: an animated summary built only from what was logged.
- [x] C3. Richer teen space: daily mood with the orb, private notes that stay private, small wins.
- [x] C4. More situations, ready phrases and challenges, in the three languages, respectful and practical.

### D. Specialist space
- [x] D1. Progress chart for each case over time, and a board of cases that need follow-up.
- [x] D2. Bring in the parent's report by paste or file, shown clearly, nothing sent anywhere.
- [x] D3. Check the printed report with the new style.

### E. Quality
- [x] E1. Play every game to its end in the three languages and fix what breaks.
- [x] E2. Full visual pass: phone 375 px, tablet, desktop, dark and light.
- [x] E3. Clean the code: merge style rules that override each other, remove what is unused.
- [x] E4. Research again on GitHub for strong open-source interfaces, write 5 new ideas below, then build the best ones.

## New ideas

(Add ideas found while working. Build them after the items above.)

E4 research, 18 December (GitHub, ideas only unless the licence is named):
- [x] I1. Theme change that opens as a circle from the finger, with the browser view transition (idea from rudrodip/theme-toggle-effect, no licence file: idea only, own code). Still for reduced motion and calm mode.
- [ ] I2. Question packs for the talk cards (idea from SonghaiFan/frankie-cards, MIT): packs by theme (school, friends, future, fun), the parent picks one, the deck remembers what was seen.
- [ ] I3. "In their shoes": one-minute stories told by a teenager, the parent guesses the feeling behind it, then reads what the teen in the story says (idea from marvus-creator/InTheirShoes, no licence: idea only).
- [ ] I4. Memory orbs: a good moment can be kept as a small glowing orb in a shelf on the profile, tap to replay the day (idea from tinapaaay/feelings-tracker, no licence: idea only).
- [ ] I5. Year in pixels as a second year view, a plain grid of 12 rows, for parents who prefer a calm table to the sky (idea from kinduff/year-in-pixels, MIT).

## Needs the owner

(Questions and decisions only the owner can take. Do not wait for an answer: move to the next item.)

- Starting the preview server needs a click on Allow, and nobody is there during a scheduled run. Open a session once, let it start the `masahat` server and choose to always allow it. Then B1 (offline) can be built and tested, and real saving can be checked.
- The new sentences about feelings and lying were written without a professional. Can the specialist read them?
- The teen's private notebook is left out of the backup file, so it is lost if the family moves to a new phone. This keeps it private from anyone who opens the file. Keep it so, or add it to the backup?
- Anyone who opens the teen space on the phone can read the private notebook (the screen says so). Should the teen get an optional code of their own for the notebook?

## Log

(Newest first: date and time, item, what changed, what was tested, what was not.)

- 2026-12-18 (run 3), E4: searched GitHub again, five ideas under New ideas (I1 to I5). Built I1: changing the theme in Settings now opens the new colours as a circle from the tapped button (LIVE.reveal in js/living.js, rules after ::view-transition in css/living.css). Tested in the packed page at 1024 px with real clicks: the circle goes from the button to the far corner in 0.7 s, dark to light and back, the helper class is removed after, calm mode changes at once with no transition, no console errors. Not tested: a real phone, Safari (no view transitions: it changes at once), 375 px.
- 2026-12-18 (run 3), E3: removed 53 dead CSS rules (the old feed: stories, rings, post actions, carousel, prompt; plus .glass, .hh, .sp-bar and others no code uses), 66 rules that a later rule with the same selector fully replaces (kept where the later value uses color-mix, as a fallback for older phones), 11 unused text keys, MOOD_IC and openOwnStory. Tested: the old and new packed pages side by side in two frames, every element's computed style compared in dark and light: the five tabs at 375 and 1280 px, all 14 games (quiz games with the same random seed), settings, hard moment, search, composer, plans, year sky, and the specialist home and case form; no difference except moments caught mid-transition or a different random question. Not tested: the month story and teen space in the side-by-side check, print styles.
- 2026-12-18 (run 3), B1 part: added manifest.webmanifest (Arabic name, right to left, dark colours, standalone) and three icons, linked from index.html. Tested: the manifest parses and every icon path exists; icons looked at. Not tested: installing on a phone, offline use; the service worker is still not in the repository because the preview server could not start again (needs a person's approval).
- 2026-12-18 11:22, E2: visual pass in the packed page with 250 invented days, Arabic: a script measured the page width on home, calendar, games and profile at 375 px (dark and light), 768 px (light) and 1280 px (dark and light); nothing wider than the screen (only the rows that scroll sideways on purpose). Looked at screenshots: home 375 px dark, games 768 px light, year sky 1280 px dark, profile 1280 px light; the new monthly story, teen space and specialist pages were looked at earlier in this run. Nothing needed fixing. Not tested: a real phone or tablet, large text, French and English at 768 px.
- 2026-12-18 11:20, E1: played the 14 games with a script in the packed page at 375 px, in French, English and Arabic (dark): each one was answered, drawn or tapped through to its end screen; talk (an open deck that rewards after 5 cards) and the star chart (a weekly tracker) have no end screen and ran in French only. At every step the script checked for script errors, Arabic text left in French or English screens, raw text keys and sideways overflow: none found, so no code changed. Not tested: real fingers, light mode and 1280 px for the games, talk and chart in Arabic and English.
- 2026-12-18 11:06, D2 D3: each case has a "parent reports" card: paste the weekly text or open a .txt file on this computer (nothing is sent). The text from the parent app is read in Arabic, French or English and shown as a card: a ring of days logged out of 7, a bar of moods, the situations with the reactions and good moments, plans, teen check-ins, the parent's reflection, and the original text behind a tap; text that is not recognised is shown as it is; the same report is not saved twice. The printed report now has a coloured title line, the measure chart, the measures, the progress and one line per parent week (days and moods); judgements are still never printed. Tested in the packed specialist page: an Arabic report, a short French one, plain text and a repeated paste at 375 px dark; the print layout shown on screen at 800 px with the print rules, a judgement note left out. Not tested: a real print or PDF, opening a real .txt file.
- 2026-12-18 11:04, D1: in the specialist space each case keeps its measures by date (goal.hist; an older single "now" value becomes one measure dated the day it is first opened). The case shows a line chart from "before" through each measure, with the target as a dashed line and the progress towards it; time runs from right to left. A "next follow-up" date was added. The case list starts with a follow-up board in four groups: urgent (risk, or risk not reported to the head), follow-up due or passed, this week, needs attention (no news for 14 days, or the measure moving away from the target); each card has a small line. The printed report now lists the measures and the progress. Tested in the packed specialist page with four invented cases made through the forms: board groups, chart, progress, measures list at 375 px dark and 1280 px light, no overflow, no console errors. Not tested: the 14-day group (needs older data), import of an older backup file.
- 2026-12-18 11:01, C3: the teen space has three parts. Today: the orb at the top takes the colour of the chosen mood; the check-in works as before, the days-in-a-row count is replaced by a plain total. My notes: a private notebook (TEEN.notes) that no parent screen, report, month story or backup file reads, with an honest note that it stays on this phone; delete asks twice. My wins: small wins fall into a glowing jar, six ideas to tap, no goal and no streak; each win can be shown to the parent (then it appears in the parent's day and home card). The backup now carries only shared wins and keeps this phone's notes on import. Tested in the packed page: Arabic dark and English dark at 375 px, English light at 1280 px, check-in, note saved and deleted, 9 wins with 5 shared, parent home shows only shared wins, private note text found nowhere outside the teen space, no console errors. Not tested: backup export and import by hand, a real phone.
- 2026-12-18 10:56, C2: the month recap became an animated monthly story (js/month.js, styles at the end of css/living.css): a sky of the month's days in mood colours, a counting number, a ribbon of days, the main mood as an orb, up to three good moments as floating bubbles, what often came with the good days, a step forward (only shown when this month has more good moments than the last), how many days the teen shared a mood (never what was written), and a share text. The app also reloads the teen's days when another tab changes them. Still with reduced motion or the calm choice. Tested with invented data in the packed page: all slides in Arabic dark at 375 px and French at 1280 px (dark and light), share text, no console errors, private teen text never shown. Not tested: English screens, real frame rate on a phone, a month with a single day.

- 2026-12-16 13:32, C4: four new situations (friends and pressure, late nights, money, lying or hiding) with three phrases each, a third phrase for the six older ones, 14 new daily challenges. Tested: a script checked that every situation, challenge, question, card and label exists in the three languages; the new situations open in the hard moment sheet. Not tested: each new phrase looked at on screen. The wording would gain from a reading by the specialist.
- 2026-12-16 13:31, C1: the year sky (js/sky.js) in the calendar, Year view: one star a day in the colour of its mood, bigger with more good moments, with rays on special days, a tap shows the day. It stands still in calm mode. Tested with 250 invented days: Arabic dark at 375 px, Arabic light at 1280 px, French in calm mode, tap and opening a day, an empty year. Not tested: frame rate on a phone.
- 2026-12-16 13:30, B3: touch targets of 44 px, translated labels, readable red in light mode, a visible focus ring; the keyboard and screen readers reach only the top layer and the focus returns where it was; nothing behind the passcode screen can be reached. Tested with a script that measures size, name and contrast on the four pages, settings, hard moment, composer, teen space and seven games, in dark and light; large text (22 px) without overflow on the four pages and seven games. Text over gradients is not measured by the script. Not tested: a real screen reader.
- 2026-12-16 13:27, B2: the app measures its frame rate and lowers the effects by itself in two levels (still sky and softer orb, then no blur), and Settings has Auto, Full or Calm. Code in js/living.js (`fx`, `measure`), styles at the end of css/games.css. Tested with a simulated clock: no change at 60 frames a second, level 1 then 0 at 29; the three choices in Settings. Not tested: the real frame rate on a phone (the test pane draws about 4 frames a second whatever the page does).
- 2026-12-16 13:25, A7: 21 new questions, the last ones seen come back last; progress bar, motion and a review of the missed questions in the four quizzes; new box breathing (orb, line around the square, count, 2 to 4 rounds); history in the thermometer; the plan shown at the end of problem solving. The star chart and the conversation cards only got the chapter gift. Tested: the four quizzes, thermometer, problem solving and box breathing played to the end, in Arabic dark or French light at 375 px. Not tested: English, 1280 px for these.
- 2026-12-16 13:21, A6: five chapters (CHAPTERS in js/content.js) with one story thread, a lamp carried through a dark house. A finished chapter gives a sky; the chosen sky is kept in the play data (`sky`) and shows on the games page, and on other pages until a mood is logged. All games stay open. Tested: chapter 1 finished for real in Arabic dark (box breathing to its end), chapters 4 and 5 in French light, gift and sky button, path at 375 px and 1280 px. Not tested: a saved older profile opened on this version.
- 2026-12-16 13:17, A4 A5: added `mandala` (one drawing, two hands), `lights` (light the house) and `echo` (the echo). Tested: all three played to the end in Arabic dark at 375 px, two fingers at once in `mandala` with simulated touches, a wrong answer in `echo`, hint and restart in `lights`; first screens in English light at 375 px, `echo` and `lights` at 1280 px. Not tested: real fingers on a phone, the saved picture file, the French screens of these three.
- 2026-12-16 13:12, A1 A2 A3: wrote docs/GAMES.md (10 projects). Added `under` (Behind the words) and `wave` (Same wavelength, two players) in js/games.js and css/games.css. Fixed garbled letters in weekNodes (js/app.js). Tested: both played to the end in Arabic dark at 375 px, line and dial dragged with the mouse, `wave` also by keyboard; first rounds in French light at 375 px, `wave` at 1280 px. Not tested: real phone, English screens.

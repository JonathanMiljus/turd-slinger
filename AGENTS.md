# The Turd Slinger: guide for coding agents (Codex, Claude, others)

Phone-first landscape web game. Plain HTML, CSS and JavaScript. No build step, no framework, no dependencies.
Run: `python3 -m http.server` in this folder, open http://localhost:8000. Hosting is copying the folder.

## Read only what the task needs
| Task | Open |
|---|---|
| Jump, speed, HP, spell cost, music loop points, difficulty (`DIFFS`), orbs per kill (`ORBS`), corn (`CORN`) | `js/config.js` |
| Chapter I rooms, ledges, enemies, cats, secrets, dialogue, hints | `js/level1.js` (all data, coordinates in tiles) |
| Chapter II: generated halls, ambushes, boss order and strength, the way down | `js/descent.js` |
| Chapter III: the Countess's house, its darkness, her fight, its story and its room plan | `js/vespers.js` |
| Chapter IV: the mountain, the herd behind him, the cold, cats in ice, still air, the kitten, the Abdominable Snowman | `js/pass.js` |
| Chapters V to X: the arena, the city (and SCATMAN), the lagoon, the temple, the house, the last level | `js/arena.js`, `js/city.js`, `js/lagoon.js`, `js/temple.js`, `js/house.js`, `js/last.js` |
| Every spoken one-liner, the brothers' bickering, Chapter II story, wall carvings, house rules, area colours | `js/barks.js` |
| Every cat: name, look, trait, meow, ledger line, and the ten that walk behind him | `js/cats.js` |
| What the player sees during a line of a scene (close-ups, the bell, the road) | `js/scenes.js` |
| Hero moves, spell damage, the Reckoning | `js/hero.js` |
| Super attacks, spell evolution | `js/supers.js` (thresholds in `js/config.js`) |
| Common enemies and their projectiles | `js/foes.js` |
| Frankula and Dracenstein | `js/bosses.js` |
| Cutscenes, arena gates, ending | `js/story.js` |
| HUD, title, save codes, results | `js/ui.js`, `index.html`, `style.css` |
| The pause screen (his ledger): map, travel, spells, foe records, options, controls | `js/pause.js`, `#pause` in `index.html` and `style.css` |
| Touch, keyboard, gamepad | `js/input.js` |
| Save format and save codes | `js/save.js` |
| Filth effects (ropes, stains, splats, lens), tiles, collision, camera | `js/engine.js` |
| Sound effects and music player | `js/audio.js` |
| Boot, items, main loop, draw order | `js/main.js` |

Never open `js/sprites.js`, `js/sprites2.js`, `js/sprites3.js`, `js/sprites4.js` (generated numbers) or anything in `assets/`.

## Rules
- Scripts share one global scope and load in the order listed in `index.html`. State lives in `G`.
- World units are game pixels: 16 per tile, 270 high on screen. A body is `{x: centre, y: feet, w, h}`. Logic runs at a fixed 60 ticks a second.
- Hero limits: he always has the double jump. Single jump 4 tiles up and 5 across, double 7 up. The only gate is cracked stone, which needs The Great Weight. Keep required gaps inside that.
- Keep save compatibility: add fields to `Save.fresh()`. `Save.F` and `Save.LV` bits are the code format, so changing them breaks old codes.
- One level is loaded at a time into `LEVEL` and `map` by `useLevel()`. `LEVEL.id` is 1 for Chapter I, 2 for the descent, 3 for Vespers, 4 for the Pass. `LEVEL.snow` turns on `Pass.step/draw/over`. Anything with `LEVEL.dark` is drawn under `drawDark()`: add a `hole()` for every new thing that should give light.
- `digDepth(seed, depth)` must stay pure: same input, same halls. Friends share three letters to play the same descent, so changing it changes everyone's halls. New room types go in `P` and start and end at the cursor.
- `V.open` in `digDepth` takes the roof off everything before the castle. The pieces `still`, `cliff`, `cart` and `tunnel` are only used by name in `PASS.plan1/2`, so the descent's halls did not change. Changing `PASS.seed` or a plan means running `check.py` again: it proves all six cats can be reached.
- The cats behind him can never be harmed or lost. Mr. Meow Meow is always the first one: a male calico, which is one in about three thousand, and the other cats take him for a lady. The hero's whole answer is "Mister." Use the `calico` sheet (it faces LEFT) and `['meow', text]` in a scene for narration with his portrait. He never speaks.
- A cat is one row in `js/cats.js` and is the same cat everywhere: in the level, behind him, on the map and on the Cats page. Order is save data, so never reorder or remove one in levels 1, 3 and 4. New ones go in `CATS[2]`, where the place only decides which depth it waits in. Each needs a name take (`v`), pictures (`sit`, `own`, `sleep`) and a meow no other cat has (`m`, with `r` as its pitch for the strays). `say` is for a cat he greets with more than its name. Izzy, Maple, Sansa, Freddy, Louis and Abby are real cats, drawn from life. Tom (fat), Jerry (long and thin) and Muffin are Jonathan's three orange and white tabbies. The nine of them and Mr. Meow Meow are the line that walks behind him. Louis (King Louis, huge, part Maine Coon) and Abby (Abigail, the tiny runt with the very loud, annoying meow) are brother and sister and stay together. Sansa is Mr. Meow Meow's mother (Jonathan's decision) and walks right behind him, then Izzy and Maple. Freddy is fat, wants food and comes last. Keep their photographs out of this public repo.
- A line of a scene is `[who, text, sound, show, face]`. `sound` can be a voice id, a meow (`m_late`) or an effect. An effect plays first and the voice waits for it. `show` names what is on screen: `Show` in `js/scenes.js`, or `Show.is('hold')` inside a boss's own `draw`. `face` is a portrait, `assets/face_<face>.webp`. A line that describes something needs a `show`.
- Narration has a blank speaker (or `meow`) and looks for a recording under `narrator|exact words`. `UI.tell(words, shown)` is the same for text on screen during play. Both stay silent until a take exists.
- An enemy projectile with its own `step(b)` and `draw(g,b)` looks after itself (`boltStep`). Return true from `step` to end it.
- A super attack always triggers a hero line (`Bark.hero`), and the brothers answer.
- Tone: everyone is completely serious, and the magic is violent, obscene and fecal. Never wink. Puns sit inside an ordinary grave sentence ("I've carried this since winter"). Dracenstein grieves for what he lost, Frankula is hungry and literal. The hero speaks in short sentences. Silence and one fly come before the Reckoning.
- Walking: frames are locked to distance through `STRIDE` in `js/config.js`, never to time. Feet land on frames 0 and 4 (hero) or 0 and 3 (foes). A light stick push walks, a full push runs. While he casts, only the outstretched arm is laid over the full stride.
- Every attack farts: `Snd.fart('s'|'w'|'h'|'r'|'huge')`.
- `#controls` covers the screen and must stay `pointer-events:none`, or it swallows taps on the pause button.
- Full screen is `Full` in `js/ui.js`. Phones that allow it enter by themselves when a game starts. iPhone browsers do not allow it, so there the button shows the Home Screen steps (`#home`). `manifest.webmanifest` makes the installed icon open with no browser.
- After changing any script or the stylesheet, raise the `?v=` number in `index.html` and set the same number in `version.json`. Phones compare the two and reload themselves (`newer()` in `js/config.js`). The title screen shows the version.
- The difficulty buttons sit on the title screen (`UI.setDiff`). With a saved game they change that game's difficulty; New game uses whichever is marked.
- Readability first: stains hold about 1.3 seconds (`STAIN_HOLD` in `js/engine.js`), then dissolve. Nothing permanent may cover the path.
- Orbs are bile, one for one, and only a kill (or a boss being befouled) lets them out. Befouled kills let out double. Never spawn orbs as decoration.
- Difficulty is `G.save.diff` (0 Liquid Diarrhea, 1 Bowel Movement, 2 Constipation), read through `Diff()`. It acts in three places only: `hurtHero` (enemy damage, never hazards), `harm` (enemy health) and `crowd()` (how many). Do not put it in level data or `digDepth`. Save codes carry it inside the check digits (`Save.seal`), so codes keep their length and old codes still load.
- Corn rides in the three ordinary spells only, whole and sparse. The kernel seen in the lump is the one that falls out where it lands (`stud`, `shed` in `js/engine.js`).
- The pause screen is his ledger, a physical book. New pages go in as a `[data-leaf]` with a `[data-tab]` ribbon. Keep words off the stained margins, keep touch targets 40 px or more, and check 568x320, 844x390 and 1024x768. `Opt` holds the player's options, `Ledger` the lifetime counts (own storage keys, never part of save codes). A new enemy needs a row in `DAYS`.
- `flourish(x, y, size, curls)` in `js/engine.js` is the scrollwork a death leaves in the air. It lasts half a second and is skipped when Gore is set to Less.
- Outhouses he has used are `G.save.huts` (bits). Without it, every outhouse up to `cp` counts.
- Edit in place with small patches. Do not reformat, minify or bundle.

## Check your work
`python3 tools/check.py [N]` proves every Chapter I item is reachable, that the pause button answers a real tap, that Vespers, the Pass and N seeds of depths 1 to 16 can be finished with every stray and relic in reach, that codes carry the difficulty and kills give exactly their orbs, that every named cat has its own name, pictures and meow, and that a bot can fight all bosses and ambushes on all three difficulties. Use N=20 after touching `digDepth`.

## Assets
- Layout plan (phones): nothing may sit behind a control. The menu has its own middle column with artwork beside it (`.art`, `.mid`). In play on touch the floor is drawn at about 62% of the height (`camera()` in `js/engine.js`) and every thumb button fits below it (`.k` sizes in `style.css`). Size rules use `@container stage`, not `@media`, because an upright phone turns the stage sideways.
- Screen size comes from `screenSize()` in `js/main.js`. iPhone Home Screen apps report a page one status bar too short. Never use `innerHeight` directly.
- Feel: presses are remembered for 8 ticks (`In.edge`), so check cooldowns before `In.hit()` or the press is lost. `moveBody(p,{kind:1})` is the hero's forgiving collision. `freeze(n)` is the hit pause. Enemies warn for about 16 ticks (`coil`) before they strike.
- Deaths: `js/gore.js`. Each kind has a short wind-up (`POP`, `dying`) and its own `burst()`. The three bosses use `undone()`. Pieces and sounds come from `Source Art/gore.png` and `Source Art/deaths` through `python3 tools/build_gore.py SOURCE_ART`. No curls, no star with long arms: Jonathan read them as tentacles and wants deaths logical for each character, graphic, gory and fun. The path must be clear again within seconds. With Gore on Less there are no body parts.
- Two attack buttons (Jonathan, December 26): Sling is free. The button above it (`cast`) throws the chosen spell, which costs bile. Swap appears once he owns both spells. `chosen()` is the ready spell, `p.act` the last one thrown, which also names the super attack. Green is bile, gold is the super, red is the Reckoning.
- Dash (Jonathan, December 26: its own wet fart, every time): sounds `d0` to `d3`, a wet streak of puddles behind him, and `relieved()` in `js/hero.js` when he dashes through a blow as it lands (`g0` to `g2`, bile, gold, instant next dash). Walking into a body does not count, only an attack (`striking`).
- Voices: `Snd.pack()` brings in every line of a chapter ahead of time, and the words on screen wait for the voice.
- Which song plays where: `tune()` in `js/config.js`. `stage` and `boss` are Suno, `stage2` and `boss2` the first ElevenLabs pair. Jonathan likes both, so keep both. `omen` and `brothers` are one song, his own Suno track "Parce Mundo", cut at the drop: the hush plays under the scene where the brothers are first met, the drop is the fight. It is their theme ("their Sephiroth song"), so save it for them. The Pass uses his Autumn Doom (`pass`) and an ElevenLabs track (`snowman`).
- Touch: anything that opens or closes a menu or a scene calls `In.clear()`, which also forgets which thumb held the stick. A phone does not always report a thumb lifted while the controls were hidden, and a stick that waits for that thumb is dead for good. The newest thumb always wins. `python3 tools/check_touch.py` plays through every case.
- Launch: the game waits only for list `L` in `js/main.js`, each picture with four tries (`loadImage`). Portraits and scene pictures go in list `M`, which never blocks. The script at the top of `index.html` reloads the page when a script is lost. Never make the opening screen wait on something new without a time limit.
- Loading: `Snd.prep()` and `Snd.rest()` in `js/audio.js` fetch and unpack a chapter's first song and voices before they are needed. Portraits load with the art. Anything new that a first scene needs goes there, or it shows up late on phones.
- Scenes (`UI.talk`) play by themselves. A tap never cuts a voice off. Skip: tap for a line, hold for the scene, one tap for a scene already heard.
- **Music never stops for a scene.** `Snd.music(id)` lets the old song play until the new one has arrived. Nothing calls `Snd.music(null)`: when a boss falls, ask for the next song at once and the fight song carries on until it is ready. A song marked `once` in `MUSIC` is followed by its `then`, or by itself. `python3 tools/check_music.py` listens to the start of every level, `python3 tools/check_music.py boss` to every boss scene and ending; both must say 0.
- Chapter IX plays Jonathan's own "Per me si va ne la città dolente" (Suno, July 2025, the words over the gate of Dante's Hell): the longer take (`inferno`) in the house, his remaster (`constipator`) for the fight.
- **Every level has its own songs, and no song belongs to two levels** (Jonathan, December 29: "I want everything to have its own thing"). They are listed in `TUNES` in `js/config.js` as [road, fight, second half of the road]; Level I stays as it was. Only the brothers' theme (`omen`), the title and the victory may come back. A new level needs two new songs. Make them in his Suno (Advanced, no lyrics), starting from the style of `TS_01_Aqueduct_Stage`: "Instrumental only, no vocals, 32-bit console era action game stage theme, BPM, key, lead instruments, dark epic wall of sound, full energy from the first beat, no intro, loopable, no fade out". One click costs 10 Suno credits and gives two takes.
- Jonathan's Dante songs (his Suno, July 2025, words from Inferno III) have one home each: "Per me si va" is Level IX (`inferno`, `constipator`), "Mourning Palace" is Level VI (`mourning2` in the streets, `mourning` for Big Foot). A shared second record on every level was tried in version 36 and he did not want it.
- New music: `python3 tools/loop_music.py song.mp3 stage`, then paste the printed start and end into `MUSIC` in `js/config.js`. Names in use: title, stage, boss, victory, dusk, dread, countess, omen, brothers, pass, snowman, vespers (Level III, first half), descent and descentboss (Level II). Every level has its own. `Snd.song` tries a failed song again and falls back to a half-size copy, and `Snd.watch` restarts a song that should be playing and is not.
- Voices are one small file per line in `assets/say/`. Record several lines per take with long pauses.
  - Both voice tools take the names of takes after RAW_DIR and then cut only those, keeping every other line.
  - Spoken during play: add the take to `TAKES` in `tools/build_voices.py`, run `python3 tools/build_voices.py RAW_DIR`, use the ids in `js/barks.js`.
  - Story scenes: add the take and its exact words to `tools/says.json`, run `python3 tools/build_says.py RAW_DIR`. Scenes find their recording by speaker and exact words (`SAYS` in `js/says.js`), so changing a line's text silences it until it is recorded again. `check.py` lists silent lines.
- Ledger art: `python3 tools/build_ledger.py RAW_DIR` writes `assets/ui/`.
- Opening screen: `#loading` in `index.html` and `style.css`, `UI.opening` in `js/ui.js`. Credits: Jacob Lash and Jonathan M. Miljuš.
- Farts: `python3 tools/build_farts.py RAW_DIR`. Sprites from Chapter III onward and all stride cycles: `python3 tools/build_extra.py RAW_DIR` (writes atlas2). Chapter IV and the calico: `python3 tools/build_pass.py RAW_DIR` (writes atlas3). Everything from version 20, cats, scene pieces, boss gaps, SCATMAN: `python3 tools/build_cats.py RAW_DIR` (writes atlas4, raw sheets in `Source Art/pass19`). Meows: `python3 tools/build_meows.py RAW_DIR`.
- Chapter I sprites: put raw sheets in a folder and run `python3 tools/build_assets.py RAW_DIR`. Grids and sizes are at the top of that file.

- **Names (Jonathan and Jake, December 31):** he is "the Slinger" in all text and speech. Only the title of the game is The Turd Slinger. The brothers, the Snowman and the others may say "magician", and the Dookmeister says "my son". The boss of Level VII is always "the Creature from the Brown Lagoon", in full, with respect. Say "Dookmeister Flatulous" in full, dead serious, as often as it fits.
- **Size of the slinging (December 31):** the plain Sling is drawn small and grows with its forms. Only evolved spells and super attacks are big. `b.r` is what it hits, and that did not change when the pictures shrank.

- **Upgrades, clouds, clenching, trouble (version 42, `js/picks.js`):** after every boss Dookmeister Flatulous offers two upgrades, and the other is gone for that game. Ten choices, `PICKS`, kept in `save.up` with two bits each: never reorder them. `Up.due()` says how many a level should have; a game begun at a later level is offered the ones it missed. Codes carry them behind a plus sign, so no code length changed. Nothing is offered while `G.manual` is set (the test bots).
- **Bosses clench** (`Clench`): on Medium and Hard a boss feels only part of a blow until an attack of his ends without landing while the player was near, or the player dashes through it. Then he is OPEN for about two seconds, takes half as much again, and his bar turns gold. Supers, clouds and the Reckoning always get through. Not Big Foot, the Constipator or Whole, who have rules of their own. A new boss needs its resting states in `IDLE` and its weak ones in `LOOSE`.
- **Trouble** (`Trouble`): on Medium three in ten and on Hard five in ten of some enemies carry a coffin lid, are clenched until they have swung, or catch the Sling and hand it back. None on Easy.
- **Difficulty numbers** are all in `DIFFS`. `sling` is what the free attack is worth. The third form of every spell waits for Level VII or depth 12 (`formCap()`), so the health of the bosses before that was lowered.
- **Frankula's voice** is version C, made by `tools/frank_voice.py` from the first recordings. After recording a new line for him, run it with the new ids, once.

## Backlog
0. The whole story, ten levels, with casting and build order, is Jonathan's doc: https://claude.ai/artifact/LbUxMpFgqUYBvLmXamJy2K (private to him). Levels I to IX are out. Next in it: Level X, the last one, which goes back beneath the aqueduct.
1. Hard was softened December 26 (`dmg` 1.5 to 1.35). Test bots now win 4 to 7 of 8 against Dracenstein, and still lose at depth 24.
2. New enemies and a new boss for the descent. Below depth 12 the Countess's household joins the four common enemies and the brothers.

- **The narrator is Rob** (ElevenLabs `N3KdYXuAuQCEeNRC4lXJ`, `eleven_v4`). His takes `nar_1` to `nar_4` in `tools/says.json` carry `cuts` (seconds, one between each pair of lines), because he pauses inside a line as long as between two. A new take of his needs its own `cuts`, taken from a word-timed transcript. `check.py` now fails if any scene line has no voice.
- **Names between the brothers (Jonathan, December 27):** Frankula says "Dracenstein" about as often as "brother", and often neither. Dracenstein says "Frankula" and now and then "brother". Write "Drackenstein" in a voice prompt so it is said right. Do not end every line with "brother".
- A take whose pauses are uneven is cut at written times: `tools/cuts.py` finds them from a word-timed transcript and proves the words match.
- `check.py` draws the fights as well as playing them (DRAWN). One error in a `draw()` hides everybody drawn after it.
- **Chapter V is js/arena.js**, with art from tools/build_arena.py in atlas5. Songs: `arena`, `wherewolf`.
- SCATMAN's voice is ElevenLabs "Aragorn - Deep, Cinematic", `OLapzOL4GdEnp4VnFKYr`, `eleven_v4` (Jonathan, December 27).
- **Price every ElevenLabs picture with `estimate_only` first.** A sheet that uses reference pictures costs 400 to 600 credits, not 176.
- **Chapter VI is js/city.js** (`CITY`, `V6`, `City`, `Ally`, `makeBigfoot`), with art from tools/build_city.py in atlas6. Songs: `mourning2`, `mourning`.
- **SCATMAN scats, and nobody can hold it in** (his cousin's and his idea, December 30: "a musical scatting angle"). The Litany of the Order: `LITANY` in `js/city.js` holds four phrases of `assets/litany.mp3` (his Suno, `TS_14_Scatman_Litany`) with the time of every beat. The player calls him with the violet button (`ally`, key G, gamepad Back), which fills in about 35 seconds and faster with kills (`Ally.charge()`). He rides in, plants the scythe, sings and rides off. Every beat holds and soils whoever hears it, and the last one empties them (`Ally.sing()`). Everybody stays completely serious about it. The slow last phrase of the song is unused and kept for Level X. Suno refuses the syllables "doo-dah" as copyrighted, so write new ones.
- **Where Mr. Meow Meow is:** the brothers ate him with the other cats at the end of Level VIII, and he is alive inside Frankula. The Slinger is told so in the temple (`rage`: the building shakes, he does not raise his voice), is angry all through Level IX (`fury()`, and his blows count 15 percent more), and hears him complain from the belly at the end. Never leave a level without the player knowing where that cat is.
- **Dracenstein as he is now** is `drac2` in atlas11 (`python3 tools/build_drac.py drac2.png drac2_face.png`): patchwork flesh, bolts, bat wings, and red fire drawn by `blaze()` in `js/house.js`. Frames 12 to 17 are fight poses for Level X. The old `bros` frames 6 to 17 are not used any more.
- SCATMAN moves with `scat2` in atlas10 (`python3 tools/build_strides.py scat2.png`, raw sheet in `Source Art/pass19`): 0-5 walk, 6-11 run, 12 crouch, 13 leap, 14 top, 15 falling, 16 landing, 17 standing. The tool gives the drawings his own colours and his own helm and face from `scat`. `Ally.act()` decides where he goes, `Ally.step()` measures the ground he covered, and `pose()` picks the frame from that, so his feet never run on the spot. `scat` 9 (the swing) is drawn facing right, the only one that is.
- Enemies with one standing picture and one step walk through `GAIT` in `js/foes.js`: down on the step, up over the leg, rocking to the other side for the next one. Give a new walker a line there, or a real six-frame cycle. `cityfoe` 14 and 15 have no lantern pole: do not use them.
- `Ally` is SCATMAN at his side. Nothing hurts him, he never blocks the way, and later chapters reuse him. **He does not follow the Slinger (Jonathan and Jake, December 31: he crowded the screen).** `Ally.need()` is the whole list of what brings him in: a scene he is in, a boss, the boat, a conversation, or the player's call. Then he rides off. `Ally.off` means he is away. Warnings on the road are only his voice, once in each level (`Ally.may()`).
- **Chapter VII is js/lagoon.js** (`LAGOON`, `V7`, `Lagoon`, `Gift`, `makeCreature`), with art from tools/build_lagoon.py in atlas7. `Lagoon` runs the tide, swimming, breath, the boat and the undertow. Songs: `lagoon`, `creature`.
- **Chapter VIII is js/temple.js** (`TEMPLE`, `V8`, `Temple`, `makeMummie`), with art from tools/build_temple.py in atlas8. It is one level in two places: the temple at sunset, where nothing attacks, and the tombs past `LEVEL.split`. `look.low` and `look.pal2` give the second place its own back wall and colours. After the boss the save gets `dawn:1` and the temple loads again, empty, with its own song almost too soft to hear. Songs: `temple`, `tombs`, `mummie`.
- At dawn the herd count is 0 until the black cat (Midnight) comes out, then 1. That is the story, not a bug. Later chapters start from one cat.
- Her tricks: `G.guilt` swaps left and right (js/input.js), `Temple.mute` takes the magic away and `Snd.still()` takes the sound away, `Temple.hold` is the paper wrap, and `Temple.inside()` is true in an open coffin, the only shelter from her whirl.
- `Snd.air(file, volume)` is a quiet loop under a place (the cats purring, the wind at dawn). Call it every step it is wanted. It ends by itself.
- SCATMAN (`Ally` in js/city.js) falls like anybody else: `land()` is his gravity and `under()` says whether there is a floor. He used to hang in the air when the player stopped after a jump. `python3 tools/check_air.py` fails if he does it again. Run it after any change to him or to `Pass.herd()`.
- Deuce Lee has his own sheet (`deuce` in atlas8), drawn from Jonathan's painting. `FORMS` in js/temple.js is the order of his kung fu when nobody is near.
- A reference picture triples the price of an ElevenLabs image (102 becomes about 330). Use `estimate_only` first.
- Chapter I has no `LEVEL.look`. Check for it before reading from it.
- `Gift` holds what the dead popes leave behind: the belt (from Chapter VI on), the last breath (from VII on) and the bigger tank (after the tomb in VII).
- Kittens marked `shy` hide under a cart in Chapters IV to VII and come out when the player lets go of everything.
- **Chapter IX is js/house.js** (`HOUSE`, `V9`, `House`, `makeConstip`), with art from tools/build_house.py in atlas9. The hall is above `LEVEL.split`, the cellar of jars below it. Everything in it takes what it is given until it cannot: `House.fed()` counts what lands in a box, `House.feed()` fills a door. Sealed doors are `LEVEL.holds` (gate tiles that are not drawn as bars), closets with cats in them are `LEVEL.closets`, jars are `LEVEL.jars`. New pieces for the digger end in 9 (js/descent.js). It has no outhouses: `House.tear()` is drawn at each save point.
- The Constipator's bar fills instead of emptying (`f.fills`). He heals when nobody hits him. At 32 percent he gets up (`V9.hesit`), and at the brim only a super attack finishes him, or twelve seconds of patience. SCATMAN and Midnight walk along; nobody else does, because Frankula and Dracenstein have the thousand cats.
- The Stopper sets `G.hero.cork`: the chosen spell stays in, then `G.hero.big` makes the next one three times as strong.
- The Constipator has two speaker names: `voice` ("A voice") before he is seen, `constip` after. One recording serves both, see the end of js/house.js.
- After the ending the save keeps `herd`, the number of cats from Chapter VIII, for Level X.
- Chapters V to X load their pictures after the title page (`EXTRA` and `more()` in js/main.js). A test must wait for `!more(5).length&&` ... `&&!more(10).length` before it calls `start()`.
- One-off recorded sounds go through `Snd.clip(file, volume)`.
- Save codes: Chapter VI is 16 characters and Chapter VII is 17 and Chapter VIII is 18 and Chapter IX is 19 and Chapter X is 20. Taken lengths are 3, 9, 10 and 12 to 20. Never change an old one.
- The Dookmeister's voice is ElevenLabs "Eldrin", `LvmvHEBEmMJBJw9UuhwO`, `eleven_v4`, "[ancient, slow, immensely dignified, a prophet speaking]".
- A picture sheet at medium quality with no reference picture costs 102 credits and looks as good as high (352).
- **Chapter X is js/last.js** (`LASTDEF`, `V10`, `Last`, `Duo`, `CREDITS`, `makeFilled`, `makeWithheld`, `makeWhole`), with art from `python3 tools/build_last.py "../Source Art/level10"` in atlas12 (`filled`, `whole`, `duo`, `over`, `rest`; never open js/sprites12.js). It is built by hand like Level I: road, arches that fall, a ride through the whole sewer (`flood()`, `river()`), the Countess's candle (`Last.cand`), the courtyard. `Duo` is Deuce Lee walking along.
- The last fight has five parts, kept in `G.save.part`: 0 Frankula filled, 1 inside him (no enemies, a climb), 2 Dracenstein withheld, 3 the two sewn together, 4 hands off, 5 let go. He starts again at the part he reached.
- **Hands off (`Last.stop()`).** The boss cannot be hurt. A bar (`Last.q`) fills only while the player touches nothing: any push of the stick or any button empties it. A thumb that merely rests on the glass does not count as a push. The hints get plainer the longer he fights. Do not add another way out: it is the point of the whole game.
- `Snd.mum=1` is the one silence made on purpose (hands off, the song at the end, the dark). Everything else still follows the rule that music never stops. The title page and `reset()` clear it, with the body classes `hush` (controls fade) and `finale` (no bars or counters).
- The ending is `Last.fin.k`: free, song, walk, count, dark, credits, over. The cats who walk out are the player's own `herd`, by name. Show names in V10 must not repeat one in js/scenes.js `Show.over`.
- `LEVEL.dark` belongs to Chapter III. The dark part of Chapter X is `gloom`.
- `python3 tools/check_last.py [rounds]` plays Chapter X from the first step to the credits on all three difficulties, draws every frame, and tests the hands-off moment with real touches. Run it alone: several Chromes at once run a small computer out of memory.

## The size of a level, and hazards (version 43)
- `LW` and `LH` are the size of the level being played, in tiles. `useLevel()` sets them from `LEVEL.lw`/`lh`; a level without those is `W0` x `H0` (340 x 60). Level I is `W1` x `H1` (960 x 128). `map` is allocated at the largest size. Code that builds one of the smaller levels shadows them with `const LW=W0,LH=H0`. Give the next bigger level `lw` and `lh` and check W1/H1 are large enough.
- `SC` is the number of 8-tile squares in a row of `G.seen`: 160 in a big level, 50 in the others. Never write 50.
- Things that used to be fixed places are in the level: `LEVEL.cage`, `LEVEL.heavy`, `LEVEL.iron`.
- Hazards live in `js/hazards.js` and are listed in `LEVEL.haz`: `jet`, `censer`, `gas`, `crumble`, `flood`, `frame`. All hurt his enemies too. They sleep off screen, so a test must move the camera first. The tired stones over the aqueduct are Level I's own hazard: do not give them to another level as its signature.
- Save codes: Level I has 12 outhouses, 4 vials and room for 7 cracked walls. What the old code cannot hold rides behind a second plus sign (`more()`/`unmore()`), three characters. Old codes still load. Outhouse indexes 0 to 3 must stay where they are in the list.
- A save from before version 43 has no `big`: its map notes are dropped once, everything else is kept.

// Tuning numbers. Change game feel here first. Units: game pixels, 60 ticks per second.
const T=16, VH=270, ATLAS_SCALE=2;
const CFG={
  run:2.15, walk:1.05, accel:.34, turn:.62, friction:.4, gravity:.29, hang:.62, maxFall:6.4,
  jump:6.15, gasJump:5.7, coyote:7, jumpBuffer:8, dashSpeed:5.2, dashTime:13, dashCooldown:32,
  hp:100, vialHp:20, hurtIframes:70, bileRegen:.2,
};
// ground covered by one full stride cycle, in game pixels. The feet are locked to this: raise it if he skates forward, lower it if he skates back.
const STRIDE={run:98,walk:64,thrall:44,skeleton:42,breathless:40,frankula:112,netman:46,bearer:40,lion:74,flat:34,lampman:52,pilgrim:44,berg:46,shabti:32,embalm:52,footman:44,stopper:42,guest:46};
// names: one per evolution. sup: the super attack this spell unleashes at half a gold bar.
const SPELLS=[
  {id:'sling',  names:['Sling','Twin Sling','Plague Rope'],                              sup:'Torrent',   cost:0,  every:11, icon:0},
  {id:'spatter',names:['Spatter','Splatterstorm','Blight Bloom'],                        sup:'Brown Tide',short:'Spatter',cost:13, every:24, icon:5},
  {id:'weight', names:['The Great Weight','The Greater Weight','The Final Weight'],      sup:'Monolith',  short:'Weight',cost:26, every:42, icon:2},
];
const EVOLVE=[0,600,5200];  // damage dealt with a spell before it reaches forms I, II, III. The third waits for Level VII, or for depth 12 of the Descent: see formCap() in js/supers.js
const SUPER_COST=50;        // half the gold bar. A full bar becomes the Reckoning instead.
// How hard is it today? hp and dmg multiply what the enemies have and do (never spikes or holy water).
// crowd: -1 leaves out every third enemy, 1 gives every second one a companion. choir: how many singers the Countess may keep.
// sling: what the free attack is worth. clench: how much of a blow a boss feels while he is clenched. trouble: how many in ten carry a lid, clench, or catch what is thrown (js/picks.js).
// The place in this list is what saves and save codes store, so keep the order.
const DIFFS=[
  {name:'Liquid Diarrhea',tag:'Easy',hp:.7,dmg:.6,crowd:-1,choir:2,sling:1.15,clench:1,trouble:0,note:'It passes quickly. Fewer of them come, and they go down soft.'},
  {name:'Bowel Movement',tag:'Medium',hp:1,dmg:1.1,crowd:0,choir:3,sling:.75,clench:.6,trouble:3,note:'Regular. The day as it was meant to be.'},
  {name:'Constipation',tag:'Hard',hp:1.4,dmg:1.3,crowd:1,choir:4,sling:.8,clench:.55,trouble:5,note:'Nothing moves without a fight. More of them, and they hurt.'},
];
const Diff=()=>DIFFS[G.save&&G.save.diff!=null?G.save.diff:1];
// corn, whole, in the three ordinary spells: one Sling lump in this many carries a kernel, one Spatter lump in this many, and this many ride in each Great Weight
const CORN={sling:3,spatter:4,weight:3};
// one orb is one bile. A kill lets out this many, twice as many if the enemy was befouled. A boss lets out BOSS_ORBS each time it is befouled.
const ORBS={bat:8,thrall:14,choir:16,skeleton:18,attendant:20,gargoyle:30,breathless:20,snowling:8,netman:20,bearer:28,lion:16,flat:14,flea:12,lampman:26,pilgrim:20,eel:16,berg:34,worm:6,shabti:10,embalm:24,aunt:20,footman:26,stopper:22,guest:16},BOSS_ORBS=40;
// loop points in seconds, printed by tools/loop_music.py
const MUSIC={
  title:{file:'title.mp3',vol:.8},
  stage:{file:'stage.mp3',vol:.62,start:22.8600,end:83.5597},
  stage2:{file:'stage_first.mp3',vol:.62,start:27.1209,end:94.7219}, // the first stage theme (ElevenLabs). Jonathan likes both, so both play
  dusk:{file:'dusk.mp3',vol:.7,start:28.1658,end:123.0681},        // Jonathan's Suno harpsichord motif from the witches video
  dread:{file:'dread.mp3',vol:.62,start:7.86,end:177.1587},        // same video, Symphonic Dread
  countess:{file:'countess.mp3',vol:.62,start:23.4057,end:91.2457},
  boss:{file:'boss.mp3',vol:.62,start:10.3213,end:99.5493},
  boss2:{file:'boss_first.mp3',vol:.62,start:23.0226,end:78.7233},   // the first boss theme (ElevenLabs). Level II, every sixth depth
  omen:{file:'omen.mp3',vol:.8,once:true},                          // Jonathan's Parce Mundo (Suno). The hush before the drop plays under the scene where the brothers are first met...
  brothers:{file:'brothers.mp3',vol:.66,start:24.0443,end:137.2357}, // ...and the drop is the fight. This is their theme.
  pass:{file:'pass.mp3',vol:.62,start:26.8190,end:119.4110},       // his Autumn Doom, from the witches video
  snowman:{file:'snowman.mp3',vol:.64,start:29.9421,end:98.5276},
  descent:{file:'descent.mp3',vol:.62,start:.5921,end:128.1801},   // Suno TS_05_Descent_Stage. Chapter II only
  descentboss:{file:'descentboss.mp3',vol:.62,start:10.9018,end:88.1745}, // Suno TS_06_Descent_Boss. Chapter II only
  vespers:{file:'vespers.mp3',vol:.66,start:28.5954,end:139.9010}, // Suno TS_04_Vespers_Stage: gothic harpsichord metal. Chapter III only
  bubastis:{file:'title.mp3',vol:.62,start:.05,end:46.2},                             // the title theme, softer: the gentlest song there is, under the results of every level
  mourn:{file:'temple.mp3',vol:.22,start:5.0968,end:176.1932},                                 // the same, hardly there: the morning after, in the empty temple
  inferno:{file:'inferno.mp3',vol:.6,start:24.4042,end:144.4591},               // Level IX. Jonathan's "Per me si va ne la città dolente" (Suno, July 2025), the gate of Dante's Hell. The longer take: the House of Retention
  constipator:{file:'constipator.mp3',vol:.64,start:1.8344,end:182.5172},      // the same words, his remastered take: the Constipator
  mourning:{file:'mourning.mp3',vol:.72,start:11.5751,end:122.1199},     // Level VI, the fight: his "Mourning Palace" (Suno, July 2025): the same Dante again, raw black metal. The take that is loud from the first second
  mourning2:{file:'mourning2.mp3',vol:.72,start:27.4228,end:114.5009},   // Level VI, the streets: the take that starts slowly and builds
  arena:{file:'arena.mp3',vol:.62,start:17.7749,end:146.8312},             // TS_07_Arena_Stage. Level V
  wherewolf:{file:'wherewolf.mp3',vol:.62,start:28.5722,end:142.7976},     // TS_08_Arena_Boss
  lagoon:{file:'lagoon.mp3',vol:.62,start:0.5921,end:168.6499},           // TS_09_Lagoon_Stage. Level VII
  creature:{file:'creature.mp3',vol:.62,start:26.4591,end:124.7556},       // TS_10_Lagoon_Boss
  temple:{file:'temple.mp3',vol:.42,start:5.0968,end:176.1932},           // TS_11_Temple_Sunset. Level VIII: the temple, where nothing attacks
  tombs:{file:'tombs.mp3',vol:.62,start:25.6232,end:115.2232},             // TS_12_Tombs_Stage: the tombs under it
  mummie:{file:'mummie.mp3',vol:.62,start:15.8012,end:152.3712},           // TS_13_Mummie_Boss
  lastroad:{file:'lastroad.mp3',vol:.62,start:27.1906,end:158.3889},       // TS_15_Last_Road. Level X
  asleep:{file:'asleep.mp3',vol:.6,start:15.9289,end:106.8301},            // TS_16_A_Thousand_Asleep: inside Frankula
  victory:{file:'victory.mp3',vol:.7,once:true,then:'bubastis'},
};
// Which song plays where. Every level has its own songs and no song belongs to two levels (Jonathan, December 29: "I want everything to have its own thing"). Only the brothers' theme, the title and the victory may return.
// Level I: Suno stage, the brothers' own theme for Frankula, first stage theme after him, Suno boss for Dracenstein
const TUNES={2:['descent','descentboss'],3:['vespers','countess','dread'],4:['pass','snowman'],5:['arena','wherewolf'],6:['mourning2','mourning'],7:['lagoon','creature'],8:['temple','mummie','tombs'],9:['inferno','constipator'],10:['lastroad','brothers']}; // [road, fight, second half of the road]
const tune=(kind,s=G.save)=>{const t=TUNES[s.ch];return!t?kind==='boss'?(s.boss1?'boss':'brothers'):s.boss1?'stage2':'stage':kind==='boss'?s.ch===2&&s.depth%6===0?'boss2':t[1]:t[2]&&(s.ch===3?s.cp||s.mid:s.mid)?t[2]:t[0]};
// The version is the ?v= number in index.html, and version.json must say the same. A page a phone has kept too long sees a newer one there and reloads itself, but never in the middle of a game.
const VER=+(((document.currentScript||{}).src||'').match(/v=(\d+)/)||[])[1]||0;
async function newer(){if(!VER||!/github\.io$/.test(location.hostname))return;try{const v=(await(await fetch('version.json?'+Date.now(),{cache:'no-store'})).json()).v;if(v>VER&&sessionStorage.getItem('turdslinger.tried')!=v&&!/play|ready|pause|results|pick/.test(G.mode)&&document.getElementById('codes').hidden){sessionStorage.setItem('turdslinger.tried',v);location.replace('./?v='+v)}}catch(e){}}
addEventListener('load',newer);document.addEventListener('visibilitychange',()=>{if(!document.hidden)newer()});

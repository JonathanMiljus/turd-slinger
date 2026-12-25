// Tuning numbers. Change game feel here first. Units: game pixels, 60 ticks per second.
const T=16, VH=270, ATLAS_SCALE=2;
const CFG={
  run:2.15, walk:1.05, accel:.32, friction:.36, gravity:.29, maxFall:6.4,
  jump:6.15, gasJump:5.7, coyote:7, jumpBuffer:8, dashSpeed:5.2, dashTime:13, dashCooldown:34,
  hp:100, vialHp:20, hurtIframes:70, bileRegen:.2,
};
// ground covered by one full stride cycle, in game pixels. The feet are locked to this: raise it if he skates forward, lower it if he skates back.
const STRIDE={run:98,walk:64,thrall:44,skeleton:42,frankula:112};
// names: one per evolution. sup: the super attack this spell unleashes at half a gold bar.
const SPELLS=[
  {id:'sling',  names:['Sling','Twin Sling','Plague Rope'],                              sup:'Torrent',   cost:0,  every:11, icon:0},
  {id:'spatter',names:['Spatter','Splatterstorm','Blight Bloom'],                        sup:'Brown Tide',cost:13, every:24, icon:5},
  {id:'weight', names:['The Great Weight','The Greater Weight','The Final Weight'],      sup:'Monolith',  cost:26, every:42, icon:2},
];
const EVOLVE=[0,130,430];   // damage dealt with a spell before it reaches forms I, II, III
const SUPER_COST=50;        // half the gold bar. A full bar becomes the Reckoning instead.
// loop points in seconds, printed by tools/loop_music.py
const MUSIC={
  title:{file:'title.mp3',vol:.8},
  stage:{file:'stage.mp3',vol:.62,start:27.1209,end:94.7219},
  dusk:{file:'dusk.mp3',vol:.7,start:28.1658,end:123.0681},        // Jonathan's Suno harpsichord motif from the witches video
  dread:{file:'dread.mp3',vol:.62,start:7.86,end:177.1587},        // same video, Symphonic Dread
  countess:{file:'countess.mp3',vol:.62,start:23.4057,end:91.2457},
  boss:{file:'boss.mp3',vol:.62,start:23.0226,end:78.7233},
  victory:{file:'victory.mp3',vol:.7,once:true},
};

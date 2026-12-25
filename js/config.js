// Tuning numbers. Change game feel here first. Units: game pixels, 60 ticks per second.
const T=16, VH=270, ATLAS_SCALE=2;
const CFG={
  run:2.15, accel:.32, friction:.36, gravity:.29, maxFall:6.4,
  jump:6.15, gasJump:5.7, coyote:7, jumpBuffer:8, dashSpeed:5.2, dashTime:13, dashCooldown:34,
  hp:100, vialHp:20, hurtIframes:70, bileRegen:.2,
};
const SPELLS=[
  {id:'sling',  name:'Sling',           cost:0,  every:11, icon:0},
  {id:'spatter',name:'Spatter',         cost:13, every:24, icon:5},
  {id:'weight', name:'The Great Weight',cost:26, every:42, icon:2},
];
// loop points in seconds, printed by tools/loop_music.py
const MUSIC={
  title:{file:'title.mp3',vol:.8},
  stage:{file:'stage.mp3',vol:.62,start:27.1209,end:94.7219},
  boss:{file:'boss.mp3',vol:.62,start:23.0226,end:78.7233},
  victory:{file:'victory.mp3',vol:.7,once:true},
};

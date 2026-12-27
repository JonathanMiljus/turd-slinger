// LEVEL 1: "Beneath the Aqueduct". Pure data + a tiny builder. All coordinates are TILES (16 px); y grows downward.
// Tile codes: 0 air, 1 stone, 2 one-way ledge, 3 cracked wall (The Great Weight breaks it), 4 spikes, 5 holy water, 6 closed gate
const LW=340, LH=60, map=new Uint8Array(LW*LH);
const LEVEL={ id:1, w:LW,
  zone:(x,y)=>x>=226*T?'lab':(y>43.5*T&&x>70*T&&x<169*T)?'sewer':'road',
  scale:(f,x)=>{if(x>=226)f.hp=Math.round(f.hp*1.8)},                  // the laboratory breeds them tougher
  sanctums:[{x:7,y:40},{x:87,y:55},{x:174,y:40},{x:291,y:22}],          // outhouse checkpoints; index = save slot id
  cats:[{x:40,y:30,f:6},{x:76,y:26,f:8},{x:74,y:55,f:9},{x:111,y:40,f:10},{x:245,y:24,f:8},{x:281,y:34,f:10}], // the 7th is Dracenstein's
  vials:[{x:103,y:26},{x:287,y:34}],
  relics:[{id:'spatter',x:92,y:55,f:14},{id:'gas',x:159,y:55,f:13,ped:1}],
  walls:[],                                                             // cracked wall groups, filled by crack()
  movers:[{x:134,y:53,w:3,dx:5,p:260},{x:258,y:24,w:3,dx:5,p:240},{x:276,y:22,w:3,dx:3,p:200}],
  urns:[[17,40],[35,33],[63,40],[84,40],[90,55],[118,55],[131,55],[154,55],[120,40],[156,40],[180,40],[182,40],[231,40],[243,40],[255,35],[272,22],[273,34],[295,22]],
  enemies:[ // [type, x, y]
    ['thrall',20,40],['thrall',29,40],['bat',36,27],['thrall',41,40],['bat',52,33],['skeleton',58,37],['thrall',65,40],
    ['bat',75,30],['skeleton',79,34],['bat',84,28],['thrall',92,40],['bat',74,22],['gargoyle',97,26],['thrall',100,26],
    ['thrall',104,55],['bat',111,49],['skeleton',116,53],['bat',123,49],['thrall',128,55],['thrall',131,55],['bat',138,49],['bat',143,49],['skeleton',148,55],
    ['gargoyle',122,40],['thrall',128,40],['skeleton',134,37],['gargoyle',142,40],['thrall',152,40],['bat',158,34],['skeleton',180,40],
    ['thrall',233,40],['skeleton',246,40],['bat',254,30],['gargoyle',262,31],['bat',256,20],['bat',263,18],
    ['thrall',270,22],['skeleton',274,22],['gargoyle',286,22],['skeleton',274,34],['thrall',279,34],
  ],
  decor:[ // [prop frame, x, y, flip]
    [2,14,40],[4,18,40],[4,23,40,1],[5,33,40],[2,50,40],[4,66,40],[2,90,40],[5,102,40],[4,94,40],
    [2,116,40],[5,126,40,1],[4,130,40],[4,139,40,1],[2,148,40],[4,155,40],[4,160,40,1],[2,171,40],[5,184,40],[2,192,40],[2,220,40],
    [2,231,40],[16,243,40],[17,249,40],[17,269,22],[16,284,22],[2,296,22],[17,302,22],[16,309,22],[16,327,22,1],[17,334,22],[17,271,34],[16,284,34],
  ],
  arenas:{frank:{x0:188,x1:223,y:40,gates:[[187,24,16],[224,24,16]],trigger:195},drac:{x0:300,x1:335,y:22,gates:[[299,16,6]],trigger:307}},
  hints:[ // shown once when the hero enters [x0,y0,x1,y1]
    {r:[8,30,16,41],touch:'Left thumb moves. Hold SLING to attack, push the stick up to aim up.',key:'Arrows or WASD move and aim. Hold J to sling. K or Space jumps.'},
    {r:[42,20,50,41],touch:'DASH passes straight through harm.',key:'Shift or L dashes straight through harm.'},
    {r:[54,20,64,41],touch:'Hold the stick down and jump to drop through ledges.',key:'Hold down and jump to drop through ledges.'},
    {r:[90,30,104,41],touch:'The wall is sealed. The way on is below.',key:'The wall is sealed. The way on is below.'},
    {r:[106,44,112,56],touch:'Holy water. He does not care for it.',key:'Holy water. He does not care for it.'},
    {r:[229,28,238,41],touch:'Cracked stone. Bring The Great Weight. Tap SWAP until it is ready.',key:'Cracked stone. Bring The Great Weight. Q or E changes the spell, U throws it.'},
    {r:[20,20,34,41],touch:'Tap JUMP again in the air. The gas will carry him.',key:'Press jump again in the air. The gas will carry him.'},
    {r:[152,46,157,56],touch:'Carved over the scarab: “Nothing shall be withheld forever.”',key:'Carved over the scarab: “Nothing shall be withheld forever.”',tell:'Nothing shall be withheld forever.'},
  ],
};
(function build(){
  const fill=(x,y,w,h,t=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<LW&&j<LH)map[j*LW+i]=t};
  const carve=(x,y,w,h)=>fill(x,y,w,h,0), ledge=(x,y,w)=>fill(x,y,w,1,2);
  const crack=(x,y,w,h)=>{fill(x,y,w,h,3);LEVEL.walls.push({x,y,w,h})};
  // the broken road
  fill(0,40,LW,20);fill(0,0,2,40);
  ledge(24,36,5);ledge(31,33,5);ledge(38,30,5);carve(44,40,4,4);fill(44,43,4,1,4);fill(56,37,5,3);
  // the arches
  fill(70,36,2,4);ledge(74,37,3);fill(78,34,2,6);ledge(81,37,2);ledge(84,34,2);fill(86,32,2,8);ledge(88,35,2);ledge(90,37,3);
  fill(72,26,11,2);fill(91,26,16,2);fill(105,4,4,36);
  // the descent and the sewer
  carve(96,40,5,15);ledge(98,51,3);ledge(96,48,3);ledge(98,45,3);ledge(96,42,2);
  carve(84,46,12,9);carve(71,50,11,5);crack(82,51,2,4);carve(101,47,51,8);
  fill(108,55,4,2,5);fill(120,55,6,2,5);fill(134,55,8,2,5);ledge(122,52,2);fill(115,53,3,2);
  carve(152,45,17,10);carve(165,40,4,5);ledge(165,49,4);ledge(165,43,4);
  // the courtyard and the alley of the silver bell
  fill(133,37,4,3);fill(145,37,2,3);ledge(196,36,5);ledge(211,36,5);
  // the cathedral laboratory
  fill(226,4,114,56);carve(226,34,3,6);carve(229,30,22,10);crack(238,30,2,10);
  carve(251,14,16,26);ledge(253,35,4);ledge(260,31,5);ledge(252,27,4);carve(243,20,7,4);crack(250,20,1,4);
  carve(267,12,31,10);carve(276,22,6,5);carve(270,27,20,7);carve(267,30,3,4);
  carve(298,16,2,6);carve(300,4,36,18);ledge(306,18,5);ledge(325,18,5);
})();
const zoneAt=(x,y)=>LEVEL.zone(x,y);

const SCRIPT={
  open:[['slinger','They took a cat.'],['slinger','They took Mr. Meow Meow.'],['slinger','That was a mistake.']],
  frank:[['slinger','Where’s the cat?','vo_cat'],['frankula','What cat?'],['','A small silver bell rolls across the cobblestones.','bell','roll'],['','It is engraved. Small letters. Deep.',0,'engrave'],['slinger','Mr. Meow Meow.',0,'engrave'],
    ['dracenstein','You sentimental creatures. You slaughter cattle by the thousands, yet mourn a single insignificant feline.'],
    ['dracenstein','Tell me, magician. Do you understand what it means to hunger for three hundred years? To consume without relief?'],
    ['slinger','No.'],['dracenstein','Frankula. Bring him to my laboratory. I require only the lower half.'],['frankula','Brother… he’s doing the thing.','vo_brother']],
  frankEnd:[['frankula','Brother… if we are dead… why am I still hungry?'],['slinger','Ask your brother.'],['','He leaves something heavy behind.']],
  drac:[['dracenstein','I have conquered mortality. And yet this vulgar little magician commands the one faculty that continues to elude me.','vo_conquered'],
    ['slinger','I’ve had enough.'],['dracenstein','I will open you, and I will find it, and I will be whole.'],['slinger','This is going to be unpleasant.']],
  dracMid:[['dracenstein','Enough. FRANKULA!'],['frankula','I came back, brother. I still feel funny.']],
  end:[['dracenstein','Three hundred years. And now… something moves.',0,'weep'],['frankula','Brother? Why are you crying?'],['dracenstein','Because it is beautiful, you imbecile.',0,'weep'],
    ['','Behind the machines, a cage. Inside it, a silver bell.','bell','cage'],['slinger','There you are.','m_late','out']],
};

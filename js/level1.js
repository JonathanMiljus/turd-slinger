// LEVEL 1: "Beneath the Aqueduct". Pure data + a tiny builder. All coordinates are TILES (16 px); y grows downward.
// Tile codes: 0 air, 1 stone, 2 one-way ledge, 3 cracked wall (The Great Weight breaks it), 4 spikes, 5 holy water, 6 closed gate
// Since version 43 this level is three times as long and twice as tall as the others (Jonathan and Jake, December 31). LW and LH are the size of the level being played: useLevel() in js/descent.js sets them. W0 and H0 are the size of every other level.
const W0=340, H0=60, W1=960, H1=128;
let LW=W1, LH=H1;const map=new Uint8Array(W1*H1);
// The way: the road, UP the pier (42 tiles), over the broken aqueduct (or along the low road under it), DOWN to the arches, the sewer, DOWN the drop, the cistern, UP the shaft with the water behind him, the graves, Frankula, the laboratory, DOWN the waste shaft, UP the bell tower (58 tiles), Dracenstein.
// The rooms of the first version are all here, moved: road +0,+40. Arches and sewer +200,+40. Laboratory +462,+40.
const A=(L,dx,dy)=>L.map(([k,x,y,...r])=>[k,x+dx,y+dy,...r]);
const LEVEL={ id:1, w:W1, lw:W1, lh:H1,
  zone:(x,y)=>x>=688*T?'lab':(y>83.5*T&&x>270*T&&x<600*T)?'sewer':'road',
  scale:(f,x)=>{f.hp=Math.round(f.hp*(x>=688?1.8:x>=360?1.25:1))},      // the laboratory breeds them tougher
  // outhouse checkpoints; index = save slot id. The first four are the old ones, so old saves and codes still land in the right place
  sanctums:[{x:7,y:80},{x:287,y:95},{x:634,y:80},{x:753,y:62},{x:108,y:38},{x:188,y:38},{x:374,y:118},{x:472,y:118},{x:507,y:80},{x:842,y:98},{x:855,y:69},{x:905,y:40}],
  cats:[{x:40,y:70,f:6},{x:143,y:23,f:8},{x:274,y:95,f:9},{x:436,y:101,f:10},{x:707,y:64,f:8},{x:743,y:74,f:10}], // the 7th is Dracenstein's
  vials:[{x:303,y:66},{x:749,y:74},{x:206,y:80},{x:563,y:91}],
  relics:[{id:'spatter',x:292,y:95,f:14},{id:'gas',x:357,y:95,f:13,ped:1}],
  walls:[],                                                             // cracked wall groups, filled by crack()
  movers:[{x:334,y:93,w:3,dx:5,p:260},{x:720,y:64,w:3,dx:5,p:240},{x:738,y:62,w:3,dx:3,p:200},{x:153,y:38,w:3,dx:10,p:280},{x:855,y:57,w:3,dx:13,p:300}],
  urns:[[17,80],[35,73],[63,80],[84,80],[96,61],[113,38],[146,23],[170,38],[210,38],[238,38],[122,80],[180,80],[236,80],
    [284,80],[290,95],[318,95],[331,95],[354,95],[358,118],[390,118],[433,101],[452,118],[480,118],[514,80],[572,91],[606,69],[640,80],[642,80],
    [693,80],[705,80],[717,75],[734,62],[735,74],[757,62],[770,62],[812,98],[848,98],[870,69],[880,40],[899,40]],
  enemies:[ // [type, x, y]
    // the road
    ['thrall',20,80],['thrall',29,80],['bat',36,67],['thrall',41,80],['bat',52,73],['skeleton',58,77],['thrall',65,80],
    // up the pier
    ['thrall',92,80],['bat',88,72],['bat',94,66],['skeleton',84,61],['bat',86,52],['bat',95,46],
    // over the aqueduct
    ['skeleton',116,38],['bat',125,31],['skeleton',134,38],['thrall',148,38],['bat',160,30],['skeleton',170,38],['thrall',184,38],['bat',199,31],['bat',208,30],['gargoyle',217,38],['skeleton',231,38],['thrall',241,38],['gargoyle',150,23],
    // the low road
    ['thrall',118,80],['thrall',126,80],['skeleton',146,80],['bat',152,73],['thrall',170,80],['skeleton',182,80],['skeleton',201,80],['skeleton',210,80],['bat',214,73],['thrall',233,80],['thrall',240,80],
    // the drop
    ['bat',256,48],['bat',262,60],['bat',255,68],
    ...A([['skeleton',79,34],['bat',84,28],['thrall',92,40],['bat',74,22],['gargoyle',97,26],['thrall',100,26],
    ['thrall',104,55],['bat',111,49],['skeleton',116,53],['bat',123,49],['thrall',128,55],['thrall',131,55],['bat',138,49],['bat',143,49],['skeleton',148,55]],200,40),
    // the cistern
    ['bat',364,104],['thrall',382,118],['skeleton',391,118],['thrall',400,118],['bat',407,108],['skeleton',413,118],['bat',420,108],['thrall',427,118],['thrall',431,101],['skeleton',440,118],
    ['thrall',448,118],['thrall',452,118],['skeleton',462,118],['bat',459,108],['thrall',467,118],['bat',490,104],['bat',496,94],
    // the graves
    ['gargoyle',519,80],['thrall',524,80],['skeleton',527,77],['gargoyle',538,80],['thrall',547,80],['skeleton',557,74],['thrall',563,74],['bat',552,68],['thrall',568,91],['thrall',573,91],
    ['skeleton',590,80],['thrall',598,80],['skeleton',604,69],['thrall',610,80],['gargoyle',618,80],['bat',596,66],['skeleton',626,80],
    // the laboratory
    ...A([['thrall',233,40],['skeleton',246,40],['bat',254,30],['gargoyle',262,31],['bat',256,20],['bat',263,18],['thrall',270,22],['skeleton',274,22],['gargoyle',286,22],['skeleton',274,34],['thrall',279,34]],462,40),
    ['skeleton',772,62],['thrall',784,62],['gargoyle',790,62],['thrall',796,62],['skeleton',802,62],['bat',812,72],['bat',816,84],['thrall',820,98],['skeleton',828,98],['thrall',834,98],
    ['bat',862,90],['bat',868,82],['skeleton',867,69],['bat',858,60],['gargoyle',866,51],['bat',868,46],['skeleton',884,40],['gargoyle',890,40],['thrall',895,40],['skeleton',900,40],
  ],
  decor:[ // [prop frame, x, y, flip]
    [2,14,80],[4,18,80],[4,23,80,1],[5,33,80],[2,50,80],[4,66,80],[2,72,80],
    [2,106,38],[5,133,38],[2,149,38],[4,169,38],[2,186,38],[5,216,38,1],[2,236,38],[2,107,80],[4,121,80],[5,143,80],[2,167,80],[4,180,80,1],[4,197,80],[5,204,80],[2,226,80],[4,238,80],[2,262,80],
    [2,290,80],[5,302,80],[4,294,80],[2,372,118],[16,386,118],[2,470,118],
    [2,512,80],[5,522,80,1],[4,530,80],[4,535,80,1],[2,544,80],[4,554,77],[4,559,74],[5,563,74],[4,567,77,1],[4,584,80],[2,592,80],[4,599,80,1],[4,607,80],[5,614,80],[4,622,80],[2,630,80],[5,644,80],[2,654,80],[2,682,80],[4,566,91],[4,571,91,1],
    ...A([[2,231,40],[16,243,40],[17,249,40],[17,269,22],[16,284,22],[2,296,22],[17,271,34],[16,284,34]],462,40),
    [17,766,62],[16,783,62],[17,799,62],[2,804,62],[16,811,98],[17,826,98],[2,839,98],[2,853,69],[17,871,69],[17,879,40],[16,893,40],[2,903,40],[2,912,40],[17,918,40],[16,925,40],[16,943,40,1],[17,950,40],
  ],
  arenas:{frank:{x0:650,x1:685,y:80,gates:[[649,64,16],[686,64,16]],trigger:657},drac:{x0:916,x1:951,y:40,gates:[[915,34,6]],trigger:923}},
  cage:949, heavy:668, iron:687,                                         // Dracenstein's cage, what Frankula was standing on, the gate behind him
  // what the place itself does to people. js/hazards.js. All of it hurts whoever is in the way, his enemies too
  haz:[
    // the pier
    {k:'crumble',x:91,y:68,w:6},{k:'crumble',x:82,y:55,w:6},{k:'crumble',x:91,y:46,w:6},{k:'jet',x:80,y:67,d:'right',len:8,p:200},{k:'jet',x:100,y:50,d:'left',len:8,p:200,ph:90},
    // the broken aqueduct: it falls down under him
    {k:'crumble',x:120,y:38,w:3},{k:'crumble',x:124,y:38,w:3},{k:'crumble',x:128,y:38,w:3},
    {k:'frame',x0:136,x1:147,y:26,floor:38},{k:'censer',x:141.5,y:26,len:9,p:170},
    {k:'jet',x:174,y:38,d:'up',len:7,p:180},{k:'jet',x:178,y:38,d:'up',len:7,p:180,ph:120},{k:'jet',x:182,y:38,d:'up',len:7,p:180,ph:60},
    ...[196,200,204,208,212].map(x=>({k:'crumble',x,y:x===204?35:38,w:3})),
    {k:'frame',x0:219,x1:233,y:26,floor:38},{k:'censer',x:223,y:26,len:9,p:180},{k:'censer',x:229,y:26,len:9,p:180,ph:1.6},
    // the drop to the arches
    {k:'gas',x:256,y:50},{k:'gas',x:264,y:58},{k:'gas',x:254,y:66},
    // the low road
    {k:'gas',x:123,y:76},{k:'jet',x:150,y:62,d:'down',len:18,p:210},{k:'gas',x:203,y:76},{k:'jet',x:228,y:62,d:'down',len:18,p:210,ph:100},
    // the cistern
    {k:'jet',x:398,y:102,d:'down',len:16,p:190},{k:'jet',x:413,y:102,d:'down',len:16,p:190,ph:95},{k:'jet',x:429,y:102,d:'down',len:16,p:190,ph:40},
    {k:'gas',x:450,y:113},{k:'gas',x:456,y:110},{k:'gas',x:464,y:113},{k:'gas',x:468,y:110},
    {k:'flood',x0:482,x1:502,y0:118,y1:81,v:.56,gate:[482,108,10]},{k:'crumble',x:484,y:103,w:6},{k:'crumble',x:492,y:94,w:6},
    // the graves
    {k:'gas',x:548,y:75},{k:'gas',x:561,y:69},{k:'gas',x:570,y:87},{k:'gas',x:566,y:86},
    {k:'frame',x0:586,x1:624,y:67,floor:80},{k:'censer',x:594,y:67,len:10,p:180},{k:'censer',x:602,y:67,len:10,p:180,ph:1.2},{k:'censer',x:616,y:67,len:10,p:160,ph:2.4},
    // the laboratory washes its floors
    {k:'jet',x:768,y:62,d:'up',len:8,p:170},{k:'jet',x:787,y:48,d:'down',len:14,p:170,ph:60},{k:'jet',x:793,y:48,d:'down',len:14,p:170,ph:110},
    {k:'gas',x:812,y:70},{k:'gas',x:816,y:78},{k:'gas',x:811,y:86},{k:'censer',x:823,y:86,len:9,p:170},{k:'censer',x:832,y:86,len:9,p:170,ph:1.6},
    // the bell tower
    {k:'jet',x:852,y:90,d:'right',len:9,p:200},{k:'jet',x:874,y:81,d:'left',len:9,p:200,ph:100},{k:'crumble',x:864,y:86,w:6},{k:'crumble',x:855,y:77,w:6},
    {k:'crumble',x:855,y:63,w:6},{k:'jet',x:874,y:52,d:'left',len:9,p:190,ph:50},{k:'crumble',x:864,y:48,w:6},{k:'censer',x:863,y:24,len:13,p:200},
    {k:'jet',x:888,y:28,d:'down',len:12,p:170},{k:'jet',x:897,y:28,d:'down',len:12,p:170,ph:85},
  ],
  hints:[ // shown once when the hero enters [x0,y0,x1,y1]
    {r:[8,70,16,81],touch:'Left thumb moves. Hold SLING to attack, push the stick up to aim up.',key:'Arrows or WASD move and aim. Hold J to sling. K or Space jumps.'},
    {r:[42,60,50,81],touch:'DASH passes straight through harm.',key:'Shift or L dashes straight through harm.'},
    {r:[54,60,64,81],touch:'Hold the stick down and jump to drop through ledges.',key:'Hold down and jump to drop through ledges.'},
    {r:[290,70,304,81],touch:'The wall is sealed. The way on is below.',key:'The wall is sealed. The way on is below.'},
    {r:[306,84,312,96],touch:'Holy water. He does not care for it.',key:'Holy water. He does not care for it.'},
    {r:[691,68,700,81],touch:'Cracked stone. Bring The Great Weight. Tap SWAP until it is ready.',key:'Cracked stone. Bring The Great Weight. Q or E changes the spell, U throws it.'},
    {r:[20,60,34,81],touch:'Tap JUMP again in the air. The gas will carry him.',key:'Press jump again in the air. The gas will carry him.'},
    {r:[350,86,356,96],touch:'Carved over the scarab: “Nothing shall be withheld forever.”',key:'Carved over the scarab: “Nothing shall be withheld forever.”',tell:'Nothing shall be withheld forever.'},
    {r:[77,70,86,81],touch:'The road is broken. The aqueduct is not, yet. Go up.',key:'The road is broken. The aqueduct is not, yet. Go up.'},
    {r:[112,30,119,39],touch:'These stones are tired. Do not stand on them.',key:'These stones are tired. Do not stand on them.'},
    {r:[168,30,173,39],touch:'A burst pipe. The water is hot, and very clean.',key:'A burst pipe. The water is hot, and very clean.'},
    {r:[443,104,448,119],touch:'Old air. It has waited a long time for somebody to sling at it.',key:'Old air. It has waited a long time for somebody to sling at it.'},
    {r:[105,70,116,81],touch:'The low road. It goes the same way, through more people.',key:'The low road. It goes the same way, through more people.'},
    {r:[852,90,860,99],touch:'The bell tower. Dracenstein is at the top of it.',key:'The bell tower. Dracenstein is at the top of it.'},
  ],
};
(function build(){
  const fill=(x,y,w,h,t=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<LW&&j<LH)map[j*LW+i]=t};
  const carve=(x,y,w,h)=>fill(x,y,w,h,0), ledge=(x,y,w)=>fill(x,y,w,1,2);
  const crack=(x,y,w,h)=>{fill(x,y,w,h,3);LEVEL.walls.push({x,y,w,h})};
  // a climb: ledges left and right, three apart, from floor y0 up to y1. skip: rows that have something else
  const rungs=(xa,xb,y0,y1,w=6,skip=[])=>{for(let y=y0-3,i=0;y>y1;y-=3,i++)if(!skip.includes(y))ledge(i%2?xb:xa,y,w)};
  // the broken road
  fill(0,80,LW,LH-80);fill(0,0,2,80);
  ledge(24,76,5);ledge(31,73,5);ledge(38,70,5);carve(44,80,4,4);fill(44,83,4,1,4);fill(56,77,5,3);
  // UP: the pier. Hollow, and somebody has taken the stairs
  fill(76,30,28,50);carve(80,33,20,47);carve(76,74,4,6);carve(100,33,4,5);
  rungs(82,91,80,61);ledge(80,61,20);rungs(91,82,61,38);ledge(94,38,6);ledge(82,40,6);
  carve(76,55,4,6);ledge(69,61,7);ledge(71,57,4);
  // the broken aqueduct, forty-two tiles up. Under it, the low road
  fill(104,38,16,2);fill(131,38,21,2);fill(167,38,28,2);fill(216,38,34,2);ledge(137,30,4);ledge(137,34,3);ledge(140,23,12);ledge(133,27,4);
  for(const x of[132,168,190,218,246]){fill(x,40,4,40);carve(x,74,4,6)}
  rungs(174,182,80,38,5);carve(180,38,5,2);ledge(180,38,5);              // the way back up
  fill(148,60,5,2);fill(226,60,5,2);                                     // what the pipes hang from
  // DOWN to the arches
  ledge(257,46,5);ledge(251,54,5);ledge(261,62,5);ledge(251,70,5);ledge(258,76,4);
  // the arches
  fill(270,76,2,4);ledge(274,77,3);fill(278,74,2,6);ledge(281,77,2);ledge(284,74,2);fill(286,72,2,8);ledge(288,75,2);ledge(290,77,3);
  fill(272,66,11,2);fill(291,66,16,2);fill(305,0,4,80);
  // the descent and the sewer
  carve(296,80,5,15);ledge(298,91,3);ledge(296,88,3);ledge(298,85,3);ledge(296,82,2);
  carve(284,86,12,9);carve(271,90,11,5);crack(282,91,2,4);carve(301,87,51,8);
  fill(308,95,4,2,5);fill(320,95,6,2,5);fill(334,95,8,2,5);ledge(322,92,2);fill(315,93,3,2);
  carve(352,85,17,10);
  // DOWN the drop, into the cistern
  carve(362,95,5,23);ledge(362,95,5);ledge(362,101,2);ledge(365,106,2);ledge(362,112,2);carve(356,104,40,14);
  carve(396,102,46,16);fill(404,118,6,2,5);fill(416,118,8,2,5);ledge(419,114,3);fill(410,116,2,2);
  ledge(433,114,4);ledge(438,110,4);ledge(433,106,4);carve(428,93,14,8);carve(436,101,4,1);ledge(436,101,4);
  carve(442,104,40,14);fill(454,115,4,3);ledge(460,113,4);ledge(446,113,3);
  // UP the shaft, with the water behind him
  carve(482,84,20,34);rungs(484,492,118,82);carve(486,80,12,4);ledge(486,80,12);ledge(488,83,6);
  // the graves
  fill(525,77,4,3);fill(540,77,2,3);fill(552,77,17,3);fill(556,74,9,3);
  carve(560,84,22,7);carve(578,80,4,4);ledge(578,80,4);ledge(578,87,3);ledge(579,84,3);
  ledge(588,76,5);ledge(595,72,5);ledge(602,69,9);ledge(613,73,5);
  ledge(658,76,5);ledge(673,76,5);
  // the cathedral laboratory
  fill(688,0,LW-688,LH);carve(688,74,3,6);carve(691,70,22,10);crack(700,70,2,10);
  carve(713,54,16,26);ledge(715,75,4);ledge(722,71,5);ledge(714,67,4);carve(705,60,7,4);crack(712,60,1,4);
  carve(729,52,31,10);carve(738,62,6,5);carve(732,67,20,7);carve(729,70,3,4);
  // the washroom
  carve(760,56,2,6);carve(762,48,44,14);carve(775,62,6,3);fill(775,64,6,1,4);ledge(777,58,3);ledge(784,57,5);ledge(797,57,5);
  // DOWN the waste shaft
  carve(806,56,2,6);carve(808,50,12,48);ledge(808,62,3);ledge(815,68,5);ledge(808,75,5);ledge(815,82,5);ledge(808,89,5);
  carve(808,86,44,12);
  // UP the bell tower
  carve(852,24,22,74);rungs(855,864,98,69);ledge(852,69,22);rungs(864,855,69,40,6,[57]);ledge(868,40,6);ledge(864,42,5);
  carve(874,33,3,7);carve(876,28,38,12);ledge(882,36,4);
  // where Dracenstein is
  carve(914,34,2,6);carve(916,22,36,18);ledge(922,36,5);ledge(941,36,5);
  // stones that give way are ledges until they do
  for(const h of LEVEL.haz)if(h.k==='crumble')ledge(h.x,h.y,h.w);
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

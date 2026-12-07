import { WIDTH, HEIGHT, HOTSPOTS } from './config.js';
import { foundBeams } from './world.js';
import { activeHotspots } from './puzzles.js';
import { paintWallAndLight, paintDomesticDetails } from './painted-details.js';

// A small gouache theatre: opaque brush marks, coloured shadows and carved silhouettes.
let c;
const INK = '#302a36';
function rect(x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
function oval(x,y,rx,ry,color) { c.fillStyle=color; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,Math.PI*2); c.fill(); }
function path(points,color,stroke=null,width=2) {
  c.beginPath(); points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath();
  c.fillStyle=color; c.fill(); if(stroke) {c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
}
function line(points,color,width=2) {c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();}
function text(s,x,y,size=22,color='#f8e4b6',align='left',font='Georgia') {c.fillStyle=color;c.font=`${size}px ${font}`;c.textAlign=align;c.fillText(s,x,y);}
function glow(x,y,r,color) { const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');oval(x,y,r,r,g); }
function star(x,y,r,color='#ffe3a0') {path([[x,y-r],[x+3,y-3],[x+r,y],[x+3,y+3],[x,y+r],[x-3,y+3],[x-r,y],[x-3,y-3]],color);}
function grain(n=1) { const t=Math.sin(n*127.1+311.7)*43758.5453;return t-Math.floor(t); }
function pot(x,y,s,color) {
  oval(x,y+17*s,15*s,6*s,INK);path([[x-15*s,y-18*s],[x+15*s,y-18*s],[x+12*s,y+16*s],[x-10*s,y+16*s]],color,INK,2);
  oval(x,y-18*s,16*s,5*s,color);line([[x-7*s,y-13*s],[x-6*s,y+9*s]],'#ffe0a266',3*s);
}
function plant(x,y,s=1) {
  for(let i=0;i<7;i++) { const a=(i-3)*.38; const ex=x+Math.sin(a)*48*s,ey=y-35*s-Math.cos(a)*40*s;
    line([[x,y],[ex,ey]],'#526b50',3*s);c.save();c.translate(ex,ey);c.rotate(a);oval(0,0,9*s,23*s,i%2?'#668768':'#899467');line([[0,12*s],[0,-14*s]],'#b3b77b',1);c.restore(); }
  pot(x,y+13*s,s,'#b66a51');
}

function room(w) {
  const night=w.phase==='night'&&!w.won;
  const wall=c.createLinearGradient(0,70,0,480);wall.addColorStop(0,night?'#26374f':'#a57c59');wall.addColorStop(1,night?'#34475a':'#dec08a');rect(0,0,1200,600,wall);
  // Plaster wears little broken, dry-brush marks rather than a flat fill.
  for(let i=0;i<1600;i++) {const x=grain(i+7)*1200,y=grain(i+1700)*480;rect(x,y,3+grain(i+80)*24,1+grain(i+5)*3,night?'#aac5cc09':'#f9e0aa15');}
  path([[0,431],[1200,431],[1200,600],[0,600]],night?'#514a49':'#a87550');
  for(let row=0;row<6;row++) {const y=436+row*32;line([[0,y],[1200,y]],'#392e37',3);for(let k=0;k<8;k++){const x=k*183+(row%2)*87;line([[x,y],[x-28,y+32]],'#503a39',2);}}
  for(let i=0;i<130;i++){const x=grain(i+2000)*1200,y=440+grain(i+2200)*160;line([[x,y],[x+30+grain(i)*100,y+2]],night?'#c0a98a12':'#f6ca8820',1);}
  rect(0,415,1200,16,'#49383a');line([[0,419],[1200,419]],night?'#68717b':'#dda771',3);
  // Roof beams converge toward the window, framing the room like a storybook stage.
  path([[0,0],[1200,0],[1200,63],[0,56]],'#3b3037');
  path([[20,0],[89,0],[249,126],[203,137]],'#59403c');line([[39,6],[222,124]],'#98664b',4);
  path([[1157,0],[1200,0],[1200,142],[1041,81]],'#44343a');
  rect(0,74,28,354,'#45363b');line([[23,84],[23,410]],'#8f624b',4);
  rect(1173,61,27,370,'#45363b');
  // Window light is broad and translucent, never hiding the character or clues.
  path([[528,300],[692,300],[957,580],[315,580]],night?'#9bcfdc0c':'#ffdf9023');
  paintWallAndLight(c,night);
  windowPainting(w,night);
  hearth(night,w.hearthLit);
  furniture(w,night);
  paintDomesticDetails(c,night,w.hearthLit);
  if(night) {if(w.hearthLit)glow(311,407,247,'#f9903830');glow(598,206,230,'#90cbe51c');}
  else glow(600,207,280,'#ffdb7018');
}

function windowPainting(w,night) {
  // A pointed arch, split curtains and a sleeping celestial face make the focal point.
  path([[472,352],[472,167],[487,119],[527,87],[600,66],[673,87],[713,119],[728,167],[728,352]],'#483740',INK,5);
  path([[488,336],[488,167],[504,131],[542,105],[600,87],[658,105],[695,131],[712,167],[712,336]],night?'#204c68':'#f3c574');
  c.save();c.beginPath();c.rect(490,120,220,215);c.clip();
  if(night) for(let i=0;i<28;i++)star(494+grain(i+88)*212,120+grain(i+93)*160,1+grain(i)*2,'#c6e5dc');
  path([[488,294],[530,269],[567,290],[617,247],[668,277],[712,251],[712,340],[488,340]],night?'#295b6b':'#ba9c66');
  path([[488,322],[552,300],[623,318],[683,293],[712,307],[712,341],[488,341]],night?'#1b4155':'#80917a');
  c.restore();
  const awake=w.won;glow(600,173,78,night?'#c2e5e443':'#ffe39488');
  if(!night)for(let i=0;i<12;i++){const a=i*Math.PI/6;line([[600+Math.cos(a)*44,173+Math.sin(a)*44],[600+Math.cos(a)*54,173+Math.sin(a)*54]],'#ffe2a2',4);}
  oval(600,173,35,35,night?'#d8e7cb':'#ffdf8d');
  if(night)oval(613,160,30,29,'#204c68');
  else {line([[581,173],[586,awake?168:176],[591,173]],'#92624b',2);line([[609,173],[614,awake?168:176],[619,173]],'#92624b',2);line([[593,189],[600,awake?194:188],[607,189]],'#92624b',2);oval(579,184,6,3,'#e29a6f66');oval(622,184,6,3,'#e29a6f66');}
  rect(594,223,12,116,'#59434a');rect(488,259,225,10,'#59434a');line([[491,269],[708,269]],'#d2a06c',2);
  rect(460,343,280,15,'#513b40');rect(469,343,261,4,'#c49569');
  path([[458,96],[497,94],[504,136],[484,226],[467,267],[472,342],[433,342],[448,233]],night?'#385b6b':'#9b514b',INK,3);
  path([[742,96],[703,94],[696,136],[716,226],[733,267],[728,342],[767,342],[752,233]],night?'#385b6b':'#9b514b',INK,3);
  for(let i=0;i<5;i++){line([[457+i*7,117],[466+i*3,229]],night?'#73a0a044':'#d7956a55',2);line([[744-i*7,117],[735-i*3,229]],night?'#73a0a044':'#d7956a55',2);}
  for(let i=0;i<12;i++) {
    const y=128+i*14;
    line([[450,y],[463,y+3]],night?'#9fbfba35':'#efbf8555',1);
    line([[738,y],[752,y-3]],night?'#9fbfba35':'#efbf8555',1);
  }
  line([[446,238],[480,246]],'#d7b376',5);line([[722,246],[756,238]],'#d7b376',5);
  text(night?'CLICK MOON · TURN TO DAY':'CLICK SUN · TURN TO NIGHT',600,382,18,night?'#bddee3':'#fff0c9','center','sans-serif');
}

function hearth(night,lit) {
  path([[196,174],[403,174],[426,448],[178,448]],night?'#5d5c62':'#8a7c70',INK,4);
  for(let r=0;r<7;r++)for(let j=0;j<4;j++){const x=194+j*53+(r%2?-19:0),y=183+r*37;path([[x+3,y],[x+48,y-3],[x+52,y+29],[x+5,y+31]],night?(j%2?'#626068':'#56565e'):(j%2?'#9c8d78':'#b3a087'),INK,2);line([[x+8,y+4],[x+40,y+2]],'#e9c99933',2);}
  rect(169,254,267,19,'#49373b');rect(161,247,283,12,'#b07c54');line([[167,249],[434,249]],'#e5b67b',3);
  path([[231,427],[231,345],[245,316],[299,303],[357,317],[374,345],[374,427]],'#2b2b34',INK,5);
  path([[247,410],[247,349],[258,330],[300,319],[345,333],[358,352],[358,410]],'#633b37');
  if(lit) {
  glow(303,381,75,'#ff9e4d88');
  path([[260,407],[267,369],[280,386],[289,346],[305,380],[320,339],[324,378],[340,362],[350,407]],'#e68141');
  path([[279,408],[286,383],[299,365],[307,398],[321,375],[333,407]],'#ffc96b');path([[296,408],[307,387],[315,409]],'#fff0aa');
  } else {
    // Keep the banked daytime ember warm, with less pull than the live night fire.
    glow(303,401,night?37:61,night?'#8eb7e74a':'#e7a25338');
    oval(303,402,9,4,night?'#9bcee3':'#c27a4c');
  }
  line([[258,412],[339,397]],'#49343a',8);line([[268,396],[344,414]],'#573b3a',9);
  rect(211,428,185,22,'#4b4146');rect(177,448,250,14,night?'#6c6567':'#b4a087');
  pot(204,229,.65,'#7e9b94');pot(244,230,.8,'#b6704e');pot(384,231,.7,'#8d9e8b');
  // Mantel lantern and three deliberately different ceramic forms.
  rect(296,206,29,36,'#493c40');rect(301,211,19,25,'#f5bc68');line([[297,204],[306,194],[322,205]],'#493c40',3);glow(310,224,28,'#ffbf6455');
  oval(350,230,12,13,'#647e8b');rect(345,208,10,15,'#647e8b');
  plant(165,243,.54);
}

function furniture(w,night) {
  // Low upholstered chair on the left, its curved arms distinct from the hearth.
  oval(109,477,80,19,'#261f3038');
  path([[58,426],[52,329],[65,308],[121,302],[147,324],[154,428]],night?'#594656':'#80544d',INK,5);
  path([[67,407],[64,334],[76,321],[118,318],[135,336],[141,405]],night?'#755b67':'#b47763');
  for(let i=0;i<4;i++)line([[77+i*15,334],[81+i*15,388]],'#ecc28b33',3);
  path([[49,411],[147,402],[165,434],[64,446]],'#966c57',INK,4);
  line([[59,441],[52,481]],'#49383c',9);line([[146,438],[156,477]],'#49383c',9);
  line([[40,375],[52,420]],'#543d3e',10);line([[148,373],[160,422]],'#543d3e',10);line([[35,374],[62,373]],'#bc8a60',8);line([[137,372],[166,372]],'#bc8a60',8);
  path([[77,384],[121,374],[138,411],[94,423]],'#b45d53',INK,2);line([[91,388],[120,409]],'#e4af76',2);line([[102,382],[107,416]],'#e4af76',2);
  plant(56,524,1.05);
  // Portrait: the clock clue is actually painted in the sky.
  rect(746,246,121,132,'#49333c');rect(751,251,111,122,'#c89b63');rect(759,259,95,106,'#66464b');rect(766,266,81,92,night?'#516379':'#83a3a2');
  oval(814,290,15,15,'#f7cf7e');line([[814,290],[814,280]],'#976848',2);line([[814,290],[824,290]],'#976848',2);
  path([[767,335],[788,311],[816,329],[847,317],[847,359],[767,359]],'#617967');path([[790,346],[790,329],[805,316],[820,330],[820,346]],'#b77955');rect(801,334,8,12,'#493b40');
  if(w.beams[0]) {line([[754,250],[745,239]],'#fadd94',3);star(864,257,10);}
  // Pendulum clock, usable after dusk, with hands tied to the actual puzzle state.
  path([[968,233],[977,209],[1008,198],[1039,209],[1048,233],[1040,323],[976,323]],'#634449',INK,4);
  oval(1008,261,35,35,'#d8b77d');oval(1008,261,29,29,'#efe0b2');
  for(let i=0;i<12;i++){const a=i*Math.PI/6;oval(1008+Math.sin(a)*24,261-Math.cos(a)*24,1.7,1.7,'#72514b');}
  const a=w.clockHour*Math.PI/6;line([[1008,261],[1008+Math.sin(a)*17,261-Math.cos(a)*17]],'#65464b',4);line([[1008,261],[1008,238]],'#65464b',2);
  rect(998,301,20,13,'#302d39');oval(1008,309,6,6,'#d2a165');
  // Table, books and teapot. A long spout reads at contact-sheet size.
  oval(1027,486,114,18,'#28233133');line([[952,449],[941,506]],'#4b353b',10);line([[1097,446],[1115,496]],'#4b353b',10);
  path([[922,435],[1105,430],[1140,451],[949,465]],'#91634c',INK,4);line([[934,438],[1103,436]],'#d6a576',3);
  rect(1064,417,53,10,'#4a6672');rect(1071,407,43,10,'#b97f59');rect(1069,402,43,5,'#e0c99b');
  oval(1016,424,33,9,'#644b48');oval(1018,409,25,21,night?'#7a9d9e':'#8caeaa');path([[997,405],[973,389],[981,416],[1001,421]],'#8caeaa',INK,2);c.strokeStyle='#8caeaa';c.lineWidth=7;c.beginPath();c.arc(1042,407,13,-1.5,1.6);c.stroke();oval(1018,390,21,5,'#b4c5b1');oval(1018,384,5,5,'#d6ba7e');
  if(w.hearthLit&&!night)for(let i=0;i<3;i++)line([[1004+i*12,375],[999+i*12,363],[1007+i*12,349]],'#f6e7c477',2);
  plant(1139,380,.8);
  // Woven rug, with a lifted corner after Biscuit's pounce.
  path([[420,489],[759,489],[838,572],[348,572]],night?'#79565f':'#a85f55',INK,3);
  path([[427,500],[752,500],[811,561],[374,561]],night?'#47616a':'#6c8279');
  path([[446,509],[738,509],[780,550],[403,550]],night?'#a37b72':'#c28e6b');
  for(let i=0;i<10;i++){const x=433+i*32;path([[x,529],[x+12,519],[x+24,529],[x+12,540]],night?'#6d5866':'#8d5959');}
  for(let i=0;i<23;i++){line([[358+i*21,574],[354+i*21,581]],'#d0ae8a',2);}
  if(w.catMoved){path([[737,499],[787,526],[743,540]],'#e2bc85',INK,2);if(!w.beams[1]){glow(735,523,46,'#ffda7288');star(735,523,17);}}
  // A few domestic details interrupt the edges without competing with clues.
  rect(878,340,36,74,'#59464a');for(let i=0;i<4;i++)rect(882,345+i*16,27,11,['#9e6e5a','#788b84','#b39a70','#897d8a'][i]);
  text('HOME IS A KIND OF MAGIC',306,164,12,night?'#a4a6a2':'#e2c493','center','sans-serif');
}

function biscuit(w) {
  const x=w.catMoved?Math.min(1035,w.mira.x+104):475,y=w.catMoved?552:531;
  oval(x,y+4,45,11,'#24223045');
  c.save();c.translate(x,y);
  c.strokeStyle='#292b37';c.lineWidth=12;c.beginPath();c.moveTo(-26,-9);c.bezierCurveTo(-76,-8,-58,-52,-43,-35);c.stroke();
  oval(-4,-12,34,23,'#30313d');oval(20,-34,23,22,'#30313d');
  path([[0,-44],[3,-69],[17,-51]],'#30313d');path([[28,-52],[43,-67],[42,-38]],'#30313d');
  path([[7,-52],[8,-60],[14,-50]],'#aa7777');path([[31,-51],[38,-59],[37,-47]],'#aa7777');
  oval(9,-35,4,3,w.phase==='night'?'#c5dc9b':'#d8bd75');oval(29,-35,4,3,w.phase==='night'?'#c5dc9b':'#d8bd75');
  path([[15,-24],[25,-24],[21,-20]],'#cfa79c');path([[5,-16],[19,-12],[14,3],[-2,1]],'#d8d0b9');
  line([[5,-23],[-12,-27]],'#a7a7a5',1);line([[31,-22],[48,-26]],'#a7a7a5',1);
  if(w.catFed) {star(49,-48,6,'#d9b779');}
  c.restore();
}

function mira(w) {
  const x=w.mira.x,y=w.mira.y;
  const step=w.mira.walking?Math.sin(w.pulse*13)*6:0;
  oval(x,y+4,31,9,'#2a23384d');
  c.save();c.translate(x,y);
  // The red scarf's swallowtail is visible outside her body silhouette.
  path([[-9,-106],[-43,-95],[-72,-105],[-61,-89],[-69,-79],[-34,-81],[6,-96]],'#b83d47',INK,2);
  line([[-41,-93],[-61,-97]],'#f09871',3);
  line([[-12,-38],[-15+step,-8]],'#343440',13);line([[11,-38],[12-step,-7]],'#343440',13);
  path([[-22+step,-10],[-5+step,-10],[-5+step,0],[-26+step,0]],'#382b36');path([[5-step,-10],[20-step,-10],[26-step,0],[5-step,0]],'#382b36');
  path([[-20,-101],[15,-102],[26,-42],[-29,-42]],'#3f6370',INK,3);path([[-10,-92],[9,-92],[18,-48],[-17,-48]],'#73929a');
  path([[14,-96],[24,-45],[12,-43],[5,-87]],'#2d4b61');
  line([[-17,-88],[-22,-49]],'#a7b6a4',2);line([[-13,-62],[9,-62]],'#b5b69b77',1);
  for(let i=0;i<3;i++)oval(0,-84+i*13,1.7,1.7,'#e0c99b');
  line([[-18,-93],[-31,-65],[-26,-53]],'#4d7380',12);line([[16,-93],[31,-67],[28,-50]],'#4d7380',12);oval(-26,-50,6,8,'#d6a183');oval(28,-48,6,8,'#d6a183');
  rect(-8,-112,17,17,'#d69e7d');oval(0,-126,21,25,'#d6a183');
  path([[-23,-124],[-22,-145],[-10,-157],[10,-158],[27,-142],[24,-119],[14,-132],[9,-145],[-7,-134]],'#382e3b');
  path([[-21,-143],[-33,-126],[-24,-116],[-19,-128]],'#382e3b');
  oval(8,-126,2.2,2.5,'#3b3340');line([[14,-116],[8,-114]],'#9c5f57',2);
  path([[-19,-108],[16,-109],[19,-99],[-13,-96]],'#d45451',INK,2);line([[-13,-104],[11,-105]],'#ef9a74',2);
  for(let i=0;i<5;i++)line([[-57+i*4,-96],[-60+i*4,-89]],'#efb18666',1);
  if(foundBeams(w)>0&&!w.won){glow(30,-59,43,'#ffda6e55');star(31,-61,11);}
  c.restore();
}

function labels(w) {
  const night=w.phase==='night';
  const positions={hearth:[303,297,w.hearthLit?'WARM · HEARTH':'WAKE · EMBER'],teapot:[1022,354,'LISTEN · TEAPOT'],portrait:[806,222,'LOOK · PORTRAIT'],cat:[468,449,w.catFed?'TALK · BISCUIT':'TALK / FEED'],rug:[674,588,'LIFT · RUG'],clock:[1008,180,'SET · CLOCK']};
  for(const id of activeHotspots(w)){
    if(id==='window')continue;
    if((id==='hearth'||id==='cat')&&!night&&(!w.hover||w.hover.id!==id))continue;
    // The first daylight composition highlights its three story clues. The clock
    // remains usable in either phase, with its explicit prompt revealed at night.
    if(id==='clock' && !night && (!w.hover || w.hover.id!=='clock')) continue;
    let [x,y,s]=positions[id]; let spot=HOTSPOTS[id];
    if(id==='cat' && w.catMoved) {x=Math.min(1035,w.mira.x+104);y=478;spot={x,y:531,radius:45};}
    glow(spot.x,spot.y,spot.radius+8,night?'#9edbd51b':'#ffde841c');
    c.font='bold 19px sans-serif';const tw=c.measureText(s).width+24;rect(x-tw/2,y-20,tw,30,night?'#233542e8':'#49383de8');text(s,x,y,19,night?'#c0e5e1':'#ffe2a0','center','sans-serif');
    oval(x-tw/2+7,y-5,2.5,2.5,night?'#afddd5':'#f6d184');
  }
}

function jar(x,y,w,s=1) {
  c.save();c.translate(x,y);c.scale(s,s);const count=foundBeams(w);
  if(count)glow(0,0,40,'#ffcc7044');
  path([[-18,-24],[18,-24],[16,-14],[23,-5],[21,22],[-21,22],[-23,-5],[-16,-14]],'#83b8b33a','#a9d5cd',2);
  rect(-20,-29,40,8,'#c59a63');line([[-14,-9],[-14,13]],'#e6ecd3',3);
  for(let i=0;i<count;i++)star(-10+i*10,5-(i%2)*8,8,'#ffdc8c');c.restore();
}

function interfacePainting(w,cursor) {
  rect(0,0,1200,77,'#242935ec');line([[24,76],[1176,76]],'#b69a6c',1);
  text('TWILIGHT COTTAGE',34,39,34,'#f7dfae');text('ONE ROOM. TWO TIMES. THREE LOST SUNBEAMS.',36,62,14,'#b5b5ac','left','sans-serif');
  text(w.won?'DAWN / THE LIGHT RETURNS':w.phase==='night'?'II / THE MOONLIT ROOM':'I / THE SUNLIT ROOM',1164,32,15,'#d2c6ae','right','sans-serif');
  text(`${foundBeams(w)} / 3 BEAMS    ·    R RESTART`,1164,57,14,'#a8b9ba','right','sans-serif');
  rect(0,600,1200,150,'#252b36');line([[24,601],[1176,601]],'#a88c63',2);
  text(w.dialogue.speaker.toUpperCase(),33,629,15,'#edb977','left','sans-serif');
  // Wrap by measured width, never clip a story clue.
  c.font='26px Georgia';const words=w.dialogue.text.split(' ');let row='',yy=628;
  for(const word of words){if(c.measureText(row+word).width>1010){text(row,143,yy,26);row='';yy+=27;}row+=word+' ';}text(row,143,yy,26);
  line([[28,660],[1172,660]],'#67747b66',1);
  text('POCKET',34,709,12,'#b0b6b1','left','sans-serif');
  rect(103,671,94,70,'#3b4850');jar(143,702,w,.83);text(`${foundBeams(w)}/3`,181,730,13,'#ffdf9a','right','sans-serif');
  const selected=w.inventory.selected==='fish';rect(259,671,96,70,selected?'#6b6752':'#3b4850');
  path([[282,705],[297,694],[321,696],[333,705],[321,714],[297,716]],'#b8c6b9','#182f3b',2);path([[282,705],[271,693],[271,717]],'#d5ba8d');oval(322,702,2,2,'#27303a');line([[302,698],[308,706],[301,713]],'#698c8b',2);
  text('JAR',208,691,18,'#e5d6b8','left','sans-serif');text('FISH',369,691,18,'#e5d6b8','left','sans-serif');
  text(selected?'Selected · click Biscuit':'Click an object, then its story.',461,701,22,'#ddcaaa');
  text('CLICK TO WALK & USE  /  ESC TO PUT AWAY',461,727,12,'#91a8ae','left','sans-serif');
  const verbs={eye:'LOOK AT',hand:'USE',mouth:'TALK TO',walk:'WALK'};
  const label=w.hover?`${verbs[cursor]} ${HOTSPOTS[w.hover.id].label}`:'FOLLOW THE LITTLE CLUES';
  text(label,1165,705,13,'#dfbd82','right','sans-serif');
}

function title(w) {
  rect(0,77,1200,523,'#172735b8');
  text('a small adventure between day and night',600,212,23,'#d0d9cd','center');
  text('TWILIGHT',600,300,79,'#ffe2a4','center');text('COTTAGE',600,374,79,'#ffe2a4','center');
  text('The Sun fell asleep. Keep a little light for morning.',600,425,24,'#f3d8ad','center');
  rect(421,461,358,65,'#d4b57e');text('ENTER THE COTTAGE',600,502,23,'#2e3540','center','Georgia');
  text('Click anywhere or press Enter  ·  No timer. No wrong turns.',600,563,18,'#c8d4cf','center');
}

function ending(w) {
  // Let the awake Sun tint the whole room before the readable victory card.
  rect(0,77,1200,523,'#f2b84766');
  glow(600,340,520,'#ffd37488');
  rect(271,207,658,377,'#28323bed');
  line([[292,224],[908,224]],'#d5af6f',2);line([[292,569],[908,569]],'#d5af6f',2);
  star(600,265,22);text('THE SUN IS AWAKE',600,339,43,'#ffe0a0','center');
  text('Three small kindnesses. One more morning.',600,389,24,'#f2d9b1','center');
  text('Biscuit purrs. The teapot sings. You kept the light.',600,430,21,'#c2d2c9','center');
  rect(421,510,358,56,'#d4b57e');text('PLAY AGAIN',600,547,24,'#303541','center');
}

export function paint(context,world,cursor) {
  c=context;c.clearRect(0,0,WIDTH,HEIGHT);room(world);biscuit(world);mira(world);
  if(world.started&&!world.won)labels(world);
  interfacePainting(world,cursor);
  if(!world.started)title(world);if(world.won)ending(world);
}

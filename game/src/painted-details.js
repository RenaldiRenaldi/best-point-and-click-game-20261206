// Surface-bound marks for the cottage: plaster, joinery, woven wool and glazed clay.
// Seeds never depend on frame time, so the painting stays still while Mira walks.
function random(n) { const v=Math.sin(n*127.1+43.7)*43758.5453; return v-Math.floor(v); }
function stroke(c,points,color,width=1) {
  c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.stroke();
}
function ellipse(c,x,y,rx,ry,color) {
  c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fill();
}

export function paintWallAndLight(c,night) {
  c.save();
  // Oak ceiling boards and joints frame the upper arch without crossing it.
  c.fillStyle=night?'#252936':'#5f443e';c.fillRect(30,77,356,22);c.fillRect(790,77,382,22);
  for(let i=0;i<17;i++) {
    const x=35+i*72;
    if(x>380&&x<790)continue;
    stroke(c,[[x,80],[x+40,84],[x+64,82]],night?'#7d7f8522':'#d1996466',2);
    stroke(c,[[x+20,77],[x+20,98]],'#2e2937',2);
  }
  // Broken plaster, ochre underpainting, and a cool shadow family at the edges.
  for(let i=0;i<95;i++) {
    const x=random(i+9)*1200,y=80+random(i+190)*335;
    stroke(c,[[x,y],[x+12+random(i)*45,y-2],[x+39,y+3]],night?'#96bdcf0d':'#ffe1a21d',3+random(i+30)*7);
  }
  const shade=c.createLinearGradient(0,0,1200,0);
  shade.addColorStop(0,night?'#101c35ad':'#53405266');shade.addColorStop(.38,'transparent');
  shade.addColorStop(.63,'transparent');shade.addColorStop(1,night?'#101c35a0':'#53405255');
  c.fillStyle=shade;c.fillRect(0,77,1200,523);
  // Worn oak wainscot; nails and grain follow each panel.
  c.fillStyle=night?'#29333e':'#785c4d';c.fillRect(28,391,1144,24);
  for(let i=0;i<39;i++) {
    const x=29+i*30;
    stroke(c,[[x,393],[x,414]],night?'#131f32':'#4d3d3c',2);
    stroke(c,[[x+5,395],[x+4,409]],night?'#a2afae25':'#dfb57a55',1);
    ellipse(c,x+17,397,1.5,1.5,'#302d37');
  }
  // Window light breaks across the floor in four broad panes.
  for(let row=0;row<2;row++)for(let col=0;col<2;col++) {
    const x=462+col*116-row*53,y=441+row*66;
    // Daylight stays on the floor, bright enough to read around the rug.
    c.fillStyle=night?'#89cde518':'#ffe5a545';c.beginPath();
    c.moveTo(x,y);c.lineTo(x+104,y);c.lineTo(x+151,y+56);c.lineTo(x-29,y+56);c.fill();
  }
  for(let i=0;i<48;i++) {
    const x=440+random(i+500)*340,y=97+random(i+900)*292;
    ellipse(c,x,y,random(i+5)+.4,.8,night?'#b0dbeb44':'#fff0bc66');
  }
  c.restore();
}

export function paintDomesticDetails(c,night,lit) {
  c.save();
  // A hand-painted vine frieze makes this room's local ornament recognizable.
  for(const [start,end] of [[32,180],[795,1160]]) {
    stroke(c,[[start,125],[end,125]],night?'#748f9638':'#795f454d',1.5);
    for(let x=start+10;x<end;x+=26) {
      stroke(c,[[x,125],[x+6,116]],night?'#748f964d':'#795f4577',1);
      ellipse(c,x+8,115,6,2.5,night?'#748f9655':'#8b795788');
      ellipse(c,x+14,132,6,2.5,night?'#748f9655':'#8b795788');
    }
  }
  // Mantel: chipped glazed pots, a tiny jug handle and a dried herb bundle.
  for(const [x,y,s] of [[204,229,.65],[244,230,.8],[384,231,.7]]) {
    stroke(c,[[x-10*s,y-10*s],[x+10*s,y-10*s]],'#f0d0a488',2);
    stroke(c,[[x-11*s,y+3*s],[x+11*s,y+3*s]],night?'#a7b9b466':'#554f5866',2);
    ellipse(c,x+3*s,y+9*s,2*s,2*s,'#e0b271');
  }
  c.strokeStyle='#9baaa2';c.lineWidth=3;c.beginPath();c.ellipse(395,223,7,9,.25,0,Math.PI*2);c.stroke();
  for(let i=0;i<5;i++) {
    stroke(c,[[420,285],[416+i*3,312]],'#a7986b',1.5);
    ellipse(c,416+i*3,302+i%2*6,2.5,6,night?'#6c7c74':'#85916a');
  }
  // Carved rosettes and woodgrain on the table and clock case.
  for(let i=0;i<8;i++)stroke(c,[[944+i*17,443],[966+i*17,447]],'#e8ba7938',1);
  stroke(c,[[983,233],[982,297],[988,307]],'#bf8b694d',3);
  stroke(c,[[1034,235],[1032,294]],'#241f3166',3);
  for(let i=0;i<3;i++) {
    stroke(c,[[993+i*14,217],[999+i*14,212],[1005+i*14,217]],'#d3ab744d',1.5);
  }
  // The teapot has a belly shadow, reflected window, painted flowers and a cup.
  ellipse(c,1024,417,15,6,'#365e6644');
  stroke(c,[[1008,399],[1005,409]],'#f5e7bf99',4);
  for(const x of [1012,1026]) {
    ellipse(c,x,411,3,3,'#e4c995');stroke(c,[[x,414],[x-1,419]],'#476e68',1);
  }
  ellipse(c,1080,433,17,4,'#392d3a66');
  c.fillStyle=night?'#718d9b':'#bfc3a0';c.fillRect(1068,421,20,12);
  ellipse(c,1078,421,10,3,'#e5d3ac');ellipse(c,1078,422,7,2,'#73513e');
  // Woven rug: border stitches, small leaves and a central sun medallion.
  for(let i=0;i<19;i++) {
    const x=414+i*19;
    stroke(c,[[x,502],[x+6,506],[x+12,502]],'#e5b580',1.6);
    stroke(c,[[x-16,554],[x-10,558],[x-4,554]],'#d7ad7f',1.6);
  }
  for(let i=0;i<7;i++) {
    const x=455+i*45;
    ellipse(c,x,516,5,2.2,night?'#abb5a4':'#426b69');
    ellipse(c,x+10,546,5,2.2,night?'#abb5a4':'#426b69');
  }
  ellipse(c,595,530,22,12,night?'#a68e77':'#e0b678');
  ellipse(c,595,530,12,7,night?'#465c6c':'#b46b59');
  // Soft orange reflection is earned by lighting the hearth.
  if(lit) {
    const fire=c.createRadialGradient(303,414,0,303,414,220);
    fire.addColorStop(0,'#ffb75b3d');fire.addColorStop(1,'transparent');
    c.fillStyle=fire;c.fillRect(85,280,450,310);
    for(let i=0;i<7;i++)stroke(c,[[205+i*23,468],[219+i*23,472]],'#f8ba6833',3);
  }
  c.restore();
}

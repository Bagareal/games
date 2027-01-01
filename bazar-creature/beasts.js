/* Graffio di Tunzio, zampata di Colore, fuoco di Ciro, cuore della vita, spada dell’attacco, fumo di Mariute, morso di Palmiro, anima di Ugo, ragnatela di Andreina e spine di Spinosa: disegnati su canvas.
   La zampa sono due immagini: arriva chiusa (fx_paw_closed) e apre le dita quando preme (fx_paw_open).
   Il morso sono le due mascelle (fx_bite_up, fx_bite_low) che scattano; poi la vita torna a chi si cura.
   L'anima (fx_soul) lascia la carta di Ugo, fa un arco ed entra nel compagno.
   La ragnatela (fx_web) parte da Andreina, si apre in volo e si appiccica sul nemico (resta con fx_web_card, vedi style.css).
   Le spine (fx_spine) escono da Spinosa, volano dritte e si piantano nelle carte colpite.
   Il Branco è un'abilità di categoria: il logo delle Bestie (cat_beasts), rosso, sale dalla Bestia caduta e si timbra sulle altre.
   Il fuoco fatuo (fx_ghost_fire) parte da Ciro, va dritto e accende la carta colpita.
   La goccia di veleno (fx_venom, per Maura e per le prossime creature velenose) cade sulla carta colpita, schizza e cola.
   L'ascia di Zizabel (fx_axe) vola roteando dalla sua carta, si pianta nel bersaglio e manda in pezzi lo scudo.
   Il corno di Rina (fx_horn) carica dalla sua carta e si pianta al centro del bersaglio.
   L'occhio di Adalberto (fx_eye, fx_eye_shut) si apre sotto la preda e la colpisce con un lampo.
   Il pugnale di Burletta (fx_dagger) esce dall'ombra alle spalle del bersaglio e lo trafigge.
   Il fumo di Mariute (fx_smoke, sei nuvole in fila) parte dalla canna, va dritto e piano sul nemico e mostra l'attacco perso.
   La supernova di Gennaro oro (fx_supernova) nasce da lui, sale gonfiandosi, si comprime ed esplode su tutta la squadra nemica.
   La luna di Mauro (fx_moon) sale sopra di lui nella notte che cala e i suoi raggi toccano le creature della Notte.
   Il ruggito di Pierpaolo oro (tutto disegnato dal codice): onde d'urto e scariche dalla sua carta al nemico più forte.
   Le Radici delle Piante (disegnate dal codice, col logo della categoria) avvolgono la Pianta ferita che recupera vita. */
(function () {
  'use strict';
  var PAW = new Image(), PAWC = new Image(), UP = new Image(), LOW = new Image(), AXE = new Image(), HORN = new Image(), EYE = new Image(), SHUT = new Image(), DAG = new Image(), SOUL = new Image(), WEB = new Image(), STUCK = new Image(), SPINE = new Image(), BEAST = new Image(), DROP = new Image(), FIRE = new Image(), SMOKE = new Image(), WALL = new Image(), WFIRE = new Image(), RET = new Image(), NOVA = new Image(), MOON = new Image(), PLANT = new Image(), LIGHT = new Image();
  RET.src = 'img/fx_reticle.webp';
  NOVA.src = 'img/fx_supernova.webp';
  MOON.src = 'img/fx_moon.webp';
  PLANT.src = 'img/cat_plants.webp';
  LIGHT.src = 'img/cat_light.webp';
  WALL.src = 'img/fx_firewall.webp'; WFIRE.src = 'img/fx_firewall_fire.webp';
  SMOKE.src = 'img/fx_smoke.webp';
  FIRE.src = 'img/fx_ghost_fire.webp';
  DROP.src = 'img/fx_venom.webp';
  BEAST.src = 'img/cat_beasts.webp';
  WEB.src = 'img/fx_web.webp'; STUCK.src = 'img/fx_web_card.webp'; SPINE.src = 'img/fx_spine.webp';
  SOUL.src = 'img/fx_soul.webp';
  AXE.src = 'img/fx_axe.webp';
  HORN.src = 'img/fx_horn.webp';
  EYE.src = 'img/fx_eye.webp';
  SHUT.src = 'img/fx_eye_shut.webp';
  DAG.src = 'img/fx_dagger.webp';
  UP.src = 'img/fx_bite_up.webp'; LOW.src = 'img/fx_bite_low.webp';
  PAW.src = 'img/fx_paw_open.webp'; PAWC.src = 'img/fx_paw_closed.webp';
function rng(s){return ()=>(s=(s*16807)%2147483647)/2147483647;}
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), ease=t=>1-Math.pow(1-t,3);
function bez(p,u){const v=1-u;return [v*v*p[0][0]+2*v*u*p[1][0]+u*u*p[2][0], v*v*p[0][1]+2*v*u*p[1][1]+u*u*p[2][1]];}
// lama affusolata e frastagliata lungo una curva, scoperta fino a k
function blade(g,p,w,k,seed,jag){const r=rng(seed),L=[],R=[],N=26;
  for(let i=0;i<=N;i++){const u=i/N*k,a=bez(p,u),b=bez(p,Math.min(1,u+.01)),c=bez(p,Math.max(0,u-.01));let dx=b[0]-c[0],dy=b[1]-c[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
    const th=w*Math.pow(Math.sin(Math.PI*clamp(i/N*.96+.02)),.8)*(1+(r()-.5)*jag);L.push([a[0]-dy*th,a[1]+dx*th]);R.push([a[0]+dy*th*(1+(r()-.5)*jag),a[1]-dx*th]);}
  g.beginPath();g.moveTo(...L[0]);L.forEach(q=>g.lineTo(...q));R.reverse().forEach(q=>g.lineTo(...q));g.closePath();}
function sparks(g,x,y,t,n,seed,cols,sp,size){const r=rng(seed);for(let i=0;i<n;i++){const a=r()*6.283,v=sp*(.3+r()),life=.25+r()*.35;if(t<0||t>life)continue;const e=ease(t/life);
  const px=x+Math.cos(a)*v*e,py=y+Math.sin(a)*v*e+120*t*t;g.strokeStyle=cols[i%cols.length];g.globalAlpha=1-t/life;g.lineWidth=size*(1-t/life)+.4;g.lineCap='round';
  g.beginPath();g.moveTo(px,py);g.lineTo(px-Math.cos(a)*9*(1-e),py-Math.sin(a)*9*(1-e));g.stroke();}g.globalAlpha=1;}
function shards(g,x,y,t,n,seed,w){const r=rng(seed);for(let i=0;i<n;i++){const a=r()*6.283,v=w*(.4+r()),life=.5;if(t<0||t>life){r();r();continue;}const px=x+Math.cos(a)*v*ease(t/life),py=y+Math.sin(a)*v*ease(t/life)+w*3*t*t,s=w*(.03+r()*.06);
  g.save();g.translate(px,py);g.rotate(a+t*14*(r()-.5));g.globalAlpha=1-t/life;g.fillStyle=i%2?'#1b0f0a':'#8a1f14';g.beginPath();g.moveTo(-s,0);g.lineTo(s*.9,-s*.5);g.lineTo(s*.3,s*.8);g.closePath();g.fill();g.restore();}g.globalAlpha=1;}
const GLOW={};
function flash(g,x,y,rad,a,col){if(a<=0||rad<=0)return;let c=GLOW[col];
  if(!c){c=GLOW[col]=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d'),gr=q.createRadialGradient(128,128,0,128,128,128);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,col.replace('A',.8));gr.addColorStop(1,col.replace('A',0));q.fillStyle=gr;q.fillRect(0,0,256,256);}
  const old=g.globalAlpha;g.globalAlpha=old*Math.min(1,a);g.drawImage(c,x-rad,y-rad,rad*2,rad*2);g.globalAlpha=old;}

function slashes(c){const w=c.w,h=c.h,x=c.x,y=c.y;return [-1,0,1].map((i)=>{const o=i*w*.24;return [[x+w*.42+o*.8,y-h*.46+o*.55],[x+w*.06+o,y+o*.2-h*.02],[x-w*.34+o*.9,y+h*.44+o*.4]];});}
function clawA(g,c,t){const w=c.w,S=slashes(c),fade=1-clamp((t-.75)/.35);if(t<0||fade<=0)return;g.save();g.globalAlpha=fade;
  S.forEach((p,i)=>{const k=ease(clamp((t-i*.045)/.11));if(k<=0)return;const wd=w*(i==1?.085:.065);
    g.shadowColor='#ff2a12';g.shadowBlur=18;blade(g,p,wd*1.25,k,11+i,.5);g.fillStyle='#5a0700';g.fill();g.shadowBlur=0;
    blade(g,p,wd,k,31+i,.9);g.fillStyle='#160201';g.fill();
    const hot=1-clamp((t-.12)/.4);const gr=g.createLinearGradient(...p[0],...p[2]);gr.addColorStop(0,'#c4140a');gr.addColorStop(.5,hot>.3?'#ffb14a':'#e0301a');gr.addColorStop(1,'#8a0d05');
    blade(g,p,wd*.55,k,51+i,.8);g.fillStyle=gr;g.fill();
    if(hot>0){g.globalAlpha=fade*hot;g.shadowColor='#fff';g.shadowBlur=10;blade(g,p,wd*.17,k,71+i,.3);g.fillStyle='#fff';g.fill();g.shadowBlur=0;g.globalAlpha=fade;}
    // bordo chiaro dello strappo
    g.strokeStyle='rgba(255,210,180,.75)';g.lineWidth=1;blade(g,[[p[0][0]-2,p[0][1]-1],[p[1][0]-3,p[1][1]-1],[p[2][0]-2,p[2][1]]],wd,k,31+i,.9);g.stroke();
    if(k<1){const tip=bez(p,k);flash(g,tip[0],tip[1],w*.22,.95,'rgba(255,190,90,A)');}
  });g.restore();
  flash(g,c.x,c.y,w*.9,.55*(1-clamp(t/.18)),'rgba(255,80,40,A)');
  S.forEach((p,i)=>{const m=bez(p,.55);sparks(g,m[0],m[1],t-.08-i*.045,16,5+i,['#ffd27a','#ff6a2a','#fff'],w*.8,3);});
  shards(g,c.x,c.y,t-.1,18,99,w*.75);}
function zampa(g,c,t){const w=c.w;const s=w*1.75/640, hit=.3, ang0=Math.PI+.95, ang1=Math.PI+.42;
  // posizione della zampa nel tempo: si alza, piomba sulla carta, striscia via
  function pose(u){if(u<.2){const k=ease(u/.2);return [c.x+w*(1.15+.25*k),c.y-w*(1.0+.35*k),ang0+.25*k,1+.25*k,clamp(u/.08)];}
    if(u<hit){const k=Math.pow((u-.2)/(hit-.2),2);return [c.x+w*(1.4-1.34*k),c.y-w*(1.35-1.33*k),ang0+.25+(ang1-ang0-.25)*k,1.25-.3*k,1];}
    if(u<.62){const k=ease((u-hit)/.32);return [c.x+w*(.06-.22*k),c.y+w*(-.02+.2*k),ang1-.14*k,.95-.03*Math.sin(k*3.14),1];}
    const k=clamp((u-.62)/.23);return [c.x-w*(.16+1.0*k*k),c.y+w*(.18+.75*k*k),ang1-.14-.35*k,.95,1-k];}
  function put(u,a){const [x,y,an,sc,al]=pose(u);if(al*a<=0)return;
    const open=clamp((u-hit)/.06)*(1-clamp((u-.6)/.07)), press=u>=hit&&u<.62?Math.sin(Math.PI*clamp((u-hit)/.14))*.09+.04*open:0;g.save();g.globalAlpha=al*a;g.translate(x,y);g.rotate(an-Math.PI);g.scale(s*sc*(1+press),s*sc*(1-press*.6));
    if(a==1){g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=18;g.shadowOffsetY=10;}const al_=g.globalAlpha;if(open<1){g.globalAlpha=al_*(1-clamp((open-.5)*2));g.drawImage(PAWC,-320,-430);}
    if(open>0){g.globalAlpha=al_*clamp(open*2);g.drawImage(PAW,-320,-430);}g.restore();}
  if(t>=hit)flash(g,c.x,c.y,w*1.2,.6*(1-clamp((t-hit)/.16)),'rgba(80,160,255,A)');
  if(t>=0&&t<.85){if(t>.21&&t<.42)[.055,.04,.027,.014].forEach((d,i)=>put(t-d,.14+i*.06));put(t,1);}
  const u=t-hit;if(u>=0){    sparks(g,c.x,c.y,u,26,44,['#fff','#9fd0ff','#2a7aff'],w*1.05,3.2);}}

function bite(g,c,t){const w=c.w,s=w*1.55/578,hit=.4;if(t<0||t>1.15)return;
  // fauci: si aprono, scattano, stringono due volte, si allontanano
  let gap;if(t<.28)gap=.55+.3*ease(t/.28);else if(t<hit)gap=.85*(1-Math.pow((t-.28)/(hit-.28),2));
  else if(t<.85){const u=(t-hit)/.45;gap=.07*Math.abs(Math.sin(u*Math.PI*2));}else gap=.6*ease(clamp((t-.85)/.3));
  const al=clamp(t/.1)*(1-clamp((t-.9)/.25)),sc=1+.25*(1-clamp(t/hit))+(t>=hit?.08*Math.max(0,1-(t-hit)/.12):0);
  flash(g,c.x,c.y,w*1.2,.65*(1-clamp((t-hit)/.18))*(t>=hit?1:0),'rgba(200,30,60,A)');
  g.save();g.globalAlpha=al;g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=18;g.shadowOffsetY=8;
  g.save();g.translate(c.x,c.y+gap*w);g.scale(s*sc,s*sc);g.drawImage(LOW,-326,-341);g.restore();
  g.save();g.translate(c.x,c.y-gap*w);g.scale(s*sc,s*sc);g.drawImage(UP,-320,-319);g.restore();g.restore();
  if(t>=hit)sparks(g,c.x,c.y,t-hit,24,61,['#fff','#ff6a7a','#b00020'],w*1.0,3.2);}
// la vita torna a chi ha morso (o a chi si cura grazie a lui)
function life(g,c,t){const a=c,b=c.to,R=rng(7);for(let i=0;i<16;i++){const u=(t-i*.025)/.5,off=(R()-.5)*a.w*1.1,sz=a.w*(.035+R()*.035),ox=(R()-.5)*a.w*.5,oy=(R()-.5)*a.w*.5;if(u<0||u>1)continue;
  const p=[[a.x+ox,a.y+oy],[(a.x+b.x)/2+off*1.4,(a.y+b.y)/2],[b.x+ox*.3,b.y+oy*.3]];
  for(let k=5;k>=0;k--){const q=bez(p,ease(clamp(u-k*.035)));g.globalAlpha=(1-k/6)*(k?0.55:1);g.fillStyle=k?'#c0102a':'#ff4a62';g.shadowColor='#ff1030';g.shadowBlur=k?0:12;g.beginPath();g.arc(q[0],q[1],sz*(1-k*.12),0,7);g.fill();}}g.globalAlpha=1;g.shadowBlur=0;}

// l'anima esce dalla carta di Ugo, fa un arco e gli entra dentro il compagno (c.to)
function soul(g,a,b,t){const w=a.w,dir=b.x>=a.x?1:-1,s=w*1.15/640;if(t<0||t>2.9)return;
  const F1=2.1;
  // un solo movimento continuo: parte piano dalla carta, arco ampio, arriva piano
  const P0=[a.x,a.y],H=(Math.min(a.y,b.y)-Math.max(w*.55,Math.min(a.y,b.y)-w*.7))/.75,P1=[a.x-w*.55*dir,a.y-H*1.08],P2=[b.x-w*.15*dir,b.y-H*.92],P3=[b.x,b.y];
  function path(e){const v=1-e;return [v*v*v*P0[0]+3*v*v*e*P1[0]+3*v*e*e*P2[0]+e*e*e*P3[0],v*v*v*P0[1]+3*v*v*e*P1[1]+3*v*e*e*P2[1]+e*e*e*P3[1]];}
  function pose(u){const k=clamp(u/F1),s5=k*k*k*(k*(k*6-15)+10),e=.35*k+.65*s5,q=path(e),n=path(Math.min(1,e+.01)),m=path(Math.max(0,e-.01));
    const bob=Math.sin(u*5.2)*w*.09*Math.sin(Math.PI*k),an=clamp((n[1]-m[1])/(w*.12),-1,1)*.28*Math.sin(Math.PI*k),end=clamp((k-.86)/.14),en=end*end*(3-2*end);
    return [q[0],q[1]+bob,(.45+.55*ease(clamp(u/.5)))*(1-.75*en),clamp(u/.25)*(1-clamp((u-F1+.12)/.12)),an];}
  flash(g,a.x,a.y,w*.95,.5*(1-clamp(t/.5)),'rgba(150,210,255,A)');
  // la coda ondeggia piano
  if(!soul.off){soul.off=document.createElement('canvas');soul.off.width=640;soul.off.height=760;}
  function wave(u){const o=soul.off.getContext('2d');o.clearRect(0,0,640,760);for(let x=0;x<640;x+=2){const k=clamp((400-x)/340),dy=Math.sin(x*.017+u*7)*30*k*k;o.drawImage(SOUL,x,0,2,640,x,60+dy,2.6,640);}return soul.off;}
  if(t<F1){const [x,y,sc,al,an]=pose(t);if(al>0){g.save();g.globalAlpha=al;g.translate(x,y);g.scale(dir,1);g.rotate(an);g.scale(s*sc,s*sc);g.shadowColor='#8fd0ff';g.shadowBlur=30;g.drawImage(wave(t),-380,-390);g.restore();}}
  // scia di luce
  for(let i=1;i<=26;i++){const born=t-i*.022;if(born<.15||born>F1-.05)continue;const [x,y]=pose(born),f=1-i/27;g.globalAlpha=f*.5;g.fillStyle='#bfe6ff';g.shadowColor='#8fd0ff';g.shadowBlur=14;
    g.beginPath();g.arc(x,y+Math.sin(born*9)*w*.05,w*.085*f,0,7);g.fill();}g.globalAlpha=1;g.shadowBlur=0;
  const u=t-F1;if(u>=0){flash(g,b.x,b.y,w*1.15,.85*(1-clamp(u/.4)),'rgba(130,200,255,A)');sparks(g,b.x,b.y,u,24,19,['#fff','#bfe6ff','#5ab8ff'],w*.9,3);
    if(u<.6){g.save();g.globalAlpha=1-u/.6;g.strokeStyle='#bfe6ff';g.lineWidth=3;g.shadowColor='#5ab8ff';g.shadowBlur=24;g.beginPath();g.roundRect(b.x-b.w/2-3,b.y-b.h/2-3,b.w+6,b.h+6,9);g.stroke();g.restore();}}}

  const back=u=>{const s=1.9;u-=1;return 1+u*u*((s+1)*u+s);};
// la ragnatela di Andreina: lanciata con un filo di seta, si apre in volo e resta sul nemico (b)
function web(g,a,b,t){const F=.45,size=b.w*1.5,u=clamp(t/F),e=u*u*(3-2*u);if(t<0)return;
  const x=a.x+(b.x-a.x)*e,y=a.y+(b.y-a.y)*e-Math.sin(Math.PI*e)*b.w*.35,fa=1-clamp((t-F)/.3);
  if(fa>0){g.save();g.globalAlpha=fa*.8;g.strokeStyle='#eef2f8';g.lineWidth=1.6;g.shadowColor='#000';g.shadowBlur=3;g.beginPath();g.moveTo(a.x,a.y);
    g.quadraticCurveTo((a.x+x)/2,(a.y+y)/2+b.w*.3*u,x,y);g.stroke();g.restore();}
  if(t<F){const s=size*(.18+.62*e);g.save();g.translate(x,y);g.rotate(-2.2*(1-e));g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=8;g.drawImage(WEB,-s/2,-s/2,s,s);g.restore();return;}
  const v=t-F,k=.8+.2*back(clamp(v/.28)),iw=STUCK.width||1,ih=STUCK.height||1,f=Math.min(b.w*1.16/iw,b.h*1.1/ih)*k;
  g.save();g.shadowColor='rgba(0,0,0,.75)';g.shadowBlur=3;g.shadowOffsetY=2;g.drawImage(STUCK,b.x-iw*f/2,b.y-ih*f/2,iw*f,ih*f);g.restore();
  if(v<.25){g.save();g.globalAlpha=1-v/.25;g.strokeStyle='#fff';g.lineWidth=3;g.shadowColor='#fff';g.shadowBlur=14;g.beginPath();g.arc(b.x,b.y,b.w*(.2+v*2.2),0,7);g.stroke();g.restore();}}
// una spina di Spinosa (i = quale): spunta fuori dal personaggio, parte dritta, si pianta e trema
function spine(g,a,b,i,t){const POP=.16,F=.22,len=b.w*.92,hh=len*(SPINE.height/SPINE.width||.2);if(t<0)return;
  const tx=b.x+[-.06,.08,0,-.1][i%4]*b.w,ty=b.y+[0,-.08,.1,.04][i%4]*b.w,ang=Math.atan2(ty-a.y,tx-a.x),dx=Math.cos(ang),dy=Math.sin(ang);
  const r0=Math.min(len+a.w*.2,Math.hypot(tx-a.x,ty-a.y)*.95);  // la punta alla partenza: la base resta fuori dal personaggio
  const draw=(x,y,r,al)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(r);g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=6;g.drawImage(SPINE,-len,-hh/2,len,hh);g.restore();};  // x,y = punta
  if(t<POP){const k=back(clamp(t/POP)),r=r0-a.w*.3*(1-k);draw(a.x+dx*r,a.y+dy*r,ang,clamp(t/.05));return;}
  const u=(t-POP)/F,x0=a.x+dx*r0,y0=a.y+dy*r0;
  if(u<1){const p=u*u*.4+u*.6,x=x0+(tx-x0)*p,y=y0+(ty-y0)*p;
    g.save();const gr=g.createLinearGradient(x,y,x-dx*len*1.6,y-dy*len*1.6);gr.addColorStop(0,'rgba(255,240,200,.75)');gr.addColorStop(1,'rgba(255,240,200,0)');g.strokeStyle=gr;g.lineWidth=hh*.35;g.lineCap='round';g.beginPath();g.moveTo(x-dx*len*.3,y-dy*len*.3);g.lineTo(x-dx*len*1.6,y-dy*len*1.6);g.stroke();g.restore();
    draw(x,y,ang,1);return;}
  const v=t-POP-F,wob=Math.sin(v*55)*.13*Math.exp(-v*7),al=1-clamp((v-.75)/.3);
  if(al<=0)return;
  // la punta è dentro la carta: si vede solo quello che resta fuori
  g.save();g.translate(tx,ty);g.rotate(ang);g.beginPath();g.rect(-len*2,-len,len*2,len*2);g.clip();g.rotate(-ang);g.translate(-tx,-ty);
  draw(tx+dx*len*.24,ty+dy*len*.24,ang+wob,al);g.restore();
  g.save();g.globalAlpha=al;g.fillStyle='rgba(10,6,4,.8)';g.translate(tx,ty);g.rotate(ang);g.beginPath();g.ellipse(0,0,hh*.09,hh*.3,0,0,7);g.fill();g.restore();
  if(v<.3){g.save();g.globalAlpha=1-v/.3;g.strokeStyle='#ffe9b0';g.lineWidth=2.5;g.lineCap='round';for(let k=0;k<7;k++){const q=ang+Math.PI+(k-3)*.42,r1=len*(.08+v*1.3),r2=r1+len*.18*(1-v/.3);g.beginPath();g.moveTo(tx+Math.cos(q)*r1,ty+Math.sin(q)*r1);g.lineTo(tx+Math.cos(q)*r2,ty+Math.sin(q)*r2);g.stroke();}g.restore();}}

  const eo=u=>1-Math.pow(1-u,3);
  let RED=null;
  function red(){if(!RED&&BEAST.width){RED=document.createElement('canvas');RED.width=BEAST.width;RED.height=BEAST.height;const q=RED.getContext('2d');q.drawImage(BEAST,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#e8262b';q.fillRect(0,0,RED.width,RED.height);}return RED;}
  function logo(g,x,y,s,al,blur){const im=red();if(al<=0||!im)return;g.save();g.globalAlpha=al;g.translate(x,y);
    g.shadowColor='#ff3a20';g.shadowBlur=blur;g.drawImage(im,-s/2,-s/2,s,s);g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=4;g.drawImage(im,-s/2,-s/2,s,s);g.restore();}
// il segno del Branco: sale dalla Bestia caduta (a) e si timbra su un'altra (b)
function pack(g,a,b,t){const RISE=.45,FLY=.4,w=a.w;if(t<0)return;
  if(t<RISE){const k=clamp(t/RISE);logo(g,a.x,a.y-w*.12*eo(k),w*(.35+.45*back(k)),clamp(t/.12),24+14*Math.sin(k*3.14));return;}
  const u=clamp((t-RISE)/FLY),v=t-RISE-FLY,x0=a.x,y0=a.y-w*.12;
  if(v<0){const at=e=>[x0+(b.x-x0)*e,y0+(b.y-y0)*e-Math.sin(Math.PI*e)*w*.55],e=u*u*(3-2*u);
    for(let k=5;k>0;k--){const q=at(clamp(e-k*.045));logo(g,q[0],q[1],w*(.5-k*.04),.16*(1-k/7),6);}
    const q=at(e);logo(g,q[0],q[1],w*(.8-.3*u+.55*Math.max(0,(u-.6)/.4)),1,20);return;}
  const s=b.w*(1.05-.38*eo(clamp(v/.12))),al=(1-.12*clamp(v/.3))*(1-clamp((v-.8)/.35));
  if(v<.3){g.save();g.globalAlpha=1-v/.3;const gr=g.createRadialGradient(b.x,b.y,0,b.x,b.y,b.w);gr.addColorStop(0,'#fff0d0');gr.addColorStop(.35,'rgba(255,60,30,.8)');gr.addColorStop(1,'rgba(255,40,20,0)');g.fillStyle=gr;g.beginPath();g.arc(b.x,b.y,b.w,0,7);g.fill();
    g.strokeStyle='#ffb070';g.lineWidth=3;g.beginPath();g.arc(b.x,b.y,b.w*(.35+v*1.6),0,7);g.stroke();g.restore();}
  logo(g,b.x,b.y-b.w*.08,s,al,14+10*Math.sin(v*14));
  if(al>0){g.save();g.globalAlpha=al;g.strokeStyle='#ff3a20';g.lineWidth=3;g.shadowColor='#ff3a20';g.shadowBlur=22;g.beginPath();g.roundRect(b.x-b.w/2-1,b.y-b.h/2-1,b.w+2,b.h+2,8);g.stroke();g.restore();}}

function splash(g,x,y,v,n,w,seed){let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<n;i++){const a=-Math.PI*(.08+.84*r()),sp=w*(1.2+1.8*r()),life=.35+.3*r(),sz=w*(.025+.045*r());if(v<0||v>life)continue;
    const px=x+Math.cos(a)*sp*v,py=y+Math.sin(a)*sp*v+w*5.5*v*v,an=Math.atan2(Math.sin(a)*sp+w*11*v,Math.cos(a)*sp);
    g.save();g.globalAlpha=1-clamp((v-life*.6)/(life*.4));g.translate(px,py);g.rotate(an);g.fillStyle='#8f22d6';g.strokeStyle='#3d0a66';g.lineWidth=1;g.beginPath();g.ellipse(0,0,sz*1.7,sz,0,0,7);g.fill();g.stroke();
    g.fillStyle='rgba(235,200,255,.9)';g.beginPath();g.arc(sz*.5,-sz*.25,sz*.3,0,7);g.fill();g.restore();}}
/* la goccia di veleno di Maura: si gonfia sopra la carta, cade, si spiaccica e cola */
function venom(g,b,t){
  const SW=.3,FALL=.34,HIT=SW+FALL,w=b.w,dw=w*.56,dh=dw*DROP.height/DROP.width;
  if(t<0)return;
  const top=Math.max(dh*.5+2,b.y-b.h*.95), land=b.y-b.h*.02;
  const put=(x,y,sx,sy,al)=>{g.save();g.globalAlpha=al;g.translate(x,y);g.scale(sx,sy);g.shadowColor='#b040ff';g.shadowBlur=18;g.drawImage(DROP,-dw/2,-dh/2,dw,dh);g.restore();};
  if(t<SW){const k=clamp(t/SW),s=.2+.8*back(k),j=Math.sin(t*40)*.03*k;put(b.x,top,s*(1+j),s*(1-j),clamp(t/.08));return;}
  if(t<HIT){const u=(t-SW)/FALL,e=u*u,y=top+(land-top)*e,st=.28*u;
    g.save();const gr=g.createLinearGradient(0,y-dh*(1+st),0,y-dh*.3);gr.addColorStop(0,'rgba(170,70,255,0)');gr.addColorStop(1,'rgba(170,70,255,.6)');g.fillStyle=gr;g.beginPath();g.moveTo(b.x-dw*.16,y-dh*.3);g.lineTo(b.x,y-dh*(.8+u));g.lineTo(b.x+dw*.16,y-dh*.3);g.fill();g.restore();
    put(b.x,y,1-st*.55,1+st,1);return;}
  const v=t-HIT, fade=1-clamp((v-.75)/.3);
  if(fade<=0)return;
  // schiacciamento della goccia
  if(v<.12){const k=v/.12;put(b.x,land+dh*.5*k,1+1.1*eo(k),1-.8*eo(k),1-k*k);}
  // la macchia e le colate, ritagliate sulla carta
  g.save();g.globalAlpha=fade;g.beginPath();g.roundRect(b.x-b.w/2,b.y-b.h/2,b.w,b.h,8);g.clip();
  g.fillStyle='rgba(120,20,190,'+(.28*clamp(v/.1))+')';g.beginPath();g.roundRect(b.x-b.w/2,b.y-b.h/2,b.w,b.h,8);g.fill();
  const k=eo(clamp(v/.22)), cy=land-w*.02;
  // schizzo irregolare, lucido: un corpo centrale, lingue corte e gocce staccate
  const gr=g.createRadialGradient(b.x-w*.08,cy-w*.1,w*.02,b.x,cy,w*.52);gr.addColorStop(0,'#c56bff');gr.addColorStop(.45,'#8a1fd0');gr.addColorStop(1,'#4b0b7d');
  g.fillStyle=gr;g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=6;g.shadowOffsetY=2;
  const R=[.34,.27,.45,.26,.3,.41,.25,.33,.28,.47,.27,.31,.38,.24];
  const P=R.map((r,i)=>{const a=i/R.length*Math.PI*2;return [b.x+Math.cos(a)*r*w*k,cy+Math.sin(a)*r*w*k*.82];});
  g.beginPath();for(let i=0;i<=P.length;i++){const p=P[i%P.length],q=P[(i+1)%P.length],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];i?g.quadraticCurveTo(p[0],p[1],m[0],m[1]):g.moveTo(m[0],m[1]);}g.fill();
  [[-.4,-.3,.045],[.43,-.22,.035],[-.45,.16,.028],[.36,.34,.05],[.1,-.45,.025]].forEach(([dx,dy,r])=>{g.beginPath();g.arc(b.x+dx*w*k,cy+dy*w*k,r*w*k,0,7);g.fill();});
  // colate lente, di lunghezze diverse, che si assottigliano
  [[-.19,.62,.052,.08],[.02,.95,.062,.02],[.2,.36,.04,.22]].forEach(([dx,len,wd,d])=>{const u=clamp((v-.1-d)/1.0),x=b.x+dx*w,y0=cy+w*.16,y1=y0+len*w*eo(u),r=wd*w;if(u<=0)return;
    g.beginPath();g.moveTo(x-r*1.9,y0);g.bezierCurveTo(x-r*.2,y0+r,x-r*.45,(y0+y1)/2,x-r,y1);g.arc(x,y1,r,Math.PI,0,true);g.bezierCurveTo(x+r*.45,(y0+y1)/2,x+r*.2,y0+r,x+r*1.9,y0);g.closePath();g.fill();
    g.save();g.shadowColor='transparent';g.fillStyle='rgba(240,215,255,.8)';g.beginPath();g.ellipse(x-r*.35,y1-r*.2,r*.22,r*.36,.3,0,7);g.fill();g.restore();});
  g.shadowColor='transparent';g.strokeStyle='rgba(240,210,255,.7)';g.lineCap='round';g.lineWidth=w*.028;g.beginPath();g.ellipse(b.x,cy,w*.23*k,w*.19*k,0,Math.PI*1.05,Math.PI*1.45);g.stroke();
  g.fillStyle='rgba(240,215,255,.7)';g.beginPath();g.arc(b.x+w*.14*k,cy+w*.1*k,w*.025*k,0,7);g.fill();
  // il teschio resta un attimo nella macchia e svanisce
  g.restore();
  const sk=clamp(v/.12),sa=sk*(1-clamp((v-.4)/.4));
  if(sa>0){const s=w*(.62+.25*clamp(v/.9));g.save();g.globalAlpha=sa*.95;g.translate(b.x,cy-w*.1-w*.3*eo(clamp(v/.9)));g.shadowColor='#b040ff';g.shadowBlur=16;
    // solo il teschio, ritagliato dalla goccia
    const sx=DROP.width*.17,sy=DROP.height*.34,sw=DROP.width*.66,sh=DROP.height*.56;g.beginPath();g.ellipse(0,0,s*.4,s*.44,0,0,7);g.clip();g.drawImage(DROP,sx,sy,sw,sh,-s*.42,-s*.42*sh/sw,s*.84,s*.84*sh/sw);g.restore();}
  splash(g,b.x,land+w*.06,v,18,w,7);
  if(v<.25){g.save();g.globalAlpha=1-v/.25;g.strokeStyle='#d79bff';g.lineWidth=3;g.shadowColor='#b040ff';g.shadowBlur=18;g.beginPath();g.ellipse(b.x,cy,w*(.25+v*2.6),w*(.16+v*1.7),0,0,7);g.stroke();g.restore();}
}

// il fuoco fatuo di Ciro: si accende sopra di lui, va dritto e scoppia sul nemico, che resta acceso un momento
var FIRE_OFF;
let FIRE_T=-1;
function flame(t){ // le fiamme della coda ondeggiano
  const step=Math.round(t*30);if(FIRE_OFF&&step===FIRE_T)return FIRE_OFF;FIRE_T=step;t=step/30;
  const W=FIRE.width,H=FIRE.height,P=30;FIRE_OFF=FIRE_OFF||document.createElement('canvas');FIRE_OFF.width=W;FIRE_OFF.height=H+P*2;const q=FIRE_OFF.getContext('2d');
  for(let x=0;x<W;x+=2){const k=clamp((W*.72-x)/(W*.6)),dy=Math.sin(x*.028+t*24)*22*k*k+Math.sin(x*.071+t*37)*8*k;q.drawImage(FIRE,x,0,2,H,x,P+dy,2.6,H);}return FIRE_OFF;}
function fire(g,a,b,t){
  const BORN=.32,FLY=.36,HIT=BORN+FLY,w=b.w,len=w*1.55;
  if(t<0)return;
  const x0=a.x,y0=a.y-a.w*.18;
  const path=e=>[x0+(b.x-x0)*e,y0+(b.y-y0)*e];  // dritto
  const put=(x,y,an,s,al,stretch)=>{const im=flame(t),k=len*s/FIRE.width;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(an);if(Math.cos(an)<0)g.scale(1,-1);
    g.shadowColor='#3fb6ff';g.shadowBlur=26;g.drawImage(im,-FIRE.width*.82*k*stretch,-(30+FIRE.height*.56)*k,FIRE.width*k*stretch,im.height*k);g.restore();};  // x,y = cuore del fuoco
  const dirAt=()=>Math.atan2(b.y-y0,b.x-x0);
  if(t<BORN){const k=clamp(t/BORN),s=.06+.24*back(k);flash(g,x0,y0,a.w*.35*k,.8*k,'rgba(60,170,255,A)');put(x0,y0,dirAt(0),s,clamp(t/.08),.45+.2*k);return;}
  if(t<HIT){const u=(t-BORN)/FLY,e=u*u*.45+u*.55,p=path(e),an=dirAt(e);
    for(let i=1;i<=14;i++){const e2=e-i*.035;if(e2<0)break;const q=path(e2),r=w*.09*(1-i/15)*(.35+.65*e);g.globalAlpha=.55*(1-i/15);g.fillStyle='#8fdcff';g.shadowColor='#3fb6ff';g.shadowBlur=12;g.beginPath();g.arc(q[0]+Math.sin(i*2.1+t*30)*w*.04,q[1]+Math.cos(i*1.7+t*25)*w*.04,r,0,7);g.fill();}g.globalAlpha=1;g.shadowBlur=0;
    put(p[0],p[1],an,.3+.7*e,1,.65+.35*Math.min(1,u*2));return;}
  const v=t-HIT;
  // lo scoppio: fiammate tutto attorno e la carta che resta accesa un momento
  flash(g,b.x,b.y,w*(.9+v*1.6),.95*(1-clamp(v/.3)),'rgba(60,170,255,A)');
  if(v<.14){const k=v/.14;put(b.x,b.y,dirAt(1),1+.3*k,1-k,1-.6*k);}
  if(v<.4){g.save();g.globalAlpha=1-v/.4;g.strokeStyle='#bfeaff';g.lineWidth=3;g.shadowColor='#3fb6ff';g.shadowBlur=20;g.beginPath();g.arc(b.x,b.y,w*(.2+v*2),0,7);g.stroke();g.restore();}
  // la carta brucia: fiamme vere (la stessa immagine, col cuore in basso e le lingue verso l'alto)
  if(v<.8){const p=Math.sin(Math.PI*clamp((v+.08)/.88)),im=flame(t);g.save();g.beginPath();g.roundRect(b.x-b.w/2,b.y-b.h/2,b.w,b.h,8);g.clip();g.globalCompositeOperation='lighter';
    [[-.3,.62,0],[.05,.95,.11],[.32,.7,.23],[-.08,.55,.31]].forEach(([dx,sz,ph],i)=>{const hh=b.h*sz*p*(.9+.1*Math.sin(t*23+i*3)),k=hh/(FIRE.width*.82);if(hh<2)return;
      g.save();g.globalAlpha=.8*p;g.translate(b.x+dx*b.w,b.y+b.h*.4);g.rotate(Math.PI/2+Math.sin(t*9+i*2)*.08);if(i%2)g.scale(1,-1);g.drawImage(im,-FIRE.width*.82*k,-(30+FIRE.height*.56)*k,FIRE.width*k,im.height*k);g.restore();});g.restore();}
  sparks(g,b.x,b.y,v,28,23,['#fff','#bfeaff','#3fb6ff'],w*1.05,3.2);
}

// la vita data da una creatura (Franco, Massimo, Aspasio, Peppe...): un cuore col valore sopra
function hpath(g){g.beginPath();g.moveTo(0,46);g.bezierCurveTo(-18,32,-52,10,-52,-18);g.bezierCurveTo(-52,-40,-36,-50,-24,-50);g.bezierCurveTo(-11,-50,-2,-42,0,-31);g.bezierCurveTo(2,-42,11,-50,24,-50);g.bezierCurveTo(36,-50,52,-40,52,-18);g.bezierCurveTo(52,10,18,32,0,46);g.closePath();}
function hput(g,x,y,w,sc,al,txt){if(al<=0||sc<=0)return;g.save();g.globalAlpha=al;g.translate(x,y);g.scale(w/104*sc,w/104*sc);
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.shadowOffsetY=4;hpath(g);const gr=g.createLinearGradient(0,-50,0,46);gr.addColorStop(0,'#c4545c');gr.addColorStop(.55,'#a93642');gr.addColorStop(1,'#7c222e');g.fillStyle=gr;g.fill();g.shadowColor='transparent';
  g.lineWidth=5;g.strokeStyle='#4a0410';g.stroke();g.save();hpath(g);g.clip();g.lineWidth=7;g.strokeStyle='rgba(255,190,190,.18)';g.translate(0,3);hpath(g);g.stroke();g.restore();
  g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.ellipse(-29,-30,13,8,-.65,0,7);g.fill();
  g.font='900 44px system-ui';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=8;g.strokeStyle='#3a0009';g.strokeText(txt,0,-9);g.fillStyle='#fff';g.fillText(txt,0,-9);g.restore();}
// lo stesso cuore come immagine a sé: per la vita che vola al numero del giocatore
function heartIcon(n,w){const cv=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1),s=w*1.3,g=cv.getContext('2d');
  cv.width=cv.height=Math.ceil(s*d);g.scale(d,d);hput(g,s/2,s/2,w,1,1,'+'+n);cv.style.cssText='display:block;width:'+s+'px;height:'+s+'px';return cv;}
function heart(g,a,b,t,n){
  const GO=.3,FLY=.5,w=a.w,u=(t-GO)/FLY,v=t-GO-FLY,txt='+'+n;
  if(t<0)return;
  flash(g,a.x,a.y,w,.5*clamp(t/.15)*(1-clamp((t-.35)/.3)),'rgba(255,90,110,A)');
  if(t<GO){hput(g,a.x,a.y,w*.64,back(clamp(t/.24)),clamp(t/.1),txt);return;}
  if(u<1){const e=u*u*(3-2*u);hput(g,a.x+(b.x-a.x)*e,a.y+(b.y-a.y)*e-Math.sin(Math.PI*e)*w*.6,w*.64,1-.12*Math.sin(Math.PI*e),1,txt);return;}
  flash(g,b.x,b.y,w,.6*(1-clamp(v/.3)),'rgba(255,100,115,A)');
  const beat=v<.25?Math.sin(Math.PI*v/.25)*.25:0,out=clamp((v-.8)/.3);
  hput(g,b.x,b.y-out*w*.25,w*.64,1+beat,1-out,txt);
  sparks(g,b.x,b.y,v,14,31,['#fff','#ffb4bc','#c4545c'],w*.8,3);
}

// la spada: usata da ogni creatura che aumenta l’attacco (le magie hanno la loro animazione)
var SWD;
function makeSword(){
  const c=document.createElement('canvas');c.width=300;c.height=720;const g=c.getContext('2d');let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  g.translate(150,0);g.lineJoin='round';g.lineCap='round';
  const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,col])=>q.addColorStop(o,col));return q;};
  const poly=p=>{g.beginPath();g.moveTo(...p[0]);p.slice(1).forEach(q=>g.lineTo(...q));g.closePath();};
  // lama: due facce, una in luce e una in ombra, punta affilata
  const blade=[[0,16],[30,70],[37,120],[33,300],[36,470],[-36,470],[-33,300],[-37,120],[-30,70]];
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=16;poly(blade);g.fillStyle='#8a929c';g.fill();g.restore();
  g.save();poly(blade);g.clip();
  g.fillStyle=lin(-38,0,0,0,[[0,'#f4f7fa'],[.22,'#aab3bd'],[.6,'#d9dfe6'],[1,'#929ba6']]);g.fillRect(-40,0,40,480);
  g.fillStyle=lin(0,0,38,0,[[0,'#5d6570'],[.45,'#8d96a1'],[.8,'#6b737e'],[1,'#c4ccd5']]);g.fillRect(0,0,40,480);
  // riflessi obliqui sul metallo
  g.fillStyle=lin(-40,120,40,230,[[0,'rgba(255,255,255,0)'],[.45,'rgba(255,255,255,0)'],[.55,'rgba(255,255,255,.55)'],[.7,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']]);g.fillRect(-40,0,80,480);
  g.fillStyle=lin(0,300,0,470,[[0,'rgba(20,24,32,0)'],[1,'rgba(20,24,32,.45)']]);g.fillRect(-40,300,80,180);
  // graffi e brunitura
  for(let i=0;i<150;i++){const x=-34+r()*68,y=60+r()*400,l=4+r()*26;g.strokeStyle=r()<.5?'rgba(255,255,255,.28)':'rgba(30,36,44,.28)';g.lineWidth=.6+r();g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*3,y+l);g.stroke();}
  // scanalatura centrale
  poly([[0,110],[9,140],[8,455],[-8,455],[-9,140]]);g.fillStyle=lin(-10,0,10,0,[[0,'#4c545f'],[.5,'#7e8793'],[1,'#e2e7ee']]);g.fill();
  g.restore();
  g.strokeStyle='#eef3f8';g.lineWidth=2.5;g.beginPath();g.moveTo(-36,462);g.lineTo(-33,300);g.lineTo(-37,120);g.lineTo(-30,70);g.lineTo(0,16);g.stroke();
  g.strokeStyle='#2b3038';g.lineWidth=2.5;g.beginPath();g.moveTo(0,16);g.lineTo(30,70);g.lineTo(37,120);g.lineTo(33,300);g.lineTo(36,470);g.stroke();
  const bronze=(x0,x1)=>lin(x0,0,x1,0,[[0,'#4a3413'],[.25,'#c9a24e'],[.42,'#f6dd93'],[.65,'#9c7430'],[1,'#3d2a0d']]);
  // impugnatura avvolta in cuoio
  g.fillStyle=lin(-22,0,22,0,[[0,'#1d0f08'],[.4,'#7a4a2a'],[.6,'#5c3620'],[1,'#170b05']]);g.beginPath();g.roundRect(-20,500,40,136,8);g.fill();
  for(let y=506;y<630;y+=17){g.strokeStyle='rgba(15,7,3,.85)';g.lineWidth=4;g.beginPath();g.moveTo(-20,y+12);g.quadraticCurveTo(0,y+8,20,y-2);g.stroke();g.strokeStyle='rgba(190,135,90,.45)';g.lineWidth=2;g.beginPath();g.moveTo(-18,y+16);g.quadraticCurveTo(0,y+12,18,y+3);g.stroke();}
  // guardia con le estremità ricurve
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.shadowOffsetY=5;g.beginPath();g.moveTo(-40,466);g.bezierCurveTo(-80,470,-118,452,-132,434);g.bezierCurveTo(-138,470,-104,508,-44,506);g.lineTo(44,506);g.bezierCurveTo(104,508,138,470,132,434);g.bezierCurveTo(118,452,80,470,40,466);g.closePath();g.fillStyle=lin(0,450,0,510,[[0,'#f3d98c'],[.45,'#b08a3a'],[1,'#4a3413']]);g.fill();g.restore();
  g.strokeStyle='#2a1c06';g.lineWidth=2.5;g.stroke();
  const gem=(x,y,rad)=>{const q=g.createRadialGradient(x-rad*.35,y-rad*.35,1,x,y,rad);q.addColorStop(0,'#ffb0b0');q.addColorStop(.4,'#b01830');q.addColorStop(1,'#3a0410');g.fillStyle=q;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.strokeStyle='#f3d98c';g.lineWidth=3;g.stroke();};
  gem(0,486,13);
  // collare e pomolo
  g.fillStyle=bronze(-28,28);g.beginPath();g.roundRect(-27,630,54,16,4);g.fill();g.stroke();
  g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=10;g.fillStyle=bronze(-34,34);g.beginPath();g.arc(0,674,31,0,7);g.fill();g.restore();g.lineWidth=2.5;g.strokeStyle='#2a1c06';g.stroke();gem(0,674,11);
  SWD=c;
}
function sput(g,x,y,w,sc,al,txt,col){if(al<=0||sc<=0)return;if(!SWD)makeSword();const H=w*1.55,k=H/720;
  g.save();g.globalAlpha=al;g.translate(x,y);g.scale(sc,sc);
  g.save();g.rotate(Math.PI/5);g.drawImage(SWD,-150*k,-360*k,300*k,H);g.restore();
  g.font='900 '+w*.4+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=w*.085;g.strokeStyle='#10141b';g.strokeText(txt,0,w*.04);g.fillStyle=col||'#fff';g.fillText(txt,0,w*.04);g.restore();}
// il segno di ciò che è cambiato (cuore = vita, spada = attacco) compare sulla carta, dopo l'effetto che l'ha causato:
// v positivo in bianco, negativo in rosso
/* lo scudo: acciaio brunito, bordo in bronzo con borchie, umbone al centro */
let SHD;
function makeShield(){const c=document.createElement('canvas');c.width=400;c.height=480;const g=c.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  g.translate(200,0);g.lineJoin='round';g.lineCap='round';
  const lin=(x0,y0,x1,y1,st)=>{const q=g.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,col])=>q.addColorStop(o,col));return q;};
  const path=k=>{g.beginPath();g.moveTo(0,240-222*k);g.bezierCurveTo(60*k,240-188*k,120*k,240-196*k,170*k,240-200*k);g.bezierCurveTo(180*k,240-30*k,150*k,240+130*k,0,240+224*k);g.bezierCurveTo(-150*k,240+130*k,-180*k,240-30*k,-170*k,240-200*k);g.bezierCurveTo(-120*k,240-196*k,-60*k,240-188*k,0,240-222*k);g.closePath();};
  g.save();g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=20;g.shadowOffsetY=6;path(1);g.fillStyle=lin(-170,20,170,460,[[0,'#f6dd93'],[.3,'#b88f3c'],[.5,'#f0d488'],[.75,'#8a6526'],[1,'#3d2a0d']]);g.fill();g.restore();
  path(1);g.strokeStyle='#2a1c06';g.lineWidth=6;g.stroke();
  g.save();path(.83);g.clip();
  g.fillStyle=lin(-150,0,0,0,[[0,'#c9d1da'],[.5,'#8a94a1'],[1,'#b6bfca']]);g.fillRect(-200,0,200,480);
  g.fillStyle=lin(0,0,150,0,[[0,'#5b6470'],[.6,'#78828f'],[1,'#47505c']]);g.fillRect(0,0,200,480);
  g.fillStyle=lin(-160,60,140,330,[[0,'rgba(255,255,255,0)'],[.38,'rgba(255,255,255,0)'],[.47,'rgba(255,255,255,.5)'],[.58,'rgba(255,255,255,0)'],[1,'rgba(255,255,255,0)']]);g.fillRect(-200,0,400,480);
  g.fillStyle=lin(0,260,0,440,[[0,'rgba(15,18,26,0)'],[1,'rgba(15,18,26,.55)']]);g.fillRect(-200,260,400,220);
  for(let i=0;i<220;i++){const x=-140+r()*280,y=50+r()*370,l=5+r()*30,a=-.6+r()*.3;g.strokeStyle=r()<.5?'rgba(255,255,255,.22)':'rgba(25,30,40,.3)';g.lineWidth=.6+r()*1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke();}
  g.restore();path(.83);g.strokeStyle='#22272f';g.lineWidth=5;g.stroke();path(.805);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.stroke();
  const stud=(x,y,rad)=>{g.save();g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=6;g.shadowOffsetY=3;const q=g.createRadialGradient(x-rad*.35,y-rad*.4,1,x,y,rad);q.addColorStop(0,'#fff0b8');q.addColorStop(.45,'#b88f3c');q.addColorStop(1,'#3d2a0d');g.fillStyle=q;g.beginPath();g.arc(x,y,rad,0,7);g.fill();g.restore();};
  [[0,37],[-148,56],[148,56],[-153,190],[153,190],[-112,336],[112,336],[0,445]].forEach(p=>stud(p[0],p[1],11));
  stud(0,218,46);
  SHD=c;}
function shput(g,x,y,w,sc,al,txt,col){if(al<=0||sc<=0)return;if(!SHD)makeShield();const W=w*.98,H=W*1.2;
  g.save();g.globalAlpha=al;g.translate(x,y);g.scale(sc,sc);g.drawImage(SHD,-W/2,-H/2,W,H);
  g.font='900 '+w*.42+'px system-ui';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=w*.095;g.strokeStyle='#10141b';g.strokeText(txt,0,-w*.02);g.fillStyle=col||'#fff';g.fillText(txt,0,-w*.02);g.restore();}
function mark(g,b,t,kind,v){if(t<0||!v)return;const a=b.w,out=clamp((t-1.15)/.25),beat=t<.25?Math.sin(Math.PI*t/.25)*.25:0,down=v<0,txt=(down?'-':'+')+Math.abs(v);
  flash(g,b.x,b.y,a,.55*(1-clamp(t/.3))*clamp(t/.05),down?'rgba(255,110,100,A)':kind==='heart'?'rgba(255,100,115,A)':'rgba(220,230,255,A)');
  const x=b.x,y=b.y+(down?out:-out)*a*.25,sc=back(clamp(t/.24))+beat,al=clamp(t/.1)*(1-out);
  if(kind==='shield')shput(g,x,y,a*.72,sc,al,txt,down?'#ff6a5e':'#fff');
  else if(kind==='heart')hput(g,x,y,a*.64,sc,al,txt);else sput(g,x,y,a*.78,sc,al,txt,down?'#ff6a5e':'#fff');
  sparks(g,b.x,b.y,t,14,31,down?['#fff','#ffb4a8','#ff5a4a']:['#fff','#ffe2a0','#c3cad4'],a*.8,3);}
function sword(g,a,b,t,n){
  const GO=.3,FLY=.5,w=a.w*.78,u=(t-GO)/FLY,v=t-GO-FLY,txt='+'+n;
  if(t<0)return;
  if(t<GO){sput(g,a.x,a.y,w,back(clamp(t/.24)),clamp(t/.1),txt);return;}
  if(u<1){const e=u*u*(3-2*u);sput(g,a.x+(b.x-a.x)*e,a.y+(b.y-a.y)*e-Math.sin(Math.PI*e)*a.w*.6,w,1-.12*Math.sin(Math.PI*e),1,txt);return;}
  flash(g,b.x,b.y,a.w,.55*(1-clamp(v/.3)),'rgba(220,230,255,A)');
  const beat=v<.25?Math.sin(Math.PI*v/.25)*.25:0,out=clamp((v-.55)/.25);
  sput(g,b.x,b.y-out*a.w*.25,w,1+beat,1-out,txt);
  sparks(g,b.x,b.y,v,14,31,['#fff','#ffe2a0','#c3cad4'],a.w*.8,3);
}

  // il fumo di Mariute: a = lei, b = nemico colpito, lost = attacco tolto
  function puff(g, i, x, y, s, rot, al) {
    if (al <= 0 || s <= 0 || !SMOKE.width) return;
    var n = SMOKE.height;
    g.save(); g.globalAlpha = clamp(al); g.translate(x, y); g.rotate(rot); g.drawImage(SMOKE, (i % 6) * n, 0, n, n, -s / 2, -s / 2, s, s); g.restore();
  }
  var SMOKE_MARK = 3.7;
  function smoke(g, a, b, t, lost) {
    var w = a.w, i, r, u, e;
    // bocca della canna sulla carta di Mariute
    var mx = a.x + a.w * 0.27, my = a.y + a.h * 0.06, dx = b.x - mx, dy = b.y - my;
    for (i = 0; i < 12; i++) {
      r = rng(5 + i * 31); u = (t - i * 0.08) / 1.6; if (u < 0 || u > 1) continue;
      puff(g, i, mx + Math.sin(i * 1.7 + u * 4) * w * 0.1 * u, my - w * 0.55 * ease(u), w * (0.16 + 0.6 * u), r() * 6 + u * (r() - 0.5) * 3, 0.7 * Math.sin(Math.PI * Math.min(1, u * 1.3)) * (1 - u * 0.4));
    }
    // il fumo va dritto al nemico, piano
    for (i = 0; i < 100; i++) {
      r = rng(700 + i * 53); u = (t - 0.2 - i * 0.011) / 1.3; if (u < 0 || u > 1) continue;
      e = 0.5 * u + 0.5 * u * u * (3 - 2 * u);
      var j = (r() - 0.5) * w * 0.14 * e;
      puff(g, i, mx + dx * e + j, my + dy * e + (r() - 0.5) * w * 0.14 * e, w * (0.18 + 0.42 * e + r() * 0.1), r() * 6 + t * (r() - 0.5) * 1.1, 0.5 * clamp(u / 0.1) * clamp((1 - u) / 0.25));
    }
    // avvolge la carta colpita e sale
    for (i = 0; i < 44; i++) {
      r = rng(3000 + i * 71); var born = 1.35 + r() * 1.15, life = 1.6 + r() * 0.9; u = (t - born) / life; if (u < 0 || u > 1) continue;
      var px = (r() - 0.5) * b.w * 1.05, py = (r() - 0.35) * b.h * 0.95, sp = (r() - 0.5) * 2;
      puff(g, i, b.x + px + Math.sin(t * 1.1 + i) * w * 0.08 + px * 0.25 * u, b.y + py - w * 0.55 * ease(u), w * (0.35 + 0.75 * ease(u)), r() * 6 + t * sp * 0.5, (0.34 + r() * 0.3) * clamp(u / 0.18) * Math.pow(1 - u, 0.8));
    }
    // andato via il fumo, la spada con l'attacco perso
    mark(g, b, t - SMOKE_MARK, 'sword', -lost);
  }

  var PACK_AT = 0.85;
  var SOUL_AT = 2.1, WEB_AT = 0.45, WEB_END = 1.05;   // secondi di volo dell'anima
  // at = istante del disegno in cui arriva il colpo (secondi), end = quando è tutto sparito
  /* L'ascia di Zizabel: parte dalla sua carta, gira sul suo centro col filo in avanti, si pianta nella carta colpita
     e manda in pezzi lo scudo. Le coordinate sono i punti di img/fx_axe.webp */
  const AXE_AT=.95,AXE_END=2.2;
  // px,py = perno: il centro in volo, il filo della lama quando è piantata (la parte dentro la carta non si disegna)
  function axeAt(g,x,y,sc,turn,al,px,py,cut){if(al<=0||!AXE.complete)return;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(turn);g.scale(sc,sc);g.translate(-px,-py);
    if(cut){g.beginPath();g.moveTo(-203,947);g.lineTo(-203,-323);g.lineTo(992,-323);g.lineTo(992,207);[[452,517],[362,577],[332,612],[277,632],[242,677],[157,717]].forEach(p=>g.lineTo(p[0],p[1]));g.closePath();g.clip();}
    g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=14;g.shadowOffsetY=6;g.drawImage(AXE,0,0);g.restore();}
  function crack(g,x,y,w,u,al){if(u<=0||al<=0)return;const r=rng(17);g.save();g.lineCap='round';g.lineJoin='round';
    [[2.45,.62],[-.7,.58],[.35,.3],[1.5,.42],[3.5,.36],[-2.2,.28],[.9,.34]].forEach(([an,len])=>{const pts=[[x,y]];
      for(let i=1;i<=4;i++){const d=w*len*i/4*u,j=(r()-.5)*w*.07;pts.push([x+Math.cos(an)*d-Math.sin(an)*j,y+Math.sin(an)*d+Math.cos(an)*j]);}
      [['rgba(255,235,200,'+.55*al+')',w*.028,1.4],['rgba(8,4,2,'+.95*al+')',w*.024,0]].forEach(([col,lw,off])=>{g.strokeStyle=col;
        for(let i=1;i<pts.length;i++){g.lineWidth=lw*(1-(i-1)/4.6);g.beginPath();g.moveTo(pts[i-1][0]+off,pts[i-1][1]+off);g.lineTo(pts[i][0]+off,pts[i][1]+off);g.stroke();}});});
    g.restore();}
  function shards(g,x,y,w,t){if(t<0||t>.7)return;if(!SHD)makeShield();const r=rng(5),W=w*.8,H=W*1.2,e=ease(t/.7);
    [[0,0,.55,.35],[.55,0,1,.4],[0,.35,.4,.68],[.4,.35,1,.62],[0,.68,.55,1],[.55,.62,1,1]].forEach(([x0,y0,x1,y1])=>{
      const cx=(x0+x1)/2-.5,cy=(y0+y1)/2-.5,an=Math.atan2(cy,cx)+(r()-.5)*.6,d=w*(.35+r()*.5)*e,turn=(r()-.5)*4*e;
      g.save();g.globalAlpha=clamp((.7-t)/.3);g.translate(x+cx*W+Math.cos(an)*d,y+cy*H+Math.sin(an)*d+w*1.1*t*t);g.rotate(turn);
      g.beginPath();g.moveTo((x0-.5-cx)*W,(y0-.5-cy)*H);g.lineTo((x1-.5-cx)*W,(y0-.5-cy)*H+W*.07*(r()-.5));g.lineTo((x1-.5-cx)*W+W*.08*(r()-.5),(y1-.5-cy)*H);
      g.lineTo((x0-.5-cx)*W,(y1-.5-cy)*H+W*.07*(r()-.5));g.closePath();g.clip();g.drawImage(SHD,(-.5-cx)*W,(-.5-cy)*H,W,H);g.restore();});}
  function axe(g,a,c,s){const w=c.w,t=s-AXE_AT,sc=w*.82/816,hx=c.x-w*.08,hy=c.y+w*.08;
    if(t<0){const app=clamp(s/.2),u=clamp((s-.25)/(AXE_AT-.25)),e=u*u*.5+u*.5,sx=a.x,sy=a.y-a.h*.15,ex=hx+115*sc,ey=hy-215*sc,dir=ex<sx?1:-1;
      const pos=v=>[sx+(ex-sx)*v,sy+(ey-sy)*v-Math.sin(Math.PI*v)*w*.55],turn=v=>dir*Math.PI*4*(1-v);
      for(let i=3;i>0;i--){const v=clamp(e-i*.022);if(u>0){const p=pos(v);axeAt(g,p[0],p[1],sc,turn(v),.1*(4-i),392,407);}}
      const p=pos(e);axeAt(g,p[0],p[1],sc*(u>0?1:back(app)),turn(e),app,392,407);return;}
    const al=1-clamp((t-.95)/.25);
    crack(g,hx,hy,w,ease(clamp(t/.12)),al);
    flash(g,hx,hy,w*.9,.9*(1-clamp(t/.28)),'rgba(255,220,160,A)');
    axeAt(g,hx,hy,sc,Math.sin(t*48)*.09*Math.exp(-t*7),al,277,622,true);
    sparks(g,hx,hy,t,26,9,['#fff','#ffe2a0','#c3cad4','#8a6526'],w*1.1,3.4);
    shards(g,c.x,c.y,w,t-.04);}

  /* il corno di Rina: carica dalla sua carta, si pianta al centro del bersaglio e resta infilzato.
     HX,HY: il punto di img/fx_horn.webp che resta a filo della carta (sopra, la punta è dentro) */
  const HORN_AT=.72,HORN_END=1.85,HX=728,HY=300,HTURN=-.18;
  function hornAt(g,x,y,sc,turn,al,fx,fy,cut){if(al<=0||!HORN.complete)return;g.save();g.globalAlpha=al;g.translate(x,y);g.scale(fx,fy);g.rotate(turn);g.scale(sc,sc);
    if(cut){g.beginPath();g.rect(-1500,0,3000,2000);g.clip();}g.translate(-HX,-HY);g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=12;g.shadowOffsetY=6;g.drawImage(HORN,0,0);g.restore();}
  function hole(g,x,y,w,t){const r=rng(7),k=clamp(t/.08);g.save();g.globalAlpha=1-clamp((t-.75)/.3);g.translate(x,y);
    for(let i=0;i<9;i++){const an=i/9*6.283+r()*.4,len=w*(.16+r()*.3)*k;let px=0,py=0;g.beginPath();g.moveTo(0,0);
      for(let j=1;j<=4;j++){const q=an+(r()-.5)*.7;px+=Math.cos(q)*len/4;py+=Math.sin(q)*len/4;g.lineTo(px,py);}
      g.strokeStyle='rgba(10,5,0,.95)';g.lineWidth=3;g.stroke();g.strokeStyle='rgba(255,215,150,.7)';g.lineWidth=1;g.stroke();}
    g.fillStyle='rgba(8,4,0,.9)';g.beginPath();g.ellipse(0,0,w*.11*k,w*.065*k,HTURN,0,7);g.fill();g.restore();}
  function dust(g,x,y,w,t,seed,n,up){const r=rng(seed);for(let i=0;i<n;i++){const d=r()*.12,u=(t-d)/(.45+r()*.3);if(u<0||u>1)continue;
    const an=Math.PI*(up?1+r():r()*2),far=w*(.2+r()*.55)*ease(u),px=x+Math.cos(an)*far,py=y+Math.sin(an)*far*.55,rad=w*(.07+r()*.09)*(.5+u),q=g.createRadialGradient(px,py,0,px,py,rad);
    q.addColorStop(0,'rgba(190,160,120,'+.6*(1-u)+')');q.addColorStop(1,'rgba(150,120,90,0)');g.fillStyle=q;g.beginPath();g.arc(px,py,rad,0,7);g.fill();}}
  function chips(g,x,y,w,t){if(t<0||t>.65)return;const r=rng(23);for(let i=0;i<22;i++){const an=-Math.PI*(.08+r()*.84),v=w*(.6+r()*1.3),px=x+Math.cos(an)*v*t*1.3,py=y+Math.sin(an)*v*t*1.3+w*3*t*t,z=w*(.025+r()*.045);
    g.save();g.globalAlpha=clamp((.65-t)/.25);g.translate(px,py);g.rotate(r()*6+t*(r()-.5)*30);g.fillStyle=['#8a5a2a','#c9954a','#4a2c12','#e8cf9a'][i%4];
    g.beginPath();g.moveTo(-z,0);g.lineTo(0,-z*.45);g.lineTo(z*1.2,0);g.lineTo(0,z*.4);g.closePath();g.fill();g.restore();}}
  function horn(g,a,c,T){const w=Math.min(c.w,a.w),t=T-HORN_AT,sc=w*.95/792,fx=c.x<a.x?-1:1,fy=c.y>a.y?-1:1;
    const dx=fx*.72,dy=fy*-.69,along=d=>[c.x-dx*d,c.y-dy*d],mix=(p,q,u)=>[p[0]+(q[0]-p[0])*u,p[1]+(q[1]-p[1])*u];
    const from=[a.x+fx*w*.35,a.y-fy*a.h*.3],wound=along(w*1.15),tip=Math.hypot(HX-726,HY-9)*sc;
    dust(g,a.x,a.y+a.h*.42,w,T-.42,8,10,true);
    const al=clamp((T-.1)/.15)*(1-clamp((t-.8)/.25));
    if(T<.42){const p=mix(from,wound,ease(clamp((T-.15)/.27)));dust(g,a.x,a.y+a.h*.4,w,T-.25,3,8,true);hornAt(g,p[0],p[1],sc,HTURN*ease(clamp((T-.15)/.27)),al,fx,fy);return;}
    if(T<HORN_AT){const u=(T-.42)/(HORN_AT-.42);for(let i=4;i>0;i--){const v=clamp(u-i*.07),q=mix(wound,along(tip),v*v*v);hornAt(g,q[0],q[1],sc,HTURN,.09*(5-i)*u,fx,fy);}
      const q=mix(wound,along(tip),u*u*u);hornAt(g,q[0],q[1],sc,HTURN,al,fx,fy);return;}
    hole(g,c.x,c.y,w,t);
    flash(g,c.x,c.y,w*1.05,.9*(1-clamp(t/.26)),'rgba(255,200,120,A)');
    dust(g,c.x,c.y+c.h*.3,w*1.2,t,41,16,false);
    const p=along(Math.max(0,tip*(1-back(clamp(t/.1)))));
    hornAt(g,p[0],p[1],sc,HTURN+Math.sin(t*55)*.07*Math.exp(-t*7),al,fx,fy,t>.035);
    chips(g,c.x,c.y,w,t-.02);sparks(g,c.x,c.y,t,20,9,['#fff','#ffe2a0','#e0a050'],w*1.1,3.2);}

  /* l'occhio di Adalberto: una scia parte da lui, l'occhio si apre sotto la preda (fx_eye_shut, poi fx_eye
     dentro una mandorla che si allarga), il mirino si stringe e parte il lampo. Coordinate: punti delle due immagini */
  const EYE_AT=1.5,EYE_END=2.4,EX=398,EY=450,EL=[126,467],ER=[672,467];
  function almond(g,u){const top=535+(276-535)*u,bot=537+(640-537)*u,mx=(EL[0]+ER[0])/2,ey=467;
    g.beginPath();g.moveTo(EL[0],EL[1]);g.quadraticCurveTo(mx,2*top-ey,ER[0],ER[1]);g.quadraticCurveTo(mx,2*bot-ey,EL[0],EL[1]);g.closePath();}
  function eyeAt(g,x,y,sc,open,al){if(al<=0||!EYE.complete||!SHUT.complete)return;g.save();g.globalAlpha=al;g.translate(x,y);g.scale(sc,sc);g.translate(-EX,-EY);
    g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=14;g.shadowOffsetY=6;g.drawImage(SHUT,0,0);g.shadowColor='transparent';
    if(open>.01){g.save();almond(g,open);g.clip();g.drawImage(EYE,0,0);g.restore();
      almond(g,open);g.strokeStyle='rgba(52,44,80,'+.85*(1-clamp((open-.8)/.2))+')';g.lineWidth=9;g.stroke();
      const f=clamp((open-.82)/.18);if(f>0){g.globalAlpha=al*f;g.drawImage(EYE,0,0);}}
    g.restore();}
  function reticle(g,x,y,r,rot,al){if(al<=0)return;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(rot);g.shadowColor='#ffc94a';g.shadowBlur=14;
    g.strokeStyle='#ffe59a';g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.arc(0,0,r,i*Math.PI/2+.25,i*Math.PI/2+1.32);g.stroke();
      g.save();g.rotate(i*Math.PI/2);g.fillStyle='#fff3c4';g.beginPath();g.moveTo(r*.62,0);g.lineTo(r*1.3,-r*.13);g.lineTo(r*1.3,r*.13);g.closePath();g.fill();g.restore();}
    g.lineWidth=1.5;g.beginPath();g.arc(0,0,r*.62,0,7);g.stroke();g.restore();}
  function beam(g,x0,y0,x1,y1,w,al){if(al<=0)return;g.save();g.globalCompositeOperation='lighter';g.lineCap='round';
    [[w*.42,'rgba(255,170,40,'+.35*al+')'],[w*.2,'rgba(255,215,90,'+.75*al+')'],[w*.08,'rgba(255,255,235,'+al+')']].forEach(([lw,col])=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();});g.restore();}
  function eye(g,a,c,T){const w=Math.min(c.w,a.w),h=Math.min(c.h,a.h),dir=a.y>c.y?1:-1,ex=c.x,ey=c.y+dir*h*.72,sc=w*1.12/800,t=T-EYE_AT;
    const fly=clamp((T-.15)/.35);if(fly>0&&fly<1){const r=rng(4);for(let i=0;i<14;i++){const v=clamp(fly-i*.025),e=ease(v),px=a.x+(ex-a.x)*e,py=a.y+(ey-a.y)*e-Math.sin(Math.PI*e)*w*.5;
      flash(g,px+(r()-.5)*8,py+(r()-.5)*8,w*.22*(1-i/16),.85*(1-i/15),'rgba(255,215,110,A)');}}
    const app=clamp((T-.45)/.22),out=clamp((t-.55)/.3);
    let open=back(clamp((T-.82)/.3));if(t>.38)open=1-ease(clamp((t-.38)/.18));open=Math.max(0,Math.min(1,open));
    const hover=Math.sin(T*5)*w*.02,recoil=t>0?dir*w*.12*Math.sin(Math.PI*clamp(t/.22)):0;
    if(T>1.05&&t<.12){const u=ease(clamp((T-1.05)/.35));reticle(g,c.x,c.y,w*(.95-.6*u),(1-u)*2.4,clamp((T-1.05)/.12)*(1-clamp(t/.1)));}
    if(app>0){flash(g,ex,ey,w*.9,.55*(1-clamp((T-.5)/.4))+.3*open*(1-out),'rgba(255,200,80,A)');
      eyeAt(g,ex,ey+hover+recoil,sc*back(app)*(1-.35*out),open,app*(1-out));}
    const charge=clamp((T-1.28)/.22);if(charge>0&&t<0)flash(g,ex,ey+hover,w*.5*charge,charge,'rgba(255,250,210,A)');
    if(t>=0){const len=clamp(t/.07),y0=ey+recoil;
      beam(g,ex,y0,ex+(c.x-ex)*len,y0+(c.y-y0)*len,w*(1+.3*Math.sin(t*90)),1-clamp((t-.14)/.2));
      flash(g,c.x,c.y,w*1.1,1-clamp(t/.32),'rgba(255,225,130,A)');
      sparks(g,c.x,c.y,t,24,9,['#fff','#ffe59a','#ffb830'],w*1.1,3.2);}}

  /* il pugnale di Burletta: l'ombra lo avvolge, scivola alle spalle del nemico, il pugnale esce dal buio e
     trafigge. DTX,DTY: la punta in img/fx_dagger.webp; DAX,DAY: il punto a filo della carta; DUX,DUY: verso la punta */
  const DAG_AT=1.3,DAG_END=2.4,DTX=2,DTY=811,DAX=170,DAY=633,DUX=-.694,DUY=.720;
  function dagAt(g,x,y,sc,fy,al,wob,cut){if(al<=0||!DAG.complete)return;g.save();g.globalAlpha=al;g.translate(x,y);g.scale(1,fy);g.rotate(wob);g.scale(sc,sc);
    if(cut){const nx=-DUY,ny=DUX,L=3000;g.beginPath();g.moveTo(nx*L,ny*L);g.lineTo(-nx*L,-ny*L);g.lineTo(-nx*L-DUX*L,-ny*L-DUY*L);g.lineTo(nx*L-DUX*L,ny*L-DUY*L);g.closePath();g.clip();}
    g.translate(-DAX,-DAY);g.shadowColor='rgba(0,0,0,.65)';g.shadowBlur=14;g.shadowOffsetY=6;g.drawImage(DAG,0,0);g.restore();}
  function murk(g,x,y,rad,al,seed,T){if(al<=0||rad<=0)return;const r=rng(seed);for(let i=0;i<18;i++){const an=r()*6.283+T*(r()-.5)*5,d=rad*.6*Math.sqrt(r()),px=x+Math.cos(an)*d,py=y+Math.sin(an)*d*.8,q=rad*(.3+r()*.4),
    gr=g.createRadialGradient(px,py,0,px,py,q);gr.addColorStop(0,(i%4?'rgba(6,10,12,':'rgba(30,90,70,')+al*.8+')');gr.addColorStop(1,'rgba(6,10,12,0)');g.fillStyle=gr;g.beginPath();g.arc(px,py,q,0,7);g.fill();}}
  function cutline(g,x,y,w,fy,t){if(t<0||t>.5)return;const k=clamp(t/.07);g.save();g.translate(x,y);g.scale(1,fy);g.rotate(Math.atan2(DUY,DUX));g.globalAlpha=1-clamp((t-.15)/.35);
    const L=w*.95,x1=-L+2*L*k;[[w*.11,'rgba(60,220,160,.45)'],[w*.035,'#fff']].forEach(([h,col])=>{g.fillStyle=col;g.beginPath();g.moveTo(-L,0);g.quadraticCurveTo((x1-L)/2,-h,x1,0);g.quadraticCurveTo((x1-L)/2,h,-L,0);g.fill();});g.restore();}
  function dagger(g,a,c,T){const w=Math.min(c.w,a.w),fy=c.y>a.y?-1:1,sc=w*1.38/1120,t=T-DAG_AT,dx=DUX,dy=DUY*fy;
    const along=d=>[c.x-dx*d,c.y-dy*d],tip=Math.hypot(DAX-DTX,DAY-DTY)*sc,home=along(w*.45);
    murk(g,a.x,a.y,a.w*.75,clamp(T/.2)*(1-clamp((T-.75)/.35)),11,T);
    const fly=clamp((T-.25)/.45);if(fly>0&&fly<1){for(let i=9;i>=0;i--){const v=ease(clamp(fly-i*.045));murk(g,a.x+(home[0]-a.x)*v-Math.sin(Math.PI*v)*w*.7,a.y+(home[1]-a.y)*v,w*.34*(1-i/14),1-i/11,20+i,T);}}
    murk(g,home[0],home[1],w*.8*ease(clamp((T-.62)/.25)),clamp((T-.62)/.2)*(1-clamp((t-.05)/.4)),31,T);
    const al=clamp((T-.75)/.18)*(1-clamp((t-.75)/.3));
    if(t<0){const show=back(clamp((T-.75)/.25)),pull=ease(clamp((T-1)/.2)),lunge=Math.pow(clamp((T-1.2)/.1),3);
      let d=tip+w*(.05*show+.22*pull);d+=(tip*.2-d)*lunge;
      if(lunge>0)for(let i=3;i>0;i--){const p=along(d+i*w*.14);dagAt(g,p[0],p[1],sc,fy,.14*(4-i),0);}
      const p=along(d);dagAt(g,p[0],p[1],sc,fy,al,Math.sin(T*40)*.015*pull);
      if(T>1.05)flash(g,p[0]+dx*tip,p[1]+dy*tip,w*.22,Math.sin(Math.PI*clamp((T-1.05)/.15)),'rgba(230,255,245,A)');
      return;}
    cutline(g,c.x,c.y,w,fy,t);flash(g,c.x,c.y,w*.95,.9*(1-clamp(t/.25)),'rgba(190,255,225,A)');
    const p=along(Math.max(0,tip*(1-back(clamp(t/.09)))));
    dagAt(g,p[0],p[1],sc,fy,al,Math.sin(t*55)*.06*Math.exp(-t*7),t>.03);
    murk(g,c.x,c.y,w*.35,.7*(1-clamp(t/.6))*clamp(t/.05),41,T);
    sparks(g,c.x,c.y,t,22,9,['#fff','#bfffe0','#3fbf90','#c3cad4'],w*1.15,3.2);}

  // Firewall di 5antino: lo scudo sale dal fondo della carta, le fiamme ondeggiano sopra
  const WALL_AT=.36, WALL_GO=WALL_AT+.16;
  function wallBox(c){const w=c.w*1.18,h=w*(WALL.height/WALL.width||.6);return {w:w,h:h,x:c.x-w/2,y:c.y+c.h/2-h};}
  function shield(g,c,t,rise,alpha,glow){if(rise<=0||alpha<=0||!WALL.width)return;const b=wallBox(c),w=b.w,h=b.h,bx=b.x,y=b.y,d=Math.min(2,window.devicePixelRatio||1);
    g.save();g.globalAlpha=alpha;g.beginPath();g.rect(bx-30,y+h*(1-rise)-6,w+60,h*rise+30);g.clip();
    g.shadowColor='rgba(70,190,255,.95)';g.shadowBlur=(8+glow*22)*d;g.drawImage(WALL,bx,y,w,h);g.shadowBlur=0;g.globalCompositeOperation='lighter';
    if(WFIRE.width)for(let i=0;i<22;i++){const sh=WFIRE.height/22,off=Math.sin(t*12+i*.8)*w*.014,up=Math.sin(t*9+i*.5)*h*.012;
      g.globalAlpha=alpha*(.28+.18*Math.sin(t*15+i));g.drawImage(WFIRE,0,sh*i,WFIRE.width,sh+1,bx+off,y+h*i/22+up,w,h/22+1);}
    if(glow>0){g.globalAlpha=alpha*glow*.55;g.drawImage(WALL,bx,y,w,h);}
    if(rise<1){g.globalAlpha=alpha;g.fillStyle='rgba(180,235,255,.9)';g.fillRect(bx,y+h*(1-rise)-2,w,3);}
    g.restore();}
  // a inizio scontro: sale davanti a ogni alleato, uno dopo l'altro, e rientra
  function wallup(g,c,t){const s=t-(c.i||0)*.09,down=clamp((t-1.65)/.4);
    shield(g,c,t,ease(clamp(s/.45))*(1-down*down),1-down*.3,s>.4?Math.max(0,1-(s-.4)/.5):0);}
  // al primo colpo: compare, si crepa e va in schegge esagonali
  function wallbreak(g,c,t){const hit=t>=WALL_AT;
    if(t<WALL_GO){const sx=hit?Math.sin(t*90)*4:0,d=Math.min(2,window.devicePixelRatio||1);
      shield(g,{x:c.x+sx,y:c.y,w:c.w,h:c.h},t,ease(clamp(t/.3)),1,hit?1:0);
      if(hit){g.save();g.strokeStyle='#eaffff';g.shadowColor='#35c8ff';g.shadowBlur=8*d;g.lineWidth=2.5;const cx=c.x+sx,cy=c.y+c.h*.12;
        for(let k=0;k<7;k++){const a=k*.9+.3;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*c.w*.19+4,cy+Math.sin(a)*c.w*.15);g.lineTo(cx+Math.cos(a+.25)*c.w*.44,cy+Math.sin(a+.25)*c.w*.32);g.stroke();}g.restore();}}
    const u=t-WALL_GO;
    if(u>0&&u<.9&&WALL.width){const b=wallBox(c),cols=5,rws=4,w=b.w/cols,h=b.h/rws;
      for(let j=0;j<rws;j++)for(let i=0;i<cols;i++){const n=(i*7+j*13)%10/10,vx=(i-2)*34+(n-.5)*40,vy=-90-(rws-j)*30-n*50;
        g.save();g.globalAlpha=clamp(1-(u-.45)/.45);g.translate(b.x+i*w+w/2+vx*u,b.y+j*h+h/2+vy*u+420*u*u);g.rotate((n-.5)*9*u);g.beginPath();
        for(let k=0;k<6;k++){const q=k*Math.PI/3;g[k?'lineTo':'moveTo'](Math.cos(q)*w*.62,Math.sin(q)*h*.68);}
        g.closePath();g.clip();g.drawImage(WALL,i/cols*WALL.width,j/rws*WALL.height,WALL.width/cols,WALL.height/rws,-w/2,-h/2,w,h);g.restore();}
      for(let k=0;k<18;k++){const a=k*2.4,d=ease(clamp(u/.6))*(40+k%5*12);g.save();g.globalAlpha=clamp(1-u/.6);g.fillStyle=k%2?'#aeeaff':'#ff8a2a';
        g.fillRect(c.x+Math.cos(a)*d,c.y+c.h*.05+Math.sin(a)*d*.7,3.5,3.5);g.restore();}}}

  // Bersaglio agganciato di Sandr4: il mirino parte da lei, cala girando sulla preda e si aggancia
  const LOCK_AT=.9, LOCK_END=2.05;
  function reticle(g,x,y,s,rot,a,glow){if(a<=0||!RET.width)return;const d=Math.min(2,window.devicePixelRatio||1);
    g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(rot);g.shadowColor='rgba(255,30,20,.95)';g.shadowBlur=glow*d;g.drawImage(RET,-s/2,-s/2,s,s);g.restore();}
  function lock(g,c,t){const w=c.w,x=c.x,y=c.y-c.h*.02,from=c.from,p=clamp(t/LOCK_AT),e=ease(p),u=t-LOCK_AT,d=Math.min(2,window.devicePixelRatio||1);
    let s=w*(3.4-2.25*e),rot=(1-e)*3.6,a=clamp(t/.2),glow=10;
    if(p<1&&from){const sx=from.x,sy=from.y-from.h*.15,k=clamp(t/.35);g.save();g.globalAlpha=.75*clamp(t/.15)*(1-clamp((p-.85)/.15));g.strokeStyle='#ff3a2a';g.lineWidth=1.6;g.shadowColor='#ff2a1f';g.shadowBlur=8*d;g.beginPath();g.moveTo(sx,sy);g.lineTo(sx+(x-sx)*k,sy+(y-sy)*k);g.stroke();g.restore();}
    if(u>0){s=w*1.15*(1+.16*Math.sin(Math.PI*clamp(u/.14)));glow=10+16*Math.max(0,1-u/.4);
      // si stringe fino alla misura del segno che resta sulla carta
      const q=ease(clamp((u-.75)/.35));s=w*(1.15*(1+.16*Math.sin(Math.PI*clamp(u/.14)))-.27*q);a=1-.2*q;rot=0;
      if(u>1)a*=1-clamp((t-LOCK_END+.15)/.15);}
    reticle(g,x,y,s,rot,a,glow);
    if(u>0){flash(g,x,y,w*.75,.85*(1-clamp(u/.28)),'rgba(255,70,40,A)');
      if(u<.45){g.save();g.globalAlpha=1-u/.45;g.strokeStyle='#ff5a45';g.lineWidth=2.5;g.beginPath();g.arc(x,y,w*(.55+u*1.3),0,7);g.stroke();g.restore();}}}
  // il bersaglio agganciato viene colpito: il mirino si accende
  function lockhit(g,c,t){const x=c.x,y=c.y-c.h*.02;reticle(g,x,y,c.w*.88*(1+.3*Math.sin(Math.PI*clamp(t/.22))),0,1-clamp((t-.22)/.18),10+22*Math.max(0,1-t/.4));
    flash(g,x,y,c.w,.9*(1-clamp(t/.3)),'rgba(255,70,40,A)');}

// la supernova di Gennaro oro: un sole solo per tutta la squadra nemica (c.to sono le carte colpite)
const NOVA_BOOM=1.45,NOVA_AT=1.6,NOVA_END=2.4;
function nova(g,c,t){
  const w=c.w,xs=c.to.map(r=>r.x),ex=(Math.min(...xs)+Math.max(...xs))/2,ey=(c.to[0].y+c.y)/2;
  const sun=(x,y,s,rot,al)=>{if(al<=0||!NOVA.width)return;g.save();g.globalAlpha=al;g.translate(x,y);g.rotate(rot);g.drawImage(NOVA,-s/2,-s/2,s,s);g.restore();};
  if(t<NOVA_BOOM){
    // nasce da lui, sale e si gonfia; poco prima di esplodere si comprime
    const up=ease(clamp((t-.05)/.8)),x=c.x+(ex-c.x)*up,y=c.y+(ey-c.y)*up,sq=clamp((t-1.15)/.3);
    const s=w*(.35+1.75*ease(clamp((t-.05)/1.1)))*(1-.38*sq*sq)*(1+.035*Math.sin(t*22));
    flash(g,x,y,s*.8,(.45+.4*sq)*clamp(t/.15),'rgba(255,170,40,A)');sun(x,y,s,t*.9,clamp((t-.05)/.15));
    for(let i=0;i<16;i++){const ph=(t*1.6+i*.137)%1,an=i*2.4,d=s*(.95-.6*ph);g.globalAlpha=ph*clamp((t-.3)/.3);g.fillStyle=i%2?'#ffe9a0':'#ffb020';g.fillRect(x+Math.cos(an)*d,y+Math.sin(an)*d,3,3);}
    g.globalAlpha=1;return;
  }
  // esplosione: il sole si spalanca, lampo e onda d'urto
  const u=t-NOVA_BOOM;
  sun(ex,ey,w*(1.4+5.2*ease(clamp(u/.45))),1.3+u*.5,1-clamp((u-.08)/.45));
  flash(g,ex,ey,w*(1+4.5*ease(clamp(u/.3))),.95*(1-clamp(u/.5)),'rgba(255,180,50,A)');
  if(u<.3){g.fillStyle='rgba(255,240,200,'+.7*(1-u/.3)+')';g.fillRect(0,0,window.innerWidth,window.innerHeight);}
  [0,.1].forEach((d,i)=>{const q=(u-d)/.6;if(q<=0||q>=1)return;g.save();g.globalAlpha=1-q;g.strokeStyle=i?'#ff9a20':'#ffe9a0';g.lineWidth=(i?5:9)*(1-q)+1;g.shadowColor='#ffb020';g.shadowBlur=14;
    g.beginPath();g.ellipse(ex,ey,w*6*ease(q),w*3.2*ease(q),0,0,7);g.stroke();g.restore();});
  c.to.forEach((r,i)=>{const h=u-.12-Math.abs(r.x-ex)/1600;if(h<=0)return;
    flash(g,r.x,r.y,w*.8,.8*(1-clamp(h/.35)),'rgba(255,150,30,A)');
    for(let j=0;j<9;j++){const an=j*.7+i,d=ease(clamp(h/.7))*(24+j%3*16);g.globalAlpha=clamp(1-h/.7);g.fillStyle=j%2?'#ffd24a':'#ff6a1a';g.fillRect(r.x+Math.cos(an)*d,r.y+Math.sin(an)*d-18*h,3.5,3.5);}
    g.globalAlpha=1;});
}

// la luna di Mauro: una sola per tutte le creature della Notte che prendono attacco (c.to)
const MOON_MARK=2.05,MOON_END=2.9;
let RAYS;
function moon(g,c,t){
  const w=c.w,h0=c.h,al=clamp((t-.2)/.25)*(1-clamp((t-2.5)/.4)),up=ease(clamp((t-.2)/.9)),s=w*(.3+1.2*up);
  const top=Math.max(w*.75,c.y-h0*.92),mx=c.x,my=c.y+(top-c.y)*up+Math.sin(t*3)*2;
  g.fillStyle='rgba(8,6,30,'+.55*clamp((t-.1)/.5)*(1-clamp((t-2.4)/.5))+')';g.fillRect(0,0,window.innerWidth,window.innerHeight);
  const dot=(x,y,r,al2,col)=>{if(al2<=0||r<=0)return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+col+','+al2+')');q.addColorStop(1,'rgba('+col+',0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill();};
  const rnd=(a,b)=>{const n=Math.sin(a)*b;return n-Math.floor(n);};
  // i fasci si disegnano piccoli e si ingrandiscono: i bordi restano sfumati su ogni telefono
  const K=.22,W=window.innerWidth,H=window.innerHeight;
  if(!RAYS)RAYS=document.createElement('canvas');
  if(RAYS.width!==Math.ceil(W*K)||RAYS.height!==Math.ceil(H*K)){RAYS.width=Math.ceil(W*K);RAYS.height=Math.ceil(H*K);}
  const f=RAYS.getContext('2d');f.setTransform(1,0,0,1,0,0);f.clearRect(0,0,RAYS.width,RAYS.height);f.setTransform(K,0,0,K,0,0);f.globalCompositeOperation='lighter';
  const beams=[];
  c.to.forEach((r,i)=>{const h=t-1.15-i*.08;if(h<=0||al<=0)return;
    const k=ease(clamp(h/.35)),a=clamp(h/.2)*(1-clamp((t-2.3)/.4)),botY=r.y+r.h*.42,bx=mx+(r.x-mx)*k,by=my+(botY-my)*k,bw=r.w*.5*k;
    beams.push({r,i,k,a,botY,bx,by,bw});
    const shaft=(off,tw,bot,al2,col)=>{[1.5,1,.55].forEach(m=>{const q=f.createLinearGradient(mx,my,bx,by+1);
      q.addColorStop(0,'rgba('+col+',0)');q.addColorStop(.12,'rgba('+col+','+al2*.45+')');q.addColorStop(.6,'rgba('+col+','+al2*.25+')');q.addColorStop(1,'rgba('+col+',0)');
      f.fillStyle=q;f.beginPath();f.moveTo(mx+off*6-tw*m,my);f.lineTo(mx+off*6+tw*m,my);f.lineTo(bx+off*bw+bot*m,by);f.lineTo(bx+off*bw-bot*m,by);f.closePath();f.fill();});};
    shaft(0,7,bw*1.05,.3*a,'150,120,235');
    for(let j=0;j<9;j++){const rn=rnd(j*12.9+i*4.1,43758.5453),off=-.82+j*.205+Math.sin(t*1.3+j*1.7+i)*.07,fl=.55+.45*Math.sin(t*(2+rn*3)+j*2.1+i);
      shaft(off,.8+rn,bw*(.035+rn*.09),(.2+rn*.26)*a*fl,j%3?'200,185,255':'235,230,255');}
  });
  g.save();g.globalCompositeOperation='lighter';g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  if(beams.length)g.drawImage(RAYS,0,0,RAYS.width/K,RAYS.height/K);
  beams.forEach(({r,i,k,a,botY,bx,by,bw})=>{
    // chiazza di luce dove il fascio si posa, e il pulviscolo dentro
    g.save();g.translate(r.x,botY);g.scale(1,.3);dot(0,0,r.w*.62,.55*a*k,'190,165,255');g.restore();
    dot(r.x,r.y,r.w*.7,.22*a*k,'170,140,255');
    for(let j=0;j<34;j++){const rn=rnd(j*78.2+i*9.7,43758.5453),r2=rnd(j*39.4+i,24634.6),p=(rn+t*(.04+r2*.07))%1;
      g.globalAlpha=a*k*p*(1-p*.6)*(.4+.6*Math.abs(Math.sin(t*3+j)));g.fillStyle='#e9e2ff';g.beginPath();g.arc(mx+(bx-mx)*p+(r2-.5)*2*(6+(bw*.9-6)*p)+Math.sin(t*2+j)*2,my+(by-my)*p,.5+rn*1.1,0,7);g.fill();}
    g.globalAlpha=1;});
  g.restore();
  if(al>0&&MOON.width){dot(mx,my,s*.9,.5*al,'170,130,255');g.save();g.globalAlpha=al;g.translate(mx,my);g.rotate(-.22*(1-up));g.drawImage(MOON,-s/2,-s/2,s,s);g.restore();}
}

// il ruggito di Pierpaolo oro: onde d'urto che partono da lui verso il bersaglio (c)
const ROAR_START=.55,ROAR_GAP=.16,ROAR_FLY=.5,ROAR_N=7,ROAR_HIT=.96,ROAR_MARK=1.95,ROAR_END=2.4;
function roar(g,a,b,t){
  const w=a.w,sx=a.x,sy=a.y-a.h*.08,tx=b.x,ty=b.y-b.h*.05,ang=Math.atan2(ty-sy,tx-sx),D=Math.hypot(tx-sx,ty-sy);
  const rnd=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v);},out=v=>1-Math.pow(1-v,2);
  const build=clamp((t-.05)/.45)*(1-clamp((t-.6)/.2));
  g.fillStyle='rgba(2,6,20,'+.35*clamp((t-.1)/.4)*(1-clamp((t-1.9)/.4))+')';g.fillRect(0,0,window.innerWidth,window.innerHeight);
  // il fiato risucchiato prima del ruggito
  if(build>0)for(let i=0;i<26;i++){const p=(t*2.4+rnd(i))%1,an=rnd(i+40)*6.283,d=w*(1.1-p);g.strokeStyle='rgba(170,215,255,'+.6*build*p+')';g.lineWidth=1.2;g.beginPath();g.moveTo(sx+Math.cos(an)*d,sy+Math.sin(an)*d);g.lineTo(sx+Math.cos(an)*(d+9),sy+Math.sin(an)*(d+9));g.stroke();}
  g.save();g.translate(sx,sy);g.rotate(ang);g.lineCap='round';
  // ogni onda è un arco di aria compressa: ombra dietro, cresta chiara davanti, scariche blu
  for(let i=0;i<ROAR_N;i++){const q=(t-ROAR_START-i*ROAR_GAP)/ROAR_FLY;if(q<=0||q>=1.18)continue;
    const d=w*.3+(D-w*.3)*out(q),half=w*(.3+.62*Math.min(q,1)),al=clamp(q/.12)*(1-clamp((q-.82)/.36)),R=half*1.35,phi=Math.asin(Math.min(.98,half/R));
    // i bordi morbidi sono tratti larghi e leggeri uno sopra l'altro (la sfocatura del canvas non va su tutti i telefoni)
    const arc=(off,lw,rgb,a1,soft)=>{const gr=g.createLinearGradient(0,-half,0,half);gr.addColorStop(0,'rgba('+rgb+',0)');gr.addColorStop(.5,'rgba('+rgb+','+a1+')');gr.addColorStop(1,'rgba('+rgb+',0)');g.strokeStyle=gr;
      (soft?[[2,.3],[1.3,.4],[.7,.55]]:[[1,1]]).forEach(([m,o])=>{g.globalAlpha=o;g.lineWidth=lw*m;g.beginPath();
        for(let k=0;k<=28;k++){const u=-phi+2*phi*k/28,r=R+off+(rnd(i*31+k+Math.floor(t*30)*.13)-.5)*2.2,px=d-R+Math.cos(u)*r,py=Math.sin(u)*r;k?g.lineTo(px,py):g.moveTo(px,py);}g.stroke();});g.globalAlpha=1;};
    arc(-13,14,'0,4,18',.6*al,true);
    g.globalCompositeOperation='lighter';
    arc(-3,13,'70,140,255',.45*al,true);arc(2,5,'170,220,255',.7*al,true);arc(5,1.6,'255,255,255',.95*al);
    g.globalCompositeOperation='source-over';
    g.strokeStyle='rgba(185,225,255,'+.9*al+')';g.lineWidth=1.3;g.shadowColor='#3f8cff';g.shadowBlur=8;
    for(let s=0;s<2;s++){const u=(rnd(i*7+s+Math.floor(t*18))-.5)*1.7*phi;let px=d-R+Math.cos(u)*R,py=Math.sin(u)*R;g.beginPath();g.moveTo(px,py);
      for(let k=1;k<5;k++){px+=(rnd(k+s*9+i+Math.floor(t*30))-.65)*14;py+=(rnd(k*3+s+i+Math.floor(t*30))-.5)*16;g.lineTo(px,py);}g.stroke();}
    g.shadowBlur=0;
  }
  // polvere trascinata dal soffio
  for(let i=0;i<90;i++){const q=(t-ROAR_START-rnd(i)*1.05)/(.45+rnd(i+9)*.25);if(q<=0||q>=1)continue;
    const d=w*.3+(D+w*.3)*q,spread=(rnd(i+3)-.5)*(w*.4+w*1.3*q);g.strokeStyle='rgba(190,215,255,'+.7*Math.sin(Math.PI*q)+')';g.lineWidth=.6+rnd(i+5)*1.4;g.beginPath();g.moveTo(d,spread);g.lineTo(d-6-rnd(i+2)*14,spread*.97);g.stroke();}
  g.restore();
}
// le carte vere: chi ruggisce si gonfia e trema, il bersaglio è scosso, spinto indietro e spento
function roarCards(src,dst,sp){
  if(!src||!dst||!src.animate)return;
  const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect(),ang=Math.atan2(b.top-a.top,b.left-a.left),ms=2900;
  const A=[],B=[];
  for(let i=0;i<=87;i++){const t=ms/1000*i/87,r=clamp((t-.4)/.2)*(1-clamp((t-1.75)/.35)),build=clamp((t-.05)/.45)*(1-clamp((t-.6)/.2));
    A.push({transform:'translate('+Math.sin(t*91)*3*r+'px,'+Math.cos(t*77)*2*r+'px) scale('+(1-.05*build+.12*r)+')',filter:'brightness('+(1+.35*r)+')'});
    let hit=0;for(let n=0;n<ROAR_N;n++){const h=t-ROAR_START-n*ROAR_GAP-ROAR_FLY*.82;if(h>0&&h<.24)hit=Math.max(hit,1-h/.24);}
    const push=14*clamp((t-ROAR_START-ROAR_FLY)/.15)*(1-clamp((t-1.85)/.3)),fear=clamp((t-1.15)/.3)*(1-clamp((t-2.5)/.4));
    B.push({transform:'translate('+(Math.cos(ang)*(push+5*hit)+Math.sin(t*97)*6*hit)+'px,'+(Math.sin(ang)*(push+5*hit)+Math.cos(t*83)*3*hit)+'px) rotate('+Math.sin(t*71)*3*hit+'deg)',filter:'saturate('+(1-.65*fear)+') brightness('+(1-.25*fear+.6*hit)+')'});}
  src.animate(A,{duration:ms/sp});dst.animate(B,{duration:ms/sp});
}

// le radici delle Piante: escono da sotto la carta ferita, la avvolgono, la linfa risale e la cura
const ROOTS_MARK=2.4,ROOTS_END=3.15;
 // le radici di una carta: si costruiscono una volta, poi crescono
 function rootsBuild(r,i){ let seed=91+i*733; const R=()=>(seed=(seed*16807)%2147483647)/2147483647; const w=r.width,h=r.height,x0=r.x,y1=r.y+h,list=[];
   function root(sx,sy,pts,width,delay,dur){ // curva morbida per i punti dati, con nodi e torsioni
     const P=[[sx,sy],...pts],out=[];
     for(let s=0;s<P.length-1;s++){const p0=P[Math.max(0,s-1)],p1=P[s],p2=P[s+1],p3=P[Math.min(P.length-1,s+2)];
       for(let k=0;k<16;k++){const t=k/16,t2=t*t,t3=t2*t;const f=j=>.5*(2*p1[j]+(p2[j]-p0[j])*t+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*t2+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*t3);
         out.push([f(0)+(R()-.5)*1.3,f(1)+(R()-.5)*1.3,1+(R()-.5)*.16+(R()<.05?.3:0)]);}}
     list.push({pts:out,width,delay,dur});
     // radichette laterali e peluria
     for(let k=10;k<out.length-6;k+=9+Math.floor(R()*9)){const a=out[k],b=out[k+2],an=Math.atan2(b[1]-a[1],b[0]-a[0])+(R()<.5?-1:1)*(.7+R()*.7),L=w*(.07+R()*.15);
       const m=[a[0]+Math.cos(an)*L*.55+(R()-.5)*7,a[1]+Math.sin(an)*L*.55+(R()-.5)*7],e=[a[0]+Math.cos(an+(R()-.5))*L,a[1]+Math.sin(an+(R()-.5))*L];
       const q=[];for(let j=0;j<=14;j++){const t=j/14;q.push([(1-t)*(1-t)*a[0]+2*(1-t)*t*m[0]+t*t*e[0],(1-t)*(1-t)*a[1]+2*(1-t)*t*m[1]+t*t*e[1],1]);}
       list.push({pts:q,width:width*(.18+R()*.16)*(1-k/out.length*.5),delay:delay+dur*k/out.length,dur:.35});}
   }
   const X=f=>x0+w*f, Y=f=>r.y+h*f;
   root(X(.12),y1+14,[[X(.02),Y(.82)],[X(.09),Y(.62)],[X(-.02),Y(.42)],[X(.1),Y(.24)],[X(.26),Y(.2)]],w*.12,0,.95);
   root(X(.3),y1+16,[[X(.24),Y(.9)],[X(.5),Y(.82)],[X(.78),Y(.68)],[X(1.02),Y(.54)],[X(.92),Y(.4)]],w*.1,.12,.9);
   root(X(.86),y1+14,[[X(.98),Y(.84)],[X(.9),Y(.64)],[X(1.0),Y(.4)],[X(.88),Y(.2)],[X(.7),Y(.17)]],w*.115,.06,1.0);
   root(X(.68),y1+16,[[X(.72),Y(.92)],[X(.48),Y(.9)],[X(.18),Y(.76)],[X(.0),Y(.66)],[X(.12),Y(.52)]],w*.085,.2,.85);
   return list.sort((a,b)=>a.width-b.width);
 }
 function rootStrip(x,o,n,dx,dy,k,col){ // nastro pieno che si assottiglia verso la punta
   const P=o.pts,L=[],Rr=[];
   for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],an=Math.atan2(b[1]-a[1],b[0]-a[0])+Math.PI/2;
     const tip=Math.min(1,(n-1-i)/14), wd=o.width*(1-.72*i/P.length)*(.12+.88*tip)*P[i][2]*k/2;
     L.push([P[i][0]+dx+Math.cos(an)*wd,P[i][1]+dy+Math.sin(an)*wd]);Rr.push([P[i][0]+dx-Math.cos(an)*wd,P[i][1]+dy-Math.sin(an)*wd]);}
   x.fillStyle=col;x.beginPath();L.concat(Rr.reverse()).forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.fill();
 }
 function rootDraw(x,o,grow){const n=Math.floor(o.pts.length*grow);if(n<3)return;
   rootStrip(x,o,n,3,4,1.25,'rgba(0,0,0,.45)');
   rootStrip(x,o,n,0,0,1,'#2a180c');rootStrip(x,o,n,-.5,-.8,.8,'#4d3119');rootStrip(x,o,n,-1,-1.6,.5,'#70492a');rootStrip(x,o,n,-1.5,-2.3,.22,'#a17a4e');
   // venature della corteccia
   if(o.width>6){let s=o.width*97;const r=()=>(s=(s*16807)%2147483647)/2147483647;
     for(let i=3;i<n-8;i+=2){const p=o.pts[i],q=o.pts[i+3],an=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2,off=(r()-.5)*o.width*(1-.7*i/o.pts.length)*.8;
       x.strokeStyle=r()<.62?'rgba(20,9,2,.7)':'rgba(215,175,125,.45)';x.lineWidth=.5+r()*.8;x.beginPath();x.moveTo(p[0]+Math.cos(an)*off,p[1]+Math.sin(an)*off);x.lineTo(q[0]+Math.cos(an)*off,q[1]+Math.sin(an)*off);x.stroke();}}
 }
function roots(x,c,t){
  const w=c.w,h=c.h,cx=c.x,left=c.x-w/2,top=c.y-h/2,bot=top+h,i=c.i||0,u=t-.15-i*.1,gone=clamp((t-2.55)/.55);
  if(!c.roots)c.roots=rootsBuild({x:left,y:top,width:w,height:h},i);
  const glow=(px,py,r,a,col)=>{if(a<=0||r<=0)return;const g=x.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');x.fillStyle=g;x.beginPath();x.arc(px,py,r,0,7);x.fill();};
  // la terra si smuove alla base
  if(u>0){let seed=7+i*31;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
    for(let j=0;j<46;j++){const sx=left+w*R(),vx=(R()-.5)*60,vy=-(30+R()*110),d=u-R()*.45,life=.55+R()*.35,sz=1+R()*3.2,col=R()<.5?'#3a2413':'#6b4a2b';
      if(d<=0||d>life)continue;x.globalAlpha=1-d/life;x.fillStyle=col;x.beginPath();x.arc(sx+vx*d,bot+vy*d+170*d*d,sz,0,7);x.fill();}
    x.globalAlpha=1;glow(cx,bot,w*.7,.55*clamp(u/.3)*(1-gone),'45,28,12');}
  x.save();x.globalAlpha=1-gone;
  c.roots.forEach(o=>rootDraw(x,o,ease(clamp((u-o.delay)/o.dur))*(1-.35*gone)));
  x.restore();
  // la linfa verde risale nelle radici
  const s=t-1.35-i*.1;
  if(s>0&&s<1.1){x.save();x.globalCompositeOperation='lighter';
    c.roots.filter(o=>o.width>6).forEach((o,j)=>{for(let k=0;k<3;k++){const p=s*1.35-k*.16-j*.04;if(p<=0||p>=1)continue;const q=o.pts[Math.floor(p*(o.pts.length-1))];glow(q[0],q[1],o.width*1.5,.85*Math.sin(Math.PI*p),'140,255,110');glow(q[0],q[1],o.width*.45,Math.sin(Math.PI*p),'235,255,210');}});
    glow(cx,top+h*.45,w*.8,.3*Math.sin(Math.PI*clamp(s/1.1)),'120,230,90');x.restore();}
  // il logo delle Piante si accende
  const l=t-1.45-i*.1;
  if(l>0&&l<.95&&PLANT.width){const a=clamp(l/.15)*(1-clamp((l-.65)/.3)),sz=w*.56*(1+.6*(1-ease(clamp(l/.25))));glow(cx,top+h*.42,sz,.6*a,'130,240,100');
    x.save();x.globalAlpha=a;x.shadowColor='#8cff6a';x.shadowBlur=14;x.drawImage(PLANT,cx-sz/2,top+h*.42-sz/2,sz,sz);x.restore();}
}

// la Luce: raggi di sole sulla carta, poi si accende il logo della categoria; il cuore parte a LIGHT_AT
const LIGHT_AT=1.6,LIGHT_END=2.35;
let SUN;
function light(x,c,t){
  const K=.22,i=c.i||0,w=c.w,h=c.h,top=c.y-h/2,cx=c.x,cy=top+h*.42,u=t-.05-i*.1;
  if(!i){x.fillStyle='rgba(20,10,0,'+.3*clamp(t/.4)*(1-clamp((t-1.75)/.4))+')';x.fillRect(0,0,innerWidth,innerHeight);}
  if(u<=0)return;
  const a=clamp(u/.35)*(1-clamp((t-1.75)/.45)),rnd=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v);};
  if(a>0){
    // i raggi su una tela piccola e poi ingrandita: restano morbidi senza filtri
    const ox=cx-w,oy=top-w,sw=w*2,sh=h+w*1.1;
    SUN=SUN||document.createElement('canvas');SUN.width=Math.ceil(sw*K);SUN.height=Math.ceil(sh*K);
    const f=SUN.getContext('2d');f.setTransform(K,0,0,K,-ox*K,-oy*K);f.globalCompositeOperation='lighter';
    const sx=cx-w*.55,sy=top-w*.85,ex=cx+w*.08,ey=top+h*.92,len=ease(clamp(u/.55));
    for(let j=0;j<10;j++){const rn=rnd(j+i*17),off=(j-4.5)/4.5+Math.sin(t*1.2+j*1.9+i)*.08,fl=.55+.45*Math.sin(t*(2+rn*3)+j*2.3+i),tw=1+rn*2,bw=w*(.03+rn*.09),bx=sx+(ex+off*w*.48-sx)*len,by=sy+(ey-sy)*len,x0=sx+off*w*.16;
      [1.6,1,.5].forEach(m=>{const q=f.createLinearGradient(x0,sy,bx,by+1),al=(.14+rn*.2)*a*fl;q.addColorStop(0,'rgba(255,236,170,0)');q.addColorStop(.2,'rgba(255,236,170,'+al+')');q.addColorStop(.65,'rgba(255,200,90,'+al*.6+')');q.addColorStop(1,'rgba(255,180,60,0)');
        f.fillStyle=q;f.beginPath();f.moveTo(x0-tw*m,sy);f.lineTo(x0+tw*m,sy);f.lineTo(bx+bw*m,by);f.lineTo(bx-bw*m,by);f.closePath();f.fill();});}
    x.save();x.globalCompositeOperation='lighter';x.imageSmoothingQuality='high';x.drawImage(SUN,ox,oy,SUN.width/K,SUN.height/K);
    const dot=(px,py,r,al,col)=>{const q=x.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'rgba('+col+','+al+')');q.addColorStop(1,'rgba('+col+',0)');x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,7);x.fill();};
    dot(cx,cy,w*.8,.3*a,'255,200,90');
    for(let j=0;j<30;j++){const p=(rnd(j*3+i)+t*(.05+rnd(j+7+i)*.08))%1;x.globalAlpha=a*Math.sin(Math.PI*p)*(.4+.6*Math.abs(Math.sin(t*3+j)));x.fillStyle='#fff1c0';x.beginPath();x.arc(cx-w*.5*(1-p)+(rnd(j*11+i)-.5)*w*(.3+p*.7),top-w*.5+(h+w*.4)*p,.5+rnd(j*5)*1.2,0,7);x.fill();}
    x.restore();
  }
  const l=t-.5-i*.1;
  if(l<=0||l>1.35||!LIGHT.width)return;
  const al=clamp(l/.18)*(1-clamp((l-1.05)/.3)),sz=w*.6*(1+.55*(1-ease(clamp(l/.28))));
  x.save();x.globalCompositeOperation='lighter';const q=x.createRadialGradient(cx,cy,0,cx,cy,sz*.85);q.addColorStop(0,'rgba(255,210,90,'+.6*al+')');q.addColorStop(1,'rgba(255,210,90,0)');x.fillStyle=q;x.beginPath();x.arc(cx,cy,sz*.85,0,7);x.fill();x.restore();
  x.save();x.globalAlpha=al;x.shadowColor='#ffd34a';x.shadowBlur=16;x.drawImage(LIGHT,cx-sz/2,cy-sz/2,sz,sz);x.restore();
}

  var KINDS = { light: { draw: light, at: 0, end: LIGHT_END }, roots: { draw: roots, at: 0, end: ROOTS_END }, roar: { draw: function (g, c, t) { roar(g, c.from, c, t); }, at: ROAR_HIT, end: ROAR_END }, moon: { draw: moon, at: 0, end: MOON_END }, nova: { draw: nova, at: NOVA_AT, end: NOVA_END }, lock: { draw: lock, at: LOCK_AT, end: LOCK_END }, lockhit: { draw: lockhit, at: 0, end: .4 }, wallup: { draw: wallup, at: 0, end: 2.1 }, wallbreak: { draw: wallbreak, at: WALL_AT, end: 1.45 }, claw: { draw: clawA, at: 0.11, end: 1.15 }, paw: { draw: zampa, at: 0.3, end: 1 },
    bite: { draw: bite, at: 0.4, end: 1.2 }, life: { draw: life, at: 0, end: 0.9 },
    web: { draw: function (g, c, t) { web(g, c.from, c, t); }, at: WEB_AT, end: WEB_END },
    spine: { draw: function (g, c, t) { spine(g, c.from, c, c.i, t - c.i * 0.11); }, at: 0.49, end: 1.8 },
    pack: { draw: function (g, c, t) { pack(g, c.from, c, t); }, at: PACK_AT, end: 2.05 },
    venom: { draw: venom, at: 0.64, end: 1.72 },
    sword: { draw: function (g, c, t) { sword(g, c.from, c, t, c.sword); }, at: 0.8, end: 1.6 },
    heart: { draw: function (g, c, t) { heart(g, c.from, c, t, c.gain); }, at: 0.8, end: 1.9 },
    fire: { draw: function (g, c, t) { fire(g, c.from, c, t); }, at: 0.68, end: 1.5 },
    soul: { draw: function (g, c, t) { soul(g, c, c.to, t); }, at: SOUL_AT, end: 2.9 },
    axe: { draw: function (g, c, t) { axe(g, c.from, c, t); }, at: AXE_AT, end: AXE_END },
    horn: { draw: function (g, c, t) { horn(g, c.from, c, t); }, at: HORN_AT, end: HORN_END },
    eye: { draw: function (g, c, t) { eye(g, c.from, c, t); }, at: EYE_AT, end: EYE_END },
    dagger: { draw: function (g, c, t) { dagger(g, c.from, c, t); }, at: DAG_AT, end: DAG_END },
    smoke: { draw: function (g, c, t) { smoke(g, c.from, c, t, c.lost); }, at: 0, end: 5.15 },
    mark: { draw: function (g, c, t) { mark(g, c, t, c.what, c.v); }, at: 0, end: 1.45 } };

  // Tutte le animazioni di un livello stanno su due sole tele grandi quanto lo schermo (una sotto i segni e una
  // sopra): una tela per ogni animazione faceva scattare i telefoni. Sui telefoni si disegna a risoluzione un po'
  // più bassa; se i fotogrammi arrivano lenti si scende ancora e si tolgono i bagliori.
  let lite = document.documentElement.classList.contains('lite'), slow = 0;
  const BLUR = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'shadowBlur');
  function scale() {
    const full = Math.min(2, window.devicePixelRatio || 1);
    if (lite) return Math.min(1, full);
    return Math.min(window.innerWidth, window.innerHeight) < 600 ? Math.min(1.25, full) : full;
  }
  function board(layer, under) {
    const all = layer._boards || (layer._boards = {}), key = under ? 'under' : 'over';
    let b = all[key];
    if (!b || b.cv.parentNode !== layer) {
      const cv = document.createElement('canvas'), g = cv.getContext('2d');
      cv.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none';
      b = all[key] = { cv: cv, g: g, jobs: [], k: 1, on: false };
      // il bagliore è misurato in pixel della tela: segue la risoluzione, e in modo leggero sparisce
      if (BLUR && BLUR.set) Object.defineProperty(g, 'shadowBlur', { configurable: true, get: function () { return BLUR.get.call(g); },
        set: function (v) { BLUR.set.call(g, lite ? 0 : v * b.k); } });
    }
    if (under) layer.insertBefore(b.cv, layer.firstChild); else layer.appendChild(b.cv);
    return b;
  }
  function fit(b) {
    const W = window.innerWidth, H = window.innerHeight, d = scale(), w = Math.round(W * d), h = Math.round(H * d);
    if (b.cv.width !== w || b.cv.height !== h) { b.cv.width = w; b.cv.height = h; b.cv.style.width = W + 'px'; b.cv.style.height = H + 'px'; }
    b.k = d / Math.min(2, window.devicePixelRatio || 1);
    return d;
  }
  function loop(b) {
    let last = 0;
    requestAnimationFrame(function step(now) {
      if (!b.cv.parentNode) { b.jobs = []; b.on = false; return; }
      // fotogrammi lenti (non la scheda in secondo piano): dopo un po' si passa al modo leggero
      if (last && now - last < 500) { slow = now - last > 45 ? slow + 1 : Math.max(0, slow - 1); if (slow > 8) lite = true; }
      last = now;
      const d = fit(b), g = b.g;
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, b.cv.width, b.cv.height);
      b.jobs = b.jobs.filter(function (j) {
        if (j.start === null) j.start = now;
        const s = (now - j.start) / 1000 * j.sp - j.wait;
        if (s >= 0 && s < j.k.end) {
          g.save(); g.setTransform(d, 0, 0, d, 0, 0);
          try { j.k.draw(g, j.t, s); } finally { g.restore(); }
        }
        return s < j.k.end;
      });
      if (b.jobs.length) requestAnimationFrame(step);
      else { b.on = false; b.cv.remove(); b.cv.width = b.cv.height = 0; }
    });
  }

  // t = posto della carta colpita {x,y,w,h}; hit = dopo quanti ms (a velocità 1) deve arrivare il colpo;
  // under = sta sotto i segni (il buio, le radici)
  function play(layer, kind, t, hit, sp, under) {
    const k = KINDS[kind], b = board(layer, under), job = { k: k, t: t, sp: sp, wait: hit / 1000 - k.at, start: null };
    if (under) b.jobs.unshift(job); else b.jobs.push(job);
    if (!b.on) { b.on = true; fit(b); loop(b); }
  }

  window.BazarBeasts = { play: play, LIGHT_MS: LIGHT_AT * 1000, ROOTS_MARK_MS: ROOTS_MARK * 1000, roarCards: roarCards, ROAR_MS: ROAR_HIT * 1000, ROAR_MARK_MS: ROAR_MARK * 1000, MOON_MS: MOON_MARK * 1000, NOVA_MS: NOVA_AT * 1000, LOCK_MS: LOCK_AT * 1000, LOCK_END_MS: LOCK_END * 1000, AXE_MS: AXE_AT * 1000, HORN_MS: HORN_AT * 1000, EYE_MS: EYE_AT * 1000, DAG_MS: DAG_AT * 1000, heartIcon: heartIcon, SOUL_MS: SOUL_AT * 1000, SMOKE_MS: 4700, SMOKE_MARK_MS: SMOKE_MARK * 1000, PACK_MS: PACK_AT * 1000, WEB_END_MS: (WEB_END - WEB_AT) * 1000 };
})();

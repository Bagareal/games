/* Graffio di Tunzio, zampata di Colore, morso di Palmiro e anima di Ugo: disegnati su canvas direttamente sulla carta colpita.
   La zampa sono due immagini: arriva chiusa (fx_paw_closed) e apre le dita quando preme (fx_paw_open).
   Il morso sono le due mascelle (fx_bite_up, fx_bite_low) che scattano; poi la vita torna a chi si cura.
   L'anima (fx_soul) lascia la carta di Ugo, fa un arco ed entra nel compagno. */
(function () {
  'use strict';
  var PAW = new Image(), PAWC = new Image(), UP = new Image(), LOW = new Image(), SOUL = new Image();
  SOUL.src = 'img/fx_soul.webp';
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
function flash(g,x,y,rad,a,col){if(a<=0)return;const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,`rgba(255,255,255,${a})`);gr.addColorStop(.35,col.replace('A',a*.8));gr.addColorStop(1,col.replace('A',0));g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill();}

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

  var SOUL_AT = 2.1;   // secondi di volo dell'anima
  // at = istante del disegno in cui arriva il colpo (secondi), end = quando è tutto sparito
  var KINDS = { claw: { draw: clawA, at: 0.11, end: 1.15 }, paw: { draw: zampa, at: 0.3, end: 1 },
    bite: { draw: bite, at: 0.4, end: 1.2 }, life: { draw: life, at: 0, end: 0.9 },
    soul: { draw: function (g, c, t) { soul(g, c, c.to, t); }, at: SOUL_AT, end: 2.9 } };

  // t = posto della carta colpita {x,y,w,h}; hit = dopo quanti ms (a velocità 1) deve arrivare il colpo
  function play(layer, kind, t, hit, sp) {
    var k = KINDS[kind], W = window.innerWidth, H = window.innerHeight, d = Math.min(2, window.devicePixelRatio || 1);
    var cv = document.createElement('canvas'), g = cv.getContext('2d');
    cv.width = W * d; cv.height = H * d;
    cv.style.cssText = 'position:absolute;left:0;top:0;width:' + W + 'px;height:' + H + 'px;pointer-events:none';
    layer.appendChild(cv);
    var start = null, wait = hit / 1000 - k.at;
    (function step(now) {
      if (!cv.parentNode) return;
      if (now !== undefined && start === null) start = now;
      var s = start === null ? -wait : (now - start) / 1000 * sp - wait;
      g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, W, H);
      if (s >= 0) k.draw(g, t, s);
      if (s < k.end) requestAnimationFrame(step); else cv.remove();
    })();
  }

  window.BazarBeasts = { play: play, SOUL_MS: SOUL_AT * 1000 };
})();

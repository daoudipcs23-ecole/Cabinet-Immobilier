(()=>{
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const TAU=Math.PI*2;
const COLS=['#8052ff','#ffb829','#2fd0b0','#e04fd0','#4f8cff','#b79cff','#ffffff'];
const WEIGHTS=[5,3,2,2,2,2,1];
const PICK=[];WEIGHTS.forEach((w,i)=>{for(let k=0;k<w;k++)PICK.push(i)});
const pick=()=>PICK[Math.floor(Math.random()*PICK.length)];
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const PTR={x:-9999,y:-9999};
addEventListener('pointermove',e=>{PTR.x=e.clientX;PTR.y=e.clientY},{passive:true});
document.addEventListener('pointerleave',()=>{PTR.x=PTR.y=-9999});

/* ---------- shapes ---------- */
function seg(ax,ay,bx,by,o){const L=Math.hypot(bx-ax,by-ay),k=Math.max(1,Math.round(L/0.008));for(let i=0;i<=k;i++){const t=i/k;o.push([ax+(bx-ax)*t,ay+(by-ay)*t])}}
function shape(fn){
  const o=[];
  const H={
    line:(a,b,c,d)=>seg(a,b,c,d,o),
    rect:(x,y,w,h)=>{seg(x,y,x+w,y,o);seg(x+w,y,x+w,y+h,o);seg(x+w,y+h,x,y+h,o);seg(x,y+h,x,y,o)},
    poly:(p,close)=>{for(let i=0;i<p.length-1;i++)seg(p[i][0],p[i][1],p[i+1][0],p[i+1][1],o);if(close)seg(p[p.length-1][0],p[p.length-1][1],p[0][0],p[0][1],o)},
    circle:(cx,cy,r,a0=0,a1=TAU)=>{const k=Math.max(8,Math.round(r*(a1-a0)/0.008));for(let i=0;i<=k;i++){const a=a0+(a1-a0)*i/k;o.push([cx+Math.cos(a)*r,cy+Math.sin(a)*r])}},
    grid:(x,y,w,h,c,r)=>{for(let i=0;i<c;i++)for(let j=0;j<r;j++)o.push([x+(c>1?w*i/(c-1):0),y+(r>1?h*j/(r-1):0)])},
    fill:(x,y,w,h,n)=>{for(let i=0;i<n;i++)o.push([x+Math.random()*w,y+Math.random()*h])}
  };
  fn(H);return o;
}
const SH={
  skyline:shape(h=>{
    h.line(.03,.86,.97,.86);
    h.rect(.06,.50,.09,.36);h.grid(.083,.56,.045,.24,2,5);
    h.rect(.17,.30,.11,.56);h.line(.225,.30,.225,.18);h.grid(.195,.36,.055,.4,2,7);
    h.rect(.30,.60,.08,.26);
    h.poly([[.42,.86],[.42,.66],[.52,.55],[.62,.66],[.62,.86]]);h.rect(.49,.74,.06,.12);h.rect(.435,.68,.045,.045);
    h.rect(.66,.40,.10,.46);h.grid(.69,.46,.04,.34,2,6);
    h.rect(.78,.54,.08,.32);h.rect(.88,.66,.07,.20);
    h.circle(.80,.20,.07);
    h.fill(.0,.0,1,.84,40);
  }),
  waves:shape(h=>{[.07,.14,.21,.28,.35,.42].forEach(r=>h.circle(.5,.5,r));h.fill(.46,.46,.08,.08,30)}),
  bars:shape(h=>{
    h.poly([[.12,.1],[.12,.88],[.9,.88]]);
    h.rect(.2,.72,.1,.16);h.rect(.36,.6,.1,.28);h.rect(.52,.46,.1,.42);h.rect(.68,.3,.1,.58);
    h.poly([[.2,.62],[.4,.5],[.56,.36],[.72,.22],[.86,.12]]);h.line(.86,.12,.77,.12);h.line(.86,.12,.86,.21);
  }),
  house:shape(h=>{
    h.poly([[.16,.48],[.5,.16],[.84,.48]]);h.rect(.26,.48,.48,.38);h.rect(.44,.62,.12,.24);
    h.rect(.31,.56,.1,.1);h.rect(.59,.56,.1,.1);h.rect(.64,.2,.06,.14);
    h.line(.88,.12,.88,.24);h.line(.82,.18,.94,.18);h.line(.1,.26,.1,.34);h.line(.06,.3,.14,.3);
  }),
  check:shape(h=>{
    h.circle(.5,.5,.37);h.circle(.5,.5,.31);
    h.poly([[.31,.52],[.45,.66],[.7,.38]]);h.poly([[.31,.54],[.45,.68],[.7,.4]]);
  }),
  villa:shape(h=>{
    h.line(.04,.84,.96,.84);h.poly([[.1,.5],[.1,.84]]);h.poly([[.1,.5],[.6,.5],[.6,.84]]);
    h.poly([[.6,.5],[.9,.5],[.9,.84]]);h.rect(.16,.58,.2,.26);h.rect(.42,.58,.12,.2);
    h.poly([[.08,.5],[.5,.34],[.92,.5]]);h.circle(.78,.68,.06);h.line(.64,.9,.92,.9);
  }),
  tower:shape(h=>{
    h.rect(.34,.1,.32,.76);h.line(.5,.1,.5,.02);h.grid(.4,.18,.2,.6,3,10);
    h.rect(.14,.5,.14,.36);h.rect(.72,.58,.14,.28);h.line(.04,.86,.96,.86);
  }),
  loft:shape(h=>{
    h.poly([[.08,.52],[.08,.38],[.3,.52],[.3,.38],[.52,.52],[.52,.38],[.74,.52],[.74,.38],[.92,.52]]);
    h.rect(.08,.52,.84,.34);h.rect(.14,.6,.2,.16);h.rect(.4,.6,.2,.16);h.rect(.66,.6,.2,.16);h.line(.04,.86,.96,.86);
  }),
  maison:shape(h=>{
    h.poly([[.12,.5],[.4,.24],[.68,.5]]);h.rect(.18,.5,.44,.36);h.rect(.5,.2,.06,.14);
    h.rect(.24,.58,.1,.1);h.rect(.42,.66,.1,.2);h.circle(.82,.56,.12);h.line(.82,.68,.82,.86);h.line(.04,.86,.96,.86);
  }),
  residence:shape(h=>{
    h.rect(.18,.7,.64,.16);h.rect(.26,.54,.48,.16);h.rect(.34,.38,.32,.16);h.rect(.42,.22,.16,.16);
    h.grid(.24,.75,.52,.06,6,1);h.grid(.32,.59,.36,.06,5,1);h.grid(.4,.43,.2,.06,3,1);
  })
};

/* ---------- particle field ---------- */
class Field{
  constructor(cv,n,o={}){
    this.cv=cv;this.x=cv.getContext('2d');this.n=n;
    this.o=Object.assign({size:5,spring:.045,damp:.86,amb:0,R:120,push:1.6},o);
    this.vis=true;this.on=true;this.p=[];this.measure();
    for(let i=0;i<n;i++){
      this.p.push({x:Math.random()*this.w,y:Math.random()*this.h,vx:0,vy:0,ux:.5,uy:.5,ci:pick(),r:Math.random()*TAU,vr:(Math.random()-.5)*.03,s:this.o.size*(.45+Math.random()*.95),ph:Math.random()*TAU,amb:i<n*this.o.amb});
    }
    this.p.sort((a,b)=>a.ci-b.ci);
  }
  measure(){
    const r=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);
    this.w=r.width;this.h=r.height;
    this.cv.width=Math.max(1,Math.round(r.width*d));this.cv.height=Math.max(1,Math.round(r.height*d));
    this.x.setTransform(d,0,0,d,0,0);
    this.s=Math.min(this.w,this.h);this.ox=(this.w-this.s)/2;this.oy=(this.h-this.s)/2;
  }
  shape(pts){
    const idx=pts.map((_,i)=>i);
    for(let i=idx.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
    let k=0;
    for(const p of this.p){
      if(p.amb){p.ux=Math.random()*1.5-.25;p.uy=Math.random()*1.3-.15;continue}
      const q=pts[idx[k++%idx.length]];
      p.ux=q[0]+(Math.random()-.5)*.006;p.uy=q[1]+(Math.random()-.5)*.006;
    }
  }
  snap(){for(const p of this.p){p.x=this.ox+p.ux*this.s;p.y=this.oy+p.uy*this.s}}
  step(t){
    const r=this.cv.getBoundingClientRect(),mx=PTR.x-r.left,my=PTR.y-r.top;
    const {spring,damp,R,push}=this.o,R2=R*R;
    for(const p of this.p){
      const tx=this.ox+p.ux*this.s+Math.sin(t*.0007+p.ph)*2.4,ty=this.oy+p.uy*this.s+Math.cos(t*.0006+p.ph*1.3)*2.4;
      let ax=(tx-p.x)*spring,ay=(ty-p.y)*spring;
      if(R>0){const dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<R2){const d=Math.sqrt(d2)||1,f=(1-d/R)*push;ax+=dx/d*f*3;ay+=dy/d*f*3}}
      p.vx=(p.vx+ax)*damp;p.vy=(p.vy+ay)*damp;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;
    }
  }
  draw(t){
    const c=this.x;c.clearRect(0,0,this.w,this.h);c.lineWidth=1;let last=-1;
    for(const p of this.p){
      if(p.ci!==last){c.strokeStyle=COLS[p.ci];last=p.ci}
      c.globalAlpha=.4+.6*(.5+.5*Math.sin(t*.0018+p.ph));
      c.beginPath();
      for(let k=0;k<3;k++){const a=p.r+k*TAU/3,X=p.x+Math.cos(a)*p.s,Y=p.y+Math.sin(a)*p.s;k?c.lineTo(X,Y):c.moveTo(X,Y)}
      c.closePath();c.stroke();
    }
    c.globalAlpha=1;
  }
}
const small=innerWidth<700;
const fHero=new Field(document.getElementById('cvHero'),small?520:1050,{size:small?4:5,amb:.1});
const fSteps=new Field(document.getElementById('cvSteps'),small?420:850,{size:small?3.6:4.4,spring:.03,damp:.88,R:90,push:1.2});
const pvEl=document.getElementById('pv');
const fPv=new Field(document.getElementById('cvPv'),300,{size:3.2,spring:.08,damp:.84,R:0});
fPv.on=false;
const fields=[fHero,fSteps,fPv];
fHero.shape(SH.skyline);fSteps.shape(SH.waves);fPv.shape(SH.villa);
if(RM){fields.forEach(f=>{f.snap();f.step(0);f.draw(0)})}
fields.forEach(f=>{
  if('IntersectionObserver' in window){new IntersectionObserver(es=>{f.vis=es[0].isIntersecting}).observe(f.cv)}
});

/* ---------- ambient background ---------- */
const amb=document.getElementById('amb'),ax=amb.getContext('2d');let AW=0,AH=0,A=[];
function ambInit(){
  const d=Math.min(devicePixelRatio||1,2);AW=innerWidth;AH=innerHeight;
  amb.width=AW*d;amb.height=AH*d;ax.setTransform(d,0,0,d,0,0);
  A=Array.from({length:AW<700?34:72},()=>({x:Math.random()*AW,y:Math.random()*AH,z:.3+Math.random()*.7,s:3+Math.random()*6,r:Math.random()*TAU,vr:(Math.random()-.5)*.004,ci:pick(),ph:Math.random()*TAU}));
}
function ambDraw(t){
  ax.clearRect(0,0,AW,AH);ax.lineWidth=1;
  const sy=scrollY;
  for(const a of A){
    const y=(((a.y-t*.012*a.z-sy*.25*a.z)%AH)+AH)%AH,x=a.x+Math.sin(t*.0003+a.ph)*14;
    a.r+=a.vr;
    ax.strokeStyle=COLS[a.ci];ax.globalAlpha=.1+.22*a.z*(.6+.4*Math.sin(t*.001+a.ph));
    ax.beginPath();
    for(let k=0;k<3;k++){const an=a.r+k*TAU/3,X=x+Math.cos(an)*a.s,Y=y+Math.sin(an)*a.s;k?ax.lineTo(X,Y):ax.moveTo(X,Y)}
    ax.closePath();ax.stroke();
  }
  ax.globalAlpha=1;
}
ambInit();if(RM)ambDraw(0);

/* ---------- main loop ---------- */
let pvX=0,pvY=0,pvTX=0,pvTY=0;
function loop(t){
  for(const f of fields)if(f.vis&&f.on){f.step(t);f.draw(t)}
  ambDraw(t);
  if(FINE){pvX+=(pvTX-pvX)*.14;pvY+=(pvTY-pvY)*.14;pvEl.style.transform='translate('+pvX+'px,'+pvY+'px)'}
  requestAnimationFrame(loop);
}
if(!RM)requestAnimationFrame(loop);
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{fields.forEach(f=>{f.measure();if(RM){f.snap();f.step(0);f.draw(0)}});ambInit();if(RM)ambDraw(0);update()},150)});

/* ---------- marquee content ---------- */
const tri='<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12,2.5 22,21 2,21" fill="none" stroke="#8052ff" stroke-width="1.6"/></svg>';
function mqHTML(words,alt){
  let h='';for(let k=0;k<4;k++)words.forEach((w,i)=>{h+='<span class="'+((i+alt)%2?'o':'')+'">'+w+tri+'</span>'});return h;
}
document.getElementById('mq1').innerHTML=mqHTML(['Vente','Location','Gestion','Estimation','Investissement'],0);
document.getElementById('mq2').innerHTML=mqHTML(['Achat','Conseil','Expertise','Visite','Signature'],1);

/* ---------- manifeste words ---------- */
const mfp=document.getElementById('mfp');
const HL=['écoutons','honnêteté','ressemblent.'];
const mfTxt=mfp.textContent.trim().split(/\s+/);mfp.textContent='';
mfTxt.forEach((w,i)=>{const s=document.createElement('span');s.className='w'+(HL.includes(w)?' hl':'');s.textContent=w;mfp.appendChild(s);if(i<mfTxt.length-1)mfp.appendChild(document.createTextNode(' '))});
const words=[...mfp.querySelectorAll('.w')];let wOn=0;
const mfSec=document.getElementById('cabinet');

/* ---------- steps ---------- */
const stepEls=[...document.querySelectorAll('.step')];
const STEPSHAPES=[null,'waves','bars','house','check'];
const STEPNAMES=['Écoute','Estimation','Mise en valeur','Signature'];
const visTag=document.getElementById('visTag');
let curStep=-1;
function stepsUpdate(){
  const mid=innerHeight*.5;let best=0,bd=1e9;
  stepEls.forEach((e,i)=>{const r=e.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-mid);if(d<bd){bd=d;best=i}});
  if(best!==curStep){
    curStep=best;stepEls.forEach((e,i)=>e.classList.toggle('act',i===best));
    const k=STEPSHAPES[best]||'waves';fSteps.shape(SH[k]);
    if(RM){fSteps.snap();fSteps.step(0);fSteps.draw(0)}
    visTag.textContent='';const vb=document.createElement('b');vb.textContent=best===0?'Astrale':best+' / 4';visTag.appendChild(vb);
    if(best>0)visTag.appendChild(document.createTextNode('\u00a0 '+STEPNAMES[best-1]));
  }
}

/* ---------- scroll update ---------- */
const hd=document.getElementById('hd'),prog=document.getElementById('prog'),heroCv=document.getElementById('heroCv');
const mq=document.getElementById('mq'),mq1=document.getElementById('mq1'),mq2=document.getElementById('mq2');
let lastY=scrollY,ticking=false;
function update(){
  const y=scrollY,vh=innerHeight,max=document.documentElement.scrollHeight-vh;
  prog.style.transform='scaleX('+(max>0?clamp(y/max,0,1):0)+')';
  if(y>lastY+6&&y>240)hd.classList.add('hide');else if(y<lastY-6||y<120)hd.classList.remove('hide');
  lastY=y;
  if(!RM){
    heroCv.style.transform='translateY('+(y*.12)+'px)';
    const r=mq.getBoundingClientRect(),off=(vh-r.top)*.45;
    mq1.style.transform='translateX('+(-off)+'px)';
    mq2.style.transform='translateX('+(off-1900)+'px)';
  }
  const m=mfSec.getBoundingClientRect(),pr=clamp(-m.top/Math.max(1,m.height-vh),0,1),cnt=Math.round(pr*words.length*1.08);
  if(cnt!==wOn){words.forEach((w,i)=>w.classList.toggle('on',i<cnt));wOn=cnt}
  stepsUpdate();
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{update();ticking=false})}},{passive:true});

/* ---------- reveals ---------- */
const vhNow=innerHeight;
const rv=[...document.querySelectorAll('.rv')];
if(!RM){rv.forEach(e=>{if(e.getBoundingClientRect().top>vhNow*.92)e.classList.add('pre')})}
const io=new IntersectionObserver(es=>es.forEach(en=>{
  if(en.isIntersecting){const d=+en.target.dataset.d||0;setTimeout(()=>en.target.classList.remove('pre'),d);io.unobserve(en.target)}
}),{threshold:.1});
rv.forEach(e=>io.observe(e));

/* ---------- counters ---------- */
const nums=[...document.querySelectorAll('.num')];
const fmt=n=>n.toLocaleString('fr-FR');
function countUp(el){
  const to=+el.dataset.to,t0=performance.now(),dur=1900;
  (function f(now){const k=clamp((now-t0)/dur,0,1),e=k===1?1:1-Math.pow(2,-10*k);el.textContent=fmt(Math.round(to*e));if(k<1)requestAnimationFrame(f)})(t0);
}
if(!RM){
  nums.forEach(n=>{if(n.getBoundingClientRect().top>vhNow*.95)n.textContent='0'});
  const cio=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){if(en.target.textContent==='0')countUp(en.target);cio.unobserve(en.target)}}),{threshold:.6});
  nums.forEach(n=>cio.observe(n));
}

/* ---------- services accordion ---------- */
const svcs=[...document.querySelectorAll('.svc')];
function openSvc(s){svcs.forEach(o=>{const on=o===s;o.classList.toggle('open',on);o.setAttribute('aria-expanded',on)})}
svcs.forEach(s=>{
  if(FINE)s.addEventListener('mouseenter',()=>openSvc(s));
  s.addEventListener('click',()=>openSvc(s));
  s.addEventListener('focus',()=>openSvc(s));
  s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openSvc(s)}});
});

/* ---------- property hover preview ---------- */
const rowsEl=document.getElementById('rows');
if(FINE&&!RM){
  rowsEl.addEventListener('pointermove',e=>{
    pvTX=clamp(e.clientX+36,8,innerWidth-300);pvTY=clamp(e.clientY-120,8,innerHeight-230);
  });
  rowsEl.querySelectorAll('.row').forEach(r=>{
    r.addEventListener('mouseenter',e=>{
      if(!fPv.on){pvX=pvTX=clamp(e.clientX+36,8,innerWidth-300);pvY=pvTY=clamp(e.clientY-120,8,innerHeight-230)}
      fPv.on=true;fPv.vis=true;fPv.measure();fPv.shape(SH[r.dataset.shape]);pvEl.classList.add('on');
    });
  });
  rowsEl.addEventListener('mouseleave',()=>{pvEl.classList.remove('on');setTimeout(()=>{if(!pvEl.classList.contains('on'))fPv.on=false},400)});
}

/* ---------- magnetic buttons ---------- */
if(FINE&&!RM){
  document.querySelectorAll('.mag').forEach(w=>{
    const b=w.firstElementChild;
    w.addEventListener('pointermove',e=>{const r=w.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.3)+'px,'+((e.clientY-r.top-r.height/2)*.4)+'px)'});
    w.addEventListener('pointerleave',()=>{b.style.transform=''});
  });
}

/* ---------- cursor ring ---------- */
if(FINE&&!RM){
  const cur=document.getElementById('cur');let cx=0,cy=0,tx=0,ty=0;
  addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY;cur.classList.add('on')},{passive:true});
  document.addEventListener('pointerleave',()=>cur.classList.remove('on'));
  (function mv(){cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(mv)})();
  document.addEventListener('pointerover',e=>{cur.classList.toggle('big',!!e.target.closest('a,button,.svc,.row'))});
}

/* ---------- copy ---------- */
function copyText(txt,done){
  const fb=()=>{const t=document.createElement('textarea');t.value=txt;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(e){}t.remove();done()};
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(done,fb)}else fb();
}
document.querySelectorAll('[data-copy]').forEach(b=>{
  b.addEventListener('click',()=>{
    copyText(b.dataset.copy,()=>{
      const tgt=b.querySelector('.t')||b,old=tgt.textContent;
      tgt.textContent=b.classList.contains('pill')?'Adresse copiée':'Copié';
      setTimeout(()=>{tgt.textContent=old},1600);
    });
  });
});

/* ---------- WhatsApp et paiement mobile money ---------- */
/* MODE DÉMO : WA vide, les liens WhatsApp ouvrent le choix du contact et n'écrivent à personne.
   Pour un vrai site : WA='225' suivi des 10 chiffres, et de vrais numéros marchands dans MODES. */
const WA='';
const MODES={wave:{n:'Wave',num:'00 00 00 00 00'},orange:{n:'Orange Money',num:'00 00 00 00 00'},mtn:{n:'MTN MoMo',num:'00 00 00 00 00'},moov:{n:'Moov Money',num:'00 00 00 00 00'}};
const waLink=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent((WA?'':'[Démo portfolio] ')+t);
const money=n=>n.toLocaleString('fr-FR').replace(/[\u202f\u00a0]/g,' ');
const REF='AST-'+Date.now().toString(36).slice(-4).toUpperCase();
const hello=waLink('Bonjour Astrale, je souhaite des informations sur un bien.');
['waFloat','waMain'].forEach(id=>{const a=document.getElementById(id);if(a)a.href=hello});
const payBien=document.getElementById('payBien'),payAmt=document.getElementById('payAmt'),waPay=document.getElementById('waPay');
const pst={motif:'Acompte de réservation',mode:'wave'};
function payRender(){
  const n=Math.min(9999999999,parseInt(payAmt.value.replace(/\D/g,''),10)||0),a=money(n)+' FCFA',m=MODES[pst.mode];
  document.getElementById('oAmt').textContent=n?a:'le montant';
  document.getElementById('oMode').textContent=m.n;
  document.getElementById('oNum').textContent=m.num;
  document.getElementById('oRef').textContent=REF;
  document.getElementById('cpNum').dataset.copy=m.num;
  document.getElementById('cpRef').dataset.copy=REF;
  waPay.classList.toggle('off',!n);
  waPay.href=waLink('Bonjour Astrale, je viens de payer '+a+' ('+pst.motif+') pour « '+payBien.value+' » avec '+m.n+'. Référence : '+REF+'. Voici ma preuve de paiement.');
}
function chipGroup(id,key){
  const g=document.getElementById(id);
  g.addEventListener('click',e=>{
    const b=e.target.closest('.chip');if(!b)return;
    g.querySelectorAll('.chip').forEach(c=>c.setAttribute('aria-pressed',c===b));
    pst[key]=b.dataset.v;payRender();
  });
}
chipGroup('chMotif','motif');chipGroup('chMode','mode');
payAmt.addEventListener('input',()=>{const n=Math.min(9999999999,parseInt(payAmt.value.replace(/\D/g,''),10)||0);payAmt.value=n?money(n):'';payRender()});
payBien.addEventListener('change',payRender);
document.getElementById('payForm').addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('.row').forEach(r=>{
  r.setAttribute('href','#paiement');
  r.addEventListener('click',()=>{const t=r.querySelector('.r-title').textContent;[...payBien.options].forEach(o=>{if(o.text===t)payBien.value=t});payRender()});
});
payRender();

/* ---------- intro ---------- */
function intro(){
  document.querySelectorAll('.intro').forEach(e=>e.classList.add('in'));
  document.querySelectorAll('.intro-fade').forEach(e=>e.classList.add('in'));
}
requestAnimationFrame(()=>requestAnimationFrame(intro));
update();
})();

// Domino am Fernseher: Tisch, Zeitlimit, Runden, Speichern. Regeln stehen in domino-logik.js
TITLES.domino=["🁫 Domino","Lege passende Steine an. Deine Steine siehst nur du auf dem Handy. Wer zuerst alle los ist, gewinnt."];
const DAVA=["🦊","🐼","🦁","🐸","🐵","🐙","🦄","🐯"];
const DMODI=[{n:"Klassisch",sec:45,runden:1},{n:"Schnell (10 Sekunden)",sec:10,runden:1},{n:"Turnier (5 Runden)",sec:45,runden:5}];
const dgespeichert=()=>{const s=store.get("domino");return s&&s.code===code&&Date.now()-s.at<6*3600e3?s.R:null};
H.domino={
  get opts(){const o=DMODI.map((m,i)=>[m.n,i]);const s=dgespeichert();if(s)o.unshift([`Weiterspielen (Runde ${s.round})`,9]);return o},
  start(m){if(m===9){const s=dgespeichert();if(s){R=s;return R.st.over?this.rundenende():this.naechster()}return}
    const on=active().slice(0,8);if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    R={mode:m,round:0,seq:0,msg:"",pl:on.map((p,i)=>({id:p.id,name:p.n,col:p.col,av:DAVA[i],pts:0,wins:0}))};this.runde()},
  runde(){R.round++;R.st=Dom.neu(R.pl.length);const o=R.st.opener.replace("-"," : ");R.msg=`${R.pl[R.st.turn].name} beginnt mit dem Stein ${o}.`;this.naechster()},
  speichern(){store.set("domino",{code,at:Date.now(),R})},
  naechster(){clear();R.seq++;this.speichern();const q=R.pl[R.st.turn];R.left=DMODI[R.mode].sec;this.senden("zug");this.zeigen();
    B.innerHTML=`<button class="dim" onclick="H.domino.finish()">🏁 Jetzt werten</button>`+stopBtn;
    every(()=>{R.left--;const t=$("dt");if(t){t.textContent=Math.max(0,R.left);t.style.color=R.left<=5?"#ff5c5c":"#ffe14d"}if(R.left<=5&&R.left>0)beep(R.left<=3?900:600,.09);if(R.left<=0)this.auto()},1000)},
  senden(stage){const q=R.pl[R.st.turn],e=Dom.enden(R.st);
    play({stage,seq:R.seq,who:stage==="zug"?q.id:"",name:stage==="zug"?q.name:"",msg:R.msg,ends:e,stock:R.st.stock.length,sec:DMODI[R.mode].sec,round:R.round,runden:DMODI[R.mode].runden,
      pl:R.pl.map((p,i)=>[p.id,p.name,R.st.hands[i].length,p.pts,p.av])});this.hands()},
  // Jeder bekommt nur seine eigenen Steine
  hands(){if(!net||!R.st)return;R.pl.forEach((p,i)=>net.pub("sil26/"+code+"/p/"+p.id,{dom:{seq:R.seq,hand:R.st.hands[i],moves:Dom.zuege(R.st,i),draw:Dom.darfZiehen(R.st,i),pass:Dom.darfPassen(R.st,i)}}))},
  input(p,m){const i=R.pl.findIndex(q=>q.id===p.id);if(!R.st||R.st.over||i!==R.st.turn||m.seq!==R.seq)return;
    const n=R.pl[i].name;
    if(m.a==="lege"){if(!Dom.lege(R.st,i,String(m.k),m.side==="L"?"L":"R"))return;return this.gelegt(n)}
    if(m.a==="zieh"){if(!Dom.ziehe(R.st,i))return;beep(300,.1,"triangle");R.msg=n+" zieht einen Stein.";return this.naechster()}
    if(m.a==="pass"){if(!Dom.passe(R.st,i))return;beep(200,.25,"sawtooth",.08);R.msg=n+" passt.";return R.st.over?this.rundenende():this.naechster()}},
  gelegt(n){beep(180,.07,"square",.2);beep(900,.04,"triangle",.1,.06);R.msg=n+" legt an.";R.neu=R.st.last;R.st.over?this.rundenende():this.naechster()},
  auto(){const i=R.st.turn,n=R.pl[i].name;while(Dom.ziehe(R.st,i));
    const z=Dom.zuege(R.st,i);if(z.length){const w=k=>k.split("-").reduce((x,y)=>x+ +y,0);z.sort((a,b)=>w(b.k)-w(a.k));Dom.lege(R.st,i,z[0].k,z[0].side);this.gelegt(n);R.msg="Zeit um – für "+n+" wurde gelegt.";return}
    Dom.passe(R.st,i);R.msg="Zeit um – "+n+" passt.";R.st.over?this.rundenende():this.naechster()},
  // Anordnung der Kette in Reihen hin und her; der Ausschnitt zoomt automatisch mit
  tisch(){const c=R.st.chain;if(!c.length)return`<div style="font-size:4vmin;color:#bfe3ff;margin:auto">Der Tisch ist noch leer.</div>`;
    const br=s=>s[0]===s[1]?1:2,gap=.1,rowH=2.7,total=c.reduce((x,s)=>x+br(s)+gap,0),W=Math.max(16,Math.ceil(Math.sqrt(total*rowH*2.6)));
    let x=0,y=0,dir=1,out="",minX=0,maxX=0,first=null,last=null;
    c.forEach((s,i)=>{const w=br(s);if(dir>0?x+w>W:x-w<0){const ax=x-dir*.5;dir=-dir;out+=`<path d="M${ax*100} ${y*100+55}V${(y+rowH)*100-55}" stroke="#35d6ff" stroke-width="12" stroke-dasharray="22 14" fill="none"/>`;y+=rowH;x=ax-dir*.5}
      const left=dir>0?x:x-w,hoch=s[0]===s[1],[a,b]=dir>0?s:[s[1],s[0]],neu=R.neu&&i===(R.neu==="L"?0:c.length-1);
      out+=`<g transform="translate(${left*100} ${y*100-(hoch?100:50)})"><g class="${neu?"dneu":""}">${Dom.stein(a,b,hoch)}</g></g>`;
      if(!i)first={x:x-dir*.75,y};x+=dir*(w+gap);last={x:x+dir*.65,y};minX=Math.min(minX,left);maxX=Math.max(maxX,left+w)});
    const marke=(m,t,f)=>{minX=Math.min(minX,m.x-.6);maxX=Math.max(maxX,m.x+.6);return`<circle cx="${m.x*100}" cy="${m.y*100}" r="52" fill="${f}"/><text x="${m.x*100}" y="${m.y*100+22}" text-anchor="middle" font-size="64" font-weight="900" fill="#041020">${t}</text>`};
    const enden=marke(first,"L","#ffe14d")+marke(last,"R","#35d6ff");
    let vx=minX-.4,vw=maxX-minX+.8,vy=-1.4,vh=y+2.8;if(vw<18){vx-=(18-vw)/2;vw=18}if(vh<7){vy-=(7-vh)/2;vh=7}
    return`<svg viewBox="${vx*100} ${vy*100} ${vw*100} ${vh*100}" style="width:100%;height:100%">${out}${enden}</svg>`},
  zeigen(){const q=R.pl[R.st.turn],e=Dom.enden(R.st),m=DMODI[R.mode];
    const karte=(p,i)=>`<div style="flex:1;max-width:30vmin;border-radius:2vmin;padding:.6vmin 1vmin;border:.5vmin solid ${p===q?p.col:"#ffffff22"};background:${p===q?"#ffffff26":"#ffffff0d"};${p===q?`box-shadow:0 0 3vmin ${p.col};transform:scale(1.05)`:""}"><div style="font-size:3.4vmin;font-weight:900;white-space:nowrap;overflow:hidden;color:${p.col}">${p.av} ${esc(p.name)}</div><div style="font-size:2.7vmin">${R.st.hands[i].length} ${R.st.hands[i].length===1?"Stein":"Steine"}${m.runden>1?" · "+p.pts+" P.":""}</div></div>`;
    const reihe=(von,bis)=>`<div style="display:flex;gap:1.5vmin;justify-content:center;width:100%">${R.pl.map(karte).slice(von,bis).join("")}</div>`,h=Math.ceil(R.pl.length/2);
    A.innerHTML=`<style>.dneu{animation:dl .5s ease-out;transform-box:fill-box;transform-origin:center}@keyframes dl{0%{transform:scale(2.4);opacity:0}70%{transform:scale(.94)}100%{transform:scale(1);opacity:1}}</style>
     <div style="display:flex;justify-content:space-between;width:98%;padding-right:22vmin;font-size:3vmin;color:#bfe3ff"><span>${m.runden>1?`Runde ${R.round} von ${m.runden}`:m.n}</span><span style="color:#fff">${esc(R.msg)}</span><span>Stapel: ${R.st.stock.length}</span></div>
     ${reihe(0,h)}<div style="flex:1;min-height:0;width:98%;position:relative;display:flex;border-radius:4vmin;border:1vmin solid #0d2a55;background:radial-gradient(ellipse at center,#14663f,#083322);box-shadow:0 0 4vmin #35d6ff55,inset 0 0 6vmin #0008;padding:1.5vmin">${this.tisch()}</div>${reihe(h)}
     <div style="font-size:4vmin;font-weight:900"><span style="color:${q.col}">${esc(q.name)}</span> ist dran · <span id="dt" style="color:#ffe14d;font-size:6vmin">${R.left}</span> s${e?` · <span style="color:#ffe14d">L: ${e[0]}</span> &nbsp;<span style="color:#35d6ff">R: ${e[1]}</span>`:""}</div>`;R.neu=null},
  rundenende(){clear();const o=R.st.over,w=R.pl[o.winner],m=DMODI[R.mode];if(!R.gebucht||R.gebucht!==R.round){w.pts+=o.punkte;w.wins++;R.gebucht=R.round}
    R.seq++;R.msg=`${w.name} gewinnt Runde ${R.round}!`;this.speichern();this.senden("ende");
    const rang=R.pl.map((p,i)=>({p,i})).sort((a,b)=>b.p.pts-a.p.pts||Dom.augen(R.st.hands[a.i])-Dom.augen(R.st.hands[b.i]));
    A.innerHTML=`<h1 style="font-size:7vmin">🎉 ${esc(w.name)} gewinnt${o.blockiert?" – blockiert, wenigste Augen":""}!</h1><p style="font-size:3.6vmin">+${o.punkte} Punkte</p><div class="board" style="flex-flow:column;max-height:none">${rang.map(({p,i},n)=>`<div style="color:${p.col};align-items:center;min-width:80vmin"><span>${n+1}. ${p.av} ${esc(p.name)}</span><span style="display:flex;gap:3px">${R.st.hands[i].map(s=>`<svg viewBox="0 0 200 100" style="height:3.6vmin">${Dom.stein(s[0],s[1])}</svg>`).join("")}</span><span>${p.pts} P.</span></div>`).join("")}</div>`;
    B.innerHTML=(R.round<m.runden?`<button onclick="H.domino.runde()">Nächste Runde ▶</button><button class="dim" onclick="H.domino.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.domino.finish()">Punkte ▶</button>`)+stopBtn;
    confetti(true);[523,659,784,1046,784,1046].forEach((f,i)=>beep(f,.25,"square",.1,i*.14))},
  finish(){if(!R.st)return;clear();const aug=i=>Dom.augen(R.st.hands[i]);
    const l=R.pl.map((p,i)=>({p,i})).sort((a,b)=>b.p.pts-a.p.pts||b.p.wins-a.p.wins||aug(a.i)-aug(b.i)).map(x=>byId(x.p.id)).filter(Boolean);
    store.set("domino",null);R={};ph="play";placed(l,"ist Domino-Champion!");confetti(true)}};

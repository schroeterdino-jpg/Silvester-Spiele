// "Acht Stufen" - Kartenspiel fuer 2 bis 6 Spieler: Aufgabe ablegen und Karten loswerden
TITLES.stufe=["🪜 Acht Stufen","Zieh eine Karte, leg deine Stufe ab, wirf eine Karte ab. Wer zuerst alle Karten los ist, steigt 2 Stufen, alle mit abgelegter Stufe 1."];
const SN=["2 Dreierfolgen","4 Paare","Dreierfolge + 4 einer Farbe","Sechserfolge + Paar","Siebenerfolge","Paar + 2 Drillinge","Drilling + 5 einer Farbe","Paar + Drilling + Vierling"];
const SL=[["S3","S3"],["G2","G2","G2","G2"],["S3","F4"],["S6","G2"],["S7"],["G3","G3","G2"],["G3","F5"],["G4","G3","G2"]];
const SC=["#e5233b","#1469e0","#d99a00","#12994a","#ff7a00","#8e3cd9"];
function skarte(c,h){const[f,v]=c,col=f<6?SC[f]:f===6?"conic-gradient(#e5233b,#d99a00,#12994a,#1469e0,#8e3cd9,#e5233b)":"#222",t=f===6?"★":f===7?"⛔":v;
  return`<div style="width:${h*.66}px;height:${h}px;border-radius:${h*.13}px;background:${col};border:${Math.max(1,h*.035)}px solid #fff;color:#fff;font-weight:900;font-size:${h*.4}px;display:flex;align-items:center;justify-content:center;text-shadow:0 1px 3px #000a;flex:none">${t}</div>`}
function subsets(a,k){if(!k)return[[]];if(a.length<k)return[];const[x,...r]=a;return[...subsets(r,k-1).map(s=>[x,...s]),...subsets(r,k)]}
// Sucht Karten in der Hand, die die Stufe erfuellen
function loese(hand,specs){const J=hand.map((c,i)=>c[0]===6?i:-1).filter(i=>i>=0);
  function go(s,used,jok){if(s===specs.length)return[];const typ=specs[s][0],n=+specs[s].slice(1),frei=hand.map((c,i)=>i).filter(i=>!used.has(i)&&hand[i][0]<6);
    const nimm=(nat,extra)=>{const need=n-nat.length;if(need>J.length-jok||!nat.length)return null;const ids=[...nat,...J.slice(jok,jok+need)];nat.forEach(i=>used.add(i));
      const rest=go(s+1,used,jok+need);nat.forEach(i=>used.delete(i));return rest?[{typ,ids,...extra},...rest]:null};
    if(typ==="G"){for(let k=n;k>=1;k--)for(let v=1;v<=15;v++)for(const set of subsets(frei.filter(i=>hand[i][1]===v),k)){const r=nimm(set,{v});if(r)return r}}
    else if(typ==="F"){for(let f=0;f<6;f++){const own=frei.filter(i=>hand[i][0]===f).slice(0,n);const r=nimm(own,{f});if(r)return r}}
    else{for(let lo=1;lo+n-1<=15;lo++){let sets=[[]];for(let v=lo;v<lo+n;v++){const m=frei.filter(i=>hand[i][1]===v);if(m.length)sets=sets.flatMap(x=>m.slice(0,3).map(i=>[...x,i])).slice(0,40)}
        sets.sort((a,b)=>b.length-a.length);for(const set of sets){const r=nimm(set,{lo,hi:lo+n-1});if(r)return r}}}
    return null}
  return go(0,new Set(),0)}
const passtAn=(c,g)=>c[0]===7?false:c[0]===6?(g.typ!=="S"||g.hi<15||g.lo>1):g.typ==="G"?c[1]===g.v:g.typ==="F"?c[0]===g.f:c[1]===g.lo-1||c[1]===g.hi+1;
const sortiere=h=>h.sort((a,b)=>(a[0]>5)-(b[0]>5)||a[1]-b[1]||a[0]-b[0]);
H.stufe={opts:[["Los, kurz (bis Stufe 4)",4],["Los, alle 8 Stufen",8]],
  start(goal){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    R={goal,round:0,pl:on.slice(0,6).map(p=>({id:p.id,name:p.n,col:p.col,lv:1})),seq:0,first:0,msg:on.length>6?"Nur die ersten 6 spielen mit.":""};this.round()},
  round(){clear();R.round++;const d=[];for(let f=0;f<6;f++)for(let v=1;v<=15;v++)d.push([f,v]);for(let i=0;i<5;i++)d.push([6,0]);for(let i=0;i<3;i++)d.push([7,0]);
    for(let i=d.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
    R.deck=d;for(const q of R.pl){q.h=sortiere(d.splice(0,10));q.pile=[];q.laid=null;q.skip=false}
    R.t=R.first++%R.pl.length;let s=d.length-1;while(d[s][0]===7)s--;R.pl[(R.t+R.pl.length-1)%R.pl.length].pile.push(d.splice(s,1)[0]);this.turn()},
  who(){return R.pl[R.t]},
  draw1(){if(!R.deck.length){for(const q of R.pl)if(q.pile.length>1)R.deck.push(...q.pile.splice(0,q.pile.length-1));R.deck.sort(()=>Math.random()-.5)}return R.deck.pop()},
  groups(){return R.pl.flatMap(q=>q.laid||[])},
  hands(){if(!net||!R.pl)return;const q0=this.who();for(const q of R.pl){const mine=q===q0&&R.stage==="play";
      net.pub("sil26/"+code+"/p/"+q.id,{hand:q.h,can:mine&&!q.laid&&!!loese(q.h,SL[q.lv-1]),fit:mine&&q.laid&&q.h.length>1?q.h.map((c,i)=>this.groups().some(g=>passtAn(c,g))?i:-1).filter(i=>i>=0):[]})}},
  turn(){const q=this.who();if(q.skip){q.skip=false;clear();R.msg=`⛔ ${q.name} muss aussetzen.`;R.stage="wait";this.pub();return later(()=>this.next(),2000)}this.send("draw")},
  pub(){R.seq++;const q=this.who();play({stage:R.stage,who:q.id,name:q.name,seq:R.seq,msg:R.msg,lv:q.lv,aufgabe:SN[q.lv-1],
      piles:R.stage==="draw"?R.pl.map((p,i)=>[i,p.name,p.pile[p.pile.length-1]||null]).filter(x=>x[2]&&x[2][0]!==7):[],
      ziele:R.stage==="play"?R.pl.map((p,i)=>[i,p.name,p===q||p.skip]).filter(x=>!x[2]).map(x=>[x[0],x[1]]):[],laidAlready:!!q.laid,sn:SN,st:Object.fromEntries(R.pl.map(p=>[p.id,[p.lv,!!p.laid]]))});this.hands();
    B.innerHTML=stopBtn+`<button class="dim" onclick="H.stufe.finish()">🏁 Jetzt werten</button>`;this.show()},
  send(stage){clear();R.stage=stage;this.pub();let s=75;every(()=>{if($("st2"))$("st2").textContent=--s;if(s<=0){clear();this.auto()}},1000)},
  auto(){const q=this.who();R.msg="";if(R.stage==="draw")q.h.push(this.draw1()),sortiere(q.h);let i=q.h.length-1;while(i>0&&q.h[i][0]>5)i--;R.stage="play";R.msg=q.name+" war zu langsam.";this.drop(i)},
  next(){R.t=(R.t+1)%R.pl.length;this.turn()},
  drop(i){const q=this.who(),c=q.h.splice(i,1)[0];if(c)q.pile.push(c);clear();beep(500,.1,"triangle");if(!q.h.length)return this.ende(q);R.stage="wait";R.msg="";this.show();later(()=>this.next(),500)},
  input(p,m){const q=this.who();if(p.id!==q.id||m.seq!==R.seq)return;
    if(R.stage==="draw"){if(m.a!=="draw")return;let c;if(m.from==null)c=this.draw1();else{const o=R.pl[m.from|0];if(!o||!o.pile.length||o.pile[o.pile.length-1][0]===7)return;c=o.pile.pop()}
      if(c)q.h.push(c);sortiere(q.h);beep(300,.1,"triangle");R.msg=m.from==null?`${q.name} zieht vom Stapel.`:`${q.name} nimmt von ${R.pl[m.from|0].name}.`;return this.send("play")}
    if(R.stage!=="play")return;
    if(m.a==="lay"){if(q.laid)return;const sol=loese(q.h,SL[q.lv-1]);if(!sol)return;const used=new Set(sol.flatMap(g=>g.ids));
      q.laid=sol.map(g=>({typ:g.typ,v:g.v,f:g.f,lo:g.lo,hi:g.hi,cards:g.ids.map(i=>q.h[i])}));q.h=q.h.filter((_,i)=>!used.has(i));
      R.msg=`✨ ${q.name} hat Stufe ${q.lv} geschafft!`;[523,659,784,1046].forEach((f,k)=>beep(f,.25,"square",.1,k*.1));
      if(q.lv>=R.goal)return this.sieg(q);if(!q.h.length)return this.ende(q);return this.send("play")}
    const i=m.i|0,c=q.h[i];if(!c)return;
    if(m.a==="add"){if(!q.laid||q.h.length<2)return;const g=this.groups().find(g=>passtAn(c,g));if(!g)return;q.h.splice(i,1);
      if(g.typ==="S"){if(c[0]===6?g.hi<15:c[1]===g.hi+1){g.hi++;g.cards.push(c)}else{g.lo--;g.cards.unshift(c)}}else g.cards.push(c);
      beep(800,.1,"triangle");R.msg=`${q.name} legt an.`;if(!q.h.length)return this.ende(q);return this.send("play")}
    if(m.a==="skip"){const o=R.pl[m.z|0];if(c[0]!==7||!o||o===q||o.skip)return;q.h.splice(i,1);o.skip=true;clear();beep(150,.5,"sawtooth",.15);R.msg=`⛔ ${q.name} lässt ${o.name} aussetzen.`;
      if(!q.h.length){o.skip=false;return this.ende(q)}R.stage="wait";this.show();return later(()=>this.next(),1500)}
    if(m.a==="drop"&&!(c[0]===7&&R.pl.some(o=>o!==q&&!o.skip)))this.drop(i)},
  ende(w){clear();R.stage="wait";for(const q of R.pl)if(q.laid)q.lv+=q===w?2:1;if(w.lv>R.goal)return this.sieg(w);
    R.msg=`${w.name} hat keine Karte mehr!`;play({stage:"wait",who:"",name:"",msg:R.msg});beep(880,.5,"triangle",.15);
    A.innerHTML=`<h1>${esc(w.name)} beendet Runde ${R.round}!</h1><div class="board">${[...R.pl].sort((a,b)=>b.lv-a.lv).map(q=>`<div style="color:${q.col}"><span>${esc(q.name)}</span><span>${q.laid?"⬆ ":""}Stufe ${q.lv}</span></div>`).join("")}</div>`;
    B.innerHTML=`<button onclick="H.stufe.round()">Nächste Runde ▶</button><button class="dim" onclick="H.stufe.finish()">🏁 Jetzt werten</button>`+stopBtn},
  sieg(w){clear();R.stage="wait";R.winner=w.id;R.msg=`🏆 ${w.name} hat alle Stufen geschafft!`;play({stage:"wait",who:"",name:"",msg:R.msg});this.show();[523,659,784,1046,1318].forEach((f,k)=>beep(f,.3,"square",.12,k*.15));later(()=>this.finish(),3500)},
  finish(){if(ph!=="play")return;const v=q=>(q.id===R.winner?100:0)+q.lv*20+(q.laid?5:0)-q.h.length*.1;
    const l=[...R.pl].sort((a,b)=>v(b)-v(a)).map(q=>byId(q.id)).filter(Boolean);placed(l,"gewinnt „Acht Stufen“!")},
  show(){const q=this.who(),h=innerHeight;
    A.innerHTML=`<div style="font-size:4vmin;font-weight:900">Runde ${R.round} · <span style="color:${q.col}">${esc(q.name)}</span> ist dran${R.stage==="draw"||R.stage==="play"?' · <span id="st2">75</span> s':""} ${R.goal<8?"· Ziel: Stufe "+R.goal:""}</div><div style="font-size:3.4vmin;min-height:1.3em">${esc(R.msg)}</div>
     <div style="display:grid;grid-template-columns:repeat(${R.pl.length<3?R.pl.length:R.pl.length>4?3:2},1fr);gap:1.2vmin;width:98%">${R.pl.map(p=>`<div style="border:.5vmin solid ${p===q?p.col:"#ffffff22"};border-radius:2vmin;padding:1vmin;background:#ffffff0d;${p===q?`box-shadow:0 0 3vmin ${p.col}`:""}">
       <div style="display:flex;align-items:center;justify-content:center;gap:1.5vmin;font-size:3.4vmin;font-weight:900"><span style="color:${p.col}">${esc(p.name)}</span><span>Stufe ${p.lv}</span><span>🂠 ${p.h.length}${p.skip?" ⛔":""}</span>${p.pile.length?skarte(p.pile[p.pile.length-1],h*.075):""}</div>
       ${p.laid?`<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1vmin;margin-top:.8vmin">${p.laid.map(g=>`<div style="display:flex;gap:2px">${g.cards.map(c=>skarte(c,h*.055)).join("")}</div>`).join("")}</div>`:`<div style="font-size:2.8vmin;color:#cfc4ff;margin-top:.8vmin">${SN[p.lv-1]||""}</div>`}</div>`).join("")}</div>`}};

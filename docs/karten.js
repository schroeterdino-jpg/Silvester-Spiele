// "Letzte Karte!" - Ablege-Kartenspiel fuer 2 bis 10 Spieler
TITLES.karte=["🃏 Letzte Karte!","Leg eine Karte mit gleicher Farbe oder gleichem Zeichen. Bei der vorletzten Karte 📣 Letzte Karte! antippen. Wer zuerst keine mehr hat, gewinnt."];
const KF=[["Rot","#e5233b","▲"],["Blau","#1469e0","●"],["Gelb","#e9a800","■"],["Grün","#12994a","★"]];
function karte(c,h){const[f,v]=c,w=f===4,col=w?"#241a4a":KF[f][1],sym=w?"✦":KF[f][2],txt={skip:"⛔",rev:"⇄",wild:"🌈"}[v]||v;
  return`<div style="position:relative;width:${h*.68}px;height:${h}px;border-radius:${h*.1}px;background:${w?"conic-gradient(#e5233b,#e9a800,#12994a,#1469e0,#e5233b)":col};border:${h*.035}px solid #fff;box-shadow:0 ${h*.03}px ${h*.1}px #0009;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center;flex:none">
  <div style="width:${h*.5}px;height:${h*.5}px;border-radius:${h*.12}px;background:${w?"#241a4a":"#ffffff26"};display:flex;align-items:center;justify-content:center;font-size:${h*(String(txt).length>1?.27:.34)}px;text-shadow:0 2px 4px #0008">${txt}</div>
  <span style="position:absolute;top:${h*.03}px;left:${h*.06}px;font-size:${h*.13}px">${sym}</span><span style="position:absolute;bottom:${h*.03}px;right:${h*.06}px;font-size:${h*.13}px">${sym}</span></div>`}
const passt=(c,top,farbe)=>c[0]===4||c[0]===farbe||c[1]===top[1];
const mischen=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
H.karte={start(){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    const deck=[];for(let f=0;f<4;f++){deck.push([f,0]);for(let k=0;k<2;k++)for(const v of[1,2,3,4,5,6,7,8,9,"skip","rev","+2"])deck.push([f,v])}for(let k=0;k<4;k++)deck.push([4,"wild"],[4,"+4"]);
    mischen(deck);const pl=on.slice(0,10).map(p=>({id:p.id,name:p.n,col:p.col,h:deck.splice(0,7)}));
    const i=deck.findIndex(c=>c[0]<4&&typeof c[1]==="number"),top=deck.splice(i,1)[0];
    R={pl,deck,pile:[top],farbe:top[0],t:0,dir:1,msg:on.length>10?"Nur die ersten 10 spielen mit.":"Los geht's!",drawn:false,seq:0};this.turn()},
  who(){return R.pl[R.t]},
  hands(){if(!net||!R.pl)return;for(const q of R.pl)net.pub("sil26/"+code+"/p/"+q.id,{hand:q.h,seq:R.seq})},
  draw1(q,n){for(let i=0;i<n;i++){if(!R.deck.length){const top=R.pile.pop();R.deck=mischen(R.pile);R.pile=[top]}if(R.deck.length)q.h.push(R.deck.pop())}},
  turn(){R.drawn=false;this.send()},
  send(){clear();R.seq++;const q=this.who(),top=R.pile[R.pile.length-1];R.stage="turn";
    play({stage:"turn",who:q.id,name:q.name,top,farbe:R.farbe,drawn:R.drawn,msg:R.msg,seq:R.seq});this.hands();
    B.innerHTML=stopBtn+`<button class="dim" onclick="H.karte.finish()">🏁 Jetzt werten</button>`;this.show();
    let s=45;every(()=>{if($("kt"))$("kt").textContent=--s;if(s<=0){clear();if(!R.drawn)this.draw1(q,1);R.msg=q.name+" war zu langsam.";this.next(1)}},1000)},
  next(step){R.t=((R.t+R.dir*step)%R.pl.length+R.pl.length)%R.pl.length;this.turn()},
  input(p,m){const q=this.who();if(p.id!==q.id||R.stage!=="turn"||m.seq!==R.seq)return;
    if(m.a==="draw"&&!R.drawn){this.draw1(q,1);R.drawn=true;const c=q.h[q.h.length-1];R.msg=q.name+" zieht eine Karte.";beep(300,.12,"triangle");
      if(passt(c,R.pile[R.pile.length-1],R.farbe))return this.send();return this.next(1)}
    if(m.a==="pass"&&R.drawn)return this.next(1);
    if(m.a!=="play")return;const i=m.i|0,c=q.h[i],top=R.pile[R.pile.length-1];
    if(!c||!passt(c,top,R.farbe)||(R.drawn&&i!==q.h.length-1))return;if(c[0]===4&&!KF[m.farbe])return;
    clear();q.h.splice(i,1);R.pile.push(c);R.farbe=c[0]===4?m.farbe:c[0];R.stage="played";beep(660,.12,"triangle",.14);
    let msg=c[0]===4?`${q.name} wünscht sich ${KF[R.farbe][0]}.`:"",step=1;
    if(!q.h.length){R.msg=`🎉 ${q.name} hat keine Karte mehr!`;this.hands();this.show();[523,659,784,1046].forEach((f,k)=>beep(f,.3,"square",.12,k*.14));return later(()=>this.finish(),2500)}
    if(q.h.length===1){if(m.ruf){msg=`📣 ${q.name}: LETZTE KARTE!`;beep(880,.2);beep(1175,.4,"square",.1,.2)}else{this.draw1(q,2);msg=`${q.name} hat „Letzte Karte“ vergessen: 2 ziehen!`;beep(150,.6,"sawtooth",.18)}}
    const n=R.pl.length,nach=()=>R.pl[((R.t+R.dir)%n+n)%n];
    if(c[1]==="rev"){R.dir*=-1;if(n===2)step=2;msg+=" Richtungswechsel!"}
    else if(c[1]==="skip"){step=2;msg+=` ${nach().name} setzt aus.`}
    else if(c[1]==="+2"||c[1]==="+4"){const z=nach(),k=c[1]==="+2"?2:4;this.draw1(z,k);step=2;msg+=` ${z.name} zieht ${k}!`;beep(120,.5,"sawtooth",.18)}
    R.msg=msg.trim();this.hands();this.show();later(()=>this.next(step),msg?1600:500)},
  finish(){if(ph!=="play")return;const val=q=>q.h.reduce((s,c)=>s+(c[0]===4?50:typeof c[1]==="number"?c[1]:20),0);
    const l=[...R.pl].sort((a,b)=>a.h.length&&b.h.length?val(a)-val(b):a.h.length-b.h.length).map(q=>byId(q.id)).filter(Boolean);placed(l,"gewinnt „Letzte Karte“!")},
  show(){const q=this.who(),top=R.pile[R.pile.length-1],px=Math.min(innerHeight*.4,innerWidth*.25),f=KF[R.farbe];
    A.innerHTML=`<div style="font-size:5vmin;font-weight:900"><span style="color:${q.col}">${esc(q.name)}</span> ist dran · <span id="kt">45</span> s</div>
     <div style="display:flex;gap:6vmin;align-items:center"><div style="font-size:12vmin;color:#9d8fd6">${R.dir>0?"⟳":"⟲"}</div>
       <div style="width:${px*.68}px;height:${px}px;border-radius:${px*.1}px;border:${px*.035}px solid #fff;background:repeating-linear-gradient(45deg,#3a1d80 0 10px,#231052 10px 20px);display:flex;align-items:center;justify-content:center;font-size:${px*.22}px">👑</div>
       <div style="border-radius:${px*.14}px;box-shadow:0 0 7vmin 2vmin ${f[1]}">${karte(top,px)}</div>
       <div style="font-size:5vmin;font-weight:900;color:${f[1]}"><div style="font-size:13vmin">${f[2]}</div>${f[0]}</div></div>
     <p style="min-height:1.3em;font-weight:900">${esc(R.msg)}</p>
     <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:1vmin">${R.pl.map(p=>`<span class="chip" style="color:${p.col};font-size:3.4vmin;${p===q?"background:#ffffff2b":""}">${esc(p.name)} · 🂠 ${p.h.length}${p.h.length===1?" 📣":""}</span>`).join("")}</div>`}};

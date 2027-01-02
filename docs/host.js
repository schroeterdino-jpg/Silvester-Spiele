const $=i=>document.getElementById(i),A=$("a"),B=$("bar");
const COL=["#ff3cac","#35d6ff","#ffe14d","#4dff91","#ff8a3c","#b98cff","#ff5c5c","#5cffe1","#c6ff4d","#ff9ee5"];
const TITLES={race:["🏁 Tipp-Rennen","Tippe abwechselnd links und rechts. Wer ist zuerst im Ziel?"],turbo:["👆 Turbo-Finger","10 Sekunden lang so oft tippen wie möglich!"],react:["⚡ Blitzreaktion","Drücke erst, wenn dein Handy GRÜN wird. 3 Versuche."],letter:["🔤 Buchstaben-Blitz","Schreib ein passendes Wort. Was sonst keiner hat, bringt die meisten Punkte."],draw:["🎨 Malen und Raten","Einer malt auf dem Handy, alle anderen raten."]};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let P=[],code="",net,ph="lobby",game="",rid=0,data={},teams=false,dbl=false,boss="",lastBtns="",R={},timers=[],tries=0;
const later=(f,ms)=>timers.push(setTimeout(f,ms)),every=(f,ms)=>timers.push(setInterval(f,ms));
function clear(){timers.forEach(t=>{clearTimeout(t);clearInterval(t)});timers=[]}
const save=()=>store.set("show",{code,P,teams,boss,at:Date.now()});
const online=p=>Date.now()-p.seen<10000,active=()=>P.filter(online);
const byId=id=>P.find(p=>p.id===id);
const chip=p=>`<span class="chip ${online(p)?"":"off"}" style="color:${p.col}">${teams?(p.team?"🔵 ":"🟣 "):""}${esc(p.n)}</span>`;
function start(c,keep){
  code=c||String(tries%BROKERS.length+1)+String(100+Math.floor(Math.random()*900));
  if(net)net.close();const T="sil26/"+code;let up=false;
  net=mqtt(BROKERS[+code[0]-1]||BROKERS[0],[T+"/h"],onMsg,u=>{up=up||u;$("top").textContent=(u?"● verbunden":"○ Verbindung wird aufgebaut …");if(u)publish();if(ph==="lobby")lobby()});
  setTimeout(()=>{if(!up&&!keep){tries++;if(tries<BROKERS.length*3)start()}},9000);
  lobby();
}
function state(){return{t:"s",ph,g:game,rid,d:data,title:(TITLES[game]||[""])[0],rules:(TITLES[game]||["",""])[1],full:P.length>=20,boss:byId(boss)&&online(byId(boss))?boss:"",btns:remote().map(label),bk:remote().map(e=>(e.dataset&&e.dataset.k)||""),pl:P.map(p=>[p.id,p.n,p.score,p.team])}}
function publish(){if(!net)return;net.pub("sil26/"+code+"/all",state(),true);if(game==="draw"&&ph==="play"&&R.word)net.pub("sil26/"+code+"/p/"+data.drawer,{word:R.word});if(game==="karte"&&ph==="play")H.karte.hands();if(game==="stufe"&&ph==="play")H.stufe.hands();if(game==="domino"&&ph==="play")H.domino.hands();if(game==="mono"&&ph==="play")H.mono.hands()}
setInterval(()=>{publish();if(ph==="lobby")lobby()},3000);
const wartet={};
// Zuschauer-Seite: das Fernsehbild nur dann verschicken, wenn jemand zusieht
let zuschauer=0,spiegelAlt="",spiegelZeit=0,spiegelWartet=false,spiegelSeit=0;
function spiegeln(){if(!net||Date.now()-zuschauer>15000||spiegelWartet)return;
  const rest=1000-(Date.now()-spiegelZeit);if(rest>0){spiegelWartet=true;setTimeout(()=>{spiegelWartet=false;spiegeln()},rest);return}
  spiegelZeit=Date.now();const c=A.cloneNode(true),bilder=A.querySelectorAll("canvas");
  c.querySelectorAll("canvas").forEach((e,i)=>{const im=document.createElement("img");im.id=e.id;im.src=bilder[i].toDataURL("image/png");e.replaceWith(im)});
  const html=c.innerHTML;if(html===spiegelAlt&&Date.now()-spiegelSeit<4000)return;spiegelAlt=html;spiegelSeit=Date.now();
  if(html.length<700000)net.pubEine("sil26/"+code+"/tv",{html})}
setInterval(spiegeln,1000);
new MutationObserver(spiegeln).observe(A,{childList:true,subtree:true,attributes:true,characterData:true});
function onMsg(topic,m){
  const id=String(m.id||"").slice(0,12);if(!/^[a-z0-9]+$/.test(id))return;let p=byId(id);
  if(m.t==="watch"){if(Date.now()-zuschauer>15000)spiegelAlt="";zuschauer=Date.now();spiegeln();return}
  if(m.t==="join"){const n=String(m.n||"").trim().slice(0,14);if(!n)return;
    // "Simone 2" wird mit der verlassenen "Simone" zusammengelegt (nur zwischen zwei Spielen)
    const echt=p&&ph==="lobby"&&p.n.toLowerCase()!==n.toLowerCase()&&P.find(q=>q!==p&&q.n.toLowerCase()===n.toLowerCase()&&Date.now()-q.seen>30000);
    if(echt){echt.score+=p.score;P.splice(P.indexOf(p),1);if(boss===id)boss=echt.id;save();net.pub("sil26/"+code+"/p/"+id,{sid:echt.id});lastLobby="";lobby();publish();return}
    if(!p){
      // Wer mit demselben Namen zurueckkommt, bekommt seinen alten Platz samt Punkten
      const alt=P.find(q=>q.n.toLowerCase()===n.toLowerCase());
      if(alt){if(!online(alt)){delete wartet[id];net.pub("sil26/"+code+"/p/"+id,{sid:alt.id});return}
        wartet[id]=wartet[id]||Date.now();if(Date.now()-wartet[id]<14000)return}
      if(P.length>=20){publish();return}let nn=n,i=2;while(P.some(q=>q.n.toLowerCase()===nn.toLowerCase()))nn=n+" "+i++;
      p={id,n:nn,score:0,team:P.filter(q=>q.team===0).length>P.filter(q=>q.team===1).length?1:0,col:COL[P.length%COL.length],seen:Date.now()};P.push(p);save();beep(700,.12,"triangle");beep(1050,.15,"triangle",.08,.1);publish();if(ph==="lobby")lobby()}
    else{const was=online(p);p.seen=Date.now();if(!was){publish();if(ph==="lobby")lobby()}}return}
  if(!p)return;p.seen=Date.now();
  if(m.t==="leave"){if(ph==="lobby"){P.splice(P.indexOf(p),1);if(boss===id)boss="";save();lastLobby="";lobby();publish()}return}
  if(m.t==="boss"){const b=byId(boss);if(!b||b===p||!online(b)){boss=id;save();publish()}return}
  if(m.t==="cmd"){if(id===boss){const e=remote().find(x=>label(x)===m.a);if(e)e.click()}return}
  if(m.t==="in"&&ph==="play"&&m.rid===rid&&H[game])H[game].input(p,m);
}
function joinUrl(){return new URL("./?c="+code,location.href).href}
let lastLobby="";
function lobby(){ph="lobby";game="";
  const key=JSON.stringify([code,boss,teams,net&&net.ok,P.map(p=>[p.n,online(p),p.team])]);if(key===lastLobby&&$("lob"))return;lastLobby=key;
  const q=qrcode(0,"M");q.addData(joinUrl());q.make();
  A.innerHTML=`<h1 id="lob">🎆 Silvester-Show</h1><div class="row"><div class="qr">${q.createSvgTag({cellSize:4,margin:0,scalable:true})}</div><div><p>Handy-Kamera auf das Bild halten<br>oder Seite öffnen und Code eingeben:</p><div class="code">${net&&net.ok?code:"····"}</div><p style="font-size:2.6vmin;color:#9d8fd6">${esc(joinUrl().replace(/^https?:\/\//,"").replace(/\?.*/,""))}</p></div></div><div>${P.length?P.map((p,i)=>`<span onclick="kick(${i})">${p.id===boss?"👑":""}${chip(p)}</span>`).join(""):"Noch niemand da …"}</div><button class="dim zu" style="font-size:2.6vmin" onclick="location.href='zuschauen.html'">👀 Nur zuschauen (anderer Fernseher)</button>`;
  buttons();
}
function buttons(){
  B.innerHTML=Object.keys(TITLES).map(k=>`<button class="kachel" data-k="${k}" onclick="intro('${k}')"><img src="bilder/${k}.jpg" alt="">${TITLES[k][0]}</button>`).join("")+`<button class="blue" onclick="teams=!teams;save();publish();back()">Teams: ${teams?"an":"aus"}</button><button class="blue" onclick="dbl=!dbl;back()">Doppelt: ${dbl?"an":"aus"}</button><button class="dim" onclick="final()">🏆 Siegerehrung</button><button class="dim" onclick="reset()">Neu</button>`;
}
function back(){if(window.H&&H.musik){H.musik.run=0;H.musik.stop()}clear();R={};lastLobby="";lobby();publish()}
function kick(i){if(confirm(P[i].n+" entfernen?")){P.splice(i,1);save();back()}}
function reset(){if(H.musik)H.musik.stop();if(!confirm("Wirklich alles neu? Alle Punkte sind dann weg."))return;net.pub("sil26/"+code+"/all",{t:"end"},true);P=[];tries=0;dbl=false;clear();start();save()}
// Knoepfe, die der Spielleiter auch vom Handy aus druecken darf
function remote(){return[...A.querySelectorAll('[onclick^="H.letter"],[onclick^="H.stapel"],[onclick^="H.wort.doch"]'),...B.querySelectorAll("button")].filter(e=>e.textContent!=="Neu")}
function label(e){const t=[...e.children].map(c=>c.textContent).join(": ");return t?((e.getAttribute("style")||"").includes("line-through")?"✖ ":"")+t:e.textContent}
const watch=new MutationObserver(()=>{const k=JSON.stringify(remote().map(e=>[label(e),e.getAttribute("style")]));if(k!==lastBtns){lastBtns=k;publish()}});
for(const e of[A,B])watch.observe(e,{childList:true,subtree:true});
const stopBtn=`<button class="dim" onclick="back()">✖ Abbrechen</button>`;
function intro(g){if(!active().length){alert("Es ist noch niemand dabei.");return}clear();R={};game=g;ph="intro";rid=Date.now();data={};publish();
  A.innerHTML=`<h1 style="font-size:10vmin">${TITLES[g][0]}</h1><p style="max-width:80%">${TITLES[g][1]}</p>${dbl?'<h1>✨ Doppelte Punkte ✨</h1>':""}`;
  B.innerHTML=(H[g].opts?H[g].opts.map(o=>`<button onclick="H.${g}.start(${o[1]})">▶ ${o[0]}</button>`).join(""):`<button onclick="H['${g}'].start()">▶ Los!</button>`)+stopBtn;beep(523,.15);beep(659,.15,"square",.08,.15);beep(784,.3,"square",.08,.3)}
function play(d){ph="play";rid=Date.now();data=d;publish();B.innerHTML=stopBtn}
function countdown(then){let n=3;const f=()=>{A.innerHTML=`<h1 style="font-size:35vmin">${n}</h1>`;beep(440,.15)};f();every(()=>{n--;if(n>0)f();else{clear();beep(880,.4);then()}},1000)}
const PTS=i=>[100,80,65,55,50,45,40,35,30,25][i]||20;
function award(list){for(const[p,pts]of list)p.score+=pts*(dbl?2:1);save()}
function ranking(gain){const s=[...P].sort((a,b)=>b.score-a.score);const t=teams?[0,1].map(k=>P.filter(p=>p.team===k).reduce((x,p)=>x+p.score,0)):null;
  return(t?`<p><b style="color:#ff3cac">🟣 Team Pink: ${t[0]}</b> &nbsp; <b style="color:#35d6ff">🔵 Team Blau: ${t[1]}</b></p>`:"")+`<div class="board">${s.map((p,i)=>`<div style="color:${p.col}"><span>${i+1}. ${esc(p.n)}</span><span>${gain&&gain[p.id]?`<small style="color:#4dff91">+${gain[p.id]*(dbl?2:1)}</small> `:""}${p.score}</span></div>`).join("")}</div>`}
function result(head,list,next){clear();award(list);ph="result";publish();const gain={};for(const[p,v]of list)gain[p.id]=v;
  A.innerHTML=`<h1>${head}</h1>${ranking(gain)}`;B.innerHTML=next?`<button onclick="R.next()">Weiter ▶</button>`+stopBtn:`<button onclick="back()">Nächstes Spiel ▶</button>`;R={next};
  beep(523,.15);beep(784,.15,"square",.08,.12);beep(1046,.4,"square",.08,.24)}
function placed(list,text){return result(list.length?`🥇 ${esc(list[0].n)} ${text||"gewinnt!"}`:"Keiner hat mitgemacht",list.map((p,i)=>[p,PTS(i)]))}
const norm=s=>String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9]/g,"");
const H={};
H.race={start(){const GOAL=80;R={c:{},done:[],end:false};countdown(()=>{
    A.innerHTML=`<h1>🏁 Los!</h1><div id="lanes" style="display:flex;flex-direction:column;gap:.6vmin;width:100%;height:65vmin;justify-content:center"></div>`;this.draw();
    later(()=>this.end(),45000);every(()=>this.draw(),300)});play({goal:GOAL})},
  draw(){const l=$("lanes");if(!l)return;const animals=["🚀","🏎️","🦄","🐇","🐎","🐢","🐆","🛹","🚲","🦖"];
    for(const p of P.filter(q=>online(q)||R.c[q.id])){let e=$("l"+p.id);if(!e){l.insertAdjacentHTML("beforeend",`<div class="lane"><i id="l${p.id}" style="color:${p.col}"></i></div>`);e=$("l"+p.id)}
      const f=Math.min(1,(R.c[p.id]||0)/80);e.style.left=`calc(${f*78}% + 1vmin)`;e.textContent=animals[P.indexOf(p)%10]+" "+p.n}},
  input(p,m){const c=Math.min(80,m.c|0);if(c<=(R.c[p.id]||0))return;R.c[p.id]=c;if(c>=80&&!R.done.includes(p)){R.done.push(p);beep(900,.15);if(active().every(q=>R.done.includes(q))){this.draw();later(()=>this.end(),800)}}},
  end(){if(ph!=="play")return;const rest=P.filter(p=>R.c[p.id]&&!R.done.includes(p)).sort((a,b)=>R.c[b.id]-R.c[a.id]);placed([...R.done,...rest])}};
H.turbo={start(){R={c:{}};countdown(()=>{let left=10;A.innerHTML=`<h1 id="t" style="font-size:16vmin">10</h1><div id="bars" class="board"></div>`;
    every(()=>{left--;if($("t"))$("t").textContent=left>0?left:"Stopp!";if(left===0)beep(200,.5)},1000);
    every(()=>{const b=$("bars");if(b)b.innerHTML=active().map(p=>`<div style="color:${p.col}"><span>${esc(p.n)}</span><span>${R.c[p.id]||0}</span></div>`).join("")},300);
    later(()=>this.end(),12500)});play({})},
  input(p,m){R.c[p.id]=Math.max(R.c[p.id]||0,Math.min(200,m.c|0))},
  end(){const l=P.filter(p=>R.c[p.id]).sort((a,b)=>R.c[b.id]-R.c[a.id]);placed(l,l.length?`mit ${R.c[l[0].id]} Tipps!`:"")}};
H.react={start(){R={ms:{}};const delays=[0,1,2].map(()=>1500+Math.floor(Math.random()*3500));play({delays});
    A.innerHTML=`<h1 style="font-size:12vmin">⚡ Augen aufs Handy!</h1><p id="st">Wer ist am schnellsten?</p>`;later(()=>this.end(),32000)},
  input(p,m){if(!Array.isArray(m.ms))return;R.ms[p.id]=m.ms.slice(0,3).map(x=>Math.max(80,Math.min(1000,x|0)));const n=Object.values(R.ms).filter(a=>a.length===3).length;if($("st"))$("st").textContent=n+" von "+active().length+" fertig";if(active().every(q=>(R.ms[q.id]||[]).length===3))this.end()},
  end(){if(ph!=="play")return;const avg=p=>{const a=[...R.ms[p.id]];while(a.length<3)a.push(999);return Math.round((a[0]+a[1]+a[2])/3)};const l=P.filter(p=>R.ms[p.id]).sort((a,b)=>avg(a)-avg(b));placed(l,l.length?`mit ${avg(l[0])} Millisekunden!`:"")}};
const CATS=["Ein Tier","Etwas zu essen","Eine Stadt","Ein Vorname","Etwas im Kinderzimmer","Ein Land","Ein Obst oder Gemüse","Ein Beruf","Etwas in der Küche","Eine Farbe oder ein Kleidungsstück"];
const LET="ABEFGHKLMPRST";
H.letter={start(){this.n=0;this.cats=[...CATS].sort(()=>Math.random()-.5);this.round()},
  round(){clear();const letter=LET[Math.floor(Math.random()*LET.length)],cat=this.cats[this.n];R={w:{},off:{}};play({cat,letter,sec:25});
    let left=25;A.innerHTML=`<p>Runde ${this.n+1} von 3</p><h1 style="font-size:10vmin">${cat} mit „${letter}“</h1><h1 id="t" style="font-size:18vmin">25</h1><p id="st"></p>`;
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=5&&left>0)beep(600,.08)},1000);later(()=>this.check(),27000)},
  input(p,m){if(typeof m.w!=="string"||R.w[p.id])return;R.w[p.id]=m.w.trim().slice(0,24);beep(800,.08);const n=Object.keys(R.w).length;if($("st"))$("st").textContent=n+" von "+active().length+" fertig";if(active().every(q=>R.w[q.id]))later(()=>this.check(),600)},
  check(){if(ph!=="play")return;clear();ph="check";publish();
    for(const id in R.w)if(!norm(R.w[id]).startsWith(norm(data.letter)))R.off[id]=1;this.show()},
  show(){A.innerHTML=`<h1>${data.cat} mit „${data.letter}“</h1><p style="font-size:3vmin">Spielleiter: Unsinn antippen, dann zählt er nicht.</p><div class="board">${P.filter(p=>R.w[p.id]).map(p=>`<div style="color:${p.col};cursor:pointer;${R.off[p.id]?"text-decoration:line-through;opacity:.4":""}" onclick="H.letter.toggle('${p.id}')"><span>${esc(p.n)}</span><span>${esc(R.w[p.id])}</span></div>`).join("")||"<div>Keine Antworten</div>"}</div>`;
    B.innerHTML=`<button onclick="H.letter.score()">✔ Werten</button>`+stopBtn},
  toggle(id){R.off[id]=!R.off[id];this.show()},
  score(){const ok=P.filter(p=>R.w[p.id]&&!R.off[p.id]),count={};for(const p of ok){const k=norm(R.w[p.id]);count[k]=(count[k]||0)+1}
    this.n++;result("Punkte für Runde "+this.n,ok.map(p=>[p,count[norm(R.w[p.id])]>1?50:100]),this.n<3?()=>this.round():null)}};
const WORDS=["Haus","Sonne","Katze","Hund","Baum","Auto","Fisch","Ball","Blume","Schneemann","Rakete","Elefant","Fahrrad","Kuchen","Schiff","Brille","Apfel","Stern","Pizza","Regenschirm","Schmetterling","Feuerwerk","Banane","Uhr","Giraffe","Flugzeug","Schlange","Herz","Mond","Eis"];
H.draw={start(){this.q=active().sort(()=>Math.random()-.5).slice(0,4);this.words=[...WORDS].sort(()=>Math.random()-.5);this.n=0;this.total=this.q.length;
    if(active().length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}this.turn()},
  turn(){clear();const d=this.q[this.n];R={word:this.words[this.n]};play({drawer:d.id,name:d.n});
    let left=60;A.innerHTML=`<p><b style="color:${d.col}">${esc(d.n)}</b> malt · Noch <b id="t">60</b> Sekunden</p><canvas id="cv" width="800" height="600"></canvas><p id="g">&nbsp;</p>`;
    every(()=>{left--;if($("t"))$("t").textContent=left;if(left<=0)this.end(null)},1000)},
  input(p,m){const cv=$("cv");if(!cv)return;const g=cv.getContext("2d");
    if(p.id===data.drawer){if(m.clr)g.clearRect(0,0,800,600);if(Array.isArray(m.seg)){g.lineWidth=7;g.lineCap="round";for(const s of m.seg.slice(0,200)){if(!Array.isArray(s))continue;g.beginPath();g.moveTo(+s[0],+s[1]);g.lineTo(+s[2],+s[3]);g.stroke()}}return}
    if(typeof m.w!=="string")return;const w=m.w.slice(0,24);if(norm(w)===norm(R.word))this.end(p);else{$("g").textContent=p.n+": "+w+" ❌";beep(200,.1)}},
  end(winner){if(ph!=="play")return;const d=byId(data.drawer),list=winner?[[winner,100],...(d?[[d,60]]:[])]:[];const word=R.word;this.n++;
    result(winner?`🎉 ${esc(winner.n)} hat es: ${word}!`:`⏰ Es war: ${word}`,list,this.n<this.total?()=>this.turn():null)}};
function final(){if(!P.length)return;clear();ph="final";publish();const s=[...P].sort((a,b)=>b.score-a.score);
  const t=teams?[0,1].map(k=>P.filter(p=>p.team===k).reduce((x,p)=>x+p.score,0)):null;
  const pod=(i,h)=>s[i]?`<div style="width:26vmin;color:${s[i].col}"><div style="font-size:5vmin;font-weight:900">${esc(s[i].n)}</div><div style="height:${h}vmin;background:linear-gradient(currentColor,#1a0b40);border-radius:2vmin 2vmin 0 0;font-size:8vmin;padding-top:1vmin">${["🥇","🥈","🥉"][i]}<div style="font-size:4vmin;color:#fff">${s[i].score}</div></div></div>`:"";
  A.innerHTML=`<h1 style="font-size:8vmin">🏆 ${t?(t[0]===t[1]?"Unentschieden!":t[0]>t[1]?"Team Pink gewinnt!":"Team Blau gewinnt!"):esc(s[0].n)+" ist der Champion!"}</h1><div class="row" style="align-items:flex-end">${pod(1,24)}${pod(0,34)}${pod(2,17)}</div>`;
  B.innerHTML=`<button onclick="back()">Weiterspielen</button>`;confetti();[523,659,784,1046,784,1046].forEach((f,i)=>beep(f,.3,"square",.1,i*.18))}
function confetti(fest){const c=$("conf"),g=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;const x=Array.from({length:220},()=>({x:Math.random()*c.width,y:-Math.random()*c.height,v:2+Math.random()*4,c:COL[Math.floor(Math.random()*COL.length)]}));let n=0;
  (function f(){g.clearRect(0,0,c.width,c.height);if(++n>420||(!fest&&ph!=="final"))return;for(const p of x){p.y+=p.v;g.fillStyle=p.c;g.fillRect(p.x+Math.sin((p.y+n)/30)*12,p.y,9,14)}requestAnimationFrame(f)})()}
const old=store.get("show");
if(old&&Date.now()-old.at<6*3600e3&&/^\d{4}$/.test(old.code)){P=old.P.map(p=>({...p,seen:0}));teams=old.teams;boss=old.boss||"";start(old.code,true)}else start();

// Wer malt was + Kinder-Blitz
TITLES.wer=["🖼️ Wer malt was?","Alle malen dasselbe. Danach erscheinen die Bilder ohne Namen: Wer hat welches gemalt?"];
TITLES.kids=["🧸 Kinder-Blitz","Ohne Lesen! Schau auf den Fernseher und tippe am Handy das richtige Bild an. Wer schnell ist, bekommt mehr."];
const MOTIFS=["Ein Schwein mit Hut","Ein Haus am Meer","Ein Monster","Eine Katze auf dem Fahrrad","Ein Schneemann","Dein Lieblingsessen","Ein Feuerwerk","Ein Dinosaurier","Ein Roboter","Eine Prinzessin","Ein Hund mit Brille","Ein Traumauto"];
const mix=a=>[...a].sort(()=>Math.random()-.5);
H.wer={start(){const on=active();if(on.length<3){alert("Dafür braucht man mindestens 3 Spieler.");return}
    clear();R={stage:"paint",art:{},motif:MOTIFS[Math.floor(Math.random()*MOTIFS.length)],ids:on.map(p=>p.id),done:{}};play({stage:"paint",motif:R.motif});
    let left=75;A.innerHTML=`<p>Alle malen:</p><h1 style="font-size:10vmin">${R.motif}</h1><h1 id="t" style="font-size:18vmin">75</h1><p id="st">Nicht auf die anderen Handys schauen!</p>`;
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=0)this.show()},1000)},
  input(p,m){if(R.stage==="paint"){if(m.clr)R.art[p.id]=[];if(Array.isArray(m.seg)){const a=R.art[p.id]=R.art[p.id]||[];for(const s of m.seg.slice(0,200))if(Array.isArray(s)&&a.length<4000)a.push(s.slice(0,4).map(Number))}
      if(m.done){R.done[p.id]=1;if($("st"))$("st").textContent=Object.keys(R.done).length+" sind fertig";if(active().every(q=>R.done[q.id]))later(()=>this.show(),1200)}}
    else if(R.stage==="guess"&&p.id!==R.cur&&!R.votes[p.id]&&typeof m.v==="string"){R.votes[p.id]=m.v;beep(800,.08);const n=Object.keys(R.votes).length;if($("st"))$("st").textContent=n+" haben getippt";
      if(active().filter(q=>q.id!==R.cur).every(q=>R.votes[q.id]))later(()=>this.solve(),600)}},
  show(){clear();R.order=mix(Object.keys(R.art).filter(id=>R.art[id].length&&byId(id))).slice(0,6);R.i=0;R.gain={};if(!R.order.length){back();return}this.picture()},
  canvas(){const c=$("cv");if(!c)return;const g=c.getContext("2d");g.lineWidth=7;g.lineCap="round";for(const s of R.art[R.cur]){g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(s[2],s[3]);g.stroke()}},
  picture(){clear();R.stage="guess";R.cur=R.order[R.i];R.votes={};const names=R.ids.map(id=>byId(id)).filter(Boolean).map(p=>[p.id,p.n]);play({stage:"guess",artist:R.cur,names});
    let left=20;A.innerHTML=`<p>Bild ${R.i+1} von ${R.order.length} · <b>Wer hat das gemalt?</b> <span id="t">20</span> s</p><canvas id="cv" width="800" height="600"></canvas><p id="st">&nbsp;</p>`;this.canvas();
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=0)this.solve()},1000)},
  solve(){if(R.stage!=="guess")return;clear();R.stage="solved";const a=byId(R.cur),right=Object.keys(R.votes).filter(id=>R.votes[id]===R.cur).map(byId).filter(Boolean);
    for(const q of right)R.gain[q.id]=(R.gain[q.id]||0)+100;R.gain[R.cur]=(R.gain[R.cur]||0)+right.length*20;play({stage:"wait"});
    A.innerHTML=`<h1 style="color:${a?a.col:"#fff"}">${a?esc(a.n):"?"} war's!</h1><canvas id="cv" width="800" height="600" style="height:52vmin"></canvas><p>${right.length?"Richtig: "+right.map(q=>esc(q.n)).join(", "):"Keiner hat es erraten!"}</p>`;this.canvas();beep(1046,.4,"triangle",.15);
    B.innerHTML=`<button onclick="H.wer.next()">Weiter ▶</button>`+stopBtn},
  next(){if(++R.i<R.order.length)return this.picture();const l=Object.keys(R.gain).map(id=>[byId(id),R.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result("Wer malt was?",l,null)}};
const PICS=["🐶","🐱","🐭","🐰","🦊","🐻","🐼","🐸","🐵","🐷","🐮","🦁","🐯","🐘","🦒","🐧","🐙","🦋","🍎","🍌","🍓","🚗","🚀","⚽","🎈","⭐"];
const COLORS=[["rot","#e8232a"],["blau","#1677ff"],["gelb","#ffd400"],["grün","#14a83c"],["orange","#ff8a00"],["lila","#8e3cd9"]];
H.kids={start(){this.n=0;this.gain={};this.task()},
  task(){clear();const type=this.n%3;let show,opts,sol,text;
    if(type===0){const o=mix(PICS).slice(0,6);opts=o;sol=Math.floor(Math.random()*6);show=`<div style="font-size:45vmin;line-height:1.1">${o[sol]}</div>`;text="Finde das gleiche Bild!"}
    else if(type===1){const k=1+Math.floor(Math.random()*9),e=mix(PICS)[0];opts=["1","2","3","4","5","6","7","8","9"];sol=k-1;show=`<div style="font-size:14vmin;max-width:80vmin;line-height:1.25">${e.repeat(k)}</div>`;text="Wie viele sind das?"}
    else{const o=mix(COLORS),col=o[Math.floor(Math.random()*6)];opts=o.map(c=>"●"+c[1]);sol=o.indexOf(col);show=`<div style="width:42vmin;height:42vmin;border-radius:${Math.random()<.5?"50%":"6vmin"};background:${col[1]};box-shadow:0 0 6vmin ${col[1]}"></div>`;text="Welche Farbe ist das?"}
    R={sol,ans:{},order:[],open:true};play({stage:"pick",opts,n:this.n});
    A.innerHTML=`<p>Aufgabe ${this.n+1} von 9</p><h1>${text}</h1>${show}<p id="st">&nbsp;</p>`;beep(660,.2,"triangle",.12);later(()=>this.solve(),15000)},
  input(p,m){if(!R.open||R.ans[p.id]!=null||typeof m.v!=="number")return;R.ans[p.id]=m.v;R.order.push(p);beep(880,.06);if($("st"))$("st").textContent=R.order.length+" haben getippt";
    if(active().every(q=>R.ans[q.id]!=null))later(()=>this.solve(),500)},
  solve(){if(!R.open)return;R.open=false;clear();const right=R.order.filter(p=>R.ans[p.id]===R.sol);
    right.forEach((p,i)=>this.gain[p.id]=(this.gain[p.id]||0)+Math.max(20,40-i*5));play({stage:"wait",right:right.map(p=>p.id)});
    $("st").innerHTML=right.length?"🎉 "+right.map(p=>`<b style="color:${p.col}">${esc(p.n)}</b>`).join(", "):"Keiner!";beep(1046,.3,"triangle",.15);
    later(()=>{if(++this.n<9)return this.task();const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
      result(l.length?`🧸 ${esc(l[0][0].n)} gewinnt den Kinder-Blitz!`:"Ende",l,null)},2800)}};

// Wer wuerde eher ...?
TITLES.eher=["🤔 Wer würde eher …?","Stimmt geheim für eine Person. Wer so tippt wie die Mehrheit, bekommt Punkte."];
const EHER=`heute noch vor Mitternacht einschlafen
morgen mit dem größten Kater aufwachen
beim Karaoke nicht mehr vom Mikrofon wegzubekommen sein
auf dem Tisch tanzen
die Neujahrsvorsätze schon am 2. Januar brechen
im Lotto gewinnen und niemandem davon erzählen
im Lotto gewinnen und alles in einer Woche ausgeben
sich im eigenen Wohnort verlaufen
drei Stunden zu spät kommen und sagen: Ich war pünktlich
bei einem Horrorfilm als Erster schreien
heimlich den letzten Berliner essen
eine Sprachnachricht von zehn Minuten schicken
das Handy im Kühlschrank wiederfinden
ohne Navi nie ankommen
beim Brettspiel schummeln
nach einer verlorenen Runde beleidigt sein
spontan nach Mallorca auswandern
bei einer Zombie-Invasion als Erster überleben
bei einer Zombie-Invasion als Erster erwischt werden
berühmt werden
in einer Quizshow die Million gewinnen
beim Kochen die Küche abfackeln
mit einem Fremden sofort beste Freunde werden
über einen eigenen Witz am lautesten lachen
im Stehen einschlafen
beim Lügen sofort rot werden
alles im Internet bestellen und wieder zurückschicken
für ein Schnäppchen nachts Schlange stehen
den Urlaubskoffer erst am Abreisetag packen
beim Grillen alles besser wissen
heimlich eine Folge der gemeinsamen Serie weiterschauen
mit dem Haustier ernsthafte Gespräche führen
beim Tanzen die wildesten Moves zeigen
Bürgermeister werden
eine Spinne laut schreiend dem Partner überlassen
das Feuerwerk falsch herum anzünden
beim Bleigießen die verrückteste Deutung haben
die Rechnung für alle übernehmen
im Supermarkt genau das Eine vergessen
auf einer einsamen Insel am längsten durchhalten`.split("\n");
let eherUsed=[];
H.eher={start(){if(active().length<3){alert("Dafür braucht man mindestens 3 Spieler.");return}this.n=0;this.gain={};this.ask()},
  ask(){clear();let f=EHER.filter(x=>!eherUsed.includes(x));if(!f.length){eherUsed=[];f=EHER}const q="Wer würde eher "+f[Math.floor(Math.random()*f.length)]+"?";eherUsed.push(q.slice(15,-1));
    R={q,votes:{},open:true};play({stage:"vote",q,n:this.n,names:active().map(p=>[p.id,p.n])});
    A.innerHTML=`<p>Frage ${this.n+1} von 10</p><h1 style="font-size:8vmin;max-width:90%">${esc(q)}</h1><p id="st">Stimmt auf dem Handy ab!</p>`;
    B.innerHTML=`<button onclick="H.eher.solve()">Auflösen</button>`+stopBtn;beep(660,.2,"triangle",.12);later(()=>this.solve(),30000)},
  input(p,m){if(!R.open||R.votes[p.id]||!byId(m.v))return;R.votes[p.id]=m.v;beep(800,.06);const n=Object.keys(R.votes).length;if($("st"))$("st").textContent=n+" haben abgestimmt";
    if(active().every(q=>R.votes[q.id]))later(()=>this.solve(),600)},
  solve(){if(!R.open)return;R.open=false;clear();const c={};for(const v of Object.values(R.votes))c[v]=(c[v]||0)+1;
    const l=Object.keys(c).filter(byId).sort((a,b)=>c[b]-c[a]),top=c[l[0]]||0,win=l.filter(id=>c[id]===top);
    for(const id in R.votes)if(win.includes(R.votes[id]))this.gain[id]=(this.gain[id]||0)+50;
    play({stage:"wait",q:R.q,win:win.map(id=>byId(id).n).join(" und ")});this.n++;
    A.innerHTML=`<p style="max-width:90%">${esc(R.q)}</p><h1 style="font-size:11vmin">${win.length?win.map(id=>esc(byId(id).n)).join(" und "):"Keine Stimmen"}</h1><div class="board">${l.map(id=>{const p=byId(id);return`<div style="color:${p.col}"><span>${esc(p.n)}</span><span>${"●".repeat(c[id])} ${c[id]}</span></div>`}).join("")}</div>`;
    beep(1046,.4,"triangle",.15);B.innerHTML=(this.n<10?`<button onclick="H.eher.ask()">Weiter ▶</button><button class="dim" onclick="H.eher.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.eher.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`🤔 ${esc(l[0][0].n)} kennt euch am besten!`:"Keine Punkte",l,null)}};

// Emoji-Filmraetsel
TITLES.emoji=["🍿 Emoji-Filmrätsel","Welcher Film ist das? Tippe den Titel ins Handy. Wer schnell ist, bekommt mehr."];
const FILME=`🚢🧊💔|Titanic
🦁👑|Der König der Löwen|The Lion King
❄️👸⛄|Die Eiskönigin|Frozen|Eiskönigin
🕷️👨|Spider-Man|Spiderman
🦇👨🌃|Batman
👻🚫🔫|Ghostbusters
🦈🌊😱|Der weiße Hai|Jaws
🔍🐠🌊|Findet Nemo
🧙‍♂️⚡👓|Harry Potter
💍🌋🧝|Der Herr der Ringe|Herr der Ringe
🦖🏝️🚙|Jurassic Park
👽🚲🌕|E.T.|ET|E.T. Der Außerirdische
🏠🎈👴|Oben|Up
🐀👨‍🍳🇫🇷|Ratatouille
🤠🚀🧸|Toy Story
👹🫏👸|Shrek
🥊🏃🇺🇸|Rocky
🚗⚡⏰|Zurück in die Zukunft|Back to the Future
👨‍👦🏠🎄🔨|Kevin allein zu Haus|Kevin - Allein zu Haus|Home Alone
🕺💃🍉|Dirty Dancing
🏴‍☠️⚓🦜|Fluch der Karibik|Pirates of the Caribbean
🤖🌱🗑️|WALL-E|Walle|Wall E
🧞‍♂️🪔🐒|Aladdin
🌹🫖🐺|Die Schöne und das Biest|Beauty and the Beast
🐒🏙️🍌|King Kong
💊🕶️💻|Matrix|The Matrix
🏃‍♂️🍫🪶|Forrest Gump
👠🌆💳|Pretty Woman
🧊🐿️🌰|Ice Age
🐼🥋🍜|Kung Fu Panda
👨‍🚀🪐⏳|Interstellar
🍫🏭🎩|Charlie und die Schokoladenfabrik
🐘👂🎪|Dumbo
🌊🛶🌺|Vaiana|Moana
💀🎸🇲🇽|Coco
😀😢😡🧠|Alles steht Kopf|Inside Out
🔫🤵🌹🐎|Der Pate|The Godfather
✈️🕶️🔥|Top Gun
🟦👽🌳|Avatar
👱‍♀️🎀🚗💖|Barbie
🤡🎈🌧️|Es|It
🐺💰🏢|The Wolf of Wall Street|Wolf of Wall Street
👨‍🔧🍄🐢|Super Mario Bros|Super Mario|Der Super Mario Bros Film
🐶🐶🍝|Susi und Strolch
🧓🎒🗺️🤠🐍|Indiana Jones`.split("\n").map(l=>{const[e,...t]=l.split("|");return{e,t}});
let filmUsed=[];
H.emoji={start(){this.n=0;this.gain={};this.ask()},
  ask(){clear();let f=FILME.filter(x=>!filmUsed.includes(x));if(!f.length){filmUsed=[];f=FILME}const q=f[Math.floor(Math.random()*f.length)];filmUsed.push(q);
    R={q,ans:{},right:[],open:true};play({stage:"type",e:q.e,n:this.n});let left=40;
    A.innerHTML=`<p>Film ${this.n+1} von 10 · <span id="t">40</span> s</p><div style="font-size:24vmin;line-height:1.3">${q.e}</div><p id="st">Welcher Film ist das?</p>`;
    B.innerHTML=`<button onclick="H.emoji.solve()">Auflösen</button>`+stopBtn;beep(660,.2,"triangle",.12);every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=0)this.solve()},1000)},
  input(p,m){if(!R.open||R.right.includes(p)||typeof m.w!=="string")return;const g=norm(m.w);
    const ok=R.q.t.some(t=>{const x=norm(t),y=norm(t.replace(/^(der|die|das|the) /i,""));return g===x||g===y||(x.length>5&&(dist(g,x)<=Math.floor(x.length/6)||dist(g,y)<=Math.floor(y.length/6)))});
    R.ans[p.id]=ok;if(ok){R.right.push(p);beep(1046,.15,"triangle")}else beep(200,.08);
    const n=R.right.length;if($("st"))$("st").textContent=n+" haben es richtig";if(active().every(q=>R.right.includes(q)))later(()=>this.solve(),600)},
  solve(){if(!R.open)return;R.open=false;clear();R.right.forEach((p,i)=>this.gain[p.id]=(this.gain[p.id]||0)+Math.max(40,100-i*20));
    play({stage:"wait",title:R.q.t[0],right:R.right.map(p=>p.id)});this.n++;
    A.innerHTML=`<div style="font-size:14vmin">${R.q.e}</div><h1 style="font-size:10vmin">${esc(R.q.t[0])}</h1><p>${R.right.length?"Richtig: "+R.right.map(p=>`<b style="color:${p.col}">${esc(p.n)}</b>`).join(", "):"Keiner hat es erraten!"}</p>`;beep(880,.3,"triangle",.12);
    B.innerHTML=(this.n<10?`<button onclick="H.emoji.ask()">Weiter ▶</button><button class="dim" onclick="H.emoji.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.emoji.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`🍿 ${esc(l[0][0].n)} ist der Filmprofi!`:"Keine Punkte",l,null)}};

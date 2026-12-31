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

// Zeig's mir! - Pantomime, Erklaeren, Malen
TITLES.zeig=["🎭 Zeig's mir!","Zwei Teams. Einer macht vor, erklärt oder malt – sein Team ruft die Lösung. 60 Sekunden!"];
const ZW={p:["Frosch|Zähne putzen|Elefant|Fußball spielen|Schwimmen|Huhn|Schlafen|Affe|Auto fahren|Regenschirm|Katze|Trommeln|Eis essen|Schneeball werfen|Pinguin|Angeln|Duschen|Känguru|Roboter|Fliegen wie ein Vogel",
    "Fallschirmsprung|Zahnarzt|Bauchtanz|Heiratsantrag|Ikea-Schrank aufbauen|Kater am Neujahrsmorgen|Einparken|Surfen|Bowling|Dirigent|Fliesen legen|Stau|Boxkampf|Model auf dem Laufsteg|Feuerwerk anzünden|Yoga|Flugbegleiterin|Schlafwandler|Karaoke|Rasen mähen"],
  e:["Banane|Schule|Geburtstag|Zoo|Schnee|Feuerwehr|Spielplatz|Pizza|Zahnbürste|Weihnachtsmann|Kindergarten|Fahrrad|Kuchen|Löwe|Badewanne|Sandburg|Ampel|Rutsche|Kuscheltier|Regenbogen",
    "Steuererklärung|Muskelkater|Schwiegermutter|Fernbedienung|Glühwein|Lottogewinn|Schnarchen|Neujahrsvorsatz|Raclette|Blitzer|Überstunden|Brückentag|Sonnenbrand|Flitterwochen|Ohrwurm|Kühlschrank|Wunderkerze|Stammtisch|Mietvertrag|Gartenzwerg"],
  m:["Haus|Sonne|Fisch|Schneemann|Baum|Ball|Katze|Auto|Blume|Stern|Schiff|Apfel|Rakete|Elefant|Eis|Brille|Schmetterling|Kuchen|Mond|Herz",
    "Leuchtturm|Zahnbürste|Feuerwerk|Sektglas|Kamel|Windmühle|Gitarre|Hubschrauber|Vulkan|Hängematte|Kaktus|Staubsauger|Angler|Riesenrad|Schornsteinfeger|Hufeisen|Glücksschwein|Kleeblatt|Dudelsack|Achterbahn"]};
const ZA={p:["🎭","Pantomime","Mach es vor – ohne Worte und Geräusche!"],e:["🗣️","Erklären","Beschreibe es, ohne das Wort zu sagen!"],m:["🎨","Malen","Male es – keine Buchstaben, keine Zahlen!"]};
let zeigUsed=[];
H.zeig={opts:[["Los, für Kinder",0],["Los, für Erwachsene",1]],
  start(lvl){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}teams=true;
    if([0,1].some(t=>!on.some(p=>p.team===t)))on.forEach((p,i)=>p.team=i%2);save();
    this.lvl=lvl;this.n=0;this.total=2*Math.max(...[0,1].map(t=>on.filter(p=>p.team===t).length));this.hits=[0,0];this.gain={};this.idx=[0,0];this.turn()},
  turn(){clear();const t=this.n%2,l=active().filter(p=>p.team===t),list=l.length?l:P.filter(p=>p.team===t);if(!list.length)return this.finish();
    const p=list[this.idx[t]++%list.length],mode="pem"[Math.floor(Math.random()*3)];R={stage:"ready",who:p,mode,got:0};
    play({stage:"ready",who:p.id,name:p.n,mode,icon:ZA[mode][0],art:ZA[mode][1],hint:ZA[mode][2]});
    A.innerHTML=`<p>Zug ${this.n+1} von ${this.total}</p><h1 style="font-size:10vmin;color:${t?"#35d6ff":"#ff3cac"}">${esc(p.n)} ist dran</h1><div style="font-size:20vmin">${ZA[mode][0]}</div><h1>${ZA[mode][1]}</h1><p>${TN[t]} rät</p>`;beep(660,.2,"triangle",.12);beep(880,.3,"triangle",.12,.2)},
  word(){const key=R.mode+this.lvl,all=ZW[R.mode][this.lvl].split("|");let f=all.filter(w=>!zeigUsed.includes(key+w));if(!f.length){zeigUsed=zeigUsed.filter(x=>!x.startsWith(key));f=all}
    const w=f[Math.floor(Math.random()*f.length)];zeigUsed.push(key+w);R.word=w;const p=R.who,a=ZA[R.mode];
    play({stage:"go",who:p.id,name:p.n,mode:R.mode,icon:a[0],art:a[1],hint:a[2],word:w,got:R.got});const c=$("cv");if(c)c.getContext("2d").clearRect(0,0,800,600)},
  go(){R.stage="go";let left=60;const t=R.who.team,a=ZA[R.mode];
    A.innerHTML=`<p><b style="color:${t?"#35d6ff":"#ff3cac"}">${esc(R.who.n)}</b> · ${a[0]} ${a[1]} · <span id="t" style="font-weight:900">60</span> s</p>${R.mode==="m"?'<canvas id="cv" width="800" height="600"></canvas>':`<div style="font-size:30vmin">${a[0]}</div>`}<h1 id="hit">Erraten: 0</h1>`;
    this.word();every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=5&&left>0)beep(600,.08);if(left<=0)this.over()},1000)},
  input(p,m){if(p.id!==R.who.id)return;if(R.stage==="ready"){if(m.go)this.go();return}if(R.stage!=="go")return;
    if(m.a==="ok"){R.got++;$("hit").textContent="Erraten: "+R.got;beep(1046,.2,"triangle",.15);this.word()}else if(m.a==="skip"){beep(200,.15);this.word()}
    else{const c=$("cv");if(!c)return;const g=c.getContext("2d");if(m.clr)g.clearRect(0,0,800,600);if(Array.isArray(m.seg)){g.lineWidth=7;g.lineCap="round";for(const s of m.seg.slice(0,200)){if(!Array.isArray(s))continue;g.beginPath();g.moveTo(+s[0],+s[1]);g.lineTo(+s[2],+s[3]);g.stroke()}}}},
  over(){clear();R.stage="over";const p=R.who;this.hits[p.team]+=R.got;this.gain[p.id]=(this.gain[p.id]||0)+R.got*50;this.n++;play({stage:"wait",got:R.got});beep(150,.7,"sawtooth",.2);
    A.innerHTML=`<h1>⏰ Zeit um!</h1><p>${esc(p.n)}: ${R.got} erraten</p><p>Offen war: <b>${esc(R.word)}</b></p><h1 style="font-size:10vmin"><span style="color:#ff3cac">${this.hits[0]}</span> : <span style="color:#35d6ff">${this.hits[1]}</span></h1>`;
    B.innerHTML=(this.n<this.total?`<button onclick="H.zeig.turn()">Weiter ▶</button><button class="dim" onclick="H.zeig.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.zeig.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const [a,b]=this.hits,l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((x,y)=>y[1]-x[1]);
    result(a===b?"🎭 Unentschieden!":`🎭 ${TN[a>b?0:1]} gewinnt!`,l,null)}};

// Silvester-Quiz-Battle: die erste Antwort nach dem | ist richtig
TITLES.quiz=["🎆 Silvester-Quiz-Battle","Lies die Frage am Fernseher und tippe am Handy A, B, C oder D. Richtig und schnell bringt die meisten Punkte."];
const QZ=[`Welche Farbe hat eine reife Banane?|Gelb|Blau|Lila|Schwarz
Wie viele Beine hat eine Spinne?|8|6|4|10
Welches Tier macht „Muh“?|Kuh|Schaf|Ente|Pferd
Am wievielten Dezember ist Silvester?|31.|24.|1.|30.
Welcher Tag kommt nach Silvester?|Neujahr|Nikolaus|Ostern|Heiligabend
Was steigt an Silvester bunt in den Himmel?|Raketen|Drachen|Flugzeuge|Ballons aus Eisen
Welches Tier gilt als Glücksbringer?|Schwein|Krokodil|Hai|Skorpion
Wie viele Blätter hat ein Glücksklee?|4|3|5|2
Welches ist das größte Tier der Erde?|Blauwal|Elefant|Giraffe|Nashorn
Wie viele Monate hat ein Jahr?|12|10|11|13
Was gibt eine Biene den Menschen?|Honig|Milch|Wolle|Eier
Welches Tier hat einen Rüssel?|Elefant|Löwe|Zebra|Affe
Wie viele Farben zeigt eine normale Verkehrsampel?|3|2|4|5
Wo leben Pinguine in freier Natur vor allem?|Auf der Südhalbkugel|Am Nordpol|In der Wüste|Im Regenwald
Was wird aus einer Raupe?|Ein Schmetterling|Ein Käfer|Eine Schnecke|Ein Vogel
Wie viele Ecken hat ein Dreieck?|3|4|5|6
Wer bringt an Weihnachten die Geschenke mit dem Rentierschlitten?|Der Weihnachtsmann|Der Osterhase|Die Zahnfee|Der Sandmann
Aus was besteht ein Schneemann?|Schnee|Sand|Holz|Watte`,
`Nach wem ist der Tag Silvester benannt?|Nach einem Papst|Nach einem Kaiser|Nach einem Feuerwerker|Nach einem Stern
In welchem Land ist „Dinner for One“ ein fester Silvesterklassiker im Fernsehen?|Deutschland|Spanien|Japan|Brasilien
Was isst man in Spanien um Mitternacht zum Glockenschlag?|12 Weintrauben|12 Oliven|7 Mandeln|3 Orangen
Welches Metall wurde früher beim Bleigießen geschmolzen?|Blei|Gold|Kupfer|Eisen
Wie heißt die Butlerrolle in „Dinner for One“?|James|Alfred|Jeeves|Charles
Wer erfand nach der Überlieferung das Schießpulver?|Die Chinesen|Die Römer|Die Wikinger|Die Ägypter
In welcher Stadt fällt um Mitternacht der berühmte Ball am Times Square?|New York|London|Sydney|Chicago
Welche Stadt begrüßt das neue Jahr früher als Berlin?|Sydney|New York|Lissabon|London
Wie viele Sekunden hat eine Stunde?|3600|600|1200|36000
Was ist die Hauptstadt von Australien?|Canberra|Sydney|Melbourne|Perth
Welches ist der längste Fluss, der durch Deutschland fließt?|Donau|Elbe|Weser|Main
Wie viele Bundesländer hat Deutschland?|16|14|15|18
In welchem Jahr fiel die Berliner Mauer?|1989|1987|1990|1991
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars|Erde
Welches chemische Zeichen hat Gold?|Au|Ag|Go|Gd
Wie viele Spieler einer Fußballmannschaft stehen am Anfang auf dem Platz?|11|10|12|9
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael|Picasso
Welcher ist der höchste Berg Deutschlands?|Zugspitze|Watzmann|Brocken|Feldberg
Wie viele Tasten hat ein normales Klavier?|88|76|92|64
Welches Land hat die Form eines Stiefels?|Italien|Griechenland|Portugal|Norwegen
Was feiert man in Schottland an Silvester?|Hogmanay|Halloween|Holi|Diwali
Wie viele Herzen hat ein Krake?|3|1|2|8
Wie heißt das Silvestergebäck mit Marmeladenfüllung in Hamburg?|Berliner|Krapfen nach Wiener Art|Windbeutel|Franzbrötchen
Aus welchem Land kommt echter Champagner?|Frankreich|Italien|Deutschland|Spanien
Wie viele Knochen hat ein erwachsener Mensch ungefähr?|206|106|306|506
Welches Tier steht im chinesischen Kalender 2026?|Pferd|Drache|Schlange|Ratte
Welche Farbe entsteht aus Blau und Gelb?|Grün|Lila|Orange|Braun
Wie heißt der Fluss in Hamburg?|Elbe|Rhein|Oder|Isar`].map(s=>s.split("\n").map(l=>l.split("|")));
let qzUsed=[];const ABC="ABCD",QC=["#e8232a","#1677ff","#e6a800","#14a83c"];
H.quiz={opts:[["Los, für Kinder",0],["Los, für Erwachsene",1]],
  start(lvl){this.lvl=lvl;this.n=0;this.gain={};this.ask()},
  ask(){clear();const all=QZ[this.lvl];let f=all.filter(x=>!qzUsed.includes(x[0]));if(!f.length){qzUsed=qzUsed.filter(t=>!all.some(x=>x[0]===t));f=all}
    const [q,...a]=f[Math.floor(Math.random()*f.length)];qzUsed.push(q);const o=a.map((t,i)=>({t,ok:i===0})).sort(()=>Math.random()-.5);
    R={q,o,ans:{},order:[],open:true};play({stage:"pick",q,a:o.map(x=>x.t),n:this.n});let left=20;this.draw(false);
    B.innerHTML=`<button onclick="H.quiz.solve()">Auflösen</button>`+stopBtn;beep(660,.2,"triangle",.12);
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=5&&left>0)beep(600,.06);if(left<=0)this.solve()},1000)},
  draw(done,info){A.innerHTML=`<p>Frage ${this.n+(done?0:1)} von 10${done?"":' · <span id="t">20</span> s'}</p><h1 style="font-size:6.5vmin;max-width:94%">${esc(R.q)}</h1><div style="display:grid;grid-template-columns:1fr 1fr;gap:2vmin;width:92%">${R.o.map((x,i)=>`<div style="background:${QC[i]};border-radius:2.5vmin;padding:2.5vmin;font-weight:900;font-size:5.5vmin;${done&&!x.ok?"opacity:.25":""}${done&&x.ok?"box-shadow:0 0 4vmin #fff":""}">${ABC[i]}: ${esc(x.t)}${done&&x.ok?" ✔":""}</div>`).join("")}</div><p id="st">${info||"&nbsp;"}</p>`},
  input(p,m){if(!R.open||R.ans[p.id]!=null||!R.o[m.v])return;R.ans[p.id]=m.v;R.order.push(p);beep(880,.05);if($("st"))$("st").textContent=R.order.length+" haben getippt";
    if(active().every(q=>R.ans[q.id]!=null))later(()=>this.solve(),500)},
  solve(){if(!R.open)return;R.open=false;clear();const right=R.order.filter(p=>R.o[R.ans[p.id]].ok);
    right.forEach((p,i)=>this.gain[p.id]=(this.gain[p.id]||0)+100+Math.max(0,50-i*10));play({stage:"wait",right:right.map(p=>p.id),sol:R.o.find(x=>x.ok).t});this.n++;
    this.draw(true,right.length?"Richtig: "+right.map(p=>`<b style="color:${p.col}">${esc(p.n)}</b>`).join(", "):"Keiner hatte es!");beep(1046,.3,"triangle",.15);
    B.innerHTML=(this.n<10?`<button onclick="H.quiz.ask()">Weiter ▶</button><button class="dim" onclick="H.quiz.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.quiz.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`🎆 ${esc(l[0][0].n)} gewinnt das Quiz!`:"Keine Punkte",l,null)}};

// Stopp-Uhr im Kopf
TITLES.stopp=["⏱️ Stopp bei 10","Wenn es losgeht, zähl im Kopf und drück STOPP genau bei der Zielzeit. Keine Uhr!"];
H.stopp={start(){this.n=0;this.gain={};this.go()},
  go(){clear();const goal=[10,7,15][this.n];R={goal,ms:{},open:false};play({stage:"ready",goal,n:this.n});let c=3;
    const f=()=>{A.innerHTML=`<p>Runde ${this.n+1} von 3 · Ziel: <b>${goal} Sekunden</b></p><h1 style="font-size:30vmin">${c}</h1>`;beep(440,.15)};f();
    every(()=>{if(--c>0)return f();clear();beep(880,.4);R.open=true;play({stage:"run",goal,n:this.n});
      A.innerHTML=`<p>Runde ${this.n+1} von 3</p><h1 style="font-size:12vmin">Stopp bei ${goal} Sekunden!</h1><div style="font-size:24vmin">🤫⏱️</div><p id="st">Zähl im Kopf …</p>`;B.innerHTML=stopBtn;later(()=>this.solve(),(goal+10)*1000)},1000)},
  input(p,m){if(!R.open||R.ms[p.id]!=null||typeof m.ms!=="number")return;R.ms[p.id]=Math.max(0,Math.min(60000,m.ms|0));beep(800,.06);const n=Object.keys(R.ms).length;if($("st"))$("st").textContent=n+" haben gestoppt";
    if(active().every(q=>R.ms[q.id]!=null))later(()=>this.solve(),800)},
  solve(){if(!R.open)return;R.open=false;clear();const d=id=>Math.abs(R.ms[id]-R.goal*1000),l=Object.keys(R.ms).filter(byId).sort((a,b)=>d(a)-d(b));
    l.forEach((id,i)=>this.gain[id]=(this.gain[id]||0)+PTS(i));play({stage:"wait",goal:R.goal,n:this.n,res:l.map(id=>[id,R.ms[id]])});this.n++;
    const z=ms=>(ms/1000).toFixed(2).replace(".",",")+" s";
    A.innerHTML=`<h1>Ziel: ${R.goal} Sekunden</h1><div class="board">${l.map((id,i)=>{const p=byId(id);return`<div style="color:${p.col}"><span>${i?i+1+".":"🥇"} ${esc(p.n)}</span><span>${z(R.ms[id])}</span></div>`}).join("")||"<div>Keiner hat gestoppt</div>"}</div>`;beep(1046,.4,"triangle",.15);
    B.innerHTML=(this.n<3?`<button onclick="H.stopp.go()">Weiter ▶</button>`:`<button onclick="H.stopp.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`⏱️ ${esc(l[0][0].n)} hat die beste innere Uhr!`:"Keine Punkte",l,null)}};

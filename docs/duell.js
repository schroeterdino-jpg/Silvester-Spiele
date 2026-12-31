// Familien-Duell fuer die Show: Fragen und Antwortpruefung
const RAW=`Was macht man an Silvester?|Feuerwerk=boellern,boeller,raketen,knallen:38;Anstoßen=sekt trinken,sekt,prosten:22;Essen=raclette,fondue,kochen:16;Feiern=party,tanzen:12;Bleigießen=wachsgiessen,giessen:7;Spiele spielen=spielen,spiele:5
Was kommt an Silvester auf den Tisch?|Raclette:40;Fondue:24;Kartoffelsalat=wuerstchen,salat:15;Berliner=krapfen,pfannkuchen:10;Chips=knabbern,flips,snacks:7;Bowle=punsch:4
Nenne einen guten Vorsatz fürs neue Jahr.|Mehr Sport=sport,fitness,bewegen,trainieren:35;Abnehmen=diaet,gewicht:25;Nicht rauchen=rauchen aufhoeren,aufhoeren zu rauchen:17;Gesünder essen=gesund essen,gemuese,ernaehrung:12;Sparen=geld sparen:7;Weniger Handy=handy:4
Nenne ein Haustier.|Hund:40;Katze:30;Hamster=meerschweinchen:12;Kaninchen=hase:9;Fisch=goldfisch:5;Vogel=wellensittich,papagei:4
Was nimmt man mit an den Strand?|Handtuch=decke:34;Sonnencreme=sonnenmilch,creme:25;Badesachen=badehose,bikini,badeanzug:17;Sonnenschirm=schirm,strandmuschel:11;Getränke=wasser,trinken:8;Spielzeug=ball,schaufel,eimer:5
Nenne eine Pizzasorte oder einen Belag.|Salami:36;Margherita=kaese,tomate,mozzarella:22;Schinken:16;Hawaii=ananas:12;Thunfisch:9;Pilze=champignons,funghi:5
Was macht man morgens als Erstes?|Aufs Klo=toilette,pinkeln,klo:30;Kaffee trinken=kaffee:27;Aufs Handy schauen=handy:20;Zähne putzen=zaehne:12;Duschen=waschen:7;Frühstücken=essen,fruehstueck:4
Warum kommt man zu spät?|Stau=verkehr:34;Verschlafen=wecker:31;Bus verpasst=bahn,zug,bus:17;Schlüssel gesucht=schluessel,gesucht:8;Wetter=schnee,glatteis,regen:6;Getrödelt=troedeln,anziehen:4
Nenne ein Tier auf dem Bauernhof.|Kuh=rind:36;Schwein:26;Huhn=hahn,henne:20;Pferd=pony:10;Schaf=ziege:5;Katze=hund:3
Was braucht man für einen Kindergeburtstag?|Kuchen=torte,muffins:35;Geschenke=geschenk:27;Luftballons=ballons,deko:15;Spiele=topfschlagen,spiel:11;Gäste=freunde,kinder:8;Kerzen:4
Nenne ein Märchen.|Rotkäppchen:30;Schneewittchen=sieben zwerge:23;Aschenputtel=cinderella:17;Hänsel und Gretel=haensel,gretel:16;Dornröschen:9;Froschkönig=frosch:5
Was verliert man oft?|Schlüssel:38;Socken=socke,strumpf:22;Handy:18;Geld=portemonnaie,geldboerse:10;Brille:8;Fernbedienung:4
Nenne eine Eissorte.|Vanille:34;Schokolade=schoko:30;Erdbeere=erdbeer:19;Stracciatella:9;Zitrone:5;Haselnuss=nuss,pistazie:3
Was macht man im Urlaub?|Schwimmen=baden,meer,pool:32;Schlafen=ausschlafen,erholen,entspannen:24;Sonnen=sonnenbaden,strand:18;Essen gehen=essen,restaurant:12;Ausflüge=wandern,besichtigen,sightseeing:10;Fotos machen=fotografieren,fotos:4
Was liegt in fast jeder Küche?|Messer=besteck,gabel,loeffel:30;Topf=pfanne:25;Teller=geschirr,tasse,glas:19;Kühlschrank:12;Herd=backofen,ofen:9;Kaffeemaschine=toaster,mikrowelle:5
Nenne ein Kleidungsstück für den Winter.|Jacke=mantel:34;Mütze=kappe:24;Schal:18;Handschuhe=handschuh:14;Stiefel=schuhe:7;Pullover=pulli:3
Wovor haben viele Angst?|Spinnen=spinne:40;Höhe=hoehenangst:21;Dunkelheit=dunkel:16;Zahnarzt:11;Schlangen=schlange:8;Gewitter=donner,blitz:4
Was macht man, wenn der Strom ausfällt?|Kerzen anzünden=kerzen,kerze:40;Taschenlampe=lampe:24;Sicherung prüfen=sicherung:17;Schlafen=ins bett:8;Spiele spielen=spielen,karten:7;Nachbarn fragen=nachbarn,anrufen:4
Nenne eine Sportart.|Fußball=fussball:42;Schwimmen:18;Handball:13;Tennis=tischtennis:12;Basketball=volleyball:10;Turnen=joggen,laufen:5
Was schenkt man, wenn man keine Idee hat?|Gutschein:42;Geld:27;Blumen:12;Pralinen=schokolade,suessigkeiten:10;Socken:6;Wein=sekt,flasche:3
Was hört man an Silvester um Mitternacht?|Böller=knallen,knall,boeller:34;Raketen=feuerwerk:27;Frohes neues Jahr=frohes neues,prost neujahr,neujahr:21;Countdown=zaehlen,zehn:10;Gläser=anstossen,klirren:5;Glocken:3
Nenne etwas, das Glück bringt.|Kleeblatt=klee:34;Glücksschwein=schwein:25;Schornsteinfeger:17;Hufeisen:13;Marienkäfer=kaefer:8;Glückspfennig=cent,pfennig,muenze:3`;
const Q=RAW.split("\n").map(l=>{const[q,a]=l.split("|");return{q,a:a.split(";").map(x=>{const[w,p]=x.split(":"),[name,syn]=w.split("=");return{name,p:+p,keys:[name,...(syn?syn.split(","):[])]}})}});
const dnorm=s=>s.toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9 ]/g," ").split(" ").filter(w=>w&&!["ein","eine","einen","der","die","das","den","zum","zur","man","mit","und","ins","im","am"].includes(w)).join(" ");
function near(a,b){if(Math.abs(a.length-b.length)>1)return false;let i=0,j=0,d=0;while(i<a.length&&j<b.length){if(a[i]==b[j]){i++;j++;continue}if(++d>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return d+(a.length-i)+(b.length-j)<=1}
function match(t){const x=dnorm(t);if(x.length<2)return-1;const ks=Q[R.i].a.map(a=>a.keys.map(dnorm));
let k=ks.findIndex(l=>l.includes(x));if(k>=0)return k;
const words=x.split(" ");
const flat=v=>v.replace(/ /g,"");k=ks.findIndex(l=>l.some(y=>flat(y)==flat(x)||words.includes(y)||y.includes(" ")&&x.includes(y)||y.length>=4&&words.some(w=>w.startsWith(y))||x.length>=5&&y.startsWith(x)));if(k>=0)return k;
return ks.findIndex(l=>l.some(y=>y.length>=5&&(near(x,y)||words.some(w=>near(w,y)))))}

TITLES.duell=["👨‍👩‍👧 Familien-Duell","Zwei Teams. Buzzern, antworten und die häufigsten Antworten finden. 3 Fehler, dann darf das andere Team klauen."];
const TN=["🟣 Team Pink","🔵 Team Blau"];
let used=[];
function sound(f){try{if(H.duell.audio)H.duell.audio.pause();H.duell.audio=new Audio("duell/"+f+".mp3");H.duell.audio.play().catch(()=>{})}catch(e){}}
H.duell={start(){teams=true;const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    if([0,1].some(t=>!on.some(p=>p.team===t)))on.forEach((p,i)=>p.team=i%2);save();this.n=0;this.next=[0,0];this.round()},
  round(){clear();if(used.length>Q.length-3)used=[];let i;do{i=Math.floor(Math.random()*Q.length)}while(used.includes(i));used.push(i);
    R={i,open:Q[i].a.map(()=>false),pot:0,strikes:0,msg:"Wer zuerst buzzert, antwortet!"};sound("q"+i);this.step("buzz")},
  member(t){const l=active().filter(p=>p.team===t);const list=l.length?l:P.filter(p=>p.team===t);return list[this.next[t]++%list.length]},
  step(stage,who){clear();R.stage=stage;R.who=who?who.id:"";let left=stage==="buzz"?30:40;
    play({stage,q:Q[R.i].q,who:R.who,name:who?who.n:"",team:who?who.team:-1});this.show(left);
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left===5)beep(600,.2);if(left<=0)this.timeout()},1000)},
  timeout(){clear();if(R.stage==="buzz"){const t=Math.floor(Math.random()*2);R.msg="Keiner gebuzzert. Los, "+TN[t]+"!";this.step("play",this.member(t))}else this.answer("")},
  show(left){const q=Q[R.i],w=byId(R.who);
    const tile=(a,k)=>`<div style="display:flex;justify-content:space-between;padding:1.2vmin 2.5vmin;border-radius:2vmin;font-weight:900;font-size:5vmin;border:.4vmin solid #ffd23c;${R.open[k]?"background:linear-gradient(#fff,#cfe2ff);color:#0b1650":"background:#101a5c;color:#ffd23c"}"><span>${R.open[k]?esc(a.name):k+1}</span><span>${R.open[k]?a.p:""}</span></div>`;
    A.innerHTML=`<p>Runde ${this.n+1} von 3${this.n===2?" · doppelte Punkte":""}</p><h1 style="font-size:6.5vmin">${esc(q.q)}</h1><div style="display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,auto);grid-auto-flow:column;gap:1.5vmin;width:92%">${q.a.map(tile).join("")}</div>
      <p><b style="color:#ffe14d">${R.pot} Punkte</b> &nbsp; <span style="color:#ff5c5c">${"✖".repeat(R.strikes)}</span></p>
      <p>${esc(R.msg)}</p>${w&&left!=null?`<p><b style="color:${w.team?"#35d6ff":"#ff3cac"}">${esc(w.n)} ist dran</b> · <span id="t">${left}</span> s</p>`:left!=null?`<p><span id="t">${left}</span> s</p>`:""}`},
  input(p,m){if(R.stage==="buzz"){if(m.buzz)this.buzzed(p);return}
    if(p.id===R.who&&typeof m.w==="string")this.answer(m.w.slice(0,40))},
  buzzed(p){clear();R.stage="buzzed";R.msg=p.n+" hat gebuzzert!";const c=p.team?"#35d6ff":"#ff3cac";play({stage:"buzzed",who:p.id,name:p.n,q:Q[R.i].q});
    A.innerHTML=`<div style="font-size:12vmin">🚨</div><div style="font-size:17vmin;font-weight:900;color:${c};text-shadow:0 0 5vmin ${c}">${esc(p.n)}</div><p style="font-size:6vmin">war zuerst! · ${TN[p.team]}</p>`;
    beep(220,.5,"sawtooth",.2);beep(440,.5,"square",.15,.12);beep(880,.6,"square",.12,.24);later(()=>this.step("first",p),3000)},
  answer(text){const p=byId(R.who);if(!p)return this.round();const t=p.team,o=1-t,q=Q[R.i];
    let k=text.trim()?match(text):-1;if(k>=0&&R.open[k])k=-1;
    if(k>=0){R.open[k]=true;R.pot+=q.a[k].p;R.msg=`${q.a[k].p} von 100 sagten: ${q.a[k].name}`;sound("a"+R.i+"_"+k);beep(1046,.3,"triangle")}
    else{R.msg=text.trim()?`„${text}“ steht nicht auf der Tafel.`:"Keine Antwort!";beep(130,.6,"sawtooth",.15)}
    if(R.stage==="steal")return this.finish(k>=0?t:o,k>=0?"Geklaut!":"Klauen misslungen!");
    if(R.open.every(x=>x))return this.finish(t,"Alle gefunden!");
    if(R.stage==="first"){const team=k>=0?t:o;R.msg+=" · "+TN[team]+" spielt";return this.step("play",this.member(team))}
    if(k<0&&++R.strikes>=3){R.msg+=" · "+TN[o]+" darf klauen!";return this.step("steal",this.member(o))}
    this.step("play",this.member(t))},
  finish(team,why){clear();R.stage="open";R.who="";const q=Q[R.i];R.msg=`${why} ${R.pot} Punkte für ${TN[team]}`;play({stage:"open",q:q.q,who:""});this.show(null);
    const members=P.filter(p=>p.team===team&&(online(p))),share=Math.round(R.pot*(this.n===2?2:1)/(members.length||1));
    let k=0;const more=()=>{while(k<q.a.length&&R.open[k])k++;if(k<q.a.length){R.open[k]=true;beep(500,.2);this.show(null);later(more,1500)}else
      B.innerHTML=`<button onclick="H.duell.done()">Punkte ▶</button>`};
    R.win={team,members,share};later(more,2500)},
  done(){const w=R.win;if(!w)return;R.win=null;this.n++;
    result(`${TN[w.team]} holt die Runde!`,w.members.map(p=>[p,w.share]),this.n<3?()=>this.round():null)}};

// Themen-Stapel: Stadt-Land-Fluss mit einer Themenkarte und einer Buchstabenkarte
TITLES.stapel=["🗂️ Themen-Stapel","Eine Themenkarte, ein Buchstabe, 30 Sekunden. Tippe ein passendes Wort ins Handy. Nur du: 10 Punkte, doppelt: 5."];
const THEMEN=`Ausrede fürs Zuspätkommen
Grund, sich krankzumelden
Das sagt man nie zum Chef
Das sagt man beim ersten Date besser nicht
Schlechtes Geschenk zum Hochzeitstag
Das findet man unter dem Sofa
Das findet man im Handschuhfach
Das liegt in der Krimskrams-Schublade
Etwas, das immer verschwindet
Etwas, das man erst vermisst, wenn es leer ist
Das macht man heimlich
Das macht man, wenn keiner zuschaut
Guter Vorsatz, der nicht lange hält
Grund für einen Streit im Auto
Grund für Ärger mit den Nachbarn
Das nervt im Supermarkt
Das nervt im Urlaub
Das nervt bei der Arbeit
Etwas, das teurer geworden ist
Dafür gibt man zu viel Geld aus
Das würdest du bei einem Lottogewinn kaufen
Das nimmt man auf eine einsame Insel mit
Das vergisst man beim Koffer packen
Das lässt man im Hotel mitgehen
Beschwerde im Restaurant
Das hört man auf jeder Familienfeier
Typischer Satz von Eltern
Typischer Satz von Männern
Typischer Satz von Frauen
Das sagt man beim Fußballgucken
Das ruft man, wenn man sich den Zeh stößt
Kosename für den Partner
Liebevolles Schimpfwort
Spitzname für den Chef
Name für eine Kneipe
Name für ein Rennpferd
Name für einen sehr dicken Kater
Name für eine Schlagerband
Titel für einen Liebesfilm über dich
Überschrift in der Klatschzeitung
Neue Eissorte, die keiner will
Ekliger Pizzabelag
Das isst man nachts vorm Kühlschrank
Das gehört auf einen Grillteller
Etwas vom Imbiss
Etwas vom Frühstücksbuffet
Das steht beim Bäcker
Süßigkeit aus der Kindheit
Etwas Scharfes
Etwas Klebriges
Etwas, das stinkt
Etwas, das quietscht
Etwas Peinliches
Etwas Überflüssiges
Etwas, das man nicht verleiht
Etwas, das man nicht googeln sollte
Etwas, das man sammelt
Etwas, das man repariert
Etwas, das immer im Weg steht
Etwas, das Strom frisst
Etwas, das Männer im Baumarkt kaufen
Etwas, das in jede Handtasche passt
Etwas, das man im Keller hortet
Etwas für den Garten
Etwas im Werkzeugkasten
Etwas im Badezimmer
Etwas im Kühlschrank
Etwas im Büro
Etwas auf einer Baustelle
Etwas im Krankenhaus
Etwas beim Camping
Etwas am Strand
Etwas auf dem Jahrmarkt
Etwas auf einer Hochzeit
Etwas an Silvester
Etwas zu Weihnachten
Etwas aus den 80ern
Etwas aus den 90ern
Etwas, das Oma immer im Haus hat
Hobby für Rentner
Sportart, die du nie machen würdest
Das macht man im Fitnessstudio
Das macht man in der Mittagspause
Das macht man bei Stromausfall
Das macht man gegen Langeweile
Das hilft gegen einen Kater
Hausmittel von früher
Macke, die andere verrückt macht
Wovor man Angst haben kann
Das bringt dich zum Lachen
Das bringt dich auf die Palme
Grund, die Polizei anzurufen
Grund, früh von der Party zu gehen
Das passiert nach dem dritten Glas
Partyspiel oder Gesellschaftsspiel
Getränk an der Bar
Cocktail, den du gerade erfindest
Beruf
Beruf, den keiner machen will
Stadt in Deutschland
Urlaubsziel
Land
Fluss, See oder Meer
Sehenswürdigkeit
Tier
Tier, das man nicht streicheln sollte
Pflanze oder Blume
Obst oder Gemüse
Gewürz
Käse oder Wurst
Automarke oder Automodell
Teil vom Auto
Kleidungsstück
Körperteil
Möbelstück
Küchengerät
Musikinstrument
Sänger oder Band
Schlager oder Partyhit
Schauspieler oder Schauspielerin
Moderator oder Moderatorin
Sportler oder Sportlerin
Fußballverein
Fernsehserie
Kinofilm
Zeichentrickfigur
Bösewicht aus Film oder Serie
Werbemarke
Geschäft oder Kaufhaus
App oder Internetseite
Vorname für Opas
Vorname für Omas
Moderner Babyname
Märchen oder Märchenfigur
Superkraft, die man gern hätte
Erfindung, die noch fehlt
Das steht auf einer Wunschliste
Das kauft man und benutzt es nie
Das schenkt man weiter
Das macht man als Erstes nach Feierabend
Das sucht man morgens verzweifelt
Daran merkt man, dass man alt wird
Daran erkennt man einen Deutschen im Urlaub
Das steht in einer schlechten Bewertung
Grund, warum das Handy weg ist
Das gibt es nur auf dem Dorf`.split("\n");
const ohneArtikel=w=>String(w).trim().replace(/^(der|die|das|den|ein|eine|einen)\s+/i,"");
const beginnt=(w,l)=>[w,ohneArtikel(w)].some(x=>String(x).trim().toUpperCase().startsWith(l));
H.stapel={opts:[["10 Karten",10],["20 Karten",20]],
  start(max){if(active().length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}this.max=max;this.n=0;this.gain={};this.abc=[];this.round()},
  themen(){let used=store.get("themen")||[];if(used.length>THEMEN.length-25)used=[];const frei=THEMEN.filter(t=>!used.includes(t));const t=frei[Math.floor(Math.random()*frei.length)];used.push(t);store.set("themen",used);return t},
  round(){clear();if(!this.abc.length)this.abc=mix("ABDEFGHIKLMNOPRSTUVWZ".split(""));const letter=this.abc.pop(),cat=this.themen();R={w:{},off:{}};ph="intro";rid=Date.now();publish();
    const karte=(kopf,text,farbe,groesse,id)=>`<div id="${id}" style="width:36vmin;height:50vmin;border-radius:3vmin;border:1vmin solid #fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:2vmin;background:${farbe};transition:transform .35s;box-shadow:0 1vmin 4vmin #000a"><small style="font-size:3vmin;opacity:.8">${kopf}</small><b style="font-size:${groesse};line-height:1.15;hyphens:auto">${text}</b></div>`;
    A.innerHTML=`<p>Karte ${this.n+1} von ${this.max}</p><div class="row">${karte("THEMA","?","#6b2fd0","16vmin","k1")}${karte("BUCHSTABE","?","#d6246e","16vmin","k2")}</div><h1 id="t" style="font-size:12vmin;min-height:1.2em">&nbsp;</h1><p id="st">&nbsp;</p>`;B.innerHTML=stopBtn;
    const um=(id,kopf,text,farbe,groesse)=>{const e=$(id);if(!e)return;e.style.transform="scaleX(0)";later(()=>{e.outerHTML=karte(kopf,text,farbe,groesse,id);beep(700,.12,"triangle")},350)};
    later(()=>um("k1","THEMA",cat,"#6b2fd0","5vmin"),700);later(()=>um("k2","BUCHSTABE",letter,"#d6246e","28vmin"),1600);
    later(()=>{play({cat,letter,sec:30});B.innerHTML=`<button class="blue" onclick="H.stapel.round()">🔄 Andere Karte</button>`+stopBtn;let left=30;$("t").textContent=left;
      every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=5&&left>0)beep(600,.08)},1000);later(()=>this.check(),32000)},2400)},
  input(p,m){if(typeof m.w!=="string"||R.w[p.id]||!m.w.trim())return;R.w[p.id]=m.w.trim().slice(0,30);beep(800,.08);const n=Object.keys(R.w).length;if($("st"))$("st").textContent=n+" von "+active().length+" fertig";if(active().every(q=>R.w[q.id]))later(()=>this.check(),600)},
  check(){if(ph!=="play")return;clear();ph="check";publish();for(const id in R.w)if(!beginnt(R.w[id],data.letter))R.off[id]=1;this.show()},
  punkte(){const key=w=>norm(ohneArtikel(w)),count={},r={};for(const id in R.w)if(!R.off[id])count[key(R.w[id])]=(count[key(R.w[id])]||0)+1;
    for(const id in R.w)r[id]=R.off[id]?0:count[key(R.w[id])]>1?5:10;return r},
  show(){const pts=this.punkte();A.innerHTML=`<h1 style="font-size:6vmin">${data.cat} mit „${data.letter}“</h1><p style="font-size:2.8vmin">Quatsch? Abstimmen, dann tippt der Spielleiter die Antwort an. Sie zählt dann nicht.</p><div class="board">${P.filter(p=>R.w[p.id]).map(p=>`<div style="color:${p.col};cursor:pointer;${R.off[p.id]?"text-decoration:line-through;opacity:.4":""}" onclick="H.stapel.toggle('${p.id}')"><span>${esc(p.n)}</span><span>${esc(R.w[p.id])}</span><span>${pts[p.id]}</span></div>`).join("")||"<div>Keine Antworten</div>"}</div>`;
    B.innerHTML=`<button onclick="H.stapel.score()">✔ Werten</button>`+stopBtn},
  toggle(id){R.off[id]=!R.off[id];this.show()},
  score(){const pts=this.punkte();for(const id in pts)this.gain[id]=(this.gain[id]||0)+pts[id];this.n++;if(this.n>=this.max)return this.finish();
    const s=P.filter(p=>p.id in this.gain||online(p)).sort((a,b)=>(this.gain[b.id]||0)-(this.gain[a.id]||0));
    A.innerHTML=`<h1>Zwischenstand nach ${this.n} von ${this.max}</h1><div class="board">${s.map(p=>`<div style="color:${p.col}"><span>${esc(p.n)}</span><span>${pts[p.id]?`<small style="color:#4dff91">+${pts[p.id]}</small> `:""}${this.gain[p.id]||0}</span></div>`).join("")}</div>`;
    B.innerHTML=`<button onclick="H.stapel.round()">Nächste Karte ▶</button><button class="dim" onclick="H.stapel.finish()">🏁 Jetzt werten</button>`+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`🗂️ ${esc(l[0][0].n)} gewinnt den Themen-Stapel!`:"Keine Punkte",l,null)}};

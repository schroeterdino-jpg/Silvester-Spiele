// Schaetz mal: Zahl schaetzen, wer am naechsten dran ist, gewinnt
TITLES.schaetz=["📏 Schätz mal","Auf dem Fernseher steht eine Frage. Tippe deine Zahl ins Handy. Am nächsten dran: 100 Punkte, dann 70 und 40. Genau getroffen: 50 extra."];
// Frage|Antwort|Einheit
const SCHAETZ={"🐘 Tiere & Natur":`Wie viele Herzen hat ein Oktopus?|3|Herzen
Wie viele Mägen bzw. Magenkammern hat eine Kuh?|4|Kammern
Wie lange ist eine Elefantenkuh etwa trächtig?|22|Monate
Wie viele Halswirbel hat eine Giraffe?|7|Wirbel
Wie schnell kann ein Gepard ungefähr laufen?|110|km/h
Wie viele Zähne hat ein erwachsener Hund?|42|Zähne
Wie viele Zähne hat eine erwachsene Katze?|30|Zähne
Wie lang kann ein Blauwal ungefähr werden?|30|Meter
Wie schwer ist ein Straußenei ungefähr?|1500|Gramm
Wie viele Augen hat eine Honigbiene?|5|Augen
Wie hoch kann eine Giraffe ungefähr werden?|6|Meter
Bei wie vielen Grad brüten Hühner ihre Eier ungefähr aus?|38|Grad
Wie viele Tage brütet ein Huhn?|21|Tage
Wie viele Flügel hat eine Libelle?|4|Flügel`,
"🌍 Erde & Reisen":`Wie viele Kilometer ist der Äquator lang?|40075|km
Wie hoch ist der Mount Everest?|8849|Meter
Wie hoch ist die Zugspitze?|2962|Meter
Wie hoch ist der Eiffelturm mit Antenne ungefähr?|330|Meter
Wie hoch ist der Berliner Fernsehturm?|368|Meter
Wie hoch ist der Turm des Ulmer Münsters?|162|Meter
Wie viele Bundesländer hat Deutschland?|16|Länder
Wie viele Nachbarländer hat Deutschland?|9|Länder
Wie lang ist der Rhein insgesamt ungefähr?|1230|km
Wie lang ist der Nord-Ostsee-Kanal ungefähr?|99|km
Wie weit ist der Mond im Mittel von der Erde entfernt?|384400|km
Wie viele Staaten hat die USA?|50|Staaten
Wie tief ist der Marianengraben an der tiefsten Stelle ungefähr?|11000|Meter
Wie viele Prozent der Erdoberfläche sind mit Wasser bedeckt?|71|Prozent
Wie hoch ist der Kölner Dom ungefähr?|157|Meter`,
"📜 Geschichte":`In welchem Jahr fiel die Berliner Mauer?|1989|Jahr
In welchem Jahr wurde der Euro als Bargeld eingeführt?|2002|Jahr
In welchem Jahr betrat der erste Mensch den Mond?|1969|Jahr
In welchem Jahr sank die Titanic?|1912|Jahr
In welchem Jahr wurde die Berliner Mauer gebaut?|1961|Jahr
In welchem Jahr kam Kolumbus in Amerika an?|1492|Jahr
In welchem Jahr wurde das Grundgesetz verkündet?|1949|Jahr
In welchem Jahr endete der Zweite Weltkrieg?|1945|Jahr
In welchem Jahr war die Reaktorkatastrophe von Tschernobyl?|1986|Jahr
In welchem Jahr kam das erste iPhone auf den Markt?|2007|Jahr
In welchem Jahr wurde die Gurtpflicht vorn in Westdeutschland eingeführt?|1976|Jahr
In welchem Jahr gab es die große Sturmflut in Hamburg?|1962|Jahr
In welchem Jahr wurden die fünfstelligen Postleitzahlen eingeführt?|1993|Jahr
In welchem Jahr wurde der Eiffelturm fertig?|1889|Jahr
In welchem Jahr baute Carl Benz sein erstes Auto mit Patent?|1886|Jahr`,
"🍕 Essen & Trinken":`Wie viele Kilokalorien hat 1 Gramm Fett ungefähr?|9|kcal
Wie viele Prozent Wasser hat eine Gurke ungefähr?|96|Prozent
Bei wie vielen Grad kocht Wasser auf Meereshöhe?|100|Grad
Wie viele Milliliter hat eine normale Weinflasche?|750|ml
Wie viele Milliliter hat eine Maß Bier?|1000|ml
In welchem Jahr wurde das bayerische Reinheitsgebot erlassen?|1516|Jahr
Wie viele Prozent Fett muss deutsche Butter mindestens haben?|82|Prozent
Wie viel Gramm wiegt ein Hühnerei der Größe M mindestens?|53|Gramm
Wie viele Prozent Fett hat Schlagsahne mindestens?|30|Prozent
Wie viele Milliliter hat ein kleines Schnapsglas meistens?|20|ml`,
"🫀 Mensch & Körper":`Wie viele Knochen hat ein erwachsener Mensch?|206|Knochen
Wie viele Zähne hat ein vollständiges Erwachsenengebiss?|32|Zähne
Wie viele Milchzähne hat ein Kind?|20|Zähne
Wie viele Chromosomen hat eine normale Körperzelle?|46|Chromosomen
Wie viele Liter Blut hat ein Erwachsener ungefähr?|5|Liter
Wie viele Wirbel hat der Hals eines Menschen?|7|Wirbel
Wie viele Rippenpaare hat ein Mensch?|12|Paare
Wie viele Wochen dauert eine Schwangerschaft ungefähr?|40|Wochen
Wie viele Knochen hat eine Hand mit Handgelenk?|27|Knochen
Wie viele Prozent des Körpers eines Erwachsenen sind ungefähr Wasser?|60|Prozent
Wie schwer ist das Gehirn eines Erwachsenen ungefähr?|1400|Gramm`,
"🎬 Film, Musik & Kult":`In welchem Jahr lief die erste Folge von „Wetten, dass..?“|1981|Jahr
In welchem Jahr kam der Film „Titanic“ mit Leonardo DiCaprio in den USA ins Kino?|1997|Jahr
In welchem Jahr startete die Serie „Lindenstraße“?|1985|Jahr
In welchem Jahr sang Nicole „Ein bißchen Frieden“ beim Grand Prix?|1982|Jahr
In welchem Jahr gewann Lena den Eurovision Song Contest?|2010|Jahr
Wie viele Saiten hat eine normale Gitarre?|6|Saiten
Wie viele Tasten hat ein normales Klavier?|88|Tasten
Wie viele Zwerge hat Schneewittchen?|7|Zwerge
Wie viele Harry-Potter-Bücher gibt es in der Hauptreihe?|7|Bücher
In welchem Jahr erschien Michael Jacksons Album „Thriller“?|1982|Jahr
In welchem Jahr lief der erste „Tatort“?|1970|Jahr
In welchem Jahr kam „Der Schuh des Manitu“ ins Kino?|2001|Jahr
Wie viele James-Bond-Darsteller gab es in der offiziellen Filmreihe bis Daniel Craig?|6|Darsteller
In welchem Jahr startete „Wer wird Millionär?“ in Deutschland?|1999|Jahr`,
"🚗 Technik & Alltag":`Wie viele Karten hat ein Skatspiel?|32|Karten
Wie viele Felder hat ein Schachbrett?|64|Felder
Wie viele Augen sind auf einem normalen Würfel zusammen?|21|Augen
Wie schnell ist der Schall in der Luft ungefähr?|343|Meter pro Sekunde
Wie schnell ist das Licht ungefähr?|300000|km pro Sekunde
Wie hoch ist die Richtgeschwindigkeit auf deutschen Autobahnen?|130|km/h
Wie viele Megabyte sind 1 Gigabyte (dezimal)?|1000|MB
Wie viele Sekunden hat ein Tag?|86400|Sekunden
Wie viele Stunden hat ein normales Jahr?|8760|Stunden
Wie lang ist eine Marathonstrecke in Metern?|42195|Meter
Wie viele Zentimeter ist ein DIN-A4-Blatt lang?|29,7|cm
Wie viele Sterne hat die Europaflagge?|12|Sterne
Wie viele Ringe hat das Olympia-Zeichen?|5|Ringe`};
const SKAT=Object.keys(SCHAETZ);
const zahl=v=>{let s=String(v).replace(/\s/g,"");if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(s))s=s.replace(/\./g,"");s=s.replace(",",".");return /^\d+(\.\d+)?$/.test(s)?+s:NaN};
const zeig=(n,e)=>e==="Jahr"?String(n):n.toLocaleString("de-DE")+" "+e;
H.schaetz={opts:[["Alles gemischt",-1],...SKAT.map((k,i)=>[k,i])],
  start(k){let pool=(k<0?SKAT:[SKAT[k]]).flatMap(c=>SCHAETZ[c].split("\n").map(l=>{const[q,a,e]=l.split("|");return{q,a:zahl(a),e,c}}));
    let used=store.get("schaetzQ")||[];let frei=pool.filter(x=>!used.includes(x.q));if(frei.length<10){used=used.filter(q=>!pool.some(x=>x.q===q));frei=pool}
    this.qs=mix(frei).slice(0,10);this.n=0;this.gain={};this.round()},
  round(){clear();const x=this.qs[this.n];R={w:{},open:true};const used=store.get("schaetzQ")||[];used.push(x.q);store.set("schaetzQ",used.slice(-200));
    play({q:x.q,e:x.e,cat:x.c,n:this.n,sec:30});let left=30;
    A.innerHTML=`<p>Frage ${this.n+1} von ${this.qs.length} · ${x.c}</p><h1 style="font-size:7.5vmin;max-width:92%">${esc(x.q)}</h1><h1 id="t" style="font-size:18vmin">30</h1><p id="st">Zahl ins Handy tippen!</p>`;
    B.innerHTML=`<button onclick="H.schaetz.solve()">Auflösen</button>`+stopBtn;
    every(()=>{left--;if($("t"))$("t").textContent=Math.max(0,left);if(left<=5&&left>0)beep(600,.08);if(left<=-2)this.solve()},1000)},
  input(p,m){if(!R.open||p.id in R.w)return;const v=zahl(m.w);if(isNaN(v))return;R.w[p.id]=v;beep(800,.08);const n=Object.keys(R.w).length;if($("st"))$("st").textContent=n+" von "+active().length+" haben getippt";if(active().every(q=>q.id in R.w))later(()=>this.solve(),600)},
  solve(){if(!R.open)return;R.open=false;clear();const x=this.qs[this.n],ab=id=>Math.round(Math.abs(R.w[id]-x.a)*1000)/1000;
    const ids=Object.keys(R.w).filter(id=>byId(id)).sort((a,b)=>ab(a)-ab(b));let platz=0;
    const rows=ids.map((id,i)=>{if(i&&ab(id)!==ab(ids[i-1]))platz=i;const pts=([100,70,40][platz]||0)+(ab(id)===0?50:0);this.gain[id]=(this.gain[id]||0)+pts;const p=byId(id);
      return`<div style="color:${p.col}"><span>${platz===0?"🎯 ":""}${esc(p.n)}</span><span>${zeig(R.w[id],x.e==="Jahr"?"Jahr":"")}</span><span>+${pts*(dbl?2:1)}</span></div>`});
    ph="check";publish();this.n++;
    A.innerHTML=`<p style="font-size:3.4vmin;max-width:92%">${esc(x.q)}</p><h1 style="font-size:11vmin">${zeig(x.a,x.e)}</h1><div class="board" style="max-height:52vmin">${rows.join("")||"<div>Keiner hat getippt</div>"}</div>`;beep(1046,.3,"triangle",.1);
    B.innerHTML=(this.n<this.qs.length?`<button onclick="H.schaetz.round()">Nächste Frage ▶</button><button class="dim" onclick="H.schaetz.finish()">🏁 Jetzt werten</button>`:`<button onclick="H.schaetz.finish()">Punkte ▶</button>`)+stopBtn},
  finish(){ph="play";const l=Object.keys(this.gain).map(id=>[byId(id),this.gain[id]]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);
    result(l.length?`📏 ${esc(l[0][0].n)} schätzt am besten!`:"Keine Punkte",l,null)}};

// Silvester-Rad in der Show: jeder dreht und raet am eigenen Handy
const RP=(c,s)=>s.split(",").map(w=>[c,w]);
const RK=[...RP("Tier","ELEFANT,GIRAFFE,PINGUIN,KROKODIL,SCHMETTERLING,EICHHÖRNCHEN,DELFIN,PAPAGEI,SCHILDKRÖTE,MEERSCHWEINCHEN,KÄNGURU,MARIENKÄFER"),...RP("Essen","PIZZA,PFANNKUCHEN,SCHOKOLADE,ERDBEERE,SPAGHETTI,VANILLEEIS,BANANE,POPCORN,WASSERMELONE,GUMMIBÄRCHEN"),...RP("Silvester","FEUERWERK,RAKETE,GLÜCKSSCHWEIN,KLEEBLATT,MITTERNACHT,KONFETTI,LUFTSCHLANGE,WUNDERKERZE,SCHORNSTEINFEGER,NEUJAHR"),...RP("Spielen","SCHAUKEL,RUTSCHE,FAHRRAD,LUFTBALLON,SANDKASTEN,SCHNEEMANN,TEDDYBÄR,PUZZLE"),...RP("Märchen","PRINZESSIN,DRACHE,ZAUBERER,ROTKÄPPCHEN,SCHNEEWITTCHEN,EINHORN")];
const RE=[...RP("Sprichwort","ENDE GUT ALLES GUT,ÜBUNG MACHT DEN MEISTER,MORGENSTUND HAT GOLD IM MUND,AUS DEN AUGEN AUS DEM SINN,WER ZUERST KOMMT MAHLT ZUERST,DER APFEL FÄLLT NICHT WEIT VOM STAMM,LÜGEN HABEN KURZE BEINE,ALLER ANFANG IST SCHWER,OHNE FLEISS KEIN PREIS,STILLE WASSER SIND TIEF"),...RP("Silvester","EIN GUTES NEUES JAHR,GUTE VORSÄTZE,BLEIGIESSEN UM MITTERNACHT,RAKETEN AM HIMMEL,RUTSCH GUT REIN,DINNER FOR ONE,FONDUE MIT DER FAMILIE"),...RP("Stadt","HAMBURG,SCHWARZENBEK,AMSTERDAM,BARCELONA,ISTANBUL,KOPENHAGEN,WARSCHAU"),...RP("Alltag","KAFFEEMASCHINE,FERNBEDIENUNG,WASCHMASCHINE,FEIERABEND,WOCHENENDE,SPÄTSCHICHT,GEHALTSERHÖHUNG,PARKPLATZSUCHE,URLAUBSREIF")];
const RW=[300,500,"BANKROTT",400,600,250,"AUSSETZEN",800,350,450,"EXTRA",1000,300,550,"BANKROTT",700,400,500,250,2000,350,600,450,900];

TITLES.rad=["🎡 Silvester-Rad","Dreh das Rad, rate Buchstaben und löse das Wort. Vokale kosten 300. Alles auf deinem Handy!"];
const RV="AEIOUÄÖÜ",RC="BCDFGHJKLMNPQRSTVWXYZ",RCN={start:2,round:2,spin:4,bankrott:3,aus:2,extra:2,hit:5,miss:3,vowel:2,solve:2,right:2,wrong:2,winner:1};
let radUsed=[],radAudio;
function rsay(f){try{if(radAudio)radAudio.pause();radAudio=new Audio("rad/"+f+".mp3");radAudio.play().catch(()=>{})}catch(e){}}
const rk=k=>rsay(k+Math.floor(Math.random()*RCN[k]));
H.rad={opts:[["Los, für Kinder (leicht)",0],["Los, für Erwachsene",1]],
  start(lvl){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    this.lvl=lvl;this.ids=on.map(p=>p.id);this.n=0;this.t=0;this.bank={};rk("start");this.round()},
  who(){return byId(this.ids[this.t])},
  round(){clear();const L=this.lvl?RE:RK;let f=L.filter(x=>!radUsed.includes(x[1]));if(!f.length){radUsed=[];f=L}const[cat,word]=f[Math.floor(Math.random()*f.length)];radUsed.push(word);
    R={cat,word,got:new Set(),pot:{},extra:{},val:0,rot:0,msg:""};this.turn()},
  next(){let i=0;do{this.t=(this.t+1)%this.ids.length}while(++i<this.ids.length&&!(this.who()&&online(this.who())));this.turn()},
  turn(msg){clear();const p=this.who();if(!p)return this.next();R.msg=msg||`${p.n}: Dreh das Rad!`;this.ask("turn",40,()=>this.lose("Zeit um!"))},
  ask(stage,sec,late){R.stage=stage;const p=this.who(),pot=R.pot[p.id]||0;
    play({stage,who:p.id,name:p.n,msg:R.msg,cat:R.cat,pot,used:[...R.got].join(""),vow:pot>=300&&[...RV].some(c=>!R.got.has(c))});this.draw();
    if(sec){let s=sec;every(()=>{s--;if($("rt"))$("rt").textContent=s;if(s<=0){clear();late()}},1000)}},
  input(p,m){if(p.id!==this.ids[this.t])return;
    if(R.stage==="turn"){if(m.a==="spin")this.spin();else if(m.a==="buy"&&(R.pot[p.id]||0)>=300){R.msg=`${p.n} kauft einen Vokal.`;rk("vowel");this.ask("vowel",30,()=>this.lose("Zeit um!"))}
      else if(m.a==="solve"){R.msg=`${p.n} will lösen!`;rk("solve");this.ask("solve",60,()=>this.lose("Zeit um!"))}}
    else if((R.stage==="letter"||R.stage==="vowel")&&typeof m.c==="string")this.pick(m.c);
    else if(R.stage==="solve"&&typeof m.w==="string"){if(norm(m.w)===norm(R.word))this.win();else this.lose(`„${m.w.slice(0,40)}“ ist leider falsch.`,"wrong")}},
  spin(){clear();const i=Math.floor(Math.random()*RW.length),v=RW[i],from=R.rot;R.rot+=1440+((360-(i*15+7.5)-R.rot%360)+720)%360;R.stage="spin";rk("spin");
    play({stage:"wait",who:this.who().id,name:this.who().n,msg:"Das Rad dreht sich …"});this.draw(from);
    for(let k=0,at=0;k<34&&at<3.6;k++){at+=.03+k*k*.00024;beep(900,.04,"square",.06,at)}
    later(()=>{const p=this.who();if(!p)return this.next();
      if(v==="BANKROTT"){R.pot[p.id]=0;rk("bankrott");return this.lose(`BANKROTT! ${p.n} verliert das Rundengeld.`,null)}
      if(v==="AUSSETZEN"){rk("aus");return this.lose("AUSSETZEN!",null)}
      if(v==="EXTRA"){R.extra[p.id]=(R.extra[p.id]||0)+1;rk("extra");return this.turn(`${p.n} hat einen Extra-Dreh! Nochmal drehen.`)}
      R.val=v;R.msg=`${v}! ${p.n}, wähle einen Mitlaut.`;this.ask("letter",30,()=>this.lose("Zeit um!"))},4400)},
  pick(c){const vow=R.stage==="vowel",p=this.who();if(c.length!==1||!(vow?RV:RC).includes(c)||R.got.has(c))return;clear();
    if(vow)R.pot[p.id]-=300;R.got.add(c);const k=[...R.word].filter(x=>x===c).length;
    if(!k)return this.lose(`Kein ${c} dabei.`,"miss");
    if(!vow)R.pot[p.id]=(R.pot[p.id]||0)+R.val*k;rk("hit");beep(1318,.4,"sine",.2);
    if([...R.word].every(x=>x===" "||R.got.has(x)))return this.win();
    this.turn(`${k} × ${c}! ${p.n} darf weitermachen.`)},
  lose(why,k){clear();const p=this.who();if(k)rk(k);beep(130,.6,"sawtooth",.15);
    R.stage="pause";if(p&&R.extra[p.id]){R.extra[p.id]--;return this.turn(why+" Extra-Dreh eingelöst, du bleibst dran!")}
    R.msg=why;play({stage:"wait",who:"",name:"",msg:why});this.draw();later(()=>this.next(),2500)},
  win(){clear();const p=this.who(),sum=Math.max(R.pot[p.id]||0,500);this.bank[p.id]=(this.bank[p.id]||0)+sum;[...R.word].forEach(c=>R.got.add(c));R.stage="won";R.msg=`🏆 ${p.n} löst und sichert ${sum}!`;
    rk("right");play({stage:"wait",who:"",name:"",msg:R.msg});this.draw();this.n++;
    later(()=>{if(this.n<2){this.t=(this.t+1)%this.ids.length;B.innerHTML=`<button onclick="H.rad.round()">Weiter ▶</button>`+stopBtn}else B.innerHTML=`<button onclick="H.rad.finish()">Punkte ▶</button>`},1500)},
  finish(){const l=Object.keys(this.bank).map(id=>[byId(id),Math.round(this.bank[id]/10)]).filter(x=>x[0]).sort((a,b)=>b[1]-a[1]);rk("winner");
    result(l.length?`🎡 ${esc(l[0][0].n)} gewinnt das Rad!`:"Ende",l,null)},
  lines(){const out=[""];for(const w of R.word.split(" ")){const l=out[out.length-1];if(!l)out[out.length-1]=w;else if(l.length+1+w.length<=14)out[out.length-1]=l+" "+w;else out.push(w)}return out},
  wheel(){const pt=(a,r)=>[200+r*Math.sin(a*Math.PI/180),200-r*Math.cos(a*Math.PI/180)].map(x=>x.toFixed(1)).join(" ");
    return RW.map((v,i)=>{const a=i*15,f=v==="BANKROTT"?"#111":v==="AUSSETZEN"?"#fff":v==="EXTRA"?"#00b36b":v===2000?"#ffd700":COL[i%6],c=v==="BANKROTT"||v==="EXTRA"?"#fff":"#160b3d";
      return`<path d="M200 200L${pt(a,196)}A196 196 0 0 1 ${pt(a+15,196)}Z" fill="${f}" stroke="#fff" stroke-width="1.5"/><text transform="rotate(${a+7.5-90} 200 200)" x="388" y="205" text-anchor="end" font-size="${typeof v==="string"?13:19}" font-weight="900" fill="${c}">${v}</text>`}).join("")},
  draw(from){const p=this.who();
    const tiles=this.lines().map(l=>`<div style="display:flex;gap:.6vmin;justify-content:center">${[...l].map(c=>c===" "?`<span style="width:3vmin"></span>`:`<span style="display:flex;align-items:center;justify-content:center;width:6vmin;height:8vmin;border-radius:1vmin;font-weight:900;font-size:5.5vmin;color:#0b1650;background:${R.got.has(c)?"#fff":"#1fae7a"};box-shadow:0 0 1.5vmin #5cffe1">${R.got.has(c)?c:""}</span>`).join("")}</div>`).join("");
    A.innerHTML=`<p style="font-size:3.5vmin">Runde ${this.n+(R.stage==="won"?0:1)} von 2 · <b style="color:#ffe14d">${esc(R.cat)}</b></p><div style="display:flex;flex-direction:column;gap:.8vmin">${tiles}</div>
     <div style="display:flex;gap:4vmin;align-items:center;justify-content:center;width:100%"><div style="position:relative;height:44vmin;width:44vmin"><svg viewBox="0 0 400 400" style="width:100%;height:100%"><g id="rw" style="transform-origin:200px 200px;transform:rotate(${from==null?R.rot:from}deg)">${this.wheel()}<circle cx="200" cy="200" r="30" fill="#ffd447" stroke="#fff" stroke-width="5"/></g></svg><div style="position:absolute;top:-2.5vmin;left:50%;transform:translateX(-50%);font-size:6vmin;color:#fff;text-shadow:0 0 1vmin #000">▼</div></div>
     <div style="max-width:55%"><p style="font-size:5vmin;font-weight:900">${esc(R.msg)}</p><p style="font-size:3vmin;color:#9d8fd6">Gewählt: ${[...R.got].join(" ")||"–"}</p>${["turn","letter","vowel","solve"].includes(R.stage)?`<p>noch <span id="rt">…</span> s</p>`:""}
     <div>${this.ids.map(id=>byId(id)).filter(Boolean).map(q=>`<span class="chip" style="color:${q.col};font-size:3vmin;${q===p?"background:#ffffff26":""}">${esc(q.n)} ${R.pot[q.id]||0}${this.bank[q.id]?" 🏦"+this.bank[q.id]:""}</span>`).join("")}</div></div></div>`;
    if(from!=null){const g=$("rw");g.getBoundingClientRect();g.style.transition="transform 4s cubic-bezier(.12,.7,.15,1)";g.style.transform=`rotate(${R.rot}deg)`}}};

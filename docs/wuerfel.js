// "Wuerfelkoenig" - Wuerfelspiel mit 5 Wuerfeln fuer 2 bis 6 Spieler
TITLES.koenig=["👑 Würfelkönig","5 Würfel, bis zu 3 Würfe. Halte die guten fest und trag dein Ergebnis in ein freies Feld ein. Meiste Punkte gewinnt!"];
(function(){
const st=document.createElement("style");st.textContent=`.wk{display:flex;gap:7vmin;justify-content:center;perspective:120vmin;--s:11.5vmin}
.wkd{width:var(--s);height:var(--s);transform-style:preserve-3d;transform:rotateX(-16deg) rotateY(-14deg)}
.wkc{width:100%;height:100%;position:relative;transform-style:preserve-3d;transition:transform 1.1s cubic-bezier(.2,.8,.25,1)}
.wkf{position:absolute;inset:0;border-radius:18%;background:radial-gradient(circle at 30% 25%,#fff,#e4dcff 75%,#bfb0f0);box-shadow:inset 0 0 1.4vmin #7a63c9;display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);padding:11%}
.wkf b{width:72%;height:72%;margin:auto;border-radius:50%;background:radial-gradient(circle at 35% 30%,#5b3fb5,#12052e)}
.held .wkf{background:radial-gradient(circle at 30% 25%,#fff8c2,#ffd23c 70%,#e89a00);box-shadow:inset 0 0 1.4vmin #9a5b00,0 0 3vmin #ffd23c}
.wkt{border-collapse:separate;border-spacing:.35vmin;font-size:2.25vmin;font-weight:800;min-width:70%}
.wkt td,.wkt th{background:#ffffff12;border-radius:1vmin;padding:0 1.6vmin;line-height:1.2;white-space:nowrap}
.wkt td:first-child{text-align:left;color:#cfc4ff}.wkt tr.z td{background:#6a4fd033}.wkt .on{background:#ffd23c33;box-shadow:0 0 1.2vmin #ffd23c88}`;document.head.appendChild(st)})();
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const FACE=[[1,""],[6,"rotateY(180deg)"],[3,"rotateY(90deg)"],[4,"rotateY(-90deg)"],[2,"rotateX(90deg)"],[5,"rotateX(-90deg)"]];
const TURN={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]};
const sum=a=>a.reduce((x,y)=>x+y,0),cnt=d=>[1,2,3,4,5,6].map(v=>d.filter(x=>x===v).length);
const run=(d,n)=>{let r=0;return cnt(d).some(c=>(r=c?r+1:0)>=n)};
const CAT=[...["Einser","Zweier","Dreier","Vierer","Fünfer","Sechser"].map((n,i)=>[n,d=>cnt(d)[i]*(i+1)]),
  ["Dreierpasch",d=>Math.max(...cnt(d))>=3?sum(d):0],["Viererpasch",d=>Math.max(...cnt(d))>=4?sum(d):0],
  ["Full House",d=>{const c=cnt(d);return c.includes(3)&&c.includes(2)||c.includes(5)?25:0}],
  ["Kleine Straße",d=>run(d,4)?30:0],["Große Straße",d=>run(d,5)?40:0],["👑 Knüller",d=>Math.max(...cnt(d))===5?50:0],["Chance",d=>sum(d)]];
H.koenig={opts:[["Los, kurz (7 Runden)",0],["Los, komplett (13 Runden)",1]],
  start(full){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    R={full,cats:full?CAT.map((_,i)=>i):[5,6,8,9,10,11,12],pl:on.slice(0,6).map(p=>({id:p.id,name:p.n,col:p.col,s:{}})),t:0,rot:[[0,0],[0,0],[0,0],[0,0],[0,0]],msg:on.length>6?"Nur die ersten 6 spielen mit.":""};this.turn()},
  who(){return R.pl[R.t]},
  upper(q){return sum([0,1,2,3,4,5].map(i=>q.s[i]||0))},
  bonus(q){return R.full&&this.upper(q)>=63?35:0},
  total(q){return sum(Object.values(q.s))+this.bonus(q)},
  turn(){clear();R.d=[1,2,3,4,5];R.held=[false,false,false,false,false];R.left=3;this.send("roll")},
  send(stage){clear();R.stage=stage;const q=this.who();
    const opts=R.left<3?R.cats.filter(i=>q.s[i]==null).map(i=>[i,CAT[i][0],CAT[i][1](R.d)]):[];
    play({stage,who:q.id,name:q.name,col:q.col,d:R.d,held:R.held,left:R.left,opts});
    B.innerHTML=stopBtn+`<button class="dim" onclick="H.koenig.finish()">🏁 Jetzt werten</button>`;this.draw();
    let s=60;every(()=>{if(--s<=0){clear();if(R.left===3)this.roll();else{const o=R.cats.filter(i=>q.s[i]==null).sort((a,b)=>CAT[b][1](R.d)-CAT[a][1](R.d));this.write(o[0])}}},1000)},
  roll(){if(R.left<1||R.stage!=="roll")return;clear();R.stage="rolling";R.left--;R.msg="";const spin=[];
    R.d=R.d.map((v,i)=>{if(R.held[i])return v;spin.push(i);return 1+Math.floor(Math.random()*6)});
    play({stage:"rolling",who:this.who().id,name:this.who().name,col:this.who().col,d:R.d,held:R.held,left:R.left,opts:[]});
    const from=R.rot.map(x=>[...x]);for(const i of spin){const t=TURN[R.d[i]],k=Math.ceil(Math.max(R.rot[i][0],R.rot[i][1])/360)+2;R.rot[i]=[k*360+t[0],k*360+t[1]]}
    this.draw(from);for(let k=0;k<12;k++)beep(120+Math.random()*500,.05,"square",.07,k*.08);
    later(()=>{if(Math.max(...cnt(R.d))===5){R.msg="👑 KNÜLLER! 👑";[523,659,784,1046,1318].forEach((f,i)=>beep(f,.3,"square",.12,i*.12))}this.send("roll")},1250)},
  write(i){const q=this.who();if(!q||q.s[i]!=null||!R.cats.includes(i)||R.left===3)return;clear();q.s[i]=CAT[i][1](R.d);R.stage="written";
    R.msg=`${q.name}: ${CAT[i][0]} – ${q.s[i]} Punkte`;beep(q.s[i]?880:160,.35,"triangle",.14);play({stage:"written",who:"",name:q.name,col:q.col,msg:R.msg});this.draw();
    later(()=>{if(R.pl.every(p=>R.cats.every(c=>p.s[c]!=null)))return this.finish();
      let n=0;do{R.t=(R.t+1)%R.pl.length}while(R.cats.every(c=>this.who().s[c]!=null)&&++n<9);R.msg="";this.turn()},2200)},
  input(p,m){if(p.id!==this.who().id||R.stage!=="roll")return;
    if(m.a==="roll"){if(Array.isArray(m.held)&&R.left<3)R.held=R.d.map((_,i)=>!!m.held[i]);if(R.held.every(x=>x))return;this.roll()}
    else if(m.a==="hold"&&Array.isArray(m.held)&&R.left<3){R.held=R.d.map((_,i)=>!!m.held[i]);this.draw()}
    else if(m.a==="write")this.write(m.i|0)},
  finish(){if(ph!=="play")return;const l=[...R.pl].sort((a,b)=>this.total(b)-this.total(a)),list=l.map(q=>byId(q.id)).filter(Boolean);
    placed(list,l.length?`ist Würfelkönig mit ${this.total(l[0])} Punkten!`:"")},
  draw(from){const q=this.who();
    const die=(i)=>{const r=(from||R.rot)[i];return`<div class="wkd ${R.held[i]?"held":""}"><div class="wkc" style="transform:rotateX(${r[0]}deg) rotateY(${r[1]}deg)">${FACE.map(([v,t])=>`<div class="wkf" style="transform:${t} translateZ(calc(var(--s) / 2))">${[0,1,2,3,4,5,6,7,8].map(k=>PIPS[v].includes(k)?"<b></b>":"<i></i>").join("")}</div>`).join("")}</div></div>`};
    const row=(label,f,cls)=>`<tr class="${cls||""}"><td>${label}</td>${R.pl.map(p=>`<td class="${p===q?"on":""}" style="color:${p.col}">${f(p)}</td>`).join("")}</tr>`;
    const PT={8:"25",9:"30",10:"40",11:"50"},line=c=>row(CAT[c][0]+(PT[c]?` <small style="opacity:.6">${PT[c]} Punkte</small>`:""),p=>p.s[c]??"·");
    A.innerHTML=`<div style="font-size:3.6vmin;font-weight:900"><span style="color:${q.col}">${esc(q.name)}</span> · ${R.msg?esc(R.msg):R.left?`noch ${R.left} ${R.left===1?"Wurf":"Würfe"}`:"Feld wählen"}</div>
      <div class="wk" style="padding:1vmin">${[0,1,2,3,4].map(die).join("")}</div>
      <table class="wkt"><tr><th></th>${R.pl.map(p=>`<th style="color:${p.col}">${esc(p.name)}</th>`).join("")}</tr>${R.full?[0,1,2,3,4,5].map(c=>line(c)).join("")+row("gesamt",p=>this.upper(p),"z")+row("Bonus bei 63 oder mehr (+35)",p=>this.upper(p)>=63?35:"–","z")+row("gesamt oberer Teil",p=>this.upper(p)+this.bonus(p),"z")+[6,7,8,9,10,11,12].map(c=>line(c)).join("")+row("gesamt unterer Teil",p=>this.total(p)-this.upper(p)-this.bonus(p),"z"):R.cats.map(c=>line(c)).join("")}${row("<b style='color:#ffe14d'>Ergebnis</b>",p=>this.total(p),"z")}</table>`;
    if(from){const els=A.querySelectorAll(".wkc");if(els[0])els[0].getBoundingClientRect();els.forEach((e,i)=>e.style.transform=`rotateX(${R.rot[i][0]}deg) rotateY(${R.rot[i][1]}deg)`)}}};

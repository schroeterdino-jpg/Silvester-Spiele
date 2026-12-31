// "Rauswurf!" - eigenes Wuerfel-Laufspiel fuer bis zu 6 Spieler auf rundem Brett
TITLES.ludo=["🎲 Rauswurf!","Mit einer 6 kommst du raus. Wer auf eine fremde Figur zieht, wirft sie raus. Wer zuerst alle Figuren im Ziel hat, gewinnt."];
const LC=["#ff3cac","#35d6ff","#ffe14d","#4dff91","#ff8a3c","#b98cff"],LN=48;
H.ludo={opts:[["Los, kurz (2 Figuren)",2],["Los, normal (4 Figuren)",4]],start(n){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    const l=on.slice(0,6),seats={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]}[l.length];
    R={n:n||4,pl:l.map((p,i)=>({id:p.id,name:p.n,seat:seats[i],fig:Array(n||4).fill(-1)})),t:0,die:0,msg:on.length>6?"Nur die ersten 6 spielen mit.":"Los geht's!",tries:0};this.turn(true)},
  abs(q,p){return(q.seat*8+p)%LN},
  who(){return R.pl[R.t]},
  turn(fresh){clear();const q=this.who();if(fresh)R.tries=q.fig.some(p=>p>=0&&p<LN)?1:3;R.die=fresh?0:R.die;this.send("roll",[]);this.later30(()=>this.roll())},
  later30(f){let s=30;every(()=>{s--;if($("lt"))$("lt").textContent=s;if(s<=0){clear();f()}},1000)},
  send(stage,opts){R.stage=stage;R.opts=opts;const q=this.who();play({stage,who:q.id,name:q.name,col:LC[q.seat],die:R.die,opts:opts.map(o=>({i:o.i,t:o.t})),msg:R.msg});
    B.innerHTML=stopBtn+`<button class="dim" onclick="H.ludo.finish()">🏁 Jetzt werten</button>`;this.draw()},
  moves(q,d){const res=[],end=LN+R.n-1,mine=new Set(q.fig.filter(p=>p>=0));
    q.fig.forEach((p,i)=>{let to;if(p<0){if(d!==6||res.some(o=>o.from<0))return;to=0}else to=p+d;if(to>end||mine.has(to))return;
      let hit=null;if(to<LN){const a=this.abs(q,to);for(const o of R.pl)if(o!==q)o.fig.forEach((x,j)=>{if(x>=0&&x<LN&&this.abs(o,x)===a)hit={o,j}})}
      const t=(p<0?`Figur ${i+1}: raus aufs Startfeld`:to>=LN?`Figur ${i+1}: ins Ziel`:`Figur ${i+1}: ${d} vor`)+(hit?` · wirft ${hit.o.name} raus!`:"");res.push({i,from:p,to,hit,t})});
    // Pflicht: mit 6 rauskommen, danach das Startfeld raeumen
    if(q.fig.some(p=>p<0)){const out=res.filter(o=>o.from<0);if(out.length)return out;const clearStart=res.filter(o=>o.from===0);if(clearStart.length)return clearStart}
    return res},
  roll(){if(R.stage!=="roll")return;clear();const q=this.who(),d=1+Math.floor(Math.random()*6);R.die=d;R.stage="rolling";let k=0;beep(300,.05);
    every(()=>{k++;this.draw(1+Math.floor(Math.random()*6));beep(300+k*40,.05);if(k<8)return;clear();this.draw();
      const m=this.moves(q,d);
      if(!m.length){if(--R.tries>0&&d!==6){R.msg=`${q.name} hat eine ${d}. Noch ${R.tries} mal würfeln.`;this.turn()}else{R.msg=`${q.name} hat eine ${d} und kann nicht ziehen.`;this.draw();later(()=>d===6?this.turn(true):this.next(),1500)}return}
      if(m.length===1){R.msg=`${q.name} hat eine ${d}.`;this.send("move",[]);later(()=>this.move(m[0]),700)}
      else{R.msg=`${q.name} hat eine ${d}. Welche Figur?`;this.send("pick",m);this.later30(()=>this.move(m[0]))}},90)},
  move(o){clear();const q=this.who();R.stage="move";const step=()=>{const p=q.fig[o.i];
      if(p===o.to){if(o.hit){o.hit.o.fig[o.hit.j]=-1;R.msg=`💥 ${q.name} wirft ${o.hit.o.name} raus!`;beep(120,.7,"sawtooth",.2);if(navigator.vibrate)navigator.vibrate(200)}
        this.draw();if(q.fig.every(x=>x>=LN))return later(()=>this.finish(),1200);
        return later(()=>R.die===6?(R.msg=`${q.name} hat eine 6 und darf nochmal!`,this.turn(true)):this.next(),o.hit?1800:700)}
      q.fig[o.i]=p<0?0:p+1;beep(500+q.fig[o.i]*8,.06,"triangle");this.draw();later(step,190)};step()},
  next(){do{R.t=(R.t+1)%R.pl.length}while(!byId(this.who().id)&&R.pl.some(q=>byId(q.id)));R.msg="";this.turn(true)},
  finish(){if(ph!=="play")return;const val=q=>q.fig.reduce((s,p)=>s+p+1+(p>=LN?20:0),0);
    const l=[...R.pl].sort((a,b)=>val(b)-val(a)).map(q=>byId(q.id)).filter(Boolean);placed(l,"gewinnt Rauswurf!")},
  input(p,m){if(p.id!==this.who().id)return;if(m.roll)this.roll();else if(R.stage==="pick"&&typeof m.fig==="number"){const o=R.opts.find(x=>x.i===m.fig);if(o)this.move(o)}},
  draw(spin){const q=this.who(),d=spin||R.die;
    const pt=(k,r)=>{const a=(-90+k*7.5)*Math.PI/180;return[500+r*Math.cos(a),500+r*Math.sin(a)]};
    const dot=(xy,r,fill,stroke,sw)=>`<circle cx="${xy[0]}" cy="${xy[1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw||4}"/>`;
    let s=dot([500,500],490,"#140a3a","#4a2f9e",8);
    for(let k=0;k<LN;k++){const o=R.pl.find(x=>x.seat*8===k);s+=dot(pt(k,360),21,o?LC[o.seat]:"#2c1f66","#cfc4ff",3)}
    const home=(x,j)=>pt(x.seat*8+(j-(R.n-1)/2)*.95,450),goal=(x,j)=>pt(x.seat*8-1,305-j*55);
    for(const x of R.pl){for(let j=0;j<R.n;j++)s+=dot(home(x,j),22,"#0b0624",LC[x.seat])+dot(goal(x,j),22,"#0b0624",LC[x.seat])}
    for(const x of R.pl)x.fig.forEach((p,j)=>{const xy=p<0?home(x,j):p>=LN?goal(x,p-LN):pt(this.abs(x,p),360),turn=x===q&&R.stage==="pick"&&R.opts.some(o=>o.i===j);
      s+=dot(xy,turn?27:23,LC[x.seat],turn?"#fff":"#000",turn?8:4)+`<text x="${xy[0]}" y="${xy[1]+10}" text-anchor="middle" font-size="28" font-weight="900" fill="#10062e">${j+1}</text>`});
    const pips={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
    const die=`<svg viewBox="0 0 90 90" style="width:22vmin;height:22vmin"><rect x="3" y="3" width="84" height="84" rx="18" fill="#fff" stroke="${LC[q.seat]}" stroke-width="6"/>${(pips[d]||[]).map(i=>`<circle cx="${23+i%3*22}" cy="${23+Math.floor(i/3)*22}" r="8" fill="#10062e"/>`).join("")}</svg>`;
    A.innerHTML=`<div style="display:flex;gap:3vmin;align-items:center;height:100%;width:100%;justify-content:center"><svg viewBox="0 0 1000 1000" style="height:100%;max-width:65vw">${s}</svg>
      <div style="width:30vw;display:flex;flex-direction:column;align-items:center;gap:1.5vmin"><div style="font-size:6vmin;font-weight:900;color:${LC[q.seat]}">${esc(q.name)}</div>${die}<div>${esc(R.msg)}</div>${R.stage==="roll"||R.stage==="pick"?`<div style="font-size:3vmin">noch <span id="lt">30</span> s</div>`:""}
      <div>${R.pl.map(x=>`<span class="chip" style="color:${LC[x.seat]};font-size:3vmin">${esc(x.name)} ${x.fig.filter(p=>p>=LN).length}/${R.n}</span>`).join("")}</div></div></div>`}};

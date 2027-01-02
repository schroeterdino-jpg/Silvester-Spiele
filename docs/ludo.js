// "Rauswurf!" - eigenes Wuerfel-Laufspiel fuer bis zu 6 Spieler auf rundem Brett
TITLES.ludo=["🎲 Rauswurf!","Mit einer 6 kommst du raus. Wer auf eine fremde Figur zieht, wirft sie raus. Wer zuerst alle Figuren im Ziel hat, gewinnt."];
const LC=["#e5233b","#1469e0","#e9a800","#12994a","#e8711a","#8e44d6"],LT=["#ff5a6e","#5aa8ff","#ffc933","#45d986","#ff9d4d","#c08bff"],LN=48;
H.ludo={opts:[["Los, kurz (2 Figuren)",2],["Los, normal (4 Figuren)",4]],start(n){const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    const l=on.slice(0,6),seats={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]}[l.length];
    R={n:n||4,pl:l.map((p,i)=>({id:p.id,name:p.n,seat:seats[i],fig:Array(n||4).fill(-1)})),t:0,die:0,msg:on.length>6?"Nur die ersten 6 spielen mit.":"Los geht's!",tries:0};this.turn(true)},
  abs(q,p){return(q.seat*8+p)%LN},
  who(){return R.pl[R.t]},
  turn(fresh){clear();const q=this.who();if(fresh)R.tries=q.fig.some(p=>p>=0&&p<LN)?1:3;R.die=fresh?0:R.die;this.send("roll",[]);this.later30(()=>this.roll())},
  later30(f){let s=30;every(()=>{s--;if($("lt"))$("lt").textContent=s;if(s<=0){clear();f()}},1000)},
  send(stage,opts){R.stage=stage;R.opts=opts;const q=this.who();play({stage,who:q.id,name:q.name,col:LT[q.seat],die:R.die,opts:opts.map(o=>({i:o.i,t:o.t})),msg:R.msg});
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
    // Stern mit 6 Armen: je Spieler ein Haus, ein Startfeld und ein Zielweg zur Mitte
    const U=102,CX=670,CY=550;
    const pt=(a,al,off)=>{const t=(-90+a*60)*Math.PI/180,u=Math.cos(t),v=Math.sin(t);return[CX+U*(al*u-(off||0)*v),CY+U*(al*v+(off||0)*u)]};
    const ring=[],L=[2.73,3.73,4.73];
    for(let a=0;a<6;a++){ring.push(pt(a,1.732,-1));for(const l of L)ring.push(pt(a,l,-1));ring.push(pt(a,4.73,0));for(const l of[4.73,3.73,2.73])ring.push(pt(a,l,1))}
    const at=k=>ring[(k+5)%LN];
    const dot=(xy,r,fill,stroke,sw)=>`<circle cx="${xy[0]}" cy="${xy[1]}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw==null?5:sw}"/>`;
    const house=s=>pt(s+.5,s===1||s===4?5.6:4.65);
    const slot=(s,j)=>{const h=house(s),o=R.n===2?[[-36,0],[36,0]]:[[-36,-36],[36,-36],[-36,36],[36,36]];return[h[0]+o[j][0],h[1]+o[j][1]]};
    const goal=(s,j)=>pt(s,[3.73,2.8,1.9,1.05][j]);
    let s=`<rect width="1340" height="1100" rx="40" fill="#f6ecd4"/><polyline points="${ring.concat([ring[0]]).map(x=>x.join(",")).join(" ")}" fill="none" stroke="#3a2a1a" stroke-width="8"/>`;
    for(let k=0;k<LN;k++){const c=at(k);if(k%8){s+=dot(c,39,"#fff","#3a2a1a");continue}
      const n=at((k+1)%LN),w=Math.atan2(n[1]-c[1],n[0]-c[0])*180/Math.PI;
      s+=dot(c,39,LC[k/8],"#3a2a1a")+`<path transform="translate(${c[0]},${c[1]}) rotate(${w})" d="M-20 -8H2V-20L24 0L2 20V8H-20Z" fill="#fff"/>`}
    for(let a=0;a<6;a++){for(let j=0;j<R.n;j++)s+=dot(goal(a,j),33,LC[a]+"55",LC[a],7);
      const x=R.pl.find(p=>p.seat===a),h=house(a);
      s+=`<g opacity="${x?1:.3}">`+dot(h,92,LC[a],"#fff");for(let j=0;j<R.n;j++)s+=dot(slot(a,j),31,"#ffffff55","#fff",4);s+="</g>";
      if(x)s+=`<text x="${h[0]}" y="${h[1]>CY-50?h[1]+128:h[1]-104}" text-anchor="middle" font-size="36" font-weight="900" fill="${LC[a]}">${esc(x.name)}</text>`}
    s+=`<text x="${CX}" y="${CY+12}" text-anchor="middle" font-size="34" font-weight="900" fill="#3a2a1a">ZIEL</text>`;
    for(const x of R.pl)x.fig.forEach((p,j)=>{const xy=p<0?slot(x.seat,j):p>=LN?goal(x.seat,p-LN):at(this.abs(x,p)),turn=x===q&&R.stage==="pick"&&R.opts.some(o=>o.i===j);
      s+=(turn?dot(xy,44,"none","#10062e",10)+dot(xy,44,"none","#ffe14d",5):"")+dot(xy,turn?36:34,LC[x.seat],"#fff",7)+`<text x="${xy[0]}" y="${xy[1]+13}" text-anchor="middle" font-size="36" font-weight="900" fill="#fff">${j+1}</text>`});
    const pips={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
    const die=`<svg viewBox="0 0 90 90" style="width:20vmin;height:20vmin"><rect x="3" y="3" width="84" height="84" rx="18" fill="#fff" stroke="${LC[q.seat]}" stroke-width="6"/>${(pips[d]||[]).map(i=>`<circle cx="${23+i%3*22}" cy="${23+Math.floor(i/3)*22}" r="8" fill="#10062e"/>`).join("")}</svg>`;
    A.innerHTML=`<div class="voll" style="display:flex;gap:2vmin;align-items:center;height:100%;width:100%;justify-content:center"><svg viewBox="0 0 1340 1100" style="height:100%;max-width:70vw;min-height:0">${s}</svg>
      <div style="width:26vw;display:flex;flex-direction:column;align-items:center;gap:1.5vmin"><div style="font-size:6vmin;font-weight:900;color:${LT[q.seat]}">${esc(q.name)}</div>${die}<div>${esc(R.msg)}</div>${R.stage==="roll"||R.stage==="pick"?`<div style="font-size:3vmin">noch <span id="lt">30</span> s</div>`:""}
      <div>${R.pl.map(x=>`<span class="chip" style="color:${LT[x.seat]};font-size:3vmin">${esc(x.name)} ${x.fig.filter(p=>p>=LN).length}/${R.n}</span>`).join("")}</div></div></div>`}};

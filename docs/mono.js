// "Straßen-König" - Grundstücks-Brettspiel für 2 bis 8 Spieler
TITLES.mono=["🏘️ Straßen-König","Würfeln, Straßen kaufen, Häuser bauen und Miete kassieren. Gekauft und gehandelt wird auf dem Handy. Wer nicht pleite geht, gewinnt!"];
(function(){const st=document.createElement("style");st.textContent=`.mo{display:flex;gap:1.5vmin;width:100%;height:100%;align-items:center;justify-content:center}.mo>svg{height:100%;max-width:68vw;min-height:0}
.mop{width:28vw;display:flex;flex-direction:column;gap:.8vmin}.mop div{display:flex;justify-content:space-between;align-items:center;background:#ffffff14;border-radius:1.5vmin;padding:.4vmin 1.4vmin;font-weight:800;font-size:3.2vmin;border:.4vmin solid transparent}.mop .on{border-color:#ffe14d;background:#ffffff26}.mop small{font-size:2vmin;opacity:.8}`;document.head.appendChild(st)})();
const MC=["#e5233b","#1469e0","#12994a","#e8711a","#8e44d6","#0aa5a5","#d6246e","#6b6b6b"];
const euro=n=>n+" €";
H.mono={opts:[["Los (bis nur einer übrig ist)",0],["Kurz: 45 Minuten",45],["Lang: 90 Minuten",90],["Letzten Spielstand laden",-1]],
  start(min){if(min===-1){const s=store.get("mono");if(!s){alert("Es gibt keinen gespeicherten Spielstand.");return}R=s.R;R.bis=s.rest?Date.now()+s.rest:0;play({});this.go();if(R.st==="auction")this.auctionRun();else if(R.st==="moving"||R.st==="card"){R.st="end";this.show()}return}
    const on=active();if(on.length<2){alert("Dafür braucht man mindestens 2 Spieler.");return}
    const mix=a=>a.map((_,i)=>i).sort(()=>Math.random()-.5);
    R={pl:on.slice(0,8).map((p,i)=>({id:p.id,name:p.n,col:MC[i],money:1500,pos:0,jail:0,cards:[],out:false})),own:{},t:0,st:"roll",dice:[0,0],dbl:0,again:false,debts:[],queue:[],auc:null,offer:null,card:null,
      g:mix(MGLUECK),k:mix(MKASSE),bis:min?Date.now()+min*60000:0,msg:on.length>8?"Nur die ersten 8 spielen mit.":"Los geht's!",last:""};
    play({});this.go()},
  go(){B.innerHTML=stopBtn+`<button class="blue" onclick="H.mono.skip()">⏭ Für ihn weitermachen</button><button class="dim" onclick="H.mono.finish()">🏁 Jetzt werten</button>`;this.show()},
  who(){return R.pl[R.t]},
  p(id){return R.pl.find(q=>q.id===id)},
  alive(){return R.pl.filter(q=>!q.out)},
  group(g){return MF.map((f,i)=>f.t==="s"&&f.g===g?i:-1).filter(i=>i>=0)},
  full(id,g){return this.group(g).every(i=>R.own[i]&&R.own[i].o===id)},
  houses(){return Object.values(R.own).reduce((a,o)=>(o.h<5?a[0]-=o.h:a[1]-=1,a),[32,12])},
  rent(i,sum,mult){const f=MF[i],o=R.own[i];if(!o||o.mort)return 0;
    if(f.t==="s")return o.h?f.m[o.h]:f.m[0]*(this.full(o.o,f.g)?2:1);
    const n=MF.filter((x,k)=>x.t===f.t&&R.own[k]&&R.own[k].o===o.o).length;
    if(f.t==="b")return 25*Math.pow(2,n-1)*(mult||1);
    return sum*(mult||n===2?10:4)},
  pay(q,n,to){if(n<=0)return;if(q.money>=n){q.money-=n;if(to==="mitte")R.pot=(R.pot||0)+n;else if(to)to.money+=n}else R.debts.push({p:q.id,to:to==="mitte"?to:to?to.id:null,n})},
  // ---------- Zug ----------
  turn(){clear();if(R.bis&&Date.now()>R.bis)return this.finish();
    let n=0;do{R.t=(R.t+1)%R.pl.length}while(this.who().out&&++n<9);
    R.st="roll";R.dbl=0;R.again=false;R.card=null;R.msg=this.who().name+" ist dran.";this.show()},
  roll(){const q=this.who();if(R.st!=="roll")return;clear();R.st="moving";R.card=null;
    const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6),sum=a+b,pasch=a===b;let k=0;
    every(()=>{R.dice=k<7?[1+Math.floor(Math.random()*6),1+Math.floor(Math.random()*6)]:[a,b];beep(300+k*40,.05);this.draw();if(++k<8)return;clear();
      R.again=false;
      if(q.jail){if(pasch){q.jail=0;R.msg=`${q.name} würfelt einen Pasch und ist frei!`}
        else if(++q.jail>3){q.jail=0;R.msg=`${q.name} zahlt 50 € und ist frei.`;this.pay(q,50,"mitte")}
        else{R.msg=`${q.name} bleibt im Knast.`;R.st="end";return this.show()}}
      else{if(pasch&&++R.dbl===3){R.msg=`Dritter Pasch: ${q.name} geht in den Knast!`;this.jail(q);return this.after()}R.again=pasch;R.msg=`${q.name} würfelt ${sum}${pasch?" (Pasch!)":""}.`}
      this.walk(q,sum,()=>this.land(q,1))},90)},
  walk(q,n,done){R.st="moving";if(!n)return done();const d=n>0?1:-1;
    const step=()=>{q.pos=(q.pos+d+40)%40;if(q.pos===0&&d>0){q.money+=n===1?400:200;beep(1046,.2,"triangle")}beep(500+q.pos*8,.05,"triangle");n-=d;this.draw();if(n)later(step,170);else later(done,300)};step()},
  goto(q,i,mult){this.walk(q,(i-q.pos+40)%40,()=>this.land(q,mult))},
  jail(q){q.pos=10;q.jail=1;R.again=false;beep(120,.6,"sawtooth",.18)},
  land(q,mult){const i=q.pos,f=MF[i],sum=R.dice[0]+R.dice[1],n=f.n.replace(/\u00ad/g,"");
    if(f.t==="s"||f.t==="b"||f.t==="w"){const o=R.own[i];
      if(!o){R.st="buy";R.msg=`${n} ist frei: ${euro(f.p)}.`;return this.show()}
      if(o.o!==q.id){const to=this.p(o.o),r=this.rent(i,sum,mult>1?(f.t==="b"?2:1):0);
        if(r){R.msg=`${q.name} zahlt ${euro(r)} Miete an ${to.name}.`;this.pay(q,r,to);beep(220,.3,"square",.12)}else R.msg=`${n} ist verpfändet. Keine Miete.`}
      else R.msg=`${n} gehört ${q.name} selbst.`}
    else if(f.t==="steuer"){R.msg=`${q.name} zahlt ${euro(f.v)} Steuer.`;this.pay(q,f.v,"mitte")}
    else if(f.t==="ab"){R.msg=`${q.name} muss in den Knast!`;this.jail(q)}
    else if(f.t==="glueck"||f.t==="kasse")return this.draw_card(q,f.t);
    else if(f.t==="frei"&&R.pot){R.msg=`🎉 ${q.name} bekommt ${euro(R.pot)} aus der Mitte!`;q.money+=R.pot;R.pot=0;beep(1046,.4,"square",.12)}
    else R.msg=f.t==="knast"?`${q.name} ist nur zu Besuch.`:f.t==="frei"?`${q.name} macht Pause.`:`${q.name} landet genau auf Start: 400 €!`;
    this.after()},
  draw_card(q,t){const deck=t==="glueck"?MGLUECK:MKASSE,st=t==="glueck"?R.g:R.k,ix=st.shift(),[text,art,v]=deck[ix];if(art!=="frei")st.push(ix);
    R.card={t,text,name:q.name};R.st="card";R.msg=`${q.name} zieht eine Karte.`;beep(660,.15);beep(880,.2,"triangle",.1,.15);this.show();
    later(()=>{const others=this.alive().filter(x=>x!==q);
      if(art==="geh")return this.goto(q,v,1);
      if(art==="bahn")return this.goto(q,[5,15,25,35].find(x=>x>q.pos)??5,2);
      if(art==="werk")return this.goto(q,q.pos>=12&&q.pos<28?28:12,2);
      if(art==="zurueck")return this.walk(q,-3,()=>this.land(q,1));
      if(art==="knast")this.jail(q);else if(art==="frei")q.cards.push(t);else if(art==="plus")q.money+=v;else if(art==="minus")this.pay(q,v,"mitte");
      else if(art==="jedem")for(const o of others)this.pay(q,v,o);else if(art==="vonjedem")for(const o of others)this.pay(o,v,q);
      else if(art==="haus")this.pay(q,Object.values(R.own).filter(o=>o.o===q.id).reduce((s,o)=>s+(o.h===5?v[1]:o.h*v[0]),0),"mitte");
      this.after()},3800)},
  // Nach jeder Aktion: erst Schulden, dann Versteigerungen, dann weiter
  after(){if(ph!=="play")return;if(this.alive().length<2)return this.finish();
    if(R.debts.length){R.st="debt";const d=R.debts[0];R.msg=`${this.p(d.p).name} muss noch ${euro(d.n)} auftreiben.`;return this.show()}
    if(R.queue.length)return this.auction(R.queue.shift());
    if(this.who().out)return this.turn();
    R.st=R.back||(R.again&&!this.who().jail?"roll":"end");R.back=null;this.show()},
  // ---------- Versteigerung ----------
  auction(i){clear();R.auc={i,bid:0,by:null,left:20};R.st="auction";R.msg=`${MF[i].n.replace(/\u00ad/g,"")} wird versteigert!`;beep(520,.2);this.show();this.auctionRun()},
  auctionRun(){every(()=>{if(--R.auc.left<=0)return this.sold();this.show()},1000)},
  sold(){clear();const a=R.auc,q=a.by&&this.p(a.by);R.auc=null;
    if(q&&!q.out){this.pay(q,a.bid);R.own[a.i]={o:q.id,h:0,mort:false};R.msg=`${q.name} ersteigert ${MF[a.i].n.replace(/\u00ad/g,"")} für ${euro(a.bid)}.`;beep(880,.3,"triangle",.14)}else R.msg="Niemand hat geboten.";
    this.after()},
  // ---------- Häuser und Pfand ----------
  can(q,i){const o=R.own[i],f=MF[i];if(!o||o.o!==q.id)return{};const c={};
    const gr=f.t==="s"?this.group(f.g):[i],hs=gr.map(k=>R.own[k]?R.own[k].h:0),built=hs.some(x=>x),[h,ho]=this.houses();
    if(f.t==="s"&&this.full(q.id,f.g)){if(!gr.some(k=>R.own[k].mort)&&o.h<5&&o.h===Math.min(...hs)&&q.money>=MH[f.g]&&(o.h<4?h>0:ho>0))c.build=MH[f.g];
      if(o.h>0&&o.h===Math.max(...hs))c.sell=MH[f.g]/2}
    if(!o.mort&&!built)c.mort=f.p/2;
    if(o.mort&&q.money>=Math.ceil(f.p*.55))c.unmort=Math.ceil(f.p*.55);
    return c},
  manage(q,a,i){if(R.st==="moving"||R.st==="card"||q.out)return;const c=this.can(q,i),o=R.own[i];if(c[a]==null)return;
    if(a==="build"){q.money-=c.build;o.h++;beep(760,.15,"triangle")}
    else if(a==="sell"){q.money+=c.sell;if(o.h===5){const frei=Math.min(4,this.houses()[0]);o.h=frei;q.money+=c.sell*(4-frei)}else o.h--;beep(400,.15,"triangle")}
    else if(a==="mort"){o.mort=true;q.money+=c.mort}
    else{o.mort=false;q.money-=c.unmort}
    this.show()},
  // ---------- Handeln ----------
  tradable(i){const f=MF[i];return f.t!=="s"||this.group(f.g).every(k=>!R.own[k]||!R.own[k].h)},
  valid(o){const a=this.p(o.from),b=this.p(o.to);if(!a||!b||a===b||a.out||b.out)return false;
    const side=(x,s)=>s.props.every(i=>R.own[i]&&R.own[i].o===x.id&&this.tradable(i))&&s.money<=Math.max(0,x.money)&&s.card<=x.cards.length;
    return side(a,o.give)&&side(b,o.get)},
  offer(q,m){if(R.st==="moving"||R.st==="card"||q.out||R.offer)return;
    const side=s=>({props:(Array.isArray(s&&s.props)?s.props:[]).map(Number).slice(0,28),money:Math.max(0,Math.floor(+(s&&s.money)||0)),card:s&&s.card?1:0});
    const o={from:q.id,to:String(m.to),give:side(m.give),get:side(m.get)};
    if(!(o.give.props.length+o.give.money+o.give.card+o.get.props.length+o.get.money+o.get.card)||!this.valid(o))return;
    R.offer=o;R.msg=`${q.name} macht ${this.p(o.to).name} ein Angebot.`;beep(700,.15);this.show()},
  answer(q,yes){const o=R.offer;if(!o||(q.id!==o.to&&q.id!==o.from))return;R.offer=null;const a=this.p(o.from),b=this.p(o.to);
    if(yes&&q===b&&this.valid(o)){const move=(x,y,s)=>{x.money-=s.money;y.money+=s.money;if(s.card)y.cards.push(x.cards.shift());for(const i of s.props){R.own[i].o=y.id;if(R.own[i].mort)this.pay(y,Math.ceil(MF[i].p*.05))}};
      move(a,b,o.give);move(b,a,o.get);R.msg=`🤝 ${a.name} und ${b.name} haben gehandelt.`;beep(880,.25,"triangle");
      if(R.debts.length&&["roll","end"].includes(R.st)){R.back=R.st;R.st="debt"}}
    else R.msg=q===a?`${a.name} zieht das Angebot zurück.`:`${b.name} lehnt ab.`;
    this.show()},
  // ---------- Pleite ----------
  bankrupt(q){const d=R.debts.find(x=>x.p===q.id);if(!d||R.st!=="debt")return;const to=d.to&&this.p(d.to);q.out=true;R.offer=null;
    for(const i in R.own){const o=R.own[i];if(o.o!==q.id)continue;if(o.h){q.money+=o.h*MH[MF[i].g]/2;o.h=0}
      if(to&&!to.out)o.o=to.id;else{delete R.own[i];R.queue.push(+i)}}
    if(to&&!to.out){to.money+=q.money;to.cards.push(...q.cards)}else for(const t of q.cards){const deck=t==="glueck"?MGLUECK:MKASSE;(t==="glueck"?R.g:R.k).push(deck.findIndex(c=>c[1]==="frei"))}
    q.money=0;q.cards=[];R.debts=R.debts.filter(x=>x.p!==q.id);for(const x of R.debts)if(x.to===q.id)x.to=null;
    R.again=false;R.msg=`💸 ${q.name} ist pleite!`;beep(110,.9,"sawtooth",.2);this.after()},
  paydebt(q){const k=R.debts.findIndex(x=>x.p===q.id);if(k<0||R.st!=="debt")return;const d=R.debts[k];if(q.money<d.n)return;
    q.money-=d.n;const to=d.to&&this.p(d.to);if(d.to==="mitte")R.pot=(R.pot||0)+d.n;else if(to&&!to.out)to.money+=d.n;R.debts.splice(k,1);R.msg=`${q.name} hat bezahlt.`;this.after()},
  buy(q,yes){if(R.st!=="buy"||q!==this.who())return;const i=q.pos,f=MF[i];
    if(!yes)return this.auction(i);
    if(q.money<f.p)return;q.money-=f.p;R.own[i]={o:q.id,h:0,mort:false};R.msg=`${q.name} kauft ${f.n.replace(/\u00ad/g,"")}.`;beep(880,.2,"triangle");this.after()},
  // Spielleiter: wenn jemand nicht reagiert
  skip(){if(ph!=="play")return;if(R.offer){R.offer=null;R.msg="Angebot verfallen.";return this.show()}const q=this.who();
    if(R.st==="roll")this.roll();else if(R.st==="buy")this.auction(q.pos);else if(R.st==="end")this.turn();else if(R.st==="auction")this.sold();
    else if(R.st==="debt"){const d=R.debts[0],x=this.p(d.p);
      for(const a of["sell","mort"]){let again=true;while(again&&x.money<d.n){again=false;for(const i in R.own)if(x.money<d.n&&this.can(x,+i)[a]!=null){this.manage(x,a,+i);again=true}}}
      if(x.money>=d.n)this.paydebt(x);else if(Date.now()-(this.sicher||0)<15000){this.sicher=0;this.bankrupt(x)}else{this.sicher=Date.now();R.msg=`${x.name} kann nicht zahlen. Nochmal drücken = pleite.`;this.show()}}},
  input(p,m){const q=this.p(p.id);if(!q||q.out||!R.pl)return;const mine=q===this.who(),i=m.i|0;
    if(m.a==="roll"&&mine)this.roll();
    else if(m.a==="buy"&&mine)this.buy(q,true);else if(m.a==="no"&&mine)this.buy(q,false);
    else if(m.a==="end"&&mine&&R.st==="end")this.turn();
    else if(m.a==="jailpay"&&mine&&R.st==="roll"&&q.jail&&q.money>=50){q.money-=50;R.pot=(R.pot||0)+50;q.jail=0;R.msg=q.name+" zahlt 50 € und ist frei.";this.show()}
    else if(m.a==="jailcard"&&mine&&R.st==="roll"&&q.jail&&q.cards.length){const t=q.cards.shift();(t==="glueck"?R.g:R.k).push((t==="glueck"?MGLUECK:MKASSE).findIndex(c=>c[1]==="frei"));q.jail=0;R.msg=q.name+" spielt die Freikarte.";this.show()}
    else if(m.a==="bid"&&R.st==="auction"){const plus=[1,10,50,100].includes(m.plus)?m.plus:0,n=R.auc.bid+plus;if(!plus||n>q.money)return;R.auc.bid=n;R.auc.by=q.id;R.auc.left=Math.max(R.auc.left,10);beep(600+Math.min(n,900),.1);this.show()}
    else if(["build","sell","mort","unmort"].includes(m.a))this.manage(q,m.a,i);
    else if(m.a==="offer")this.offer(q,m);else if(m.a==="yes")this.answer(q,true);else if(m.a==="nein")this.answer(q,false);
    else if(m.a==="paydebt")this.paydebt(q);else if(m.a==="bankrupt")this.bankrupt(q)},
  worth(q){return q.money+Object.entries(R.own).filter(([,o])=>o.o===q.id).reduce((s,[i,o])=>s+(o.mort?MF[i].p/2:MF[i].p)+o.h*(o.h?MH[MF[i].g]:0),0)},
  finish(){if(ph!=="play")return;clear();const val=q=>q.out?-1:this.worth(q),l=[...R.pl].sort((a,b)=>val(b)-val(a));
    const text=l.length?`ist Straßen-König mit ${euro(val(l[0]))}!`:"";placed(l.map(q=>byId(q.id)).filter(Boolean),text)},
  // ---------- Handys ----------
  view(q){const t=this.who(),nm=i=>MF[i].n.replace(/\u00ad/g,""),mine=q===t&&!q.out,acts=[];
    const d=R.debts.find(x=>x.p===q.id);
    if(mine&&R.st==="roll"){acts.push(["roll","🎲 Würfeln"]);if(q.jail){if(q.money>=50)acts.push(["jailpay","50 € zahlen und raus"]);if(q.cards.length)acts.push(["jailcard","Freikarte nutzen"])}}
    if(mine&&R.st==="buy"){const f=MF[q.pos];if(q.money>=f.p)acts.push(["buy","Kaufen für "+euro(f.p)]);acts.push(["no","Nicht kaufen (versteigern)"])}
    if(mine&&R.st==="end")acts.push(["end","Zug beenden ▶"]);
    if(d&&R.st==="debt"){if(q.money>=d.n)acts.push(["paydebt",euro(d.n)+" bezahlen"]);else acts.push(["bankrupt","Ich bin pleite"])}
    const props=p=>Object.entries(R.own).filter(([,o])=>o.o===p.id).map(([i,o])=>{const f=MF[i];return{i:+i,n:nm(i),c:f.t==="s"?MG[f.g]:f.t==="b"?"#222":"#888",h:o.h,mort:o.mort,ok:this.tradable(+i)}}).sort((a,b)=>a.i-b.i);
    const own=props(q).map(x=>({...x,can:this.can(q,x.i),miete:MF[x.i].t==="w"?0:this.rent(x.i,7,0)}));
    const o=R.offer,txt=s=>[...s.props.map(nm),s.money?euro(s.money):"",s.card?"Freikarte":""].filter(Boolean).join(", ")||"nichts";
    const buy=mine&&R.st==="buy"?{n:nm(q.pos),c:MF[q.pos].t==="s"?MG[MF[q.pos].g]:"#555",p:MF[q.pos].p,m:MF[q.pos].m||null,h:MF[q.pos].t==="s"?MH[MF[q.pos].g]:0,t:MF[q.pos].t}:null;
    return{out:q.out,money:q.money,cards:q.cards.length,who:t.name,mine,jail:!!q.jail,msg:R.msg,card:R.card&&mine&&R.st==="card"?R.card.text:"",acts,buy,debt:d?d.n:0,own,
      auc:R.auc?{n:nm(R.auc.i),bid:R.auc.bid,by:R.auc.by?this.p(R.auc.by).name:"",me:R.auc.by===q.id,left:R.auc.left}:null,
      offer:o&&o.to===q.id?{from:this.p(o.from).name,get:txt(o.give),give:txt(o.get)}:null,wait:o&&o.from===q.id?this.p(o.to).name:"",busy:!!o,
      others:this.alive().filter(x=>x!==q).map(x=>({id:x.id,n:x.name,money:x.money,cards:x.cards.length,props:props(x)}))}},
  hands(){if(!net||!R.pl)return;for(const q of R.pl)net.pub("sil26/"+code+"/p/"+q.id,{mono:this.view(q)})},
  show(){if(ph!=="play")return;data={who:this.who().id};this.draw();this.hands();store.set("mono",{R:{...R,bis:0},rest:R.bis?Math.max(60000,R.bis-Date.now()):0})},
  // ---------- Fernseher ----------
  draw(){if(!R.pl)return;const W=1920,H=1080,CW=230,CH=170,F=(W-2*CW)/9,G=(H-2*CH)/9,INK="#1d1230";
    const box=i=>{const k=i%10,s=Math.floor(i/10);if(!k)return[[W-CW,H-CH],[0,H-CH],[0,0],[W-CW,0]][s].concat(CW,CH);
      return s===0?[W-CW-k*F,H-CH,F,CH]:s===1?[0,H-CH-k*G,CW,G]:s===2?[CW+(k-1)*F,0,F,CH]:[W-CW,CH+(k-1)*G,CW,G]};
    const text=(x,y,t,size,extra)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${INK}" ${extra||""}>${t}</text>`;
    const fit=(l,w,max)=>Math.min(max,Math.floor(w/(l.length*.6)));
    const icon={los:"➡️",kasse:"💰",glueck:"❓",steuer:"💸",knast:"🚔",frei:"🅿️",ab:"👮",b:"🚂",w:"💡"};
    let s=`<rect width="${W}" height="${H}" fill="#dff0df"/>`;
    MF.forEach((f,i)=>{const[x,y,w,h]=box(i),o=R.own[i],side=Math.floor(i/10),corner=!(i%10),quer=side%2&&!corner,own=o&&this.p(o.o),name=f.n.replace(/\u00ad/g,"");
      s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fffaf0" stroke="${INK}" stroke-width="3"/>`;
      if(own)s+=`<rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" fill="${o.mort?"#999":own.col}" fill-opacity="${o.mort?.5:.25}" stroke="${own.col}" stroke-width="7"/>`;
      let band=0;if(f.t==="s"){band=30;const b=side===1?[x+w-band,y,band,h]:side===3?[x,y,band,h]:side===0?[x,y,w,band]:[x,y+h-band,w,band];
        s+=`<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${b[3]}" fill="${MG[f.g]}" stroke="${INK}" stroke-width="3"/>`}
      const info=own?esc(own.name):f.p?f.p+" €":"";
      if(quer){const ix=f.t==="s"?0:52,cx=side===1?x+(w-band+ix)/2:x+band+(w-band+ix)/2,wi=w-band-ix-12;
        if(ix)s+=text((side===1?x:x+band)+30,y+h/2+13,icon[f.t],36);
        s+=text(cx,y+(info?36:52),esc(name),fit(name,wi,30));if(info)s+=text(cx,y+70,info,26)}
      else{const parts=f.n.split(/[\u00ad ]/),lines=parts.length>1&&name.length>9?parts:[name],top=y+(f.t==="s"&&side===0?band:0);
        const size=Math.min(corner?36:29,...lines.map(l=>fit(l,w-10,40)));
        lines.forEach((l,k)=>s+=text(x+w/2,top+size+4+k*(size+2),esc(l),size));
        if(f.t!=="s")s+=text(x+w/2,y+h-(info?46:24),icon[f.t],corner?56:42);
        if(info)s+=text(x+w/2,y+h-(f.t==="s"&&side===2?band:0)-12,info,27)}
      if(o&&o.h){const n=o.h===5?1:o.h,bw=o.h===5?44:22;
        for(let k=0;k<n;k++){const bx=side===1?x+w-26:side===3?x+4:x+w/2+(k-(n-1)/2)*30-bw/2,by=side===0?y+4:side===2?y+h-26:y+h/2+(k-(n-1)/2)*(o.h===5?0:20)-11;
          s+=`<rect x="${bx}" y="${by}" width="${quer?22:bw}" height="${quer?(o.h===5?50:18):22}" rx="4" fill="${o.h===5?"#d11":"#0a8f2f"}" stroke="#fff" stroke-width="3"/>`}}});
    const here={};for(const q of R.pl.filter(q=>!q.out)){const[x,y,w,h]=box(q.pos),k=here[q.pos]=(here[q.pos]||0),all=R.pl.filter(z=>!z.out&&z.pos===q.pos).length;here[q.pos]++;
      const side=Math.floor(q.pos/10),quer=side%2&&q.pos%10,on=q===this.who(),r=all>3?18:25;
      const px=quer?(side===1?x+30+k*r*1.5:x+w-30-k*r*1.5):x+w/2+(k-(all-1)/2)*Math.min(r*2,(w-r*2)/Math.max(1,all-1)),py=quer?y+h-r-2:y+h/2+(side===2?28:18);
      s+=`<circle cx="${px}" cy="${py}" r="${on?r+6:r}" fill="${q.col}" stroke="${on?"#ffe14d":"#fff"}" stroke-width="${on?9:5}"/>`+text(px,py+r*.4,esc(q.name[0].toUpperCase()),r*1.2,'style="fill:#fff"')}
    // Mitte: links Wurf und Feld, rechts alle Spieler
    const MX=CW+450;
    const pips={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
    const die=(x,y,v)=>`<rect x="${x}" y="${y}" width="120" height="120" rx="22" fill="#fff" stroke="${INK}" stroke-width="6"/>`+(pips[v]||[]).map(i=>`<circle cx="${x+30+i%3*30}" cy="${y+30+Math.floor(i/3)*30}" r="12" fill="${INK}"/>`).join("");
    const para=(t,y,size,max)=>{const out=[""];for(const w of t.split(" ")){if((out[out.length-1]+" "+w).length>max)out.push("");out[out.length-1]+=(out[out.length-1]?" ":"")+w}return out.map((l,k)=>text(MX,y+k*size*1.2,esc(l),size)).join("")};
    s+=die(MX-135,CH+25,R.dice[0])+die(MX+15,CH+25,R.dice[1])+para(R.msg,CH+205,42,36);
    const panel=(col,y,h)=>`<rect x="${MX-400}" y="${y}" width="800" height="${h}" rx="28" fill="#fff" stroke="${col}" stroke-width="14"/>`;
    const PY=CH+270;
    if(R.st==="card"&&R.card){s+=panel(R.card.t==="glueck"?"#f28c28":"#1c4fd6",PY,420)+text(MX,PY+80,R.card.t==="glueck"?"❓ Glückskarte":"💰 Stadtkasse",56)+para(R.card.text,PY+180,52,28)}
    else if(R.st==="auction"){const a=R.auc,f=MF[a.i];s+=panel(f.t==="s"?MG[f.g]:"#555",PY,420)+text(MX,PY+75,"🔨 "+esc(f.n.replace(/\u00ad/g,"")),58)+text(MX,PY+210,a.bid+" €",130)+text(MX,PY+285,a.by?esc(this.p(a.by).name):"Bietet auf euren Handys!",46)+text(MX,PY+400,a.left+" s",90)}
    else{const i=this.who().pos,f=MF[i],o=R.own[i];
      if(f.p){s+=panel(f.t==="s"?MG[f.g]:"#555",PY,420)+text(MX,PY+78,esc(f.n.replace(/\u00ad/g,"")),60)+text(MX,PY+140,o?"gehört "+esc(this.p(o.o).name):"Preis "+f.p+" €",46);
        if(f.t==="s")s+=text(MX,PY+220,`Miete ${f.m[0]} € · ganze Farbe ${f.m[0]*2} €`,40)+text(MX,PY+280,`1 Haus ${f.m[1]} · 2: ${f.m[2]} · 3: ${f.m[3]}`,40)+text(MX,PY+340,`4: ${f.m[4]} · Hotel ${f.m[5]} €`,40)+text(MX,PY+400,`Haus kostet ${MH[f.g]} €`,34);
        else s+=para(f.t==="b"?"Miete 25, 50, 100 oder 200 €, je nach Anzahl Bahnhöfe":"Miete: 4-mal der Wurf, mit beiden Werken 10-mal",PY+240,44,32)}}
    const PX=CW+890,PW=W-CW-PX-20,n=R.pl.length,rh=Math.min(104,(H-2*CH-125)/n);
    s+=text(PX+PW/2,CH+62,"STRASSEN-KÖNIG",48,'style="fill:#6b2fd0"');
    R.pl.forEach((q,k)=>{const y=CH+85+k*rh,on=q===this.who();
      s+=`<g opacity="${q.out?.35:1}"><rect x="${PX}" y="${y}" width="${PW}" height="${rh-10}" rx="18" fill="${q.col}" stroke="${on?"#ffe14d":"#fff"}" stroke-width="${on?10:3}"/><text x="${PX+22}" y="${y+rh/2+9}" font-size="${Math.min(46,rh*.55)}" font-weight="900" fill="#fff">${esc(q.name)}${q.jail?" 🚔":""}</text><text x="${PX+PW-20}" y="${y+rh/2+9}" text-anchor="end" font-size="${Math.min(46,rh*.55)}" font-weight="900" fill="#fff">${q.out?"pleite":q.money+" €"}</text></g>`});
    s+=text(MX,H-CH-14,"💰 In der Mitte: "+(R.pot||0)+" €",34);
    if(R.bis){const left=Math.max(0,Math.ceil((R.bis-Date.now())/60000));s+=text(PX+PW/2,H-CH-14,left?`noch ${left} Minuten`:"Letzte Runde!",30)}
    A.innerHTML=`<svg class="voll" viewBox="-45 -26 ${W+90} ${H+52}" style="width:100%;height:100%;min-height:0">${s}</svg>`}};

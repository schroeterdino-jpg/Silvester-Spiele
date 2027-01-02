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
  draw(){if(!R.pl)return;const E=150,F=(1100-2*E)/9;
    const box=i=>{const k=i%10,s=Math.floor(i/10);if(!k)return[[1100-E,1100-E],[0,1100-E],[0,0],[1100-E,0]][s].concat(E,E);
      return s===0?[1100-E-k*F,1100-E,F,E]:s===1?[0,1100-E-k*F,E,F]:s===2?[E+(k-1)*F,0,F,E]:[1100-E,E+(k-1)*F,E,F]};
    const text=(x,y,t,size,extra)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="800" fill="#1d1230" ${extra||""}>${t}</text>`;
    const icon={los:"➡️",kasse:"💰",glueck:"❓",steuer:"💸",knast:"🚔",frei:"🅿️",ab:"👮",b:"🚂",w:"💡"};
    let s=`<rect width="1100" height="1100" fill="#dff0df"/>`;
    MF.forEach((f,i)=>{const[x,y,w,h]=box(i),o=R.own[i],side=Math.floor(i/10),corner=!(i%10),cx=x+w/2,cy=y+h/2;
      s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${o&&o.mort?"#bbb":"#fffaf0"}" stroke="#1d1230" stroke-width="2"/>`;
      // Namen in Zeilen umbrechen (Trennstellen im Namen)
      const words=f.n.split(/[\u00ad ]/);let lines=words.length>1&&words.join("").length>9?words:[f.n.replace(/\u00ad/g,"")];
      if(f.t==="s"){const band=side===1?[x+w-28,y,28,h]:side===3?[x,y,28,h]:side===0?[x,y,w,28]:[x,y+h-28,w,28];
        s+=`<rect x="${band[0]}" y="${band[1]}" width="${band[2]}" height="${band[3]}" fill="${MG[f.g]}" stroke="#1d1230" stroke-width="2"/>`}
      const tx=f.t==="s"&&side===1?cx-14:f.t==="s"&&side===3?cx+14:cx,ty=corner?y+36:f.t==="s"?(side===0?y+50:side===2?y+34:y+30):y+24;
      const size=corner?24:15,show=lines.length>1&&lines.join("").length<=(f.t==="s"?12:14)&&(side%2)&&!corner?[lines.join("")]:lines;
      show.forEach((l,k)=>s+=text(tx,ty+k*(size+2),esc(l),size));
      if(f.t!=="s")s+=text(cx,corner?y+h-18:cy+(side%2?14:18),icon[f.t],corner?46:28);
      if(f.p)s+=text(tx,y+h-(side===2&&f.t==="s"?36:10),o?"":f.p+" €",14);
      if(o){const q=this.p(o.o),bar=side===0?[x+6,y+h-16,w-12,11]:side===2?[x+6,y+5,w-12,11]:side===1?[x+5,y+h-15,w-40,10]:[x+35,y+h-15,w-40,10];
        s+=side===2&&f.t!=="s"?`<rect x="${x+6}" y="${y+h-16}" width="${w-12}" height="11" rx="5" fill="${q.col}"/>`:`<rect x="${bar[0]}" y="${bar[1]}" width="${bar[2]}" height="${bar[3]}" rx="5" fill="${q.col}"/>`;
        if(o.h){const v=side%2,bx=side===1?x+w-25:x+3,by=side===0?y+3:y+h-25;
          if(o.h===5)s+=`<rect x="${v?bx:cx-18}" y="${v?cy-18:by}" width="${v?22:36}" height="${v?36:22}" rx="4" fill="#d11" stroke="#fff" stroke-width="3"/>`;
          else for(let k=0;k<o.h;k++)s+=`<rect x="${v?bx+3:x+4+k*(w-8)/4}" y="${v?y+4+k*(h-8)/4:by+3}" width="17" height="17" rx="3" fill="#0a8f2f" stroke="#fff" stroke-width="2"/>`}}});
    // Figuren
    const here={};for(const q of R.pl.filter(q=>!q.out)){const[x,y,w,h]=box(q.pos),n=here[q.pos]=(here[q.pos]||0)+1,k=n-1,all=R.pl.filter(z=>!z.out&&z.pos===q.pos).length;
      const cols=all>4?3:all>1?2:1,rows=Math.ceil(all/cols),r=all>4?14:19,px=x+w/2+((k%cols)-(cols-1)/2)*(r*1.9),py=y+h/2+14+(Math.floor(k/cols)-(rows-1)/2)*(r*1.9),on=q===this.who();
      s+=`<circle cx="${px}" cy="${py}" r="${on?r+5:r}" fill="${q.col}" stroke="${on?"#ffe14d":"#fff"}" stroke-width="${on?7:4}"/>`+text(px,py+r*.4,esc(q.name[0].toUpperCase()),r*1.15,'style="fill:#fff"')}
    // Mitte
    const pips={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
    const die=(x,y,v)=>`<rect x="${x}" y="${y}" width="96" height="96" rx="18" fill="#fff" stroke="#1d1230" stroke-width="5"/>`+(pips[v]||[]).map(i=>`<circle cx="${x+24+i%3*24}" cy="${y+24+Math.floor(i/3)*24}" r="9" fill="#1d1230"/>`).join("");
    const para=(t,y,size,max)=>{const out=[""];for(const w of t.split(" ")){if((out[out.length-1]+" "+w).length>max)out.push("");out[out.length-1]+=(out[out.length-1]?" ":"")+w}return out.map((l,k)=>text(550,y+k*size*1.25,esc(l),size)).join("")};
    s+=text(550,225,"STRASSEN-KÖNIG",58,'style="fill:#6b2fd0" letter-spacing="3"')+die(444,265,R.dice[0])+die(560,265,R.dice[1]);
    s+=para(R.msg,425,34,40);
    const panel=(col,y,h)=>`<rect x="300" y="${y}" width="500" height="${h}" rx="22" fill="#fff" stroke="${col}" stroke-width="10"/>`;
    if(R.st==="card"&&R.card){s+=panel(R.card.t==="glueck"?"#f28c28":"#1c4fd6",520,300)+text(550,580,R.card.t==="glueck"?"❓ Glückskarte":"💰 Stadtkasse",40)+para(R.card.text,650,34,26)}
    else if(R.st==="auction"){const a=R.auc,f=MF[a.i];s+=panel(f.t==="s"?MG[f.g]:"#555",520,330)+text(550,580,"🔨 "+esc(f.n.replace(/\u00ad/g,"")),40)+text(550,670,a.bid+" €",80)+text(550,725,a.by?esc(this.p(a.by).name):"Bietet auf euren Handys!",32)+text(550,815,a.left+" s",60)}
    else{const i=this.who().pos,f=MF[i],o=R.own[i];
      if(f.p){s+=panel(f.t==="s"?MG[f.g]:"#555",520,300)+text(550,575,esc(f.n.replace(/\u00ad/g,"")),40);
        s+=text(550,625,o?"gehört "+esc(this.p(o.o).name):"Preis "+f.p+" €",30);
        if(f.t==="s")s+=text(550,680,`Miete ${f.m[0]} € · ganze Farbe ${f.m[0]*2} €`,26)+text(550,720,`1 Haus ${f.m[1]} · 2: ${f.m[2]} · 3: ${f.m[3]}`,26)+text(550,760,`4 Häuser ${f.m[4]} · Hotel ${f.m[5]} €`,26)+text(550,800,`Haus kostet ${MH[f.g]} €`,24);
        else s+=para(f.t==="b"?"Miete 25, 50, 100 oder 200 €, je nach Anzahl Bahnhöfe":"Miete: 4-mal der Wurf, mit beiden Werken 10-mal",690,28,32)}}
    s+=text(550,862,"💰 In der Mitte: "+(R.pot||0)+" €",34);
    const left=R.bis?Math.max(0,Math.ceil((R.bis-Date.now())/60000)):0;
    if(R.bis)s+=text(550,900,left?`noch ${left} Minuten`:"Letzte Runde!",28);
    const cnt=id=>Object.values(R.own).filter(o=>o.o===id).length;
    A.innerHTML=`<div class="mo"><svg viewBox="0 0 1100 1100">${s}</svg><div class="mop">${R.pl.map(q=>`<div class="${q===this.who()?"on":""}" style="${q.out?"opacity:.35;":""}"><span><span style="color:${q.col}">●</span> ${esc(q.name)}${q.jail?" 🚔":""}</span><span>${q.out?"pleite":q.money+" €"} <small>${cnt(q.id)} Str.</small></span></div>`).join("")}</div></div>`}};

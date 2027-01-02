// "Straßen-König" am Handy
let MV=null,MVK="",MT=null;
function monoView(v){if(!S||S.g!=="mono"||S.ph!=="play")return;const k=JSON.stringify(v);if(k===MVK&&$("mo"))return;
  if(v.mine&&(!MV||!MV.mine)){beep(880,.2);if(navigator.vibrate)navigator.vibrate(250)}
  if(v.offer&&(!MV||!MV.offer)){beep(660,.2);if(navigator.vibrate)navigator.vibrate(200)}
  MV=v;MVK=k;monoDraw()}
const monoTx=o=>{tx(Object.assign({t:"in",rid:S.rid},o))};
function monoDraw(){const v=MV;if(!v)return;
  const btn=(a,t,cls,extra)=>`<button class="${cls||""}" data-a="${a}" ${extra||""} style="margin:0;font-size:18px;border-radius:14px;padding:12px">${t}</button>`;
  const tag=x=>`<span style="display:inline-block;width:14px;height:14px;border-radius:4px;background:${x.c};border:1px solid #fff;margin-right:6px"></span>${esc(x.n)}${x.h===5?" 🏨":x.h?" "+"🏠".repeat(x.h):""}${x.mort?" (Pfand)":""}`;
  const box='style="width:100%;display:flex;flex-direction:column;gap:8px;background:#ffffff14;border-radius:14px;padding:10px"';
  let h=`<div id="mo" style="width:100%;max-width:420px;display:flex;flex-direction:column;gap:10px;align-items:center;max-height:calc(100vh - 90px);overflow:auto;padding-bottom:20px">
    <div style="font-size:30px;font-weight:900;color:${v.money<0?"#ff5c5c":"#4dff91"}">${v.money} €</div>
    <div style="font-size:16px;text-align:center"><b style="font-size:20px">${v.out?"Du bist pleite. Schau weiter zu!":v.mine?"Du bist dran!":esc(v.who)+" ist dran"}</b><br>${esc(v.msg)}</div>`;
  if(v.card)h+=`<div ${box}><b>Deine Karte</b>${esc(v.card)}</div>`;
  if(v.offer)h+=`<div ${box}><b>🤝 Angebot von ${esc(v.offer.from)}</b><span>Du bekommst: <b>${esc(v.offer.get)}</b></span><span>Du gibst: <b>${esc(v.offer.give)}</b></span>${btn("yes","✔ Annehmen")}${btn("nein","✖ Ablehnen","dim")}</div>`;
  if(v.wait)h+=`<div ${box}><span>Warte auf Antwort von <b>${esc(v.wait)}</b></span>${btn("nein","Angebot zurückziehen","dim")}</div>`;
  if(v.auc&&!v.out){const a=v.auc;h+=`<div ${box}><b>🔨 ${esc(a.n)}</b><span style="font-size:26px;font-weight:900">${a.bid} € ${a.me?"(du führst)":a.by?"von "+esc(a.by):""}</span><span>noch ${a.left} s</span><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${[1,10,50,100].map(n=>btn("bid","+"+n,"blue",`data-plus="${n}" ${a.bid+n>v.money?"disabled":""}`)).join("")}</div></div>`}
  if(v.buy){const f=v.buy;h+=`<div ${box}><b style="border-bottom:8px solid ${f.c};font-size:20px">${esc(f.n)}</b><span style="font-size:14px">${f.t==="s"?`Miete ${f.m[0]} € · 1 Haus ${f.m[1]} · 2: ${f.m[2]} · 3: ${f.m[3]} · 4: ${f.m[4]} · Hotel ${f.m[5]} · Haus kostet ${f.h} €`:f.t==="b"?"Miete 25 bis 200 €, je nach Anzahl Bahnhöfe":"Miete 4-mal oder 10-mal der Wurf"}</span></div>`}
  if(v.debt)h+=`<div ${box}><b>Du musst ${v.debt} € zahlen.</b><span style="font-size:14px">Verkauf Häuser, nimm ein Pfand auf oder handle. Dann auf Bezahlen.</span></div>`;
  h+=v.acts.map(a=>btn(a[0],esc(a[1]),a[0]==="no"||a[0]==="bankrupt"?"dim":"")).join("");
  if(!v.out){h+=`<div ${box}><b>Deine Straßen</b>${v.own.length?"":"<span>Noch keine</span>"}${v.own.map(x=>`<details data-k="${x.i}"><summary style="font-size:17px;padding:4px 0">${tag(x)}</summary><div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:6px 0">${x.miete?`<span style="grid-column:1/3;font-size:14px">Miete jetzt: ${x.miete} €</span>`:""}${x.can.build!=null?btn("build",`Bauen (${x.can.build} €)`,"blue",`data-i="${x.i}"`):""}${x.can.sell!=null?btn("sell",`Haus verkaufen (+${x.can.sell} €)`,"dim",`data-i="${x.i}"`):""}${x.can.mort!=null?btn("mort",`Pfand nehmen (+${x.can.mort} €)`,"dim",`data-i="${x.i}"`):""}${x.can.unmort!=null?btn("unmort",`Auslösen (${x.can.unmort} €)`,"blue",`data-i="${x.i}"`):""}</div></details>`).join("")}${v.cards?`<span>🎟️ Freikarte: ${v.cards}</span>`:""}</div>`;
    if(!v.busy&&v.others.length)h+=btn("trade","🤝 Handeln","blue")}
  h+="</div>";
  const open=[...A.querySelectorAll("details[open]")].map(d=>d.dataset.k),scroll=$("mo")?$("mo").scrollTop:0;
  if(MT){if($("mt")){monoTradeCheck();return}h=monoTradeHtml()}
  A.innerHTML=h;
  if($("mt"))return monoTradeBind();
  for(const k of open){const d=A.querySelector(`details[data-k="${k}"]`);if(d)d.open=true}$("mo").scrollTop=scroll;
  A.querySelectorAll("button[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;
    if(a==="trade"){MT={to:""};return monoDraw()}
    if(a==="bankrupt"&&b.textContent!=="Wirklich pleite? Nochmal tippen"){b.textContent="Wirklich pleite? Nochmal tippen";return}
    if(a!=="bid"){b.disabled=true;setTimeout(()=>{b.disabled=false},2500)}
    monoTx({a,i:+b.dataset.i||0,plus:+b.dataset.plus||0})})}
// Handels-Fenster: bleibt stehen, während das Spiel weiterläuft
function monoTradeHtml(){const v=MV,o=v.others.find(x=>x.id===MT.to);
  const row=(cls,p)=>`<label style="display:flex;gap:8px;align-items:center;font-size:17px;padding:4px 0"><input type="checkbox" class="${cls}" value="${p.i}" ${p.ok?"":"disabled"} style="width:22px;height:22px;flex:none"><span style="display:inline-block;width:14px;height:14px;background:${p.c};border:1px solid #fff"></span>${esc(p.n)}${p.mort?" (Pfand)":""}</label>`;
  const money=(id,max)=>`<input id="${id}" inputmode="numeric" placeholder="Geld dazu (höchstens ${Math.max(0,max)} €)" maxlength="5">`;
  const box='style="width:100%;background:#ffffff14;border-radius:14px;padding:10px"';
  return`<div id="mt" style="width:100%;max-width:420px;max-height:calc(100vh - 90px);overflow:auto;display:flex;flex-direction:column;gap:10px;align-items:center;padding-bottom:20px"><b style="font-size:20px">🤝 Mit wem handeln?</b>
    <div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center">${v.others.map(x=>`<button class="${x===o?"":"dim"}" data-p="${x.id}" style="margin:0;font-size:16px">${esc(x.n)}</button>`).join("")}</div>
    ${o?`<div ${box}><b>Du gibst</b>${v.own.map(p=>row("tg",{...p,ok:!p.h&&!p.can.sell})).join("")}${money("mg",v.money)}${v.cards?'<label><input type="checkbox" id="kg"> Freikarte</label>':""}</div>
    <div ${box}><b>Du bekommst von ${esc(o.n)}</b>${o.props.map(p=>row("tn",p)).join("")}${money("mn",o.money)}${o.cards?'<label><input type="checkbox" id="kn"> Freikarte</label>':""}</div>
    <p id="te" style="min-height:18px;margin:0"></p><button id="ts">Angebot schicken</button>`:""}<button id="tz" class="dim">Zurück</button></div>`}
function monoTradeBind(){A.querySelectorAll("button[data-p]").forEach(b=>b.onclick=()=>{MT.to=b.dataset.p;A.innerHTML=monoTradeHtml();monoTradeBind()});
  $("tz").onclick=()=>{MT=null;A.innerHTML="";monoDraw()};
  if($("ts"))$("ts").onclick=()=>{const num=id=>+(($(id)&&$(id).value)||"").replace(/\D/g,"")||0,list=c=>[...A.querySelectorAll("."+c+":checked")].map(e=>+e.value);
    const give={props:list("tg"),money:num("mg"),card:$("kg")&&$("kg").checked?1:0},get={props:list("tn"),money:num("mn"),card:$("kn")&&$("kn").checked?1:0},o=MV.others.find(x=>x.id===MT.to);
    if(!o)return;if(give.money>Math.max(0,MV.money)||get.money>Math.max(0,o.money)){$("te").textContent="So viel Geld ist nicht da.";return}
    if(!(give.props.length+give.money+give.card+get.props.length+get.money+get.card)){$("te").textContent="Wähl erst etwas aus.";return}
    monoTx({a:"offer",to:MT.to,give,get});MT=null;A.innerHTML="";monoDraw()}}
// Beginnt eine Versteigerung oder kommt ein Angebot, schliesst sich das Handels-Fenster
function monoTradeCheck(){if(MV.auc||MV.offer||MV.busy){MT=null;A.innerHTML="";monoDraw()}}

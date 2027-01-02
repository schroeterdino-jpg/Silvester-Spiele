// Domino am Handy: nur die eigenen Steine
let DH=null,DSEL="",DDREH={},DWARTE=0;
function dhand(d){const k=JSON.stringify(d);if(DH&&DH.k===k&&$("dh")&&$("dh").children.length)return;d.k=k;DH=d;paintDomino()}
GAMES.domino=function(){const d=S.d,ich=d.who===ID;DSEL="";if(ich){beep(880,.18);beep(1175,.2,"square",.08,.2);if(navigator.vibrate)navigator.vibrate([200,80,200])}
  A.innerHTML=`<div style="font-size:14px;color:#bfe3ff">${d.runden>1?`Runde ${d.round|0} von ${d.runden|0} · `:""}Stapel: ${d.stock|0}</div><b style="font-size:23px;${ich?"color:#4dff91":""}">${d.stage==="ende"?"Runde vorbei":ich?"Du bist dran!":esc(d.name)+" ist dran"}</b>
   <div style="font-size:14px">${esc(d.msg||"")}</div>
   <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;font-size:13px">${d.pl.map(p=>`<span style="padding:2px 8px;border-radius:12px;background:${p[0]===d.who?"#2f7d5a":"#ffffff18"}">${esc(p[4])} ${esc(p[1])}: ${p[2]|0}</span>`).join("")}</div>
   ${d.ends?`<div style="font-size:18px;font-weight:900">Enden: <span style="color:#ffe14d">L ${d.ends[0]|0}</span> &nbsp; <span style="color:#35d6ff">R ${d.ends[1]|0}</span></div>`:""}
   <div id="dz" style="font-size:18px;font-weight:900;min-height:1.2em;color:#ffe14d"></div><div id="dakt" style="display:flex;flex-wrap:wrap;justify-content:center;min-height:56px"></div>
   <div id="dmine" style="font-size:14px"></div><div id="dh" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;width:100%;max-height:38vh;overflow:auto;padding:12px 4px"></div>`;
  if(d.stage==="zug"){let s=d.sec|0;const t=()=>{if($("dz"))$("dz").textContent=ich?s+" Sekunden":""};t();every(()=>{s=Math.max(0,s-1);t();if(ich&&s<=5&&s>0)beep(700,.07)},1000)}
  paintDomino()};
function dsenden(o){const d=S.d,rid=S.rid;o=Object.assign({t:"in",rid,seq:d.seq},o);tx(o);const a=$("dakt");if(a)a.innerHTML="<p>…</p>";DSEL="";every(()=>tx(o),2000)}
function paintDomino(){const box=$("dh");if(!box||!S||S.g!=="domino"||!DH||!Array.isArray(DH.hand))return;
  const d=S.d,aktuell=DH.seq===d.seq&&d.stage==="zug",ich=aktuell&&d.who===ID,moves=ich?DH.moves:[];
  $("dmine").textContent="Deine Steine: "+DH.hand.length;
  box.innerHTML=DH.hand.map(s=>{const k=Dom.key(s),ok=moves.some(z=>z.k===k),[a,b]=DDREH[k]?[s[1],s[0]]:s;
    return`<div data-k="${k}" style="border-radius:10px;transition:transform .15s;${ich&&!ok?"opacity:.4;":""}${k===DSEL?"transform:translateY(-10px);box-shadow:0 0 16px 5px #ffd23c":ok?"box-shadow:0 0 10px 3px #35d6ff":""}"><svg viewBox="0 0 100 200" style="width:52px;height:104px;display:block">${Dom.stein(a,b,true)}</svg></div>`}).join("");
  box.querySelectorAll("[data-k]").forEach(e=>e.onclick=()=>{const k=e.dataset.k;if(DSEL===k)DDREH[k]=!DDREH[k];else if(moves.some(z=>z.k===k))DSEL=k;paintDomino()});
  const act=$("dakt");if($("dakt").textContent==="…")return;let h="";
  if(ich){if(DH.draw)h='<button data-a="zieh">🂠 Stein ziehen</button>';else if(DH.pass)h='<button data-a="pass">⏭ Passen</button>';
    else if(DSEL){const z=moves.filter(m=>m.k===DSEL);h=z.map(m=>!d.ends?`<button data-a="lege" data-s="R">Stein legen</button>`:m.side==="L"?`<button data-a="lege" data-s="L">⬅ Links an ${d.ends[0]|0}</button>`:`<button class="blue" data-a="lege" data-s="R">Rechts an ${d.ends[1]|0} ➡</button>`).join("")}
    else h="<p style='font-size:15px'>Tippe einen leuchtenden Stein an.</p>"}
  if(act.dataset.h!==h+d.seq){act.dataset.h=h+d.seq;act.innerHTML=h;act.querySelectorAll("button").forEach(b=>b.onclick=()=>dsenden({a:b.dataset.a,k:DSEL,side:b.dataset.s}))}}

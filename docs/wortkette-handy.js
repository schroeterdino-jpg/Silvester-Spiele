// Wortketten-Duell am Handy
let WKR=null;
function whandy(r){WKR=r;zeigeRueck()}
function zeigeRueck(){const e=$("wkr");if(!e||!S||!WKR||WKR.round!==S.d.round)return;e.innerHTML=WKR.ok?`<div style="font-size:60px">✅</div><b style="color:#4dff91">${esc(WKR.w)} zählt!</b>`:`<div style="font-size:60px">❌</div><b style="color:#ff6b6b">${esc(WKR.w)}: ${esc(WKR.why)}</b>`;
  if(e.dataset.s!==String(WKR.ok)){e.dataset.s=String(WKR.ok);WKR.ok?beep(1046,.2,"triangle"):beep(150,.35,"sawtooth",.1);if(!WKR.ok&&navigator.vibrate)navigator.vibrate(300)}}
GAMES.wort=function(){const rid=S.rid,d=S.d,me=d.st[ID]||[0,0,0,0],dran=d.who.includes(ID);
  const kopf=`<div style="font-size:15px;color:#b9a8ff">${d.mode===3?`Deine Punkte: ${me[2]|0}`:d.mode===2?`Team ${me[3]?"🔵 Blau":"🟣 Pink"} · Fehler ${d.terr[me[3]]|0} von 3`:`Deine Fehler: ${"❌".repeat(me[0])}${"▫️".repeat(3-me[0])} · noch ${d.left|0} im Spiel`}</div>`;
  if(d.stage!=="go")return void(A.innerHTML=kopf+`<div id="wkr"></div><p>📺 Schau auf den Fernseher</p>`,zeigeRueck());
  if(!dran)return void(A.innerHTML=kopf+`<h1>${me[1]?"Du bist ausgeschieden 💀":d.st[ID]?"Das andere Team ist dran":"Du schaust diese Runde zu"}</h1><p>📺 Schau auf den Fernseher</p>`);
  A.innerHTML=kopf+`${d.cat?`<b style="color:#ffe14d">Nur: ${esc(d.cat)}</b>`:""}<div style="font-size:22px">${esc(d.wort)} →</div><div style="font-size:80px;font-weight:900;color:#35d6ff;line-height:1">${esc(d.letter.toUpperCase())}</div><div id="tm" style="font-size:38px;font-weight:900;color:#ffe14d"></div>
   <div id="wkr"></div><div id="ein" style="width:100%"><input id="w" maxlength="30" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="words" enterkeyhint="send" placeholder="Wort mit ${esc(d.letter.toUpperCase())}" style="width:100%;font-size:28px"><button id="ok" style="width:100%;font-size:26px">Absenden</button></div>`;
  let left=d.sec,weg=false;const zeit=()=>{const t=$("tm");if(t){t.textContent=Math.max(0,left);if(left<=3)t.style.color="#ff3b3b"}};zeit();every(()=>{left--;zeit()},1000);
  const send=()=>{const v=$("w")&&$("w").value.trim();if(!v||weg)return;weg=true;const o={t:"in",rid,n:d.round,w:v};tx(o);$("ein").innerHTML="<p>Abgeschickt …</p>";every(()=>{if(!WKR||WKR.round!==d.round)tx(o)},1500)};
  $("ok").onclick=send;$("w").onkeydown=e=>{if(e.key==="Enter")send()};$("w").focus();zeigeRueck()};

// Domino: reine Spielregeln (Doppel-Sechs). Wird vom Fernseher als Schiedsrichter benutzt.
(function(g){
const ANZAHL={2:7,3:7,4:7,5:5,6:4,7:4,8:3};
const summe=s=>s[0]+s[1], augen=h=>h.reduce((x,s)=>x+summe(s),0), key=s=>Math.min(...s)+"-"+Math.max(...s);
function satz(){const d=[];for(let a=0;a<=6;a++)for(let b=a;b<=6;b++)d.push([a,b]);return d}
const pasch=s=>s[0]===s[1];
const hoeher=(a,b)=>(pasch(a)-pasch(b))||(summe(a)-summe(b))||(Math.max(...a)-Math.max(...b));
function neu(n,rnd){rnd=rnd||Math.random;const d=satz();for(let i=d.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[d[i],d[j]]=[d[j],d[i]]}
  const hands=Array.from({length:n},()=>d.splice(0,ANZAHL[n]));let turn=0,opener=null;
  hands.forEach((h,p)=>h.forEach(s=>{if(!opener||hoeher(s,opener)>0){opener=s;turn=p}}));
  return{hands,stock:d,chain:[],turn,opener:key(opener),passes:0,over:null,last:null}}
const enden=st=>st.chain.length?[st.chain[0][0],st.chain[st.chain.length-1][1]]:null;
function zuege(st,p){if(st.over||p!==st.turn)return[];const e=enden(st),out=[];
  for(const s of st.hands[p]){if(!e){if(key(s)===st.opener)out.push({k:key(s),side:"R"});continue}
    if(s.includes(e[0]))out.push({k:key(s),side:"L"});if(s.includes(e[1]))out.push({k:key(s),side:"R"})}
  return out}
const darfZiehen=(st,p)=>!st.over&&p===st.turn&&st.stock.length>0&&!zuege(st,p).length;
const darfPassen=(st,p)=>!st.over&&p===st.turn&&!st.stock.length&&!zuege(st,p).length;
const weiter=st=>{st.turn=(st.turn+1)%st.hands.length};
function ende(st,winner,blockiert){st.over={winner,blockiert,punkte:st.hands.reduce((x,h,i)=>x+(i===winner?0:augen(h)),0)}}
// Blockiert: wenigste Augen; dann weniger Steine; dann der kleinste einzelne Stein (jeder Stein ist einmalig)
function blockSieger(st){const klein=h=>Math.min(...h.map(s=>summe(s)*100+Math.min(...s)*10+Math.max(...s)));
  return st.hands.map((h,i)=>i).sort((a,b)=>augen(st.hands[a])-augen(st.hands[b])||st.hands[a].length-st.hands[b].length||klein(st.hands[a])-klein(st.hands[b]))[0]}
function lege(st,p,k,side){if(!zuege(st,p).some(z=>z.k===k&&z.side===side))return false;
  const h=st.hands[p],s=h.splice(h.findIndex(x=>key(x)===k),1)[0],e=enden(st);
  if(!e)st.chain.push([s[0],s[1]]);else if(side==="L")st.chain.unshift(s[1]===e[0]?[s[0],s[1]]:[s[1],s[0]]);else st.chain.push(s[0]===e[1]?[s[0],s[1]]:[s[1],s[0]]);
  st.last=side;st.passes=0;if(!h.length)ende(st,p,false);else weiter(st);return true}
function ziehe(st,p){if(!darfZiehen(st,p))return false;st.hands[p].push(st.stock.pop());st.passes=0;return true}
function passe(st,p){if(!darfPassen(st,p))return false;st.passes++;if(st.passes>=st.hands.length)ende(st,blockSieger(st),true);else weiter(st);return true}
// Ein Stein als SVG; waagerecht 2x1, senkrecht 1x2
const PIPS=[[],[[1,1]],[[0,0],[2,2]],[[0,0],[1,1],[2,2]],[[0,0],[2,0],[0,2],[2,2]],[[0,0],[2,0],[1,1],[0,2],[2,2]],[[0,0],[2,0],[0,1],[2,1],[0,2],[2,2]]];
function stein(a,b,hoch){const W=hoch?100:200,H=hoch?200:100,dots=(v,x,y)=>PIPS[v].map(([i,j])=>`<circle cx="${x+24+i*26}" cy="${y+24+j*26}" r="9.5" fill="#111"/>`).join("");
  return`<rect x="3" y="3" width="${W-6}" height="${H-6}" rx="14" fill="#fdfdf8" stroke="#9aa3b5" stroke-width="3"/><path d="${hoch?"M14 100H86":"M100 14V86"}" stroke="#444" stroke-width="4"/>`+dots(a,0,0)+dots(b,hoch?0:100,hoch?100:0)}
const api={ANZAHL,satz,neu,enden,zuege,lege,ziehe,passe,darfZiehen,darfPassen,augen,key,stein,blockSieger};
g.Dom=api;if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);

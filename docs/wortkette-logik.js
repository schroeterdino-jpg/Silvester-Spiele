// Wortketten-Duell: reine Regeln
(function(g){
const norm=w=>String(w).trim().toLowerCase().replace(/ß/g,"ss");
const schreib=w=>{w=String(w).trim();return w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()};
// Letzter Buchstabe zaehlt; bei X, Y und Q der davor (ß wird wie ss behandelt)
function naechster(w){const n=norm(w);let i=n.length-1;while(i>0&&"xyq".includes(n[i]))i--;return n[i]}
// o: letter, used(Objekt), dict(Set), cat({liste:Set}|{min}|{max}|null)
function pruefe(w,o){const roh=String(w).trim(),n=norm(roh);
  if(!roh)return"nichts eingegeben";if(!/^[A-Za-zÄÖÜäöüß]+$/.test(roh))return"nur Buchstaben erlaubt";if(n.length<2)return"zu kurz";
  if(n[0]!==o.letter)return"beginnt nicht mit "+o.letter.toUpperCase();if(o.used[n])return"wurde schon benutzt";
  const c=o.cat;if(c&&c.liste)return c.liste.has(n)?"":"passt nicht zu „"+c.n+"“";
  if(!o.dict.has(n))return"steht nicht im Wörterbuch";
  if(c&&c.min&&roh.length<c.min)return"weniger als "+c.min+" Buchstaben";if(c&&c.max&&roh.length>c.max)return"mehr als "+c.max+" Buchstaben";return""}
const api={norm,schreib,naechster,pruefe};g.WK=api;if(typeof module!=="undefined")module.exports=api;
})(typeof window!=="undefined"?window:globalThis);

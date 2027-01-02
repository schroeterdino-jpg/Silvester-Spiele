// Kleine Verbindung ueber oeffentliche MQTT-Vermittler (nur Namen und Spielzuege)
const BROKERS=window.TEST_BROKERS||["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"];
function leitung(url,subs,onmsg,onstate){
  const te=new TextEncoder(),td=new TextDecoder();let ws,buf=[],ping,dead=false,ok=false,timer;
  const str=s=>{const b=te.encode(s);return[b.length>>8,b.length&255,...b]};
  const send=(h,body)=>{if(!ws||ws.readyState!==1)return;let n=body.length,l=[];do{let d=n%128;n=n>>7;l.push(n?d|128:d)}while(n);ws.send(new Uint8Array([h,...l,...body]))};
  let last=Date.now();
  // Haengende Verbindung verwerfen und sofort neu aufbauen, ohne auf den Browser zu warten
  function neu(){if(dead)return;const alt=ws;ok=false;last=Date.now();onstate(false);if(alt){alt.onclose=null;try{alt.close()}catch(e){}}open()}
  function open(){
    if(dead)return;clearTimeout(timer);buf=[];
    ws=new WebSocket(url,"mqtt");ws.binaryType="arraybuffer";const me=ws;
    const giveUp=setTimeout(()=>{if(me===ws&&!ok)me.close()},8000);
    ws.onopen=()=>send(0x10,[...str("MQTT"),4,2,0,30,...str("s"+Math.random().toString(36).slice(2,12))]);
    ws.onmessage=e=>{if(me!==ws)return;last=Date.now();buf=buf.concat(Array.from(new Uint8Array(e.data)));
      for(;;){let i=1,len=0,m=1,d;do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*m;m*=128}while(d&128);
        if(buf.length<i+len)return;const h=buf[0],body=buf.slice(i,i+len);buf=buf.slice(i+len);
        if(h>>4===2){clearTimeout(giveUp);ok=true;let id=1;for(const t of subs)send(0x82,[0,id++,...str(t),0]);onstate(true)}
        else if(h>>4===3){const tl=body[0]*256+body[1];let p=2+tl;if(h&6)p+=2;
          let o;try{o=JSON.parse(td.decode(new Uint8Array(body.slice(p))))}catch(x){continue}
          if(o&&typeof o==="object")onmsg(td.decode(new Uint8Array(body.slice(2,2+tl))),o)}}};
    ws.onclose=()=>{clearTimeout(giveUp);if(me!==ws)return;ok=false;onstate(false);clearInterval(ping);clearInterval(ping);if(!dead)timer=setTimeout(open,1500);};
    clearInterval(ping);ping=setInterval(()=>{if(Date.now()-last>16000)neu();else send(0xC0,[])},5000);
  }
  open();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&!dead&&(ws.readyState>1||Date.now()-last>10000))neu()});
  return{pub(t,o,retain){send(0x30|(retain?1:0),[...str(t),...te.encode(JSON.stringify(o))])},close(){dead=true;clearInterval(ping);clearTimeout(timer);ws.close()},get ok(){return ok}};
}
// Alle Vermittler gleichzeitig benutzen: faellt einer aus, laufen die anderen weiter.
// Jede Nachricht bekommt eine Nummer, damit sie nur einmal zaehlt.
function mqtt(url,subs,onmsg,onstate){
  const absender=Math.random().toString(36).slice(2,8),gesehen=new Set();let nr=0,stand=0;
  const an=(topic,o)=>{if(o._m){if(gesehen.has(o._m))return;gesehen.add(o._m);if(gesehen.size>3000)gesehen.delete(gesehen.values().next().value)}
    if(o.t==="s"&&o._t){if(o._t<stand)return;stand=o._t}onmsg(topic,o)};
  let alle=[];const status=()=>onstate(alle.some(l=>l.ok));
  alle=BROKERS.map(b=>leitung(b,subs,an,up=>{if(alle.length)status();else setTimeout(status,0)}));
  const paket=o=>Object.assign({},o,{_m:absender+ ++nr,_t:Date.now()});
  return{pub(t,o,retain){const m=paket(o);alle.forEach(l=>l.pub(t,m,retain))},
    // grosse Bilder (Zuschauer) nur ueber eine Leitung
    pubEine(t,o){const l=alle[1]&&alle[1].ok?alle[1]:alle.find(x=>x.ok);if(l)l.pub(t,paket(o))},
    close(){alle.forEach(l=>l.close())},get ok(){return alle.some(l=>l.ok)}};
}
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
let AC;function beep(f,d,type,vol,delay){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+(delay||0);o.type=type||"square";o.frequency.value=f;g.gain.setValueAtTime(vol||.08,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d)}catch(e){}}
// Bildschirm anlassen, solange die Seite offen ist
let WL;function wach(){if(navigator.wakeLock&&!document.hidden)navigator.wakeLock.request("screen").then(l=>WL=l).catch(()=>{})}
document.addEventListener("visibilitychange",wach);document.addEventListener("pointerdown",()=>{if(!WL||WL.released)wach()});wach();

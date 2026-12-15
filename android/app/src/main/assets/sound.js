// Шуточные электро-звуки, синтез Web Audio (без файлов). Настройки: S.snd {on,vol,tick,sad}
const snd=(()=>{let c,m;const o=()=>(typeof S!='undefined'&&S.snd)||{on:1,vol:70,tick:1,sad:1};
const init=()=>{if(!c){try{c=new(window.AudioContext||window.webkitAudioContext)();m=c.createGain();m.connect(c.destination)}catch(e){}}if(c&&c.state=='suspended')c.resume()};
const g=()=>{if(!c||!o().on)return 0;m.gain.value=o().vol/100;return 1},T=()=>c.currentTime;
function tone(f,t,d,ty,v,f2){const x=c.createOscillator(),a=c.createGain(),s=T()+t;x.type=ty||'square';x.frequency.setValueAtTime(f,s);if(f2)x.frequency.exponentialRampToValueAtTime(f2,s+d);a.gain.setValueAtTime(v||.2,s);a.gain.exponentialRampToValueAtTime(.001,s+d);x.connect(a);a.connect(m);x.start(s);x.stop(s+d+.03)}
function noise(t,d,v,hp){const n=c.sampleRate*d|0,b=c.createBuffer(1,n,c.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=c.createBufferSource(),f=c.createBiquadFilter(),G=c.createGain(),st=T()+t;s.buffer=b;f.type='highpass';f.frequency.value=hp||2000;G.gain.setValueAtTime(v||.3,st);G.gain.exponentialRampToValueAtTime(.001,st+d);s.connect(f);f.connect(G);G.connect(m);s.start(st)}
return{init,
 click(){if(g()){tone(900,0,.05,'square',.2);tone(300,.02,.06,'square',.15);noise(0,.06,.15,5000)}},
 tick(v){if(!g()||!o().tick)return;const f=520+Math.min(v,30)*22;tone(f,0,.035,'square',.09);if(v<8)noise(0,.02,.08,6000)},
 cord(){if(g()){noise(0,.6,.1,700);tone(100,0,.7,'sawtooth',.1,170);tone(50,.1,.5,'sine',.15)}},
 zap(){if(g()){noise(0,.4,.5,1200);tone(2000,0,.3,'sawtooth',.22,50);tone(60,0,.35,'square',.35);tone(880,.12,.15,'square',.1)}},
 coin(){if(g()){[1318,1760,2093,2637].forEach((f,i)=>tone(f,i*.07,.18,'triangle',.22));tone(80,0,.2,'sine',.2)}},
 win(big){if(!g())return;(big?[392,523,659,784,1047,1319]:[523,659,784,1047]).forEach((f,i)=>tone(f,i*(big?.09:.08),big?.35:.25,'triangle',.22));if(big){tone(300,0,1.2,'sawtooth',.12,900);tone(900,.6,.6,'sawtooth',.1,300);noise(.5,.5,.25,1500);tone(60,.5,.5,'square',.3)}else tone(2200,.3,.2,'sine',.1)},
 sad(){if(g()){tone(440,0,.9,'sawtooth',.13,110);tone(330,.15,.9,'triangle',.1,80)}}}})();

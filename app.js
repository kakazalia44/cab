const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pad=v=>String(v).padStart(2,'0');
const day=()=>new Date().toLocaleDateString('en-CA');
let S={bal:3251,free:'',loot:[],q:[],snd:{}};
try{Object.assign(S,JSON.parse(localStorage.kab2||'{}'))}catch(e){}
S.snd=Object.assign({on:1,vol:70,tick:1,sad:1},S.snd);
const save=()=>{try{localStorage.kab2=JSON.stringify(S)}catch(e){}ui()};
const byId=id=>P.find(p=>p[0]==id),isKw=p=>p[0].startsWith('kw'),isFk=p=>p[0].startsWith('fk'),FK={fk1:1,fk3:3,fk5:5,fk10:10,fk15:15,fk10k:1e4,fk100k:1e5};
const art=p=>isKw(p)?`<div class="kw"><b>${p[2]} ⚡</b><small>Киловатт</small></div>`:`<img src="img/${p[5]||p[0]}.webp" alt="">`;
const stk=p=>isKw(p)||isFk(p)?'':`<span class="stk">${p[2]}${p[3]?`<small>${p[3]}</small>`:''}</span>`;
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('s');clearTimeout(toast.k);toast.k=setTimeout(()=>t.classList.remove('s'),2200)};
const left=x=>{const ms=x-Date.now();if(ms<=0)return'Срок истёк';if(ms>864e5)return'Ещё '+Math.ceil(ms/864e5)+' дн.';const s=ms/1e3|0;return pad(s/3600|0)+':'+pad(s%3600/60|0)+':'+pad(s%60)};
const desc=p=>(isFk(p)?'Кабелёчки сразу зачислены на ваш баланс. Тратьте с умом: в Кабелевске всё стоит кабелёчки.':isKw(p)?'Киловатты зачисляются на счёт Анатолия и списываются за свет. Не суммируются с долгами за электричество.':p[0]=='car'?'Автомобиль СМЗ-С3Д выдаётся по акту. Зарядка и бензин в комплект не входят, шнур тоже.':p[0][0]=='t'&&p[4]=='m'&&p[0]!='kland'?'Баллы Кабель Тревел можно потратить на перелёт и отель. Вилку возьмите с собой.':p[3]?'Скидка действует 48 часов с момента получения.\n\nСкидкой можно воспользоваться 1 раз. Анатолий проверил: шнур не запутается, а вилка встанет в розетку.':'Товар за 1 рубль. Один товар в одни руки, шнур в комплект не входит.\n\nЗабрать можно в течение 48 часов.').replace(/\n/g,'<br>');
const stack=['home'];
function go(n,b){$$('.pg').forEach(p=>p.classList.toggle('on',p.id=='p-'+n));if(!b&&stack[stack.length-1]!=n)stack.push(n);if(n=='reel'){cords(-60);resetReel()}ui()}
const back=()=>{if(stack.length>1)stack.pop();go(stack[stack.length-1],1)};
function ui(){
 $$('[data-bal]').forEach(e=>e.textContent=S.bal.toLocaleString('ru-RU'));
 $('#cat').innerHTML=P.map(p=>`<div class="card"><div class="ca">${art(p)}${stk(p)}</div><span>${p[1]}</span></div>`).join('');
 $('#loot').innerHTML=S.loot.length?S.loot.map((l,i)=>{const p=byId(l.id);return`<div class="rw" data-i="${i}"><div class="ra">${art(p)}${stk(p)}</div><div>${p[1]}<small>Получен ${l.d}</small><span class="tm" data-x="${l.x}">◷ ${left(l.x)}</span></div></div>`}).join(''):'<div class="empty">🎒<br>Пока пусто. Поймайте приз!</div>';
 const u=S.free==day();$('#go').innerHTML=u?'Поймать ещё за 5 🔌':'Поймать приз';
 $('#hint').textContent=hintTxt();
}
const hintTxt=()=>{if(S.free!=day())return'Первая попытка в день бесплатно';const n=new Date(),s=(new Date(n.getFullYear(),n.getMonth(),n.getDate()+1)-n)/1e3|0;return'Бесплатный приз можно поймать через '+pad(s/3600|0)+':'+pad(s%3600/60|0)+':'+pad(s%60)};
let dk=day();setInterval(()=>{$$('[data-x]').forEach(e=>e.textContent='◷ '+left(+e.dataset.x));$('#hint').textContent=hintTxt();if(dk!=day()){dk=day();ui()}},1000);
/* прокрутка призов */
const L=160,SP=185;let zoom=1,lf=0,lp=0,lt=0;let pos=0,spin=null,busy=0,pool=[];
const mod=k=>(k%L+L)%L,rnd=any=>{const a=P.filter(p=>any||p[4]!='v');return a[Math.random()*a.length|0]};
const grp=p=>isKw(p)?'k':p[0][0]=='t'&&p[4]=='m'&&p[0]!='kland'?'t':p[4]=='v'?'v':isFk(p)?'fk':p[0];
let strip=[];
function ok(p,i){for(let j=1;j<=6;j++)for(const q of[strip[mod(i-j)],strip[mod(i+j)]])if(q&&(q==p||j==1&&grp(q)==grp(p)))return 0;return 1}
function resetReel(){strip=Array(L).fill(0);strip[0]=byId('car');for(let i=1;i<L;i++){const c=P.filter(p=>ok(p,i));strip[i]=c.length?c[Math.random()*c.length|0]:rnd(1)}pos=0}
for(let i=0;i<6;i++){const d=document.createElement('div');d.className='it';$('#reel').append(d);pool.push(d)}
function frame(now){
 requestAnimationFrame(frame);
 if(!$('#p-reel').classList.contains('on'))return;
 if(spin){const t=Math.min(1,(now-spin.t0)/spin.dur);pos=spin.a+(spin.b-spin.a)*(1-Math.pow(1-t,3.6));zoom+=((t<.88?0:1)-zoom)*.08;const k=Math.min(1,Math.max(0,(t-.25)/.12));if(k>0)cords(-60+78*(.5-Math.cos(Math.PI*k)/2)+(k==1?6*Math.sin(now/200):0));{const fl=Math.floor(pos);if(fl!=lf){snd.tick((pos-lp)/Math.max(.001,(now-lt)/1e3));lf=fl}lp=pos;lt=now}if(k>0&&!spin.cd){spin.cd=1;snd.cord()}if(t>=1){const w=spin.w;if(spin.sad&&S.snd.sad)snd.sad();spin=null;pos=Math.round(pos);grab(w)}}
 else{zoom+=(1-zoom)*.08;if(!busy)pos+=.004}
 const c=$('#reel').clientHeight/2,f=Math.floor(pos);
 pool.forEach((d,j)=>{const k=f+j-2,p=strip[mod(k)],o=k-pos,a=Math.abs(o);
  if(d.dataset.p!=p[0]){d.dataset.p=p[0];d.innerHTML=art(p)+stk(p)}
  d.style.transform=`translate(calc(-50% + ${Math.sin(k*1.9)*16}px),${c+o*SP+Math.sign(o)*Math.min(a,1)*20*zoom-52}px) scale(${.85+(1-zoom)*.45-.15*Math.min(a,1.7)/1.7+(.25+zoom*.6)*Math.max(0,1-a)}) rotate(${Math.sin(k*2.3)*4}deg)`;
  d.style.opacity=a>2.4?0:1;d.style.zIndex=10-Math.round(a*2)})
}
resetReel();requestAnimationFrame(frame);
function start(){
 if(spin||busy)return;
 const cost=S.free==day()?5:0;if(S.bal<cost)return toast('Не хватает кабелёчков');
 S.bal-=cost;S.free=day();snd.click();
 const w=(S.q.length&&byId(S.q.shift()))||rnd(0),T0=Math.ceil(pos)+80,v=P.filter(p=>p[4]=='v'&&p!=w);
 for(let d=-6;d<=6;d++)if(d&&strip[mod(T0+d)]==w)strip[mod(T0+d)]=rnd(0)==w?P[1]:rnd(0);
 const n=Math.random()<.5?1:-1,nb=w[4]=='v'?P.filter(p=>p[4]!='v'):v;strip[mod(T0)]=w;strip[mod(T0+n)]=nb[Math.random()*nb.length|0];
 [T0-n,T0+2*n].forEach(i=>{const c=P.filter(p=>ok(p,i)&&grp(p)!=grp(strip[mod(i+(i==T0-n?n:-n))]));if(c.length)strip[mod(i)]=c[Math.random()*c.length|0]});
 $('#p-reel').classList.add('spin');save();busy=1;spin={a:pos,b:T0,t0:performance.now(),dur:11500,w,sad:w[4]!='v'};
}
/* шнуры с вилками */
const gm=()=>{const W=$('#cords').clientWidth,r=$('#reel');return{W,cy:r.offsetTop+r.clientHeight/2,tx:W/2-110}};
function cords(x){const{W,cy}=gm(),L=$('#pL'),R=$('#pR'),h=(L.naturalHeight||126)/1.6,w=(L.naturalWidth||538)/1.6,y=cy-.476*h;
 L.style.height=R.style.height=h+'px';
 L.style.transform=`translate(${x+10-w}px,${y}px)`;R.style.transform=`translate(${W-x-10}px,${y}px)`}
function grab(w){
 const{tx}=gm(),t0=performance.now();
 (function st(n){const t=Math.min(1,(n-t0)/1100);cords(18+(tx-18)*(.5-Math.cos(Math.PI*t)/2));if(t<1)requestAnimationFrame(st);else{snd.zap();setTimeout(()=>{show(w);cords(-60)},350)}})(t0);
}
function show(w){isFk(w)?snd.coin():snd.win(w[4]=='v');
 if(isFk(w))S.bal+=FK[w[0]];else S.loot.unshift({id:w[0],x:Date.now()+48*36e5,d:new Date().toLocaleDateString('ru-RU')});resetReel();save();
 const st=Array.from({length:12},()=>`<span class="st" style="left:${Math.random()*95}%;top:${Math.random()*90}%;animation-delay:${Math.random()*1.6}s">✦</span>`).join('');
 $('#ov').innerHTML=`<div class="top"><span></span><span></span><button class="ib f" id="x">×</button></div><h1 class="ttl big">${w[1]}</h1><div class="pa">${st}${art(w)}${stk(w)}</div><div class="txt">${desc(w)}</div><button class="more" id="mr">Подробнее о призе</button><button class="yb" id="ag">Поймать ещё за 5 🔌</button>`;
 $('#ov').classList.add('on');$('#p-reel').classList.add('ovl');$('#p-reel').classList.remove('spin');
 $('#x').onclick=()=>{$('#ov').classList.remove('on');$('#p-reel').classList.remove('ovl');busy=0};
 $('#mr').onclick=()=>toast('Подробности у Анатолия в инстаграме');
 $('#ag').onclick=()=>{$('#ov').classList.remove('on');$('#p-reel').classList.remove('ovl');busy=0};
}
function sheet(i){const l=S.loot[i],p=byId(l.id),b=isKw(p)?'Потратить киловатты':p[0][0]=='t'&&p[4]=='m'?'Потратить баллы':p[0]=='car'?'Забрать автомобиль':p[3]?'К товарам':'Забрать за 1 ₽';
 $('#sh').innerHTML=`<div class="sheet"><div class="sb">${art(p)}${stk(p)}<button class="ib f" id="sx">×</button></div><div class="sc"><h2>Ваш приз: ${p[1]}</h2><small>Получен ${l.d}</small><p>${desc(p)}</p></div><button class="yb" id="sg" style="width:calc(100% - 32px);margin:0 16px">${b}</button></div>`;
 $('#sh').classList.add('on');$('#sh').onclick=e=>{if(e.target.id=='sh'||e.target.id=='sx')$('#sh').classList.remove('on')};$('#sg').onclick=()=>toast('Анатолий уже собирает ваш заказ')}
document.addEventListener('click',e=>{
 const r=e.target.closest('.rw');if(r)return sheet(+r.dataset.i);
 const g=e.target.closest('[data-go]');if(g)return go(g.dataset.go);
 if(e.target.closest('[data-back]'))return back();
 const t=e.target.closest('[data-t]');if(t)toast(t.dataset.t);
});
$('#go').onclick=start;
let taps=0,tt;$('#logo').onclick=()=>{taps++;clearTimeout(tt);tt=setTimeout(()=>taps=0,1500);if(taps>=5)location.href='admin.html'};
window.handleBack=()=>{if($('#ov').classList.contains('on')){$('#x').click();return true}if(stack.length>1){back();return true}return false};document.addEventListener('pointerdown',()=>snd.init());
cords(-60);ui();

const pages=["home","basket","tasks","draws","results","rewards"];
let balance=Number(localStorage.getItem("kabBalance")||325);
let loot=JSON.parse(localStorage.getItem("kabLoot")||"[]");
const today=new Date().toISOString().slice(0,10);
let freeUsed=localStorage.getItem("kabFreeDate")===today;
const outcomes=[{icon:"🫙",name:"Пустая банка",detail:"Сегодня корзинка решила пошутить."},{icon:"🔸",name:"7 кабелёчков",detail:"Баланс пополнен!"},{icon:"🔩",name:"Ржавый гвоздь",detail:"Городская реликвия. Береги его."},{icon:"🪙",name:"3 кабелёчка",detail:"Небольшая, но приятная находка."},{icon:"✨",name:"Золотая вилка",detail:"Редкая находка! Анатолий одобрительно молчит."}];
const $=s=>document.querySelector(s);
function save(){localStorage.setItem("kabBalance",balance);localStorage.setItem("kabLoot",JSON.stringify(loot));localStorage.setItem("kabFreeDate",freeUsed?today:(localStorage.getItem("kabFreeDate")||""));$("#balance").textContent=balance;$("#basketBalance").textContent=balance}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove("show"),2300)}
function showPage(name){if(!pages.includes(name))name="home";pages.forEach(p=>$("#page-"+p).classList.toggle("active",p===name));document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.classList.contains("nav-item")&&b.dataset.page===name));window.scrollTo({top:0,behavior:"smooth"});if(name==="rewards")renderLoot()}
document.addEventListener("click",e=>{const target=e.target.closest("[data-page]");if(target){e.preventDefault();showPage(target.dataset.page)}});
$("#menuBtn").addEventListener("click",()=>toast("Городское меню скоро откроется"));
$("#balanceBtn").addEventListener("click",()=>toast("Кабелёчки — игровая валюта Кабелевска"));
$("#tryBtn").addEventListener("click",()=>{
 const cost=freeUsed?5:0;
 if(balance<cost){toast("Не хватает кабелёчков");return}
 if(cost)balance-=cost;else freeUsed=true;
 const item=outcomes[Math.floor(Math.random()*outcomes.length)];
 if(item.name.includes("кабелёчков")){const n=Number(item.name.match(/\d+/)[0]);balance+=n}
 else if(item.name!=="Пустая банка")loot.unshift({...item,date:new Date().toLocaleDateString("ru-RU")});
 save();
 const box=$("#resultBox");box.hidden=false;box.innerHTML="<span style='font-size:38px'>"+item.icon+"</span><strong>"+item.name+"</strong><span>"+item.detail+"</span>";
 $("#tryBtn").textContent="Попробовать ещё · 5 🔸";
 toast("Вилкошко открыто!");
});
document.querySelectorAll(".task-action").forEach(btn=>btn.addEventListener("click",()=>{if(btn.dataset.done){toast("Это задание уже выполнено");return}const rewards=[3,5,7];balance+=rewards[Number(btn.dataset.task)];btn.dataset.done="yes";btn.textContent="Готово ✓";btn.disabled=true;save();toast("Получено "+rewards[Number(btn.dataset.task)]+" кабелёчков")}));
function renderLoot(){const el=$("#myLoot");if(!loot.length){el.className="empty-state";el.innerHTML="🎒<b>Корзинка пока пуста</b><small>Попробуй удачу в Вилкошке.</small>";return}el.className="loot-list";el.innerHTML=loot.map(x=>"<div><span>"+x.icon+"</span><span>"+x.name+"</span><small>"+x.date+"</small></div>").join("")}
save();showPage("home");
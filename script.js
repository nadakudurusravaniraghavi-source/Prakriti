const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let L=[];try{L=JSON.parse(localStorage.getItem("prakriti")||"[]")}catch(e){}
function calc(){const km=+$("#km").value,f=+$("#md").value,e=+$("#el").value,m=+$("#mt").value;$("#kv").textContent=km;$("#ev").textContent=e;$("#mv").textContent=m;
const t=km*f*365,el=e*12*.7,fd=m*52*2.5,tot=Math.round(t+el+fd),trees=Math.ceil(tot/21);$("#tr").textContent=trees;
$("#rg").style.background=`conic-gradient(#43a047 ${Math.min(100,tot/4000*100)}%,#e0e0e0 0)`;
$("#res").innerHTML=`About <b>${tot} kg CO₂</b> per year<br>Travel ${Math.round(t)} · Electricity ${Math.round(el)} · Food ${Math.round(fd)}`;
const tp=[];if(t>=el&&t>=fd&&t>0)tp.push("Share rides, take bus/train or cycle short trips.");if(el>=t&&el>=fd)tp.push("Switch to LED bulbs, 5-star appliances and switch off idle devices.");if(fd>=t&&fd>=el)tp.push("Try more plant-based meals each week.");tp.push("Plant "+trees+" native saplings to balance this each year.");$("#tips").innerHTML=tp.map(x=>"<li>"+x+"</li>").join("")}
document.querySelectorAll(".box input,.box select").forEach(i=>i.oninput=calc);
function ls(){$("#cnt").textContent=L.length;$("#lst").innerHTML=L.map((l,i)=>`<div class="t"><span>🌱 ${esc(l.s)} · ${esc(l.p)} <small>${l.d}</small></span><button style="margin:0;padding:2px 8px" onclick="rm(${i})">✕</button></div>`).join("")}
window.rm=i=>{L.splice(i,1);sv()};function sv(){try{localStorage.setItem("prakriti",JSON.stringify(L))}catch(e){}ls()}
$("#add").onclick=()=>{if(!$("#sp").value)return;L.unshift({s:$("#sp").value,p:$("#pl").value||"-",d:new Date().toLocaleDateString()});$("#sp").value=$("#pl").value="";sv()};calc();ls();

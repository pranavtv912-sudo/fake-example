const defaults = { sensitivity:[96,92,85,78,65,90], hud:[55,75,60,70], profile:"Balanced", checks:[false,false,false,false,false] };
const profiles = {Balanced:[96,92,85,78,65,90],Aggressive:[100,98,92,85,75,95],Control:[90,85,78,70,55,85]};
const sensNames=["General","Red Dot","2x Scope","4x Scope","Sniper Scope","Free Look"];
const hudNames=["Fire button size","Joystick size","Scope button size","Jump button size"];
const tips=["Enable your phone's built-in Game Mode","Close apps you do not need before playing","Turn on Do Not Disturb","Keep some storage space free","Let your phone cool down if it gets hot"];
let state = load();
function load(){try{return {...defaults,...JSON.parse(localStorage.getItem("ffmaxpro-settings")||"{}")}}catch{return {...defaults}}}
function persist(){localStorage.setItem("ffmaxpro-settings",JSON.stringify(state))}
function toast(msg){const el=document.getElementById("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),1900)}
function makeSliders(target,names,values,min,max,onChange){const root=document.getElementById(target);root.innerHTML="";names.forEach((name,i)=>{const card=document.createElement("div");card.className="slider-card";card.innerHTML=`<div class="slider-head"><label>${name}</label><output class="value">${values[i]}</output></div><input type="range" min="${min}" max="${max}" value="${values[i]}" aria-label="${name}"><div class="range-labels"><span>${min}</span><span>${max}</span></div>`;const input=card.querySelector("input"),out=card.querySelector("output");input.addEventListener("input",()=>{values[i]=Number(input.value);out.value=input.value;onChange(i,Number(input.value));});root.append(card)})}
function renderSensitivity(){makeSliders("sliderList",sensNames,state.sensitivity,0,200,(i,v)=>{state.sensitivity[i]=v;persist()});document.querySelectorAll(".profile").forEach(b=>b.classList.toggle("selected",b.dataset.profile===state.profile))}
function renderHud(){makeSliders("hudSliders",hudNames,state.hud,10,100,(i,v)=>{state.hud[i]=v;updatePreview();persist()});updatePreview()}
function updatePreview(){const selectors=[".fire",".joystick",".scope",".jump"];state.hud.forEach((v,i)=>{const el=document.querySelector(selectors[i]);const base=[57,55,35,32][i];const size=Math.round(base*(v/60));el.style.width=size+"px";el.style.height=size+"px"})}
function renderChecks(){const root=document.getElementById("checklist");root.innerHTML="";tips.forEach((tip,i)=>{const label=document.createElement("label");label.className="check-item"+(state.checks[i]?" done":"");label.innerHTML=`<input type="checkbox" ${state.checks[i]?"checked":""}><span>${tip}</span>`;label.querySelector("input").addEventListener("change",e=>{state.checks[i]=e.target.checked;persist();renderChecks();updateProgress()});root.append(label)});updateProgress()}
function updateProgress(){const n=state.checks.filter(Boolean).length;document.getElementById("progressCount").textContent=`${n}/5`;document.getElementById("progressBar").style.width=(n/5*100)+"%"}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b===btn));document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===btn.dataset.tab))}));
document.querySelectorAll(".profile").forEach(btn=>btn.addEventListener("click",()=>{state.profile=btn.dataset.profile;state.sensitivity=[...profiles[state.profile]];persist();renderSensitivity()}));
document.getElementById("resetSensitivity").addEventListener("click",()=>{state.sensitivity=[...profiles[state.profile]];persist();renderSensitivity();toast("Sensitivity reset")});
document.getElementById("saveSensitivity").addEventListener("click",()=>{persist();toast("Sensitivity profile saved on this device")});
document.getElementById("resetHud").addEventListener("click",()=>{state.hud=[...defaults.hud];persist();renderHud();toast("HUD values reset")});
document.getElementById("copyHud").addEventListener("click",async()=>{const text="FF MAX PRO — HUD plan\n"+hudNames.map((n,i)=>`${n}: ${state.hud[i]}%`).join("\n");try{await navigator.clipboard.writeText(text);toast("HUD values copied")}catch{toast("Clipboard unavailable in this browser")}});
renderSensitivity();renderHud();renderChecks();
let deferredPrompt;const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});
installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}

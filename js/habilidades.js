import {localText} from "./idioma.js?v=27";
export const skills=[["cultivo","Cultivo","🌱"],["pesca","Pesca","🎣"],["coleta","Coleta","🌿"],["mineracao","Mineração","⛏️"],["combate","Combate","⚔️"]];
const bound=n=>Math.max(0,Math.min(10,Math.trunc(Number(n)||0)));
export const skillSum=s=>skills.reduce((n,[k])=>n+bound(s.levels[k]),0);
export const skillLevel=s=>s.confirmed?Math.floor(skillSum(s)/2):s.legacy;
export function normalizeSkills(raw,old){
 return {levels:Object.fromEntries(skills.map(([k])=>[k,bound(raw?.levels?.[k])])),confirmed:raw?raw.confirmed===true:!old,legacy:Math.max(0,Math.min(25,Math.trunc(Number(raw?.legacy??old)||0)))};
}
export function mountSkills({state,ready,onChange}){
 const root=document.getElementById("skills-panel");
 const form=document.createElement("form");form.className="skills-grid";
 const selects={};
 for(const [key,name,icon] of skills){
  const label=document.createElement("label");label.className="skill-card";
  const title=document.createElement("strong");localText(title,icon+" "+name);
  const select=document.createElement("select");select.setAttribute("aria-label","Nível de "+name);
  for(let n=0;n<=10;n++){const o=document.createElement("option");o.value=n;localText(o,"Nível "+n);select.append(o)}
  select.value=state.skills.levels[key];select.disabled=!ready;selects[key]=select;
  const bar=document.createElement("progress");bar.max=10;bar.value=Number(select.value);bar.setAttribute("aria-label",name);
  select.addEventListener("change",()=>{bar.value=Number(select.value);preview()});
  label.append(title,bar,select);form.append(label);
 }
 const summary=document.createElement("p");summary.className="note";summary.setAttribute("aria-live","polite");
 const save=document.createElement("button");save.className="primary";save.type="submit";localText(save,"Salvar habilidades");save.disabled=!ready;
 const preview=()=>{const sum=Object.values(selects).reduce((n,x)=>n+Number(x.value),0);summary.textContent="Níveis informados: "+sum+"/50 · Nível do fazendeiro: "+Math.floor(sum/2)+"/25"+(!state.skills.confirmed?" · Contagem anterior preservada ("+state.skills.legacy+"/25) até salvar.":"")};
 form.addEventListener("submit",e=>{e.preventDefault();if(!ready)return;state.skills.levels=Object.fromEntries(Object.entries(selects).map(([k,x])=>[k,bound(x.value)]));state.skills.confirmed=true;state.counts.level=skillLevel(state.skills);onChange();preview()});
 form.append(summary,save);root.append(form);preview();
}

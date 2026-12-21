const base=new URL("../",document.currentScript.src);
if("serviceWorker" in navigator&&location.protocol==="https:")window.addEventListener("load",()=>navigator.serviceWorker.register(new URL("sw.js",base)).catch(()=>{}));

let installPrompt=null;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;document.querySelectorAll("[data-install]").forEach(b=>b.hidden=false)});
document.querySelectorAll("[data-install]").forEach(b=>b.addEventListener("click",async()=>{if(!installPrompt)return;await installPrompt.prompt();installPrompt=null;document.querySelectorAll("[data-install]").forEach(x=>x.hidden=true)}));
window.addEventListener("appinstalled",()=>document.querySelectorAll("[data-install]").forEach(b=>b.hidden=true));

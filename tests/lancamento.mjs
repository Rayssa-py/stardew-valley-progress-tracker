// Execute: node tests/lancamento.mjs
import assert from "node:assert/strict";
import {traduzirErro} from "../js/auth-errors.js";
assert.match(traduzirErro({status:500,message:"Error sending confirmation email"},"cadastro"), /envio de e-mails/);
assert.match(traduzirErro({status:500,message:"no such host"},"recuperacao"), /temporariamente/);
assert.match(traduzirErro({status:429},"reenvio"), /Muitas tentativas/);
assert.match(traduzirErro({code:"invalid_credentials"}), /incorretos/);
assert.match(traduzirErro({message:"Failed to fetch"}), /internet/);
assert.ok(!traduzirErro({status:500,message:"smtp secret example"},"cadastro").includes("secret"));
console.log("OK: mensagens públicas de autenticação.");
import {normalizeDay,readBackup,backupFile,mergeGameSave,readGameSave} from "../js/lancamento-dados.js";
const xmlNode=(localName,textContent="",children=[])=>({localName,textContent,children});
const n=xmlNode;
const player=n("player","",[n("name","Teste"),n("farmName","Teste"),n("farmingLevel","10"),n("combatLevel","4"),n("friendshipData","",[n("item","",[n("key","",[n("string","Abigail")]),n("value","",[n("Friendship","",[n("Points","1250")])])])]),n("houseUpgradeLevel","2"),n("secretNotesSeen","",[n("int","13"),n("int","1004")])]);
class Parser{parseFromString(){return {documentElement:n("SaveGame","",[player,n("year","2"),n("currentSeason","fall"),n("dayOfMonth","11")]),querySelector:()=>null}}}
const imported=readGameSave("<SaveGame/>",["Abigail"],Parser);
assert.equal(imported.levels.cultivo,10);assert.equal(imported.hearts.Abigail,5);assert.deepEqual(imported.recados,[13]);assert.deepEqual(imported.diario,[4]);assert.equal(imported.date.season,"Outono");
assert.throws(()=>readGameSave("<!DOCTYPE SaveGame>",[],Parser));
class Bad{parseFromString(){return {documentElement:n("SaveGameInfo"),querySelector:()=>null}}}
assert.throws(()=>readGameSave("<SaveGameInfo/>",[],Bad));
const state={skills:{levels:{cultivo:2,pesca:5,coleta:4,mineracao:5,combate:4},confirmed:true,legacy:0},hearts:{Abigail:8},extras:{house:2},notes:{secret:[1],journal:[1],solved:[13]},gameDay:{season:"Primavera",day:5,year:2}};
const clone=x=>JSON.parse(JSON.stringify(x));
const merged=mergeGameSave(state,imported,clone);
assert.equal(merged.skills.levels.cultivo,10);assert.equal(merged.skills.levels.pesca,5);assert.equal(merged.hearts.Abigail,8);assert.equal(merged.extras.house,2);
assert.deepEqual(merged.notes.secret,[1,13]);assert.deepEqual(merged.notes.solved,[13]);assert.deepEqual(merged.notes.journal,[1,4]);assert.equal(state.skills.levels.cultivo,2);
assert.deepEqual(readBackup(JSON.stringify(backupFile(state)),clone),state);assert.throws(()=>readBackup('{"state":{}}',clone));assert.equal(normalizeDay({day:99,year:0,season:"?"}).day,28);
console.log("OK: XML sintético, proteção de dados legados, backup e calendário.");


import {translate} from "../js/idioma.js";
assert.equal(translate("Entrar","en"),"Sign in");
assert.equal(translate(traduzirErro({code:"invalid_credentials"}),"en"),"Incorrect email or password.");
assert.equal(translate("Reenviar em 42s","en"),"Resend in 42s");
assert.equal(translate("Tom 3","en"),"Tone 3");
assert.equal(translate("Entrar","pt"),"Entrar");
assert.equal(translate("nome de usuário arbitrário","en"),"nome de usuário arbitrário");
console.log("OK: localização de autenticação, opções e contadores.");
import {rasterRuns,renderItemPixels,renderPortraitPixels} from "../js/pixel-icons.js";
for(const data of [renderItemPixels("Chirívia","shipping"),renderItemPixels("Atum","fishing"),renderPortraitPixels("Abigail")]){
 const runs=[...rasterRuns(data.pixels,data.size)],output=Array(data.size*data.size).fill(null);
 for(const {x,y,width,color} of runs)for(let i=x;i<x+width;i++)output[y*data.size+i]=color;
 assert.deepEqual(output,data.pixels.map(x=>x||null));
 assert.ok(runs.length<data.pixels.filter(Boolean).length);
 console.log("OK: raster idêntico; "+data.pixels.filter(Boolean).length+" pixels opacos em "+runs.length+" chamadas de desenho.");
}

// Verifica pares estáticos de texto/fundo escolhidos para o formulário. Não substitui auditoria visual.
import {readFileSync} from "node:fs";
const loginCSS=readFileSync(new URL("../css/login.css",import.meta.url),"utf8");
function luminance(hex){const c=hex.slice(1).match(/../g).map(v=>{const s=parseInt(v,16)/255;return s<=.04045?s/12.92:((s+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function ratio(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function colorOf(rule,property){const start=loginCSS.lastIndexOf(rule+"{");assert.ok(start>=0,rule);const end=loginCSS.indexOf("}",start);const color=loginCSS.slice(start,end).match(new RegExp("(?:^|[;{])"+property+":(#[0-9a-f]{6})","i"));assert.ok(color,rule);return color[1]}
for(const [fg,bg] of [[colorOf(".descricao,.divisor p","color"),"#ffe2a8"],[colorOf(".campo input::placeholder","color"),"#fff0cd"],["#fff6ce",colorOf(".botao-entrar","background-color")],["#fff6ce",colorOf(".botao-entrar:hover:not(:disabled)","background-color")],[colorOf(".recuperar-senha button:hover,.botao-voltar:hover","color"),"#ffe2a8"]])assert.ok(ratio(fg,bg)>=4.5,[fg,bg,ratio(fg,bg)]);
console.log("OK: pares de contraste selecionados >= 4,5:1.");

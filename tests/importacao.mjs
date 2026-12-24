import assert from "node:assert/strict";
import {saveCatalogs,standardBundleSpecs} from "../js/save-catalogos.js";
import {catalogs} from "../js/catalogos.js";
import {museumItems} from "../js/colecoes-dados.js";
import {resolveSchedule,specialResidents} from "../js/rotinas-dados.js";
import {normalize,bundles} from "../js/progresso-dados.js";
import {mergeGameSave} from "../js/lancamento-dados.js";
for(const [key,table] of Object.entries(saveCatalogs)){
 const expected=key==="museum"?museumItems.map(x=>x.name):catalogs[key];
 assert.deepEqual(Object.values(table).sort(),[...expected].sort(),key);
}
assert.equal(Object.keys(standardBundleSpecs).length,bundles.length);
for(const b of bundles)assert.equal(standardBundleSpecs[b.id][1].split(" ").length/3,b.items.length,b.id);
const data=normalize({catalogs:{shipping:{selected:["Abóbora"],unassigned:3}},walnuts:{items:{"volcano-rocks":3},unassigned:2}});
const parsed={levels:{cultivo:10},hearts:{Abigail:5},house:null,date:null,recados:[],diario:[],collections:{shipping:["Chirívia","Abóbora"]},museum:["Quartzo"],walnuts:20,bundles:{"summer-forage":[1]}};
const merged=mergeGameSave(data,parsed,normalize);
assert.deepEqual(merged.catalogs.shipping,{selected:["Abóbora","Chirívia"],unassigned:2});
assert.equal(merged.walnuts.items["volcano-rocks"],3);assert.equal(merged.counts.walnuts,20);
assert.deepEqual(merged.museum,["Quartzo"]);assert.deepEqual(merged.bundles["summer-forage"],[1]);assert.deepEqual(data.catalogs.shipping.selected,["Abóbora"]);
assert.deepEqual(mergeGameSave(merged,parsed,normalize),merged); // repetir não duplica
assert.equal(resolveSchedule("Kent",{year:1}).label,"Indisponível no primeiro ano");
assert.match(resolveSchedule("Abigail",{season:"spring",day:4}).route,/clínica/);
assert.match(resolveSchedule("Abigail",{season:"spring",day:13}).label,/festival/i);
assert.match(resolveSchedule("Harvey",{season:"summer",day:2}).route,/Consultório/);
assert.equal(specialResidents.length,12);
console.log("OK: cobertura dos catálogos, mesclagem, repetição, conjuntos e rotinas.");
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {readGameSave} from "../js/lancamento-dados.js";
const path=fileURLToPath(new URL("./save-fixture.xml",import.meta.url));
const parsedRoot=JSON.parse(execFileSync("python3",["-c",`import json,sys,xml.etree.ElementTree as ET
def node(e): return dict(localName=e.tag.split('}')[-1],textContent=''.join(e.itertext()),children=[node(c) for c in e],xmlType=e.attrib.get('{http://www.w3.org/2001/XMLSchema-instance}type'))
print(json.dumps(node(ET.parse(sys.argv[1]).getroot())))`,path],{encoding:"utf8"}));
function hydrate(n){n.getAttributeNS=()=>n.xmlType??null;for(const c of n.children)hydrate(c);return n}
class FixtureParser{parseFromString(){return {documentElement:hydrate(parsedRoot),querySelector:()=>null}}}
const xmlResult=readGameSave("<SaveGame/>",["Abigail"],FixtureParser);
assert.deepEqual(xmlResult.collections.shipping,["Chirívia","Cenoura"]);
assert.deepEqual(xmlResult.collections.fishing,["Baiacu","Gobi"]);
assert.deepEqual(xmlResult.collections.cooking,["Ovo Frito"]);
assert.deepEqual(xmlResult.collections.crafting,["Baú"]);
assert.deepEqual(xmlResult.museum,["Pergaminho dos Anões I"]);
assert.deepEqual(xmlResult.bundles,{"summer-forage":[1]});
assert.equal(xmlResult.walnuts,20);
assert.equal(xmlResult.unknown.shipping,1);
console.log("OK: XML sintético serializado, IDs qualificados, entregas remisturadas ignoradas e saldo de nozes.");

assert.deepEqual(xmlResult.unknownIds.shipping,["(BC)24"]); // Diagnóstico local, não altera a mesclagem.
assert.deepEqual(xmlResult.outsideShipping,[{id:"147",name:"Arenque"},{id:"702",name:"Esquálio"},{id:"131",name:"Sardinha"},{id:"142",name:"Carpa"},{id:"700",name:"Peixe-gato-cabeçudo"}]);
const mergedXml=mergeGameSave(normalize(),xmlResult,normalize);
assert.deepEqual(mergedXml.catalogs.shipping.selected,["Chirívia","Cenoura"]);
assert.deepEqual(mergedXml.catalogs.fishing.selected,["Baiacu","Gobi"]); // Venda não comprova captura.
console.log("OK: cinco códigos de pesca fora da meta de remessas, sem inflar o progresso; IDs desconhecidos permanecem separados.");

import {englishItem,hasEnglishItem} from "../js/catalogos-en.js";
for(const category of ["shipping","museum","fishing","cooking","crafting"]) for(const name of Object.values(saveCatalogs[category])) assert.ok(hasEnglishItem(category,name),`${category}: ${name}`);
assert.equal(englishItem("shipping","Chirívia"),"Parsnip");
assert.equal(englishItem("museum","Pergaminho dos Anões I"),"Dwarf Scroll I");
console.log("OK: 551 entradas de coleções possuem aliases em inglês (IDs e nomes salvos preservados).");
assert.equal(englishItem("fishing","Baiacu"),"Pufferfish");
assert.equal(englishItem("cooking","Ovo Frito"),"Fried Egg");
assert.equal(englishItem("crafting","Baú"),"Chest");

// Toda a informação de referência exibida nas quatro fichas tem uma tradução explícita.
import {craftGuide,craftOrigins} from "../js/colecoes-dados.js";
import {fishGuide,recipeGuide,ingredientOrigins} from "../js/guias-dados.js";
import {englishGuideText,hasGuideTranslation,englishIngredient,hasIngredientTranslation,ingredientList,fishSource} from "../js/guias-en.js";
for(const c of Object.values(craftGuide)){
 for(const value of [c.category,c.unlock,c.alternative?.unlock].filter(Boolean))assert.ok(hasGuideTranslation(value),value);
 for(const [name] of [...c.materials,...(c.alternative?.materials||[])])assert.ok(hasIngredientTranslation(name),name);
}
for(const value of [...Object.values(craftOrigins),...Object.values(ingredientOrigins)])assert.ok(hasGuideTranslation(value),value);
for(const [name,fish] of Object.entries(fishGuide)){
 assert.ok(hasEnglishItem("fishing",name),name);
 for(const value of [fish.place,fish.weather,fish.method,fish.note,...fish.seasons].filter(Boolean))assert.ok(hasGuideTranslation(value),value);
 assert.ok(/^[0-9:– /]+$/.test(fish.time)||hasGuideTranslation(fish.time),fish.time);
}
for(const r of Object.values(recipeGuide)){
 for(const value of [r.unlock,r.buff].filter(Boolean))assert.ok(hasGuideTranslation(value),value);
 for(const [name] of r.ingredients)assert.ok(hasIngredientTranslation(name),name);
 if(r.duration&&!/^\d+min(?:\d+s)?$/.test(r.duration))assert.ok(hasGuideTranslation(r.duration),r.duration);
}
for(const m of museumItems){assert.ok(hasGuideTranslation(m.where),m.where);assert.ok(hasGuideTranslation(m.category),m.category)}
assert.equal(englishGuideText("Feiticeiro (Pedido Especial)"),"Wizard (Special Order)");
assert.equal(englishGuideText("Consumíveis"),"Consumables");
assert.equal(englishGuideText(craftOrigins["Asa de Morcego"]),"Bats in the Mines.");
assert.equal(englishIngredient("Gosma"),"Slime");
assert.deepEqual(ingredientList([["Asa de Morcego",30],["Gosma",30]]),{pt:"30× Asa de Morcego · 30× Gosma",en:"30× Bat Wing · 30× Slime"});
assert.ok(fishSource(fishGuide["Baiacu"]).en.includes("Ginger Island"));console.log("OK: traduções dos dados de fabricação, pesca, receitas e museu, incluindo materiais, fontes, categorias e desbloqueios.");

// Dados de perfil e pets de saves sintéticos legados/modernos. Não reproduz sprites.
import {normalizarAvatar} from "../js/avatar.js";
import {readColor,importedPetVariant} from "../js/save-perfil.js";
assert.equal(xmlResult.profile.playerName,"Teste");
assert.equal(xmlResult.profile.farmType,"prado");
assert.equal(xmlResult.profile.favoriteThing,"Girassóis");
assert.equal(xmlResult.profile.colors.corCabelo,"#214263");
assert.equal(xmlResult.profile.colors.corCalca,"#132a4e");
assert.equal(xmlResult.profile.styles.cabelo,42);
assert.equal(xmlResult.profile.multiplayer,true);
assert.deepEqual(xmlResult.profile.pets,[{type:"gato",name:"Lua",breed:4},{type:"cachorro",name:"Sol",breed:2}]);
assert.equal(importedPetVariant(xmlResult.profile.pets[0]),4);
assert.equal(normalizarAvatar({petVariant:4,petName:"Lua",pets:xmlResult.profile.pets}).petName,"Lua");
assert.equal(normalizarAvatar({petVariant:99}).petVariant,0);
assert.equal(normalizarAvatar({corPelePersonalizada:"#abcdef"}).corPelePersonalizada,"#abcdef");
assert.equal(normalizarAvatar({corPelePersonalizada:"bad"}).corPelePersonalizada,undefined);
assert.equal(readColor({children:[{localName:"PackedValue",textContent:"4278190335"}]}),"#ff0000");
assert.equal(readColor({children:[{localName:"R",textContent:"999"}]}),null);
assert.equal(mergedXml.skills.levels.cultivo,10);
console.log("OK: perfil, RGB, referência de estilo, gatos/cães modernos e legados, anfitrião e cores personalizadas.");

const rainySeb=resolveSchedule("Sebastian",{season:"spring",weekday:"wed",weather:"rain"});assert.equal(rainySeb.alternatives.length,1);assert.match(rainySeb.route,/Cais/);assert.match(rainySeb.alternatives[0],/Saloon/);
assert.match(resolveSchedule("Willy",{weekday:"sat",weather:"rain"}).note,/peixaria/);
assert.match(resolveSchedule("Marnie",{weekday:"mon"}).note,/Rancho/);
console.log("OK: alternativas de chuva e exceções de lojas.");

import {walnuts,islandRegions,walnutMethods} from "../js/ilha-dados.js";
import {secretNotes,journalScraps} from "../js/segredos-dados.js";
import {contentEN} from "../js/idioma-conteudo.js";
for(const w of walnuts)for(const value of [w.title,w.where,w.zone])assert.ok(Object.hasOwn(contentEN,value),value);
for(const r of islandRegions)assert.ok(Object.hasOwn(contentEN,r.name),r.name);
for(const m of Object.values(walnutMethods))assert.ok(Object.hasOwn(contentEN,m.name),m.name);
for(const n of [...secretNotes,...journalScraps])for(const value of [n.title,n.hint,n.area])assert.ok(Object.hasOwn(contentEN,value),value);
assert.equal(walnuts.length,67);
assert.equal(walnuts.reduce((total,w)=>total+w.max,0),130);
assert.equal(secretNotes.length+journalScraps.length,38);
assert.match(resolveSchedule("Clint",{weekday:"fri",center:"yes"}).route,/caldeira/);
assert.doesNotMatch(resolveSchedule("Clint",{weekday:"fri",center:"no"}).route,/caldeira/);
assert.match(resolveSchedule("Clint",{weekday:"fri"}).alternatives[0],/caldeira/);
assert.match(resolveSchedule("Clint",{season:"winter",day:16,center:"yes"}).label,/Consulta/);
assert.match(resolveSchedule("Pam",{bus:"yes"}).route,/10:00 Ponto de ônibus/);
assert.doesNotMatch(resolveSchedule("Pam",{bus:"no"}).route,/10:00 Ponto de ônibus/);
assert.match(resolveSchedule("Pierre",{weekday:"wed",center:"yes"}).note,/09:00 às 17:00/);
assert.match(resolveSchedule("Leah",{weekday:"mon"}).route,/11:00 Armazém/);
assert.match(resolveSchedule("Leah",{weather:"rain"}).route,/16:00 Sai para o Saloon/);
assert.match(resolveSchedule("Shane",{weekday:"thu",joja:"closed"}).route,/09:00 Cozinha/);
console.log("OK: traduções das 67 fontes, 38 recados/fragmentos e condições de horários.");

import * as expansions from "../js/expansoes-dados.js";
import {giftTastes,universalGifts} from "../js/presentes.js";
import {expansionEN,giftEN,giftRuleEN} from "../js/idioma-v1.js";
import {scenariosFor,nightVisitors,desertVisitors} from "../js/rotinas-especiais.js";
for(const group of ["mastery","books","powers","qi","buildings","house","renovations","achievements"])for(const row of expansions[group]){
 for(const field of ["name","detail","group","materials","source"]){if(row[field]&&field!=="source"||row[field]&&field==="source"&&group!=="mastery")assert.ok(Object.hasOwn(expansionEN,row[field]),group+" "+row[field]);}
 for(const o of row.objectives||[])assert.ok(Object.hasOwn(expansionEN,o.label),o.label);
}
for(const tastes of [...Object.values(giftTastes),universalGifts])for(const level of Object.values(tastes)){
 for(const item of level.items)assert.ok(Object.hasOwn(giftEN,item),item);
 for(const rule of level.rules)assert.ok(Object.hasOwn(giftRuleEN,rule),rule);
}
assert.ok(giftTastes.Sam.hate.items.includes("Minério de Irídio"));
assert.ok(giftTastes.Vincent.dislike.items.includes("Inhame"));
assert.equal(giftEN["Minério de Irídio"],"Iridium Ore");
assert.ok(!Object.keys(giftEN).some(x=>x==="Name"||x.includes("[[")));
assert.match(resolveSchedule("Harvey",{season:"summer",weather:"green",year:1}).route,/Saloon/);
assert.match(resolveSchedule("Harvey",{season:"summer",weather:"green",year:2}).label,/anos seguintes/);
assert.equal(resolveSchedule("Leah",{season:"winter",day:15}).eventPage,"Night_Market");
assert.match(resolveSchedule("Sandy",{season:"fall",day:15,bus:"yes"}).route,/13:00 Passeio/);
assert.match(resolveSchedule("Harvey",{season:"spring",day:15,bus:"yes"}).route,/Posto médico/);
assert.match(resolveSchedule("Robin",{scenario:"construction",weather:"rain"}).route,/Obra na fazenda/);
assert.match(resolveSchedule("Krobus",{scenario:"roommate",weather:"rain"}).route,/Varanda/);
assert.match(resolveSchedule("Leo",{scenario:"moved",weekday:"tue"}).route,/Museu/);
assert.match(resolveSchedule("Abigail",{scenario:"lowFriendship",season:"summer",day:25}).route,/Sebastian/);
assert.match(resolveSchedule("Harvey",{scenario:"resort",weekday:"mon"}).route,/11:00 Resort/);
assert.match(resolveSchedule("Harvey",{scenario:"resort",weekday:"tue"}).label,/não garantida/);
assert.match(resolveSchedule("Leah",{scenario:"vendor",season:"winter",day:15}).label,/indisponível/);
assert.match(resolveSchedule("Leah",{scenario:"married",season:"winter",day:15}).label,/casamento/);
assert.ok(scenariosFor("Robin").includes("construction"));
assert.ok(nightVisitors[17].includes("Sam")&&desertVisitors[16].includes("Robin"));
console.log("OK: todos os textos de expansões e presentes, festivais e situações especiais.");

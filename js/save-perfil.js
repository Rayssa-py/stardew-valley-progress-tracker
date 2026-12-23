// Leitura local de campos de perfil. IDs de sprites não correspondem aos desenhos originais do Tracker.
const children=node=>Array.from(node?.children||[]);
const child=(node,key)=>children(node).find(n=>n.localName===key);
const value=(node,key)=>child(node,key)?.textContent?.trim();
export const boundedName=(v,max)=>typeof v==="string"?Array.from(v.replace(/[\u0000-\u001f\u007f]/g," ").trim()).slice(0,max).join(""):"";
const integer=x=>typeof x==="string"&&/^\d{1,6}$/.test(x)?Number(x):null;
const type=x=>["Cat","cat"].includes(x)?"gato":["Dog","dog"].includes(x)?"cachorro":null;
export function readColor(node){
 if(!node)return null;
 const rgb=["R","G","B"].map(k=>integer(value(node,k)));
 if(rgb.every(x=>x!==null&&x<=255))return "#"+rgb.map(x=>x.toString(16).padStart(2,"0")).join("");
 const packed=value(node,"PackedValue");
 if(/^\d{1,10}$/.test(packed??"")&&Number(packed)<=4294967295){
  const n=Number(packed);return "#"+[n&255,(n>>>8)&255,(n>>>16)&255].map(x=>x.toString(16).padStart(2,"0")).join("");
 }
 return null;
}
const farmTypes=["padrao","rio","floresta","colina","selvagem","quatro-cantos","praia","prado"];
const styleFields={pele:"skin",cabelo:"hair",camisa:"shirt",calca:"pants",acessorio:"accessory"};
export function readSaveProfile(root,player){
 const profile={playerName:boundedName(value(player,"name"),50),farmName:boundedName(value(player,"farmName"),60),favoriteThing:boundedName(value(player,"favoriteThing"),60),farmType:farmTypes[integer(value(root,"whichFarm")??value(player,"whichFarm"))]||null,colors:{},styles:{},pets:[],preferred:null,version:boundedName(value(root,"gameVersion")??value(player,"gameVersion"),18),multiplayer:children(child(root,"farmhands")).length>0};
 for(const [k,tag] of Object.entries({corCabelo:"hairstyleColor",corOlhos:"newEyeColor",corCalca:"pantsColor"})){
  const c=readColor(child(player,tag));if(c)profile.colors[k]=c;
 }
 // Alguns saves modernos armazenam a cor da roupa no item equipado.
 const shirt=child(player,"shirtItem"),shirtColor=readColor(child(shirt,"clothesColor"));
 if(shirtColor)profile.colors.corCamisaPersonalizada=shirtColor;
 for(const [k,tag] of Object.entries(styleFields)){
  const v=value(player,tag);if(/^-?\d{1,6}$/.test(v??""))profile.styles[k]=Number(v);
 }
 for(const [k,tag] of [["camisa","shirtItem"],["calca","pantsItem"],["acessorio","hat"]]){
  const item=child(player,tag),id=value(item,"itemId")??value(item,"which");
  if(typeof id==="string"&&/^[A-Za-z0-9_.() -]{1,35}$/.test(id))profile.styles[k]=id;
 }
 const pref=type(value(player,"whichPetType"))||(value(player,"catPerson")==="true"?"gato":value(player,"catPerson")==="false"?"cachorro":null);
 if(pref)profile.preferred={type:pref,breed:integer(value(player,"whichPetBreed"))};
 // 1.5 serializa Cat/Dog, 1.6 Pet com petType; somente NPCs reais, não preferências.
 const seen=new Set();
 for(const loc of children(child(root,"locations")))for(const npc of children(child(loc,"characters"))){
  const xmlType=npc.getAttributeNS?.("http://www.w3.org/2001/XMLSchema-instance","type")??npc.getAttribute?.("xsi:type")??npc.localName;
  if(!["Pet","Cat","Dog"].includes(xmlType))continue;
  const kind=type(value(npc,"petType"))||type(xmlType);
  if(!kind)continue;
  const name=boundedName(value(npc,"name"),28),breed=integer(value(npc,"breed")??value(npc,"whichBreed"));
  const key=JSON.stringify([kind,name,breed]);if(seen.has(key))continue;seen.add(key);
  if(profile.pets.length<6)profile.pets.push({type:kind,name,breed});
 }
 return profile;
}
// As pelagens do rastreador são interpretações; o índice do jogo é somente uma referência.
export function importedPetVariant(p){return Number.isInteger(p?.breed)&&p.breed>=0&&p.breed<5?p.breed:0}

import {supabase} from "./supabase.js";
export const tiposFazenda={"padrao":"Padrão","rio":"Entre rios","floresta":"Floresta","colina":"Colinas","selvagem":"Remota","quatro-cantos":"Quatro cantos","praia":"Praia","prado":"Prado"};
export const animais={gato:"Gato",cachorro:"Cachorro",nenhum:"Ainda não escolhi"};
const fields="id,user_id,player_name,farm_name,favorite_thing,pet,farm_type,avatar,created_at";
export const validFarmId=id=>typeof id==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
export function farmIdFromURL(){const id=new URLSearchParams(location.search).get("farm");return validFarmId(id)?id:null}
export function dashboardURL(id){const u=new URL("dashboard.html",location.href);u.searchParams.set("v","17");u.searchParams.set("farm",id);return u.href}
export function editFarmURL(id){const u=new URL("fazenda.html",location.href);u.searchParams.set("v","17");if(id)u.searchParams.set("farm",id);return u.href}
export function minhasFazendasURL(){return new URL("fazendas.html?v=17",location.href).href}
export function listarFazendas(userId){return supabase.from("farms").select(fields).eq("user_id",userId).order("created_at",{ascending:true})}
export function buscarPerfil(userId,farmId){return supabase.from("farms").select(fields).eq("user_id",userId).eq("id",farmId).maybeSingle()}
export function salvarPerfil(userId,dados,farmId,newId=null){
 const row={player_name:dados.player_name,farm_name:dados.farm_name,favorite_thing:dados.favorite_thing,pet:dados.pet,farm_type:dados.farm_type,avatar:dados.avatar};
 if(farmId)return supabase.from("farms").update(row).eq("user_id",userId).eq("id",farmId).select("id").single();
 return supabase.from("farms").insert({...row,user_id:userId,...(newId?{id:newId}:{})}).select("id").single();
}
export function mensagemPerfil(error){
 if(["PGRST205","42P01"].includes(error?.code))return "A atualização de múltiplas fazendas ainda precisa da migração do Supabase. Nenhum dado anterior foi apagado.";
 if(["42501","PGRST301","PGRST116"].includes(error?.code))return "Não foi possível acessar essa fazenda. Verifique a conta ou volte à seleção.";
 return "Não foi possível acessar os dados da fazenda. Verifique sua conexão e tente novamente.";
}

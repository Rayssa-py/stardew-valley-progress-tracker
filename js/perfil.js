import { supabase } from "./supabase.js";

export const tiposFazenda = {"padrao":"Padrão","rio":"Entre rios","floresta":"Floresta","colina":"Colinas","selvagem":"Remota","quatro-cantos":"Quatro cantos","praia":"Praia","prado":"Prado"};
export const animais = {gato:"Gato",cachorro:"Cachorro",nenhum:"Ainda não escolhi"};

export async function buscarPerfil(userId) {
    return supabase.from("farm_profiles")
        .select("user_id,player_name,farm_name,favorite_thing,pet,farm_type,avatar")
        .eq("user_id",userId).maybeSingle();
}

export async function salvarPerfil(userId, dados) {
    return supabase.from("farm_profiles").upsert({
        user_id:userId,
        player_name:dados.player_name,
        farm_name:dados.farm_name,
        favorite_thing:dados.favorite_thing,
        pet:dados.pet,
        farm_type:dados.farm_type,
        avatar:dados.avatar
    },{onConflict:"user_id"});
}

export function mensagemPerfil(error) {
    if(["PGRST205","42P01"].includes(error?.code))return "A personalização ainda está sendo configurada no banco de dados. Tente novamente mais tarde.";
    if(["42501","PGRST301"].includes(error?.code))return "Não foi possível autorizar o acesso à fazenda. Entre novamente ou tente mais tarde.";
    return "Não foi possível acessar os dados da fazenda. Verifique sua conexão e tente novamente.";
}

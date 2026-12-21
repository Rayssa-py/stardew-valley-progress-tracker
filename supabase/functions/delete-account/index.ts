import { createClient } from "npm:@supabase/supabase-js@2";
const origin="https://rayssa-py.github.io";
Deno.serve(async req=>{
 const cors={"Access-Control-Allow-Origin":origin,"Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS","Content-Type":"application/json","Cache-Control":"no-store","Vary":"Origin"};
 const respond=(status:number,body:object)=>new Response(JSON.stringify(body),{status,headers:cors});
 if(req.headers.get("origin")&&req.headers.get("origin")!==origin)return respond(403,{error:"origin"});
 if(req.method==="OPTIONS")return new Response(null,{status:204,headers:cors});
 if(req.method!=="POST")return respond(405,{error:"method"});
 const auth=req.headers.get("Authorization");if(!auth?.startsWith("Bearer "))return respond(401,{error:"auth"});
 let body;try{body=await req.json()}catch{return respond(400,{error:"body"})}
 if(body?.confirmation!=="EXCLUIR")return respond(400,{error:"confirmation"});
 const url=Deno.env.get("SUPABASE_URL"),secret=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!url||!secret)return respond(503,{error:"configuration"});
 const admin=createClient(url,secret,{auth:{autoRefreshToken:false,persistSession:false}});
 // Nunca aceitar ID do corpo: somente a identidade comprovada pelo token.
 const {data,error}=await admin.auth.getUser(auth.slice(7));if(error||!data.user)return respond(401,{error:"auth"});
 const result=await admin.auth.admin.deleteUser(data.user.id);
 if(result.error)return respond(500,{error:"delete_failed"});
 return respond(200,{deleted:true});
});

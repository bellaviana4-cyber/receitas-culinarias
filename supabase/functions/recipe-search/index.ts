import { createClient } from "npm:@supabase/supabase-js@2";
const cors = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const reply=(body:unknown,status=200)=>Response.json(body,{status,headers:cors});
Deno.serve(async req=>{
 if(req.method==="OPTIONS")return new Response(null,{headers:cors});
 if(req.method!=="POST")return reply({error:"Method not allowed"},405);
 const auth=req.headers.get("Authorization")||"";
 if(!auth.startsWith("Bearer "))return reply({error:"Unauthorized"},401);
 const keys=JSON.parse(Deno.env.get("SUPABASE_PUBLISHABLE_KEYS")||"{}");
 const db=createClient(Deno.env.get("SUPABASE_URL")!,keys.default||Deno.env.get("SUPABASE_ANON_KEY")!,{global:{headers:{Authorization:auth}}});
 const {data:{user},error}=await db.auth.getUser(auth.slice(7));
 if(error||!user)return reply({error:"Unauthorized"},401);
 let query:string;
 try{const body=await req.json();query=typeof body.query==="string"?body.query.trim():""}catch{return reply({error:"Invalid query"},400)}
 if(!query||query.length>120)return reply({error:"Invalid query"},400);
 const key=Deno.env.get("BRAVE_SEARCH_API_KEY");if(!key)return reply({error:"Search not configured"},503);
 const quota=await db.rpc("consume_recipe_search");if(quota.error)return reply({error:"Quota unavailable"},503);if(!quota.data)return reply({error:"Daily limit reached"},429);
 try{
 const url=new URL("https://api.search.brave.com/res/v1/web/search");
 url.search=new URLSearchParams({q:query+" receita ingredientes modo de preparo",country:"BR",search_lang:"pt",count:"12",text_decorations:"false",safesearch:"moderate"}).toString();
 const res=await fetch(url,{headers:{"Accept":"application/json","X-Subscription-Token":key},signal:AbortSignal.timeout(12000)});
 if(!res.ok)return reply({error:"Search provider unavailable"},502);
 const data=await res.json();
 const safe=(x:unknown)=>{try{const u=new URL(String(x));return ["https:","http:"].includes(u.protocol)?u.href:""}catch{return ""}};
 const results=(data.web?.results||[]).slice(0,12).map((r:any)=>({title:String(r.title||"Receita").slice(0,200),url:safe(r.url),source:new URL(safe(r.url)||"https://invalid.example").hostname.replace(/^www\./,""),description:String(r.description||"").slice(0,350),image:safe(r.thumbnail?.src)})).filter((r:any)=>r.url);
 return reply({results});
 }catch{return reply({error:"Search provider unavailable"},502)}
});

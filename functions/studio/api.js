export async function onRequest({request,env}){
 const headers={"Content-Type":"application/json","Cache-Control":"no-store"};
 const reply=(data,status=200)=>new Response(JSON.stringify(data),{status,headers});
 if(!env.STUDIO_DB)return reply({error:"Database binding required"},503);
 try{
 await env.STUDIO_DB.prepare("CREATE TABLE IF NOT EXISTS studio_ledger (id INTEGER PRIMARY KEY, data TEXT NOT NULL, version INTEGER NOT NULL)").run();
 await env.STUDIO_DB.prepare("INSERT OR IGNORE INTO studio_ledger VALUES (1, ?, 0)").bind(JSON.stringify({advertisers:[],costs:[]})).run();
 if(request.method==="GET"){const row=await env.STUDIO_DB.prepare("SELECT data,version FROM studio_ledger WHERE id=1").first();return reply({state:JSON.parse(row.data),version:row.version});}
 if(request.method!=="PUT")return reply({error:"Method not allowed"},405);
 if(request.headers.get("Origin")!==new URL(request.url).origin)return reply({error:"Invalid origin"},403);
 const raw=await request.text();if(raw.length>500000)return reply({error:"Ledger too large"},413);
 const {state,version}=JSON.parse(raw);
 if(!Number.isInteger(version)||!state||!Array.isArray(state.advertisers)||!Array.isArray(state.costs)||!state.advertisers.every(r=>r&&typeof r.id==="string"&&typeof r.name==="string"&&Number.isFinite(Number(r.fee))&&Number(r.fee)>=0)||!state.costs.every(r=>r&&typeof r.id==="string"&&typeof r.name==="string"&&Number.isFinite(Number(r.amount))&&Number(r.amount)>=0))return reply({error:"Invalid ledger"},400);
 const result=await env.STUDIO_DB.prepare("UPDATE studio_ledger SET data=?,version=version+1 WHERE id=1 AND version=?").bind(JSON.stringify(state),version).run();
 if(!result.meta.changes)return reply({error:"Another device updated the ledger. Export your local changes before refreshing."},409);
 return reply({version:version+1});
 }catch{return reply({error:"Database operation failed"},500);}
}
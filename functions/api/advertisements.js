export async function onRequestGet({env,request}){
 const headers={"Content-Type":"application/json","Cache-Control":"no-store"};
 try{
 const row=await env.STUDIO_DB.prepare("SELECT data FROM studio_ledger WHERE id=1").first();
 const state=JSON.parse(row?.data||"{}");
 const today=new Date().toISOString().slice(0,10);
 const placement=new URL(request.url).searchParams.get("placement");
 const ads=(state.advertisers||[]).filter(r=>r.status==="Active"&&r.payment==="Paid"&&r.publish===true&&r.placement===placement&&r.start<=today&&r.end>=today).flatMap(r=>{try{const url=new URL(r.website);if(url.protocol!=="https:")return [];return [{name:String(r.name).slice(0,150),headline:String(r.headline||r.name).slice(0,150),description:String(r.description||"").slice(0,300),url:url.href}]}catch{return []}}).slice(0,3);
 return new Response(JSON.stringify(ads),{headers});
 }catch{return new Response("[]",{headers});}
}
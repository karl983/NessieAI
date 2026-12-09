export async function onRequestPost({request,env}){
const reply=(x,status=200)=>Response.json(x,{status,headers:{"Cache-Control":"no-store"}});
if(request.headers.get("Origin")!==new URL(request.url).origin)return reply({error:"Invalid origin"},403);
if(!env.STRIPE_SECRET_KEY||!env.STUDIO_DB)return reply({error:"Checkout is not yet configured"},503);
try{
const {product,name,colour}=await request.json();
if(product!=="adopt"||typeof name!=="string"||!name.trim()||name.length>40||!["Emerald","Heather","Ocean"].includes(colour))return reply({error:"Invalid product details"},400);
const token=crypto.randomUUID()+crypto.randomUUID();
await env.STUDIO_DB.prepare("CREATE TABLE IF NOT EXISTS nessie_orders (token TEXT PRIMARY KEY, session TEXT, name TEXT, colour TEXT, created INTEGER)").run();
await env.STUDIO_DB.prepare("INSERT INTO nessie_orders VALUES (?,NULL,?,?,?)").bind(token,name.trim(),colour,Date.now()).run();
const origin=new URL(request.url).origin;
const form=new URLSearchParams({mode:"payment",success_url:origin+"/api/certificate?token="+token+"&session_id={CHECKOUT_SESSION_ID}",cancel_url:origin+"/world/adopt","line_items[0][price_data][currency]":"gbp","line_items[0][price_data][unit_amount]":"799","line_items[0][price_data][product_data][name]":"Nessie digital adoption certificate","line_items[0][quantity]":"1","metadata[order_token]":token});
const r=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY,"Content-Type":"application/x-www-form-urlencoded"},body:form});
const data=await r.json();if(!r.ok||!data.url)return reply({error:"Payment service unavailable"},502);
await env.STUDIO_DB.prepare("UPDATE nessie_orders SET session=? WHERE token=?").bind(data.id,token).run();
return reply({url:data.url});
}catch{return reply({error:"Checkout unavailable"},500)}
}
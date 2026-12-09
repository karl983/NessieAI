export async function onRequestGet({request,env}){
const fail=(message,status)=>new Response(message,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
try{
const q=new URL(request.url).searchParams;const token=q.get("token"),session=q.get("session_id");
if(!token||!session||!env.STRIPE_SECRET_KEY||!env.STUDIO_DB)return fail("Certificate unavailable",400);
const row=await env.STUDIO_DB.prepare("SELECT * FROM nessie_orders WHERE token=? AND session=?").bind(token,session).first();
if(!row)return fail("Order not found",404);
const r=await fetch("https://api.stripe.com/v1/checkout/sessions/"+encodeURIComponent(session),{headers:{Authorization:"Bearer "+env.STRIPE_SECRET_KEY}});
const s=await r.json();if(!r.ok||s.payment_status!=="paid"||s.amount_total!==799||s.currency!=="gbp"||s.metadata?.order_token!==token)return fail("Payment not confirmed. Please retry or contact hello@nessieai.co.uk.",403);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
return new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Nessie adoption certificate</title><style>body{background:#eee9dc;color:#173a30;font-family:Georgia,serif;text-align:center;padding:24px}main{max-width:700px;margin:auto;border:8px double #68806b;padding:36px;background:#fff9e9}h1{font-size:42px}img{width:130px}button{padding:14px;margin:20px}@media print{button{display:none}body{padding:0;background:white}}</style><main><img src="/images/nessie-mascot.png" alt="Nessie"><p>THE WORLD OF NESSIE</p><h1>Certificate of Adoption</h1><p>This celebrates the fictional adoption of</p><h2>'+esc(row.name)+'</h2><p>Your '+esc(row.colour)+' Highland companion</p><p>From the magical world of Loch Ness, Scotland.</p><small>Novelty souvenir — not a real animal adoption.</small></main><button onclick="window.print()">Print or save as PDF</button><p>Keep this page address private to access your certificate again.</p></html>',{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store","Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex"}});
}catch{return fail("Certificate unavailable. Contact hello@nessieai.co.uk.",500)}
}
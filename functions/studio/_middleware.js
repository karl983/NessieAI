const cookieName="__Secure-nessie_studio";
const enc=new TextEncoder();
async function sign(secret,value){const key=await crypto.subtle.importKey("raw",enc.encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC",key,enc.encode(value))),b=>b.toString(16).padStart(2,"0")).join("");}
function equal(a,b){if(a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
export async function onRequest(context){
 const password=context.env.STUDIO_PASSWORD;
 const headers={"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"};
 if(!password||password.length<16)return new Response("Studio is not configured.",{status:503,headers});
 const req=context.request;
 const token=(req.headers.get("Cookie")||"").split(";").map(s=>s.trim()).find(s=>s.startsWith(cookieName+"="))?.slice(cookieName.length+1)||"";
 const [expiry,signature]=token.split(".");
 const valid=!!signature&&/^\d+$/.test(expiry)&&Number(expiry)>Date.now()&&equal(signature,await sign(password,"session:"+expiry));
 let supplied="";try{const auth=req.headers.get("Authorization")||"";if(auth.startsWith("Basic "))supplied=atob(auth.slice(6));}catch{}
 if(!valid&&!equal(await sign(password,supplied),await sign(password,"admin:"+password)))return new Response("Authentication required",{status:401,headers:{...headers,"WWW-Authenticate":'Basic realm="Nessie Business Studio", charset="UTF-8"'}});
 const response=await context.next();const result=new Response(response.body,response);
 for(const [k,v] of Object.entries(headers))result.headers.set(k,v);
 if(!valid){const exp=String(Date.now()+30*86400000);result.headers.append("Set-Cookie",cookieName+"="+exp+"."+await sign(password,"session:"+exp)+"; Path=/studio; Max-Age=2592000; Secure; HttpOnly; SameSite=Strict");}
 return result;
}

export async function onRequest(context) {
  const password = context.env.STUDIO_PASSWORD;
  const headers = {"Cache-Control":"no-store","X-Robots-Tag":"noindex, nofollow"};
  if (!password || password.length < 16) return new Response("Studio is not configured.",{status:503,headers});
  const auth = context.request.headers.get("Authorization") || "";
  let supplied = "";
  try { if(auth.startsWith("Basic ")) supplied = atob(auth.slice(6)); } catch {}
  const expected = "admin:" + password;
  const encoder = new TextEncoder();
  const a = new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(supplied)));
  const b = new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(expected)));
  let diff = 0; for(let i=0;i<a.length;i++) diff |= a[i]^b[i];
  if(diff) return new Response("Authentication required",{status:401,headers:{...headers,"WWW-Authenticate":'Basic realm="Nessie Business Studio", charset="UTF-8"'}});
  const response = await context.next();
  const result = new Response(response.body,response);
  for(const [k,v] of Object.entries(headers)) result.headers.set(k,v);
  return result;
}

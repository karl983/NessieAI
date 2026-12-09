import {useEffect,useState} from "react";
export default function SponsoredAds({placement}){
 const [ads,setAds]=useState([]);
 useEffect(()=>{let alive=true;setAds([]);fetch("/api/advertisements?placement="+encodeURIComponent(placement)).then(r=>r.ok?r.json():[]).then(a=>{if(alive)setAds(Array.isArray(a)?a:[])}).catch(()=>{});return()=>{alive=false}},[placement]);
 if(!ads.length)return null;
 return <section aria-label="Sponsored advertisements" style={{maxWidth:1100,margin:"24px auto",padding:"0 16px"}}><p style={{fontSize:12,opacity:.8}}>Sponsored advertisements</p><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:12}}>{ads.map((ad,i)=><article key={i} style={{border:"1px solid #82928b",borderRadius:14,padding:18}}><small>Paid advertisement · {ad.name}</small><h3>{ad.headline}</h3><p>{ad.description}</p><a href={ad.url} target="_blank" rel="sponsored noopener noreferrer" onClick={()=>window.nessieTrack?.("sponsored_ad_click",{advertiser:ad.name,placement})}>Visit website</a></article>)}</div></section>
}
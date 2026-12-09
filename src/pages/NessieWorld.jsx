import {useState} from "react";
import {Link,useParams} from "react-router-dom";
import SEO from "../components/SEO";
import "./world.css";
const products=[
["adopt","Adopt a Nessie","£7.99","Create a fictional Nessie companion and personalised digital adoption certificate.","/images/nessie-mascot.png"],
["passport","Highland Adventure Passport","£14.99","Collect family adventure stamps as you explore Scotland.","/images/destinations/loch-ness.jpg"],
["premium","Nessie AI Premium","£9.99 per trip","Personalised travel plans and downloadable itineraries.","/images/destinations/nc500.jpg"],
["art","Highland Art Shop","From £4.99","Discover Highland-inspired prints and digital wallpapers.","/images/destinations/skye.jpg"],
["business","Nessie for Businesses","From £29/month","A branded AI guest guide for accommodation providers.","/images/destinations/inverness.jpg"]];
const stops=["Explore Dores Beach","Visit Drumnadrochit","Discover Urquhart Castle","Walk beside the River Ness","Explore Fort Augustus"];
export default function NessieWorld(){
const {product}=useParams();const item=products.find(p=>p[0]===product);
const [name,setName]=useState("");const [colour,setColour]=useState("Emerald");const [done,setDone]=useState(()=>{try{return JSON.parse(localStorage.getItem("nessie-passport-preview")||"[]")}catch{return []}});
const [email,setEmail]=useState("");const [copied,setCopied]=useState(false);
const toggle=s=>{const next=done.includes(s)?done.filter(x=>x!==s):[...done,s];setDone(next);try{localStorage.setItem("nessie-passport-preview",JSON.stringify(next))}catch{}};
const enquiry=()=>{window.nessieTrack?.("product_interest",{product:item[0]});const body="I am interested in "+item[1]+".\nContact email: "+email;window.location.href="mailto:hello@nessieai.co.uk?subject="+encodeURIComponent(item[1]+" interest")+"&body="+encodeURIComponent(body);};
return <main className="nw"><SEO title={(item?item[1]:"The World of Nessie")+" | Nessie AI"} description={item?item[3]:"Discover Nessie adoption certificates, Highland adventures, travel plans, art and business guest guides."}/><div className="nw-wrap"><Link to={item?"/world":"/"} className="nw-back">← {item?"All experiences":"Home"}</Link><span className="nw-kicker">Made for Highland adventures</span><h1>{item?item[1]:"The World of Nessie"}</h1><p className="nw-intro">{item?item[3]:"Bring a little Highland magic home. Explore our new experiences, souvenirs and travel tools."}</p>
{!item?<div className="nw-grid">{products.map(p=><Link className="nw-card" key={p[0]} to={"/world/"+p[0]}><img src={p[4]} alt="" loading="lazy"/><div><small>Planned price · {p[2]}</small><h2>{p[1]}</h2><p>{p[3]}</p><strong>Explore →</strong></div></Link>)}</div>:<><div className="nw-panel"><small>Preview · Planned price {item[2]}</small>
{product==="adopt"&&<><h2>Meet your Nessie</h2><label>Give your Nessie a name<input maxLength={40} value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Lochie"/></label><label>Choose a colour<select value={colour} onChange={e=>setColour(e.target.value)}>{["Emerald","Heather","Ocean"].map(c=><option key={c}>{c}</option>)}</select></label><div className="nw-certificate"><img src="/images/nessie-mascot.png" alt="Nessie mascot"/><small>Fictional adoption · Sample certificate</small><h2>{name.trim()||"Your Nessie"}</h2><p>{colour} Highland companion</p><p>From the magical world of Loch Ness</p></div></>}
{product==="passport"&&<><h2>Try your adventure passport</h2><progress max={stops.length} value={done.length}/><p>{done.length} of {stops.length} sample adventures completed</p>{stops.map(s=><label className="nw-check" key={s}><input type="checkbox" checked={done.includes(s)} onChange={()=>toggle(s)}/>{s}</label>)}<small>Progress is saved on this device only. No location tracking.</small></>}
{product==="premium"&&<><h2>Plan your trip with Nessie</h2><p>Try the existing free trip planner while we develop premium downloadable guides.</p><Link className="nw-button" to="/trip-planner">Try the free planner</Link></>}
{product==="art"&&<><h2>Highland collection preview</h2><div className="nw-art">{["inverness","loch-ness","skye","nc500"].map(s=><img key={s} src={"/images/destinations/"+s+".jpg"} alt={s+" destination preview"} loading="lazy"/>)}</div><p>Illustrative collection preview. Print sizes, image licensing and delivery options will be confirmed before sales open.</p></>}
{product==="business"&&<><h2>Your property. Your guest guide.</h2><p>Proposed features include a branded welcome page, local recommendations, property FAQs and a shareable QR code. Register interest for a pilot.</p><Link to="/">Try the public Nessie assistant</Link></>}
</div><form className="nw-panel" onSubmit={e=>{e.preventDefault();enquiry()}}><h2>Register your interest</h2><p>Not yet on sale. No payment is taken. This opens your email app to send an enquiry.</p><label>Your email<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label><button className="nw-button">Register interest</button></form></>}
</div></main>}

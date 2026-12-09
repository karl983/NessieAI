import SEO from "../components/SEO";
const plans = [
 ["Business Listing","9.99","Business profile and website link in relevant guides."],
 ["Featured Partner","24.99","Prominent, clearly labelled sponsored placement in relevant guides."],
 ["Premium Sponsor","49.99","Dedicated sponsored placements and performance reporting, subject to availability."]
];
export default function Partners() {
 return <main className="page">
 <SEO title="Advertise with Nessie AI | Scottish Highlands" description="Enquire about advertising your Highland tourism business on Nessie AI." />
 <section className="page-hero"><span className="kicker">Local business advertising</span><h1>Advertise with Nessie AI</h1><p>Introduce your accommodation, tours, restaurant or transport business to visitors planning a Highland trip.</p></section>
 <section className="section"><h2>Founding partner packages</h2><p>Proposed monthly prices in GBP. Register your interest; no payment is taken today. Placements and final terms will be agreed before launch.</p><div className="card-grid">{plans.map(([name,price,description])=><article className="feature-card" key={name}><h3>{name}</h3><h2>£{price}<small> / month</small></h2><p>{description}</p><a href="#partner-enquiry">Register interest</a></article>)}</div><p>Sponsored placements will be labelled as advertising. No guaranteed traffic, bookings or search ranking.</p></section>
 <section className="transport-section" id="partner-enquiry"><div><span className="kicker">Enquire</span><h2>Become a local partner</h2><p>This form opens your email app so you can send your enquiry.</p></div>
 <form className="lead-form" onSubmit={e=>{e.preventDefault();window.nessieTrack?.("advertising_enquiry_opened");const f=new FormData(e.currentTarget);const body=encodeURIComponent(["Business: "+f.get("business"),"Contact: "+f.get("contact"),"Email: "+f.get("email"),"Website: "+f.get("website"),"Package: "+f.get("plan"),"Offer: "+f.get("offer")].join("\n"));window.location.href="mailto:hello@nessieai.co.uk?subject=Nessie%20AI%20Advertising%20Enquiry&body="+body;}}>
 <label>Business name<input name="business" required /></label><label>Contact name<input name="contact" required /></label><label>Email address<input name="email" type="email" required /></label><label>Website<input name="website" type="url" placeholder="https://" /></label><label>Package<select name="plan">{plans.map(([name])=><option key={name}>{name}</option>)}<option>Not sure yet</option></select></label><label>What do you offer?<textarea name="offer" required /></label><button type="submit">Open email enquiry</button></form></section></main>;
}

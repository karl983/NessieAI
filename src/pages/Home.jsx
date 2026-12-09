import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import ImageDestinationGrid from "../components/ImageDestinationGrid";
import HomeNessieAsk from "../components/HomeNessieAsk";

const quickQuestions = [
  ["Best restaurants in Inverness", "Best restaurants in Inverness tonight"],
  ["What to do if it rains", "What should I do in Inverness tomorrow if it rains?"],
  ["Can I do Skye in one day?", "Can I do Skye in one day from Inverness?"],
  ["Loch Ness day trip", "Plan a realistic Loch Ness day trip from Inverness"],
  ["Private driver or transport", "Do I need a private driver for Skye or Loch Ness?"],
  ["Dolphins near Inverness", "Where can I see dolphins near Inverness?"],
  ["Whisky ideas", "Best whisky experiences near Inverness"],
  ["NC500 planning", "Help me plan the NC500 from Inverness"]
];

export default function Home() {
  return (
    <main className="home-page-clean home-v2-fixed">
      <SEO
        title="Nessie AI | Inverness, Loch Ness & Scottish Highlands Travel Guide"
        description="Plan your visit to Inverness, Loch Ness, the Isle of Skye and the Scottish Highlands. Discover restaurants, castles, whisky, NC500 routes, transport and local recommendations with Nessie AI."
      />

      <section className="clean-hero home-v2-hero">
        <div className="clean-hero-content">
          <span className="kicker">Inverness · Loch Ness · Skye · NC500</span>
          <h1>Meet Nessie. Explore the Scottish Highlands.</h1>
          <p>
            Plan the perfect trip to Inverness, Loch Ness, Isle of Skye and the NC500 with Nessie — your free AI travel guide for the Scottish Highlands. Get honest local tips, restaurant recommendations, hidden gems, day trip routes, live weather and transport advice.
          </p>
        <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:20}}><Link className="btn primary" to="/nessie">Discover the legend of Nessie</Link><Link className="btn ghost" to="/trip-planner">Plan your Highland trip</Link></div>
        </div>
      </section>

      <section className="home-v2-chat-only">
        <HomeNessieAsk />
      </section>

      <section className="clean-destinations home-v2-destinations">
        <span className="kicker">Destinations</span>
        <h2>Choose the part of the Highlands you want to explore.</h2>
        <ImageDestinationGrid />
      </section>

      <section className="clean-destinations" style={{padding:"24px 16px"}}><h2>Plan your Highland adventure</h2><p>Explore practical guides before you travel.</p><div style={{display:"grid",gap:12}}>{[["/nessie","Nessie and the Loch Ness Monster"],["/loch-ness-day-trip","Loch Ness day trip from Inverness"],["/inverness-restaurants","Where to eat in Inverness"],["/skye-from-inverness","Isle of Skye day trip"],["/nc500-from-inverness","NC500 route planning"],["/what-to-do-in-inverness-tomorrow","Things to do in Inverness"]].map(([url,label])=><Link key={url} to={url}>{label}</Link>)}</div></section>
    </main>
  );
}

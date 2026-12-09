import { useEffect, useRef } from "react";
import SponsoredAds from "./components/SponsoredAds";
import ScrollToTop from "./components/ScrollToTop";
import { BrowserRouter, Routes, Route, Link, NavLink, useLocation } from "react-router-dom";
import NessieWorld from "./pages/NessieWorld";
import Home from "./pages/Home";
import Inverness from "./pages/Inverness";
import LochNess from "./pages/LochNess";
import Skye from "./pages/Skye";
import NC500 from "./pages/NC500";
import Transport from "./pages/Transport";
import TransportDetail from "./pages/TransportDetail";
import Planner from "./pages/Planner";
import Partners from "./pages/Partners";
import FAQ from "./pages/FAQ";
import Search from "./pages/Search";
import Tomorrow from "./pages/Tomorrow";
import HowItWorks from "./pages/HowItWorks";
import WhyNessie from "./pages/WhyNessie";
import Explore from "./pages/Explore";
import ExploreGuide from "./pages/ExploreGuide";
import TripPlanner from "./pages/TripPlanner";
import PlanMyTrip from "./pages/PlanMyTrip";
import PlaceDetail from "./pages/PlaceDetail";
import SEOLandingPage from "./pages/SEOLandingPage";

function AnalyticsNavigation() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);
  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    window.nessieTrack?.("page_view", { page_location: window.location.origin + pathname });
  }, [pathname]);
  return null;
}

function Layout({ children }) {
  const {pathname}=useLocation();
  const adPlacement=pathname==="/"?"home":["/inverness","/loch-ness","/skye","/nc500","/explore"].includes(pathname)?"guides":null;
  return (
    <div className="app-shell">
      <header className="nav-bar">
        <Link className="logo" to="/">
          <span className="logo-mark"><img src="/images/nessie-mascot.png" alt="Nessie AI" /></span>
          <span><strong>Nessie AI</strong></span>
        </Link>

        <div className="mobile-header-actions">
          <Link to="/trip-planner">Plan Trip</Link>
          <Link to="/world">Nessie World</Link>
        </div>

        <nav>
          <NavLink to="/">Guide</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/inverness">Inverness</NavLink>
          <NavLink to="/loch-ness">Loch Ness</NavLink>
          <NavLink to="/skye">Skye</NavLink>
          <NavLink to="/nc500">NC500</NavLink>
          <NavLink to="/world">Nessie World</NavLink>
          <NavLink className="nav-cta" to="/plan-my-trip">Plan My Trip</NavLink>
        </nav>
      </header>

      {children}
      {adPlacement && <SponsoredAds placement={adPlacement}/>}


      <div className="mobile-sticky-cta">
        <Link to="/planner">Plan Trip</Link>
        <Link to="/transport">Transport</Link>
      </div>

      <footer className="footer">
        <div>
          <strong>Nessie AI</strong>
          <p>Your AI travel guide for Inverness, Loch Ness, Skye, the NC500 and the Scottish Highlands.</p>
        </div>

        <div className="footer-guides">
          <Link to="/inverness">Inverness</Link>
          <Link to="/loch-ness">Loch Ness</Link>
          <Link to="/skye">Skye</Link>
          <Link to="/nc500">NC500</Link>
          <Link to="/transport">Transport</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/trip-planner">Trip Planner</Link>
          <Link to="/inverness-restaurants">Restaurants</Link>
        </div>

        <div>
          <Link to="/world">Nessie World</Link>
          <Link to="/how-it-works">How It Works</Link>
          <Link to="/why-nessie">Why Nessie</Link>
          <Link to="/partners">Advertise with us</Link>
          <Link to="/faq">FAQ</Link>
          <button type="button" onClick={() => window.nessiePrivacySettings?.()}>Analytics preferences</button>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AnalyticsNavigation />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/world" element={<NessieWorld key="world"/>} />
          <Route path="/world/:product" element={<NessieWorld/>} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/explore/:category" element={<ExploreGuide />} />
          <Route path="/trip-planner" element={<TripPlanner />} />
          <Route path="/plan-my-trip" element={<PlanMyTrip />} />
          <Route path="/inverness" element={<Inverness />} />
          <Route path="/loch-ness" element={<LochNess />} />
          <Route path="/skye" element={<Skye />} />
          <Route path="/nc500" element={<NC500 />} />
          <Route path="/transport" element={<Transport />} />
          <Route path="/transport/:slug" element={<TransportDetail />} />
          <Route path="/planner" element={<Planner />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/search" element={<Search />} />
          <Route path="/tomorrow" element={<Tomorrow />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/why-nessie" element={<WhyNessie />} />
          <Route path="/place/:slug" element={<PlaceDetail />} />
          <Route path="/:slug" element={<SEOLandingPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

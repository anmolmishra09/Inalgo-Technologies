import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";

// Core Pages
import Home from "./pages/Home";
import About from "./pages/About";
import OurServices from "./pages/OurServices";
import Solutions from "./pages/Solutions";
import ServiceDetail from "./pages/ServiceDetail";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Technologies from "./pages/Technologies";
import PortfolioPage from "./pages/PortfolioPage";
import Industries from "./pages/Industries";
import IndustryDetail from "./pages/IndustryDetail";
import OurProcess from "./pages/OurProcess";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Partners from "./pages/Partners";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
// import CaseStudies from "./pages/CaseStudies";

// Auth Pages
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import OTPVerification from "./pages/OTPVerification";
import ForgotPassword from "./pages/ForgotPassword";

// Legal Pages
import PrivacyPolicy from "./pages/PrivacyPolicy";

// AI Assistant Page
import Agent from "./pages/Agent";

const GOOGLE_CLIENT_ID =
  process.env.REACT_APP_GOOGLE_CLIENT_ID ||
  "YOUR_GOOGLE_CLIENT_ID_HERE";

/* ==========================================================================
   ROUTE CONTROLLER:
   - Resets scroll position on route change
   - Listens for global "inalgo:open-assistant" event to navigate to /agent
   ========================================================================== */
function AppLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll to top whenever route changes (except hash links on the same page)
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [location.pathname, location.hash]);

  // Global listener for floating AI Assistant button & Alt+A shortcut
  useEffect(() => {
    const openAgentPage = () => {
      if (location.pathname !== "/agent") {
        navigate("/agent");
      }
    };

    window.addEventListener("inalgo:open-assistant", openAgentPage);
    return () => {
      window.removeEventListener("inalgo:open-assistant", openAgentPage);
    };
  }, [location.pathname, navigate]);

  const isAgentPage = location.pathname === "/agent";

  return (
    <div className="App">
      <ScrollProgress />

      <Header />

      <main className="main-content">
        <Routes>
          {/* Primary Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />

          {/* Services Directory (Categories A–G) & Dynamic SEO Service Detail Pages */}
          <Route path="/services" element={<OurServices />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/technologies" element={<Technologies />} />

          <Route path="/industries" element={<Industries />} />
<Route path="/industries/:slug" element={<IndustryDetail />} />



<Route path="/portfoliopage" element={<PortfolioPage />} />
<Route path="/process" element={<OurProcess />} />
<Route path="/pricing" element={<Pricing />} />
{/* <Route path="/case-studies" element={<PortfolioPage />} /> */}

          {/* Navigation Routes from Header & Home */}
          <Route path="/solutions" element={<OurServices />} />
          <Route path="/products" element={<OurServices />} />
          <Route path="/technologies" element={<OurServices />} />
          <Route path="/industries" element={<OurServices />} />
          <Route path="/process" element={<About />} />
          <Route path="/portfoliopage" element={<PortfolioPage />} />
          {/* <Route path="/case-studies" element={<CaseStudies />} /> */}
          <Route path="/pricing" element={<OurServices />} />
          <Route path="/faq" element={<OurServices />} />

          {/* Company, Resources & Lead Generation */}
          <Route path="/blog" element={<Blog />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/get-a-quote" element={<Contact />} />

          {/* Legal Pages */}
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<PrivacyPolicy />} />
          <Route path="/disclaimer" element={<PrivacyPolicy />} />

          {/* Authentication */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/otp-verification" element={<OTPVerification />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />

          {/* AI Assistant Page */}
          <Route path="/agent" element={<Agent />} />

          {/* Fallback Route */}
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      {/* Hide main site footer on /agent so chat UI has full viewport height */}
      {!isAgentPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <Router>
        <AppLayout />
      </Router>
    </GoogleOAuthProvider>
  );
}

export default App;

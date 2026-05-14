import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer.jsx";
import Navbar from "./components/Navbar.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/home/home";
import AboutPage from "./pages/about/about.jsx";
import LeadershipPage from "./pages/leadership/leadership.jsx";
import CareersPage from "./pages/careers/careers.jsx";
import StatutoryInspectionsCranePage from "./pages/services/statutory-inspections/statutory-inspections-crane.jsx";
import CraneDismantlingPage from "./pages/services/crane-dismantling/crane-dismantling.jsx";
import SelfStandingPage from "./pages/services/self-standing/self-standing.jsx";
import CraneInstallationPage from "./pages/services/crane-installation/crane-installation.jsx";
import StructureRemovalPage from "./pages/services/structure-removal/structure-removal.jsx";
import EmergencyCranePage from "./pages/services/emergency/emergency-crane.jsx";
import SiteVisitPage from "./pages/site-visit/site-visit.jsx";
import TermsPage from "./pages/terms/terms.jsx";
import SasoCompliancePage from "./pages/SASO-Compliance/saso-compliance.jsx";
import PrivacyPage from "./pages/privacy/privacy.jsx";
import PdplNoticePage from "./pages/PDPL-Notice/pdpl-notice.jsx";
import QuotePage from "./pages/quote/quote.jsx";
import NewsPage from "./pages/news/news.jsx";
import "./styles/site-chrome.scss";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/leadership" element={<LeadershipPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route
          path="/services/statutory-inspections"
          element={<StatutoryInspectionsCranePage />}
        />
        <Route path="/services/crane-dismantling" element={<CraneDismantlingPage />} />
        <Route
          path="/services/self-standing"
          element={<SelfStandingPage />}
        />
        <Route
          path="/services/crane-installation"
          element={<CraneInstallationPage />}
        />
        <Route
          path="/services/site-clearance-structure-removal"
          element={<StructureRemovalPage />}
        />
        <Route path="/services/emergency-breakdown" element={<EmergencyCranePage />} />
        <Route path="/site-visit" element={<SiteVisitPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/saso-compliance" element={<SasoCompliancePage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/pdpl-notice" element={<PdplNoticePage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/news" element={<NewsPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;

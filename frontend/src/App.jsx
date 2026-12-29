import { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
const WatchlistPage = lazy(() => import("./pages/WatchlistPage"));
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ConsentBanner from "./components/common/ConsentBanner";
import Home from "./pages/Home";

const Discover = lazy(() => import("./pages/Discover"));
const ReportsPage = lazy(() => import("./pages/ReportsPage"));
const CountryPage = lazy(() => import("./pages/CountryPage"));
const RevenueSimulatorPage = lazy(() => import("./pages/RevenueSimulatorPage"));
const Compare = lazy(() => import("./pages/Compare"));
const Methodology = lazy(() => import("./pages/Methodology"));
const About = lazy(() => import("./pages/About"));
const NicheReport = lazy(() => import("./pages/NicheReport"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const DataSources = lazy(() => import("./pages/DataSources"));
const Contact = lazy(() => import("./pages/Contact"));
const Pricing = lazy(() => import("./pages/Pricing"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen min-w-0 flex-col overflow-x-clip bg-slate-50 text-slate-900">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <Suspense
            fallback={
              <div className="py-16 text-center text-sm text-slate-500">Loading page...</div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/countries/:countryCode" element={<CountryPage />} />
              <Route path="/website-rpm-calculator" element={<RevenueSimulatorPage />} />
              <Route path="/compare" element={<Compare />} />
              <Route path="/methodology" element={<Methodology />} />
              <Route path="/about" element={<About />} />
              <Route path="/niches/:slug" element={<NicheReport />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/data-sources" element={<DataSources />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <ConsentBanner />
      </div>
    </BrowserRouter>
  );
}

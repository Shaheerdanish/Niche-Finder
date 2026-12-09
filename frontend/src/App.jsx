import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Discover from "./pages/Discover";
import ReportsPage from "./pages/ReportsPage";
import CountryPage from "./pages/CountryPage";
import RevenueSimulatorPage from "./pages/RevenueSimulatorPage";
import Compare from "./pages/Compare";
import Methodology from "./pages/Methodology";
import About from "./pages/About";
import NicheReport from "./pages/NicheReport";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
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
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

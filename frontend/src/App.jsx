import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import CropRecommendation from "./pages/CropRecommendation";
import CropCalendar from "./components/CropCalendar";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const renderPage = () => {
    switch (activePage) {
      case "crops":
        return <CropRecommendation />;
      case "calendar":
        return <CropCalendar />;
      case "dashboard":
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f8f3] text-slate-800">
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main key={activePage} className="app-main page-enter mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        {renderPage()}
      </main>
      <footer className="border-t border-emerald-100 bg-white px-4 py-5 text-center text-xs text-slate-500">
        AgriMarket · Telangana agricultural information portal
      </footer>
    </div>
  );
}

export default App;

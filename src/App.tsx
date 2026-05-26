import React, { useState, useEffect } from "react";
import { 
  Landmark, 
  MapPin, 
  Activity, 
  Leaf, 
  ShieldAlert, 
  Bot, 
  Compass, 
  Menu, 
  X,
  Sparkles,
  Waves,
  Award
} from "lucide-react";
import { Report } from "./types";
import Dashboard from "./components/Dashboard";
import AgroHub from "./components/AgroHub";
import SafetyHub from "./components/SafetyHub";
import HeritageHub from "./components/HeritageHub";
import AiAssistant from "./components/AiAssistant";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [reports, setReports] = useState<Report[]>([]);
  const [reportsLoading, setReportsLoading] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Crossed-tab preset queries to deliver to Gemini AI
  const [aiQueryPreset, setAiQueryPreset] = useState<string>("");

  // Track shared reports on mount to keep statistics aligned
  useEffect(() => {
    const fetchInitialReports = async () => {
      try {
        const res = await fetch("/api/reports");
        if (res.ok) {
          const data = await res.json();
          setReports(data);
        }
      } catch (err) {
        console.error("Gagal koordinasi laporan awal", err);
      } finally {
        setReportsLoading(false);
      }
    };
    fetchInitialReports();
  }, []);

  const handleReportAdded = () => {
    // Dynamically increment counter by syncing reports from server or local state update
    // This maintains immediate statistical updates on the dashboard
  };

  const navItems = [
    { id: "dashboard", label: "Beranda", icon: Landmark },
    { id: "agro", label: "Pojok Tani", icon: Leaf },
    { id: "safety", label: "K3 Tambang", icon: ShieldAlert },
    { id: "heritage", label: "Wisata & Kuliner", icon: Award },
    { id: "ai", label: "Tanya AI Gemini", icon: Bot }
  ];

  return (
    <div className="min-h-screen bg-[#F7F8F4] font-sans flex flex-col justify-between text-[#2D3326] antialiased">
      
      {/* HEADER UTAMA */}
      <header className="sticky top-0 z-40 bg-[#2D5A27] text-white border-b border-[#CCD5AE] shadow-lg" id="app-header">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo area */}
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-white text-[#2D5A27] rounded-full flex items-center justify-center shadow-xs">
                <Compass className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-base font-sans font-extrabold tracking-tight text-white uppercase leading-none">Simpul Muntok</span>
                  <span className="text-[9px] bg-[#3D7A35] text-white font-bold px-1.5 py-0.5 rounded border border-white/20">BETA</span>
                </div>
                <p className="text-[10px] text-white/80 uppercase tracking-widest font-semibold">Portal Terpadu Bangka Barat</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-1.5" id="desktop-nav">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold leading-none inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                      isActive 
                        ? "bg-white text-[#2D5A27] shadow-sm font-extrabold" 
                        : "text-white/80 hover:text-white hover:bg-[#3D7A35]"
                    }`}
                  >
                    <IconComponent className="w-4 h-4" />
                    {item.label}
                    {item.id === "ai" && (
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <button
                onClick={() => setActiveTab("ai")}
                className="p-2 bg-[#3D7A35] text-white rounded-lg text-xs font-bold flex items-center gap-1"
              >
                <Bot className="w-4 h-4 animate-bounce" /> Gemini
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-white/80 hover:text-white rounded-lg border border-white/20"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#2D5A27] border-b border-[#CCD5AE] px-4 py-3 space-y-1 animate-fade-in text-white" id="mobile-nav">
            {navItems.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-xs font-semibold leading-none flex items-center gap-2.5 transition-colors ${
                    isActive 
                      ? "bg-white text-[#2D5A27] font-bold shadow-sm" 
                      : "text-white/80 hover:text-white hover:bg-[#3D7A35]"
                  }`}
                >
                  <IconComponent className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* BODY CONTENT AREA */}
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Route views mapping conditionally */}
        {activeTab === "dashboard" && (
          <Dashboard 
            setActiveTab={setActiveTab} 
            reportCount={reports.length} 
          />
        )}
        
        {activeTab === "agro" && (
          <AgroHub 
            setActiveTab={setActiveTab} 
            setAiQueryPreset={setAiQueryPreset} 
          />
        )}
        
        {activeTab === "safety" && (
          <SafetyHub 
            onReportAdded={handleReportAdded}
            reports={reports}
            setReports={setReports}
            reportsLoading={reportsLoading}
            setReportsLoading={setReportsLoading}
          />
        )}
        
        {activeTab === "heritage" && (
          <HeritageHub 
            setActiveTab={setActiveTab} 
            setAiQueryPreset={setAiQueryPreset} 
          />
        )}
        
        {activeTab === "ai" && (
          <AiAssistant 
            aiQueryPreset={aiQueryPreset} 
            clearAiQueryPreset={() => setAiQueryPreset("")} 
          />
        )}

      </main>

      {/* FOOTER & IDENTITAS DAERAH */}
      <footer className="bg-[#E1E5D8] px-8 py-8 border-t border-[#CCD5AE] font-medium text-[#5C6E46] shrink-0" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-[#2D3326] flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-[#2D5A27]" /> Simpul Bangka Barat Digital
              </h3>
              <p className="text-3xs text-[#5C6E46] leading-relaxed max-w-md">
                Solusi pendampingan sosial-ekonomi terpadu bagi Bumi Sejiran Setason, Kabupaten Bangka Barat, Kepulauan Bangka Belitung. Mengintegrasikan pertanian lada emas, nelayan selat, keselamatan pertambangan timah, dan sejarah berdirinya kedaulatan kedaerahan.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-4 text-3xs font-semibold">
              <button onClick={() => setActiveTab("dashboard")} className="text-[#5C6E46] hover:text-[#2D5A27] cursor-pointer">Portal Utama</button>
              <button onClick={() => setActiveTab("agro")} className="text-[#5C6E46] hover:text-[#2D5A27] cursor-pointer">Harga Lada / Sahang</button>
              <button onClick={() => setActiveTab("safety")} className="text-[#5C6E46] hover:text-[#2D5A27] cursor-pointer">K3 Tambang Rakyat</button>
              <button onClick={() => setActiveTab("heritage")} className="text-[#5C6E46] hover:text-[#2D5A27] cursor-pointer">Wisma Ranggam & Menumbing</button>
              <button onClick={() => setActiveTab("ai")} className="text-[#5C6E46] hover:text-[#2D5A27] cursor-pointer">Konsultasi AI</button>
            </div>
          </div>

          <div className="h-px bg-[#CCD5AE]" />

          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-[#5C6E46] gap-2">
            <p>© 2026 Simpul Bangka Barat. Seluruh hak cipta dilindungi undang-undang. | Dinas Kominfo Bangka Barat</p>
            <p className="flex items-center gap-1 text-[#2D5A27] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600 inline-block" />
              Sistem Sinergi Terpadu Warga Bangka Barat (Server Stabil)
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}

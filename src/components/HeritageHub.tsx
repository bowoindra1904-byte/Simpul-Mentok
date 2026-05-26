import React, { useState } from "react";
import { 
  BookOpen, 
  MapPin, 
  User, 
  Calendar, 
  Search, 
  Utensils, 
  Heart,
  Sparkles,
  ArrowRight,
  Bookmark,
  Gem
} from "lucide-react";
import { historyEvents, foodItems } from "../data";
import { HistoryEvent, FoodItem } from "../types";

interface HeritageHubProps {
  setActiveTab: (tab: string) => void;
  setAiQueryPreset: (prompt: string) => void;
}

export default function HeritageHub({ setActiveTab, setAiQueryPreset }: HeritageHubProps) {
  const [selectedEventIndex, setSelectedEventIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedFoodCategory, setSelectedFoodCategory] = useState<string>("Semua");

  const handleAskAiAboutRecipe = (item: FoodItem) => {
    const prompt = `Saya ingin tahu lebih dalam mengenai kuliner tradisional Bangka Barat yaitu ${item.name}. Bisakah Anda jelaskan filosofi budayanya, keterkaitannya dengan pahlawan pengasingan seperti Bung Karno, dan bagaimana cara membuat resep aslinya langkah demi langkah?`;
    setAiQueryPreset(prompt);
    setActiveTab("ai");
  };

  const activeEvent: HistoryEvent = historyEvents[selectedEventIndex];

  // Filtering culinary
  const filteredFood = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedFoodCategory === "Semua" || item.category.includes(selectedFoodCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 animate-fade-in" id="heritage-tab">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-sans font-bold text-gray-800">Kota Pusaka Muntok, Budaya & Kuliner</h2>
        <p className="text-xs text-gray-500">Menelusuri kisah perjuangan Bung Karno & Bung Hatta di Bukit Menumbing serta citarasa hidangan warisan</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Kiri: Menumbing & Wisma Ranggam Timeline (Col: 5) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-5 text-left">
            <div className="flex items-center gap-2 text-emerald-800">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <h3 className="text-base font-bold text-gray-850">Jejak Pengasingan Pemimpin Bangsa</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Muntok adalah saksi luhur sejarah Indonesia. Di Bukit Menumbing dan Wisma Ranggam, Bung Karno, Bung Hatta, Agus Salim meramu siasat kemerdekaan di tengah pengasingan kolonial 1948-1949.
            </p>

            {/* Interactive Timeline layout */}
            <div className="relative border-l border-emerald-100 pl-4 ml-2 space-y-6" id="history-timeline">
              {historyEvents.map((evt, idx) => {
                const isActive = selectedEventIndex === idx;
                return (
                  <div 
                    key={idx}
                    onClick={() => setSelectedEventIndex(idx)}
                    className="relative cursor-pointer group text-left"
                  >
                    {/* Circle Indicator on line */}
                    <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 transition-colors ${
                      isActive 
                        ? "bg-emerald-600 border-emerald-300 scale-125" 
                        : "bg-white border-emerald-200 group-hover:border-emerald-400"
                    }`} />

                    <div className="space-y-1">
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? "text-emerald-700" : "text-gray-400"}`}>
                        {evt.year}
                      </span>
                      <h4 className={`text-xs font-bold leading-tight ${isActive ? "text-emerald-900" : "text-gray-700 group-hover:text-emerald-800"}`}>
                        {evt.title}
                      </h4>
                      <p className="text-3xs text-gray-400 flex items-center gap-0.5">
                        <MapPin className="w-3 h-3 text-gray-400 shrink-0" /> {evt.location}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Event card details */}
          <div id="active-event-details" className="bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100/60 rounded-xl p-5 shadow-xs space-y-4 text-left animate-fade-in">
            <div className="flex items-center gap-2">
              <Gem className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-900 font-bold text-xs uppercase tracking-wider">Peristiwa Terpilih</span>
            </div>
            
            <div className="space-y-1">
              <h4 className="text-sm font-bold text-emerald-900 leading-snug">{activeEvent.title}</h4>
              <p className="text-3xs text-emerald-600 font-semibold">{activeEvent.year} • {activeEvent.location}</p>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
              {activeEvent.description}
            </p>

            <div className="space-y-1 border-t border-emerald-100/40 pt-3">
              <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-wide">Tokoh Kunci Terlibat:</p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeEvent.figures.map((fig, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-emerald-100/60 text-emerald-800 font-semibold text-[10px]">
                    {fig}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Kanan: Culinary & Food Directory Explorer (Col: 7) */}
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-2 text-emerald-700">
                <Utensils className="w-5 h-5 text-emerald-600" />
                <h3 className="text-base font-bold text-gray-800">Kuliner Khas & Kue Pengasingan</h3>
              </div>

              {/* Culinary Category buttons */}
              <div className="flex flex-wrap gap-1">
                {[
                  { label: "Semua", id: "Semua" },
                  { label: "Kudapan & Kue", id: "Kudapan" },
                  { label: "Hasil Laut", id: "Marine" },
                  { label: "Makanan Utama", id: "Makanan Utama" },
                  { label: "Kue Kering", id: "Kering" }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedFoodCategory(cat.id)}
                    className={`px-2 py-1 rounded text-3xs font-extrabold leading-tight cursor-pointer uppercase tracking-wider transition-all ${
                      selectedFoodCategory === cat.id 
                        ? "bg-[#2D5A27] text-white shadow-3xs" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Search inputs */}
            <div className="relative">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari Kue Pelite, Otak-Otak Muntok, bumbu tauco..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                id="food-search-input"
                className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700"
              />
            </div>

            {/* Food Grid list */}
            <div className="space-y-4" id="culinary-list">
              {filteredFood.map((food) => (
                <div 
                  key={food.id}
                  className="p-5 border border-gray-100 rounded-xl bg-white hover:border-emerald-100 transition-all shadow-3xs flex flex-col md:flex-row gap-5 items-start text-left"
                >
                  <div className="space-y-3 flex-1 flex flex-col justify-between h-full">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-bold text-gray-800">{food.name}</h4>
                        <span className="text-[10px] font-bold text-amber-500">★ {food.rating.toFixed(1)}</span>
                      </div>
                      <span className="text-[9px] bg-amber-50 text-amber-800 border-amber-100 px-2 py-0.5 rounded-md font-bold inline-block">
                        {food.category}
                      </span>
                      <p className="text-xs text-gray-600 leading-relaxed pt-1">
                        {food.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 p-3 rounded-lg bg-gray-50 border border-gray-100 text-2xs w-full text-left">
                      <p className="text-gray-500 leading-relaxed">
                        <strong className="text-gray-700">Bahan Baku:</strong> {food.ingredients}
                      </p>
                      <p className="text-emerald-800 leading-relaxed font-semibold italic text-[11px] pt-1">
                        <strong className="text-emerald-900 not-italic">Kisah Sejarah:</strong> {food.history}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAskAiAboutRecipe(food)}
                      className="mt-2 py-1.5 px-3 rounded bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-2xs inline-flex items-center gap-1 transition-colors self-start cursor-pointer border border-emerald-100/40"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                      Terapkan Resep via AI Gemini →
                    </button>
                  </div>
                </div>
              ))}
              
              {filteredFood.length === 0 && (
                <div className="py-12 text-center text-gray-400">
                  <p className="text-xs">Tidak menemukan makanan tradisional yang cocok dengan pencarian Anda.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

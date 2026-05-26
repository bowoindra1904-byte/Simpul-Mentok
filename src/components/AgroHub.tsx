import React, { useState, useEffect } from "react";
import { 
  Coins, 
  HelpCircle, 
  Leaf, 
  ArrowRight, 
  ChevronRight, 
  Calculator, 
  Info, 
  TrendingUp, 
  Sprout, 
  BrainCircuit, 
  AlertCircle,
  TrendingDown,
  RefreshCw
} from "lucide-react";
import { CommodityPricesResponse, PriceDataPoint } from "../types";

interface AgroHubProps {
  setActiveTab: (tab: string) => void;
  setAiQueryPreset: (prompt: string) => void;
}

export default function AgroHub({ setActiveTab, setAiQueryPreset }: AgroHubProps) {
  const [loading, setLoading] = useState<boolean>(true);
  const [priceResponse, setPriceResponse] = useState<CommodityPricesResponse | null>(null);
  const [activeCommodity, setActiveCommodity] = useState<"lada" | "sawit" | "karet">("lada");
  const [hoveredPoint, setHoveredPoint] = useState<{ point: PriceDataPoint; idx: number } | null>(null);

  // Fertilizer List states
  const [fertilizerList, setFertilizerList] = useState<any[]>([]);
  const [fertSyncTime, setFertSyncTime] = useState<string>("");
  const [fertSyncing, setFertSyncing] = useState<boolean>(false);

  // Calculator State
  const [calcSelectedTab, setCalcSelectedTab] = useState<"lada" | "sawit">("lada");
  const [farmSize, setFarmSize] = useState<number>(1.5);
  const [yieldEstimate, setYieldEstimate] = useState<number>(800); // kg/ha for lada, sawit around 12000 kg/ha
  const [fertilizerCost, setFertilizerCost] = useState<number>(3500000); // Rp
  const [laborCost, setLaborCost] = useState<number>(2000000); // Rp
  const [showCalcResults, setShowCalcResults] = useState<boolean>(false);

  const fetchFertilizers = async (isManualSync = false) => {
    if (isManualSync) setFertSyncing(true);
    try {
      const res = await fetch("/api/fertilizer-prices");
      if (res.ok) {
        const data = await res.json();
        setFertilizerList(data.fertilizers);
        setFertSyncTime(data.lastSync);
      }
    } catch (err) {
      console.error("Gagal sinkronisasi harga pupuk", err);
    } finally {
      if (isManualSync) {
        setTimeout(() => setFertSyncing(false), 500); // 500ms spinner delay for interactive responsiveness
      }
    }
  };

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch("/api/commodity-prices");
        if (res.ok) {
          const data = await res.json();
          setPriceResponse(data);
        }
      } catch (err) {
        console.error("Gagal mengambil data harga komoditas", err);
      } finally {
        setLoading(false);
      }
    };
    fetchPrices();
    fetchFertilizers(); // Initial fetch
  }, []);

  const handleAskClinic = (disease: string) => {
    const prompt = `Saya adalah petani lada dari Bangka Barat. Tolong bantu saya mengenai penyakit tanaman lada ini: ${disease}. Apa penyebab utama, gejala awal, dan bagaimana langkah penanganan biologis serta kimiawi yang ramah lingkungan?`;
    setAiQueryPreset(prompt);
    setActiveTab("ai");
  };

  // Safe Math & SVG coordinate mapping for the beautiful interactive SVG Chart
  const renderSvgChart = () => {
    if (!priceResponse || priceResponse.prices.length === 0) return null;

    const prices = priceResponse.prices;
    const width = 600;
    const height = 280;
    const padding = 50;

    // Extracting commodity values
    const dataValues = prices.map(p => p[activeCommodity]);
    const maxVal = Math.max(...dataValues) * 1.05;
    const minVal = Math.min(...dataValues) * 0.95;

    const getX = (index: number) => {
      return padding + (index * (width - padding * 2)) / (prices.length - 1);
    };

    const getY = (val: number) => {
      return height - padding - ((val - minVal) / (maxVal - minVal)) * (height - padding * 2);
    };

    // Construct svg polyline string
    const pointsStr = prices.map((p, idx) => `${getX(idx)},${getY(p[activeCommodity])}`).join(" ");

    // For linear gradient area underneath the line
    const areaPointsStr = `${getX(0)},${height - padding} ${pointsStr} ${getX(prices.length - 1)},${height - padding}`;

    // Get currency labeling
    const getFormattedValue = (v: number) => {
      if (v >= 1000) {
        return `Rp ${(v / 1000).toFixed(1)}K`;
      }
      return `Rp ${v}`;
    };

    return (
      <div className="relative w-full bg-slate-900 rounded-xl p-4 md:p-6 border border-slate-800 shadow-inner">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4">
          <div>
            <span className="text-3xs text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-emerald-400" /> Grafik Tren Harga Bulanan
            </span>
            <h4 className="text-base font-bold text-white mt-1 capitalize">
              {activeCommodity === "lada" ? "Lada Putih Muntok (Sertifikat IG)" : activeCommodity === "sawit" ? "Kelapa Sawit (TBS)" : "Karet Rakyat"}
            </h4>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveCommodity("lada")}
              className={`px-3 py-1 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                activeCommodity === "lada" 
                  ? "bg-emerald-500 text-teal-950 border-emerald-400" 
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              Lada Putih
            </button>
            <button
              onClick={() => setActiveCommodity("sawit")}
              className={`px-3 py-1 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                activeCommodity === "sawit" 
                  ? "bg-emerald-500 text-teal-950 border-emerald-400" 
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              Sawit
            </button>
            <button
              onClick={() => setActiveCommodity("karet")}
              className={`px-3 py-1 text-xs font-semibold rounded-md border transition-all cursor-pointer ${
                activeCommodity === "karet" 
                  ? "bg-emerald-500 text-teal-950 border-emerald-400" 
                  : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700"
              }`}
            >
              Karet
            </button>
          </div>
        </div>

        {/* Custom SVG Viewbox */}
        <div className="w-full overflow-x-auto">
          <svg className="mx-auto" viewBox={`0 0 ${width} ${height}`} width="100%" height="240" style={{ minWidth: "500px" }}>
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.0"/>
              </linearGradient>
            </defs>
            
            {/* Grid Lines */}
            <line x1={padding} y1={getY(minVal)} x2={width - padding} y2={getY(minVal)} stroke="#1e293b" strokeWidth="1" strokeDasharray="3" />
            <line x1={padding} y1={getY((maxVal + minVal) / 2)} x2={width - padding} y2={getY((maxVal + minVal) / 2)} stroke="#1e293b" strokeWidth="1" strokeDasharray="3" />
            <line x1={padding} y1={getY(maxVal)} x2={width - padding} y2={getY(maxVal)} stroke="#1e293b" strokeWidth="1" strokeDasharray="3" />

            {/* Gradient Area beneath curves */}
            <polygon points={areaPointsStr} fill="url(#chartGradient)" />

            {/* Line Path */}
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={pointsStr}
            />

            {/* Data Points and Interaction Circles */}
            {prices.map((p, idx) => {
              const cx = getX(idx);
              const cy = getY(p[activeCommodity]);
              const isHovered = hoveredPoint?.idx === idx;
              return (
                <g key={idx}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHovered ? 6 : 4}
                    fill={isHovered ? "#34d399" : "#10b981"}
                    stroke="#0f172a"
                    strokeWidth="2"
                    className="cursor-pointer transition-all duration-150"
                    onMouseEnter={() => setHoveredPoint({ point: p, idx })}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  {/* Outer glowing halo on hover */}
                  {isHovered && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r="12"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="1.5"
                      strokeOpacity="0.4"
                    />
                  )}
                </g>
              );
            })}

            {/* X-axis labels (months) */}
            {prices.map((p, idx) => (
              <text
                key={idx}
                x={getX(idx)}
                y={height - 15}
                fill="#94a3b8"
                fontSize="10"
                textAnchor="middle"
                fontWeight="500"
              >
                {p.month}
              </text>
            ))}

            {/* Y-axis labels */}
            <text x={padding - 10} y={getY(minVal) + 3} fill="#64748b" fontSize="9" textAnchor="end">{getFormattedValue(minVal)}</text>
            <text x={padding - 10} y={getY((maxVal + minVal) / 2) + 3} fill="#64748b" fontSize="9" textAnchor="end">{getFormattedValue((maxVal + minVal) / 2)}</text>
            <text x={padding - 10} y={getY(maxVal) + 3} fill="#64748b" fontSize="9" textAnchor="end">{getFormattedValue(maxVal)}</text>
          </svg>
        </div>

        {/* Hover Information Overlay */}
        <div className="mt-4 flex justify-between items-center text-slate-400 text-xs bg-slate-800/50 p-3 rounded-lg border border-slate-700/60 min-h-[44px]">
          {hoveredPoint ? (
            <div className="flex items-center gap-2 w-full justify-between">
              <span className="text-emerald-400 font-bold">{hoveredPoint.point.month}</span>
              <div className="flex items-center gap-4">
                <span className="text-white">Harga Pasar: <strong className="text-emerald-400 font-semibold text-sm">Rp {hoveredPoint.point[activeCommodity].toLocaleString("id-ID")}</strong> / Kg</span>
                <span className="text-3xs bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded border border-emerald-500/20">Aktif</span>
              </div>
            </div>
          ) : (
            <p className="text-center w-full text-slate-500 italic text-2xs">
              Maju-mundurkan kursor di atas lingkaran hijau untuk detail angka nominal bulanan
            </p>
          )}
        </div>
        <div className="flex justify-between items-center mt-3 text-3xs text-slate-500 px-1">
          <span>* Diperbarui berkala oleh Disperindag Babar</span>
          <span>Satuan: Rupiah per Kilogram (Rp/Kg)</span>
        </div>
      </div>
    );
  };

  // Profit/Revenue Calculator logic
  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setShowCalcResults(true);
  };

  const getCalculatorResults = () => {
    // Current prices based on latest index
    const pricePerKg = calcSelectedTab === "lada" ? 138000 : 2890;
    const totalYieldKg = farmSize * yieldEstimate;
    const grossRevenue = totalYieldKg * pricePerKg;
    const totalCost = fertilizerCost + laborCost;
    const netProfit = grossRevenue - totalCost;
    const roiPercent = grossRevenue > 0 ? ((netProfit / totalCost) * 100).toFixed(1) : "0";
    const isHealthy = netProfit > (totalCost * 0.3); // Profit margin > 30%

    return {
      pricePerKg,
      totalYieldKg,
      grossRevenue,
      totalCost,
      netProfit,
      roiPercent,
      isHealthy
    };
  };

  return (
    <div className="space-y-8 animate-fade-in" id="agro-tab">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-sans font-bold text-gray-800">Pojok Pertanian & Perkebunan</h2>
        <p className="text-xs text-gray-500">Pusat harga pasar, kalkulator hasil bumi, dan informasi penanggulangan hama lada putih</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Kolom Kiri: Real-time harga & Chart */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <div>
                <h3 className="text-base font-bold text-gray-800">Informasi Harga Komoditas Utama</h3>
                <p className="text-2xs text-gray-500">Muntok White Pepper, Fresh Palm Oil (TBS), dan Karet Rakyat</p>
              </div>
              <span className="text-3xs bg-emerald-100 text-emerald-800 rounded-full px-2 py-0.5 font-bold uppercase tracking-wider">
                Mei 2026
              </span>
            </div>

            {loading ? (
              <div className="h-64 flex justify-center items-center text-slate-400">
                <p className="text-xs animate-pulse">Mengambil data harga pasar terkini...</p>
              </div>
            ) : (
              renderSvgChart()
            )}
          </div>

          {/* HARGA PUPUK TERUPDATE REALTIME */}
          <div className="bg-white border border-[#E1E5D8] rounded-xl p-6 shadow-xs space-y-4 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F0F2EB] pb-3">
              <div>
                <h3 className="text-base font-bold text-gray-800 flex items-center gap-1.5">
                  <Leaf className="w-5 h-5 text-emerald-650 animate-bounce" /> Katalog Harga Pupuk Nasional & Bangka Barat
                </h3>
                <p className="text-2xs text-gray-500">Dua kategori pupuk: Harga Eceran Tertinggi (HET) bersubsidi maupun non-subsidi utama</p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
                  Sync: {fertSyncTime || "Hari ini"}
                </span>
                <button
                  type="button"
                  onClick={() => fetchFertilizers(true)}
                  disabled={fertSyncing}
                  className="p-1.5 rounded-md hover:bg-gray-100 text-[#2D5A27] transition-all cursor-pointer border border-[#CCD5AE] inline-flex items-center justify-center disabled:opacity-50"
                  title="Sinkronkan Harga"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${fertSyncing ? "animate-spin" : ""}`} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-[#FAFAF8] text-gray-500 border-b border-[#F0F2EB]">
                    <th className="py-2.5 px-3 font-semibold text-left">Nama Pupuk</th>
                    <th className="py-2.5 px-3 font-semibold text-left">Kategori</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Harga Resmi</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Perubahan</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Satuan</th>
                    <th className="py-2.5 px-3 font-semibold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0F2EB]">
                  {fertilizerList.map((fert) => (
                    <tr key={fert.id} className="hover:bg-gray-50/55 transition-colors">
                      <td className="py-3 px-3 font-bold text-[#2D3326]">{fert.name}</td>
                      <td className="py-3 px-3">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${
                          fert.type === "subsidi"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-100"
                            : "bg-amber-50 text-amber-800 border-amber-100"
                        }`}>
                          {fert.type === "subsidi" ? "Subsidi Kementan" : "Non-Subsidi"}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-right font-extrabold text-[#2D3326]">
                        Rp {fert.price.toLocaleString("id-ID")}
                      </td>
                      <td className="py-3 px-3 text-right font-semibold">
                        {fert.change === 0 ? (
                          <span className="text-gray-400">-</span>
                        ) : fert.change > 0 ? (
                          <span className="text-red-650 font-bold">+{fert.change}%</span>
                        ) : (
                          <span className="text-[#2D5A27] font-bold">{fert.change}%</span>
                        )}
                      </td>
                      <td className="py-3 px-3 text-center text-gray-400 font-semibold">{fert.unit}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                          fert.status === "Naik" 
                            ? "bg-red-100 text-red-800" 
                            : fert.status === "Turun" 
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-500"
                        }`}>
                          {fert.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {fertilizerList.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-gray-400 italic">
                        Memuat daftar harga pupuk subsidi...
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <p className="text-[9px] text-[#5C6E46] leading-relaxed italic">
              * Harga Eceran Tertinggi (HET) pupuk bersubsidi dipantau berkala berlandaskan ketetapan Kemenko Perekonomian & Peraturan Menteri Pertanian (Permentan).
            </p>
          </div>

          {/* Klinik Hama Lada Putih */}
          <div className="bg-gradient-to-br from-emerald-900 to-teal-950 rounded-xl p-6 text-white shadow-md space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <Sprout className="w-32 h-32" />
            </div>
            
            <div className="relative z-10 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 font-bold text-2xs border border-emerald-500/30">
                <BrainCircuit className="w-3.5 h-3.5 text-emerald-400" />
                <span>Klinik Tanya AI Gemini (Terintegrasi)</span>
              </div>
              <h3 className="text-lg font-sans font-bold">Konsultasi Hama & Nutrisi Lada Putih</h3>
              <p className="text-emerald-100/80 text-xs leading-relaxed max-w-xl">
                Bangka Barat terkenal dengan lada putih berkualitas tinggi (Muntok White Pepper). Namun, tanaman lada rentan penyakit busuk akar dan rontok daun. Ketuk topik di bawah untuk memicu Diagnosis AI seketika:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => handleAskClinic("Busuk Pangkal Batang Lada (Phytophthora capsici)")}
                  className="p-3 text-left rounded-lg bg-teal-900/60 hover:bg-teal-900 border border-emerald-500/20 text-emerald-100 text-xs font-semibold flex items-center justify-between group transition-all"
                >
                  <span>Penyakit Busuk Pangkal Batang Lada (BPB)</span>
                  <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => handleAskClinic("Penyakit Kuning Daun Lada (Nematoda parasit)")}
                  className="p-3 text-left rounded-lg bg-teal-900/60 hover:bg-teal-900 border border-emerald-500/20 text-emerald-100 text-xs font-semibold flex items-center justify-between group transition-all"
                >
                  <span>Penyakit Daun Kuning & Kerdil</span>
                  <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => handleAskClinic("Hama Serangga Penggerek Batang (Lophobaris piperis)")}
                  className="p-3 text-left rounded-lg bg-teal-900/60 hover:bg-teal-900 border border-emerald-500/20 text-emerald-100 text-xs font-semibold flex items-center justify-between group transition-all"
                >
                  <span>Hama Kumbang Penggerek Sengat</span>
                  <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                </button>
                <button
                  onClick={() => handleAskClinic("Rekomendasi Pemupukan Lada Organik Meningkatkan Aroma Khas")}
                  className="p-3 text-left rounded-lg bg-teal-900/60 hover:bg-teal-900 border border-emerald-500/20 text-emerald-100 text-xs font-semibold flex items-center justify-between group transition-all"
                >
                  <span>Pemupukan Lada Agar Hasil Padat</span>
                  <ChevronRight className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Kalkulator kelayakan panen */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-emerald-700">
              <Calculator className="w-5 h-5" />
              <h3 className="text-base font-bold text-gray-800">Uji Kelayakan Hasil Panen</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Prediksi laba kotor, biaya operasional perkebunan, dan status kesehatan keuangan panen Anda secara mandiri di Bangka Barat.
            </p>

            <div className="flex bg-gray-50 rounded-lg p-1 border">
              <button
                type="button"
                onClick={() => {
                  setCalcSelectedTab("lada");
                  setYieldEstimate(800);
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-colors ${
                  calcSelectedTab === "lada" ? "bg-white text-emerald-700 shadow-3xs" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Pertanian Lada
              </button>
              <button
                type="button"
                onClick={() => {
                  setCalcSelectedTab("sawit");
                  setYieldEstimate(14000);
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-colors ${
                  calcSelectedTab === "sawit" ? "bg-white text-emerald-700 shadow-3xs" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                Kelapa Sawit (TBS)
              </button>
            </div>

            <form onSubmit={handleCalculate} className="space-y-4">
              <div>
                <label className="block text-2xs text-gray-500 font-bold uppercase mb-1">
                  Luas Area Kebun (Hektar)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  id="calc-farm-size"
                  value={farmSize}
                  onChange={(e) => setFarmSize(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block text-2xs text-gray-500 font-bold uppercase mb-1">
                  Estimasi Yield Rata-Rata (Kg / Hektar)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    min="1"
                    id="calc-yield-estimate"
                    value={yieldEstimate}
                    onChange={(e) => setYieldEstimate(parseInt(e.target.value) || 0)}
                    className="w-full px-3 py-2 pr-12 text-sm rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700"
                    required
                  />
                  <span className="absolute right-3 top-2.5 text-2xs text-gray-400 font-bold">Kg</span>
                </div>
                <p className="text-[10px] text-gray-400 mt-1 italic">
                  * Lada umumnya 600-1100 kg/ha. Sawit rata-rata 10,000-18,000 kg/ha.
                </p>
              </div>

              <div>
                <label className="block text-2xs text-gray-500 font-bold uppercase mb-1">
                  Pengeluaran Pupuk & Obat Tanaman (Rp)
                </label>
                <input
                  type="number"
                  min="0"
                  id="calc-fertilizer-cost"
                  value={fertilizerCost}
                  onChange={(e) => setFertilizerCost(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block text-2xs text-gray-500 font-bold uppercase mb-1">
                  Pengeluaran Pekerja & Upah Panen (Rp)
                </label>
                <input
                  type="number"
                  min="0"
                  id="calc-labor-cost"
                  value={laborCost}
                  onChange={(e) => setLaborCost(parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700"
                  required
                />
              </div>

              <button
                type="submit"
                id="btn-hitung-kelayakan"
                className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors cursor-pointer flex justify-center items-center gap-2"
              >
                Hitung Proyeksi Laba →
              </button>
            </form>
          </div>

          {showCalcResults && (() => {
            const results = getCalculatorResults();
            return (
              <div id="calculator-results" className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4 animate-slide-up text-left">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-bold text-gray-800">Proyeksi Hasil Analisis</span>
                  <span className={`px-2 py-0.5 rounded text-3xs font-bold leading-none ${
                    results.isHealthy ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                  }`}>
                    {results.isHealthy ? "✓ Finansial Sehat" : "⚠ Untung Minim"}
                  </span>
                </div>

                <div className="space-y-2 border-t border-gray-50 pt-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Total Produksi</span>
                    <span className="font-semibold text-gray-800">{results.totalYieldKg.toLocaleString("id-ID")} Kg</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Harga Acuan Meja</span>
                    <span className="font-semibold text-gray-800">Rp {results.pricePerKg.toLocaleString("id-ID")}/Kg</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Laba Pendapatan Kotor</span>
                    <span className="font-semibold text-emerald-600">Rp {results.grossRevenue.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Biaya Pengeluaran (Modal)</span>
                    <span className="font-semibold text-red-600">- Rp {results.totalCost.toLocaleString("id-ID")}</span>
                  </div>
                  <div className="flex justify-between text-xs border-t border-gray-100 pt-2 font-bold">
                    <span className="text-gray-800">Laba Bersih Terbawa</span>
                    <span className={results.netProfit >= 0 ? "text-emerald-700" : "text-red-700"}>
                      {results.netProfit < 0 ? "-" : ""} Rp {Math.abs(results.netProfit).toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>

                <div className={`p-3 rounded-lg border flex gap-2.5 items-start ${
                  results.isHealthy ? "bg-emerald-50/50 border-emerald-100 text-emerald-800" : "bg-amber-50/50 border-amber-100 text-amber-800"
                }`}>
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-current" />
                  <p className="text-[11px] leading-relaxed">
                    {results.isHealthy 
                      ? "Proyeksi finansial menunjukkan imbal hasil (ROI) menguntungkan "+results.roiPercent+"%. Disarankan menginvestasikan sebagian keuntungan untuk optimalisasi pupuk hayati guna melembabkan kesuburan tanah." 
                      : "Margin laba Anda tipis ("+results.roiPercent+"%). Waspadai pemborosan biaya upah atau coba lakukan pemupukan kompos buatan sendiri untuk menekan pengoperasian primer kebun."}
                  </p>
                </div>
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

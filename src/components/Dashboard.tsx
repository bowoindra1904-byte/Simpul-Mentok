import React, { useState, useEffect } from "react";
import { 
  Landmark, 
  MapPin, 
  CloudSun, 
  Waves, 
  Thermometer, 
  Wind, 
  Activity, 
  LineChart, 
  ShieldAlert, 
  Clock, 
  ChevronRight,
  TrendingUp,
  Award,
  Ship,
  Calculator,
  Users,
  Car,
  Truck,
  Info
} from "lucide-react";
import { districtsInfo } from "../data";

interface DashboardProps {
  setActiveTab: (tab: string) => void;
  reportCount: number;
}

export default function Dashboard({ setActiveTab, reportCount }: DashboardProps) {
  const [localTime, setLocalTime] = useState<string>("");
  
  // Port Tariff Calculator States
  const [ticketCategory, setTicketCategory] = useState<string>("passenger"); // passenger or vehicle
  const [passengerType, setPassengerType] = useState<string>("dewasa");
  const [vehicleType, setVehicleType] = useState<string>("gol2");
  const [quantity, setQuantity] = useState<number>(1);
  const [calculatedTotal, setCalculatedTotal] = useState<number>(16000);

  // Active terminal queue status simulation
  const [queueStatus, setQueueStatus] = useState<string>("Lancar");
  const [currentWaitingTime, setCurrentWaitingTime] = useState<string>("30-45 Menit");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZoneName: "short"
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Recalculate Fare whenever choices change
  useEffect(() => {
    let pricePerUnit = 0;
    if (ticketCategory === "passenger") {
      if (passengerType === "dewasa") {
        pricePerUnit = 16000;
      } else {
        pricePerUnit = 5000;
      }
    } else {
      switch (vehicleType) {
        case "sepeda": pricePerUnit = 21000; break;
        case "gol2": pricePerUnit = 42000; break; // Motor <500cc
        case "gol3": pricePerUnit = 88000; break; // Motor >500cc
        case "gol4a": pricePerUnit = 385000; break; // Mobil Pribadi
        case "gol4b": pricePerUnit = 345000; break; // Barang/Pick-Up
        case "gol5a": pricePerUnit = 755000; break; // Bus Sedang
        case "gol5b": pricePerUnit = 680000; break; // Truk Logistik
        case "gol6a": pricePerUnit = 1250000; break; // Bus Besar
        case "gol6b": pricePerUnit = 1100000; break; // Truk Besar
        default: pricePerUnit = 0;
      }
    }
    setCalculatedTotal(pricePerUnit * quantity);
  }, [ticketCategory, passengerType, vehicleType, quantity]);

  // Simple statistics
  const quickStats = [
    {
      label: "Lada Putih Terdaftar",
      value: "Muntok White Pepper",
      desc: "Indikasi Geografis Nasional",
      icon: Award,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      label: "Harga Sawit (TBS)",
      value: "Rp 2.890 / Kg",
      desc: "Terjadi kenaikan pekan ini",
      icon: TrendingUp,
      color: "text-amber-600 bg-amber-50 border-amber-100"
    },
    {
      label: "Kolong Tambang Terpantau",
      value: "42 Titik Utama",
      desc: "Reklamasi & Pengawasan Nyata",
      icon: Activity,
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      label: "Laporan Darurat Warga",
      value: `${reportCount} Aktif`,
      desc: "Butuh peninjauan instansi",
      icon: ShieldAlert,
      color: "text-rose-600 bg-rose-50 border-rose-100"
    }
  ];

  // Map icon strings to actual Lucide components
  const getDistrictIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case "muntok (mentok)": return Landmark;
      case "parittiga": return Activity;
      case "jebus": return Activity;
      case "kelapa": return ChevronRight;
      case "tempilang": return wavesIconFallback();
      default: return MapPin;
    }
  };

  const wavesIconFallback = () => Waves;

  return (
    <div className="space-y-8 animate-fade-in" id="dashboard-tab">
      {/* Banner Utama */}
      <div 
        id="hero-banner"
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-900 p-8 md:p-12 text-white shadow-lg"
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-emerald-700/20 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-80 h-80 rounded-full bg-teal-800/25 blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-emerald-700/40 px-3 py-1 text-xs font-medium border border-emerald-500/30">
            <Clock className="w-3.5 h-3.5 text-emerald-300" />
            <span className="text-emerald-100">Bumi Sejiran Setason Digital • {localTime}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-white leading-tight">
            Simpul Bangka Barat
          </h1>
          <p className="text-emerald-100/90 text-sm md:text-base leading-relaxed">
            Portal integrasi, peta kerawanan kolong tambang, pusat harga komoditas lada sahang/sawit, sejarah kota pusaka Muntok, serta sistem konsultasi warga bertenaga AI Gemini.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button 
              onClick={() => setActiveTab("ai")}
              id="btn-tanya-ai"
              className="px-5 py-2.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-teal-950 font-medium text-sm transition-colors cursor-pointer shadow-md shadow-emerald-950/20"
            >
              Tanya AI Gemini Babar →
            </button>
            <button 
              onClick={() => setActiveTab("safety")}
              id="btn-lapor-potensi"
              className="px-5 py-2.5 rounded-lg bg-teal-800 hover:bg-teal-700 text-teal-100 font-medium text-sm border border-emerald-500/30 transition-colors cursor-pointer"
            >
              Lapor Bahaya Tambang
            </button>
          </div>
        </div>
      </div>

      {/* Info Cuaca & Pasang Surut Air Laut */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div id="weather-card" className="col-span-1 md:col-span-2 rounded-xl bg-white border border-gray-100 p-6 shadow-xs flex flex-col md:flex-row gap-6 items-center">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-amber-50 text-amber-500 rounded-full">
              <CloudSun className="w-12 h-12" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">CUACA BANGKA BARAT HARI INI</p>
              <h3 className="text-2xl font-bold text-gray-800">Cerah Berawan</h3>
              <p className="text-xs text-emerald-600 font-semibold mt-0.5">Sangat Ideal untuk Jemur Lada Putih</p>
            </div>
          </div>
          
          <div className="w-px h-12 bg-gray-100 hidden md:block" />

          <div className="grid grid-cols-3 gap-6 w-full md:w-auto flex-1">
            <div className="text-center md:text-left">
              <p className="text-2xs text-gray-400 flex items-center justify-center md:justify-start gap-1">
                <Thermometer className="w-3 h-3 text-red-400" /> Suhu
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-1">31 °C / 26 °C</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-2xs text-gray-400 flex items-center justify-center md:justify-start gap-1">
                <Wind className="w-3 h-3 text-blue-400" /> Angin
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-1">12 Km/Jam</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-2xs text-gray-400 flex items-center justify-center md:justify-start gap-1">
                <Waves className="w-3 h-3 text-emerald-400" /> Kelembapan
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-1">79%</p>
            </div>
          </div>
        </div>

        <div id="tide-card" className="rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-6 shadow-xs relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-2xs text-blue-700 font-bold tracking-wider">PASANG SURUT SELAT BANGKA</p>
              <Waves className="w-4 h-4 text-blue-500 animate-pulse" />
            </div>
            <h4 className="text-xl font-bold text-blue-900">Pasang Mengalami Surut</h4>
            <p className="text-xs text-blue-700/80 leading-relaxed">
              Arus surut menuju malam hari pukul 18.15 WIB. Nelayan pesisir Muntok dan Tempilang disarankan berhati-hati pada karang dangkal.
            </p>
          </div>
          <div className="absolute -bottom-6 -right-6 text-blue-100 pointer-events-none opacity-50">
            <Waves className="w-24 h-24" />
          </div>
        </div>
      </div>

      {/* Grid Statistik Cepat */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="quick-stats-grid">
        {quickStats.map((stat, idx) => {
          const IconComponent = stat.icon;
          return (
            <div 
              key={idx}
              className={`p-5 rounded-xl border flex flex-col justify-between shadow-2xs gap-3 ${stat.color} transition-all duration-200 hover:scale-[1.01]`}
            >
              <div className="flex justify-between items-start">
                <p className="text-2xs font-semibold uppercase tracking-wider text-gray-500">{stat.label}</p>
                <div className="p-1.5 rounded-lg bg-white/60">
                  <IconComponent className="w-4 h-4" />
                </div>
              </div>
              <div>
                <h4 className="text-base md:text-lg font-sans font-bold text-gray-800 leading-tight">{stat.value}</h4>
                <p className="text-2xs text-gray-500/90 mt-0.5">{stat.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* NEW INTERACTIVE SECTION: Tanjung Kalian Port & Tariff Calculator */}
      <div id="port-logistics-section" className="bg-white border border-[#E1E5D8] rounded-2xl p-6 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#F0F2EB] pb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#E9EDC9] text-[#2D5A27] rounded-xl">
              <Ship className="w-6 h-6" />
            </div>
            <div className="text-left">
              <h3 className="text-lg font-bold text-[#2D3326]">Arus Logistik & Penyeberangan Tanjung Kalian</h3>
              <p className="text-xs text-gray-500">Info keberangkatan kapal penyeberangan KMP Muntok - Tanjung Api-Api (Sumsel)</p>
            </div>
          </div>
          <div className="flex gap-2 shrink-0">
            <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-600 inline-block animate-ping" />
              Sistem Operasional: Normal
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Live Schedules & Traffic Depth (Col: 7) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div>
              <h4 className="text-xs font-bold text-[#5C6E46] uppercase tracking-wider mb-2">Jadwal Keberangkatan KMP Terdekat Hari Ini</h4>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-[#FAFAF8] text-gray-500 border-b border-[#F0F2EB]">
                      <th className="py-2.5 px-3 font-semibold text-left">Nama Kapal (KMP)</th>
                      <th className="py-2.5 px-3 font-semibold text-left">Asal</th>
                      <th className="py-2.5 px-3 font-semibold text-left">Tujuan</th>
                      <th className="py-2.5 px-3 font-semibold text-left">Waktu Berangkat</th>
                      <th className="py-2.5 px-3 font-semibold text-left">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0F2EB]">
                    <tr>
                      <td className="py-3 px-3 font-bold text-[#2D3326] flex items-center gap-1.5">
                        <Ship className="w-3.5 h-3.5 text-emerald-600" /> KMP Menumbing
                      </td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Kalian</td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Api-Api</td>
                      <td className="py-3 px-3 font-bold text-[#2D5A27]">14:20 WIB</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">Siap Muat</span></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-bold text-[#2D3326] flex items-center gap-1.5">
                        <Ship className="w-3.5 h-3.5 text-emerald-600" /> KMP Kuala Batee
                      </td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Kalian</td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Api-Api</td>
                      <td className="py-3 px-3 text-slate-700 font-semibold">16:00 WIB</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[#F0F2EB] text-gray-500 text-[10px] font-bold">Terjadwal</span></td>
                    </tr>
                    <tr>
                      <td className="py-3 px-3 font-bold text-[#2D3326] flex items-center gap-1.5">
                        <Ship className="w-3.5 h-3.5 text-emerald-600" /> KMP Dharma Kartika</td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Kalian</td>
                      <td className="py-3 px-3 text-slate-700">Tanjung Api-Api</td>
                      <td className="py-3 px-3 text-slate-700 font-semibold">18:30 WIB</td>
                      <td className="py-3 px-3"><span className="px-2 py-0.5 rounded bg-[#F0F2EB] text-gray-500 text-[10px] font-bold">Terjadwal</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Simulated Live Queue Status */}
            <div className="bg-[#E9EDC9] rounded-xl p-4 border border-[#CCD5AE] space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-[#5C6E46] uppercase tracking-wider">Status Antrean Truk Logistik</span>
                <span className="text-[10px] bg-emerald-800 text-white font-bold px-2 py-0.5 rounded">Zona Penyangga Kalian</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div 
                  onClick={() => {
                    setQueueStatus("Lancar");
                    setCurrentWaitingTime("20-40 Menit");
                  }}
                  className={`cursor-pointer p-2.5 rounded-lg border text-center transition-all ${
                    queueStatus === "Lancar" 
                      ? "bg-white border-green-600 shadow-3xs scale-[1.02]" 
                      : "bg-white/50 border-gray-200 hover:bg-white"
                  }`}
                >
                  <p className="text-[10px] font-bold text-[#2D3326]">Lancar</p>
                  <p className="text-xs text-green-700 font-extrabold mt-0.5">Hijau (Normal)</p>
                </div>
                
                <div 
                  onClick={() => {
                    setQueueStatus("Padat Merayap");
                    setCurrentWaitingTime("1.5 - 2 Jam");
                  }}
                  className={`cursor-pointer p-2.5 rounded-lg border text-center transition-all ${
                    queueStatus === "Padat Merayap" 
                      ? "bg-white border-amber-600 shadow-3xs scale-[1.02]" 
                      : "bg-white/50 border-gray-200 hover:bg-white"
                  }`}
                >
                  <p className="text-[10px] font-bold text-[#2D3326]">Sedang</p>
                  <p className="text-xs text-amber-700 font-extrabold mt-0.5">Kuning (2 Jam Tunda)</p>
                </div>

                <div 
                  onClick={() => {
                    setQueueStatus("Kritis (Antrean Panjang)");
                    setCurrentWaitingTime("4 - 6 Jam");
                  }}
                  className={`cursor-pointer p-2.5 rounded-lg border text-center transition-all ${
                    queueStatus.startsWith("Kritis") 
                      ? "bg-white border-rose-600 shadow-3xs scale-[1.02]" 
                      : "bg-white/50 border-gray-200 hover:bg-white"
                  }`}
                >
                  <p className="text-[10px] font-bold text-[#2D3326]">Sangat Padat</p>
                  <p className="text-xs text-rose-700 font-extrabold mt-0.5">Merah (4+ Jam Tunda)</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-2xs text-[#2D5A27] bg-white/40 p-2 rounded-lg">
                <Info className="w-4 h-4 shrink-0 text-emerald-800" />
                <p>Status Terpilih: <strong>{queueStatus}</strong>. Estimasi waktu penyeberangan & pemeriksaan dokumen tiket: <strong>{currentWaitingTime}</strong>.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Fare Calculator (Col: 5) */}
          <div className="lg:col-span-5 bg-stone-50 border border-[#E1E5D8] rounded-xl p-5 text-left space-y-4">
            <h4 className="text-xs font-bold text-[#5C6E46] uppercase tracking-wider flex items-center gap-1.5 border-b border-[#F0F2EB] pb-2">
              <Calculator className="w-4 h-4 text-emerald-700" /> Kalkulator Estimasi Tarif ASDP
            </h4>

            {/* Category selection */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setTicketCategory("passenger");
                  setQuantity(1);
                }}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  ticketCategory === "passenger"
                    ? "bg-[#2D5A27] text-white shadow-3xs"
                    : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-100"
                }`}
              >
                <Users className="w-3.5 h-3.5" /> Penumpang
              </button>
              <button
                type="button"
                onClick={() => {
                  setTicketCategory("vehicle");
                  setQuantity(1);
                }}
                className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  ticketCategory === "vehicle"
                    ? "bg-[#2D5A27] text-white shadow-3xs"
                    : "bg-white text-gray-500 hover:bg-gray-100 border border-gray-100"
                }`}
              >
                <Car className="w-3.5 h-3.5" /> Kendaraan
              </button>
            </div>

            {/* Input Selection depending on category */}
            {ticketCategory === "passenger" ? (
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Tipe Penumpang</label>
                <select
                  value={passengerType}
                  onChange={(e) => setPassengerType(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-800 focus:outline-hidden focus:border-[#2D5A27]"
                >
                  <option value="dewasa">Dewasa - Rp 16.000 / orang</option>
                  <option value="anak">Anak-anak - Rp 5.000 / orang</option>
                </select>
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Golongan Kendaraan (Resmi ASDP)</label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  className="w-full bg-white border border-gray-200 rounded-lg p-2 text-xs text-gray-800 focus:outline-hidden focus:border-[#2D5A27]"
                >
                  <option value="sepeda">Gol. I (Sepeda Dayung) - Rp 21.000</option>
                  <option value="gol2">Gol. II (Motor Roda Dua &lt; 500cc) - Rp 42.000</option>
                  <option value="gol3">Gol. III (Motor Roda Dua &gt; 500cc) - Rp 88.000</option>
                  <option value="gol4a">Gol. IVa (Mobil Penumpang Pribadi) - Rp 385.000</option>
                  <option value="gol4b">Gol. IVb (Mobil Barang/Pick-Up) - Rp 345.000</option>
                  <option value="gol5a">Gol. Va (Bus Penumpang Sedang) - Rp 755.000</option>
                  <option value="gol5b">Gol. Vb (Truk Logistik Sedang) - Rp 680.000</option>
                  <option value="gol6a">Gol. VIa (Bus Besar Panjang) - Rp 1.250.000</option>
                  <option value="gol6b">Gol. VIb (Truk Besar/Fuso) - Rp 1.100.000</option>
                </select>
              </div>
            )}

            {/* Quantity Input */}
            <div className="space-y-1">
              <label className="text-[10px] text-gray-500 font-bold uppercase">Jumlah / Unit</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-sm">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Receipt calculation result */}
            <div className="bg-[#E9EDC9]/30 rounded-xl p-4 border border-[#CCD5AE]/40 space-y-2">
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Rincian Estimasi:</span>
                <span className="font-bold text-[#2D3326] uppercase text-[10px]">Tiket Resmi ASDP</span>
              </div>
              
              <div className="flex justify-between items-baseline">
                <span className="text-sm font-bold text-[#2D5A27]">Total Biaya</span>
                <span className="text-lg font-extrabold text-[#2D5A27]">
                  Rp {calculatedTotal.toLocaleString("id-ID")}
                </span>
              </div>

              <p className="text-[9px] text-[#5C6E46] leading-relaxed">
                *Tarif di atas merupakan estimasi resmi layanan penyeberangan laut Pelabuhan Tanjung Kalian Muntok (Bangka) ke Tanjung Api-Api (Sumbar/Palembang). Tarif per Mei 2026.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profil Wilayah Kecamatan Bangka Barat */}
      <div className="space-y-4" id="district-profiles-section">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-sans font-bold text-gray-800">Distrik & Potensi Daerah</h2>
            <p className="text-xs text-gray-500">6 Kecamatan penopang perekonomian andalan Bangka Barat</p>
          </div>
          <span className="text-2xs text-emerald-600 font-bold uppercase tracking-widest">Sejiran Setason</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="districts-grid">
          {districtsInfo.map((dist, idx) => {
            const IconComponent = getDistrictIcon(dist.name);
            return (
              <div 
                key={idx}
                className="bg-white rounded-xl border border-gray-100 p-5 shadow-2xs hover:shadow-xs transition-shadow flex gap-4 text-left"
              >
                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0 self-start">
                  <IconComponent className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-bold text-gray-800">{dist.name}</h3>
                    <span className="text-3xs bg-emerald-100 text-emerald-800 rounded px-1.5 font-medium">Ibu kota: {dist.capital}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    <span className="font-semibold text-gray-600">Fokus Unggulan:</span> {dist.specialty}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}


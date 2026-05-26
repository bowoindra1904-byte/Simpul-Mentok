import React, { useState, useEffect } from "react";
import { 
  ShieldAlert, 
  AlertTriangle, 
  MapPin, 
  FileText, 
  Plus, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Info,
  Activity,
  User,
  Clock,
  Send,
  Loader,
  Camera,
  Trash2,
  Image,
  RefreshCw
} from "lucide-react";
import { Report } from "../types";
import { safetyChecklist } from "../data";

interface SafetyHubProps {
  onReportAdded: () => void;
  reports: Report[];
  setReports: React.Dispatch<React.SetStateAction<Report[]>>;
  reportsLoading: boolean;
  setReportsLoading: (loading: boolean) => void;
}

export default function SafetyHub({ onReportAdded, reports, setReports, reportsLoading, setReportsLoading }: SafetyHubProps) {
  // Accordion active id
  const [activeChecklistId, setActiveChecklistId] = useState<string | null>("k3-01");
  const [activeFilter, setActiveFilter] = useState<string>("semua");
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Form State
  const [formTitle, setFormTitle] = useState<string>("");
  const [formCategory, setFormCategory] = useState<"tambang" | "pertanian" | "kebencanaan" | "infrastruktur">("tambang");
  const [formLocation, setFormLocation] = useState<string>("");
  const [formDescription, setFormDescription] = useState<string>("");
  const [formReporter, setFormReporter] = useState<string>("");
  const [formIsUrgent, setFormIsUrgent] = useState<boolean>(false);
  const [formSuccess, setFormSuccess] = useState<boolean>(false);

  // Camera & Image Upload States
  const [formPhotoUrl, setFormPhotoUrl] = useState<string>("");
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string>("");

  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  // Close camera on modal close/unmount
  useEffect(() => {
    if (!showSubmitModal || formSuccess) {
      stopCamera();
    }
  }, [showSubmitModal, formSuccess]);

  const startCamera = async () => {
    setCameraError("");
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }, // prefer rear camera for capturing locations
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err: any) {
      console.error("Camera access failed:", err);
      setCameraError("Kamera perangkat tidak dapat diaktifkan atau diblokir. Silakan pilih opsi Unggah Foto.");
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const captureSnapshot = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      // Use original video dimensions or fallback
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        setFormPhotoUrl(dataUrl);
        stopCamera();
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 8 * 1024 * 1024) {
        alert("Ukuran gambar maksimal adalah 8MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormPhotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    // Refresh reports
    const fetchReports = async () => {
      setReportsLoading(true);
      try {
        const res = await fetch("/api/reports");
        if (res.ok) {
          const data = await res.json();
          setReports(data);
        }
      } catch (err) {
        console.error("Gagal mendapatkan laporan warga", err);
      } finally {
        setReportsLoading(false);
      }
    };
    fetchReports();
  }, [setReports, setReportsLoading]);

  const handleCreateReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formLocation || !formDescription || !formReporter) {
      alert("Harap lengkapi semua isian laporan.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formTitle,
          category: formCategory,
          location: formLocation,
          description: formDescription,
          reporter: formReporter,
          isUrgent: formIsUrgent,
          photoUrl: formPhotoUrl || undefined
        })
      });

      if (res.ok) {
        const newReport = await res.json();
        setReports(prev => [newReport, ...prev]);
        setFormSuccess(true);
        onReportAdded();
        
        // Reset Form
        setFormTitle("");
        setFormLocation("");
        setFormDescription("");
        setFormReporter("");
        setFormIsUrgent(false);
        setFormPhotoUrl("");

        setTimeout(() => {
          setFormSuccess(false);
          setShowSubmitModal(false);
        }, 2200);
      } else {
        alert("Gagal mengirim laporan ke server.");
      }
    } catch (err) {
      console.error(err);
      alert("Gagal terhubung ke jaringan server.");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredReports = activeFilter === "semua" 
    ? reports 
    : reports.filter(r => r.category === activeFilter);

  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "tambang":
        return { label: "K3 & Kolong", p: "bg-amber-100 text-amber-800 border-amber-200" };
      case "pertanian":
        return { label: "Hama / Tani", p: "bg-emerald-100 text-emerald-800 border-emerald-200" };
      case "kebencanaan":
        return { label: "Kebencanaan", p: "bg-rose-100 text-rose-800 border-rose-200" };
      default:
        return { label: "Infrastruktur", p: "bg-blue-100 text-blue-800 border-blue-200" };
    }
  };

  const getStatusTheme = (status: string) => {
    switch (status) {
      case "Selesai":
        return "bg-emerald-500 text-white";
      case "Sedang Ditangani":
        return "bg-amber-500 text-white";
      case "Sedang Diselidiki":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  return (
    <div className="space-y-8 animate-fade-in" id="safety-tab">
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-sans font-bold text-gray-800">Tambang Rakyat & Reklamasi Kolong</h2>
          <p className="text-xs text-gray-500">Pendampingan K3, monitoring lubang galian tambang kritis, dan pelaporan potensi bahaya warga</p>
        </div>
        <button
          onClick={() => setShowSubmitModal(true)}
          id="btn-buka-laporan"
          className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-bold leading-tight flex items-center gap-1.5 shadow-sm shadow-rose-600/10 cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Lapor Potensi Bahaya
        </button>
      </div>

      {/* Grid: 1. K3 Checklist (Kiri), 2. Reports Live (Kanan/Penuh) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Panduan K3 Tambang Semut */}
        <div className="space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-4 text-left">
            <div className="flex items-center gap-2 text-amber-600">
              <ShieldAlert className="w-5 h-5" />
              <h3 className="text-base font-bold text-gray-800">Panduan K3 Tambang Semut</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Timah adalah berkah Bangka Barat, namun penambangan galian mandiri (*tambang semut*) memiliki risiko runtuhan tinggi. Pelajari mitigasi kritis berikut:
            </p>

            <div className="space-y-3" id="k3-accordion">
              {safetyChecklist.map((item) => {
                const isOpen = activeChecklistId === item.id;
                return (
                  <div 
                    key={item.id} 
                    className={`rounded-lg border transition-all overflow-hidden ${
                      isOpen ? "border-amber-300 bg-amber-50/20" : "border-gray-100 hover:border-gray-200"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveChecklistId(isOpen ? null : item.id)}
                      className="w-full p-3 flex justify-between items-center text-xs font-bold text-gray-800 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${item.importance === "Kritis" ? "bg-red-500 animate-ping" : "bg-amber-500"}`} />
                        {item.title}
                      </span>
                      {isOpen ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                    </button>
                    {isOpen && (
                      <div className="px-3 pb-3 pt-0 text-xs text-gray-600 leading-relaxed space-y-2 border-t border-amber-100/40">
                        <p>{item.description}</p>
                        <div className="flex justify-between items-center text-3xs font-bold pt-1">
                          <span className={item.importance === "Kritis" ? "text-red-700 uppercase" : "text-amber-700"}>
                            Tingkat Bahaya: {item.importance}
                          </span>
                          <span className="text-gray-400">Aturan Pertambangan Babar</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reklamasi Info card */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-950 text-white rounded-xl p-6 shadow-xs space-y-3 relative overflow-hidden text-left">
            <div className="absolute right-0 bottom-0 p-4 opacity-10 pointer-events-none">
              <Activity className="w-32 h-32" />
            </div>
            
            <span className="text-3xs text-blue-300 font-bold uppercase tracking-wider">Statistik Reklamasi Babar</span>
            <div className="text-3xl font-sans font-bold text-white">34.2 %</div>
            <h4 className="text-xs font-semibold">Kolong Bekas Tambang Tereklamasi</h4>
            <p className="text-3xs text-blue-100/80 leading-relaxed">
              Melalui gerakan bersama Pemkab Bangka Barat dan PT Timah, puluhan kolong dan tailing pasir disulap menjadi kebun hortikultura, telaga wisata nilem, dan tambak lobster tawar hibrida secara lestari.
            </p>
          </div>
        </div>

        {/* Kolom Kanan: Live Feed Laporan Bahaya Lingkungan/Tambang */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-xs space-y-6 text-left">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-50 pb-4">
              <div>
                <h3 className="text-base font-bold text-gray-800">Laporan & Peringatan Terkini Warga</h3>
                <p className="text-2xs text-gray-500">Daftar aduan aktif seputar kolong kritis, kebencanaan, dan fasilitas pertanian di Bangka Barat</p>
              </div>
              
              {/* Filter */}
              <div className="flex flex-wrap gap-1.5" id="report-filters">
                {["semua", "tambang", "pertanian", "kebencanaan", "infrastruktur"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-2.5 py-1 text-3xs font-bold rounded-md capitalize cursor-pointer transition-all ${
                      activeFilter === filter 
                        ? "bg-slate-800 text-white" 
                        : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                    }`}
                  >
                    {filter === "semua" ? "Semua" : filter === "tambang" ? "K3 & Kolong" : filter}
                  </button>
                ))}
              </div>
            </div>

            {reportsLoading ? (
              <div className="py-20 flex flex-col justify-center items-center text-gray-400 gap-3">
                <Loader className="w-8 h-8 animate-spin text-emerald-600" />
                <p className="text-xs">Sinkronisasi laporan warga Bangka Barat...</p>
              </div>
            ) : filteredReports.length === 0 ? (
              <div className="py-16 text-center border-2 border-dashed border-gray-100 rounded-xl">
                <AlertTriangle className="w-10 h-10 text-gray-300 mx-auto mb-3" />
                <h4 className="text-sm font-bold text-gray-500">Tidak Ada Laporan yang Cocok</h4>
                <p className="text-2xs text-gray-400 mt-1 max-w-xs mx-auto">
                  Belum terdapat laporan warga dalam kategori ini. Ketuk tombol Lapor Potensi Bahaya untuk mendaftarkan aduan baru.
                </p>
              </div>
            ) : (
              <div className="space-y-4" id="reports-feed-container">
                {filteredReports.map((report) => {
                  const theme = getCategoryTheme(report.category);
                  const isUrgent = report.isUrgent;
                  return (
                    <div 
                      key={report.id}
                      className={`p-5 rounded-xl border transition-shadow hover:shadow-2xs space-y-3 relative overflow-hidden ${
                        isUrgent ? "border-rose-100 bg-rose-50/10" : "border-gray-100 bg-white"
                      }`}
                    >
                      {/* Urgent Banner Overlay Line */}
                      {isUrgent && <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-600" />}

                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-xs font-bold text-gray-800">{report.title}</h4>
                            <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold ${theme.p}`}>
                              {theme.label}
                            </span>
                            {isUrgent && (
                              <span className="text-[9px] bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse flex items-center gap-0.5">
                                <AlertTriangle className="w-2.5 h-2.5" /> Urgent
                              </span>
                            )}
                          </div>
                          <p className="text-3xs text-gray-400 flex items-center gap-1 font-medium">
                            <MapPin className="w-3 h-3 text-gray-400 shrink-0" /> {report.location}
                          </p>
                        </div>

                        <span className={`text-[9px] px-2.5 py-0.5 rounded font-bold uppercase ${getStatusTheme(report.status)}`}>
                          {report.status}
                        </span>
                      </div>

                      <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap">
                        {report.description}
                      </p>

                      {report.photoUrl && (
                        <div className="mt-3 overflow-hidden rounded-xl border border-gray-100 bg-gray-50/70 max-h-56 flex items-center justify-center">
                          <img 
                            src={report.photoUrl} 
                            alt={`Lampiran Lokasi: ${report.title}`} 
                            className="max-h-56 w-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      <div className="flex items-center justify-between text-3xs border-t border-gray-50 pt-3 text-gray-400 font-semibold uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-gray-300" /> Pelapor: {report.reporter}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-gray-300" /> {new Date(report.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          })}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODAL: Kirim Laporan Pengaduan Warga */}
      {showSubmitModal && (
        <div id="submit-modal" className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl space-y-4 max-h-[90vh] overflow-y-auto relative animate-slide-up text-left">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="text-base font-bold text-gray-850 flex items-center gap-2 text-rose-600">
                <AlertTriangle className="w-5 h-5 text-rose-500" /> Lapor Potensi Bahaya Babar
              </h3>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-gray-400 hover:text-gray-600 font-bold p-1"
              >
                ✕
              </button>
            </div>

            {formSuccess ? (
              <div className="py-12 text-center space-y-3">
                <div className="p-3 bg-emerald-100 rounded-full inline-block text-emerald-600">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
                <h4 className="text-sm font-bold text-emerald-800">Laporan Berhasil Terkirim!</h4>
                <p className="text-xs text-emerald-600">
                  Sinergi Babar meneruskan laporan anda ke instansi terkait untuk segera disurvei. Terima kasih.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreateReport} className="space-y-4 text-xs">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Kategori Aduan</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      id="form-report-category"
                      className="w-full p-2.5 rounded-lg border border-gray-200 focus:outline-hidden focus:border-rose-500 bg-white"
                    >
                      <option value="tambang">K3 & Kolong Kritis</option>
                      <option value="pertanian">Hama Lada / Pertanian</option>
                      <option value="kebencanaan">Kebencanaan Limbah</option>
                      <option value="infrastruktur">Fasilitas Infrastruktur</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Prioritas Darurat</label>
                    <div className="flex items-center gap-2 h-[41px]">
                      <input
                        type="checkbox"
                        id="form-report-urgent"
                        checked={formIsUrgent}
                        onChange={(e) => setFormIsUrgent(e.target.checked)}
                        className="w-4 h-4 text-rose-600 border-gray-200 rounded focus:ring-rose-500 shrink-0"
                      />
                      <label htmlFor="form-report-urgent" className="text-gray-600 font-bold text-3xs select-none">
                        YA, Sangat Mendesak (Urgent)
                      </label>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Judul Temuan Masalah</label>
                  <input
                    type="text"
                    id="form-report-title"
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                    placeholder="Contoh: Kolong galian longsor samping perumahan warga"
                    className="w-full p-2.5 rounded-lg border border-gray-200 focus:outline-hidden focus:border-rose-500 text-gray-700"
                    required
                  />
                </div>

                <div>
                  <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Lokasi Kejadian (Kecamatan / Desa)</label>
                  <input
                    type="text"
                    id="form-report-location"
                    value={formLocation}
                    onChange={(e) => setFormLocation(e.target.value)}
                    placeholder="Contoh: Dusun Simpang Teritip, Desa Air Putih"
                    className="w-full p-2.5 rounded-lg border border-gray-200 focus:outline-hidden focus:border-rose-500 text-gray-700"
                    required
                  />
                </div>

                <div>
                  <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Nama Pelapor / Email / HP</label>
                  <input
                    type="text"
                    id="form-report-reporter"
                    value={formReporter}
                    onChange={(e) => setFormReporter(e.target.value)}
                    placeholder="Contoh: Sahril - 0812XXXXXXXX"
                    className="w-full p-2.5 rounded-lg border border-gray-200 focus:outline-hidden focus:border-rose-500 text-gray-700"
                    required
                  />
                </div>

                <div>
                  <label className="block text-3xs font-bold text-gray-500 uppercase mb-1">Deskripsi & Kerusakan Lapangan</label>
                  <textarea
                    id="form-report-desc"
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    rows={4}
                    placeholder="Gambarkan tingkat kerawanan, kedalaman lubang kolong tambang, kerusakan perakaran lada atau dampak kebencanaan detail..."
                    className="w-full p-2.5 rounded-lg border border-gray-200 focus:outline-hidden focus:border-rose-500 text-gray-700 resize-none font-sans"
                    required
                  />
                </div>

                {/* MODUL KAMERA DAN UNGGAH FOTO LOKASI */}
                <div className="border border-dashed border-gray-200 rounded-lg p-3 space-y-3 bg-[#FAFAF8]">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-500 font-extrabold uppercase flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5 text-rose-500" /> Bukti Foto Lokasi (Opsional)
                    </span>
                    {formPhotoUrl && (
                      <button
                        type="button"
                        onClick={() => setFormPhotoUrl("")}
                        className="text-red-600 hover:text-red-800 text-[10px] font-bold inline-flex items-center gap-0.5"
                      >
                        <Trash2 className="w-3 h-3" /> Hapus Foto
                      </button>
                    )}
                  </div>

                  {/* PREVIEW IMAGE / CAMERA IN ACTION */}
                  {formPhotoUrl ? (
                    <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-white max-h-48 flex items-center justify-center">
                      <img 
                        src={formPhotoUrl} 
                        alt="Bukti Lokasi Kejadian" 
                        className="max-h-48 object-contain"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : cameraActive ? (
                    <div className="relative rounded-lg overflow-hidden bg-black border border-gray-200 max-h-56 flex flex-col items-center">
                      <span className="absolute top-2 left-2 z-10 px-2 py-0.5 bg-red-600 text-white rounded text-[9px] font-bold uppercase tracking-wider animate-pulse inline-flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full" /> Kamera Aktif
                      </span>
                      <video 
                        ref={videoRef} 
                        autoPlay 
                        playsInline 
                        className="w-full h-44 object-cover" 
                      />
                      <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-2">
                        <button
                          type="button"
                          onClick={captureSnapshot}
                          className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-550 text-white text-[11px] font-bold rounded-full shadow-md flex items-center gap-1 cursor-pointer transition-all"
                        >
                          <Camera className="w-3.5 h-3.5" /> Ambil Gambar
                        </button>
                        <button
                          type="button"
                          onClick={stopCamera}
                          className="px-3 py-1.5 bg-neutral-600 hover:bg-neutral-700 text-white text-[11px] font-bold rounded-full cursor-pointer transition-all"
                        >
                          Tutup
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={startCamera}
                        className="py-3 flex flex-col items-center justify-center border border-[#CCD5AE] bg-white rounded-lg hover:bg-[#F0F2EB] text-[#2D5A27] transition-all cursor-pointer space-y-1"
                      >
                        <Camera className="w-5 h-5 text-[#2D5A27]" />
                        <span className="text-[10px] font-bold font-sans">Kamera Perangkat</span>
                      </button>

                      <label className="py-3 flex flex-col items-center justify-center border border-[#CCD5AE] bg-white rounded-lg hover:bg-[#F0F2EB] text-[#5C6E46] transition-all cursor-pointer space-y-1">
                        <Image className="w-5 h-5 text-[#5C6E46]" />
                        <span className="text-[10px] font-bold font-sans">Pilih Galeri File</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}

                  {cameraError && (
                    <p className="text-[10px] text-red-650 font-semibold">{cameraError}</p>
                  )}
                </div>

                <div className="flex gap-2 justify-end pt-2 border-t border-gray-50 bg-white">
                  <button
                    type="button"
                    onClick={() => setShowSubmitModal(false)}
                    className="px-4 py-2 rounded-lg border border-gray-200 text-gray-500 font-bold hover:bg-gray-50 cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    id="btn-kirim-laporan"
                    disabled={submitting}
                    className="px-5 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <Loader className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                    Kirim Aduan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

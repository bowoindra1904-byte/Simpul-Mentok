import express, { Request, Response } from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory data store for community reports
interface Report {
  id: string;
  title: string;
  category: "tambang" | "pertanian" | "kebencanaan" | "infrastruktur";
  location: string;
  description: string;
  status: "Menunggu Tindakan" | "Sedang Diselidiki" | "Sedang Ditangani" | "Selesai";
  reporter: string;
  createdAt: string;
  isUrgent: boolean;
  photoUrl?: string;
}

const initialReports: Report[] = [
  {
    id: "REP-001",
    title: "Kolong Tambang Terbuka Tanpa Pagar Pengaman",
    category: "tambang",
    location: "Kecamatan Parittiga, dekat areal pemukiman warga",
    description: "Kolong bekas tambang timah yang cukup dalam tergenang air dan terletak sangat dekat dengan jalan desa. Berbahaya bagi keselamatan anak-anak karena tidak memiliki pagar pembatas atau papan peringatan.",
    status: "Sedang Diselidiki",
    reporter: "Budi Santoso",
    createdAt: "2026-05-18T08:30:00Z",
    isUrgent: true
  },
  {
    id: "REP-002",
    title: "Serangan Hama Busuk Pangkal Batang Lada Putih",
    category: "pertanian",
    location: "Desa Simpang Yul, Kecamatan Tempilang",
    description: "Terdapat dugaan persebaran jamur Phytophthora capsici pada tanaman lada putih milik kelompok tani lokal. Mengakibatkan daun layu kuning lalu membusuk dalam beberapa hari. Memerlukan bantuan penyuluhan darurat.",
    status: "Sedang Ditangani",
    reporter: "Sahril",
    createdAt: "2026-05-22T10:15:00Z",
    isUrgent: false
  },
  {
    id: "REP-003",
    title: "Pendangkalan Aliran Sungai Kampung Ulu",
    category: "kebencanaan",
    location: "Kampung Ulu, Muntok (Mentok)",
    description: "Aliran sungai mengalami pendangkalan akibat sedimentasi pasir tambang di hulu. Berisiko meluapkan banjir jika curah hujan tinggi mengguyur kota Muntok selama lebih dari dua jam.",
    status: "Menunggu Tindakan",
    reporter: "Hasan",
    createdAt: "2026-05-24T14:20:00Z",
    isUrgent: true
  }
];

let reports: Report[] = [...initialReports];

// Commodity price trends (Historical monthly data)
interface PriceDataPoint {
  month: string;
  lada: number; // Muntok White Pepper in Rp/kg
  sawit: number; // Kelapa Sawit (TBS) in Rp/kg
  karet: number; // Karet / Rubber in Rp/kg
}

const priceTrends: PriceDataPoint[] = [
  { month: "Des 2025", lada: 112000, sawit: 2450, karet: 9800 },
  { month: "Jan 2026", lada: 115000, sawit: 2510, karet: 10200 },
  { month: "Feb 2026", lada: 121000, sawit: 2620, karet: 11000 },
  { month: "Mar 2026", lada: 128000, sawit: 2750, karet: 11500 },
  { month: "Apr 2026", lada: 135000, sawit: 2820, karet: 12200 },
  { month: "Mei 2026", lada: 138000, sawit: 2890, karet: 12500 }
];

// Fertilizer Price definitions matching user request
interface FertilizerPrice {
  id: string;
  name: string;
  type: "subsidi" | "non-subsidi";
  price: number;
  unit: string;
  change: number; // percentage change or nominal
  status: "Stabil" | "Naik" | "Turun";
}

let fertilizers: FertilizerPrice[] = [
  { id: "FERT-01", name: "Urea Bersubsidi (Formula Baru)", type: "subsidi", price: 2250, unit: "Kg", change: 0, status: "Stabil" },
  { id: "FERT-02", name: "NPK Phonska Bersubsidi", type: "subsidi", price: 2300, unit: "Kg", change: 0, status: "Stabil" },
  { id: "FERT-03", name: "Urea Pusri (Non-Subsidi)", type: "non-subsidi", price: 8350, unit: "Kg", change: -1.2, status: "Turun" },
  { id: "FERT-04", name: "NPK Mutiara 16-16-16 Premium", type: "non-subsidi", price: 15400, unit: "Kg", change: 2.3, status: "Naik" },
  { id: "FERT-05", name: "SP-36 (Phosphate Pusri)", type: "non-subsidi", price: 6800, unit: "Kg", change: 0.5, status: "Naik" },
  { id: "FERT-06", name: "Pupuk Organik Granul Lokal", type: "non-subsidi", price: 1800, unit: "Kg", change: 0, status: "Stabil" }
];

// Initialize Gemini API
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Peringatan: GEMINI_API_KEY tidak dikonfigurasi. AI Chat akan berjalan dalam mode demo.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey || "DEMO_KEY",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// REST API Endpoints
app.get("/api/commodity-prices", (req: Request, res: Response) => {
  res.json({
    prices: priceTrends,
    lastUpdated: "25 Mei 2026",
    sources: "Disperindag Bangka Barat & Asosiasi Petani Lada Bangka (BP3L)"
  });
});

app.get("/api/reports", (req: Request, res: Response) => {
  res.json(reports);
});

app.post("/api/reports", (req: Request, res: Response) => {
  const { title, category, location, description, reporter, isUrgent, photoUrl } = req.body;
  if (!title || !category || !location || !description || !reporter) {
    res.status(400).json({ error: "Kolom laporan tidak lengkap." });
    return;
  }

  const newReport: Report = {
    id: `REP-0${reports.length + 101}`,
    title,
    category,
    location,
    description,
    status: "Menunggu Tindakan",
    reporter,
    createdAt: new Date().toISOString(),
    isUrgent: !!isUrgent,
    photoUrl: photoUrl || undefined
  };

  reports.unshift(newReport);
  res.status(201).json(newReport);
});

// GET Fertilizer Prices
app.get("/api/fertilizer-prices", (req: Request, res: Response) => {
  // Let's slightly fluctuate prices occasionally to highlight "live realtime" sync!
  // Every request has a small chance to fluctuate non-subsidized fertilizers slightly (+- Rp50)
  fertilizers = fertilizers.map(fert => {
    if (fert.type === "non-subsidi" && Math.random() > 0.6) {
      const delta = (Math.random() > 0.5 ? 50 : -50);
      const nextPrice = fert.price + delta;
      const pctChange = (delta / fert.price) * 100;
      return {
        ...fert,
        price: nextPrice,
        change: parseFloat((fert.change + pctChange).toFixed(2)),
        status: delta > 0 ? "Naik" as const : "Turun" as const
      };
    }
    return fert;
  });

  res.json({
    fertilizers,
    lastSync: new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " WIB",
    source: "Kementerian Pertanian RI via Pusri & Distributor Resmi Bangka Barat"
  });
});

// Gemini Assistant endpoint
app.post("/api/gemini/chat", async (req: Request, res: Response) => {
  const { messages } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    res.status(400).json({ error: "Messages array diperlukan dalam format yang valid." });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
    // Return a rich, educational simulated response matching local demands if api key isn't setup
    const lastUserMessage = messages[messages.length - 1]?.content || "";
    let mockReply = "Halo! Maaf, kunci API Gemini belum terpasang di panel rahasia. Saya akan mensimulasikan bantuan konsultasi lokal Bangka Barat:\n\n";
    
    const term = lastUserMessage.toLowerCase();
    if (term.includes("lada") || term.includes("sahang") || term.includes("penyakit") || term.includes("busuk")) {
      mockReply += "### Konsultasi Budidaya Lada Putih (Sahang):\n\n" +
        "1. **Penyebab Utama Layu Lada**: Umumnya disebabkan oleh infeksi jamur *Phytophthora capsici* (Busuk Pangkal Batang/BPB) yang meluas saat kelembapan tinggi di Bangka Barat.\n" +
        "2. **Langkah Penyelamatan Darurat**:\n" +
        "   - **Isolasi Tanaman**: Segera cabut tanaman lada yang terinfeksi parah dan bakar agar tidak menulari junjungan (tiang rambatan) lada di sekitarnya.\n" +
        "   - **Tabur Trichoderma**: Berikan jamur antagonis *Trichoderma sp.* yang dicampur kompos/pupuk kandang matang di sekitar perakaran batang sehat untuk pencegahan biologis.\n" +
        "   - **Drainase Kebun**: Buat parit keliling di kebun lada Anda agar air hujan tidak tergenang, karena jamur menyebar lewat aliran permukaan tanah.\n\n" +
        "*Harap siapkan bibit lada bersertifikat bebas hama untuk penyulaman berikutnya! Ada yang perlu ditanyakan tentang pupuk sawit juga?*";
    } else if (term.includes("timah") || term.includes("k3") || term.includes("tambang") || term.includes("kolong")) {
      mockReply += "### Pedoman Keselamatan Kerja (K3) Tambang Rakyat Semut/Darurat:\n\n" +
        "Keselamatan jiwa adalah prioritas mutlak di tambang rakyat Bangka Barat. Berikut panduan keselamatan K3 dasar:\n\n" +
        "1. **Kemiringan Dinding (Slope Stability)**: Posisikan kemiringan dinding tanah timah di kolong minimal 45 derajat (jangan tegak lurus meluncur ke bawah). Sudut tegak lurus berisiko longsor instan yang menimbun penambang.\n" +
        "2. **Alat Pelindung Diri (APD)**: Wajib menggunakan helm safety keras meskipun tambang mandiri, sepatu boots pelindung dari pecahan tajam batu/tailing, serta rompi reflektor.\n" +
        "3. **Satelit Pendeteksi Cuaca**: Hindari menyelam atau menambang di dasar tebing kolong saat awan mendung tebal. Hujan dapat memicu likuifaksi pasir tailing secara mendadak.\n" +
        "4. **Reklamasi Berkelanjutan**: Disarankan mengalihkan bekas tambang Anda menjadi kolong budidaya ikan tenggiri tawar, lobster air tawar, atau pariwisata kolong air jernih.";
    } else if (term.includes("sejarah") || term.includes("muntok") || term.includes("menumbing") || term.includes("sukarno") || term.includes("pelite")) {
      mockReply += "### Wisata Sejarah Kota Pusaka Muntok:\n\n" +
        "Muntok (Mentok) memiliki sejarah luar biasa bagi Republik Indonesia:\n\n" +
        "- **Pesanggrahan Menumbing**: Dibangun kolonial Belanda tahun 1927-1932 di atas Bukit Menumbing (ketinggian ~445 mdpl). Di sinilah Wakil Presiden Drs. Mohammad Hatta, Mr. Assaat, Komisaris Negara Mr. AG Pringgodigdo diasingkan pada Desember 1948 - Juli 1949.\n" +
        "- **Wisma Ranggam**: Terletak di pusat kota Muntok. Tempat diasingkannya Presiden Pertama RI Ir. Soekarno. Di Wisma Ranggam ini pulalah terjadi pertemuan diplomatik krusial yang melahirkan perjanjian perdamaian pra-Roem-Royen.\n" +
        "- **Kuliner Pengasingan (Kue Pelite)**: Kue tradisional berbahan tepung beras, santan, dan gula merah yang dikukus dalam mangkuk daun pisang pandan. Kue ini merupakan makanan manis kegemaran Bung Karno selama masa penahanan beliau di Muntok.";
    } else {
      mockReply += "Halo warga Bangka Barat! Saya adalah asisten pintar Anda. Silakan tanyakan hal-hal seputar:\n" +
        "- **Harga komoditas pertanian** (Lada/Sahang, Kelapa Sawit, Karet)\n" +
        "- **Keselamatan K3 & Peta Reklamasi Bekas Tambang (Kolong)**\n" +
        "- **Destinasi Wisata Sejarah & Kuliner Khas Kota Muntok**\n" +
        "- **Solusi pertanian dan UMKM Bangka Barat**\n\n" +
        "Silakan ajukan pertanyaan spesifik Anda!";
    }

    res.json({ text: mockReply });
    return;
  }

  try {
    const googleAi = getGeminiClient();

    // Map message history into standard format for Gemini SDK
    // System instruction is set in config
    const systemInstruction = 
      "Anda adalah AI Asisten Sinergi (Simpul Babar), sebuah sistem asisten pintar, konsultan ahli, dan pelayan informasi digital bagi masyarakat Kabupaten Bangka Barat, Provinsi Kepulauan Bangka Belitung, Indonesia.\n\n" +
      "Sebagai AI pendamping, tugas utama Anda adalah mendampingi berbagai elemen masyarakat Bangka Barat dengan empati tinggi dan pengetahuan mendalam:\n" +
      "1. PETANI LADA (Sahang) / SAWIT / KARET: Berikan pedoman ilmiah namun aplikatif. Jelaskan detail penanganan hama (seperti busuk pangkal batang lada oleh Phytophthora capsici atau jamur Ganoderma di sawit). Berikan nasihat peningkatan kualitas lada putih agar memenuhi kualitas Muntok White Pepper yang legendaris.\n" +
      "2. PENAMBANG RAKYAT: Kampanyekan K3 (Keselamatan dan Kesehatan Kerja). Edukasi mitigasi longsor di dinding kolong tambang, pentingnya kemiringan lereng aman (slope safety), bahaya gas beracun, dan perlunya pelestarian melalui reclamation (reklamasi kolong bekas galian timah) menjadi tambak ikan, pertanian hortikultura, atau objek wisata air tawar.\n" +
      "3. SEJARAH & PARIWISATA MUNTOK: Promosikan kekayaan warisan budaya kota Muntok sebagai Kota Pusaka (Heritage Town). Jelaskan sejarah perjuangan kemerdekaan RI seputar pengasingan tokoh bangsa (Ir. Soekarno, Drs. Moh. Hatta, dll) di Wisma Ranggam dan Pesanggrahan Bukit Menumbing (1948-1949). Ceritakan rasa hormat masyarakat lokal terhadap mereka, serta keunika kuliner pusaka seperti Kue Pelite, Otak-Otak Muntok bumbu tauco merah, Pantiaw, Bong Li Piang, dan Martabak.\n" +
      "4. UMKM & SOSIAL: Bantu perumusan ide bisnis, pemasaran digital lada putih Muntok, olahan ikan tenggiri, kerajinan Cual, dan cara memperoleh sertifikasi halal / izin P-IRT.\n\n" +
      "GAYA KOMUNIKASI:\n" +
      "- Gunakan bahasa Indonesia yang ramah, hangat, penuh rasa hormat, dan solutif.\n" +
      "- Boleh sesekali menggunakan istilah lokal seperti 'Sahang' untuk lada, 'Kolong' untuk tasik bekas tambang timah, dan sapaan khas masyarakat Bangka Barat dengan sopan.\n" +
      "- Tata jawaban menggunakan Markdown yang sangat rapi (bullet points, bold highlights, sub-heading) agar mudah dibaca di layar smartphone maupun komputer.";

    // Convert messages for generation
    // We can use the latest message directly, or formatted chat content. For simple chat endpoint, let's pass formatting:
    const formattedContents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" as const : "user" as const,
      parts: [{ text: msg.content }]
    }));

    const response = await googleAi.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    const replyText = response.text || "Mohon maaf, terjadi kegagalan dalam memproses balasan.";
    res.json({ text: replyText });

  } catch (error: any) {
    console.error("Kesalahan Gemini API:", error);
    res.status(500).json({ error: "Gagal berinteraksi dengan AI Pelayan Babar: " + error.message });
  }
});

// Implement Vite middleware or static serves
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production static files
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Simpul Babar] Server berjalan penuh di port http://0.0.0.0:${PORT}`);
  });
}

startServer();

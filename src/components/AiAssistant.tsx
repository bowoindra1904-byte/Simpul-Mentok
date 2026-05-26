import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Sparkles, 
  Trash2, 
  HelpCircle, 
  Loader, 
  Bot, 
  User, 
  AlertCircle,
  Clock,
  ArrowRight
} from "lucide-react";
import { ChatMessage } from "../types";

// Safe, lightweight markdown parser to format Gemini response into HTML structure
function formatMarkdown(text: string): string {
  if (!text) return "";

  let html = text;

  // Escape HTML tags to prevent XSS
  html = html
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Bold headings (e.g., ### Heading)
  html = html.replace(/^###\s+(.*)$/gm, "<h3 class='text-sm font-bold text-emerald-800 mt-3 mb-1.5 border-b border-emerald-50 pb-0.5'>$1</h3>");
  html = html.replace(/^##\s+(.*)$/gm, "<h2 class='text-base font-bold text-emerald-900 mt-4 mb-2'>$1</h2>");
  html = html.replace(/^#\s+(.*)$/gm, "<h1 class='text-lg font-bold text-emerald-950 mt-4 mb-2'>$1</h1>");

  // Bold text (**text**)
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong class='text-emerald-950 font-bold'>$1</strong>");

  // Bullet points (- text or * text)
  html = html.replace(/^\s*[\-\*]\s+(.*)$/gm, "<li class='list-disc list-inside ml-2.5 text-xs text-slate-700 leading-relaxed my-1'>$1</li>");

  // Wrap lists in <ul class="my-2">
  // A simple way is to wrap consecutive <li> lines, but for pure simplicity, rendering <li> is already fine. 
  // Let's replace double newlines with paragraphs
  html = html.replace(/\r?\n\r?\n/g, "</p><p class='text-xs text-slate-700 leading-relaxed my-2'>");

  // Handle single newlines as line breaks
  html = html.replace(/\n/g, "<br />");

  // Wrap in a general paragraph structure
  return `<p class="text-xs text-slate-700 leading-relaxed">${html}</p>`;
}

interface AiAssistantProps {
  aiQueryPreset: string;
  clearAiQueryPreset: () => void;
}

export default function AiAssistant({ aiQueryPreset, clearAiQueryPreset }: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: "Halo! Saya adalah **AI Pelayan Babar**, asisten digital bertenaga Gemini yang berfokus mendampingi Anda di Kabupaten Bangka Barat.\n\n" +
               "Saya dapat membantu Anda seputar ilmu budidaya **Lada Putih (Sahang)**, peningkatan kelayakan sawit rakyat, panduan **keselamatan K3 tambang**, informasi detail sejarah **pengasingan Bung Karno**, atau aneka resep kue leluhur **Kue Pelite** Muntok.\n\n" +
               "Ada yang bisa kita bahas hari ini?",
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    }
  ]);
  const [inputText, setInputText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Suggested prompt list
  const samplePrompts = [
    { label: "Tanaman Lada", text: "Kebun lada saya daunnya layu menguning dan busuk pangkal batang. Tolong bantu resep solusinya." },
    { label: "K3 Tambang", text: "Jelaskan langkah keselamatan K3 dasar penambang rakyat di dasar tebing kolong timah." },
    { label: "Bung Karno di Muntok", text: "Apa sejarah keterkaitan Wisma Ranggam dengan tokoh pengasingan Bung Karno?" },
    { label: "Kuliner Kue Pelite", text: "Bagaimana asal-usul sejarah Kue Pelite Muntok dan bahan resep aslinya?" }
  ];

  // Auto scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Handle cross-tab presets
  useEffect(() => {
    if (aiQueryPreset) {
      handleSendMessage(aiQueryPreset);
      clearAiQueryPreset();
    }
  }, [aiQueryPreset]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      // Map history for Gemini API payload
      const payloadMessages = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages })
      });

      if (res.ok) {
        const data = await res.json();
        const apiReply = data.text;
        
        setMessages(prev => [...prev, {
          id: `ast-${Date.now()}`,
          role: "assistant",
          content: apiReply,
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
        }]);
      } else {
        const errData = await res.json();
        throw new Error(errData.error || "Gagal mendapatkan respon dari server.");
      }
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Koneksi terganggu. Silakan coba kembali beberapa saat lagi.");
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Apakah Anda yakin ingin menghapus seluruh jejak percakapan?")) {
      setMessages([
        {
          id: "welcome",
          role: "assistant",
          content: "Halo kembali! Saya siap memulai sesi konsultasi digital Bangka Barat yang baru bersama Anda. Silakan ketik pertanyaan Anda.",
          timestamp: new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })
        }
      ]);
      setErrorMsg(null);
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col justify-between max-w-4xl mx-auto text-left animate-fade-in" id="assistant-tab">
      
      {/* Tab Header & Control */}
      <div className="flex justify-between items-center shrink-0 border-b border-gray-100 pb-3">
        <div>
          <h2 className="text-xl font-sans font-bold text-gray-800">Pelayan Pintar Gemini Babar</h2>
          <p className="text-2xs text-gray-500">Asisten dialog untuk solusi pertanian, penambangan K3 berkelanjutan, dan edukasi cagar budaya</p>
        </div>
        <button
          onClick={handleClearChat}
          id="btn-hapus-percakapan"
          className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
          title="Reset Percakapan"
        >
          <Trash2 className="w-4 h-4" /> <span className="hidden sm:inline">Hapus Riwayat</span>
        </button>
      </div>

      {/* Main Container Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-stretch flex-1">
        
        {/* Left column: Suggested questions (Col 1) */}
        <div className="hidden lg:block space-y-4 self-start">
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-5 text-left space-y-3">
            <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Topik Panduan Cepat
            </h4>
            <p className="text-3xs text-emerald-800 leading-relaxed">
              Silakan ketuk salah satu gagasan konsultasi di bawah untuk mengirimkan instruksi secara instan pada asisten AI:
            </p>

            <div className="space-y-2.5">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="w-full text-left p-2.5 rounded-lg bg-white hover:bg-emerald-100/40 border border-emerald-100/60 text-3xs text-slate-700 font-semibold leading-relaxed flex items-center justify-between group transition-all cursor-pointer shadow-3xs"
                >
                  <span className="truncate pr-2">{p.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-500 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-4 border border-gray-100 text-[10px] text-gray-500 space-y-1.5 leading-relaxed text-left">
            <p className="font-bold text-gray-700">★ Pendampingan K3 Berkelanjutan</p>
            <p>Jawaban dikoordinasikan berdasarkan pedoman keselamatan pertambangan timah dan budidaya tanaman rempah Muntok Barat.</p>
          </div>
        </div>

        {/* Right column: Active Chat Area (Col 3) */}
        <div className="lg:col-span-3 border border-gray-100 rounded-xl bg-white shadow-3xs flex flex-col justify-between h-[550px] overflow-hidden">
          
          {/* Chat scrolling feed */}
          <div className="p-5 flex-1 overflow-y-auto space-y-4 bg-gray-50/50">
            {messages.map((m) => {
              const isAssistant = m.role === "assistant";
              return (
                <div 
                  key={m.id}
                  className={`flex gap-3 max-w-[85%] ${isAssistant ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"}`}
                >
                  <div className={`p-2.5 rounded-lg shrink-0 h-9 w-9 flex items-center justify-center ${
                    isAssistant ? "bg-emerald-100 text-emerald-800" : "bg-teal-800 text-teal-100"
                  }`}>
                    {isAssistant ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </div>

                  <div className="space-y-1">
                    <div className={`p-3.5 shadow-3xs rounded-xl ${
                      isAssistant 
                        ? "bg-white text-gray-800 border border-gray-100 rounded-tl-none" 
                        : "bg-teal-800 text-white rounded-tr-none text-left"
                    }`}>
                      {/* Formatted body text content */}
                      {isAssistant ? (
                        <div 
                          className="space-y-2 select-text"
                          dangerouslySetInnerHTML={{ __html: formatMarkdown(m.content) }}
                        />
                      ) : (
                        <p className="text-xs leading-relaxed whitespace-pre-wrap select-text">{m.content}</p>
                      )}
                    </div>
                    
                    <p className="text-[9px] text-gray-400 font-medium px-1.5 flex items-center justify-end gap-1">
                      <Clock className="w-2.5 h-2.5" /> {m.timestamp}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Simulated AI Typing Loader */}
            {loading && (
              <div className="flex gap-3 mr-auto text-left max-w-[70%] animate-pulse">
                <div className="p-2.5 rounded-lg bg-emerald-100 text-emerald-800 h-9 w-9 flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div className="bg-white border border-gray-100 rounded-xl p-3 shadow-3xs flex items-center gap-2 rounded-tl-none h-[42px]">
                  <Loader className="w-4 h-4 animate-spin text-emerald-600" />
                  <span className="text-3xs text-gray-400 font-bold">Asisten Babar sedang memformulasikan jawaban...</span>
                </div>
              </div>
            )}

            {/* Error notifications */}
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-700 text-2xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <p className="leading-relaxed">{errorMsg}</p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Form input controls */}
          <div className="p-4 border-t border-gray-100 bg-white shrink-0">
            {/* Horizontal suggestion strip for phone/mobile view */}
            <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none lg:hidden">
              {samplePrompts.slice(0, 3).map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="px-3 py-1 bg-gray-50 hover:bg-gray-100 border rounded-full text-3xs text-gray-600 font-semibold shrink-0 cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                id="assistant-text-input"
                disabled={loading}
                placeholder="Diskusikan di sini (contoh: cara atasi busuk sahang, sejarah Muntok)..."
                className="flex-1 px-4 py-3 text-xs rounded-lg border border-gray-200 focus:outline-hidden focus:border-emerald-500 text-gray-700 disabled:opacity-50 font-sans"
              />
              <button
                type="submit"
                id="btn-kirim-chat"
                disabled={loading || !inputText.trim()}
                className="px-5 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition-colors flex justify-center items-center gap-1 cursor-pointer disabled:opacity-40"
              >
                <Send className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Kirim</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
}

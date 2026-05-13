import { useState } from "react";
import { Link } from "react-router";
import { 
  ChevronRight, 
  ChevronDown, 
  Clock, 
  ShieldCheck, 
  ExternalLink, 
  Search,
  Download,
  Calendar,
  User,
  Info,
  X,
  TrendingUp,
  AlertTriangle
} from "lucide-react";

// ── Mock Data ──
const NFO_DATA = [
  {
    id: "1",
    name: "HDFC Gold Silver Passive FOF",
    category: "Other - FoF - Domestic",
    openDate: "15/05/2026",
    closeDate: "29/05/2026",
    managers: "Bhagyesh Kagalkar, Nandita Menezes",
    objective: "To generate long-term capital appreciation by investing in gold and silver ETFs.",
    minInvestment: "₹ 5,000",
    risk: "High",
    status: "open",
    closingSoon: false
  },
  {
    id: "2",
    name: "SBI Nifty G-sec Jul 2031 Index Fund",
    category: "Index Fund",
    openDate: "14/05/2026",
    closeDate: "19/05/2026",
    managers: "Rajiv Radhakrishnan",
    objective: "To provide returns that correspond to the total returns of the securities as represented by the underlying index.",
    minInvestment: "₹ 5,000",
    risk: "Moderate",
    status: "open",
    closingSoon: true,
    closingTime: "5h 20m"
  },
  {
    id: "3",
    name: "DSP Nifty FMCG ETF",
    category: "Other - ETFs - Others",
    openDate: "12/05/2026",
    closeDate: "14/05/2026",
    managers: "Anil Ghelani, Diipesh Shah",
    objective: "To provide returns that, before expenses, correspond to the total returns of the Nifty FMCG Index.",
    minInvestment: "₹ 5,000",
    risk: "Very High",
    status: "open",
    closingSoon: false
  },
  {
    id: "4",
    name: "Motilal Oswal Contra Fund",
    category: "Equity - Contra Fund",
    openDate: "08/05/2026",
    closeDate: "22/05/2026",
    managers: "Swapnil P Mayekar, Varun Sharma",
    objective: "To generate long-term capital appreciation by investing predominantly in equity and equity related instruments by following a contrarian strategy.",
    minInvestment: "₹ 5,000",
    risk: "Very High",
    status: "open",
    closingSoon: false
  },
  {
    id: "5",
    name: "Groww Nifty Private Bank ETF",
    category: "Other - ETFs - Others",
    openDate: "06/05/2026",
    closeDate: "20/05/2026",
    managers: "Nikhil Satam, Aakash Chauhan",
    objective: "To generate returns that are in line with the performance of the Nifty Private Bank Index.",
    minInvestment: "₹ 5,000",
    risk: "Very High",
    status: "open",
    closingSoon: false
  }
];

const CATEGORY_COLORS: Record<string, string> = {
  "Equity": "#059669",
  "Debt": "#2563eb",
  "Index Fund": "#7c3aed",
  "Other": "#64748b",
  "ETF": "#7c3aed"
};

const RISK_LEVELS = [
  { label: "Low", color: "#22c55e" },
  { label: "Low to Moderate", color: "#84cc16" },
  { label: "Moderate", color: "#eab308" },
  { label: "Moderately High", color: "#f97316" },
  { label: "High", color: "#ef4444" },
  { label: "Very High", color: "#991b1b" }
];

export function NFOUpdatePage() {
  const [activeTab, setActiveTab] = useState<"open" | "soon" | "closed">("open");
  const [selectedFund, setSelectedFund] = useState<typeof NFO_DATA[0] | null>(null);

  const getCategoryColor = (cat: string) => {
    if (cat.includes("Equity")) return CATEGORY_COLORS["Equity"];
    if (cat.includes("Debt")) return CATEGORY_COLORS["Debt"];
    if (cat.includes("ETF") || cat.includes("Index")) return CATEGORY_COLORS["ETF"];
    return CATEGORY_COLORS["Other"];
  };

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>NFO UPDATE</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
          NFO Update (New Fund Offers)
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>
          Track and invest in the latest opportunities in the mutual fund market.
        </p>
      </div>

      {/* ── Data Table ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12 mt-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="text-left px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Fund Name</th>
                  <th className="text-left px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Category</th>
                  <th className="text-center px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Open Date</th>
                  <th className="text-center px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Close Date</th>
                  <th className="text-left px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Fund Manager</th>
                  <th className="text-center px-6 py-4 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {NFO_DATA.map((nfo) => (
                  <tr key={nfo.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex flex-col gap-1">
                        <span className="text-[13px] font-bold text-[#1e40af] group-hover:text-[#105cab]">{nfo.name}</span>
                        {nfo.closingSoon && (
                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-red-50 border border-red-100 rounded-full w-fit">
                            <Clock size={10} className="text-red-600 animate-pulse" />
                            <span className="text-[9px] font-bold text-red-600 uppercase tracking-tight">Closing in {nfo.closingTime}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span 
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{ background: `${getCategoryColor(nfo.category)}15`, color: getCategoryColor(nfo.category) }}
                      >
                        {nfo.category}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-center text-[12px] font-600 text-slate-600">{nfo.openDate}</td>
                    <td className="px-6 py-5 text-center text-[12px] font-600 text-slate-600">{nfo.closeDate}</td>
                    <td className="px-6 py-5">
                       <div className="flex items-center gap-1.5">
                          <User size={12} className="text-slate-400" />
                          <span className="text-[12px] font-medium text-slate-700">{nfo.managers}</span>
                       </div>
                    </td>
                    <td className="px-6 py-5 text-center">
                       <button 
                         onClick={() => setSelectedFund(nfo)}
                         className="px-4 py-1.5 rounded-lg border border-[#105cab] text-[11px] font-bold text-[#105cab] hover:bg-[#105cab] hover:text-white transition-all shadow-sm"
                       >
                         QUICK VIEW
                       </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
             <span className="text-[11px] font-bold text-slate-400 tracking-wide">Showing 10 records • DATA ATTRIBUTION: ICRA ANALYTICS LTD</span>
             <div className="flex items-center gap-1">
                {["First", "Previous", "1", "Next", "Last"].map((p, i) => (
                   <button 
                     key={p} 
                     disabled={i === 0 || i === 1}
                     className={`px-3 py-1 rounded-md text-[11px] font-bold transition-all ${p === "1" ? "bg-[#105cab] text-white" : "bg-white border border-slate-200 text-slate-500 hover:border-[#105cab] hover:text-[#105cab] disabled:opacity-40 disabled:hover:border-slate-200"}`}
                   >
                      {p}
                   </button>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* ── Quick View Modal ── */}
      {selectedFund && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
            onClick={() => setSelectedFund(null)}
          />
          <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-fade-in">
             <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-xl bg-[#105cab] flex items-center justify-center text-white">
                      <TrendingUp size={20} />
                   </div>
                   <div>
                      <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", margin: 0 }}>Fund Details</h3>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b", margin: 0 }}>NFO ID: {selectedFund.id}</p>
                   </div>
                </div>
                <button 
                  onClick={() => setSelectedFund(null)}
                  className="p-2 hover:bg-slate-200 rounded-full transition-colors"
                >
                   <X size={18} className="text-slate-500" />
                </button>
             </div>

             <div className="p-6 space-y-7">
                <div>
                   <h4 className="text-[10px] font-800 text-slate-400 uppercase tracking-widest mb-3">Fund Name & Objective</h4>
                   <p className="text-[16px] font-bold text-[#0f172a] mb-3">{selectedFund.name}</p>
                   <div className="p-4 bg-blue-50/40 border border-blue-100 rounded-2xl">
                      <p className="text-[12px] text-slate-600 leading-relaxed italic">"{selectedFund.objective}"</p>
                   </div>
                </div>

                <div className="grid grid-cols-2 gap-5">
                   <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Minimum Investment</p>
                      <p className="text-[17px] font-800 text-[#0f172a]">{selectedFund.minInvestment}</p>
                   </div>
                   <div className="bg-slate-50/80 p-4 rounded-xl border border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Status</p>
                      <div className="flex items-center gap-1.5">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                         <p className="text-[13px] font-800 text-emerald-600 uppercase tracking-tight">OPEN NOW</p>
                      </div>
                   </div>
                </div>

                <div>
                   <h4 className="text-[10px] font-800 text-slate-400 uppercase tracking-widest mb-6">Risk-o-meter Assessment</h4>
                   <div className="relative pt-4 pb-8">
                      <div className="h-2.5 w-full bg-slate-100 rounded-full flex overflow-hidden">
                         {RISK_LEVELS.map((r, i) => (
                            <div 
                              key={i} 
                              className="h-full flex-1 border-r border-white/50 last:border-0" 
                              style={{ background: r.color, opacity: 0.25 }}
                            />
                         ))}
                      </div>
                      <div className="flex justify-between mt-3">
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Low Risk</span>
                         <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter">Very High Risk</span>
                      </div>
                      
                      {/* Active Indicator */}
                      <div 
                        className="absolute top-2 flex flex-col items-center" 
                        style={{ 
                          left: `${(RISK_LEVELS.findIndex(r => r.label === selectedFund.risk) / 5) * 100}%`,
                          transform: "translateX(-50%)"
                        }}
                      >
                         <div className="w-1.5 h-7 rounded-full shadow-md" style={{ background: RISK_LEVELS.find(r => r.label === selectedFund.risk)?.color }} />
                         <div className="mt-8 px-2.5 py-1 rounded-full shadow-lg border-2 whitespace-nowrap bg-white" style={{ borderColor: RISK_LEVELS.find(r => r.label === selectedFund.risk)?.color }}>
                            <span className="text-[9px] font-900" style={{ color: RISK_LEVELS.find(r => r.label === selectedFund.risk)?.color }}>
                               {selectedFund.risk.toUpperCase()} RISK
                            </span>
                         </div>
                      </div>
                   </div>
                </div>
             </div>

             <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                   <ShieldCheck size={14} />
                   <span className="text-[10px] font-bold tracking-tight">PROTECTED BY BLUECHIP SECURITY</span>
                </div>
                <button 
                  style={{
                    background: "linear-gradient(90deg, #105cab, #3b82f6)",
                    color: "white",
                    border: "none",
                    borderRadius: 10,
                    padding: "10px 20px",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 4px 12px rgba(16, 92, 171, 0.2)"
                  }}
                >
                   INVEST NOW
                </button>
             </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
      `}} />
    </div>
  );
}

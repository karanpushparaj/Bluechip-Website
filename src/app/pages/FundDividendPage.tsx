import { useState } from "react";
import { Link } from "react-router";
import { ChevronRight, ChevronDown, Calendar, Download, Plus, Trash2 } from "lucide-react";

// ── Mock Data ──
const CATEGORIES = ["(All)", "Debt", "Equity", "Hybrid", "Other", "Solution Oriented"];
const SUB_CATEGORIES = ["ELSS", "Flexi Cap", "Large Cap", "Mid Cap", "Small Cap", "Arbitrage", "Aggressive Hybrid", "Liquid", "Sectoral"];
const TYPES = ["(All)", "Open Ended", "Close Ended", "Interval"];
const AMCS = [
  { name: "360 ONE Mutual Fund", schemes: ["360 ONE Gold ETF", "360 ONE Focused Fund", "360 ONE Flexicap Fund"] },
  { name: "Axis Mutual Fund", schemes: ["Axis Bluechip Fund", "Axis Midcap Fund", "Axis Small Cap Fund"] },
  { name: "HDFC Mutual Fund", schemes: ["HDFC Top 100 Fund", "HDFC Mid-Cap Opportunities", "HDFC Hybrid Equity"] },
  { name: "SBI Mutual Fund", schemes: ["SBI Bluechip Fund", "SBI Small Cap Fund", "SBI Magnum Equity"] },
  { name: "ICICI Prudential", schemes: ["ICICI Pru Bluechip Fund", "ICICI Pru Multi Asset Fund"] },
];

const dividendData = [
  { scheme: "HDFC Top 100 Fund - Growth", type: "IDCW", date: "15 Mar 2024", percentage: "15%" },
  { scheme: "SBI Bluechip Fund - Regular Plan", type: "IDCW", date: "10 Mar 2024", percentage: "12.5%" },
  { scheme: "ICICI Prudential Bluechip Fund", type: "IDCW", date: "05 Mar 2024", percentage: "18%" },
  { scheme: "Nippon India Large Cap Fund", type: "IDCW", date: "01 Mar 2024", percentage: "10%" },
  { scheme: "Axis Bluechip Fund - IDCW", type: "IDCW", date: "25 Feb 2024", percentage: "14%" },
];

export function FundDividendPage() {
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [selectedAMC, setSelectedAMC] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState("");
  const [selectedType, setSelectedType] = useState("");

  const addItem = (name: string, type: string) => {
    if (name && name !== "" && name !== "Select AMC" && selectedItems.length < 5 && !selectedItems.some(i => i.name === name)) {
      setSelectedItems([...selectedItems, {
        id: Date.now() + Math.random(),
        name,
        type: type || "Fund",
        checked: true
      }]);
    }
  };

  const removeItem = (id: number) => {
    setSelectedItems(selectedItems.filter(i => i.id !== id));
  };

  const availableSchemes = AMCS.find(a => a.name === selectedAMC)?.schemes || [];

  const filteredData = selectedItems.length > 0 
    ? dividendData.filter(d => selectedItems.some(item => d.scheme.toLowerCase().includes(item.name.toLowerCase())))
    : dividendData;

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>FUND DIVIDENDS</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pb-12">
        {/* ── 1. Selection Setup Card ── */}
        <div 
          className="rounded-2xl p-8 mb-8 animate-fade-in"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="mb-8">
            <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", margin: 0 }}>Fund Dividends Analysis</h1>
            <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748b" }}>Track and analyze historical dividend payouts for multiple schemes.</p>
          </div>

          <div className="max-w-4xl mx-auto mb-10">
            <div className="space-y-4 p-5 rounded-xl bg-slate-50 border border-slate-100">
               <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "#1e40af", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  Fund Selection & Filters
               </h3>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Category */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Category</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" 
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>

                  {/* Sub-Category */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Sub-Category</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" 
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                        value={selectedSubCategory}
                        onChange={(e) => setSelectedSubCategory(e.target.value)}
                      >
                        <option value="">(All)</option>
                        {SUB_CATEGORIES.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>

                  {/* AMC Name */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>AMC Name</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" 
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                        value={selectedAMC}
                        onChange={(e) => setSelectedAMC(e.target.value)}
                      >
                        <option value="">Select AMC</option>
                        {AMCS.map(f => <option key={f.name} value={f.name}>{f.name}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>

                  {/* Type */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Type</label>
                    <div className="relative">
                      <select 
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" 
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                        value={selectedType}
                        onChange={(e) => setSelectedType(e.target.value)}
                      >
                        {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>

                  {/* From Date */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>From Date</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="DD MMM YYYY"
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                      />
                      <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>

                  {/* To Date */}
                  <div>
                    <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>To Date</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="DD MMM YYYY"
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                      />
                      <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                    </div>
                  </div>
               </div>

               <div className="mt-4">
                 <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Scheme Name</label>
                 <div className="flex gap-2">
                   <div className="relative flex-1">
                     <select 
                        className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" 
                        style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                        value={selectedScheme}
                        onChange={(e) => setSelectedScheme(e.target.value)}
                        disabled={!selectedAMC}
                     >
                        <option value="">Search Scheme...</option>
                        {availableSchemes.map(s => <option key={s} value={s}>{s}</option>)}
                     </select>
                     <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                   </div>
                   <button 
                     onClick={() => addItem(selectedScheme, "Scheme")} 
                     className="px-6 py-2 text-white rounded-lg font-bold text-xs hover:opacity-90 transition-all flex items-center gap-2"
                     style={{
                       background: "linear-gradient(90deg, #105cab, #3b82f6)",
                       border: "none",
                       cursor: "pointer",
                       boxShadow: "0 4px 12px rgba(16, 92, 171, 0.2)"
                     }}
                   >
                     <Plus size={14} /> Add
                   </button>
                 </div>
               </div>

               <div className="pt-2">
                  <p className="text-[10px] text-[#94a3b8] font-medium leading-relaxed italic text-center">
                    * Track IDCW history for all open-ended schemes. Historical data is provided for informational purposes only.
                  </p>
               </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setSubmitted(true)}
              className="px-12 py-3 rounded-xl text-white transition-all hover:opacity-90 active:scale-[0.98] uppercase tracking-widest text-xs"
              style={{ 
                background: "linear-gradient(90deg, #105cab, #3b82f6)", 
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(16, 92, 171, 0.2)",
                fontFamily: "Plus Jakarta Sans, sans-serif", 
                fontWeight: 800 
              }}
            >
              Get Dividend History
            </button>
            <button
              onClick={() => { setSubmitted(false); setSelectedItems([]); }}
              className="px-12 py-3 rounded-xl transition-all hover:bg-gray-50 active:scale-[0.98] uppercase tracking-widest text-xs"
              style={{ background: "transparent", border: "1px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 800, color: "#64748b" }}
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* ── 2. Comparison Tray ── */}
        {selectedItems.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden mb-8 animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Comparison Tray</h3>
              <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider">{selectedItems.length} Filters Applied</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Applied Criteria</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Type</th>
                    <th className="text-right px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {selectedItems.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4">
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: "#334155" }}>{item.name}</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#64748b] text-[10px] font-bold uppercase">{item.type}</span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => removeItem(item.id)} className="text-[#94a3b8] hover:text-red-500 transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── 3. Results Area ── */}
        <div className="mt-12">
          {submitted ? (
            <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden animate-fade-in">
              <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Historical Dividend Results</h3>
                <div className="flex items-center gap-2 text-[#105cab] cursor-pointer hover:opacity-80 transition-all">
                  <Download size={14} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px" }}>Export to PDF</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Scheme Name</th>
                      <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Dividend Type</th>
                      <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Record Date</th>
                      <th className="text-right px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Dividend (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredData.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#334155", fontWeight: 600 }}>{row.scheme}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#105cab] border border-blue-100" style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 800 }}>{row.type}</span>
                        </td>
                        <td className="px-4 py-4 text-center">
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#64748b", fontWeight: 500 }}>{row.date}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#059669", fontWeight: 800 }}>{row.percentage}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center">
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", fontWeight: 500 }}>Showing {filteredData.length} records found based on applied filters</span>
              </div>
            </div>
          ) : (
             <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-3xl">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Calendar size={24} className="text-slate-400" />
                </div>
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#64748b" }}>No Search Results</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#94a3b8", marginTop: 4 }}>Add schemes or filters to the tray and click 'Get Dividend History'.</p>
             </div>
          )}
        </div>

        {/* ── Compliance & Disclaimer ── */}
        <div className="mt-16 pt-8 border-t border-slate-200">
           <p className="text-center text-[11px] text-[#94a3b8] leading-relaxed italic max-w-2xl mx-auto">
             * Mutual Fund investments are subject to market risks, read all scheme related documents carefully. 
             Dividend payouts are subject to availability of distributable surplus and are not guaranteed by the fund house.
           </p>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }
      `}} />
    </div>
  );
}

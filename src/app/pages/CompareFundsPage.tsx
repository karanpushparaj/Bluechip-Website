import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  X,
  Download,
  RotateCcw,
  Trash2,
  Search,
  Check
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

// ── Configuration & Mock Data ──
const CATEGORIES = ["(All)", "Debt", "Equity", "Hybrid", "Other", "Solution Oriented"];
const SUB_CATEGORIES = ["ELSS", "Flexi Cap", "Large Cap", "Mid Cap", "Small Cap", "Arbitrage", "Aggressive Hybrid", "Banking and PSU", "Liquid", "Sectoral/Thematic", "Value Fund"];
const TYPES = ["(All)", "Open Ended", "Close Ended", "Interval"];
const INDICES = ["10 Years G-Sec", "Nifty 50", "BSE Sensex", "Nifty Midcap 100", "CRISIL Composite Bond Index"];

const AMCS = [
  { name: "360 ONE Mutual Fund", schemes: ["360 ONE Focused Fund - Reg - Growth", "360 ONE Flexicap Fund - Reg - Growth", "360 ONE Liquid Fund - Reg - Growth"] },
  { name: "SBI Mutual Fund", schemes: ["SBI Bluechip Fund - Reg - Growth", "SBI Small Cap Fund - Reg - Growth", "SBI Magnum Equity Fund"] },
  { name: "HDFC Mutual Fund", schemes: ["HDFC Top 100 Fund - Growth", "HDFC Mid-Cap Opportunities Fund", "HDFC Hybrid Equity Fund"] },
  { name: "Axis Mutual Fund", schemes: ["Axis Bluechip Fund - Reg - Growth", "Axis Midcap Fund - Growth", "Axis Small Cap Fund"] },
];

const ALL_FUNDS_DATA = [
  { id: 1, name: "360 ONE Focused Fund - Reg - Growth", category: "Equity", return1M: 2.5, return3M: 4.8, return1Y: 24.5, return3Y: 18.2, si: 14.2, nav: "84.50", structure: "Open Ended" },
  { id: 2, name: "SBI Bluechip Fund - Reg - Growth", category: "Equity", return1M: 2.1, return3M: 4.5, return1Y: 22.5, return3Y: 16.8, si: 13.5, nav: "78.20", structure: "Open Ended" },
];

export function CompareFundsPage() {
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isGrowth, setIsGrowth] = useState(true);

  // Selection States
  const [selectedAMC, setSelectedAMC] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("");
  const [selectedIndex, setSelectedIndex] = useState("");
  const [subCategorySearch, setSubCategorySearch] = useState("(All)");
  const [isSearchActive, setIsSearchActive] = useState(false);

  const availableSchemes = AMCS.find(a => a.name === selectedAMC)?.schemes || [];

  const addItem = (name: string) => {
    if (name && selectedItems.length < 4 && !selectedItems.some(i => i.name === name)) {
      const data = ALL_FUNDS_DATA.find(d => d.name.includes(name)) || {
        name, id: Date.now(), return1M: 1.5, return3M: 3.2, return1Y: 15.4, return3Y: 12.1, si: 10.5, nav: "N/A", structure: "N/A"
      };
      setSelectedItems([...selectedItems, { ...data, included: true }]);
    }
  };

  const removeItem = (id: number) => {
    const newList = selectedItems.filter(i => i.id !== id);
    setSelectedItems(newList);
    if (newList.length === 0) setShowResults(false);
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
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>COMPARE FUNDS</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        {/* ── 1. Selection & Filter Interface (Input Card) ── */}
        <div
          className="rounded-2xl p-8 mb-6"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="mb-8">
            <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 22, fontWeight: 800, color: "#0f172a", margin: 0 }}>Compare Mutual Funds</h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
            {/* ── Scheme Selection Section ── */}
            <div className="space-y-4 p-5 rounded-xl bg-slate-50 border border-slate-100">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "#1e40af", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Fund Selection
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Category</label>
                  <div className="relative">
                    <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}>
                      {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Sub-Category</label>
                  <div className="relative">
                    <div
                      className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 flex items-center justify-between cursor-pointer"
                      onClick={() => setIsSearchActive(!isSearchActive)}
                    >
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}>{subCategorySearch}</span>
                      <ChevronDown size={14} className="text-[#64748b]" />
                    </div>
                    {isSearchActive && (
                      <>
                        <div className="fixed inset-0 z-[40]" onClick={() => setIsSearchActive(false)} />
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-100 rounded-xl shadow-xl z-[50] p-2">
                          <div className="relative mb-2">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input
                              type="text"
                              autoFocus
                              placeholder="Search..."
                              className="w-full bg-slate-50 border-none rounded-lg pl-9 pr-4 py-2 outline-none text-xs"
                              onChange={(e) => setSubCategorySearch(e.target.value)}
                            />
                          </div>
                          <div className="max-h-[150px] overflow-y-auto">
                            <div
                              className="px-3 py-2 hover:bg-slate-50 cursor-pointer text-xs font-medium rounded-lg"
                              onClick={() => { setSubCategorySearch("(All)"); setIsSearchActive(false); }}
                            >
                              (All)
                            </div>
                            {SUB_CATEGORIES.filter(s => s.toLowerCase().includes(subCategorySearch.toLowerCase())).map(s => (
                              <div
                                key={s}
                                className="px-3 py-2 hover:bg-slate-50 cursor-pointer text-xs font-medium rounded-lg"
                                onClick={() => { setSubCategorySearch(s); setIsSearchActive(false); }}
                              >
                                {s}
                              </div>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Type</label>
                  <div className="relative">
                    <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}>
                      {TYPES.map(t => <option key={t}>{t}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                </div>

                <div>
                  <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>AMC Name</label>
                  <div className="relative">
                    <select
                      className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                      value={selectedAMC}
                      onChange={(e) => { setSelectedAMC(e.target.value); setSelectedScheme(""); }}
                    >
                      <option value="">Select AMC</option>
                      {AMCS.map(a => <option key={a.name} value={a.name}>{a.name}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Choose Scheme</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <select
                      className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                      value={selectedScheme}
                      onChange={(e) => setSelectedScheme(e.target.value)}
                      disabled={!selectedAMC}
                    >
                      <option value="">Select Scheme</option>
                      {availableSchemes.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                  <button 
                    onClick={() => addItem(selectedScheme)} 
                    disabled={!selectedScheme}
                    className="px-6 py-2 text-white rounded-lg font-bold text-xs hover:opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
                    style={{
                      background: "linear-gradient(90deg, #105cab, #3b82f6)",
                      border: "none",
                      cursor: selectedScheme ? "pointer" : "default",
                      boxShadow: "0 4px 12px rgba(16, 92, 171, 0.2)"
                    }}
                  >
                    <Plus size={14} /> Add to Comparison
                  </button>
                </div>
              </div>
            </div>

            {/* ── Benchmark Selection Section ── */}
            <div className="space-y-4 p-5 rounded-xl bg-orange-50/30 border border-orange-100">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "#c2410c", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                Options & Benchmarks
              </h3>

              <div>
                <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Investment Option</label>
                <div className="flex gap-2">
                  <div className="flex flex-1 bg-white p-1 rounded-lg border border-[#e2e8f0]">
                    <button
                      onClick={() => setIsGrowth(true)}
                      className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-all ${isGrowth ? "bg-[#105cab] text-white shadow-sm" : "text-[#64748b]"}`}
                    >
                      Growth
                    </button>
                    <button
                      onClick={() => setIsGrowth(false)}
                      className={`flex-1 py-1.5 rounded-md text-[10px] font-bold transition-all ${!isGrowth ? "bg-[#105cab] text-white shadow-sm" : "text-[#64748b]"}`}
                    >
                      Dividend
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label className="block mb-1.5" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#475569" }}>Benchmark Index</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <select
                      className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}
                      value={selectedIndex}
                      onChange={(e) => setSelectedIndex(e.target.value)}
                    >
                      <option value="">Select Index (Optional)</option>
                      {INDICES.map(idx => <option key={idx} value={idx}>{idx}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                  <button 
                    onClick={() => addItem(selectedIndex)} 
                    disabled={!selectedIndex}
                    className="px-6 py-2 text-white rounded-lg font-bold text-xs hover:opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
                    style={{
                      background: "linear-gradient(90deg, #c2410c, #ea580c)",
                      border: "none",
                      cursor: selectedIndex ? "pointer" : "default",
                      boxShadow: "0 4px 12px rgba(194, 65, 12, 0.2)"
                    }}
                  >
                    <Plus size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => { setSelectedItems([]); setShowResults(false); setSelectedAMC(""); setSelectedScheme(""); setSelectedIndex(""); setSubCategorySearch("(All)"); }}
              className="px-8 py-2 rounded-xl transition-all hover:bg-gray-50 flex items-center gap-2 text-[#64748b] hover:text-[#105cab]"
              style={{ background: "transparent", border: "1px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600 }}
            >
              <RotateCcw size={16} /> Reset All Selections
            </button>
          </div>
        </div>

        {/* ── 2. Comparison Management (The Tray) ── */}
        {selectedItems.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden mb-8 animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Comparison Tray</h3>
              <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider">{selectedItems.length} Funds Active</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Scheme/Index Name</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Include</th>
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
                        <input type="checkbox" checked={item.included} onChange={() => { }} className="w-4 h-4 accent-[#105cab] cursor-pointer" />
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
            <div className="p-4 bg-slate-50 flex justify-end">
              <button
                onClick={() => setShowResults(true)}
                className="text-white px-8 py-2.5 rounded-xl font-bold text-xs hover:opacity-90 transition-all uppercase tracking-widest"
                style={{
                  background: "linear-gradient(90deg, #105cab, #3b82f6)",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(16, 92, 171, 0.3)"
                }}
              >
                Show Performance
              </button>
            </div>
          </div>
        )}

        {/* ── Results Area (Minimal Chart + Table) ── */}
        {showResults && (
          <div className="animate-fade-in space-y-8 mt-12">
            <div className="bg-white rounded-xl border border-[#e2e8f0] p-8 shadow-sm">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", marginBottom: 24 }}>Performance Scorecard</h3>
              <div className="overflow-x-auto mb-8">
                <table className="w-full border-collapse">
                  <thead>
                    <tr style={{ background: "#f8fafc" }}>
                      <th className="text-left px-6 py-4 border-b border-[#e2e8f0]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "#64748b" }}>SCHEME NAME</th>
                      {["1M", "3M", "1Y", "3Y", "NAV", "STRUCTURE"].map(h => (
                        <th key={h} className="text-center px-4 py-4 border-b border-[#e2e8f0]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 700, color: "#64748b" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {selectedItems.map(item => (
                      <tr key={item.id} className="hover:bg-blue-50/20 transition-colors border-b border-slate-50">
                        <td className="px-6 py-4"><span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#105cab", fontWeight: 700 }}>{item.name}</span></td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.return1M}%</td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.return3M}%</td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.return1Y}%</td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.return3Y}%</td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.nav}</td>
                        <td className="px-4 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#475569" }}>{item.structure}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ width: "100%", height: 350 }}>
                <ResponsiveContainer>
                  <BarChart data={[
                    { period: "1M", f1: 2.5, f2: 2.1 },
                    { period: "3M", f1: 4.8, f2: 4.5 },
                    { period: "1Y", f1: 24.5, f2: 22.5 },
                    { period: "3Y", f1: 18.2, f2: 16.8 },
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="period" tick={{ fontSize: 11, fill: '#334155', fontWeight: 700 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} unit="%" />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
                    <Legend iconType="circle" />
                    <Bar dataKey="f1" name={selectedItems[0]?.name} fill="#105cab" radius={[4, 4, 0, 0]} barSize={32} />
                    {selectedItems[1] && <Bar dataKey="f2" name={selectedItems[1]?.name} fill="#f47734" radius={[4, 4, 0, 0]} barSize={32} />}
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
      `}} />
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router";
import {
  ChevronRight,
  ChevronDown,
  Plus,
  Trash2,
  Search,
  Calendar,
  X,
  RotateCcw
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";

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
const BENCHMARKS = ["Nifty 50", "BSE Sensex", "10 Years G-Sec", "CRISIL Composite Bond Index"];

const NAV_HISTORY = [
  { date: "May 11, 2025", val1: 140.5, val2: 138.2, val3: 142.1 },
  { date: "Jun 11, 2025", val1: 142.2, val2: 140.5, val3: 144.5 },
  { date: "Jul 11, 2025", val1: 145.8, val2: 143.2, val3: 148.2 },
  { date: "Aug 11, 2025", val1: 143.5, val2: 141.8, val3: 146.5 },
  { date: "Sep 11, 2025", val1: 147.2, val2: 145.5, val3: 150.2 },
  { date: "Oct 11, 2025", val1: 150.5, val2: 148.8, val3: 154.1 },
  { date: "Nov 11, 2025", val1: 152.2, val2: 150.5, val3: 156.5 },
  { date: "Dec 11, 2025", val1: 155.8, val2: 153.2, val3: 160.2 },
  { date: "Jan 11, 2026", val1: 158.5, val2: 156.8, val3: 162.5 },
  { date: "Feb 11, 2026", val1: 156.2, val2: 154.5, val3: 159.2 },
  { date: "Mar 11, 2026", val1: 160.5, val2: 158.8, val3: 165.1 },
  { date: "Apr 11, 2026", val1: 163.2, val2: 161.5, val3: 168.5 },
  { date: "May 11, 2026", val1: 165.8, val2: 164.2, val3: 172.1 },
];

export function NavGraphPage() {
  const [selectedItems, setSelectedItems] = useState<any[]>([]);
  const [selectedAMC, setSelectedAMC] = useState("");
  const [selectedScheme, setSelectedScheme] = useState("");
  const [selectedBenchmark, setSelectedBenchmark] = useState("");
  const [timePeriod, setTimePeriod] = useState("1y");
  const [showGraph, setShowGraph] = useState(false);

  const availableSchemes = AMCS.find(a => a.name === selectedAMC)?.schemes || [];

  const addItem = (name: string) => {
    if (name && selectedItems.length < 5 && !selectedItems.some(i => i.name === name)) {
      const colors = ["#3b82f6", "#ef4444", "#10b981", "#f59e0b", "#8b5cf6"];
      const newColor = colors[selectedItems.length % colors.length];
      setSelectedItems([...selectedItems, {
        id: Date.now() + Math.random(),
        name,
        nav: (Math.random() * 200 + 50).toFixed(2),
        color: newColor,
        checked: true
      }]);
      setShowGraph(true);
    }
  };

  const removeItem = (id: number) => {
    const newList = selectedItems.filter(i => i.id !== id);
    setSelectedItems(newList);
    if (newList.length === 0) setShowGraph(false);
  };

  const toggleItem = (id: number) => {
    setSelectedItems(selectedItems.map(i => i.id === id ? { ...i, checked: !i.checked } : i));
  };

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>NAV GRAPH</span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pb-12">
        {/* ── 1. Selection & Filter Interface (Input Card) ── */}
        <div
          className="rounded-2xl p-8 mb-8 animate-fade-in"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="mb-8">
            <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", margin: 0 }}>NAV Graph Analysis</h1>
            <p className="mt-1" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748b" }}>Compare performance trends across schemes and benchmarks.</p>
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
                    <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-3 py-2 outline-none appearance-none cursor-pointer" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#0f172a" }}>
                      {SUB_CATEGORIES.map(s => <option key={s}>{s}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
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
                    <Plus size={14} /> Add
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
                    <button className="flex-1 py-1.5 rounded-md text-[10px] font-bold bg-[#105cab] text-white shadow-sm">Growth</button>
                    <button className="flex-1 py-1.5 rounded-md text-[10px] font-bold text-[#64748b]">IDCW</button>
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
                      value={selectedBenchmark}
                      onChange={(e) => setSelectedBenchmark(e.target.value)}
                    >
                      <option value="">Select Index (Optional)</option>
                      {BENCHMARKS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
                  </div>
                  <button 
                    onClick={() => addItem(selectedBenchmark)} 
                    disabled={!selectedBenchmark}
                    className="px-6 py-2 text-white rounded-lg font-bold text-xs hover:opacity-90 transition-all flex items-center gap-2 disabled:opacity-50"
                    style={{
                      background: "linear-gradient(90deg, #c2410c, #ea580c)",
                      border: "none",
                      cursor: selectedBenchmark ? "pointer" : "default",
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
              onClick={() => { setSelectedItems([]); setShowGraph(false); setSelectedAMC(""); setSelectedScheme(""); setSelectedBenchmark(""); }}
              className="px-8 py-2 rounded-xl transition-all hover:bg-gray-50 flex items-center gap-2 text-[#64748b] hover:text-[#105cab]"
              style={{ background: "transparent", border: "1px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600 }}
            >
              <RotateCcw size={16} /> Reset All Selections
            </button>
          </div>
        </div>

        {/* ── 2. Comparison Management (The Tray) ── */}
        {selectedItems.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden mb-12 animate-fade-in">
            <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Comparison Tray</h3>
              <span className="text-[10px] font-bold text-[#94a3b8] uppercase tracking-wider">{selectedItems.length} Items Active</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-slate-100">
                    <th className="text-left px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Scheme/Index Name</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">NAV</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Color</th>
                    <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Plot</th>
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
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a" }}>₹{item.nav}</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="w-3.5 h-3.5 rounded-full mx-auto border-2 border-white shadow-sm" style={{ background: item.color }} />
                      </td>
                      <td className="px-4 py-4 text-center">
                        <input type="checkbox" checked={item.checked} onChange={() => toggleItem(item.id)} className="w-4 h-4 accent-[#105cab] cursor-pointer" />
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
                onClick={() => setShowGraph(true)}
                className="text-white px-8 py-2.5 rounded-xl font-bold text-xs hover:opacity-90 transition-all uppercase tracking-widest"
                style={{
                  background: "linear-gradient(90deg, #105cab, #3b82f6)",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 4px 12px rgba(16, 92, 171, 0.3)"
                }}
              >
                Plot Growth Chart
              </button>
            </div>
          </div>
        )}

        {/* ── 3. Performance Graph Area ── */}
        {showGraph && selectedItems.length > 0 && (
          <div className="bg-white rounded-2xl border border-[#e2e8f0] p-8 shadow-sm animate-fade-in mb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
              <div>
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>Performance Analytics</h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>Indexed historical growth trend</p>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-lg">
                  {["1m", "3m", "1y", "3y", "5y", "All"].map(p => (
                    <button
                      key={p}
                      onClick={() => setTimePeriod(p)}
                      className={`px-3 py-1 rounded-md text-[9px] font-bold uppercase transition-all ${timePeriod === p ? "bg-white text-[#105cab] shadow-sm" : "text-[#64748b] hover:text-[#105cab]"}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold text-[#64748b] bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  <Calendar size={12} />
                  <span>May 11, 2025 - May 11, 2026</span>
                </div>
              </div>
            </div>

            <div style={{ width: "100%", height: 450 }}>
              <ResponsiveContainer>
                <LineChart data={NAV_HISTORY}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    dy={10}
                  />
                  <YAxis
                    tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }}
                    axisLine={false}
                    tickLine={false}
                    unit="%"
                    dx={-10}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', padding: '12px' }}
                    itemStyle={{ fontSize: '11px', fontWeight: 700 }}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ paddingTop: '30px', fontSize: '12px', fontWeight: 600 }}
                  />
                  {selectedItems.filter(i => i.checked).map((item, idx) => (
                    <Line
                      key={item.id}
                      type="monotone"
                      dataKey={`val${idx + 1}`}
                      name={item.name}
                      stroke={item.color}
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6, strokeWidth: 0 }}
                    />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-10 p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-[#1e40af] text-white flex items-center justify-center flex-shrink-0 text-[10px] font-bold">i</div>
              <p className="text-[11px] text-[#1e40af] leading-relaxed font-medium">
                Note: Values are relative growth indexed to 100.
                <strong className="block mt-1">Data represents past performance which may or may not be sustained in future.</strong>
              </p>
            </div>
          </div>
        )}
      </div>




      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fadeIn 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards; }
        
        select {
          -webkit-appearance: none;
          -moz-appearance: none;
          appearance: none;
        }
        
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #f1f5f9;
        }
        ::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}} />
    </div>
  );
}

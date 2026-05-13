import { useState } from "react";
import { Link } from "react-router";
import { 
  ChevronRight, 
  ChevronDown, 
  Download, 
  TrendingUp, 
  TrendingDown, 
  ShieldCheck,
  TrendingUp as TrendingIcon,
  ExternalLink
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

// ── Mock Data ──
const CATEGORIES = ["Equity", "Debt", "Hybrid", "Solution Oriented"];
const SUB_CATEGORIES = ["Flexi Cap Fund", "ELSS", "Large Cap", "Mid Cap", "Small Cap", "Sectoral"];
const TYPES = ["Open Ended", "Close Ended", "Interval"];
const AMCS = [
  { name: "Abakkus Mutual Fund", schemes: ["Abakkus Flexi Cap Fund - Reg - Growth", "Abakkus Asset Manager Fund"] },
  { name: "Axis Mutual Fund", schemes: ["Axis Bluechip Fund", "Axis Midcap Fund", "Axis Small Cap Fund", "Axis Flexi Cap Fund"] },
  { name: "Nippon India Mutual Fund", schemes: ["Nippon India Small Cap Fund", "Nippon India Growth Fund", "Nippon India Large Cap Fund"] },
  { name: "SBI Mutual Fund", schemes: ["SBI Bluechip Fund", "SBI Small Cap Fund", "SBI Contra Fund", "SBI Magnum Global Fund"] },
  { name: "Tata Mutual Fund", schemes: ["Tata Digital India Fund", "Tata Small Cap Fund", "Tata Flexi Cap Fund"] },
  { name: "ICICI Prudential Mutual Fund", schemes: ["ICICI Pru Bluechip Fund", "ICICI Pru Value Discovery Fund", "ICICI Pru Asset Allocator Fund"] },
  { name: "Kotak Mutual Fund", schemes: ["Kotak Emerging Equity Fund", "Kotak Small Cap Fund", "Kotak Flexicap Fund"] },
  { name: "DSP Mutual Fund", schemes: ["DSP Midcap Fund", "DSP Small Cap Fund", "DSP Top 100 Equity Fund"] },
];

const navData = [
  { date: "Dec 2025", fund: 9.0, benchmark: 9.0 },
  { date: "Jan 2026", fund: 9.2, benchmark: 9.1 },
  { date: "Feb 2026", fund: 9.5, benchmark: 9.3 },
  { date: "Mar 2026", fund: 9.08, benchmark: 9.2 },
  { date: "Apr 2026", fund: 9.8, benchmark: 9.6 },
  { date: "May 2026", fund: 10.282, benchmark: 10.1 },
];

const aumData = [
  { month: "Dec '25", value: 2100 },
  { month: "Jan '26", value: 2350 },
  { month: "Feb '26", value: 2580 },
  { month: "Mar '26", value: 2720 },
  { month: "Apr '26", value: 2921.93 },
];

const topHoldings = [
  { name: "ICICI Bank Ltd.", sector: "Financial Services", allocation: "8.42%" },
  { name: "Reliance Industries Ltd.", sector: "Energy", allocation: "7.15%" },
  { name: "Infosys Ltd.", sector: "IT", allocation: "6.89%" },
  { name: "HDFC Bank Ltd.", sector: "Financial Services", allocation: "5.32%" },
  { name: "Larsen & Toubro Ltd.", sector: "Capital Goods", allocation: "4.78%" },
  { name: "Axis Bank Ltd.", sector: "Financial Services", allocation: "4.12%" },
  { name: "Tata Steel Ltd.", sector: "Metals", allocation: "3.85%" },
  { name: "State Bank of India", sector: "Financial Services", allocation: "3.45%" },
  { name: "Bharti Airtel Ltd.", sector: "Telecom", allocation: "3.12%" },
  { name: "Maruti Suzuki India Ltd.", sector: "Auto", allocation: "2.89%" },
];

const sectorAllocation = [
  { name: "Financial Services", value: 31.06, color: "#105cab" },
  { name: "Capital Goods", value: 14.78, color: "#3b82f6" },
  { name: "Healthcare", value: 6.89, color: "#60a5fa" },
  { name: "Information Technology", value: 15.20, color: "#93c5fd" },
  { name: "Others", value: 32.07, color: "#e2e8f0" },
];

const marketCapData = [
  { name: "Large Cap", value: 40.4, color: "#105cab" },
  { name: "Mid Cap", value: 19.6, color: "#3b82f6" },
  { name: "Small Cap", value: 30.4, color: "#60a5fa" },
  { name: "Debt & Others", value: 9.5, color: "#94a3b8" },
];

const assetAllocationData = [
  { name: "Equity", value: 92.3, color: "#105cab" },
  { name: "Others", value: 7.7, color: "#94a3b8" },
];

export function FundFactsheetPage() {
  const [selectedAMC, setSelectedAMC] = useState("Abakkus Mutual Fund");
  const [selectedScheme, setSelectedScheme] = useState("Abakkus Flexi Cap Fund - Reg - Growth");
  const [chartMode, setChartMode] = useState<"nav" | "aum">("nav");
  const [showResults, setShowResults] = useState(false);

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>FUND FACTSHEET</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
          Fund Factsheet
        </h1>
      </div>

      {/* ── 1. Selection Header (Filter Zone) ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-6">
        <div
          className="rounded-xl p-4 shadow-sm"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { label: "Category", options: CATEGORIES, default: "Equity" },
              { label: "Sub-Category", options: SUB_CATEGORIES, default: "Flexi Cap Fund" },
              { label: "Type", options: TYPES, default: "Open Ended" },
              { label: "Mutual Fund Name", options: AMCS.map(a => a.name) },
              { label: "Choose Scheme", options: AMCS.find(a => a.name === selectedAMC)?.schemes || [] }
            ].map((f) => (
              <div key={f.label} className="flex-1">
                <label style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#94a3b8", display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {f.label}
                </label>
                <div className="relative">
                  <select
                    value={f.label === "Mutual Fund Name" ? selectedAMC : f.label === "Choose Scheme" ? selectedScheme : f.default}
                    onChange={(e) => {
                       if (f.label === "Mutual Fund Name") setSelectedAMC(e.target.value);
                       if (f.label === "Choose Scheme") setSelectedScheme(e.target.value);
                    }}
                    style={{
                      width: "100%",
                      padding: "7px 30px 7px 10px",
                      borderRadius: 6,
                      border: "1px solid #e2e8f0",
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      color: "#0f172a",
                      background: "white",
                      appearance: "none",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                  <ChevronDown size={13} color="#6b7280" className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button
              onClick={() => setShowResults(true)}
              className="text-white px-6 py-2 rounded-lg font-bold text-xs hover:opacity-90 transition-all uppercase tracking-widest"
              style={{
                background: "linear-gradient(90deg, #105cab, #3b82f6)",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 4px 12px rgba(16, 92, 171, 0.3)"
              }}
            >
              Get Factsheet
            </button>
            <button
              onClick={() => setShowResults(false)}
              className="px-6 py-2 rounded-lg font-bold text-xs hover:bg-gray-50 transition-all uppercase tracking-widest text-[#64748b]"
              style={{
                background: "transparent",
                border: "1px solid #e2e8f0",
                cursor: "pointer",
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {showResults && (
        <div className="animate-fade-in">

      {/* ── 2. Fund Overview (Hero Component) ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-6">
        <div
          className="rounded-xl p-5 md:p-6"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left w-full lg:w-auto">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #105cab, #3b82f6)" }}
              >
                <ShieldCheck size={20} color="white" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                    Abakkus Flexi Cap Fund
                  </h3>
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", margin: 0 }}>
                  ISIN: IN23091M1022 • GROWTH OPTION • FLEXI CAP
                </p>
                <div className="flex items-center gap-2 mt-2">
                   <p style={{ fontFamily: "Inter, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", margin: 0 }}>₹10.282</p>
                   <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#ef4444", fontWeight: 600 }}>-0.141 (-1.35%)</p>
                </div>
              </div>
            </div>
            
            {/* 52-Week Range */}
            <div className="flex flex-col gap-2 w-full lg:w-64">
               <div className="flex justify-between items-end mb-1">
                  <div className="text-left">
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>52W LOW</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a" }}>9.08</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 9, color: "#94a3b8" }}>Mar 31, 2026</p>
                  </div>
                  <div className="text-right">
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", marginBottom: 2 }}>52W HIGH</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a" }}>10.49</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 9, color: "#94a3b8" }}>May 07, 2026</p>
                  </div>
               </div>
               <div className="h-1.5 w-full bg-slate-100 rounded-full relative overflow-hidden">
                  <div 
                    className="absolute h-full bg-[#105cab] rounded-full" 
                    style={{ left: "85%", width: "2%" }} // Current position visualization
                  />
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          
          {/* ── Left Column ── */}
          <div className="flex flex-col gap-6">
            
            {/* 3. Investment Info (Key Stats Grid) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {[
                 { label: "Fund Type", value: "Open Ended" },
                 { label: "Avg. Asset Size (AUM)", value: "₹ 2,921.93 Cr." },
                 { label: "Investment Plan", value: "Growth" },
                 { label: "Launch Date", value: "29/12/2025" },
               ].map((stat, i) => (
                 <div key={i} className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#94a3b8", marginBottom: 4 }}>{stat.label}</p>
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{stat.value}</p>
                 </div>
               ))}
            </div>

            {/* Exit Load & Min Investment */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                     <TrendingDown size={16} className="text-orange-600" />
                  </div>
                  <div>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#94a3b8", marginBottom: 2 }}>EXIT LOAD</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155", lineHeight: "1.4" }}>
                       If redeemed bet. 0 Day to 90 Days; Exit Load is 1%
                     </p>
                  </div>
               </div>
               <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                     <ShieldCheck size={16} className="text-blue-600" />
                  </div>
                  <div>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#94a3b8", marginBottom: 2 }}>MIN. INVESTMENT</p>
                     <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>₹ 500</p>
                  </div>
               </div>
            </div>

            {/* 4. Peer Performance (Comparative Table) */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-50 bg-slate-50/30">
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>Peer Performance</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-slate-50/20">
                      <th className="text-left px-6 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">Fund Name</th>
                      <th className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">AUM (₹ Cr)</th>
                      {["1M", "3M", "6M", "1Y", "3Y", "5Y", "SI"].map(p => (
                        <th key={p} className="text-center px-4 py-3 text-[10px] font-bold text-[#64748b] uppercase tracking-wider">{p}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {[
                      { name: "Abakkus Flexi Cap Fund", aum: "2,921.9", r1m: "4.2%", r3m: "8.1%", r6m: "12.4%", r1y: "28.4%", r3y: "-", r5y: "-", rsi: "14.82%" },
                      { name: "Axis Flexi Cap Fund", aum: "11,420.0", r1m: "3.1%", r3m: "6.2%", r6m: "10.1%", r1y: "22.5%", r3y: "18.4%", r5y: "14.2%", rsi: "15.10%" },
                      { name: "HDFC Flexi Cap Fund", aum: "42,150.0", r1m: "3.8%", r3m: "7.5%", r6m: "11.2%", r1y: "24.1%", r3y: "20.2%", r5y: "16.4%", rsi: "18.42%" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-6 py-4">
                           <Link to="#" className="text-[13px] font-600 text-[#1e40af] hover:underline flex items-center gap-1">
                              {row.name} <ExternalLink size={10} />
                           </Link>
                        </td>
                        <td className="px-4 py-4 text-center text-[13px] font-600 text-slate-700">{row.aum}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-emerald-600 font-600">{row.r1m}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-emerald-600 font-600">{row.r3m}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-emerald-600 font-600">{row.r6m}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-emerald-600 font-700">{row.r1y}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-slate-500">{row.r3y}</td>
                        <td className="px-4 py-4 text-center text-[13px] text-slate-500">{row.r5y}</td>
                        <td className="px-4 py-4 text-center text-[13px] font-800 text-slate-900">{row.rsi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 5. Portfolio Analytics - Top 10 Holdings */}
            <div
              className="rounded-xl shadow-sm overflow-hidden"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
              <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-slate-50/20">
                <div>
                  <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", margin: 0 }}>Top 10 Holdings</h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", margin: 0 }}>Strategic equity allocations</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Inter, sans-serif" }}>
                  <thead>
                    <tr style={{ background: "#f8fafc" }}>
                      {["COMPANY NAME", "SECTOR", "ASSET %"].map((h) => (
                        <th key={h} style={{ padding: "12px 20px", textAlign: h === "ASSET %" ? "right" : "left", fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: 0.5 }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topHoldings.map((h, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 20px", fontSize: 13, color: "#0f172a", fontWeight: 600 }}>{h.name}</td>
                        <td style={{ padding: "12px 20px", fontSize: 13, color: "#64748b" }}>{h.sector}</td>
                        <td style={{ padding: "12px 20px", textAlign: "right", fontSize: 13, fontWeight: 700, color: "#105cab" }}>{h.allocation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Allocation Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {/* Top 5 Sector Allocation */}
               <div
                 className="rounded-xl p-5"
                 style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
               >
                 <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Top 5 Sector Allocation</h3>
                 {sectorAllocation.map((s, i) => (
                   <div key={i} className="mb-4">
                     <div className="flex items-center justify-between mb-1">
                       <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{s.name}</span>
                       <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#105cab" }}>{s.value}%</span>
                     </div>
                     <div className="h-2 rounded-full" style={{ background: "#f1f5f9" }}>
                       <div
                         className="h-2 rounded-full"
                         style={{ width: `${s.value}%`, background: s.color }}
                       />
                     </div>
                   </div>
                 ))}
               </div>

               {/* Market Cap Breakdown */}
               <div
                 className="rounded-xl p-5 shadow-sm"
                 style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
               >
                 <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Market Cap Breakdown</h3>
                 <div className="flex flex-col items-center">
                   <div style={{ height: 180, width: "100%", position: "relative" }}>
                     <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                         <Pie
                           data={marketCapData}
                           cx="50%"
                           cy="50%"
                           innerRadius={55}
                           outerRadius={80}
                           dataKey="value"
                         >
                           {marketCapData.map((entry, index) => (
                             <Cell key={`mcap-cell-${index}`} fill={entry.color} />
                           ))}
                         </Pie>
                         <Tooltip formatter={(v) => `${v}%`} />
                       </PieChart>
                     </ResponsiveContainer>
                   </div>
                   <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-4">
                     {marketCapData.map((item) => (
                       <div key={item.name} className="flex items-center gap-1.5">
                         <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                         <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b", fontWeight: 500 }}>
                           {item.name}: <span className="font-700 text-slate-900">{item.value}%</span>
                         </span>
                       </div>
                     ))}
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* ── Right Column (Sidebar) ── */}
          <div className="flex flex-col gap-6">
            
            {/* Asset Allocation Card */}
            <div
              className="rounded-xl p-5 shadow-sm"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Asset Allocation</h3>
              <div className="space-y-4">
                 {assetAllocationData.map((item, i) => (
                    <div key={i}>
                       <div className="flex justify-between items-center mb-1">
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#64748b" }}>{item.name}</span>
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#105cab" }}>{item.value}%</span>
                       </div>
                       <div className="h-2 rounded-full" style={{ background: "#f1f5f9" }}>
                          <div className="h-full rounded-full" style={{ width: `${item.value}%`, background: item.color }} />
                       </div>
                    </div>
                 ))}
              </div>
            </div>

            {/* 6. Risk & Statistics */}
            <div
              className="rounded-xl p-6 shadow-xl"
              style={{ background: "#0f172a", border: "none" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "white", marginBottom: 16 }}>Risk & Statistics</h3>
              {[
                { label: "Sharpe Ratio", val: "1.25" },
                { label: "Sortino", val: "1.42" },
                { label: "Standard Deviation", val: "12.45%" },
                { label: "Beta", val: "0.92" },
                { label: "R-Square", val: "0.88" },
              ].map((r, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-slate-700 last:border-0">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>{r.label}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: "white" }}>{r.val}</span>
                </div>
              ))}
            </div>

            {/* Historical Charting Toggle */}
            <div
              className="rounded-xl p-5 shadow-sm"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
               <div className="flex bg-slate-100 p-1 rounded-lg mb-6">
                   <button 
                     onClick={() => setChartMode("nav")}
                     className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all ${chartMode === "nav" ? "bg-white text-[#105cab] shadow-sm" : "text-slate-500"}`}
                   >
                     NAV Graph
                   </button>
                   <button 
                     onClick={() => setChartMode("aum")}
                     className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] font-bold transition-all ${chartMode === "aum" ? "bg-white text-[#105cab] shadow-sm" : "text-slate-500"}`}
                   >
                     AUM Movement
                   </button>
                </div>

                <div className="h-[180px] w-full">
                   <ResponsiveContainer width="100%" height="100%">
                      {chartMode === "nav" ? (
                        <AreaChart data={navData}>
                           <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                           <XAxis dataKey="date" hide={true} />
                           <YAxis hide={true} domain={["auto", "auto"]} />
                           <Tooltip />
                           <Area type="monotone" dataKey="fund" stroke="#105cab" strokeWidth={2} fill="#105cab" fillOpacity={0.1} />
                           <Area type="monotone" dataKey="benchmark" stroke="#f97316" strokeWidth={1} strokeDasharray="4 4" fill="transparent" />
                        </AreaChart>
                      ) : (
                        <BarChart data={aumData}>
                           <XAxis dataKey="month" hide={true} />
                           <YAxis hide={true} />
                           <Tooltip />
                           <Bar dataKey="value" fill="#105cab" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      )}
                   </ResponsiveContainer>
                </div>
                <div className="mt-4 flex justify-between">
                   <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#105cab]" />
                      <span className="text-[9px] font-700 text-slate-500">FUND</span>
                   </div>
                   <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-[#f97316]" />
                      <span className="text-[9px] font-700 text-slate-500">BSE 500 TRI</span>
                   </div>
                </div>
            </div>

            {/* Investment Style Matrix */}
            <div
              className="rounded-xl p-5 shadow-sm"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Investment Style</h3>
              <div className="mb-4">
                <div className="grid grid-cols-3 gap-1">
                  {["HIGH", "", "", "MED", "", "", "LOW", "", ""].map((label, i) => {
                    const isActive = i === 1;
                    return (
                      <div
                        key={i}
                        className="h-10 rounded flex items-center justify-center relative"
                        style={{
                          background: isActive ? "#105cab" : "#f1f5f9",
                          border: isActive ? "2px solid #105cab" : "1px solid #e2e8f0",
                        }}
                      >
                        {i % 3 === 0 && (
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 8, color: "#94a3b8", fontWeight: 700, position: "absolute", left: -35 }}>
                            {label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between mt-2 ml-2">
                  {["VALUE", "BLEND", "GROWTH"].map((l) => (
                    <span key={l} style={{ fontFamily: "Inter, sans-serif", fontSize: 8, color: "#94a3b8", fontWeight: 700 }}>{l}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Fund Managers (Updated names) */}
            <div className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
               <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Fund Managers</h3>
               <div className="space-y-4">
                  {[
                    { name: "Sanjay Doshi", role: "Fund Manager" },
                    { name: "Abhishek Krishnaswami Srinivas", role: "Co-Fund Manager" }
                  ].map((mgr, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50">
                      <div className="w-10 h-10 rounded-full bg-[#105cab]/10 flex items-center justify-center text-[10px] font-bold text-[#105cab]">{mgr.name[0]}</div>
                      <div>
                        <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{mgr.name}</p>
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b" }}>{mgr.role}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>

            <button
              style={{
                width: "100%",
                background: "linear-gradient(90deg, #f97316, #ea580c)",
                color: "white",
                border: "none",
                borderRadius: 10,
                padding: "14px",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 4px 12px rgba(234, 88, 12, 0.2)"
              }}
            >
              <Download size={18} />
              DOWNLOAD PDF
            </button>
          </div>
        </div>
        </div>
        </div>
      )}
    </div>
  );
}

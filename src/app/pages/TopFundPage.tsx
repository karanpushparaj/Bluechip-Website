import { useState } from "react";
import { Link } from "react-router";
import { ChevronRight, Search, ChevronDown, ChevronLeft, Download } from "lucide-react";

const tableData = [
  { name: "Nippon India Taiwan Equity Fund - Reg - Growth", aum: "599.16", w1: "7.99", m1: "38.93", m3: "73.98", m6: "104.98", y1: "230.18", y3: "65.13", y5: "--", si: "32.72" },
  { name: "SBI Silver ETF Fund Of Fund - Reg - Growth", aum: "3623.01", w1: "-0.10", m1: "6.51", m3: "-13.52", m6: "64.54", y1: "150.21", y3: "--", y5: "--", si: "67.75" },
  { name: "Zerodha Silver ETF", aum: "1152.55", w1: "-1.62", m1: "5.17", m3: "-14.87", m6: "62.94", y1: "149.90", y3: "--", y5: "--", si: "119.19" },
  { name: "Tata Silver Exchange Traded Fund", aum: "5197.10", w1: "-1.60", m1: "5.18", m3: "-14.90", m6: "62.80", y1: "148.99", y3: "--", y5: "--", si: "66.55" },
  { name: "UTI Silver Exchange Traded Fund", aum: "1328.16", w1: "-1.62", m1: "5.23", m3: "-14.11", m6: "63.26", y1: "148.95", y3: "44.04", y5: "--", si: "44.66" },
  { name: "ICICI Prudential Silver ETF", aum: "14511.43", w1: "-1.63", m1: "5.28", m3: "-15.01", m6: "63.10", y1: "148.67", y3: "45.02", y5: "--", si: "34.41" },
  { name: "DSP Silver ETF", aum: "1631.16", w1: "-1.63", m1: "5.29", m3: "-15.03", m6: "62.92", y1: "148.40", y3: "44.87", y5: "--", si: "46.25" },
  { name: "Aditya Birla Sun Life Silver ETF", aum: "2853.69", w1: "-1.62", m1: "5.26", m3: "-14.93", m6: "62.96", y1: "148.37", y3: "43.73", y5: "--", si: "36.52" },
  { name: "Kotak Silver ETF", aum: "3319.12", w1: "-1.62", m1: "5.28", m3: "-15.03", m6: "62.90", y1: "148.06", y3: "44.89", y5: "--", si: "44.32" },
  { name: "Kotak Silver ETF Fund of Fund - Reg - Growth", aum: "891.43", w1: "0.07", m1: "6.89", m3: "-15.84", m6: "64.29", y1: "147.85", y3: "44.09", y5: "--", si: "45.21" },
];

export function TopFundPage() {
  const [option, setOption] = useState("growth");
  const [selectedAMC, setSelectedAMC] = useState("");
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
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>TOP FUND</span>
        </div>
      </div>

      {/* ── Page Header ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-8">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
          Top Fund
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>
          Compare and analyze the best performing mutual fund schemes across categories.
        </p>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        {/* ── Filters Card ── */}
        <div 
          className="rounded-2xl p-8 mb-8"
          style={{ 
            background: "white", 
            border: "1px solid rgba(194,198,214,0.2)", 
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)" 
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Category */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Category</label>
              <div className="relative">
                <select 
                  className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}
                >
                  <option>All</option>
                  <option>Debt</option>
                  <option>Equity</option>
                  <option>Hybrid</option>
                  <option>Other</option>
                  <option>Solution Oriented</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
            {/* Sub-Category */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Sub-Category</label>
              <div className="relative">
                <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}>
                  <option>All</option>
                  <option>ELSS</option>
                  <option>Flexi Cap</option>
                  <option>Large Cap</option>
                  <option>Mid Cap</option>
                  <option>Small Cap</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
            {/* Type */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Type</label>
              <div className="relative">
                <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}>
                  <option>All</option>
                  <option>Open Ended</option>
                  <option>Close Ended</option>
                  <option>Interval</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Mutual Fund Name */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Mutual Fund Name</label>
              <div className="relative">
                <select 
                  value={selectedAMC}
                  onChange={(e) => setSelectedAMC(e.target.value)}
                  className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" 
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}
                >
                  <option value="">Select Mutual Fund</option>
                  <option value="Nippon India Mutual Fund">Nippon India Mutual Fund</option>
                  <option value="SBI Mutual Fund">SBI Mutual Fund</option>
                  <option value="Tata Mutual Fund">Tata Mutual Fund</option>
                  <option value="UTI Mutual Fund">UTI Mutual Fund</option>
                  <option value="ICICI Prudential Mutual Fund">ICICI Prudential Mutual Fund</option>
                  <option value="DSP Mutual Fund">DSP Mutual Fund</option>
                  <option value="Aditya Birla Sun Life Mutual Fund">Aditya Birla Sun Life Mutual Fund</option>
                  <option value="Kotak Mutual Fund">Kotak Mutual Fund</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
            {/* Option */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Option</label>
              <div className="flex items-center gap-8 py-2">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="option" checked={option === "growth"} onChange={() => setOption("growth")} className="sr-only" />
                    <div className={`w-4 h-4 rounded-full border-2 transition-all ${option === "growth" ? "border-[#105cab]" : "border-[#cbd5e1] group-hover:border-[#94a3b8]"}`} />
                    {option === "growth" && <div className="absolute w-2 h-2 rounded-full bg-[#105cab]" />}
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: option === "growth" ? "#0f172a" : "#64748b", fontWeight: option === "growth" ? 500 : 400 }}>Growth</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="relative flex items-center justify-center">
                    <input type="radio" name="option" checked={option === "dividend"} onChange={() => setOption("dividend")} className="sr-only" />
                    <div className={`w-4 h-4 rounded-full border-2 transition-all ${option === "dividend" ? "border-[#105cab]" : "border-[#cbd5e1] group-hover:border-[#94a3b8]"}`} />
                    {option === "dividend" && <div className="absolute w-2 h-2 rounded-full bg-[#105cab]" />}
                  </div>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: option === "dividend" ? "#0f172a" : "#64748b", fontWeight: option === "dividend" ? 500 : 400 }}>Dividend</span>
                </label>
              </div>
            </div>
            {/* Period */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Period</label>
              <div className="relative">
                <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}>
                  <option>Last 12 Months</option>
                  <option>1W</option>
                  <option>1M</option>
                  <option>3M</option>
                  <option>6M</option>
                  <option>3Y</option>
                  <option>5Y</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Rank */}
            <div>
              <label className="block mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 500, color: "#334155" }}>Rank</label>
              <div className="relative">
                <select className="w-full bg-white border border-[#e2e8f0] rounded-lg px-4 py-2.5 outline-none appearance-none" style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#0f172a" }}>
                  <option>All</option>
                  <option>Top 5</option>
                  <option>Top 10</option>
                  <option>Top 15</option>
                  <option>Top 20</option>
                  <option>Top 25</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#64748b]" />
              </div>
            </div>
            {/* Buttons */}
            <div className="md:col-span-2 flex items-end justify-end gap-3">
              <button
                onClick={() => setShowResults(true)}
                className="px-8 py-3 rounded-xl text-white transition-all hover:opacity-90 active:scale-[0.98]"
                style={{ 
                  background: "linear-gradient(90deg, #105cab, #3b82f6)",
                  border: "none", 
                  cursor: "pointer", 
                  fontFamily: "Plus Jakarta Sans, sans-serif", 
                  fontSize: 14, 
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(16,92,171,0.2)"
                }}
              >
                Apply Filters
              </button>
              <button
                onClick={() => setShowResults(false)}
                className="px-8 py-3 rounded-xl transition-all hover:bg-gray-50 active:scale-[0.98]"
                style={{ 
                  background: "transparent", 
                  border: "1px solid #e2e8f0", 
                  cursor: "pointer", 
                  fontFamily: "Plus Jakarta Sans, sans-serif", 
                  fontSize: 14, 
                  fontWeight: 600, 
                  color: "#64748b" 
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        {showResults && (
          <>
            {/* ── Summary Text ── */}
            <div className="flex items-center justify-between mb-6 animate-fade-in">
              <p className="m-0" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>
                Results for: <span className="text-[#105cab]">Last 12 Months</span>
              </p>
              <div className="flex items-center gap-2 text-[#64748b]">
                 <Download size={16} />
                 <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 500 }}>Download CSV</span>
              </div>
            </div>

            {/* ── Table ── */}
            <div className="bg-white rounded-2xl shadow-sm border border-[#e2e8f0] overflow-hidden animate-fade-in">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse" style={{ minWidth: 1000 }}>
                  <thead>
                    <tr style={{ background: "#105cab" }}>
                      <th rowSpan={2} className="text-left px-6 py-4 border-r border-white/10" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "white", letterSpacing: "0.5px" }}>SCHEME NAME</th>
                      <th rowSpan={2} className="text-right px-6 py-4 border-r border-white/10" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "white", letterSpacing: "0.5px" }}>AUM (₹ CR)</th>
                      <th colSpan={8} className="text-center px-4 py-2 border-b border-white/10" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "white", letterSpacing: "0.5px" }}>RETURN (%)</th>
                    </tr>
                    <tr style={{ background: "#105cab" }}>
                      {["1W", "1M", "3M", "6M", "1Y", "3Y", "5Y", "SI"].map((h) => (
                        <th key={h} className="text-center px-2 py-3 border-r border-white/10 last:border-r-0" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 700, color: "white" }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, idx) => (
                      <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }} className="hover:bg-blue-50/30 transition-colors">
                        <td className="px-6 py-4 border-r border-[#f1f5f9]">
                          <a href="#" className="no-underline hover:text-blue-700 transition-colors" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#105cab", fontWeight: 600 }}>{row.name}</a>
                        </td>
                        <td className="px-6 py-4 text-right border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#334155", fontWeight: 500 }}>{row.aum}</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.w1) < 0 ? "#ef4444" : "#059669" }}>{row.w1}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.m1) < 0 ? "#ef4444" : "#059669" }}>{row.m1}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.m3) < 0 ? "#ef4444" : "#059669" }}>{row.m3}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.m6) < 0 ? "#ef4444" : "#059669" }}>{row.m6}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.y1) < 0 ? "#ef4444" : "#059669" }}>{row.y1}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: row.y3 === "--" ? "#94a3b8" : parseFloat(row.y3) < 0 ? "#ef4444" : "#059669" }}>{row.y3}%</td>
                        <td className="px-2 py-4 text-center border-r border-[#f1f5f9]" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: row.y5 === "--" ? "#94a3b8" : parseFloat(row.y5) < 0 ? "#ef4444" : "#059669" }}>{row.y5}%</td>
                        <td className="px-2 py-4 text-center" style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 600, color: parseFloat(row.si) < 0 ? "#ef4444" : "#059669" }}>{row.si}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* ── Pagination ── */}
              <div className="px-4 py-4 border-t border-[#e2e8f0] flex flex-col md:flex-row items-center justify-between gap-4 bg-[#f8fafc]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 text-xs font-bold text-[#105cab] hover:bg-blue-50 rounded">First</button>
                    <button className="px-2 py-1 text-xs font-bold text-[#105cab] hover:bg-blue-50 rounded">Previous</button>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} className={`w-8 h-8 flex items-center justify-center rounded text-xs font-bold transition-colors ${n === 1 ? "bg-[#105cab] text-white" : "text-[#475569] hover:bg-gray-200"}`}>
                        {n}
                      </button>
                    ))}
                    <span className="px-2 text-[#94a3b8]">...</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-2 py-1 text-xs font-bold text-[#105cab] hover:bg-blue-50 rounded">Next</button>
                    <button className="px-2 py-1 text-xs font-bold text-[#105cab] hover:bg-blue-50 rounded">Last</button>
                  </div>
                </div>
                <div style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#475569" }}>
                  Page 1 of 186 ( 1860 records)
                </div>
              </div>
            </div>

            {/* ── Legal Note ── */}
            <p className="mt-4 animate-fade-in" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", fontStyle: "italic" }}>
              Note: Returns less than or equal to 1 year are absolute return and returns more than 1 year are compound annualized.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

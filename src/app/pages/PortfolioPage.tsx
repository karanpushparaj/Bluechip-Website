import React from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Download, ChevronDown, TrendingUp, ChevronRight } from "lucide-react";
import { Link } from "react-router";

const assetAllocationData = [
  { name: "Corporate", value: 72.4, color: "#1e40af" },
  { name: "G-Sec", value: 17.0, color: "#6366f1" },
  { name: "Cash", value: 5.4, color: "#94a3b8" },
  { name: "Others", value: 5.2, color: "#e2e8f0" },
];

const maturityData = [
  { period: "1-3Y", value: 35 },
  { period: "3-5Y", value: 65 },
  { period: "5-7Y", value: 80 },
  { period: "7-10Y", value: 55 },
  { period: "10Y+", value: 40 },
];

const topHoldings = [
  { name: "Government of India (SOV)", type: "G-Sec", allocation: "14.2%" },
  { name: "HDFC Bank Ltd.", type: "Corporate Debt", allocation: "8.4%" },
  { name: "NABARD", type: "PSU Bond", allocation: "7.1%" },
  { name: "Reliance Industries", type: "Corporate Debt", allocation: "6.8%" },
  { name: "REC Limited", type: "Corporate Debt", allocation: "9.2%" },
];

const sectorAllocation = [
  { name: "Financial Services", value: 48, color: "#1e40af" },
  { name: "Sovereign", value: 28, color: "#3b82f6" },
  { name: "Infrastructure", value: 18, color: "#60a5fa" },
  { name: "Energy", value: 18, color: "#93c5fd" },
];

const CATEGORIES = ["Equity", "Debt", "Hybrid", "Solution Oriented", "Other"];
const SUB_CATEGORIES = ["Large Cap", "Mid Cap", "Small Cap", "Flexi Cap", "ELSS", "Dynamic Bond", "Liquid", "Corporate Bond", "Money Market"];
const TYPES = ["Open Ended", "Close Ended", "Interval"];
const AMCS = ["360 ONE Mutual Fund", "Abakkus Mutual Fund", "Axis Mutual Fund", "Nippon India Mutual Fund", "SBI Mutual Fund", "Tata Mutual Fund", "UTI Mutual Fund", "ICICI Prudential Mutual Fund"];
const SCHEMES = ["Growth-Plan", "Dividend-Plan", "Direct Plan - Growth", "Regular Plan - Growth", "Direct Plan - IDCW", "Regular Plan - IDCW"];

export function PortfolioPage() {
  const [showResults, setShowResults] = React.useState(false);
  const [selectedCategory, setSelectedCategory] = React.useState("Debt");
  const [selectedSubCategory, setSelectedSubCategory] = React.useState("Dynamic Bond");
  const [selectedType, setSelectedType] = React.useState("Open Ended");
  const [selectedAMC, setSelectedAMC] = React.useState("360 ONE Mutual Fund");
  const [selectedScheme, setSelectedScheme] = React.useState("Growth-Plan");

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>PORTFOLIO</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "#0f172a", marginBottom: 6 }}>
          Portfolio Performance
        </h1>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>
          Detailed breakdown of your mutual/debt fund holdings and market exposure.
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-6">
        <div
          className="rounded-xl p-4"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 items-center gap-4">
            {[
              { label: "Category", options: CATEGORIES, value: selectedCategory, setter: setSelectedCategory },
              { label: "Sub-Category", options: SUB_CATEGORIES, value: selectedSubCategory, setter: setSelectedSubCategory },
              { label: "Type", options: TYPES, value: selectedType, setter: setSelectedType },
              { label: "Mutual Fund Name", options: AMCS, value: selectedAMC, setter: setSelectedAMC },
              { label: "Scheme", options: SCHEMES, value: selectedScheme, setter: setSelectedScheme }
            ].map((f) => (
              <div key={f.label} className="flex-1">
                <label style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#94a3b8", display: "block", marginBottom: 4, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {f.label}
                </label>
                <div className="relative">
                  <select
                    value={f.value}
                    onChange={(e) => f.setter(e.target.value)}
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
                    {f.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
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
              Get Portfolio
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
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-6">
        <div
          className="rounded-xl p-5 md:p-6"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left w-full lg:w-auto">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "linear-gradient(135deg, #1e40af, #3b82f6)" }}
              >
                <TrendingUp size={20} color="white" />
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                  <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 17, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                    360 ONE Dynamic Bond Fund
                  </h3>
                  <span
                    className="px-2 py-0.5 rounded-full"
                    style={{ background: "#dcfce7", fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, color: "#15803d" }}
                  >
                    DIRECT
                  </span>
                </div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", margin: 0 }}>
                  ISIN: IN18041M1033 • GROWTH OPTION • REGULAR
                </p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#22c55e", fontWeight: 500, marginTop: 2 }}>+1.24%</p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 text-center sm:text-right w-full lg:w-auto">
              <div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", marginBottom: 4 }}>CURRENT NAV</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 700, color: "#0f172a" }}>₹42.84</p>
              </div>
              <div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", marginBottom: 4 }}>AUM</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 700, color: "#0f172a" }}>₹2,410 Cr</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", marginBottom: 4 }}>RETURNS (3Y)</p>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, fontWeight: 800, color: "#0f172a" }}>7.82%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Left Column */}
          <div className="flex flex-col gap-6">
            {/* Top Holdings */}
            <div
              className="rounded-xl"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", overflow: "hidden" }}
            >
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", margin: 0 }}>Top Holdings</h3>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", margin: 0 }}>Consolidated view across major search</p>
                </div>
                <button
                  className="flex items-center gap-1 group"
                  style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#105cab" }}
                >
                  VIEW ALL <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
              <div className="overflow-x-auto">
                <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Inter, sans-serif", minWidth: 500 }}>
                  <thead>
                    <tr style={{ background: "#f8fafc" }}>
                      {["COMPANY NAME", "ASSET TYPE", "ALLOCATION"].map((h) => (
                        <th key={h} style={{ padding: "10px 20px", textAlign: "left", fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: 0.5 }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topHoldings.map((h, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 20px", fontSize: 13, color: "#0f172a" }}>{h.name}</td>
                        <td style={{ padding: "12px 20px", fontSize: 13, color: "#64748b" }}>{h.type}</td>
                        <td style={{ padding: "12px 20px" }}>
                          <div className="flex items-center gap-2">
                            <span style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{h.allocation}</span>
                            <TrendingUp size={12} color="#059669" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Sector Allocation + Asset Allocation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className="rounded-xl p-5"
                style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
              >
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Top Sector Allocation</h3>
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

              <div
                className="rounded-xl p-5"
                style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
              >
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Asset Allocation</h3>
                <div className="flex flex-col items-center">
                  <div style={{ height: 180, width: "100%", position: "relative" }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart id="asset-allocation-chart">
                        <Pie
                          data={assetAllocationData}
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={80}
                          dataKey="value"
                          isAnimationActive={false}
                        >
                          {assetAllocationData.map((entry, index) => (
                            <Cell key={`asset-cell-${entry.name}-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(v) => `${v}%`} contentStyle={{ fontFamily: "Inter, sans-serif", fontSize: 11 }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        textAlign: "center",
                      }}
                    >
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 8, color: "#94a3b8", margin: 0 }}>FUND INCOME</p>
                      <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 18, fontWeight: 800, color: "#0f172a", margin: 0 }}>72.4%</p>
                    </div>
                  </div>
                  <div className="flex gap-4 flex-wrap justify-center mt-2">
                    {assetAllocationData.map((item) => (
                      <div key={item.name} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ background: item.color }} />
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b" }}>{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Credit Rating + Instrument Breakup */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div
                className="rounded-xl p-5"
                style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
              >
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Credit Rating</h3>
                {[
                  { rating: "AAA / SOV / A1+", pct: "82.4%", color: "#105cab" },
                  { rating: "AA+ / AA / AA-", pct: "14.2%", color: "#3b82f6" },
                  { rating: "A & Below", pct: "3.4%", color: "#94a3b8" },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{r.rating}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: r.color }}>{r.pct}</span>
                  </div>
                ))}
              </div>

              <div
                className="rounded-xl p-5"
                style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
              >
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Instrument Breakup</h3>
                {[
                  { name: "Debentures", pct: "48.2%" },
                  { name: "Treasury Bills", pct: "24.5%" },
                  { name: "Commercial Paper", pct: "27.3%" },
                ].map((r, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{r.name}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>{r.pct}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Portfolio Stats */}
            <div
              className="rounded-xl p-5"
              style={{ background: "#0f172a", border: "none" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "white", marginBottom: 16 }}>Portfolio Stats</h3>
              {[
                { label: "Avg. Maturity", value: "4.24 Years" },
                { label: "Modified Duration", value: "3.18 Years" },
                { label: "Macaulay Duration", value: "3.32 Years" },
                { label: "Expense Ratio", value: "0.35%" },
              ].map((s, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-slate-700 last:border-0">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>{s.label}</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: "white" }}>{s.value}</span>
                </div>
              ))}
              <button
                style={{
                  width: "100%",
                  marginTop: 16,
                  background: "linear-gradient(90deg, #f97316, #ea580c)",
                  color: "white",
                  border: "none",
                  borderRadius: 8,
                  padding: "11px",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <Download size={14} />
                DOWNLOAD FACTSHEET
              </button>
            </div>

            {/* Maturity Profile */}
            <div
              className="rounded-xl p-5"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Maturity Profile</h3>
              <div style={{ height: 160 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={maturityData} barSize={24} id="maturity-profile-chart">
                    <XAxis dataKey="period" tick={{ fontFamily: "Inter, sans-serif", fontSize: 10, fill: "#94a3b8" }} />
                    <YAxis tick={{ fontFamily: "Inter, sans-serif", fontSize: 10, fill: "#94a3b8" }} />
                    <Tooltip contentStyle={{ fontFamily: "Inter, sans-serif", fontSize: 11 }} />
                    <Bar dataKey="value" fill="#1e40af" radius={[4, 4, 0, 0]} isAnimationActive={false}>
                      {maturityData.map((entry) => (
                        <Cell key={`maturity-bar-${entry.period}`} fill="#1e40af" />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Investment Style */}
            <div
              className="rounded-xl p-5"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a", marginBottom: 16 }}>Investment Style</h3>
              {/* Grid style matrix */}
              <div className="mb-4">
                <div className="grid grid-cols-3 gap-1">
                  {["HIGH", "", "", "MED", "", "", "LOW", "", ""].map((label, i) => {
                    const isActive = i === 7;
                    return (
                      <div
                        key={i}
                        className="h-10 rounded flex items-center justify-center"
                        style={{
                          background: isActive ? "#105cab" : "#f1f5f9",
                          border: isActive ? "2px solid #105cab" : "1px solid #e2e8f0",
                        }}
                      >
                        {i % 3 === 0 && (
                          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 9, color: isActive ? "white" : "#94a3b8", fontWeight: 600, marginRight: 40 }}>
                            {label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between mt-1">
                  {["LOW", "MID", "HIGH"].map((l) => (
                    <span key={l} style={{ fontFamily: "Inter, sans-serif", fontSize: 9, color: "#94a3b8", fontWeight: 600 }}>{l}</span>
                  ))}
                </div>
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b", textAlign: "center" }}>
                Moderate Interest Rate & Low Credit Risk Profile
              </p>
            </div>
          </div>
        </div>
        </div>
        </div>
      )}
    </div>
  );
}
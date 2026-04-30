import { useState, useId } from "react";
import { TrendingUp, TrendingDown, Download, ChevronDown } from "lucide-react";
import svgPaths from "../../imports/Home-2/svg-dv1glotrjh";

const marketCards = [
  {
    label: "NIFTY 50",
    date: "As On 16-MAR-2026",
    price: "23,454.05",
    change: "▲ 102.30 (0.44%)",
    positive: true,
    // SVG path data for a rising mini chart
    linePath: "M0 90 C20 85, 40 75, 60 65 C80 55, 100 50, 130 42 C160 34, 200 28, 240 20 C270 14, 300 8, 325 4",
    fillPath: "M0 90 C20 85, 40 75, 60 65 C80 55, 100 50, 130 42 C160 34, 200 28, 240 20 C270 14, 300 8, 325 4 L325 110 L0 110 Z",
  },
  {
    label: "SENSEX",
    date: "As On 16-MAR-2026",
    price: "77,301.40",
    change: "▲ 338.15 (0.44%)",
    positive: true,
    linePath: "M0 88 C25 80, 50 72, 80 62 C110 52, 140 46, 175 38 C210 30, 255 22, 290 14 C305 10, 315 7, 325 5",
    fillPath: "M0 88 C25 80, 50 72, 80 62 C110 52, 140 46, 175 38 C210 30, 255 22, 290 14 C305 10, 315 7, 325 5 L325 110 L0 110 Z",
  },
];

const gainers = [
  { company: "Reliance Industries", ticker: "RELIANCE", ltp: "2,945.60", prev: "2,870.15", change: "+75.45", pct: "2.63%", vol: "4.2M", positive: true },
  { company: "HDFC Bank Ltd", ticker: "HDFCBANK", ltp: "1,452.30", prev: "1,421.40", change: "+30.90", pct: "2.17%", vol: "12.8M", positive: true },
  { company: "Infosys Ltd", ticker: "INFY", ltp: "1,610.15", prev: "1,582.40", change: "+27.75", pct: "1.75%", vol: "3.1M", positive: true },
  { company: "ICICI Bank", ticker: "ICICIBANK", ltp: "1,085.90", prev: "1,070.20", change: "+15.70", pct: "1.47%", vol: "8.4M", positive: true },
  { company: "TCS Ltd", ticker: "TCS", ltp: "4,120.45", prev: "4,075.10", change: "+45.35", pct: "1.11%", vol: "1.9M", positive: true },
  { company: "Larsen & Toubro", ticker: "LT", ltp: "3,680.10", prev: "3,644.30", change: "+35.80", pct: "0.98%", vol: "2.2M", positive: true },
];

const losers = [
  { company: "Wipro Ltd", ticker: "WIPRO", ltp: "462.30", prev: "482.50", change: "-20.20", pct: "-4.19%", vol: "9.1M", positive: false },
  { company: "Tech Mahindra", ticker: "TECHM", ltp: "1,238.50", prev: "1,278.90", change: "-40.40", pct: "-3.16%", vol: "5.2M", positive: false },
  { company: "Bajaj Auto", ticker: "BAJAJ-AUTO", ltp: "9,102.40", prev: "9,380.20", change: "-277.80", pct: "-2.96%", vol: "0.8M", positive: false },
];

const keyIndices = [
  { name: "Bank Nifty", value: "49,980.45", change: "+312.10 (0.64%)", positive: true },
  { name: "Nifty IT", value: "34,512.90", change: "-136.10 (0.39%)", positive: false },
  { name: "Nifty Next 50", value: "67,112.25", change: "+156.40 (0.23%)", positive: true },
  { name: "Nifty Midcap 100", value: "52,341.80", change: "+89.20 (0.17%)", positive: true },
];

const topByVolume = [
  { company: "Eternal", ltp: "222.04", change: "2.95%", positive: true },
  { company: "HDFC Bank", ltp: "940.60", change: "2.89%", positive: true },
  { company: "ITC", ltp: "328.25", change: "2.26%", positive: true },
];

type Tab = "summary" | "priceAnalysis" | "volumeAnalysis" | "indexAnalysis";
type SubTab = "gainers" | "losers";

/* ─────────── High Fidelity Chart Component ─────────── */
function PremiumMarketChart({ label, positive }: { label: string; positive: boolean }) {
  const gradId = useId();
  const [hoverData, setHoverData] = useState<{ x: number; y: number; value: string } | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate representative value
    const width = rect.width;
    const percent = x / width;
    const baseValue = label === "SENSEX" ? 77200 : 23300;
    const range = label === "SENSEX" ? 500 : 250;
    const val = (baseValue + percent * range).toLocaleString(undefined, { minimumFractionDigits: 2 });
    
    setHoverData({ x, y, value: val });
  };

  return (
    <div className="relative w-full ml-10 bg-[#f8fafc] rounded-[12px] border border-[#f1f5f9] group cursor-crosshair" style={{ height: 160, width: 'calc(100% - 40px)' }}>
      {/* Static Grid & Axis Labels */}
      <div className="absolute inset-0 flex flex-col justify-between py-4 pointer-events-none">
        {(label === "SENSEX" 
          ? ["77,500", "77,400", "77,300", "77,200", "77,100"] 
          : ["23,500", "23,450", "23,400", "23,350", "23,300"]
        ).map((v, i) => (
          <div key={v} className="relative w-full border-t border-[#e2e8f0]/40 flex items-center">
            <span className="absolute left-[-45px] text-[9px] text-[#94a3b8] font-medium font-sans">{v}</span>
          </div>
        ))}
      </div>

      {/* X-axis static labels */}
      <div className="absolute bottom-1 left-0 right-0 flex justify-between px-4 pointer-events-none">
        {["09:15", "10:30", "12:00", "13:30", "15:30"].map((t) => (
          <span key={t} className="text-[9px] text-[#94a3b8] font-medium font-sans">{t}</span>
        ))}
      </div>

      {/* Chart area */}
      <div className="absolute inset-0 px-4 py-4">
        <div 
          className="relative w-full h-full"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverData(null)}
        >
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 491 182" preserveAspectRatio="none" fill="none" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id={gradId} x1="1" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D0DFFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#BBFFD4" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <path d={svgPaths.p2716bd00} fill={`url(#${gradId})`} className="animate-fade-area" />
            <path d={svgPaths.p31f45400} stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-draw" />
          </svg>

          {/* Milestone Dots */}
          <div className="absolute inset-0 pointer-events-none">
            {[
              [0.34, 181.2], [65.6, 147.2], [104.2, 142.7], [186.7, 98.5], [267.3, 80.4], [310.8, 53.2], [490.1, 4.8]
            ].map(([cx, cy], i) => (
              <div 
                key={i} 
                className="absolute flex items-center justify-center animate-pop"
                style={{ 
                  left: `${(cx / 491) * 100}%`, 
                  top: `${(cy / 182) * 100}%`,
                  transform: "translate(-50%, -50%)",
                  animationDelay: `${0.8 + i * 0.15}s`
                }}
              >
                <div className="absolute w-[18px] h-[18px] rounded-full bg-[#22C55E]/15" />
                <div className="w-[8px] h-[8px] rounded-full bg-[#22C55E] border-2 border-white shadow-sm" />
              </div>
            ))}
          </div>

          {/* Hover Indicators - Full Crosshair (X and Y lines) */}
          {hoverData && (
            <>
              {/* Vertical Line (To Bottom Side) */}
              <div 
                className="absolute border-l-2 border-dashed border-[#105CAB] pointer-events-none" 
                style={{ 
                  left: hoverData.x, 
                  top: hoverData.y, 
                  bottom: 0,
                  zIndex: 20 
                }}
              />
              {/* Horizontal Line (To Left Side) */}
              <div 
                className="absolute border-t-2 border-dashed border-[#105CAB] pointer-events-none" 
                style={{ 
                  left: 0, 
                  width: hoverData.x, 
                  top: hoverData.y,
                  zIndex: 20 
                }}
              />
              {/* Y-Axis Value Badge (Left) */}
              <div 
                className="absolute left-[-50px] bg-[#105CAB] text-white text-[9px] px-1 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
                style={{ top: hoverData.y - 8 }}
              >
                {hoverData.value}
              </div>
              {/* X-Axis Value Badge (Bottom) */}
              {(() => {
                const totalMinutes = 375;
                const currentMinutes = (hoverData.x / 325) * totalMinutes; // Adjusted for card width
                const h = Math.floor(9 + (currentMinutes + 15) / 60);
                const m = Math.floor((currentMinutes + 15) % 60);
                const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
                return (
                  <div 
                    className="absolute bottom-[-22px] bg-[#105CAB] text-white text-[9px] px-1 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
                    style={{ left: hoverData.x - 18 }}
                  >
                    {timeStr}
                  </div>
                );
              })()}
              {/* Tracking Dot - High fidelity circle */}
              <div 
                className="absolute w-4 h-4 rounded-full bg-[#105CAB] border-2 border-white shadow-lg pointer-events-none flex items-center justify-center"
                style={{ left: hoverData.x - 8, top: hoverData.y - 8, zIndex: 40 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white opacity-40" />
              </div>
              <div 
                className="absolute bg-[#1e293b] text-white px-3 py-1.5 rounded-lg text-[10px] font-bold pointer-events-none shadow-xl whitespace-nowrap"
                style={{ left: hoverData.x + 12, top: Math.max(0, hoverData.y - 40), zIndex: 30 }}
              >
                {label}: {hoverData.value}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function EquityPage() {
  const [activeTab, setActiveTab] = useState<Tab>("summary");
  const [activeSubTab, setActiveSubTab] = useState<SubTab>("gainers");
  const [currentPage, setCurrentPage] = useState(1);

  const tabs: { key: Tab; label: string }[] = [
    { key: "summary", label: "Equity summary" },
    { key: "priceAnalysis", label: "Price Analysis" },
    { key: "volumeAnalysis", label: "Volume Analysis" },
    { key: "indexAnalysis", label: "Index Analysis" },
  ];

  const tableData = activeSubTab === "gainers" ? gainers : losers;

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>EQUITY</span>
          <span style={{ color: "#94a3b8" }}>›</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#94a3b8" }}>
            {activeTab === "summary" ? "EQUITY SUMMARY" : activeTab === "priceAnalysis" ? "PRICE ANALYSIS" : activeTab === "volumeAnalysis" ? "VOLUME ANALYSIS" : "INDEX ANALYSIS"}
          </span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>
          Equity
        </h1>
      </div>

      {/* Tabs */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-6 overflow-x-auto whitespace-nowrap">
        <div className="flex items-center gap-1 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              style={{
                padding: "10px 20px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: activeTab === tab.key ? "#1e40af" : "#64748b",
                borderBottom: activeTab === tab.key ? "2px solid #1e40af" : "2px solid transparent",
                marginBottom: -1,
                transition: "all 0.15s",
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "summary" && (
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
          {/* Market Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {marketCards.map((card) => (
              <div
                key={card.label}
                className="rounded-xl"
                style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", overflow: "hidden" }}
              >
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>{card.label}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8" }}>{card.date}</p>
                    </div>
                    <div className="text-right">
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 22, fontWeight: 700, color: "#0f172a" }}>{card.price}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: card.positive ? "#059669" : "#ef4444", fontWeight: 500 }}>{card.change}</p>
                    </div>
                  </div>
                  {/* High Fidelity Market Chart */}
                  <PremiumMarketChart label={card.label} positive={card.positive} />
                </div>
                <div className="p-4 border-t border-gray-100">
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>Other Key Indices</p>
                  {keyIndices.map((idx) => (
                    <div key={idx.name} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{idx.name}</span>
                      <div className="text-right">
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a" }}>{idx.value}</p>
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: idx.positive ? "#059669" : "#ef4444" }}>{idx.change}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Gainers / Losers */}
            <div
              className="col-span-1 rounded-xl"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", overflow: "hidden" }}
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div className="flex gap-1">
                  {(["gainers", "losers"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveSubTab(t)}
                      style={{
                        padding: "5px 12px",
                        borderRadius: 6,
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "Inter, sans-serif",
                        fontSize: 11,
                        fontWeight: 700,
                        background: activeSubTab === t ? "#1e40af" : "#f1f5f9",
                        color: activeSubTab === t ? "white" : "#64748b",
                      }}
                    >
                      {t === "gainers" ? "Gainers" : "Losers"}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8" }}>NSE</span>
                  <ChevronDown size={12} color="#94a3b8" />
                </div>
              </div>
              <div className="p-3">
                <div className="grid grid-cols-3 gap-2 mb-2 px-1">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>COMPANY</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>LTP</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>CHG%</span>
                </div>
                {(activeSubTab === "gainers" ? gainers.slice(0, 3) : losers).map((row, i) => (
                  <div key={i} className="grid grid-cols-3 gap-2 py-2 border-b border-gray-50 last:border-0 px-1">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{row.company}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#0f172a", textAlign: "right" }}>{row.ltp}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444", textAlign: "right" }}>{row.pct}</span>
                  </div>
                ))}
                <button style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 11, color: "#105cab", fontWeight: 600, marginTop: 8, width: "100%", textAlign: "center" }}>
                  {activeSubTab === "gainers" ? "MORE GAINERS" : "MORE LOSERS"}
                </button>
              </div>
            </div>

            {/* Volume */}
            <div
              className="col-span-1 rounded-xl"
              style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", overflow: "hidden" }}
            >
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, fontWeight: 700, color: "#0f172a" }}>Volume | Value</span>
                <div className="flex items-center gap-1">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8" }}>NSE</span>
                  <ChevronDown size={12} color="#94a3b8" />
                </div>
              </div>
              <div className="p-3">
                <div className="grid grid-cols-3 gap-2 mb-2 px-1">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600 }}>COMPANY</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>LTP</span>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 600, textAlign: "right" }}>CHG%</span>
                </div>
                {topByVolume.map((row, i) => (
                  <div key={i} className="grid grid-cols-3 gap-2 py-2 border-b border-gray-50 last:border-0 px-1">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#334155" }}>{row.company}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#0f172a", textAlign: "right" }}>{row.ltp}</span>
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444", textAlign: "right" }}>{row.change}</span>
                  </div>
                ))}
                <button style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 11, color: "#105cab", fontWeight: 600, marginTop: 8, width: "100%", textAlign: "center" }}>
                  MORE BY VOLUME
                </button>
              </div>
            </div>

            {/* Smart Quotes */}
            <div
              className="col-span-1 rounded-xl p-5"
              style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #1e40af 100%)" }}
            >
              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 17, fontWeight: 700, color: "white", marginBottom: 20 }}>
                Smart Quotes
              </h3>
              <div className="flex flex-col gap-3">
                <input
                  placeholder="Enter Company Name"
                  style={{
                    padding: "10px 14px",
                    borderRadius: 8,
                    border: "none",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    background: "rgba(255,255,255,0.95)",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                  }}
                />
                <div className="relative">
                  <select
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      borderRadius: 8,
                      border: "none",
                      fontFamily: "Inter, sans-serif",
                      fontSize: 13,
                      background: "rgba(255,255,255,0.95)",
                      outline: "none",
                      appearance: "none",
                      cursor: "pointer",
                      boxSizing: "border-box",
                    }}
                  >
                    <option>Equity</option>
                    <option>Debt</option>
                    <option>Hybrid</option>
                  </select>
                  <ChevronDown size={14} color="#6b7280" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <button
                  style={{
                    background: "white",
                    color: "#1e40af",
                    border: "none",
                    borderRadius: 8,
                    padding: "12px",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: "pointer",
                    letterSpacing: 1,
                  }}
                >
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "priceAnalysis" && (
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
          {/* Filter */}
          <div className="mb-4">
            <div className="relative inline-block">
              <select
                style={{
                  padding: "8px 36px 8px 14px",
                  borderRadius: 8,
                  border: "1px solid #e2e8f0",
                  fontFamily: "Inter, sans-serif",
                  fontSize: 13,
                  color: "#0f172a",
                  background: "white",
                  appearance: "none",
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                <option>Gainers & Losers</option>
                <option>Top Gainers</option>
                <option>Top Losers</option>
              </select>
              <ChevronDown size={14} color="#6b7280" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Stats Banner */}
          <div
            className="rounded-xl p-4 md:p-6 mb-6 flex flex-col md:flex-row md:items-center gap-6 md:gap-8"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
          >
            <div className="flex flex-wrap items-center gap-6 md:gap-8">
              {[
                { label: "NIFTY 50", value: "22,345.10", change: "+0.46%" },
                { label: "SENSEX", value: "73,461.35", change: "+0.72%" },
                { label: "BANK NIFTY", value: "47,820.50", change: "+1.13%" },
              ].map((s, i) => (
                <div key={i} className={i > 0 ? "md:border-l md:border-gray-200 md:pl-8" : ""}>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", marginBottom: 2 }}>{s.label}</p>
                  <p className="font-sans text-base md:text-lg font-bold text-[#0f172a]">{s.value}</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#059669", fontWeight: 500 }}>{s.change}</p>
                </div>
              ))}
            </div>
            <div className="md:ml-auto flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ background: "#059669" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#059669" }}>LIVE MARKET</span>
            </div>
          </div>

          {/* Table */}
          <div
            className="rounded-2xl"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", overflow: "hidden" }}
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                  Gainers & Losers
                </h3>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", margin: 0 }}>
                  Real-time market movement data across various exchanges.
                </p>
              </div>
              <button
                className="flex items-center gap-1.5"
                style={{ background: "transparent", border: "none", cursor: "pointer", fontFamily: "Inter, sans-serif", fontSize: 13, color: "#105cab", fontWeight: 600 }}
              >
                <Download size={14} />
                Export
              </button>
            </div>

            <div className="p-5">
              {/* Sub-tab + filters */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  {(["gainers", "losers"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveSubTab(t)}
                      style={{
                        padding: "7px 18px",
                        borderRadius: 6,
                        border: activeSubTab === t ? "none" : "1px solid #e2e8f0",
                        cursor: "pointer",
                        fontFamily: "Inter, sans-serif",
                        fontSize: 12,
                        fontWeight: 700,
                        background: activeSubTab === t
                          ? "linear-gradient(90deg, #1e40af, #f97316)"
                          : "white",
                        color: activeSubTab === t ? "white" : "#64748b",
                      }}
                    >
                      {t === "gainers" ? "Top Gainers" : "Top Losers"}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  {[["EXCHANGE", "NSE"], ["PERIOD", "Daily"], ["INDEX", "Nifty 50"]].map(([label, val]) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8" }}>{label}</span>
                      <div className="flex items-center gap-1 cursor-pointer">
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#0f172a" }}>{val}</span>
                        <ChevronDown size={11} color="#6b7280" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Inter, sans-serif", minWidth: 600 }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid #e2e8f0" }}>
                      {["COMPANY NAME", "LAST PRICE", "PREV PRICE", "CHANGE (₹)", "CHANGE (%)", "VOLUME"].map((h) => (
                        <th key={h} style={{ padding: "10px 12px", textAlign: "left", fontSize: 10, fontWeight: 700, color: "#94a3b8", letterSpacing: 0.5 }}>
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tableData.map((row, i) => (
                      <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "14px 12px" }}>
                          <p style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", margin: 0 }}>{row.company}</p>
                          <p style={{ fontSize: 10, color: "#94a3b8", margin: 0 }}>{row.ticker}</p>
                        </td>
                        <td style={{ padding: "14px 12px", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{row.ltp}</td>
                        <td style={{ padding: "14px 12px", fontSize: 13, color: "#94a3b8" }}>{row.prev}</td>
                        <td style={{ padding: "14px 12px", fontSize: 13, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444" }}>{row.change}</td>
                        <td style={{ padding: "14px 12px" }}>
                          <div className="flex items-center gap-1">
                            {row.positive ? <TrendingUp size={13} color="#059669" /> : <TrendingDown size={13} color="#ef4444" />}
                            <span style={{ fontSize: 13, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444" }}>{row.pct}</span>
                          </div>
                        </td>
                        <td style={{ padding: "14px 12px", fontSize: 13, color: "#64748b" }}>{row.vol}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between mt-4">
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>SHOWING 1 TO 6 OF 50 ENTRIES</p>
                <div className="flex items-center gap-1">
                  <button style={{ padding: "5px 10px", border: "1px solid #e2e8f0", borderRadius: 6, background: "white", cursor: "pointer", fontSize: 13, color: "#64748b" }}>‹</button>
                  {[1, 2, 3].map((p) => (
                    <button
                      key={p}
                      onClick={() => setCurrentPage(p)}
                      style={{
                        padding: "5px 11px",
                        border: currentPage === p ? "none" : "1px solid #e2e8f0",
                        borderRadius: 6,
                        background: currentPage === p ? "#105cab" : "white",
                        color: currentPage === p ? "white" : "#64748b",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: currentPage === p ? 700 : 400,
                      }}
                    >
                      {p}
                    </button>
                  ))}
                  <button style={{ padding: "5px 10px", border: "1px solid #e2e8f0", borderRadius: 6, background: "white", cursor: "pointer", fontSize: 13, color: "#64748b" }}>›</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {(activeTab === "volumeAnalysis" || activeTab === "indexAnalysis") && (
        <div className="max-w-[1200px] mx-auto px-8 pb-12">
          <div
            className="rounded-2xl p-12 text-center"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
          >
            <TrendingUp size={48} style={{ stroke: "url(#bluechipGrad)" }} className="mx-auto mb-4" />
            <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>
              {activeTab === "volumeAnalysis" ? "Volume Analysis" : "Index Analysis"}
            </h3>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>
              Real-time {activeTab === "volumeAnalysis" ? "volume" : "index"} data coming soon. Stay tuned!
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
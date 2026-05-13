import { useState, useId } from "react";
import { Link } from "react-router";
import { TrendingUp, TrendingDown, Download, ChevronDown, ChevronRight, ChevronLeft, Plus } from "lucide-react";
import svgPaths from "../../imports/Home-2/svg-dv1glotrjh";

const marketCards = [
  {
    label: "NIFTY 50",
    date: "As On 16-MAR-2026",
    price: "23,454.05",
    change: "102.30 (0.44%)",
    positive: true,
    // SVG path data for a rising mini chart
    linePath: "M0 90 C20 85, 40 75, 60 65 C80 55, 100 50, 130 42 C160 34, 200 28, 240 20 C270 14, 300 8, 325 4",
    fillPath: "M0 90 C20 85, 40 75, 60 65 C80 55, 100 50, 130 42 C160 34, 200 28, 240 20 C270 14, 300 8, 325 4 L325 110 L0 110 Z",
  },
  {
    label: "SENSEX",
    date: "As On 16-MAR-2026",
    price: "77,301.40",
    change: "338.15 (0.44%)",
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
type SubTab = "gainers" | "losers" | "outUnderPerformers" | "onlyBuyersSellers" | "highsLows" | "advancesDeclines" | "fiveDaysUpDown";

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
  const [volumeSubTab, setVolumeSubTab] = useState<"mostActive" | "bulkDeals" | "blockDeals" | "deliveryAnalysis">("mostActive");
  const [indexSubTab, setIndexSubTab] = useState<"liveIndices" | "risingVDP" | "risingVDFall" | "priceShockers" | "volumeShockers" | "deliveryShockers">("liveIndices");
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
          <ChevronRight size={12} color="#94a3b8" />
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
                      <div className="flex items-center justify-end gap-1">
                        {card.positive ? <TrendingUp size={12} color="#059669" /> : <TrendingDown size={12} color="#ef4444" />}
                        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: card.positive ? "#059669" : "#ef4444", fontWeight: 600 }}>{card.change}</p>
                      </div>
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
                    <div className="flex items-center justify-end gap-1">
                      {row.positive ? <TrendingUp size={11} color="#059669" /> : <TrendingDown size={11} color="#ef4444" />}
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444", textAlign: "right" }}>{row.pct}</span>
                    </div>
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
                    <div className="flex items-center justify-end gap-1">
                      {row.positive ? <TrendingUp size={11} color="#059669" /> : <TrendingDown size={11} color="#ef4444" />}
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: row.positive ? "#059669" : "#ef4444", textAlign: "right" }}>{row.change}</span>
                    </div>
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
          {/* Sub-tab + filters */}
          {/* Sub-tab Dropdown Filter */}
          <div className="mb-6">
            <div className="relative inline-block">
              <select
                value={activeSubTab}
                onChange={(e) => setActiveSubTab(e.target.value as any)}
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
                <option value="gainers">Top Gainers & Losers</option>
                <option value="outUnderPerformers">Out & Under Performers</option>
                <option value="onlyBuyersSellers">Only Buyers & Sellers</option>
                <option value="highsLows">Highs & Lows</option>
                <option value="advancesDeclines">Advances & Declines</option>
                <option value="fiveDaysUpDown">5 Days Up & Down</option>
              </select>
              <ChevronDown size={14} color="#6b7280" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {activeSubTab === "gainers" || activeSubTab === "losers" ? (
            <>
              {/* Gainers & Losers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  TOP GAINERS & LOSERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* Gainers & Losers Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button
                    onClick={() => setActiveSubTab("gainers")}
                    className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all ${activeSubTab === "gainers" ? 'bg-[#1e40af] text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
                  >
                    Top Gainers
                  </button>
                  <button
                    onClick={() => setActiveSubTab("losers")}
                    className={`px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all ${activeSubTab === "losers" ? 'bg-[#1e40af] text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
                  >
                    Top Losers
                  </button>
                </div>

                <div className="text-[11px] font-bold text-slate-500">12-May-26 16:14 IST</div>

                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Period</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>Daily</option>
                        <option>Weekly</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Index</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[150px]">
                        <option>Nifty 50</option>
                        <option>Nifty Next 50</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Gainers & Losers Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Prev Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change(%)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Volume</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {tableData.map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" />
                            <div>
                              <div className="font-bold">{row.company}</div>
                              <div className="text-[10px] text-slate-400">{row.ticker}</div>
                            </div>
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold">{row.ltp}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-400">{row.prev}</td>
                          <td className={`px-5 py-3 text-[13px] text-right font-bold ${row.positive ? 'text-green-600' : 'text-red-500'}`}>{row.change}</td>
                          <td className={`px-5 py-3 text-[13px] text-right font-bold ${row.positive ? 'text-green-600' : 'text-red-500'}`}>{row.pct}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold bg-slate-50/30">{row.vol}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>

            </>
          ) : activeSubTab === "outUnderPerformers" ? (
            <>
              {/* Out & Under Performers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  OUT & UNDER PERFORMERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* Out & Under Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">Out</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">Under</button>
                </div>

                <div className="text-[11px] font-bold text-slate-500">12-May-26 16:14 IST</div>

                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Options</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[120px]">
                        <option>1 Week</option>
                        <option>1 Month</option>
                        <option>3 Months</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[200px]">
                        <option>Nifty 50</option>
                        <option>Nifty Next 50</option>
                        <option>Nifty 500</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Out & Under Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Open Last Traded Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Close Last Traded Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Gain/Loss Diff(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Gain/Loss (%)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Out Performed By (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Tata Consumer Produc", open: "1153.50", close: "1253", diff: "99.50", gain: "8.63", out: "11.35" },
                        { name: "Bajaj Auto", open: "10046", close: "10397", diff: "351", gain: "3.49", out: "6.21" },
                        { name: "Apollo Hospital Ent.", open: "7772", close: "8022.50", diff: "250.50", gain: "3.22", out: "5.94" },
                        { name: "Asian Paints", open: "2430", close: "2505.50", diff: "75.50", gain: "3.11", out: "5.83" },
                        { name: "Max Healthcare Inst", open: "1000.45", close: "1017.70", diff: "17.25", gain: "1.72", out: "4.44" },
                        { name: "ONGC", open: "289.95", close: "294.50", diff: "4.55", gain: "1.57", out: "4.29" },
                        { name: "Sun Pharma Inds.", open: "1820.80", close: "1845.70", diff: "24.90", gain: "1.37", out: "4.09" },
                        { name: "HDFC Life Insurance", open: "594.10", close: "601.80", diff: "7.70", gain: "1.30", out: "4.02" },
                        { name: "Kotak Mahindra Bank", open: "371.35", close: "376", diff: "4.65", gain: "1.25", out: "3.97" },
                        { name: "Grasim Industries", open: "2871.50", close: "2903", diff: "31.50", gain: "1.10", out: "3.82" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600 font-medium">{row.open}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600 font-medium">{row.close}</td>
                          <td className={`px-5 py-3 text-[13px] text-right font-bold ${parseFloat(row.diff) >= 0 ? 'text-green-600' : 'text-red-500'}`}>{row.diff}</td>
                          <td className={`px-5 py-3 text-[13px] text-right font-bold ${parseFloat(row.gain) >= 0 ? 'text-green-600' : 'text-red-500'}`}>{row.gain}%</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold bg-slate-50/30">{row.out}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : activeSubTab === "onlyBuyersSellers" ? (
            <>
              {/* Only Buyers & Sellers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  ONLY BUYERS & SELLERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* Buyers & Sellers Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">Buyers</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">Sellers</button>
                </div>

                <div className="text-[11px] font-bold text-slate-500">12-May-26 16:14 IST</div>

                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[200px]">
                        <option>All</option>
                        <option>Nifty 50</option>
                        <option>Nifty Bank</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Buyers & Sellers Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Bid Qty</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Prev Close(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change(%)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Volume(000's)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "ButterflyGandhimathi", qty: "12148", ltp: "708.60", prev: "620.55", chgRs: "88.05", chgPct: "14.19", vol: "4911.03" },
                        { name: "Zaggle Prepaid Ocean", qty: "528436", ltp: "282.48", prev: "252.09", chgRs: "30.39", chgPct: "12.06", vol: "5621.53" },
                        { name: "Semac Construction", qty: "245", ltp: "373.00", prev: "339.10", chgRs: "33.90", chgPct: "10.00", vol: "2.38" },
                        { name: "Central Mine Planning & Design Inst", qty: "47055", ltp: "233.33", prev: "214.10", chgRs: "19.23", chgPct: "8.98", vol: "23438.30" },
                        { name: "Jindal Drilling&Inds", qty: "26836", ltp: "571.80", prev: "530.40", chgRs: "41.40", chgPct: "7.81", vol: "17999.57" },
                        { name: "Oil India", qty: "9021", ltp: "490.95", prev: "456.00", chgRs: "34.95", chgPct: "7.66", vol: "31731.91" },
                        { name: "Algoquant Fintech", qty: "1", ltp: "62.83", prev: "58.81", chgRs: "4.02", chgPct: "6.84", vol: "5807.51" },
                        { name: "Krystal Integrated", qty: "1993", ltp: "621.40", prev: "589.65", chgRs: "31.75", chgPct: "5.38", vol: "435.32" },
                        { name: "Black Box", qty: "2579", ltp: "829.15", prev: "788.10", chgRs: "41.05", chgPct: "5.21", vol: "10494.89" },
                        { name: "Antelopus Selan Ener", qty: "11948", ltp: "719.35", prev: "685.10", chgRs: "34.25", chgPct: "5.00", vol: "166.52" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold">{row.qty}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600 font-medium">{row.ltp}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-400">{row.prev}</td>
                          <td className="px-5 py-3 text-[13px] text-right font-bold text-green-600">{row.chgRs}</td>
                          <td className="px-5 py-3 text-[13px] text-right font-bold text-green-600">{row.chgPct}%</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.vol}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : activeSubTab === "highsLows" ? (
            <>
              {/* Highs & Lows Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  HIGHS & LOWS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* Highs & Lows Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">Highs</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">Lows</button>
                </div>

                <div className="text-[11px] font-bold text-slate-500">12-May-26 16:14 IST</div>

                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Options</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[120px]">
                        <option>1 Week</option>
                        <option>1 Month</option>
                        <option>3 Months</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[200px]">
                        <option>Nifty 50</option>
                        <option>Nifty Next 50</option>
                        <option>Nifty 500</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Highs & Lows Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Current(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Today's High(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold uppercase">1 Week High(Rs.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Max Healthcare Inst", current: "1017.70", today: "1046.00", week: "1046.00" },
                        { name: "ONGC", current: "294.50", today: "299.90", week: "299.90" },
                        { name: "Tata Consumer Produc", current: "1253.00", today: "1282.70", week: "1282.70" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600 font-medium">{row.current}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold">{row.today}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold bg-slate-50/30">{row.week}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : activeSubTab === "advancesDeclines" ? (
            <>
              {/* Advances & Declines Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  ADVANCES & DECLINES
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* Advances & Declines Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Advances & Declines Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10 uppercase">GROUP/INDEX</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">No. of Companies Advanced</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">No. of Companies Declined</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Unchanged</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold uppercase">AD Ratio</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { group: "BANKNIFTY", adv: 2, dec: 12, unc: 0, ratio: "0.17" },
                        { group: "LIQ15", adv: 2, dec: 13, unc: 0, ratio: "0.15" },
                        { group: "LIX 15 MIDCAP", adv: 0, dec: 15, unc: 0, ratio: "0" },
                        { group: "MIDCAP50", adv: 3, dec: 47, unc: 0, ratio: "0.06" },
                        { group: "NCONSDUR", adv: 1, dec: 12, unc: 0, ratio: "0.08" },
                        { group: "NFTALLO30", adv: 2, dec: 28, unc: 0, ratio: "0.07" },
                        { group: "NFTALQLV30", adv: 0, dec: 30, unc: 0, ratio: "0" },
                        { group: "NFTALQVL30", adv: 1, dec: 29, unc: 0, ratio: "0.03" },
                        { group: "NFTQTLO30", adv: 1, dec: 29, unc: 0, ratio: "0.03" },
                        { group: "NI15", adv: 0, dec: 15, unc: 0, ratio: "0" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.group}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.adv}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.dec}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-400">{row.unc}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold bg-slate-50/30">{row.ratio}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* 5 Days Up & Down Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  5 DAYS UP & DOWN
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Price Analysis</span>
                </div>
              </div>

              {/* 5 Days Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">5 Days Up</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">5 Days Down</button>
                </div>

                <div className="text-[11px] font-bold text-slate-500">12-May-26 16:14 IST</div>

                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[200px]">
                        <option>Nifty 50</option>
                        <option>Nifty Next 50</option>
                        <option>Nifty 500</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* 5 Days Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Day's Closing Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Prev Close(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">5 Days ago(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold uppercase">5 Days Return(%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Grasim Industries", current: "2984.20", prev: "2968.60", ago: "2856.00", ret: "4.49" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600 font-medium">{row.current}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-400">{row.prev}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.ago}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-green-600 font-bold bg-slate-50/30">{row.ret}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === "volumeAnalysis" && (
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
          {/* Sub-tab Dropdown Filter */}
          <div className="mb-6">
            <div className="relative inline-block">
              <select
                value={volumeSubTab}
                onChange={(e) => setVolumeSubTab(e.target.value as any)}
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
                <option value="mostActive">Most Active Volume & Value</option>
                <option value="bulkDeals">Bulk Deals</option>
                <option value="blockDeals">Block Deals</option>
                <option value="deliveryAnalysis">Highest & Lowest Delivery</option>
              </select>
              <ChevronDown size={14} color="#6b7280" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {volumeSubTab === "mostActive" ? (
            <>
              {/* Page Header Area */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  MOST ACTIVE VOLUME & VALUE
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Volume Analysis</span>
                </div>
              </div>

              {/* Control Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">Value</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">Volume</button>
                </div>

                <div className="text-xs font-bold text-slate-600">12-May-26 16:14 IST</div>

                <div className="flex-1 flex items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[280px]">
                        <option>Nifty 50</option>
                        <option>Nifty Bank</option>
                        <option>Nifty Next 50</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10">Company Name</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10">Last Price(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10">Prev Close(Rs.)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10">Change(%)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10">No.Of Shares(000's)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold">Value(Rs.In Lakh)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Reliance Industries", ltp: "1364.00", prev: "1388.20", change: "-1.74", shares: "24357.50", value: "335099.96" },
                        { name: "HDFC Bank", ltp: "750.45", prev: "763.65", change: "-1.73", shares: "43937.13", value: "331158.13" },
                        { name: "ICICI Bank", ltp: "1240.30", prev: "1266.40", change: "-2.06", shares: "21110.71", value: "262690.41" },
                        { name: "SBI", ltp: "974.60", prev: "973.60", change: "0.10", shares: "25787.09", value: "250701.26" },
                        { name: "Bharti Airtel", ltp: "1756.80", prev: "1759.80", change: "-0.17", shares: "11945.40", value: "210730.63" },
                        { name: "Infosys", ltp: "1140.30", prev: "1177.00", change: "-3.12", shares: "16891.95", value: "192094.77" },
                        { name: "ONGC", ltp: "294.50", prev: "281.00", change: "4.80", shares: "52080.83", value: "154014.31" },
                        { name: "TCS", ltp: "2300.30", prev: "2392.90", change: "-3.87", shares: "6347.88", value: "146147.17" },
                        { name: "Larsen & Toubro", ltp: "3856.50", prev: "3940.20", change: "-2.12", shares: "2255.08", value: "87556.86" },
                        { name: "Mahindra & Mahindra", ltp: "3176.00", prev: "3245.90", change: "-2.15", shares: "2638.08", value: "84705.73" }
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.ltp}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.prev}</td>
                          <td className={`px-5 py-3 text-[13px] text-right font-bold ${row.change.startsWith('-') ? 'text-red-500' : 'text-green-600'}`}>
                            {row.change}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.shares}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">4</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : volumeSubTab === "bulkDeals" ? (
            <>
              {/* Bulk Deals Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  BULK DEALS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Volume Analysis</span>
                </div>
              </div>

              {/* Bulk Deals Filter Bar */}
              <div className="flex flex-wrap items-center justify-end gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Exchange</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                      <option>BSE</option>
                      <option>NSE</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Date</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[150px]">
                      <option>11-May-2026</option>
                      <option>10-May-2026</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
              </div>

              {/* Bulk Deals Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Deals Date</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Client Name</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Deal Type</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Qty(000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price(Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Trade Price(Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold uppercase">Value(Rs.In Lakh)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Aditya Consumer", date: "11-May-2026", client: "FIVEX CAPITAL VCC - FIVEX EMERGING STAR FUND", type: "BUY", qty: "196.00", ltp: "34.43", trade: "34.27", value: "67.17" },
                        { name: "AF Enterprises", date: "11-May-2026", client: "KAVINKUMAR NARENDRAKUMAR SHAH", type: "BUY", qty: "209.90", ltp: "1.83", trade: "1.79", value: "3.76" },
                        { name: "AF Enterprises", date: "11-May-2026", client: "SHAH KHUSHBUBEN NIRAVKUMAR", type: "BUY", qty: "240.00", ltp: "1.83", trade: "1.79", value: "4.30" },
                        { name: "Amic Forging", date: "11-May-2026", client: "CRONY VYAPAR PVT LTD", type: "BUY", qty: "54.10", ltp: "1644.80", trade: "1781.31", value: "963.69" },
                        { name: "Amic Forging", date: "11-May-2026", client: "CRONY VYAPAR PVT LTD", type: "SELL", qty: "54.10", ltp: "1644.80", trade: "1780.58", value: "963.29" },
                        { name: "Antriksh ServiceTech", date: "11-May-2026", client: "LAXSHMANANAND", type: "BUY", qty: "5.00", ltp: "97.23", trade: "97.23", value: "4.86" },
                        { name: "AVI Polymers", date: "11-May-2026", client: "JAGID VANITABEN RAJENDRAPRASAD", type: "BUY", qty: "1000.00", ltp: "25.40", trade: "26.72", value: "267.20" },
                        { name: "AVI Polymers", date: "11-May-2026", client: "JAGID VANITABEN RAJENDRAPRASAD", type: "SELL", qty: "1833.31", ltp: "25.40", trade: "26.73", value: "490.04" },
                        { name: "AVI Polymers", date: "11-May-2026", client: "MANSI SHARE AND STOCK BROKING PRIVATE LIMITED", type: "BUY", qty: "500.00", ltp: "25.40", trade: "26.73", value: "133.65" },
                        { name: "AVI Polymers", date: "11-May-2026", client: "MANSI SHARE AND STOCK BROKING PRIVATE LIMITED", type: "SELL", qty: "250.00", ltp: "25.40", trade: "26.73", value: "66.83" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-1.5">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-4 py-3 text-[11px] text-slate-500">{row.date}</td>
                          <td className="px-4 py-3 text-[10px] font-bold text-slate-500 leading-tight max-w-[200px]">{row.client}</td>
                          <td className={`px-4 py-3 text-[11px] font-bold ${row.type === 'BUY' ? 'text-green-600' : 'text-red-500'}`}>{row.type}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.qty}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.ltp}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.trade}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600 font-medium">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">4</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : volumeSubTab === "blockDeals" ? (
            <>
              {/* Block Deals Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  BLOCK DEALS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Volume Analysis</span>
                </div>
              </div>

              {/* Block Deals Filter Bar */}
              <div className="flex flex-wrap items-center justify-end gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Exchange</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                      <option>BSE</option>
                      <option>NSE</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">From</span>
                  <div className="h-9 w-32 bg-[#1e293b] text-white rounded-md text-[11px] font-bold flex items-center px-3">
                    04-May-2026
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">To</span>
                  <div className="h-9 w-32 bg-[#1e293b] text-white rounded-md text-[11px] font-bold flex items-center px-3">
                    04-May-2026
                  </div>
                </div>
                <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
              </div>

              {/* Block Deals Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Date</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Client Name</th>
                        <th className="px-4 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase">Deal Type</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Qty(000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price(Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Trade Price(Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold uppercase">Value(Rs.In Lakh)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Sunflag Iron & Steel", date: "04-May-2026", client: "BHAVINI DHIRENDRA SANGHAVI", type: "SELL", qty: "835.00", ltp: "366.45", trade: "300.00", value: "2505.00" },
                        { name: "Sunflag Iron & Steel", date: "04-May-2026", client: "BHUPENDRA GOKALDAS SANGHAVI", type: "SELL", qty: "1165.00", ltp: "366.45", trade: "300.00", value: "3495.00" },
                        { name: "Sunflag Iron & Steel", date: "04-May-2026", client: "VALLABH ROOPCHAND BHANSHALI", type: "BUY", qty: "835.00", ltp: "366.45", trade: "300.00", value: "2505.00" },
                        { name: "Sunflag Iron & Steel", date: "04-May-2026", client: "VALLABH ROOPCHAND BHANSHALI", type: "BUY", qty: "1165.00", ltp: "366.45", trade: "300.00", value: "3495.00" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "CAPITAL GROUP INTERNATIONAL ALL COUNTRIES EQUITY TRUST (US)", type: "BUY", qty: "24628.71", ltp: "1689.00", trade: "1632.45", value: "402051.41" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "CAPITAL INCOME BUILDER", type: "BUY", qty: "3780.97", ltp: "1689.00", trade: "1632.45", value: "61722.43" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "EUROPACIFIC GROWTH FUND", type: "BUY", qty: "17449.02", ltp: "1689.00", trade: "1632.45", value: "284846.59" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "WORLDWIDE EMERGING MARKET HOLDING LIMITED", type: "SELL", qty: "3780.97", ltp: "1689.00", trade: "1632.45", value: "61722.43" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "WORLDWIDE EMERGING MARKET HOLDING LIMITED", type: "SELL", qty: "17449.02", ltp: "1689.00", trade: "1632.45", value: "284846.59" },
                        { name: "Adani Ports & Special", date: "04-May-2026", client: "WORLDWIDE EMERGING MARKET HOLDING LIMITED", type: "SELL", qty: "24628.71", ltp: "1689.00", trade: "1632.45", value: "402051.41" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-1.5">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-4 py-3 text-[11px] text-slate-500">{row.date}</td>
                          <td className="px-4 py-3 text-[10px] font-bold text-slate-500 leading-tight max-w-[200px]">{row.client}</td>
                          <td className={`px-4 py-3 text-[11px] font-bold ${row.type === 'BUY' ? 'text-green-600' : 'text-red-500'}`}>{row.type}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.qty}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.ltp}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.trade}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600 font-medium">{row.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">4</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Delivery Analysis Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  HIGHEST & LOWEST DELIVERY
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Volume Analysis</span>
                </div>
              </div>

              {/* Delivery Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6">
                <div className="flex border border-slate-200 rounded-md overflow-hidden">
                  <button className="px-5 py-2 bg-[#1e40af] text-white text-xs font-bold uppercase tracking-wider">Highest</button>
                  <button className="px-5 py-2 bg-white text-slate-500 text-xs font-bold uppercase tracking-wider hover:bg-slate-50">Lowest</button>
                </div>

                <div className="text-xs font-bold text-slate-600">12-May-26 16:14 IST</div>

                <div className="flex-1 flex items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Scrip Filter</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[280px]">
                        <option>Nifty 50</option>
                        <option>Nifty Bank</option>
                        <option>Nifty Next 50</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Delivery Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10 uppercase">Company Name</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Traded Volume(000's)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Delivery Volume(000's)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Del to Trd Vol(%)</th>
                        <th className="px-5 py-3 text-right text-[11px] font-bold uppercase">Last Price(Rs.)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Apollo Hospital Ent.", traded: "390.00", delivery: "268.61", ratio: "68.87", ltp: "8022.50" },
                        { name: "Shriram Finance", traded: "8674.06", delivery: "5846.34", ratio: "67.40", ltp: "930.45" },
                        { name: "Ultratech Cement", traded: "343.98", delivery: "228.28", ratio: "66.37", ltp: "11516.00" },
                        { name: "Kotak Mahindra Bank", traded: "13065.31", delivery: "8509.43", ratio: "65.13", ltp: "376.00" },
                        { name: "Sun Pharma Inds.", traded: "3263.35", delivery: "2057.44", ratio: "63.05", ltp: "1845.70" },
                        { name: "SBI Life Insuran", traded: "1291.22", delivery: "800.43", ratio: "61.99", ltp: "1833.90" },
                        { name: "Bajaj Auto", traded: "409.44", delivery: "250.92", ratio: "61.28", ltp: "10397.00" },
                        { name: "Bharti Airtel", traded: "11945.40", delivery: "7275.88", ratio: "60.91", ltp: "1756.80" },
                        { name: "Nestle", traded: "1017.06", delivery: "595.80", ratio: "58.58", ltp: "1468.60" },
                        { name: "ITC", traded: "15968.34", delivery: "9345.78", ratio: "58.53", ltp: "300.70" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.traded}</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.delivery}</td>
                          <td className="px-5 py-3 text-[13px] text-right font-bold text-slate-700">{row.ratio}%</td>
                          <td className="px-5 py-3 text-[13px] text-right text-slate-600">{row.ltp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">4</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          )}

          {/* Footer Credit */}
          <div className="mt-12 flex items-center justify-end gap-2">
            <span className="text-[11px] text-slate-400">Content Powered by</span>
            <div className="flex items-center gap-1">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              </div>
              <span className="text-[11px] font-bold text-blue-900">Accord Fintech Pvt. Ltd.</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "indexAnalysis" && (
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
          {/* Sub-tab Dropdown Filter */}
          <div className="mb-6">
            <div className="relative inline-block">
              <select
                value={indexSubTab}
                onChange={(e) => setIndexSubTab(e.target.value as any)}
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
                <option value="liveIndices">Live Indices</option>
                <option value="risingVDP">Rising VDP</option>
                <option value="risingVDFall">Rising VD Fall in Price</option>
                <option value="priceShockers">Price Shockers</option>
                <option value="volumeShockers">Volume Shockers</option>
                <option value="deliveryShockers">Delivery Shockers</option>
              </select>
              <ChevronDown size={14} color="#6b7280" className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {indexSubTab === "liveIndices" ? (
            <>
            {/* Live Indices Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
              <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                LIVE INDICES
              </h2>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                <ChevronRight size={10} />
                <span>Markets Info</span>
                <ChevronRight size={10} />
                <span>Equity</span>
                <ChevronRight size={10} />
                <span className="text-[#1e40af]">Index Analysis</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
              <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                      <option>NSE</option>
                      <option>BSE</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
              </div>
            </div>

            {/* Live Indices Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-[#1e40af] text-white">
                      <th className="px-5 py-3 text-left text-[11px] font-bold border-r border-white/10 uppercase">Index</th>
                      <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Close</th>
                      <th className="px-5 py-3 text-right text-[11px] font-bold border-r border-white/10 uppercase">Prev Close</th>
                      <th className="px-5 py-3 text-right text-[11px] font-bold uppercase">Change(%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "NIFTY", close: "23379.55", prev: "23815.85", chg: "-1.83" },
                      { name: "NIFTYIT", close: "28234.90", prev: "29329.45", chg: "-3.73" },
                      { name: "NIFTYNXT50", close: "68586.55", prev: "70297.85", chg: "-2.43" },
                      { name: "NIFTYDEFTY", close: "8470.85", prev: "8662.30", chg: "-2.21" },
                      { name: "BANKNIFTY", close: "53555.20", prev: "54439.90", chg: "-1.63" },
                      { name: "NIFTYMIDCAP", close: "59704.65", prev: "61258.40", chg: "-2.54" },
                      { name: "NIFTY500", close: "22299.90", prev: "22795.75", chg: "-2.18" },
                      { name: "MIDCAP50", close: "17055.50", prev: "17481.05", chg: "-2.43" },
                      { name: "NIFTY100", close: "24303.05", prev: "24784.80", chg: "-1.94" },
                      { name: "NIFTYFMCG", close: "50453.90", prev: "51205.65", chg: "-1.47" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 text-[13px] font-medium text-blue-800 flex items-center gap-2">
                          <ChevronRight size={10} className="text-orange-500" /> {row.name}
                        </td>
                        <td className="px-5 py-3 text-[13px] text-right text-slate-800 font-bold">{row.close}</td>
                        <td className="px-5 py-3 text-[13px] text-right text-slate-400 font-medium">{row.prev}</td>
                        <td className={`px-5 py-3 text-[13px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'}`}>{row.chg}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
              </div>
            </div>
          </>
          ) : indexSubTab === "risingVDP" ? (
          <>
            {/* Rising VDP Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
              <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                RISING VDP
              </h2>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                <ChevronRight size={10} />
                <span>Markets Info</span>
                <ChevronRight size={10} />
                <span>Equity</span>
                <ChevronRight size={10} />
                <span className="text-[#1e40af]">Index Analysis</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
              <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                      <option>NSE</option>
                      <option>BSE</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
              </div>
            </div>

            {/* Rising VDP Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-[#1e40af] text-white">
                      <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase min-w-[180px]">Company Name</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">07-May-2026 Traded Qty</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">07-May-2026 Del.Voly</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">07-May-2026 Price(Rs.)</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Traded Qty</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Del.Voly</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Price(Rs.)</th>
                      <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Change(%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "Arrow Greentech", q1: "26235", d1: "18603", p1: "554.50", q2: "66201", d2: "27622", p2: "580.85", chg: "7.11" },
                      { name: "Bal Pharma", q1: "26304", d1: "21011", p1: "78.52", q2: "33226", d2: "21924", p2: "80.15", chg: "10.16" },
                      { name: "Birla Corporation", q1: "62181", d1: "32756", p1: "986.05", q2: "93965", d2: "51631", p2: "995", chg: "7.77" },
                      { name: "D-Link (India)", q1: "157087", d1: "75143", p1: "465.70", q2: "237011", d2: "103573", p2: "466.75", chg: "2.58" },
                      { name: "Elpro International", q1: "555703", d1: "487408", p1: "128", q2: "1533256", d2: "897632", p2: "143.96", chg: "29.14" },
                      { name: "Fedders Holding", q1: "362717", d1: "101593", p1: "34.44", q2: "364928", d2: "223778", p2: "34.72", chg: "4.73" },
                      { name: "Guj. Kidney & Super", q1: "1017270", d1: "502497", p1: "130.76", q2: "1617061", d2: "555122", p2: "139.99", chg: "8.78" },
                      { name: "Maral Overseas", q1: "39239", d1: "26925", p1: "47.89", q2: "336560", d2: "201875", p2: "57.46", chg: "29.30" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-2">
                          <Plus size={10} className="text-orange-500" /> {row.name}
                        </td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.q1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.d1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-400">{row.p1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.q2}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.d2}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.p2}</td>
                        <td className={`px-5 py-3 text-[12px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'} bg-slate-50/30`}>{row.chg}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
              </div>
            </div>
          </>
          ) : indexSubTab === "risingVDFall" ? (
          <>

            {/* Rising VD Fall in Price Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
              <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                RISING VD FALL IN PRICE
              </h2>
              <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                <ChevronRight size={10} />
                <span>Markets Info</span>
                <ChevronRight size={10} />
                <span>Equity</span>
                <ChevronRight size={10} />
                <span className="text-[#1e40af]">Index Analysis</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
              <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                  <div className="relative">
                    <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                      <option>NSE</option>
                      <option>BSE</option>
                    </select>
                    <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                  </div>
                </div>
                <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
              </div>
            </div>

            {/* Rising VD Fall in Price Table */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-[#1e40af] text-white">
                      <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase min-w-[180px]">Company Name</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Traded Qty</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Del.Voly</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">08-May-2026 Price(Rs.)</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">11-May-2026 Traded Qty</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">11-May-2026 Del.Voly</th>
                      <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">11-May-2026 Price(Rs.)</th>
                      <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Change(%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "Avonmore Capital", q1: "126669", d1: "85023", p1: "12.16", q2: "136577", d2: "88041", p2: "11.89", chg: "-9.05" },
                      { name: "AXSENSEX", q1: "1159", d1: "1149", p1: "79.89", q2: "6829", d2: "4796", p2: "78.56", chg: "-3.62" },
                      { name: "Bajaj Electricals", q1: "109230", d1: "56151", p1: "405.95", q2: "144935", d2: "63020", p2: "397.75", chg: "-5.03" },
                      { name: "ESENSEX", q1: "2053", d1: "1991", p1: "77.37", q2: "4287", d2: "4029", p2: "76.32", chg: "-3.49" },
                      { name: "GHCL", q1: "181509", d1: "112577", p1: "510.90", q2: "189486", d2: "119511", p2: "491.05", chg: "-8.07" },
                      { name: "Kopran", q1: "175161", d1: "81615", p1: "162.02", q2: "188452", d2: "83463", p2: "158.38", chg: "-7.18" },
                      { name: "NCC", q1: "2359164", d1: "1172403", p1: "170.04", q2: "3002659", d2: "1567235", p2: "166.71", chg: "-4.87" },
                      { name: "NIFTYADD", q1: "6816", d1: "4620", p1: "253.34", q2: "14899", d2: "9674", p2: "249.97", chg: "-3.26" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50 transition-colors">
                        <td className="px-5 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-2">
                          <Plus size={10} className="text-orange-500" />
                          <ChevronRight size={10} className="text-orange-500 ml-[-4px]" /> {row.name}
                        </td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.q1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.d1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-400">{row.p1}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.q2}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.d2}</td>
                        <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.p2}</td>
                        <td className={`px-5 py-3 text-[12px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'} bg-slate-50/30`}>{row.chg}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
              </div>
            </div>
          </>
          ) : indexSubTab === "priceShockers" ? (
            <>
              {/* Price Shockers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  PRICE SHOCKERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Index Analysis</span>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Period</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>3 Days</option>
                        <option>1 Week</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Price Shockers Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase min-w-[180px]">Company Name</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price (Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Volume (000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Value (Rs.In Lakhs)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">3 Days (Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Change (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "Sasken Technologies", price: "1813.15", vol: "37.20", val: "674.47", prev: "1362", chg: "33.12" },
                        { name: "UTCRFS2DGR", price: "66.18", vol: "0.00", val: "0.00", prev: "49.73", chg: "33.08" },
                        { name: "Zenlabs Ethica", price: "30.98", vol: "0.79", val: "0.24", prev: "24.39", chg: "27.02" },
                        { name: "Hemant Surgical Inds", price: "381", vol: "6.80", val: "25.91", prev: "301.50", chg: "26.37" },
                        { name: "GRE Renew Enertech", price: "149", vol: "22.80", val: "33.97", prev: "121.05", chg: "23.09" },
                        { name: "Semac Construction", price: "392", vol: "3.04", val: "11.91", prev: "320.10", chg: "22.46" },
                        { name: "My Money Securities", price: "50", vol: "0.20", val: "0.10", prev: "41.08", chg: "21.71" },
                        { name: "Aspira Pathlab&Diagn", price: "77.01", vol: "7.52", val: "5.79", prev: "63.90", chg: "20.52" },
                        { name: "939IHFL27", price: "531", vol: "0.01", val: "0.03", prev: "444", chg: "19.59" },
                        { name: "EEL280324A", price: "139228.55", vol: "0.00", val: "1.39", prev: "117600", chg: "18.39" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.price}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.vol}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.val}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.prev}</td>
                          <td className={`px-5 py-3 text-[12px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'} bg-slate-50/30`}>{row.chg}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : indexSubTab === "volumeShockers" ? (
            <>
              {/* Volume Shockers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  VOLUME SHOCKERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Index Analysis</span>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Volume Shockers Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase min-w-[180px]">Company Name</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Price (Rs.)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change (%)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Last Volume (000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Avg Volume (000's)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Change (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "TTK Prestige", price: "528.70", chg: "0.00", vol: "14367.83", avg: "2909.40", vchg: "393.84" },
                        { name: "Jindal Drilling&Inds", price: "571.80", chg: "0.00", vol: "17999.57", avg: "3703.17", vchg: "386.06" },
                        { name: "ButterflyGandhimathi", price: "708.60", chg: "0.00", vol: "4911.03", avg: "1010.65", vchg: "385.93" },
                        { name: "Sasken Technologies", price: "1840.50", chg: "0.00", vol: "6430.89", avg: "1425.41", vchg: "351.16" },
                        { name: "Satin Creditcare", price: "225.08", chg: "0.00", vol: "31138.94", avg: "6974.83", vchg: "346.45" },
                        { name: "Take Solutions", price: "29.84", chg: "0.00", vol: "1570.44", avg: "363.96", vchg: "331.49" },
                        { name: "NIIT Learning Sys", price: "272.40", chg: "0.00", vol: "1904.56", avg: "450.11", vchg: "323.13" },
                        { name: "Afcons Infra", price: "335.10", chg: "0.00", vol: "11906.39", avg: "2872.11", vchg: "314.55" },
                        { name: "Kiran Vyapar", price: "192.00", chg: "0.00", vol: "14.09", avg: "3.45", vchg: "308.11" },
                        { name: "Billionbrains Garage", price: "183.09", chg: "0.00", vol: "542126.35", avg: "133481.51", vchg: "306.14" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.price}</td>
                          <td className={`px-4 py-3 text-[12px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'}`}>{row.chg}%</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.vol}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.avg}</td>
                          <td className={`px-5 py-3 text-[12px] text-right font-bold text-blue-600 bg-blue-50/30`}>{row.vchg}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Delivery Shockers Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 border-b border-gray-200 pb-4">
                <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", textTransform: "uppercase" }}>
                  DELIVERY SHOCKERS
                </h2>
                <div className="flex items-center gap-1 text-[11px] text-slate-400 font-medium mt-2 md:mt-0">
                  <Link to="/" className="hover:text-blue-600 no-underline text-inherit">Home</Link>
                  <ChevronRight size={10} />
                  <span>Markets Info</span>
                  <ChevronRight size={10} />
                  <span>Equity</span>
                  <ChevronRight size={10} />
                  <span className="text-[#1e40af]">Index Analysis</span>
                </div>
              </div>

              {/* Filter Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6 flex flex-wrap items-center gap-6 shadow-sm">
                <div className="flex-1 flex flex-wrap items-center gap-4 justify-end">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Exchange</span>
                    <div className="relative">
                      <select className="h-9 pl-3 pr-8 bg-[#1e293b] text-white rounded-md text-[11px] font-bold outline-none appearance-none cursor-pointer border-none min-w-[100px]">
                        <option>NSE</option>
                        <option>BSE</option>
                      </select>
                      <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-white pointer-events-none" />
                    </div>
                  </div>
                  <button className="h-9 px-6 bg-[#f97316] text-white rounded-md text-xs font-bold uppercase tracking-widest hover:bg-[#ea580c] transition-all">GO</button>
                </div>
              </div>

              {/* Delivery Shockers Table */}
              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="bg-[#1e40af] text-white">
                        <th className="px-5 py-3 text-left text-[10px] font-bold border-r border-white/10 uppercase min-w-[180px]">Company Name</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Delivery Quantity (In 000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Prev. Delivery Quantity (In 000's)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change (Actual)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Change (%)</th>
                        <th className="px-4 py-3 text-right text-[10px] font-bold border-r border-white/10 uppercase">Price (Actual Rs.)</th>
                        <th className="px-5 py-3 text-right text-[10px] font-bold uppercase">Change (%)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        { name: "MSCIADD", del: "15.89", prev: "0.17", act: "15.72", pct: "9301.78", price: "28.51", chg: "0.60" },
                        { name: "MOMOMENTUM", del: "5035.34", prev: "92.21", act: "4943.13", pct: "5360.85", price: "60.51", chg: "0.27" },
                        { name: "TTK Prestige", del: "614.62", prev: "16.69", act: "597.93", pct: "3583.45", price: "531.65", chg: "0.56" },
                        { name: "Greenlam Industries", del: "1100.62", prev: "32.37", act: "1068.25", pct: "3300.24", price: "217.21", chg: "-0.47" },
                        { name: "Premco Global", del: "9.31", prev: "0.34", act: "8.97", pct: "2621.93", price: "405.95", chg: "2.27" },
                        { name: "Kiran Vyapar", del: "13.60", prev: "0.56", act: "13.04", pct: "2350.45", price: "199", chg: "3.65" },
                        { name: "Billionbrains Garage", del: "343794.85", prev: "16800.73", act: "326994.12", pct: "1946.31", price: "191.47", chg: "4.58" },
                        { name: "Jindal Drilling&Inds", del: "762.55", prev: "39.52", act: "723.03", pct: "1829.63", price: "615.95", chg: "7.72" },
                        { name: "ITIETF", del: "4982.81", prev: "287.95", act: "4694.85", pct: "1630.43", price: "31.13", chg: "-0.03" },
                        { name: "AKI India", del: "210.95", prev: "13.31", act: "197.64", pct: "1484.45", price: "5.05", chg: "6.09" },
                      ].map((row, i) => (
                        <tr key={i} className="hover:bg-slate-50 transition-colors">
                          <td className="px-5 py-3 text-[12px] font-medium text-blue-800 flex items-center gap-2">
                            <ChevronRight size={10} className="text-orange-500" /> {row.name}
                          </td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.del}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.prev}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.act}</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-800 font-bold">{row.pct}%</td>
                          <td className="px-4 py-3 text-[12px] text-right text-slate-600">{row.price}</td>
                          <td className={`px-5 py-3 text-[12px] text-right font-bold ${parseFloat(row.chg) >= 0 ? 'text-green-600' : 'text-red-500'} bg-slate-50/30`}>{row.chg}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-5 flex items-center justify-end gap-1.5 bg-slate-50/50">
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">«</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-300">‹</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-[#f97316] text-white font-bold text-xs">1</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">2</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs">3</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">›</button>
                  <button className="w-8 h-8 flex items-center justify-center rounded bg-white border border-slate-200 text-slate-600 hover:bg-slate-100">»</button>
                </div>
              </div>
            </>
          )}


          {/* Footer Credit */}
          <div className="mt-12 flex items-center justify-end gap-2">
            <span className="text-[11px] text-slate-400">Content Powered by</span>
            <div className="flex items-center gap-1">
              <div className="flex gap-0.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-orange-500" />
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              </div>
              <span className="text-[11px] font-bold text-blue-900">Accord Fintech Pvt. Ltd.</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
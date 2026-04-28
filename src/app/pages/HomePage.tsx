import { useState, useId } from "react";
import { Link } from "react-router";
import svgPaths from "../../imports/Home-2/svg-dv1glotrjh";
import appSvgPaths from "../../imports/9/svg-ig9iup1og0";
import { BarChart2, Calculator, X, LayoutGrid } from "lucide-react";
import MutualFundSection from "../../imports/MutualFundSection/MutualFundSection";
import ModalContentShell from "../../imports/ModalContentShell/ModalContentShell";
import MainModalContent from "../../imports/MainModalContent/MainModalContent";

/* ─────────── Data ─────────── */
const newsItems = [
  { time: "10:32 AM", title: "Nifty hits new high as IT stocks surge", category: "Market" },
  { time: "09:45 AM", title: "RBI keeps repo rate unchanged at 6.5%", category: "Economy" },
  { time: "09:15 AM", title: "FII buying continues for 5th straight session", category: "FII/DII" },
  { time: "08:58 AM", title: "Sensex crosses 74,000 mark in early trade", category: "Market" },
];

const keyIndices = [
  { name: "Bank Nifty", value: "49,980.45", change: "+342.10 (0.69%)", positive: true },
  { name: "Nifty IT", value: "34,512.90", change: "-12.30 (-0.04%)", positive: false },
  { name: "Nifty Next 50", value: "67,112.25", change: "+156.40 (0.23%)", positive: true },
  { name: "Nifty Midcap 100", value: "52,341.80", change: "+89.20 (0.17%)", positive: true },
];

const marketStats = [
  { label: "ADVANCES", value: "1808" },
  { label: "UNCHANGED", value: "339" },
  { label: "HIGH", value: "22,955.25" },
  { label: "DECLINES", value: "2378" },
  { label: "HIGH", value: "23,284.65" },
];

/* ─────────── Static SVG Charts ─────────── */
function MiniNiftyChart() {
  const [hoverData, setHoverData] = useState<{ x: number, y: number, value: string } | null>(null);
  const gradId = useId();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Simple logic to show a value based on X position
    const percent = x / rect.width;
    const baseValue = 23300;
    const range = 200;
    const val = (baseValue + percent * range).toFixed(2);
    
    setHoverData({ x, y, value: val });
  };

  return (
    <div 
      className="relative w-full bg-[#f8fafc] py-2 rounded-[2px] border border-[#f1f5f9] group cursor-crosshair" 
      style={{ height: 178 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoverData(null)}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between py-2 px-1 pointer-events-none">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="w-full border-t border-[rgba(226,232,240,0.5)]" />
        ))}
      </div>
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between pb-6 pr-1 text-[7px] text-[#94a3b8]" style={{ width: 32 }}>
        {["23,500", "23,450", "23,400", "23,350", "23,300"].map((v) => (
          <span key={v} className="leading-none">{v}</span>
        ))}
      </div>
      {/* Chart area with padding */}
      <div className="absolute inset-0 pl-8 pt-3 pb-6 pr-1">
        <div className="relative w-full h-full">
          <svg className="w-full h-full" viewBox="0 0 325.255 125.994" preserveAspectRatio="none" fill="none" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id={gradId} x1="325.341" x2="325.341" y1="121.513" y2="3.84375" gradientUnits="userSpaceOnUse">
                <stop stopColor="#BBFFD4" />
                <stop offset="0.95196" stopColor="#D0DFFF" />
              </linearGradient>
            </defs>
            {/* Filled area */}
            <path d={svgPaths.p1345a500} fill={`url(#${gradId})`} className="animate-fade-area" />
            {/* Line */}
            <path d={svgPaths.p170dde80} stroke="#22C55E" strokeWidth="1.3" className="animate-draw" />
          </svg>

          {/* Milestone Dots - HTML DIVs to prevent oval stretching */}
          <div className="absolute inset-0 pointer-events-none">
            {([
              [4.467, 121.526],
              [84.276, 101.081],
              [164.734, 70.609],
              [245.191, 37.17],
              [319.044, 4.467],
            ] as [number, number][]).map(([cx, cy], i) => (
              <div 
                key={i} 
                className="absolute flex items-center justify-center animate-pop"
                style={{ 
                  left: `${(cx / 325.255) * 100}%`, 
                  top: `${(cy / 125.994) * 100}%`,
                  transform: "translate(-50%, -50%)",
                  animationDelay: `${0.8 + i * 0.2}s`
                }}
              >
                <div className="absolute w-[18px] h-[18px] rounded-full bg-[#22C55E]/15" />
                <div className="w-[8px] h-[8px] rounded-full bg-[#22C55E] border-2 border-white shadow-sm" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hover Indicator Line and Tooltip */}
      {hoverData && (
        <>
          {/* Vertical Line (To Bottom Side) */}
          <div 
            className="absolute border-l border-dashed border-[#105CAB] pointer-events-none" 
            style={{ 
              left: hoverData.x, 
              top: hoverData.y, 
              bottom: 0,
              zIndex: 20 
            }}
          />
          {/* Horizontal Line (To Left Side) */}
          <div 
            className="absolute border-t border-dashed border-[#105CAB] pointer-events-none" 
            style={{ 
              left: 0, 
              width: hoverData.x, 
              top: hoverData.y,
              zIndex: 20 
            }}
          />
          {/* Y-Axis Value Badge (Left) */}
          <div 
            className="absolute left-[-35px] bg-[#105CAB] text-white text-[8px] px-1 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
            style={{ top: hoverData.y - 6 }}
          >
            {hoverData.value}
          </div>
          {/* X-Axis Value Badge (Bottom) */}
          {(() => {
            const totalMinutes = 375;
            const currentMinutes = (hoverData.x / (325 * (178/125))) * totalMinutes; // Rough scaling check
            const h = Math.floor(9 + (currentMinutes + 15) / 60);
            const m = Math.floor((currentMinutes + 15) % 60);
            const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
            return (
              <div 
                className="absolute bottom-[-18px] bg-[#105CAB] text-white text-[8px] px-1 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
                style={{ left: hoverData.x - 15 }}
              >
                {timeStr}
              </div>
            );
          })()}

          <div 
            className="absolute w-3 h-3 rounded-full bg-[#105CAB] border border-white shadow-md pointer-events-none flex items-center justify-center"
            style={{ 
              left: hoverData.x - 6, 
              top: hoverData.y - 6,
              zIndex: 40 
            }}
          >
            <div className="w-1 h-1 rounded-full bg-white opacity-40" />
          </div>

          <div 
            className="absolute bg-[#1e293b] text-white px-2 py-1 rounded text-[10px] font-bold pointer-events-none shadow-lg whitespace-nowrap"
            style={{ 
              left: hoverData.x + 10, 
              top: Math.max(10, hoverData.y - 30),
              zIndex: 30
            }}
          >
            NIFTY: {hoverData.value}
          </div>
        </>
      )}

      {/* X-axis labels */}
      <div className="absolute bottom-0 left-8 right-1 flex justify-between text-[7px] text-[#94a3b8] pb-1">
        {["09:15", "10:30", "12:00", "13:30", "15:30"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

function MainNiftyChart() {
  const [hoverData, setHoverData] = useState<{ x: number, y: number, value: string } | null>(null);
  const gradId = useId();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Simple logic to show a value based on X position
    const percent = x / rect.width;
    const baseValue = 23300;
    const range = 250;
    const val = (baseValue + percent * range).toFixed(2);
    
    setHoverData({ x, y, value: val });
  };

  return (
    <div 
      className="relative ml-12 bg-[#f8fafc] rounded-[16px] border border-[#f1f5f9] group cursor-crosshair" 
      style={{ height: 256, width: 'calc(100% - 48px)' }}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="w-full border-t border-[rgba(226,232,240,0.5)]" />
        ))}
      </div>
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between pb-8 pt-2 text-[10px] text-[#94a3b8] z-10" style={{ width: 50, paddingLeft: 6 }}>
        {["23,500", "23,450", "23,400", "23,350", "23,300"].map((v) => (
          <span key={v} className="leading-none">{v}</span>
        ))}
      </div>
      {/* Chart area with padding */}
      <div className="absolute inset-0 pl-12 pt-4 pb-8 pr-1">
        {/* Relative wrapper to synchronize SVG and absolute-positioned dots/pointers */}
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
            {/* Filled Area */}
            <path 
              d={svgPaths.p2716bd00} 
              fill={`url(#${gradId})`} 
              className="animate-fade-area"
            />
            {/* Main Trend Line */}
            <path 
              d={svgPaths.p31f45400} 
              stroke="#22C55E" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="animate-draw"
            />
          </svg>

          {/* Milestone Dots - High Fidelity circles */}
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
              className="absolute left-[-48px] bg-[#105CAB] text-white text-[10px] px-1.5 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
              style={{ top: hoverData.y - 10 }}
            >
              {hoverData.value}
            </div>
            {/* X-Axis Value Badge (Bottom) */}
            {(() => {
              // Time calculation logic: 09:15 to 15:30 (375 minutes total)
              const totalMinutes = 375;
              const currentMinutes = (hoverData.x / 491) * totalMinutes;
              const h = Math.floor(9 + (currentMinutes + 15) / 60);
              const m = Math.floor((currentMinutes + 15) % 60);
              const timeStr = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
              return (
                <div 
                  className="absolute bottom-[-24px] bg-[#105CAB] text-white text-[10px] px-1.5 py-0.5 rounded font-bold shadow-md z-30 pointer-events-none"
                  style={{ left: hoverData.x - 20 }}
                >
                  {timeStr}
                </div>
              );
            })()}
              {/* Tracking Dot - High fidelity circle */}
              <div 
                className="absolute w-4 h-4 rounded-full bg-[#105CAB] border-2 border-white shadow-lg pointer-events-none flex items-center justify-center"
                style={{ 
                  left: hoverData.x - 8, 
                  top: hoverData.y - 8,
                  zIndex: 40 
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white opacity-40" />
              </div>
              <div 
                className="absolute bg-[#1e293b] text-white px-3 py-1.5 rounded-lg text-xs font-bold pointer-events-none shadow-xl whitespace-nowrap"
                style={{ 
                  left: hoverData.x + 15, 
                  top: Math.max(0, hoverData.y - 45),
                  zIndex: 30
                }}
              >
                NIFTY: {hoverData.value}
              </div>
            </>
          )}
        </div>
      </div>

      {/* X-axis */}
      <div className="absolute bottom-0 left-12 right-2 flex justify-between text-[10px] text-[#94a3b8] pb-1">
        {["09:15", "10:30", "12:00", "13:30", "15:30"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </div>
  );
}

/* ─────────── Feature Cards ─────────── */
const features = [
  {
    iconPath: svgPaths.p2e510380,
    viewBox: "0 0 27.5 21.25",
    title: "Mutual Funds",
    desc: "Diversified portfolios managed by experts.",
    link: "/mutual-fund",
    linkText: "Start Investing",
  },
  {
    iconPath: svgPaths.pc0b5000,
    viewBox: "0 0 23.75 22.5",
    title: "Fixed Deposits",
    desc: "Secure returns with competitive rates.",
    link: "/fd-bonds",
    linkText: "Learn more",
  },
  {
    iconPath: svgPaths.p15aec574,
    viewBox: "0 0 16 20",
    title: "Insurance",
    desc: "Protect what matters most to you.",
    link: "#",
    linkText: "Secure now",
  },
  {
    iconPath: svgPaths.p12614000,
    viewBox: "0 0 21 21",
    title: "Home advice",
    desc: "Expert guidance for property investments.",
    link: "#",
    linkText: "Consult expert",
  },
];

/* ─────────── App Phone Mockup ─────────── */
function AppPhoneMockup() {
  return (
    <div style={{ width: 148, height: 302, background: "#1e293b", borderRadius: 20, padding: 3, position: "relative", border: "3px solid #1e293b", flexShrink: 0 }}>
      <div style={{ position: "absolute", top: 7, left: "50%", transform: "translateX(-50%)", width: 38, height: 8, background: "#000", borderRadius: 6, zIndex: 10 }} />
      <div style={{ width: "100%", height: "100%", background: "white", borderRadius: 16, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {/* Top bar */}
        <div style={{ padding: "18px 8px 4px 8px", display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 5, color: "#94a3b8", margin: 0 }}>Total Balance</p>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 9, fontWeight: 700, color: "#0f172a", margin: 0 }}>$45,230.80</p>
          </div>
          <div style={{ background: "#f1f5f9", borderRadius: 999, width: 17, height: 17, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path d={appSvgPaths.p1e1bc980} stroke="#105CAB" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        {/* Blue profit card */}
        <div style={{ margin: "0 6px 5px", background: "#105cab", borderRadius: 7, padding: 7 }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
            <div>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "rgba(255,255,255,0.8)", margin: 0 }}>Profit/Loss</p>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 8, fontWeight: 700, color: "white", margin: 0 }}>+12.4%</p>
            </div>
            <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 3, padding: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="8" height="5" viewBox="0 0 7 4.33333" fill="none">
                <path d={appSvgPaths.p2b3f5f80} stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M5.16667 0.5H6.5V1.83333" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 27 }}>
            {[10, 16, 12, 21, 14, 19].map((h, i) => (
              <div key={i} style={{ flex: 1, height: h, background: i === 3 ? "rgba(255,255,255,0.45)" : "rgba(255,255,255,0.2)", borderRadius: "5px 5px 0 0" }} />
            ))}
          </div>
        </div>
        {/* My Assets */}
        <div style={{ padding: "0 6px", flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 5 }}>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 7, fontWeight: 700, color: "#0f172a", margin: 0 }}>My Assets</p>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 5, fontWeight: 600, color: "#105cab", margin: 0 }}>View All</p>
          </div>
          <div style={{ background: "#f8fafc", borderRadius: 5, padding: 5, display: "flex", alignItems: "center", gap: 4, marginBottom: 4 }}>
            <div style={{ background: "rgba(249,115,22,0.2)", borderRadius: 3, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                <path clipRule="evenodd" d={appSvgPaths.p3217780} fill="#FF6700" fillRule="evenodd" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 6, fontWeight: 700, color: "#0f172a", margin: 0 }}>Growth Fund</p>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "#64748b", margin: 0 }}>Mutual Fund</p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 6, fontWeight: 700, color: "#0f172a", margin: 0 }}>$12,400</p>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "#10b981", margin: 0 }}>+2.5%</p>
            </div>
          </div>
          <div style={{ background: "#f8fafc", borderRadius: 5, padding: 5, display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ background: "rgba(30,64,175,0.2)", borderRadius: 3, width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
                <path d={appSvgPaths.p228d2a00} fill="#0046FF" />
              </svg>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 6, fontWeight: 700, color: "#0f172a", margin: 0 }}>Index Tracker</p>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "#64748b", margin: 0 }}>Equity</p>
            </div>
            <div style={{ textAlign: "right", flexShrink: 0 }}>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 6, fontWeight: 700, color: "#0f172a", margin: 0 }}>$8,200</p>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "#f43f5e", margin: 0 }}>-0.4%</p>
            </div>
          </div>
        </div>
        {/* Bottom bar + FAB */}
        <div style={{ height: 28, borderTop: "0.5px solid #f1f5f9", position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", top: -9, left: "50%", transform: "translateX(-50%)", width: 17, height: 17, background: "#f97316", borderRadius: 999, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 6px -1px rgba(249,115,22,0.3)" }}>
            <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
              <path d={appSvgPaths.p34141100} fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── Page ─────────── */
export function HomePage() {
  const [selectedMarket, setSelectedMarket] = useState("NIFTY 50");
  const [appointmentData, setAppointmentData] = useState<Record<string, string>>({});
  const [activeModal, setActiveModal] = useState<"consultation" | "calculator" | "bulletin" | null>(null);

  return (
    <div style={{ background: "#f8f9fb" }}>

      {/* ══════════ 1. HERO SECTION ══════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          backgroundImage: "linear-gradient(56.98deg, #ffffff 22.6%, #e1edff 100%)",
          paddingTop: 60,
          paddingBottom: 80,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-2 gap-12 items-start">

          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: "rgba(16, 92, 171, 0.1)" }}
            >
              <svg width="13" height="12" viewBox="0 0 12.833 12.25" fill="none">
                <path d={svgPaths.p26f9d500} fill="#105CAB" />
              </svg>
              <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 600, color: "#1e40af" }}>
                ESTABLISHED 1989
              </span>
            </div>

            {/* Headline */}
            <div style={{ marginBottom: 16 }}>
              <span
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 54,
                  fontWeight: 800,
                  background: "linear-gradient(90deg, #1E40AF 0%, #F97316 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  display: "block",
                  lineHeight: 1.1,
                }}
              >
                Bluechip
              </span>
              <h1
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 54,
                  fontWeight: 800,
                  color: "#0f172a",
                  letterSpacing: -1.5,
                  lineHeight: "60px",
                  margin: 0,
                }}
              >
                36 Years of Trust &<br />Excellence.
              </h1>
            </div>

            {/* Description */}
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, color: "#475569", lineHeight: 1.7, marginBottom: 40, maxWidth: 520 }}>
              Invest in your future with India's most trusted financial distributor.
              Access curated Mutual Funds, Corporate FDs, and Government Bonds with expert guidance.
            </p>

            {/* Stat Cards */}
            <div className="flex gap-4 flex-wrap">
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{ background: "white", boxShadow: "0 1px 40px rgba(37,119,250,0.2)", border: "1px solid #f1f5f9" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#eff6ff" }}>
                  <svg width="30" height="15" viewBox="0 0 30 15" fill="none">
                    <path d={svgPaths.p1d03b200} fill="#0D3068" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a", margin: 0 }}>5M+</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#475569", textTransform: "uppercase", margin: 0 }}>Active Clients</p>
                </div>
              </div>
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-xl"
                style={{ background: "white", boxShadow: "0 1px 40px rgba(37,119,250,0.2)", border: "1px solid #f1f5f9" }}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "#fff7ed" }}>
                  <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                    <path d={svgPaths.p34a70300} fill="#F97316" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a", margin: 0 }}>500+</p>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#475569", textTransform: "uppercase", margin: 0 }}>Branches PAN India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Market Snapshot Mini Card */}
          <div
            className="rounded-[10px] p-[22px] flex flex-col gap-5"
            style={{
              background: "white",
              border: "1px solid #f1f5f9",
              boxShadow: "0 3.5px 21px rgba(16,92,171,0.24)",
            }}
          >
            {/* Card header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <svg width="16" height="18" viewBox="0 0 18 18" fill="none">
                  <path d={svgPaths.p30837e80} fill="#0D3068" />
                </svg>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 17, fontWeight: 700, color: "#0f172a" }}>Market Snapshot</span>
              </div>
              <div className="flex bg-[#f1f5f9] p-0.5 rounded-full">
                {["NIFTY 50", "SENSEX"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedMarket(m)}
                    className="transition-all duration-300 px-4 py-1.5 rounded-full text-[10px] font-bold"
                    style={{
                      border: "none",
                      cursor: "pointer",
                      background: selectedMarket === m ? "linear-gradient(90deg, #105CAB 0%, #F97316 100%)" : "transparent",
                      color: selectedMarket === m ? "white" : "#0d3068",
                      boxShadow: selectedMarket === m ? "0 4px 12px rgba(16,92,171,0.2)" : "none",
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Price row */}
            <div className="flex items-start justify-between">
              <div>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a", marginBottom: 4 }}>NIFTY 50</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 8, color: "#94a3b8" }}>As On 16-MAR-2026</p>
              </div>
              <div className="text-right">
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 17, fontWeight: 700, color: "#0f172a" }}>23,454.05</p>
                <div className="flex items-center gap-1 justify-end">
                  <svg width="7" height="9" viewBox="0 0 9.33 9.33" fill="none">
                    <path d={svgPaths.p1f49bc80} fill="#059669" />
                  </svg>
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#059669", fontWeight: 500 }}>102.30 (0.44%)</span>
                </div>
              </div>
            </div>

            {/* Mini Chart */}
            <MiniNiftyChart />

            {/* HIGH / LOW */}
            <div className="flex gap-5">
              <div
                className="flex-1 px-3 py-2 rounded-[10px]"
                style={{ background: "rgba(241,244,255,0.8)", border: "1px solid white" }}
              >
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#22c55e", textTransform: "uppercase" }}>High</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, color: "#0f172a" }}>22,525.20</p>
              </div>
              <div
                className="flex-1 px-3 py-2 rounded-[10px]"
                style={{ background: "rgba(241,244,255,0.8)", border: "1px solid white" }}
              >
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 600, color: "#ef4444", textTransform: "uppercase" }}>LOW</p>
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, color: "#0f172a" }}>22,345.10</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 2. SERVICES GRID ══════════ */}
      <section
        className="py-16"
        style={{ backgroundImage: "linear-gradient(0deg, #e1edff 16%, #ffffff 100%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-[24px] p-[33px] flex flex-col bg-white"
                style={{ border: "1px solid rgba(255,255,255,0.3)", backdropFilter: "blur(6px)" }}
              >
                {/* Icon */}
                <div
                  className="flex items-center justify-center rounded-[16px] mb-6"
                  style={{ background: "rgba(43,108,238,0.1)", width: 56, height: 56 }}
                >
                  <svg width={f.viewBox.split(" ")[2]} height={f.viewBox.split(" ")[3]} viewBox={f.viewBox} fill="none">
                    <defs>
                      <linearGradient id={`iconGrad-${f.title.replace(/\s+/g, "-")}`} x1="0" x2={f.viewBox.split(" ")[2]} y1="0" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0.3" stopColor="#105CAB" />
                        <stop offset="1" stopColor="#F47734" />
                      </linearGradient>
                    </defs>
                    <path d={f.iconPath} fill={`url(#iconGrad-${f.title.replace(/\s+/g, "-")})`} />
                  </svg>
                </div>
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 20, fontWeight: 700, color: "#111318", marginBottom: 12 }}>
                  {f.title}
                </h3>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, color: "#616f89", lineHeight: 1.625, marginBottom: "auto", paddingBottom: 12 }}>
                  {f.desc}
                </p>
                <Link
                  to={f.link}
                  className="flex items-center gap-2 pt-3"
                  style={{ textDecoration: "none" }}
                >
                  <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#4b5563" }}>
                    {f.linkText}
                  </span>
                  <svg width="11" height="11" viewBox="0 0 10.667 10.667" fill="none">
                    <path d={svgPaths.p2b41a9d0} fill="#4B5563" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 3. TRACK REAL-TIME PERFORMANCE ══════════ */}
      <section className="py-20" style={{ background: "white" }}>
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="flex items-center justify-between gap-12">
            {/* Left: Text */}
            <div style={{ width: "55%" }}>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ background: "linear-gradient(90deg, #105CAB 0%, #F97316 100%)" }}
              >
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 800, color: "white", letterSpacing: "1px", textTransform: "uppercase" }}>
                  PERFORMANCE INSIGHTS
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 48,
                  fontWeight: 800,
                  color: "#0f172a",
                  marginBottom: 20,
                  lineHeight: 1.1,
                  letterSpacing: "-1.5px"
                }}
              >
                Track Real-Time Performance
              </h2>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 18, color: "#64748b", lineHeight: 1.6, maxWidth: 540 }}>
                Compare the best-performing funds and calculate potential returns for your portfolio with institutional-grade precision tools.
              </p>
            </div>

            {/* Right: Buttons */}
            <div className="flex flex-col gap-4" style={{ width: "35%" }}>
              <button
                onClick={() => setActiveModal("consultation")}
                className="flex items-center justify-center gap-3 rounded-xl px-8 py-5 transition-all duration-300 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
                style={{ background: "#1e40af", border: "none", cursor: "pointer", width: "100%", boxShadow: "0 10px 25px -5px rgba(30,64,175,0.4)" }}
              >
                <LayoutGrid size={20} color="white" />
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "white" }}>
                  View Performance Table
                </span>
              </button>
              <button
                onClick={() => setActiveModal("calculator")}
                className="flex items-center justify-center gap-3 rounded-xl px-8 py-5 border-[1.5px] border-[#1e40af]/20 bg-white transition-all duration-300 hover:scale-[1.02] hover:bg-[#f8f9fb] active:scale-[0.98]"
                style={{ cursor: "pointer", width: "100%", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}
              >
                <Calculator size={20} color="#1e40af" />
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>
                  Open Returns Calculator
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 4. FULL MARKET SNAPSHOT ══════════ */}
      <section className="py-16" style={{ background: "white" }}>
        <div className="max-w-[1200px] mx-auto px-8">

          {/* Section header */}
          <div className="flex items-center justify-between px-2 mb-6">
            <div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 24, fontWeight: 700, color: "#0f172a", letterSpacing: -0.6, marginBottom: 2 }}>
                Market Snapshot
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>Real-time market performance data</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: "#d1fae5" }}>
              <div className="relative flex items-center justify-center w-2 h-2">
                <div className="absolute inset-0 rounded-full opacity-75" style={{ background: "#34d399" }} />
                <div className="rounded-full w-2 h-2" style={{ background: "#10b981" }} />
              </div>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 500, color: "#047857" }}>LIVE MARKET</span>
            </div>
          </div>

          {/* Main Card */}
          <div
            className="rounded-[24px] overflow-hidden"
            style={{ background: "white", border: "1px solid #e2e8f0", boxShadow: "0 1px 40px rgba(31,101,214,0.24)" }}
          >
            <div className="flex">

              {/* Chart Column */}
              <div className="flex-1 p-6 border-r border-[#f1f5f9]">
                {/* NIFTY 50 header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 20, fontWeight: 700, color: "#0f172a" }}>NIFTY 50</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 24, fontWeight: 700, color: "#0f172a" }}>23,454.05</p>
                      <div className="flex items-center gap-1">
                        <svg width="9" height="9" viewBox="0 0 9.33 9.33" fill="none">
                          <path d={svgPaths.p1f49bc80} fill="#059669" />
                        </svg>
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#059669", fontWeight: 500 }}>102.30 (0.44%)</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <button
                      className="px-4 py-2 rounded-[16px] text-white"
                      style={{
                        backgroundImage: "linear-gradient(153deg, #105cab, #1e1b4b)",
                        fontFamily: "Inter, sans-serif",
                        fontSize: 12,
                        fontWeight: 600,
                        border: "none",
                        cursor: "pointer",
                      }}
                    >
                      VIEW DETAILS
                    </button>
                    <div className="flex items-center gap-3">
                      {[["O:", "23,385"], ["H:", "23,480"], ["L:", "23,310"], ["C:", "23,351"]].map(([lbl, val]) => (
                        <span key={lbl} style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#94a3b8", fontWeight: 700, letterSpacing: -0.5 }}>
                          {lbl} <span style={{ color: "#475569" }}>{val}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Main Chart */}
                <MainNiftyChart />
              </div>

              {/* Stats Column */}
              <div className="flex flex-col gap-2 px-6 py-10 bg-white" style={{ width: 195 }}>
                {marketStats.slice(0, 5).map((s, i) => (
                  <div
                    key={i}
                    className="rounded-[22px] flex flex-col items-center justify-center py-3"
                    style={{
                      background: "white",
                      border: "1px solid #e2e8f0",
                      boxShadow: "0 4px 24px rgba(16,92,171,0.12)",
                      minHeight: 61,
                    }}
                  >
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 700, color: "#94a3b8", letterSpacing: -0.5, textTransform: "uppercase", textAlign: "center" }}>
                      {s.label}
                    </p>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", textAlign: "center" }}>
                      {s.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Other Key Indices */}
              <div className="flex flex-col gap-4 px-6 py-10 rounded-br-[24px] rounded-tr-[24px]" style={{ background: "white", width: 340, boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
                <div className="flex items-center gap-2">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <defs>
                      <linearGradient id="indicesIcon2" x1="0" x2="18" y1="9" y2="9" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1E40AF" />
                        <stop offset="1" stopColor="#F97316" />
                      </linearGradient>
                    </defs>
                    <path d={svgPaths.p4c2b800} fill="url(#indicesIcon2)" />
                  </svg>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>Other Key Indices</p>
                </div>
                {keyIndices.map((idx, j) => (
                  <div key={idx.name + j} className="flex items-center justify-between py-3 rounded-[16px]">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#334155", fontWeight: 500 }}>{idx.name}</span>
                    <div className="text-right">
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{idx.value}</p>
                      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: idx.positive ? "#059669" : "#e11d48" }}>{idx.change}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <svg width="13" height="12" viewBox="0 0 12.833 12.25" fill="none">
              <path d={svgPaths.p26f9d500} fill="#94A3B8" />
            </svg>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#64748b", textAlign: "center" }}>
              Market data is delayed by 15 minutes. Data provided for informational purposes only.
            </p>
          </div>
        </div>
      </section>

      {/* ══════════ 5. BOOK APPOINTMENT + BULLETIN + NEWS ══════════ */}
      <section className="py-16" style={{ background: "#f8f9fb" }}>
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="grid grid-cols-3 gap-6 items-stretch">

            {/* ── Book Appointment ── */}
            <div className="relative rounded-[14px] p-[29px] flex flex-col" style={{ background: "white", border: "1px solid #f1f5f9", boxShadow: "0 22px 44px -10px rgba(226,232,240,0.5)" }}>
              {/* decorative blurs */}
              <div className="absolute rounded-full pointer-events-none" style={{ background: "rgba(31,101,214,0.05)", filter: "blur(28px)", width: 111, height: 111, top: -21, right: -20 }} />
              <div className="absolute rounded-full pointer-events-none" style={{ background: "rgba(31,101,214,0.1)", filter: "blur(28px)", width: 111, height: 111, bottom: -22, left: -21 }} />

              <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 21, fontWeight: 700, color: "#0f172a", marginBottom: 20, position: "relative" }}>
                Book an Appointment
              </h3>

              <div className="flex flex-col relative" style={{ gap: 17 }}>
                {/* Full Name */}
                <div className="relative" style={{ height: 70 }}>
                  <span style={{ position: "absolute", top: 8, left: 3, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600, color: "#334155", zIndex: 1 }}>Full Name</span>
                  <input
                    placeholder="John Doe"
                    value={appointmentData["Name"] ?? ""}
                    onChange={(e) => setAppointmentData((prev) => ({ ...prev, Name: e.target.value }))}
                    style={{ position: "absolute", top: 23, left: 0, right: 0, width: "100%", padding: "15px", borderRadius: 21, border: "0.87px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, background: "white", outline: "none", boxSizing: "border-box", color: "#94a3b8" }}
                  />
                </div>

                {/* Mobile + City */}
                <div className="grid grid-cols-2" style={{ gap: 17 }}>
                  <div className="relative" style={{ height: 70 }}>
                    <span style={{ position: "absolute", top: 8, left: 3, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600, color: "#334155", zIndex: 1 }}>Mobile Number</span>
                    <input
                      placeholder="+1 (555) 000-000"
                      value={appointmentData["Mobile"] ?? ""}
                      onChange={(e) => setAppointmentData((prev) => ({ ...prev, Mobile: e.target.value }))}
                      style={{ position: "absolute", top: 23, left: 0, right: 0, width: "100%", padding: "15px", borderRadius: 21, border: "0.87px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, background: "white", outline: "none", boxSizing: "border-box", color: "#94a3b8" }}
                    />
                  </div>
                  <div className="relative" style={{ height: 70 }}>
                    <span style={{ position: "absolute", top: 8, left: 3, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600, color: "#334155", zIndex: 1 }}>City</span>
                    <input
                      placeholder="e.g. New York"
                      value={appointmentData["City"] ?? ""}
                      onChange={(e) => setAppointmentData((prev) => ({ ...prev, City: e.target.value }))}
                      style={{ position: "absolute", top: 23, left: 0, right: 0, width: "100%", padding: "15px", borderRadius: 21, border: "0.87px solid #e2e8f0", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, background: "white", outline: "none", boxSizing: "border-box", color: "#94a3b8" }}
                    />
                  </div>
                </div>

                {/* Investment Interest */}
                <div className="relative" style={{ height: 70 }}>
                  <span style={{ position: "absolute", top: 8, left: 3, fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 600, color: "#334155", zIndex: 1 }}>Investment Interest</span>
                  <div className="absolute flex items-center justify-between" style={{ top: 23, left: 0, right: 0, height: 47, borderRadius: 21, border: "0.87px solid #e2e8f0", background: "white", padding: "0 15px", cursor: "pointer" }}>
                    <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, color: "#0f172a" }}>Select an option</span>
                    <svg width="21" height="21" viewBox="0 0 20.88 20.88" fill="none">
                      <path d={svgPaths.p279da680} stroke="#6B7280" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.57" />
                    </svg>
                  </div>
                </div>

                {/* Request Callback */}
                <button
                  style={{ background: "#1e40af", color: "white", border: "none", borderRadius: 21, padding: "14px", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, cursor: "pointer", width: "100%", boxShadow: "0 8px 13px -3px rgba(31,101,214,0.3), 0 3px 5px -3px rgba(31,101,214,0.3)" }}
                >
                  Request Callback
                </button>
              </div>
            </div>

            {/* ── Bluechip Bulletin ── */}
            <div
              className="relative rounded-[16px] overflow-hidden flex flex-col"
              style={{ backgroundImage: "linear-gradient(114.952deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)", paddingTop: 32, paddingLeft: 32, paddingRight: 32, paddingBottom: 0 }}
            >
              {/* diagonal white shape */}
              <div className="absolute top-0 bottom-0 opacity-10 pointer-events-none" style={{ right: "-4.89%", width: "33.33%" }}>
                <svg className="w-full h-full" viewBox="0 0 126.22 564" fill="none" preserveAspectRatio="none">
                  <path d="M0 0H126.22V564L0 0" fill="white" />
                </svg>
              </div>

              {/* content */}
              <div className="relative flex flex-col gap-5 flex-1">
                {/* badge */}
                <div className="inline-flex items-center gap-2 self-start rounded-full px-3 py-1" style={{ background: "rgba(255,255,255,0.2)" }}>
                  <div className="rounded-full shrink-0" style={{ background: "#f97316", width: 8, height: 8 }} />
                  <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, fontWeight: 700, color: "white", letterSpacing: "1.2px", textTransform: "uppercase" }}>New Edition Available</span>
                </div>

                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 30, fontWeight: 700, color: "white", margin: 0, lineHeight: "36px" }}>
                  Bluechip Bulletin
                </h3>

                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, color: "#dbeafe", lineHeight: "26px", margin: 0 }}>
                  Stay ahead of the curve with our monthly dose of high-conviction investment ideas, market volatility analysis, and sectoral deep-dives curated by our CIO office.
                </p>
              </div>

              {/* Download button */}
              <div className="relative mt-5">
                <button
                  onClick={() => setActiveModal("bulletin")}
                  className="w-full flex items-center justify-center gap-2 rounded-[24px]"
                  style={{ background: "white", border: "none", height: 64, cursor: "pointer", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)" }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <defs>
                      <linearGradient id="dlBtnGrad" x1="0" x2="16" y1="8" y2="8" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1E40AF" />
                        <stop offset="1" stopColor="#F97316" />
                      </linearGradient>
                    </defs>
                    <path d={svgPaths.p1c92c780} fill="url(#dlBtnGrad)" />
                  </svg>
                  <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, background: "linear-gradient(90deg, #1e40af, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                    Download Copy
                  </span>
                </button>
              </div>

              {/* View Previous Editions */}
              <div className="py-5 text-center">
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "white", cursor: "pointer" }}>
                  View Previous Editions
                </span>
              </div>
            </div>

            {/* ── Market News ── */}
            <div className="rounded-[24px] flex flex-col gap-4" style={{ background: "white", border: "1px solid #e2e8f0", padding: 25 }}>
              {/* header */}
              <div className="flex items-center gap-2">
                <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
                  <defs>
                    <linearGradient id="newsIconGrad" x1="0" x2="17" y1="8.5" y2="8.5" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#1E40AF" />
                      <stop offset="1" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                  <path d={svgPaths.p26742100} fill="url(#newsIconGrad)" />
                </svg>
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>Market News</span>
              </div>

              {/* news items */}
              {[
                { month: "MAR", day: "15", badge: "Launch", title: "Multi-Asset Fund NFO opens" },
                { month: "MAR", day: "14", badge: "Update", title: "Tax planning guide FY 24-25" },
                { month: "MAR", day: "12", badge: "Launch", title: "Kotak Multi-Asset Active FoF NFO opens for subscription" },
                { month: "MAR", day: "10", badge: "Analysis", title: "Strait of Hormuz: Impact of energy shocks on Indian markets" },
                { month: "MAR", day: "09", badge: "Update", title: "New STT rates for F&O: Calculating your transaction costs" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start" style={{ borderBottom: i < 4 ? "1px solid #f8fafc" : "none", paddingBottom: i < 4 ? 12 : 0 }}>
                  <div className="flex-shrink-0 flex flex-col items-center justify-center rounded-[12px]" style={{ background: "#f1f5f9", width: 48, height: 48 }}>
                    <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 10, fontWeight: 700, color: "#0f172a", lineHeight: 1 }}>{item.month}</span>
                    <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", lineHeight: 1 }}>{item.day}</span>
                  </div>
                  <div className="relative flex flex-col" style={{ paddingTop: 2 }}>
                    <span className="inline-block px-[6px] rounded-[12px] w-fit" style={{ background: "rgba(31,101,214,0.1)", fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 8, fontWeight: 800, color: "#1f65d6", textTransform: "uppercase", lineHeight: "14px", marginBottom: 4 }}>
                      {item.badge}
                    </span>
                    <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, fontWeight: 600, color: "#0f172a", lineHeight: "16px" }}>{item.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 6. MOBILE APP CTA ══════════ */}
      <section className="py-16" style={{ background: "white" }}>
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="flex items-center gap-12">

            {/* Left: Copy */}
            <div className="flex flex-col gap-7 shrink-0" style={{ width: 370 }}>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full" style={{ background: "rgba(30,64,175,0.1)" }}>
                <svg width="10" height="12" viewBox="0 0 9.33333 11.6667" fill="none">
                  <path d={appSvgPaths.pf270e00} fill="#105CAB" />
                </svg>
                <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 10, fontWeight: 600, color: "#105cab" }}>
                  Secure. Fast. Global.
                </span>
              </div>
              {/* Heading */}
              <div>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 44, fontWeight: 800, color: "#0f172a", letterSpacing: -1.1, lineHeight: "48px", margin: 0 }}>
                  Invest Anytime.
                </p>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 44, fontWeight: 800, letterSpacing: -1.1, lineHeight: "48px", margin: 0 }}>
                  <span style={{ background: "linear-gradient(90deg, #105cab 30%, #f47734 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Anywhere</span>
                  <span style={{ background: "linear-gradient(90deg, #1e40af, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>.</span>
                </p>
              </div>
              {/* Store Buttons */}
              <div className="flex items-center gap-3">
                {/* App Store */}
                <button className="flex items-center gap-2.5 rounded-[11px] shrink-0" style={{ background: "#0f172a", border: "none", cursor: "pointer", padding: "11px 20px" }}>
                  <svg width="20" height="24" viewBox="0 0 24 24" fill="white" className="shrink-0">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                  <div className="text-left">
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 8, fontWeight: 700, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", margin: 0, lineHeight: "11px" }}>Download on the</p>
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "white", margin: 0, lineHeight: "16px" }}>App Store</p>
                  </div>
                </button>
                {/* Google Play */}
                <button className="flex items-center gap-2.5 rounded-[11px] shrink-0" style={{ background: "#0f172a", border: "none", cursor: "pointer", padding: "11px 20px" }}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="shrink-0">
                    <path d="M3 2.5 L3 12 L13 12 Z" fill="#4285F4" />
                    <path d="M3 12 L3 21.5 L13 12 Z" fill="#EA4335" />
                    <path d="M3 2.5 L21 12 L13 12 Z" fill="#34A853" />
                    <path d="M13 12 L21 12 L3 21.5 Z" fill="#FBBC04" />
                  </svg>
                  <div className="text-left">
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 8, fontWeight: 700, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", margin: 0, lineHeight: "11px" }}>Get it on</p>
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 14, fontWeight: 700, color: "white", margin: 0, lineHeight: "16px" }}>Google Play</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Right: Phone mockups */}
            <div className="flex-1 flex items-center justify-center">
              <div
                className="relative flex items-center justify-center"
                style={{ background: "rgba(241,245,249,0.75)", borderRadius: 120, width: 590, height: 320, padding: "0 30px" }}
              >
                {/* Left phone */}
                <div style={{ transform: "scale(0.83) translateX(12px)", transformOrigin: "center bottom", opacity: 0.72, zIndex: 1, marginRight: -34 }}>
                  <AppPhoneMockup />
                </div>
                {/* Center phone + floating card */}
                <div style={{ zIndex: 3, position: "relative" }}>
                  <AppPhoneMockup />
                  <div style={{ position: "absolute", bottom: 58, left: -70, background: "white", borderRadius: 7, padding: "7px 10px", boxShadow: "0 10px 20px -5px rgba(0,0,0,0.22)", border: "0.4px solid #f1f5f9", zIndex: 10, minWidth: 80 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                      <div style={{ background: "#d1fae5", borderRadius: 3, padding: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <svg width="8" height="8" viewBox="0 0 7 5.66667" fill="none">
                          <path d={appSvgPaths.p24e9d700} stroke="#00AF56" strokeLinecap="round" strokeLinejoin="round" />
                          <path d={appSvgPaths.p3ebf5d80} stroke="#00AF56" strokeLinecap="round" strokeLinejoin="round" />
                          <path d={appSvgPaths.p33d3fa00} stroke="#00AF56" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 5, fontWeight: 700, color: "#0f172a", margin: 0 }}>Dividend Paid</p>
                    </div>
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 5, color: "#64748b", margin: 0, lineHeight: "7px" }}>
                      You just received <span style={{ fontWeight: 700, color: "#10b981" }}>$142.50</span>
                    </p>
                    <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 4, color: "#94a3b8", margin: "2px 0 0" }}>Tap your NFT today.</p>
                  </div>
                </div>
                {/* Right phone */}
                <div style={{ transform: "scale(0.83) translateX(-12px)", transformOrigin: "center bottom", opacity: 0.72, zIndex: 1, marginLeft: -34 }}>
                  <AppPhoneMockup />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════ MODALS ══════════ */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-6"
          style={{ background: "rgba(15,23,42,0.55)", backdropFilter: "blur(4px)" }}
          onClick={() => setActiveModal(null)}
        >
          <div
            className="relative rounded-3xl shadow-2xl overflow-auto"
            style={{
              width: activeModal === "calculator" ? 520 : activeModal === "bulletin" ? 720 : 1110,
              maxWidth: "calc(100vw - 48px)",
              maxHeight: "calc(100vh - 48px)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Single close button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 z-10 flex items-center justify-center rounded-full"
              style={{ background: "rgba(0,0,0,0.08)", border: "none", cursor: "pointer", width: 36, height: 36 }}
            >
              <X size={16} color="#424653" />
            </button>

            {activeModal === "consultation" && <MutualFundSection />}
            {activeModal === "calculator" && <ModalContentShell />}
            {activeModal === "bulletin" && <MainModalContent />}
          </div>
        </div>
      )}
    </div>
  );
}
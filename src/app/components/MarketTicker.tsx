const tickerData = [
  { name: "NIFTY 50", value: "22,449.65", change: "+110.20 (0.49%)", positive: true },
  { name: "BAJFINANCE", value: "1,036.15", change: "+7.95 (0.77%)", positive: true },
  { name: "BEL", value: "436.00", change: "-5.15 (-1.17%)", positive: false },
  { name: "DRREDDY", value: "1,298.20", change: "+12.40 (0.96%)", positive: true },
  { name: "BHARTIARTL", value: "1,999.20", change: "+21.00 (1.06%)", positive: true },
  { name: "SENSEX", value: "74,005.94", change: "+364.55 (0.49%)", positive: true },
  { name: "RELIANCE", value: "2,945.60", change: "+75.45 (2.63%)", positive: true },
  { name: "INFY", value: "1,610.15", change: "+27.75 (1.75%)", positive: true },
];

export function MarketTicker() {
  return (
    <div className="w-full bg-white border-b border-gray-100 overflow-hidden" style={{ height: 32 }}>
      <div className="flex items-center h-full">
        <div className="ticker-wrap flex items-center h-full w-full overflow-hidden">
          <div
            className="flex items-center gap-8 h-full"
            style={{
              animation: "ticker-scroll 30s linear infinite",
              whiteSpace: "nowrap",
              display: "flex",
            }}
          >
            {[...tickerData, ...tickerData].map((item, index) => (
              <div key={index} className="flex items-center gap-2 flex-shrink-0">
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  {item.name}
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#0f172a",
                  }}
                >
                  {item.value}
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 500,
                    color: item.positive ? "#059669" : "#ef4444",
                  }}
                >
                  {item.change}
                </span>
                <span className="text-gray-300 mx-2">|</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

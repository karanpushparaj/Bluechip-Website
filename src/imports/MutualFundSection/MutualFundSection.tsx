import { useState } from "react";
import svgPaths from "./svg-ac26qwc1i7";

/* ─── Types ─── */
type PrimaryTab = "Equity" | "Debt" | "Hybrid" | "Others";

interface FundRow {
  name: string;
  plan: string;
  aum: string;
  y1: string;
  y3: string;
  y5: string;
  si: [string, string, string, string, string];
  positive: boolean;
}

/* ─── Data ─── */
const PRIMARY_TABS: PrimaryTab[] = ["Equity", "Debt", "Hybrid", "Others"];

const SUB_TABS: Record<PrimaryTab, string[]> = {
  Equity:  ["Index Funds", "Large Cap", "Mid Cap", "ETFs"],
  Debt:    ["Short Duration", "Medium Duration", "Long Duration", "Liquid"],
  Hybrid:  ["Aggressive", "Balanced", "Conservative", "Arbitrage"],
  Others:  ["ELSS", "Sectoral", "Thematic", "International"],
};

const TABLE_DATA: Record<PrimaryTab, FundRow[]> = {
  Equity: [
    { name: "Motilal Oswal Nifty 50 Index Fund",  plan: "Direct Plan", aum: "₹3,421",  y1: "22.4%", y3: "18.2%", y5: "16.5%", si: ["15.8%","15.8%","15.8%","15.8%","15.8%"], positive: true },
    { name: "HDFC Nifty 50 Index Fund",            plan: "Direct Plan", aum: "₹8,621",  y1: "21.9%", y3: "17.8%", y5: "16.2%", si: ["15.5%","15.5%","15.5%","15.5%","15.5%"], positive: true },
    { name: "UTI Nifty 50 Index Fund",             plan: "Direct Plan", aum: "₹5,234",  y1: "22.1%", y3: "18.0%", y5: "16.4%", si: ["15.7%","15.7%","15.7%","15.7%","15.7%"], positive: true },
  ],
  Debt: [
    { name: "HDFC Short Term Debt Fund",           plan: "Direct Plan", aum: "₹12,543", y1: "7.2%",  y3: "6.8%",  y5: "7.1%",  si: ["7.4%","7.4%","7.4%","7.4%","7.4%"],     positive: true },
    { name: "Kotak Bond Short Term Fund",          plan: "Direct Plan", aum: "₹9,871",  y1: "7.0%",  y3: "6.5%",  y5: "6.9%",  si: ["7.2%","7.2%","7.2%","7.2%","7.2%"],     positive: true },
    { name: "SBI Short Term Debt Fund",            plan: "Direct Plan", aum: "₹7,654",  y1: "6.8%",  y3: "6.3%",  y5: "6.7%",  si: ["7.0%","7.0%","7.0%","7.0%","7.0%"],     positive: true },
  ],
  Hybrid: [
    { name: "ICICI Pru Equity & Debt Fund",        plan: "Direct Plan", aum: "₹25,432", y1: "18.5%", y3: "15.2%", y5: "14.8%", si: ["14.2%","14.2%","14.2%","14.2%","14.2%"], positive: true },
    { name: "HDFC Balanced Advantage Fund",        plan: "Direct Plan", aum: "₹62,345", y1: "19.2%", y3: "16.1%", y5: "15.3%", si: ["14.8%","14.8%","14.8%","14.8%","14.8%"], positive: true },
    { name: "Axis Equity Hybrid Fund",             plan: "Direct Plan", aum: "₹8,912",  y1: "17.8%", y3: "14.6%", y5: "13.9%", si: ["13.5%","13.5%","13.5%","13.5%","13.5%"], positive: true },
  ],
  Others: [
    { name: "Mirae Asset Tax Saver Fund",          plan: "Direct Plan", aum: "₹21,543", y1: "20.3%", y3: "17.4%", y5: "18.1%", si: ["17.2%","17.2%","17.2%","17.2%","17.2%"], positive: true },
    { name: "Axis Long Term Equity Fund",          plan: "Direct Plan", aum: "₹32,124", y1: "15.2%", y3: "12.8%", y5: "16.4%", si: ["15.9%","15.9%","15.9%","15.9%","15.9%"], positive: true },
    { name: "DSP Tax Saver Fund",                  plan: "Direct Plan", aum: "₹12,342", y1: "18.9%", y3: "16.2%", y5: "17.5%", si: ["16.8%","16.8%","16.8%","16.8%","16.8%"], positive: true },
  ],
};

const COL_HEADERS = ["AUM (Cr.)", "1Y", "3Y", "5Y", "SI", "SI", "SI", "SI", "SI"];

export default function MutualFundSection() {
  const [activeTab, setActiveTab]       = useState<PrimaryTab>("Equity");
  const [activeSubTab, setActiveSubTab] = useState(0);

  const subTabs = SUB_TABS[activeTab];
  const rows    = TABLE_DATA[activeTab];

  return (
    <div className="bg-white relative rounded-[24px] w-full" data-name="Mutual Fund Section">
      <div className="content-stretch flex flex-col items-start p-[1.147px] relative rounded-[inherit] w-full">

        {/* ── Header / Title ── */}
        <div className="relative shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[1.147px] border-solid inset-0 pointer-events-none" />
          <div className="flex flex-col items-start pb-[35.752px] pt-[34.605px] px-[27.539px] relative w-full">
            <p
              className="not-italic relative shrink-0 text-[#0f172a] text-[23.07px] leading-[32.129px] w-full"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 700 }}
            >
              Category Wise Mutual Fund Returns (%)
            </p>
          </div>
        </div>

        {/* ── Primary Tabs (Equity / Debt / Hybrid / Others) ── */}
        <div className="bg-[#f1f8ff] relative shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[1.147px] border-solid inset-0 pointer-events-none" />
          <div className="flex gap-[36.719px] items-end overflow-clip px-[27.539px] relative w-full">
            {PRIMARY_TABS.map((tab) => {
              const active = tab === activeTab;
              return (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setActiveSubTab(0); }}
                  className="relative shrink-0 bg-transparent border-0 p-0 cursor-pointer"
                >
                  <div className="relative flex flex-col items-center justify-center pb-[20.654px] pt-[18.359px]">
                    {/* active underline */}
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 border-b-[2.295px] border-solid pointer-events-none transition-colors"
                      style={{ borderColor: active ? "#1f65d6" : "transparent" }}
                    />
                    <span
                      className="text-[16.064px] leading-[22.949px] transition-colors whitespace-nowrap"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 700,
                        color: active ? "#1f65d6" : "#64748b",
                      }}
                    >
                      {tab}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Sub Tabs / Filters ── */}
        <div className="relative shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-[#f1f5f9] border-b-[1.147px] border-solid inset-0 pointer-events-none" />
          <div className="flex gap-[9.18px] items-center pb-[19.506px] pt-[18.359px] px-[18.359px] relative w-full flex-wrap">
            {subTabs.map((sub, i) => {
              const active = i === activeSubTab;
              return (
                <button
                  key={sub}
                  onClick={() => setActiveSubTab(i)}
                  className="border-0 p-0 cursor-pointer bg-transparent"
                >
                  {active ? (
                    <div
                      className="relative rounded-[11473.449px] shrink-0"
                      style={{ backgroundImage: "linear-gradient(to right, #1e40af, #f97316)" }}
                    >
                      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.74px_-1.06px_0] rounded-[11473.449px] shadow-[0px_4.59px_6.885px_-1.147px_rgba(31,101,214,0.2),0px_2.295px_4.59px_-2.295px_rgba(31,101,214,0.2)]" />
                      <div className="flex flex-col items-center justify-center px-[18.359px] py-[6.885px] relative">
                        <span
                          className="text-[13.77px] leading-[18.359px] text-white whitespace-nowrap"
                          style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
                        >
                          {sub}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#f1f5f9] relative rounded-[11473.449px] shrink-0">
                      <div className="flex flex-col items-center justify-center px-[18.359px] py-[6.885px] relative">
                        <span
                          className="text-[13.77px] leading-[18.359px] text-[#475569] whitespace-nowrap"
                          style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
                        >
                          {sub}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Data Table ── */}
        <div className="relative shrink-0 w-full overflow-x-auto">
          <div className="flex flex-col items-start relative w-full" style={{ minWidth: 900 }}>

            {/* Header Row */}
            <div className="bg-[#f8fafc] relative shrink-0 w-full">
              <div className="flex flex-row items-center w-full">
                <div
                  className="flex items-center w-full px-[18.359px] py-[16.064px] gap-[27.539px] tracking-[0.6311px] uppercase text-[#64748b] text-[12.622px]"
                  style={{ fontFamily: "Inter, sans-serif", fontWeight: 700 }}
                >
                  {/* Scheme Name col */}
                  <div className="shrink-0 w-[300px]">
                    <p>Scheme Name</p>
                  </div>
                  {/* Numeric cols */}
                  <div className="flex items-center flex-1 justify-between">
                    {COL_HEADERS.map((h, i) => (
                      <div
                        key={i}
                        className="shrink-0 text-center"
                        style={{ width: i === 0 ? 90 : 62 }}
                      >
                        <p>{h}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Body Rows */}
            {rows.map((row, idx) => (
              <div
                key={idx}
                className="flex items-center w-full border-b border-[#f1f5f9] last:border-b-0"
              >
                {/* Scheme Name */}
                <div className="bg-white flex flex-col gap-[2.869px] items-start px-[18.359px] py-[18.359px] shrink-0 w-[300px]">
                  <p
                    className="text-[#0f172a] text-[15px] leading-[22.949px] whitespace-nowrap overflow-hidden text-ellipsis"
                    style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontWeight: 600, maxWidth: 270 }}
                  >
                    {row.name}
                  </p>
                  <p
                    className="text-[#94a3b8] text-[11.475px] leading-[22.949px]"
                    style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
                  >
                    {row.plan}
                  </p>
                </div>

                {/* Numeric Data */}
                <div className="flex items-center flex-1 justify-between px-[18.359px] py-[18.359px] gap-0">
                  {/* AUM */}
                  <div className="shrink-0 text-right" style={{ width: 90 }}>
                    <p
                      className="text-[#0f172a] text-[15px] leading-[22.949px]"
                      style={{ fontFamily: "Inter, sans-serif", fontWeight: 500 }}
                    >
                      {row.aum}
                    </p>
                  </div>
                  {/* Returns */}
                  {[row.y1, row.y3, row.y5, ...row.si].map((val, i) => (
                    <div key={i} className="shrink-0 text-right" style={{ width: 62 }}>
                      <p
                        className="text-[15px] leading-[22.949px]"
                        style={{
                          fontFamily: "Inter, sans-serif",
                          fontWeight: 700,
                          color: row.positive ? "#059669" : "#e11d48",
                        }}
                      >
                        {val}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer / Disclaimer ── */}
        <div className="relative shrink-0 w-full">
          <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[1.147px] inset-0 pointer-events-none" />
          <div className="flex items-center justify-between pb-[13.77px] pt-[14.917px] px-[27.539px] relative w-full">
            <p
              className="text-[#64748b] text-[11.475px] leading-[17.212px]"
              style={{ fontFamily: "Inter, sans-serif", fontWeight: 400 }}
            >
              {`* All returns are annualized for periods > 1 Year. Data as of 24 Oct 2023.`}
            </p>
          </div>
        </div>

      </div>
      {/* Outer border/shadow ring */}
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[1.147px] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1.147px_2.295px_0px_#e1edff]" />
    </div>
  );
}

import { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  RefreshCw,
  Download,
  TrendingUp,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router";

const historicalData = [
  {
    date: "01 Jan 2023",
    nav: "982.45",
    dividend: "0.00",
    units: "10.17",
    cumUnits: "1,012.45",
    sipAmount: "10,000",
    fundValue: "9,94,782",
  },
  {
    date: "01 Feb 2023",
    nav: "1,015.30",
    dividend: "0.00",
    units: "0.85",
    cumUnits: "1,022.30",
    sipAmount: "10,000",
    fundValue: "10,38,124",
  },
  {
    date: "01 Mar 2023",
    nav: "1,042.12",
    dividend: "2.50",
    units: "0.59",
    cumUnits: "1,031.89",
    sipAmount: "10,000",
    fundValue: "10,75,410",
  },
  {
    date: "01 Apr 2023",
    nav: "1,068.50",
    dividend: "0.00",
    units: "9.36",
    cumUnits: "1,041.25",
    sipAmount: "10,000",
    fundValue: "11,12,580",
  },
  {
    date: "01 May 2023",
    nav: "1,105.75",
    dividend: "0.00",
    units: "9.04",
    cumUnits: "1,050.29",
    sipAmount: "10,000",
    fundValue: "11,61,358",
  },
];

const graphData = [
  { date: "JAN 2019", fundValue: 1150000, invested: 1000000 },
  { date: "JAN 2020", fundValue: 1280000, invested: 1200000 },
  { date: "JAN 2021", fundValue: 1190000, invested: 1320000 },
  { date: "JAN 2022", fundValue: 1450000, invested: 1440000 },
  { date: "JAN 2023", fundValue: 1620000, invested: 1560000 },
  { date: "OCT 2023", fundValue: 1820000, invested: 1670000 },
];

const mutualFunds = [
  "Bluechip Large Cap Growth Fund",
  "Bluechip Mid Cap Fund",
  "Bluechip Small Cap Fund",
  "Bluechip Flexi Cap Fund",
  "Bluechip ELSS Fund",
  "Bluechip Multi Cap Fund",
  "Bluechip Value Fund",
  "Bluechip Focused Fund",
  "Bluechip Banking & Financial Services Fund",
  "Bluechip Technology Fund",
  "Bluechip Liquid Fund",
  "Bluechip Corporate Bond Fund",
];

const schemes = [
  "Direct Plan - Growth",
  "Regular Plan - Growth",
  "Direct Plan - IDCW (Payout)",
  "Regular Plan - IDCW (Payout)",
  "Direct Plan - IDCW (Reinvestment)",
  "Regular Plan - IDCW (Reinvestment)",
];

export function MutualFundPage() {
  const [investmentMode, setInvestmentMode] = useState<
    "SIP" | "Lumpsum"
  >("SIP");
  const [activeTab, setActiveTab] = useState<
    "details" | "graph"
  >("details");
  const [sipAmount, setSipAmount] = useState(10000);
  const [selectedFund, setSelectedFund] = useState(
    mutualFunds[0],
  );
  const [selectedScheme, setSelectedScheme] = useState(
    schemes[0],
  );
  const [startDate, setStartDate] = useState("01/01/2020");
  const [endDate, setEndDate] = useState("10/30/2023");
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = () => setCalculated(true);

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <Link to="/mutual-fund" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>MUTUAL FUND</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>RETURN CALCULATOR</span>
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4">
        <h1
          style={{
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: 30,
            fontWeight: 700,
            color: "#0f172a",
            marginBottom: 6,
          }}
        >
          Mutual Fund Return Calculator
        </h1>
        <p
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            color: "#64748b",
          }}
        >
          Simulate your potential returns with precision using
          historical fund performance data.
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        <div className={`grid grid-cols-1 ${calculated ? "lg:grid-cols-[1fr_340px]" : "lg:grid-cols-1 max-w-3xl mx-auto"} gap-6`}>
          {/* Calculator Form */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "white",
              border: "1px solid rgba(194,198,214,0.2)",
              boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            }}
          >
            <h2
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 18,
                fontWeight: 600,
                color: "#0f172a",
                marginBottom: 14,
              }}
            >
              Investment Parameters
            </h2>

            {/* SIP / Lumpsum Toggle */}
            <div
              className="inline-flex items-center p-1 rounded-lg mb-4"
              style={{ background: "#f1f5f9" }}
            >
              {(["SIP", "Lumpsum"] as const).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setInvestmentMode(mode)}
                  style={{
                    padding: "6px 20px",
                    borderRadius: 6,
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    fontWeight: 500,
                    background:
                      investmentMode === mode
                        ? "white"
                        : "transparent",
                    color:
                      investmentMode === mode
                        ? "#2563eb"
                        : "#64748b",
                    boxShadow:
                      investmentMode === mode
                        ? "0 1px 2px rgba(0,0,0,0.05)"
                        : "none",
                    transition: "all 0.15s",
                  }}
                >
                  {mode}
                </button>
              ))}
            </div>

            {/* Fund & Scheme Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Mutual Fund Name
                </label>
                <div className="relative">
                  <select
                    value={selectedFund}
                    onChange={(e) =>
                      setSelectedFund(e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "8px 13px",
                      borderRadius: 8,
                      border: "1px solid #e2e8f0",
                      fontFamily:
                        "Plus Jakarta Sans, sans-serif",
                      fontSize: 14,
                      color: "#0f172a",
                      background: "white",
                      appearance: "none",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    {mutualFunds.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    color="#6b7280"
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Scheme Name
                </label>
                <div className="relative">
                  <select
                    value={selectedScheme}
                    onChange={(e) =>
                      setSelectedScheme(e.target.value)
                    }
                    style={{
                      width: "100%",
                      padding: "8px 13px",
                      borderRadius: 8,
                      border: "1px solid #e2e8f0",
                      fontFamily:
                        "Plus Jakarta Sans, sans-serif",
                      fontSize: 14,
                      color: "#0f172a",
                      background: "white",
                      appearance: "none",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    {schemes.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    color="#6b7280"
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
              </div>
            </div>

            {/* Monthly SIP Amount */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                  }}
                >
                  {investmentMode === "SIP"
                    ? "Monthly SIP Amount"
                    : "Lumpsum Amount"}
                </label>
                <div
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg"
                  style={{
                    border: "1px solid #e2e8f0",
                    background: "white",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 14,
                      color: "#94a3b8",
                    }}
                  >
                    ₹
                  </span>
                  <input
                    type="number"
                    value={sipAmount}
                    onChange={(e) =>
                      setSipAmount(Number(e.target.value))
                    }
                    style={{
                      border: "none",
                      outline: "none",
                      fontFamily: "Inter, sans-serif",
                      fontSize: 15,
                      fontWeight: 600,
                      color: "#0f172a",
                      width: 80,
                      textAlign: "right",
                      background: "transparent",
                    }}
                  />
                </div>
              </div>
              <input
                type="range"
                min={500}
                max={100000}
                step={500}
                value={sipAmount}
                onChange={(e) =>
                  setSipAmount(Number(e.target.value))
                }
                style={{
                  width: "100%",
                  accentColor: "#105cab",
                }}
              />
              <div className="flex justify-between">
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    color: "#94a3b8",
                  }}
                >
                  ₹500
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    color: "#94a3b8",
                  }}
                >
                  ₹1,00,000
                </span>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
              <div>
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Inception Date (Fund)
                </label>
                <div
                  className="px-3 py-2 rounded-lg"
                  style={{
                    border: "1px solid #e2e8f0",
                    background: "#f8fafc",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: "#64748b",
                  }}
                >
                  12 Jan 2013
                </div>
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  Start Date
                </label>
                <input
                  type="date"
                  defaultValue="2020-01-01"
                  style={{
                    width: "100%",
                    padding: "8px 13px",
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <div>
                <label
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: "#334155",
                    display: "block",
                    marginBottom: 4,
                  }}
                >
                  End Date
                </label>
                <input
                  type="date"
                  defaultValue="2023-10-30"
                  style={{
                    width: "100%",
                    padding: "8px 13px",
                    borderRadius: 8,
                    border: "1px solid #e2e8f0",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                  }}
                />
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleCalculate}
                style={{
                  flex: 1,
                  background: "#105cab",
                  color: "white",
                  border: "none",
                  borderRadius: 12,
                  padding: "18px 24px",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow:
                    "0 10px 15px -3px #bfdbfe, 0 4px 6px -4px #bfdbfe",
                }}
              >
                Calculate Returns
              </button>
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  background: "transparent",
                  color: "#64748b",
                  border: "1px solid #e2e8f0",
                  borderRadius: 12,
                  padding: "10px 20px",
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 14,
                  cursor: "pointer",
                }}
                onClick={() => {
                  setSipAmount(10000);
                  setCalculated(false);
                }}
              >
                <RefreshCw size={14} />
                Reset Form
              </button>
            </div>
          </div>

          {/* Estimated Performance Card */}
          {calculated && (
            <div
              className="rounded-2xl p-5 flex flex-col animate-fade-in"
            style={{
              background:
                "#0F172A",
              border: "none",
            }}
          >
            <h3
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "rgba(255,255,255,0.75)",
                marginBottom: 14,
              }}
            >
              Estimated Performance
            </h3>

            <div className="mb-3">
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 11,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 4,
                }}
              >
                INVESTMENT VALUE (₹)
              </p>
              <div className="flex items-center gap-3">
                <p
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 24,
                    fontWeight: 800,
                    color: "white",
                  }}
                >
                  ₹14,82,492
                </p>
                <span
                  className="px-2 py-1 rounded-md flex items-center gap-1"
                  style={{
                    background: "#22c55e",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  <TrendingUp size={12} />
                  +28.4%
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div
                className="p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 10,
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 4,
                  }}
                >
                  UNITS PURCHASED
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  1,244.82
                </p>
              </div>
              <div
                className="p-3 rounded-xl"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 10,
                    color: "rgba(255,255,255,0.5)",
                    marginBottom: 4,
                  }}
                >
                  TOTAL INVESTED (₹)
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 15,
                    fontWeight: 700,
                    color: "white",
                  }}
                >
                  ₹11,50,000
                </p>
              </div>
            </div>

            <div
              className="p-3 rounded-xl mb-3"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 10,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 4,
                }}
              >
                TOTAL PROFIT
              </p>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#4ade80",
                }}
              >
                ₹3,32,492
              </p>
            </div>

            <div
              className="p-3 rounded-xl mb-3"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 10,
                  color: "rgba(255,255,255,0.5)",
                  marginBottom: 4,
                }}
              >
                ANNUALIZED (CAGR)
              </p>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#4ade80",
                }}
              >
                14.82%
              </p>
            </div>

            <div className="mt-auto flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Market NAV
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "white",
                  }}
                >
                  ₹1,190.92
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)",
                  }}
                >
                  Last Updated
                </span>
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 600,
                    color: "white",
                  }}
                >
                  27 Oct 2023
                </span>
              </div>
            </div>
          </div>
          )}
        </div>

        {/* Results Table Section */}
        {calculated && (
          <div className="animate-fade-in">
            <div
              className="mt-6 rounded-2xl"
              style={{
            background: "white",
            border: "1px solid rgba(194,198,214,0.2)",
            boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
            overflow: "hidden",
          }}
        >
          {/* Tab Switcher */}
          <div className="flex items-center gap-2 p-4 border-b border-gray-100">
            <button
              onClick={() => setActiveTab("details")}
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                border:
                  activeTab === "details"
                    ? "none"
                    : "1px solid #e2e8f0",
                cursor: "pointer",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                background:
                  activeTab === "details" ? "#105cab" : "white",
                color:
                  activeTab === "details" ? "white" : "#64748b",
              }}
            >
              View Detail Report
            </button>
            <button
              onClick={() => setActiveTab("graph")}
              style={{
                padding: "8px 20px",
                borderRadius: 8,
                border:
                  activeTab === "graph"
                    ? "none"
                    : "1px solid #e2e8f0",
                cursor: "pointer",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                background:
                  activeTab === "graph" ? "#105cab" : "white",
                color:
                  activeTab === "graph" ? "white" : "#64748b",
              }}
            >
              View Graph
            </button>
          </div>

          {activeTab === "details" ? (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Historical Performance Table
                </h3>
                <button
                  className="flex items-center gap-1.5"
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    color: "#105cab",
                    fontWeight: 600,
                  }}
                >
                  <Download size={14} />
                  Export
                </button>
              </div>
              <div className="overflow-x-auto">
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    fontFamily: "Inter, sans-serif",
                    minWidth: 800,
                  }}
                >
                  <thead>
                    <tr
                      style={{
                        borderBottom: "2px solid #e2e8f0",
                      }}
                    >
                      {[
                        "DATE",
                        "NAV (₹)",
                        "DIVIDEND (%)",
                        "SCHEME UNITS",
                        "CUMULATIVE UNITS",
                        "SIP AMOUNT",
                        "FUND VALUE (₹)",
                      ].map((h) => (
                        <th
                          key={h}
                          style={{
                            padding: "10px 12px",
                            textAlign: "left",
                            fontSize: 10,
                            fontWeight: 700,
                            color: "#94a3b8",
                            letterSpacing: 0.5,
                          }}
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {historicalData.map((row, i) => (
                      <tr
                        key={i}
                        style={{
                          borderBottom: "1px solid #f1f5f9",
                        }}
                      >
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#334155",
                          }}
                        >
                          {row.date}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#334155",
                          }}
                        >
                          {row.nav}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#334155",
                          }}
                        >
                          {row.dividend}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#105cab",
                            fontWeight: 500,
                          }}
                        >
                          {row.units}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#334155",
                          }}
                        >
                          {row.cumUnits}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            color: "#334155",
                          }}
                        >
                          {row.sipAmount}
                        </td>
                        <td
                          style={{
                            padding: "12px",
                            fontSize: 13,
                            fontWeight: 600,
                            color: "#0f172a",
                          }}
                        >
                          {row.fundValue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="text-center mt-4">
                <button
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 13,
                    color: "#105cab",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Load more history
                </button>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 17,
                    fontWeight: 700,
                    color: "#0f172a",
                  }}
                >
                  Investment Growth Chart
                </h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: "#22c55e" }}
                    />
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 12,
                        color: "#334155",
                      }}
                    >
                      Fund Value
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: "#3b82f6" }}
                    />
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 12,
                        color: "#334155",
                      }}
                    >
                      Invested Amount
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ height: 300, width: "100%" }}>
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                  minWidth={0}
                >
                  <AreaChart data={graphData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(226,232,240,0.5)"
                    />
                    <XAxis
                      dataKey="date"
                      tick={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 11,
                        fill: "#94a3b8",
                      }}
                    />
                    <YAxis
                      tick={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 11,
                        fill: "#94a3b8",
                      }}
                      tickFormatter={(v) =>
                        `₹${(v / 100000).toFixed(0)}L`
                      }
                    />
                    <Tooltip
                      formatter={(value: number) => [
                        `₹${value.toLocaleString()}`,
                        "",
                      ]}
                      contentStyle={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 12,
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="fundValue"
                      name="Fund Value"
                      stroke="#22c55e"
                      strokeWidth={2.5}
                      fill="rgba(34,197,94,0.15)"
                      dot={{ fill: "#22c55e", r: 4 }}
                    />
                    <Area
                      type="monotone"
                      dataKey="invested"
                      name="Invested Amount"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      fill="rgba(59,130,246,0.08)"
                      dot={{ fill: "#3b82f6", r: 4 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
          </div>
          </div>
        )}
      </div>
    </div>
  );
}
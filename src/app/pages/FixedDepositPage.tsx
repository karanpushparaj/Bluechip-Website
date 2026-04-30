import { useState } from "react";
import { Shield, CheckCircle, ChevronRight } from "lucide-react";

const schemes = [
  {
    id: 1,
    name: "SUNDARAM FINANCE",
    rating: "RATING: CRISIL AAA",
    effective: "Effective July 01, 2025",
    regular: [
      { period: 12, monthly: "6.50%", quarterly: "6.54%", halfYearly: "", yearly: "6.70%", cumulative: "6.70%" },
      { period: 24, monthly: "6.78%", quarterly: "6.82%", halfYearly: "", yearly: "7.00%", cumulative: "7.00%" },
      { period: 36, monthly: "6.78%", quarterly: "6.82%", halfYearly: "", yearly: "7.00%", cumulative: "7.00%" },
    ],
    senior: [
      { period: 12, monthly: "6.97%", quarterly: "7.01%", halfYearly: "", yearly: "7.20%", cumulative: "7.20%" },
      { period: 24, monthly: "7.25%", quarterly: "7.30%", halfYearly: "", yearly: "7.50%", cumulative: "7.50%" },
      { period: 36, monthly: "7.25%", quarterly: "7.30%", halfYearly: "", yearly: "7.50%", cumulative: "7.50%" },
    ],
  },
  {
    id: 2,
    name: "SUNDARAM HOME FINANCE",
    rating: "RATING: CRISIL AAA",
    effective: "Effective July 01, 2025",
    regular: [
      { period: 12, monthly: "6.50%", quarterly: "6.54%", halfYearly: "", yearly: "6.70%", cumulative: "6.70%" },
      { period: 24, monthly: "6.75%", quarterly: "6.79%", halfYearly: "", yearly: "6.90%", cumulative: "6.90%" },
      { period: 36, monthly: "6.90%", quarterly: "6.94%", halfYearly: "", yearly: "7.10%", cumulative: "7.10%" },
    ],
    senior: [
      { period: 12, monthly: "6.80%", quarterly: "6.84%", halfYearly: "", yearly: "7.00%", cumulative: "7.00%" },
      { period: 24, monthly: "7.10%", quarterly: "7.14%", halfYearly: "", yearly: "7.25%", cumulative: "7.25%" },
      { period: 36, monthly: "7.20%", quarterly: "7.24%", halfYearly: "", yearly: "7.35%", cumulative: "7.35%" },
    ],
  },
  {
    id: 3,
    name: "ICICI HOME FINANCE",
    rating: "RATING: CRISIL AAA",
    effective: "Effective June 01, 2025",
    regular: [],
    senior: [],
  },
  {
    id: 4,
    name: "BAJAJ FINANCE LTD",
    rating: "RATING: CRISIL AAA",
    effective: "Effective June 01, 2025",
    regular: [],
    senior: [],
  },
  {
    id: 5,
    name: "MAHINDRA FINANCE",
    rating: "RATING: CRISIL AAA",
    effective: "Effective June 01, 2025",
    regular: [],
    senior: [],
  },
];

const guidelines = [
  "*(Completed Age : 60 years on the Date of Deposit / Renewal)",
  "Please ensure to issue CTS-2010 compliant cheques.",
  "Cheques for the deposit should be issued by first depositor only.",
  "FATCA Declaration is mandatory for all Depositors.",
];

export function FixedDepositPage() {
  const [selectedScheme, setSelectedScheme] = useState(0);

  const scheme = schemes[selectedScheme];

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>FD & BONDS</span>
          <span style={{ color: "#94a3b8" }}>›</span>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#94a3b8" }}>FIXED DEPOSIT</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-4 text-center">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>
          Fixed <span style={{ background: "linear-gradient(90deg, #1e40af, #f97316)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Deposits</span>
        </h1>
        <div className="flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: "#e7f3ff" }}>
            <Shield size={12} color="#105cab" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#105cab" }}>CRISIL AAA Rated</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: "#eff6ff" }}>
            <CheckCircle size={12} color="#105cab" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#105cab" }}>Capital Protection</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          {/* Scheme List */}
          <div className="flex flex-col gap-2 overflow-x-auto pb-2 md:pb-0 lg:overflow-visible">
            <h3 className="font-sans text-sm font-bold text-[#0f172a] mb-2 px-1">
              Available Schemes
            </h3>
            <div className="flex lg:flex-col gap-2 min-w-max lg:min-w-0">
              {schemes.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setSelectedScheme(i)}
                  className="flex items-center justify-between p-3 md:p-4 rounded-xl text-left transition-all min-w-[200px] lg:min-w-0"
                  style={{
                    border: selectedScheme === i ? "none" : "1px solid #e2e8f0",
                    background: selectedScheme === i
                      ? "linear-gradient(135deg, #1e40af 0%, #1e1b4b 100%)"
                      : "white",
                    cursor: "pointer",
                  }}
                >
                  <div className="mr-3">
                    <p
                      style={{
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: 13,
                        fontWeight: 700,
                        color: selectedScheme === i ? "white" : "#0f172a",
                        margin: 0,
                      }}
                    >
                      {s.name}
                    </p>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 10,
                        color: selectedScheme === i ? "rgba(255,255,255,0.6)" : "#94a3b8",
                        margin: 0,
                        marginTop: 2,
                      }}
                    >
                      {s.rating}
                    </p>
                  </div>
                  <ChevronRight size={16} color={selectedScheme === i ? "white" : "#94a3b8"} className="hidden sm:block" />
                </button>
              ))}
            </div>
          </div>

          {/* Rate Table */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-100" style={{ borderLeft: "4px solid #1e40af" }}>
              <div className="ml-2">
                <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 16, fontWeight: 700, color: "#0f172a", margin: 0 }}>
                  {scheme.name} – Interest Rates
                </h3>
              </div>
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>{scheme.effective}</span>
            </div>

            <div className="p-6">
              {/* Regular Citizens */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ background: "#059669" }} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Regular Citizens
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Inter, sans-serif", minWidth: 600 }}>
                    <thead>
                      <tr style={{ background: "#f8fafc", borderRadius: 8 }}>
                        <th style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>Period (Months)</th>
                        <th colSpan={4} style={{ padding: "10px 16px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>
                          Non-Cumulative Payout
                        </th>
                        <th style={{ padding: "10px 16px", textAlign: "right", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>Cumulative Interest</th>
                      </tr>
                      <tr style={{ background: "#f8fafc" }}>
                        <th style={{ padding: "6px 16px", textAlign: "left", fontSize: 10, color: "#94a3b8" }}></th>
                        <th style={{ padding: "6px 16px", textAlign: "center", fontSize: 10, color: "#94a3b8" }}>MONTHLY</th>
                        <th style={{ padding: "6px 16px", textAlign: "center", fontSize: 10, color: "#94a3b8" }}>QUARTERLY</th>
                        <th style={{ padding: "6px 16px", textAlign: "center", fontSize: 10, color: "#94a3b8" }}>HALF-YEARLY</th>
                        <th style={{ padding: "6px 16px", textAlign: "center", fontSize: 10, color: "#94a3b8" }}>YEARLY</th>
                        <th style={{ padding: "6px 16px", textAlign: "right", fontSize: 10, color: "#94a3b8" }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {scheme.regular.map((row, i) => (
                        <tr key={i} style={{ borderBottom: "1px solid #f1f5f9" }}>
                          <td style={{ padding: "14px 16px", fontSize: 14, color: "#0f172a" }}>{row.period}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.monthly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.quarterly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>–</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.yearly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "right", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{row.cumulative}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Senior Citizens */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full" style={{ background: "#f97316" }} />
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: 0.5 }}>
                    Senior Citizens*
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "Inter, sans-serif", minWidth: 600 }}>
                    <thead>
                      <tr style={{ background: "#fff7ed" }}>
                        <th style={{ padding: "10px 16px", textAlign: "left", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>Period (Months)</th>
                        <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>MONTHLY</th>
                        <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>QUARTERLY</th>
                        <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>HALF-YEARLY</th>
                        <th style={{ padding: "10px 16px", textAlign: "center", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>YEARLY</th>
                        <th style={{ padding: "10px 16px", textAlign: "right", fontSize: 11, fontWeight: 600, color: "#94a3b8" }}>Cumulative Interest</th>
                      </tr>
                    </thead>
                    <tbody>
                      {scheme.senior.map((row, i) => (
                        <tr key={i} style={{ borderBottom: "1px solid #fef3e2" }}>
                          <td style={{ padding: "14px 16px", fontSize: 14, color: "#0f172a" }}>{row.period}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.monthly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.quarterly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>–</td>
                          <td style={{ padding: "14px 16px", textAlign: "center", fontSize: 14, color: "#334155" }}>{row.yearly}</td>
                          <td style={{ padding: "14px 16px", textAlign: "right", fontSize: 14, fontWeight: 700, color: "#0f172a" }}>{row.cumulative}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Important Guidelines */}
              <div
                className="p-5 rounded-xl"
                style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}
              >
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 13,
                    fontWeight: 700,
                    marginBottom: 12,
                    background: "linear-gradient(90deg, #1e40af, #f97316)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  IMPORTANT GUIDELINES
                </p>
                {guidelines.map((g, i) => (
                  <div key={i} className="flex items-start gap-2 mb-2">
                    <span style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#334155" }}>•</span>
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#334155", margin: 0 }}>{g}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import React from "react";
import { FileText, Download, Calendar, FileSpreadsheet, AlertCircle } from "lucide-react";

export function UserReportsPage() {
  const reports = [
    { id: 1, title: "Capital Gains Statement", desc: "Detailed report of short-term and long-term capital gains for tax filing.", icon: FileText, available: true },
    { id: 2, title: "Account Statement (Consolidated)", desc: "Complete overview of all your holdings and transactions across all asset classes.", icon: FileSpreadsheet, available: true },
    { id: 3, title: "Tax Saving Investments (ELSS)", desc: "Summary of investments eligible for deduction under Section 80C.", icon: FileText, available: true },
    { id: 4, title: "Dividend History", desc: "Record of all dividends earned during the selected financial year.", icon: FileSpreadsheet, available: true },
    { id: 5, title: "Portfolio Valuation Report", desc: "Current market value and absolute return of all active investments.", icon: FileText, available: false },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[28px] font-extrabold text-slate-900 mb-1" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          Reports & Statements
        </h1>
        <p className="text-[14px] text-slate-500 font-medium">Download essential documents for tax filing and portfolio tracking.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Generator Form */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-[16px] font-extrabold text-slate-900 mb-4" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
              Generate Custom Report
            </h2>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Report Type</label>
                <select className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500">
                  <option>Capital Gains Statement</option>
                  <option>Account Statement</option>
                  <option>Tax Saving Investments</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Financial Year</label>
                <select className="w-full h-11 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[13px] font-medium text-slate-700 outline-none focus:border-blue-500">
                  <option>FY 2025-2026</option>
                  <option>FY 2024-2025</option>
                  <option>FY 2023-2024</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Format</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="format" defaultChecked className="text-blue-600 focus:ring-blue-500" />
                    <span className="text-[13px] font-semibold text-slate-700">PDF Document</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="format" className="text-blue-600 focus:ring-blue-500" />
                    <span className="text-[13px] font-semibold text-slate-700">Excel (CSV)</span>
                  </label>
                </div>
              </div>

              <button className="w-full h-12 mt-2 bg-[#1e40af] text-white rounded-lg font-bold text-[14px] flex items-center justify-center gap-2 hover:bg-blue-800 transition-colors shadow-sm">
                <Download size={18} /> Generate & Download
              </button>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-100 rounded-xl p-5 flex items-start gap-3">
            <AlertCircle size={20} className="text-orange-500 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-[13px] font-bold text-orange-800 mb-1">Tax Filing Deadline Approaching</h3>
              <p className="text-[12px] font-medium text-orange-700/80">Ensure you download your Capital Gains statement for FY 2025-26 before July 31st to avoid late filing penalties.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Downloads */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="text-[16px] font-extrabold text-slate-900" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
                Quick Downloads
              </h2>
            </div>
            <div className="divide-y divide-slate-100">
              {reports.map((report) => (
                <div key={report.id} className={`flex flex-col sm:flex-row sm:items-center gap-4 p-5 ${!report.available ? 'opacity-60 grayscale' : 'hover:bg-slate-50 transition-colors'}`}>
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${report.available ? 'bg-blue-50 text-[#1e40af]' : 'bg-slate-100 text-slate-400'}`}>
                      <report.icon size={24} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-[15px] font-bold text-slate-800 mb-1 flex flex-wrap items-center gap-2">
                        {report.title}
                        {!report.available && <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 py-0.5 rounded uppercase tracking-wider whitespace-nowrap">Coming Soon</span>}
                      </h3>
                      <p className="text-[13px] font-medium text-slate-500 max-w-md">{report.desc}</p>
                    </div>
                  </div>
                  {report.available && (
                    <button className="w-full sm:w-auto h-10 px-6 rounded-lg border border-slate-200 text-[#1e40af] text-[13px] font-bold hover:bg-blue-50 hover:border-blue-200 transition-colors shrink-0">
                      Download
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

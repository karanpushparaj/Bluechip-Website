import React, { useState } from "react";
import { Briefcase, ArrowUpRight, ArrowDownRight, Filter, Search, Download } from "lucide-react";

export function UserPortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const portfolioData = [
    { name: "HDFC Mid-Cap Opportunities", type: "Mutual Fund", qty: "1,245.50", avg: "116.58", ltp: "148.20", invested: "1,45,200", current: "1,84,583", ret: "+27.1%", up: true },
    { name: "SBI Small Cap Fund", type: "Mutual Fund", qty: "850.25", avg: "112.23", ltp: "155.40", invested: "95,430", current: "1,32,128", ret: "+38.4%", up: true },
    { name: "Reliance Industries Ltd", type: "Equity", qty: "50", avg: "2450.00", ltp: "2985.50", invested: "1,22,500", current: "1,49,275", ret: "+21.8%", up: true },
    { name: "HDFC Bank Ltd", type: "Equity", qty: "100", avg: "1650.00", ltp: "1520.00", invested: "1,65,000", current: "1,52,000", ret: "-7.8%", up: false },
    { name: "Shriram Finance FD", type: "Corporate FD", qty: "1", avg: "100000", ltp: "108500", invested: "1,00,000", current: "1,08,500", ret: "+8.5%", up: true },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold text-slate-900 mb-1" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            My Portfolio
          </h1>
          <p className="text-[14px] text-slate-500 font-medium">Detailed breakdown of your current holdings.</p>
        </div>
        
        <div className="flex flex-row w-full md:w-auto gap-3 mt-2 md:mt-0">
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              className="h-10 pl-9 pr-4 w-full rounded-lg border border-slate-200 text-[13px] font-medium outline-none focus:border-blue-500"
            />
          </div>
          <button className="h-10 px-4 flex items-center justify-center gap-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 hover:bg-slate-50 shrink-0">
            <Filter size={16} /> <span className="hidden sm:inline">Filters</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto hide-scrollbar">
        {["all", "mutual_funds", "equity", "fixed_deposits"].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${
              activeFilter === filter 
                ? "bg-[#1e40af] text-white" 
                : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            {filter === "all" ? "All Assets" : filter.replace("_", " ").toUpperCase()}
          </button>
        ))}
      </div>

      {/* Portfolio Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Asset Name</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Qty/Units</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Avg Price</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">LTP / NAV</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Invested (₹)</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Current (₹)</th>
                <th className="py-4 px-6 text-[11px] font-bold text-slate-400 uppercase tracking-wider text-right">Returns</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {portfolioData
                .filter(item => {
                  if (activeFilter === "all") return true;
                  if (activeFilter === "mutual_funds") return item.type === "Mutual Fund";
                  if (activeFilter === "equity") return item.type === "Equity";
                  if (activeFilter === "fixed_deposits") return item.type === "Corporate FD";
                  return true;
                })
                .map((item, i) => (
                <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                  <td className="py-4 px-6">
                    <p className="text-[14px] font-bold text-slate-800">{item.name}</p>
                    <p className="text-[12px] font-medium text-slate-500">{item.type}</p>
                  </td>
                  <td className="py-4 px-6 text-[13px] font-semibold text-slate-600 text-right">{item.qty}</td>
                  <td className="py-4 px-6 text-[13px] font-semibold text-slate-600 text-right">₹{item.avg}</td>
                  <td className="py-4 px-6 text-[13px] font-semibold text-slate-600 text-right">₹{item.ltp}</td>
                  <td className="py-4 px-6 text-[13px] font-semibold text-slate-600 text-right">{item.invested}</td>
                  <td className="py-4 px-6 text-[14px] font-bold text-slate-800 text-right">{item.current}</td>
                  <td className="py-4 px-6 text-right">
                    <div className={`inline-flex items-center gap-1 text-[13px] font-extrabold ${item.up ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'} px-2 py-1 rounded`}>
                      {item.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                      {item.ret}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {portfolioData.filter(item => {
              if (activeFilter === "all") return true;
              if (activeFilter === "mutual_funds") return item.type === "Mutual Fund";
              if (activeFilter === "equity") return item.type === "Equity";
              if (activeFilter === "fixed_deposits") return item.type === "Corporate FD";
              return true;
            }).length === 0 && (
            <div className="py-12 text-center text-slate-500 font-medium text-[14px]">
              No assets found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

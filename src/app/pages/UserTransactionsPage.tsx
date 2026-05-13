import React, { useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Search, Filter, Download, Calendar } from "lucide-react";

export function UserTransactionsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const transactions = [
    { id: "TXN9023", title: "SIP Processed", desc: "Nippon India Small Cap Fund", date: "12 May 2026", amt: "₹5,000", status: "Success", type: "sip" },
    { id: "TXN9022", title: "Dividend Received", desc: "ITC Ltd.", date: "10 May 2026", amt: "+₹1,250", status: "Success", type: "dividend" },
    { id: "TXN9021", title: "Order Executed", desc: "Bought 50 shares of TCS @ ₹3,900", date: "05 May 2026", amt: "₹1,95,000", status: "Success", type: "buy" },
    { id: "TXN9020", title: "Lump Sum Invested", desc: "Parag Parikh Flexi Cap Fund", date: "28 Apr 2026", amt: "₹25,000", status: "Success", type: "invest" },
    { id: "TXN9019", title: "Order Executed", desc: "Sold 20 shares of Infosys @ ₹1,450", date: "15 Apr 2026", amt: "+₹29,000", status: "Success", type: "sell" },
    { id: "TXN9018", title: "SIP Failed", desc: "SBI Small Cap Fund (Insufficient Balance)", date: "10 Apr 2026", amt: "₹2,500", status: "Failed", type: "failed" },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-[28px] font-extrabold text-slate-900 mb-1" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            Transactions History
          </h1>
          <p className="text-[14px] text-slate-500 font-medium">View and download your recent account activity.</p>
        </div>
        
        <div className="flex flex-wrap gap-3 mt-2 md:mt-0">
          <button className="h-10 px-4 flex items-center gap-2 bg-white border border-slate-200 rounded-lg text-[13px] font-bold text-slate-600 hover:bg-slate-50">
            <Calendar size={16} /> Date Range
          </button>
          <button className="h-10 px-4 flex items-center gap-2 bg-[#1e40af] text-white rounded-lg text-[13px] font-bold hover:bg-blue-800 transition-colors">
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {["all", "sip", "buy_sell", "dividends"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full text-[13px] font-bold whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? "bg-slate-800 text-white" 
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab === "buy_sell" ? "Buy/Sell Orders" : tab === "all" ? "All Activity" : tab.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search transactions..." 
            className="h-10 pl-9 pr-4 w-full rounded-lg border border-slate-200 text-[13px] font-medium outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="divide-y divide-slate-100">
          {transactions
            .filter(item => {
              if (activeTab === "all") return true;
              if (activeTab === "sip") return ['sip', 'failed'].includes(item.type);
              if (activeTab === "buy_sell") return ['buy', 'sell', 'invest'].includes(item.type);
              if (activeTab === "dividends") return item.type === "dividend";
              return true;
            })
            .map((item, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-slate-50/50 transition-colors">
              <div className="flex items-start gap-4 flex-1">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                  item.type === 'dividend' || item.type === 'sell' ? 'bg-green-100 text-green-600' :
                  item.type === 'buy' || item.type === 'invest' ? 'bg-blue-100 text-[#1e40af]' :
                  item.type === 'failed' ? 'bg-red-100 text-red-600' :
                  'bg-orange-100 text-[#f97316]'
                }`}>
                  {item.type === 'dividend' || item.type === 'sell' ? <ArrowDownRight size={20} /> : 
                   item.type === 'sip' ? <Activity size={20} /> : 
                   item.type === 'failed' ? <ArrowUpRight size={20} /> :
                   <ArrowUpRight size={20} />}
                </div>
                <div>
                  <h3 className="text-[15px] font-bold text-slate-800 mb-0.5">{item.title}</h3>
                  <p className="text-[13px] font-medium text-slate-500 mb-1">{item.desc}</p>
                  <p className="text-[12px] font-semibold text-slate-400">ID: {item.id}</p>
                </div>
              </div>
              
              <div className="flex flex-row sm:flex-col justify-between sm:items-end sm:w-32 shrink-0 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0 mt-3 sm:mt-0">
                <p className={`text-[15px] font-extrabold ${item.type === 'dividend' || item.type === 'sell' ? 'text-green-600' : 'text-slate-800'}`}>
                  {item.amt}
                </p>
                <div className="text-right">
                  <p className="text-[12px] font-semibold text-slate-500">{item.date}</p>
                  <span className={`inline-block mt-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                    item.status === 'Success' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                  }`}>
                    {item.status}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {transactions.filter(item => {
              if (activeTab === "all") return true;
              if (activeTab === "sip") return ['sip', 'failed'].includes(item.type);
              if (activeTab === "buy_sell") return ['buy', 'sell', 'invest'].includes(item.type);
              if (activeTab === "dividends") return item.type === "dividend";
              return true;
            }).length === 0 && (
            <div className="py-12 text-center text-slate-500 font-medium text-[14px]">
              No transactions found in this category.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

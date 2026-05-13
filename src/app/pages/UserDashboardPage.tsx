import React, { useState } from "react";
import { Link } from "react-router";
import { 
  TrendingUp, 
  Wallet, 
  PieChart, 
  Activity, 
  ChevronRight, 
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Briefcase
} from "lucide-react";
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from "recharts";

const allocationData = [
  { name: "Mutual Funds", value: 65, color: "#1e40af" },
  { name: "Equity", value: 20, color: "#3b82f6" },
  { name: "Corporate FD", value: 10, color: "#f97316" },
  { name: "Bonds", value: 5, color: "#fcd34d" },
];

const performanceData = [
  { month: "Jan", value: 450000 },
  { month: "Feb", value: 462000 },
  { month: "Mar", value: 458000 },
  { month: "Apr", value: 475000 },
  { month: "May", value: 490000 },
  { month: "Jun", value: 512000 },
];

export function UserDashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-8">
        
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-[28px] font-extrabold text-slate-900 mb-1" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            Welcome back, Investor
          </h1>
          <p className="text-[14px] text-slate-500 font-medium">
            Here's a summary of your portfolio as of {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50 rounded-bl-full -z-0" />
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1e40af]">
                <Wallet size={18} />
              </div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Current Value</h3>
            </div>
            <div className="relative z-10">
              <p className="text-[24px] font-extrabold text-slate-900 mb-1">₹5,12,045</p>
              <div className="flex items-center gap-1 text-[12px] font-bold text-green-600 bg-green-50 w-max px-2 py-0.5 rounded">
                <ArrowUpRight size={12} />
                <span>+₹4,230 (0.8%) Today</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600">
                <Briefcase size={18} />
              </div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Invested Amount</h3>
            </div>
            <div className="relative z-10">
              <p className="text-[24px] font-extrabold text-slate-900 mb-1">₹4,50,000</p>
              <p className="text-[12px] font-semibold text-slate-400 mt-1">Base Capital</p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-green-50 rounded-bl-full -z-0" />
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <TrendingUp size={18} />
              </div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Absolute Return</h3>
            </div>
            <div className="relative z-10">
              <p className="text-[24px] font-extrabold text-green-600 mb-1">+₹62,045</p>
              <div className="flex items-center gap-1 text-[12px] font-bold text-green-600">
                <span>+13.78% Overall</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-orange-50 rounded-bl-full -z-0" />
            <div className="flex items-center gap-3 mb-4 relative z-10">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[#f97316]">
                <Activity size={18} />
              </div>
              <h3 className="text-[12px] font-bold text-slate-500 uppercase tracking-wider">Annualized (XIRR)</h3>
            </div>
            <div className="relative z-10">
              <p className="text-[24px] font-extrabold text-[#f97316] mb-1">15.4%</p>
              <p className="text-[12px] font-semibold text-slate-400 mt-1">Excellent Performance</p>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          
          {/* Asset Allocation */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm col-span-1 flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-[16px] font-extrabold text-slate-900" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>Asset Allocation</h2>
              <button className="text-[12px] font-bold text-[#1e40af] hover:text-blue-700">Details</button>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-center">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      stroke="none"
                    >
                      {allocationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      itemStyle={{ color: '#0f172a', fontWeight: 600, fontSize: '12px' }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 gap-3 mt-4">
                {allocationData.map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-[12px] font-semibold text-slate-600 truncate">{item.name}</span>
                    <span className="text-[12px] font-bold text-slate-900 ml-auto pl-2">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Portfolio Growth */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm col-span-1 lg:col-span-2 flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-[16px] font-extrabold text-slate-900" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>Portfolio Growth</h2>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-[11px] font-bold rounded bg-slate-100 text-slate-600 hover:bg-slate-200">1M</button>
                <button className="px-3 py-1 text-[11px] font-bold rounded bg-[#1e40af] text-white shadow-sm">6M</button>
                <button className="px-3 py-1 text-[11px] font-bold rounded bg-slate-100 text-slate-600 hover:bg-slate-200">1Y</button>
              </div>
            </div>
            <div className="p-5 flex-1 h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                    tickFormatter={(val) => `₹${val/1000}k`}
                    dx={-10}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    labelStyle={{ color: '#64748b', fontWeight: 600, fontSize: '12px', marginBottom: '4px' }}
                    itemStyle={{ color: '#1e40af', fontWeight: 700, fontSize: '14px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#1e40af" 
                    strokeWidth={3}
                    dot={{ fill: '#1e40af', strokeWidth: 2, r: 4, stroke: '#fff' }}
                    activeDot={{ r: 6, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Top Holdings */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-[16px] font-extrabold text-slate-900" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>Top Holdings</h2>
              <Link to="#" className="text-[12px] font-bold text-[#f97316] hover:text-orange-600 flex items-center gap-1">
                View All <ChevronRight size={14} />
              </Link>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="text-left py-3 px-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Fund Name</th>
                    <th className="text-right py-3 px-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Value</th>
                    <th className="text-right py-3 px-5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Returns</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    { name: "HDFC Mid-Cap Opportunities", val: "₹1,45,200", ret: "+24.5%", up: true },
                    { name: "SBI Small Cap Fund", val: "₹95,430", ret: "+32.1%", up: true },
                    { name: "ICICI Pru Bluechip", val: "₹1,20,500", ret: "+14.2%", up: true },
                    { name: "Axis Focused 25", val: "₹65,000", ret: "-2.4%", up: false },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-blue-50/30 transition-colors">
                      <td className="py-3 px-5 text-[13px] font-bold text-slate-800">{row.name}</td>
                      <td className="py-3 px-5 text-[13px] font-semibold text-slate-600 text-right">{row.val}</td>
                      <td className={`py-3 px-5 text-[13px] font-extrabold text-right ${row.up ? 'text-green-600' : 'text-red-500'}`}>
                        {row.ret}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="p-5 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-[16px] font-extrabold text-slate-900" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>Recent Activity</h2>
              <button className="text-[12px] font-bold text-slate-400 hover:text-slate-600"><Clock size={16}/></button>
            </div>
            <div className="p-2 flex-1">
              {[
                { title: "SIP Processed", desc: "Nippon India Small Cap", amt: "₹5,000", date: "Today", type: "sip" },
                { title: "Dividend Received", desc: "ITC Ltd.", amt: "+₹1,250", date: "Yesterday", type: "dividend" },
                { title: "Order Executed", desc: "Bought 50 shares of TCS", amt: "₹1,95,000", date: "10 May", type: "buy" },
                { title: "Lump Sum Invested", desc: "Parag Parikh Flexi Cap", amt: "₹25,000", date: "05 May", type: "invest" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    item.type === 'dividend' ? 'bg-green-100 text-green-600' :
                    item.type === 'buy' || item.type === 'invest' ? 'bg-blue-100 text-[#1e40af]' :
                    'bg-orange-100 text-[#f97316]'
                  }`}>
                    {item.type === 'dividend' ? <ArrowDownRight size={18} /> : 
                     item.type === 'sip' ? <Activity size={18} /> : 
                     <ArrowUpRight size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-bold text-slate-800 truncate">{item.title}</p>
                    <p className="text-[11px] font-semibold text-slate-400 truncate">{item.desc}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-[13px] font-extrabold ${item.type === 'dividend' ? 'text-green-600' : 'text-slate-800'}`}>
                      {item.amt}
                    </p>
                    <p className="text-[11px] font-semibold text-slate-400">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 border-t border-slate-100 text-center">
               <button className="text-[12px] font-bold text-[#1e40af] hover:underline">View All Transactions</button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

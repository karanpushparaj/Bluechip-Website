import { Link } from "react-router";
import { 
  ChevronRight, 
  MapPin, 
  Phone, 
  Download,
  Info,
  ShieldCheck,
  TrendingUp,
  FileText
} from "lucide-react";

const BOND_TERMS = [
  {
    id: "1",
    item: "Category of Investor",
    details: "Resident Individual, HUF.",
    remarks: "Non-Resident Indians (NRIs) are not eligible to invest in these bonds."
  },
  {
    id: "2",
    item: "Limit of investment",
    details: "Minimum ₹ 1000/- and in multiples of ₹ 1000/-.",
    remarks: "No maximum limit."
  },
  {
    id: "3",
    item: "Date of Issue of bonds",
    details: "Date of receipt of subscription in cash (up to ₹ 20,000/- only), or date of realization of cheque /draft / funds.",
    remarks: "---"
  },
  {
    id: "4",
    item: "Forms of Bonds",
    details: "Electronic form held in the Bond Ledger Account.",
    remarks: "Bond Ledger Account will be opened by the Receiving Office in the name of investor/s."
  },
  {
    id: "5",
    item: "Interest",
    details: "(i) Interest is payable semi-annually from the date of issue of bonds, up to 30th June / 31st December as the case may be, and thereafter half-yearly for period ending 30th June and 31st December on 1st July and 1st January respectively. (ii) The coupon rate payable for next half-year would be reset on 1st January 2024 and thereafter, every 1st July and 1st January.",
    remarks: "Half-yearly interest is payable on 1st January / 1st July. The coupon on 1st January 2024 shall be paid at 8.05%."
  },
  {
    id: "6",
    item: "Post Maturity Interest",
    details: "Post Maturity Interest is not payable",
    remarks: "---"
  },
  {
    id: "7",
    item: "Bank account",
    details: "It is mandatory for the investor/s to provide bank account details to facilitate payment of interest /maturity value directly to his/her/their bank account.",
    remarks: "---"
  },
  {
    id: "8",
    item: "Tax benefits",
    details: "Income from the bonds is taxable",
    remarks: "Tax will be deducted at source while interest is paid. If an exemption under the relevant provisions of the Income Tax Act, 1961 is obtained, it may be declared in the Application Form."
  },
  {
    id: "9",
    item: "Nomination Facility",
    details: "The sole Holder or all the joint holders may nominate one or more persons as nominee in accordance with the provisions of the Government Securities Act, 2006 (38 of 2006) and the Government Securities Regulation, 2007, published in Part III, Section 4 of the Gazette of India dated December 1, 2007.",
    remarks: "---"
  },
  {
    id: "10",
    item: "Maturity period",
    details: "7 years from the date of issuance.",
    remarks: "---"
  },
  {
    id: "11",
    item: "Premature redemption",
    details: "Facility is available to the eligible investors after Lock in period of 4, 5, and 6 years in the age bracket of 80 years and above, between 70 to 80 years and 60 to 70 years respectively",
    remarks: "Penalty charges @ 50% of last coupon payment."
  },
  {
    id: "12",
    item: "Transferability",
    details: "The bonds are not transferable.",
    remarks: "Transferability is limited to nominee(s)/legal heir in case of death of holder."
  },
  {
    id: "13",
    item: "Tradability / Advances",
    details: "The bonds are not tradable in the secondary market and also not eligible as collateral for availing loans.",
    remarks: "---"
  },
  {
    id: "14",
    item: "Application forms",
    details: "Available at designated branches of SBI, 11 Nationalised Banks and 4 Private Sector Banks.",
    remarks: "---"
  }
];

export function FloatingRateBondsPage() {
  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* Breadcrumb */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <Link to="/fd-bonds" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>FD & BONDS</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#1e40af" }}>FLOATING RATE SAVINGS BONDS</span>
        </div>
      </div>

      {/* Page Header */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-8 text-center mt-6">
        <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>
          Floating Rate Savings Bonds, 2020 (Taxable)
        </h1>
        <div className="w-20 h-1 bg-[#105cab] mx-auto rounded-full mb-4"></div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b", maxWidth: "800px", marginLeft: "auto", marginRight: "auto" }}>
          Secure your future with government-backed savings bonds offering attractive floating interest rates and semi-annual payouts.
        </p>
      </div>

      {/* Table Section */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-16">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr style={{ background: "linear-gradient(90deg, #1e3a8a, #105cab)" }}>
                  <th className="px-6 py-5 text-left text-[11px] font-bold text-white uppercase tracking-wider border-r border-white/10 w-[150px]">Item</th>
                  <th className="px-6 py-5 text-left text-[11px] font-bold text-white uppercase tracking-wider border-r border-white/10">Floating Rate Savings Bonds, 2020 (Taxable)</th>
                  <th className="px-6 py-5 text-left text-[11px] font-bold text-white uppercase tracking-wider">Remarks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {BOND_TERMS.map((term, index) => (
                  <tr key={term.id} className={`${index % 2 === 0 ? "bg-white" : "bg-slate-50/30"} hover:bg-blue-50/50 transition-colors`}>
                    <td className="px-6 py-5 text-[12px] font-bold text-[#1e40af] border-r border-slate-100 align-top">
                      {term.id}. {term.item}
                    </td>
                    <td className="px-6 py-5 text-[13px] text-slate-700 leading-relaxed border-r border-slate-100 align-top">
                      {term.details}
                    </td>
                    <td className="px-6 py-5 text-[12px] text-slate-500 italic leading-relaxed align-top">
                      {term.remarks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Support Section */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-8 p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
           <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center text-[#105cab]">
                 <ShieldCheck size={32} />
              </div>
              <div>
                 <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>RBI Sovereign Safety</h3>
                 <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748b", margin: 0 }}>100% Capital protection with government guarantee.</p>
              </div>
           </div>
           <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-[#105cab] text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg flex items-center gap-2">
                 <Phone size={18} /> Request Call Back
              </button>
              <button className="px-6 py-3 bg-white border border-slate-200 text-[#105cab] font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2">
                 <MapPin size={18} /> Locate Nearest Branch
              </button>
           </div>
        </div>
        
        <div className="mt-8 text-center">
           <p className="text-[11px] text-slate-400 uppercase font-bold tracking-widest">
              Support Helpline: 1800-22-6465 | support@bluechipindia.co.in
           </p>
        </div>
      </div>
    </div>
  );
}

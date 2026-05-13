import { 
  ChevronRight, 
  HelpCircle, 
  Search, 
  ChevronDown,
  MessageSquare,
  PhoneCall,
  Mail
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQPageProps {
  title: string;
  faqs: FAQItem[];
  type: "Mutual Fund" | "Fixed Deposit";
}

export function FAQPage({ title, faqs, type }: FAQPageProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.filter(f => 
    f.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    f.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8" }}>KNOWLEDGE CENTER</span>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>{title}</span>
        </div>
      </div>

      {/* ── Hero Section ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 mb-10 mt-6">
        <div className="bg-white rounded-[32px] p-8 md:p-12 border border-slate-200 shadow-xl text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-orange-500 to-blue-600" />
           <div className="max-w-2xl mx-auto relative z-10">
              <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 36, fontWeight: 800, color: "#0f172a", marginBottom: 16 }}>
                 {title}
              </h1>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#64748b", lineHeight: "1.6", marginBottom: 32 }}>
                 Find answers to frequently asked questions about {type} investments at Bluechip. 
              </p>
              
              <div className="relative max-w-lg mx-auto">
                 <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                 <input 
                    type="text" 
                    placeholder="Search for questions..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:bg-white focus:border-blue-400 focus:shadow-lg focus:shadow-blue-900/5 transition-all text-sm font-medium"
                 />
              </div>
           </div>
        </div>
      </div>

      {/* ── FAQ Content ── */}
      <div className="max-w-[800px] mx-auto px-4 md:px-8 pb-20">
         <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                   <button 
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                      className="w-full px-6 py-5 flex items-center justify-between text-left group"
                   >
                      <span style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 15, fontWeight: 700, color: openIndex === i ? "#1e40af" : "#0f172a" }}>
                         {faq.question}
                      </span>
                      <ChevronDown size={20} className={`text-slate-400 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} />
                   </button>
                   {openIndex === i && (
                     <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-300">
                        <div className="pt-2 border-t border-slate-50">
                           <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: "1.7" }}>
                              {faq.answer}
                           </p>
                        </div>
                     </div>
                   )}
                </div>
              ))
            ) : (
              <div className="text-center py-20">
                 <HelpCircle size={48} className="mx-auto text-slate-200 mb-4" />
                 <p className="text-slate-500 font-medium">No results found for "{searchQuery}"</p>
              </div>
            )}
         </div>

         {/* Support Section */}
         <div className="mt-16 p-8 bg-blue-900 rounded-[32px] text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="relative z-10">
               <h3 className="text-xl font-bold mb-2">Still have questions?</h3>
               <p className="text-blue-100/70 text-sm">Our expert financial advisors are here to help you.</p>
            </div>
            <div className="flex flex-wrap gap-4 relative z-10">
               <button className="h-12 px-6 bg-white text-blue-900 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-50 transition-colors">
                  <PhoneCall size={18} /> Call Helpline
               </button>
               <button className="h-12 px-6 bg-blue-800 text-white border border-white/20 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-colors">
                  <Mail size={18} /> Email Us
               </button>
            </div>
            <div className="absolute -right-10 -bottom-10 opacity-10">
               <MessageSquare size={160} />
            </div>
         </div>
      </div>
    </div>
  );
}

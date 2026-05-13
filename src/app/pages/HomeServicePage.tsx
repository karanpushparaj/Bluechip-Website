import { 
  ChevronRight,
  ShieldCheck,
  PhoneCall,
  Send,
  RotateCcw
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

export function HomeServicePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    emailId: "",
    city: "",
    pinCode: "",
    address: "",
    enquiry: ""
  });

  const handleClear = () => {
    setFormData({
      fullName: "",
      mobileNumber: "",
      emailId: "",
      city: "",
      pinCode: "",
      address: "",
      enquiry: ""
    });
  };

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh", paddingBottom: 40 }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-4 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#1e40af" }}>HOME SERVICE</span>
        </div>
      </div>

      {/* ── Form Container ── */}
      <section className="mt-4 px-4">
        <div className="max-w-[650px] mx-auto bg-white rounded-[24px] border border-slate-100 shadow-2xl shadow-blue-900/5 p-6 md:p-8">
          
          {/* Header */}
          <div className="text-center mb-6">
            <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, color: "#0f172a", marginBottom: 8 }}>
              Request Home Advice
            </h1>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b" }}>
              Fill out the form below and our experts will get back to you within 24 hours.
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Full Name</label>
              <input 
                type="text" 
                placeholder="Enter your name" 
                className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
            </div>

            {/* Mobile & Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="Enter mobile number" 
                  className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                  value={formData.mobileNumber}
                  onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Email ID</label>
                <input 
                  type="email" 
                  placeholder="enter your email" 
                  className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                  value={formData.emailId}
                  onChange={(e) => setFormData({...formData, emailId: e.target.value})}
                />
              </div>
            </div>

            {/* City & Pin Code */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">City</label>
                <input 
                  type="text" 
                  placeholder="Enter your City" 
                  className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Pin Code</label>
                <input 
                  type="text" 
                  placeholder="eg: 606606" 
                  className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                  value={formData.pinCode}
                  onChange={(e) => setFormData({...formData, pinCode: e.target.value})}
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Address</label>
              <input 
                type="text" 
                placeholder="Street Address, P.O. Box" 
                className="w-full h-11 px-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300"
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
              />
            </div>

            {/* Enquiry */}
            <div>
              <label className="block text-[10px] font-extrabold text-slate-800 uppercase tracking-widest mb-1.5">Enquiry</label>
              <textarea 
                placeholder="How can we help you with your home insurance needs?" 
                className="w-full h-24 p-4 bg-white border border-slate-200 rounded-xl outline-none focus:border-blue-500 transition-all text-sm placeholder:text-slate-300 resize-none"
                value={formData.enquiry}
                onChange={(e) => setFormData({...formData, enquiry: e.target.value})}
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button className="flex-1 h-12 bg-gradient-to-r from-[#1e40af] to-[#f97316] text-white rounded-full font-bold text-base hover:scale-[1.01] active:scale-[0.99] transition-all shadow-lg shadow-blue-900/10">
                Submit Request
              </button>
              <button 
                onClick={handleClear}
                className="w-24 h-12 bg-white border border-slate-200 text-[#0f172a] rounded-full font-bold text-base hover:bg-slate-50 transition-all"
              >
                Clear
              </button>
            </div>

            {/* Footer Features */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-50">
               <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-blue-600">
                    <ShieldCheck size={20} />
                  </div>
                  <div>
                    <h4 className="text-[12px] font-bold text-[#0f172a]">Secure Consultation</h4>
                    <p className="text-[10px] text-slate-400">Your data is encrypted and protected.</p>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-orange-600">
                    <PhoneCall size={20} />
                  </div>
                  <div className="text-right md:text-left">
                    <h4 className="text-[12px] font-bold text-[#0f172a]">24/7 Support</h4>
                    <p className="text-[10px] text-slate-400">Call anytime at 1-800-BLUECHIP</p>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

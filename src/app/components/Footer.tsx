import { useState } from "react";
import logo from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";
import { 
  Twitter, 
  Instagram, 
  Linkedin, 
  MapPin, 
  Phone, 
  Mail, 
  Send 
} from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="w-full" style={{ background: "#0b1120", borderTop: "1px solid rgba(30,58,138,0.3)" }}>
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 pt-10 pb-5">

        {/* ── Main Grid ── */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 items-start mb-8">
          {/* Brand Column */}
          <div className="flex flex-col gap-4 col-span-2 lg:col-span-3">
            <img src={logo} alt="Bluechip Logo" className="h-8 md:h-10 w-auto object-contain object-left" />
            <p className="font-sans text-[13px] text-[#94a3b8] leading-relaxed m-0">
              Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors. Serving millions since 1989.
            </p>
            <div className="flex items-center gap-3">
              {[
                { id: "tw", Icon: Twitter },
                { id: "ig", Icon: Instagram },
                { id: "li", Icon: Linkedin },
              ].map((s) => (
                <a key={s.id} href="#" className="flex items-center justify-center rounded-full shrink-0 bg-slate-800/60 w-8 h-8 transition-colors hover:bg-[#105cab]">
                  <s.Icon size={16} color="white" />
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
            <p className="font-sans text-[13px] font-bold text-white m-0">Company</p>
            <div className="flex flex-col gap-2.5">
              {["About Us", "Mutual Funds", "FD & Bonds", "Equity", "Careers", "Branch Locator"].map((item) => (
                <a key={item} href="#" className="font-sans text-[13px] text-[#94a3b8] no-underline hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links 1 */}
          <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
            <p className="font-sans text-[13px] font-bold text-white m-0">Markets</p>
            <div className="flex flex-col gap-2.5">
              {["NSE", "BSE", "CDSL", "NCDEX", "MCX"].map((item) => (
                <a key={item} href="#" className="font-sans text-[13px] text-[#94a3b8] no-underline hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links 2 */}
          <div className="flex flex-col gap-4 col-span-1 lg:col-span-2">
            <p className="font-sans text-[13px] font-bold text-white m-0">Regulatory</p>
            <div className="flex flex-col gap-2.5">
              {["SEBI", "RBI", "RIDA", "AMFI"].map((item) => (
                <a key={item} href="#" className="font-sans text-[13px] text-[#94a3b8] no-underline hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-4 col-span-2 md:col-span-1 lg:col-span-3">
            <p className="font-sans text-[13px] font-bold text-white m-0">Contact Us</p>
            <div className="flex flex-col gap-2.5">
              <div className="flex gap-2 items-start">
                <MapPin size={14} color="#105CAB" className="shrink-0 mt-0.5" />
                <p className="font-sans text-xs text-[#94a3b8] leading-relaxed m-0">
                  101, 1st Floor, Majithia Chambers, Abdul Razzak Allana Marg, Fort, Mumbai MH 400001.
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#94a3b8] text-xs">
                <Phone size={14} color="#105CAB" className="shrink-0" />
                <span>+1 (800) 555-INVEST</span>
              </div>
              <div className="flex gap-2 items-center text-[#94a3b8] text-xs">
                <Mail size={14} color="#105CAB" className="shrink-0" />
                <span>support@bluechip.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-2 pt-3 border-t border-slate-800">
              <p className="font-sans text-[10px] font-bold text-slate-500 tracking-wider uppercase m-0">
                Subscribe to Newsletter
              </p>
              <div className="flex h-[38px]">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="flex-1 px-3 bg-slate-800 border-none rounded-l-md outline-none text-xs text-slate-400 font-sans"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="bg-[#105cab] border-none rounded-r-md px-3 cursor-pointer flex items-center justify-center shrink-0 transition-opacity hover:opacity-90">
                  <Send size={14} color="white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="flex flex-col md:flex-row items-center justify-between py-4 gap-4" style={{ borderTop: "1px solid #1e293b" }}>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 md:gap-5">
            {["Privacy Policy", "Terms of Service", "Disclaimer", "Feedback"].map((item) => (
              <a key={item} href="#" className="font-sans text-xs text-slate-500 no-underline hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
          <p className="font-sans text-xs text-slate-600 text-center md:text-left m-0">
            © 2024 Bluechip Corporate Investment Centre Pvt Ltd. All rights reserved.
          </p>
        </div>

        {/* ── AMFI Banner ── */}
        <div
          className="flex items-center justify-center rounded-[6px] mb-4"
          style={{ background: "rgba(15,23,42,0.5)", border: "1px solid rgba(30,41,59,0.5)", padding: "10px 24px" }}
        >
          <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, color: "#64748b", textAlign: "center", margin: 0 }}>
            AMFI Registered Mutual Fund Distributor. Register Number - ARN-0016, Date of initial Registration - 19/02/2002, Valid upto - 18/02/2027
          </p>
        </div>

        {/* ── Data Partners ── */}
        <div className="flex flex-col items-center gap-2 mb-4">
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 10, color: "#475569", fontWeight: 600 }}>Data Partners</p>
          <div className="flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
            <span style={{ color: "white", fontSize: 12, fontWeight: 800 }}>ACCORD FINTECH</span>
            <span style={{ color: "white", fontSize: 12, fontWeight: 800 }}>ICRA ANALYTICS</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

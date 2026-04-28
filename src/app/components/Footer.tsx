import { useState } from "react";
import logo from "figma:asset/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";
import svgPaths from "../../imports/13/svg-hln3mtpqar";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="w-full" style={{ background: "#0b1120", borderTop: "1px solid rgba(30,58,138,0.3)" }}>
      <div className="max-w-[1280px] mx-auto px-8 pt-10 pb-5">

        {/* ── Main Grid ── */}
        <div className="flex gap-10 items-start mb-8">

          {/* Brand Column */}
          <div className="flex flex-col gap-4 shrink-0" style={{ width: 310 }}>
            <img src={logo} alt="Bluechip Logo" style={{ height: 38, width: "auto", objectFit: "contain", objectPosition: "left" }} />
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, color: "#94a3b8", lineHeight: "20px", margin: 0 }}>
              Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors. Serving millions since 1989.
            </p>
            <div className="flex items-center gap-3">
              {[
                { id: "tw", path: svgPaths.p330a0740, vb: "0 0 20 20" },
                { id: "ig", path: svgPaths.p198ba080, vb: "0 0 20 20" },
                { id: "li", path: svgPaths.p213de800, vb: "0 0 20 20" },
              ].map((s) => (
                <a key={s.id} href="#" className="flex items-center justify-center rounded-full shrink-0" style={{ background: "rgba(30,41,59,0.6)", width: 32, height: 32 }}>
                  <svg width="15" height="15" viewBox={s.vb} fill="none">
                    <path d={s.path} fill="white" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Company */}
          <div className="flex flex-col gap-4 shrink-0" style={{ width: 110 }}>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Company</p>
            <div className="flex flex-col gap-2.5">
              {["About Us", "Mutual Funds", "FD & Bonds", "Equity", "Careers", "Branch Locator"].map((item) => (
                <a key={item} href="#" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, color: "#94a3b8", textDecoration: "none", lineHeight: "18px" }}>
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links 1 */}
          <div className="flex flex-col gap-4 shrink-0" style={{ width: 100 }}>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Useful Links</p>
            <div className="flex flex-col gap-2.5">
              {["NSE", "BSE", "CDSL", "NCDEX", "MCX"].map((item) => (
                <a key={item} href="#" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, color: "#94a3b8", textDecoration: "none", lineHeight: "18px" }}>
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links 2 */}
          <div className="flex flex-col gap-4 shrink-0" style={{ width: 100 }}>
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Useful Links</p>
            <div className="flex flex-col gap-2.5">
              {["SEBI", "RBI", "RIDA", "AMFI"].map((item) => (
                <a key={item} href="#" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, color: "#94a3b8", textDecoration: "none", lineHeight: "18px" }}>
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Us */}
          <div className="flex flex-col gap-4 flex-1">
            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 13, fontWeight: 700, color: "white", margin: 0 }}>Contact Us</p>
            <div className="flex flex-col gap-2.5">
              <div className="flex gap-2 items-start">
                <svg width="12" height="14" viewBox="0 0 13.3594 16.377" fill="none" className="shrink-0 mt-0.5">
                  <path d={svgPaths.p34411a80} fill="#105CAB" />
                </svg>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#94a3b8", lineHeight: "18px", margin: 0 }}>
                  101, 1st Floor, Majithia Chambers, Abdul Razzak Allana Marg, Fort, Mumbai MH 400001.
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <svg width="13" height="13" viewBox="0 0 14.9663 14.9663" fill="none" className="shrink-0">
                  <path d={svgPaths.p6c85c00} fill="#105CAB" />
                </svg>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#94a3b8", margin: 0 }}>+1 (800) 555-INVEST</p>
              </div>
              <div className="flex gap-2 items-center">
                <svg width="14" height="12" viewBox="0 0 16.6406 13.3594" fill="none" className="shrink-0">
                  <path d={svgPaths.p1308f500} fill="#105CAB" />
                </svg>
                <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#94a3b8", margin: 0 }}>support@bluechip.com</p>
              </div>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#64748b", margin: 0 }}>
                <span style={{ fontWeight: 700 }}>CIN:</span> U65990MH1996PTC096899
              </p>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col gap-2 pt-3" style={{ borderTop: "1px solid #1e293b" }}>
              <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 10, fontWeight: 700, color: "#64748b", letterSpacing: "1px", textTransform: "uppercase", margin: 0 }}>
                Subscribe to Newsletter
              </p>
              <div className="flex" style={{ height: 38 }}>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    flex: 1,
                    padding: "0 14px",
                    background: "#1e293b",
                    border: "none",
                    borderRadius: "6px 0 0 6px",
                    outline: "none",
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 12,
                    color: "#6b7280",
                  }}
                />
                <button
                  style={{
                    background: "#105cab",
                    border: "none",
                    borderRadius: "0 6px 6px 0",
                    padding: "0 14px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="13" height="11" viewBox="0 0 14.5811 12.7103" fill="none">
                    <path d={svgPaths.p383c8b00} fill="white" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="flex items-center justify-between py-4" style={{ borderTop: "1px solid #1e293b" }}>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Disclaimer", "Feedback"].map((item) => (
              <a key={item} href="#" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#64748b", textDecoration: "none" }}>
                {item}
              </a>
            ))}
          </div>
          <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 12, color: "#475569", margin: 0 }}>
            © 2024 Bluechip Corporate Investment Centre Pvt Ltd. All rights reserved.
          </p>
        </div>

        {/* ── AMFI Banner ── */}
        <div
          className="flex items-center justify-center rounded-[6px]"
          style={{ background: "rgba(15,23,42,0.5)", border: "1px solid rgba(30,41,59,0.5)", padding: "10px 24px" }}
        >
          <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 11, color: "#64748b", textAlign: "center", margin: 0 }}>
            AMFI Registered Mutual Fund Distributor. Register Number - ARN-0016, Date of initial Registration - 19/02/2002, Valid upto - 18/02/2027
          </p>
        </div>

      </div>
    </footer>
  );
}
